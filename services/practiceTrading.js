// services/practiceTrading.js
// Practice trading at real market prices with a free practice balance. Every price comes from
// the server (utils/marketPrice.js). The practice balance is not money: it can't be deposited
// to, withdrawn, transferred or bought, and it never touches the wallet.
import PracticeAccount from "../models/PracticeAccount.js";
import PracticeTrade from "../models/PracticeTrade.js";
import { getLivePrice, isSupportedPair, normalizeSymbol } from "../utils/marketPrice.js";

const roundMoney = (value) => Math.round(value * 100) / 100;
/** Profit or loss on a closed trade: the price move as a share of the open price, times the capital. Never more than the capital is lost. */
export const calculateProfitLoss = ({ direction, openPrice, closePrice, capital }) => {
  const priceDiff = direction === "buy" ? closePrice - openPrice : openPrice - closePrice;
  const raw = (priceDiff / openPrice) * capital;
  if (!Number.isFinite(raw)) throw new Error("Invalid profit calculation");
  return roundMoney(Math.max(raw, -capital));
};

export const PRACTICE_SIZES = [1000, 10000, 100000, 500000];
export const DEFAULT_SIZE = 10000;
const DURATIONS = [60, 300, 900];
const MAX_OPEN = 1; // one trade at a time, like the live page

const fail = (status, message) => Object.assign(new Error(message), { status });
const round = (v) => Math.round(v * 100) / 100;

export async function practiceAccount(userId) {
  const existing = await PracticeAccount.findOne({ user: userId });
  if (existing) return existing;
  try {
    return await PracticeAccount.create({ user: userId, size: DEFAULT_SIZE, balance: DEFAULT_SIZE });
  } catch (err) {
    if (err?.code === 11000) return PracticeAccount.findOne({ user: userId });
    throw err;
  }
}

// Close one open trade at a server quote and return capital + P/L to the practice balance.
async function settle(trade, quote) {
  const profitLoss = calculateProfitLoss({ direction: trade.direction, openPrice: trade.openPrice, closePrice: quote.price, capital: trade.capital });
  const closed = await PracticeTrade.findOneAndUpdate(
    { _id: trade._id, status: "open" },
    {
      $set: {
        status: "closed",
        closePrice: quote.price,
        closePriceSource: quote.source,
        profitLoss,
        result: profitLoss >= 0 ? "WIN" : "LOSS",
        closedAt: new Date(),
      },
    },
    { new: true }
  );
  if (!closed) return { trade: await PracticeTrade.findById(trade._id), closedNow: false };
  await PracticeAccount.updateOne({ user: trade.user }, { $inc: { balance: round(trade.capital + profitLoss) } });
  return { trade: closed, closedNow: true };
}

/** Close this member's expired trades at the market price. Trades whose price is unavailable wait. */
export async function settleExpired(userId) {
  const now = new Date();
  const open = await PracticeTrade.find({ user: userId, status: "open", expiresAt: { $lte: now } });
  for (const t of open) {
    try {
      await settle(t, await getLivePrice(t.pair));
    } catch {
      /* price unavailable: retried next time */
    }
  }
}

export async function accountView(userId) {
  await settleExpired(userId);
  const account = await practiceAccount(userId);
  return { balance: round(account.balance), size: account.size, sizes: PRACTICE_SIZES, resets: account.resets };
}

export async function myTrades(userId) {
  await settleExpired(userId);
  return PracticeTrade.find({ user: userId }).sort({ createdAt: -1 }).limit(200);
}

/** Choose a practice balance size. Starts the balance again at that size. */
export async function resetAccount(userId, size) {
  const n = Number(size);
  if (!PRACTICE_SIZES.includes(n)) throw fail(400, "Choose one of the practice balance sizes");
  await settleExpired(userId);
  if (await PracticeTrade.exists({ user: userId, status: "open" })) throw fail(409, "Close your open practice trade first");
  await practiceAccount(userId);
  await PracticeAccount.updateOne({ user: userId }, { $set: { size: n, balance: n, resetAt: new Date() }, $inc: { resets: 1 } });
  return accountView(userId);
}

export async function startTrade(userId, body = {}) {
  const capital = Number(body.capital);
  const duration = body.duration === undefined ? 60 : Number(body.duration);
  if (!Number.isFinite(capital) || capital <= 0) throw fail(400, "Enter a valid amount");
  if (!isSupportedPair(body.pair)) throw fail(400, "Unsupported trading pair");
  if (!["buy", "sell"].includes(body.direction)) throw fail(400, "Direction must be buy or sell");
  if (!DURATIONS.includes(duration)) throw fail(400, "Duration must be 1, 5 or 15 minutes");

  await settleExpired(userId);
  const account = await practiceAccount(userId);
  if ((await PracticeTrade.countDocuments({ user: userId, status: "open" })) >= MAX_OPEN) throw fail(409, "Close your active trade first");

  const symbol = normalizeSymbol(body.pair);
  let quote;
  try {
    quote = await getLivePrice(symbol);
  } catch (err) {
    throw fail(err.status || 503, err.message || "The market price is unavailable right now");
  }

  const updated = await PracticeAccount.findOneAndUpdate(
    { user: userId, balance: { $gte: capital } },
    { $inc: { balance: -round(capital) } },
    { new: true }
  );
  if (!updated) throw fail(400, "Amount is more than your practice balance");

  const now = new Date();
  try {
    const trade = await PracticeTrade.create({
      user: userId,
      pair: symbol,
      direction: body.direction,
      capital: round(capital),
      accountSize: account.size,
      openPrice: quote.price,
      openPriceSource: quote.source,
      duration,
      status: "open",
      expiresAt: new Date(now.getTime() + duration * 1000),
    });
    return { trade, balance: round(updated.balance) };
  } catch (err) {
    await PracticeAccount.updateOne({ user: userId }, { $inc: { balance: round(capital) } });
    throw err;
  }
}

export async function closeTrade(userId, tradeId) {
  const trade = await PracticeTrade.findOne({ _id: tradeId, user: userId });
  if (!trade) throw fail(404, "Trade not found");
  if (trade.status === "open") {
    let quote;
    try {
      quote = await getLivePrice(trade.pair);
    } catch (err) {
      throw fail(err.status || 503, err.message || "The market price is unavailable right now");
    }
    await settle(trade, quote);
  }
  const account = await practiceAccount(userId);
  return { trade: await PracticeTrade.findById(trade._id), walletBalance: round(account.balance) };
}

/** Closed practice trades, for mentorship requirements and mentors' view of a student. */
export async function practiceSummary(userId, { since } = {}) {
  const q = { user: userId, status: "closed", ...(since ? { closedAt: { $gte: since } } : {}) };
  const trades = await PracticeTrade.find(q).select("profitLoss closedAt").lean();
  const wins = trades.filter((t) => t.profitLoss > 0).length;
  const losses = trades.filter((t) => t.profitLoss < 0).length;
  return {
    trades: trades.length,
    winRate: wins + losses ? Math.round((wins / (wins + losses)) * 1000) / 1000 : null,
    lastTradeAt: trades.reduce((m, t) => (t.closedAt > m ? t.closedAt : m), null),
  };
}
