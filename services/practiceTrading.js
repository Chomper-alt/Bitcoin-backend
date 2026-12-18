// services/practiceTrading.js
// Practice trading at real market prices with a free practice balance. Every price comes from
// the server (utils/marketPrice.js). The practice balance is not money: it can't be deposited
// to, withdrawn, transferred or bought.
//
// Spot-style rules (config/practiceConfig.js): a member buys a coin with their practice balance
// and sells it later, at a time they choose or at a stop-loss or take-profit the server checks in
// the background. Market orders fill at the live price plus half the spread; limit orders wait
// until the price falls to them. Every fill pays a 0.1% fee. No borrowing, leverage or shorting.
// Older "timed" trades (closed by a 1/5/15-minute timer) stay in history and still count.
import mongoose from "mongoose";
import PracticeAccount from "../models/PracticeAccount.js";
import PracticeTrade from "../models/PracticeTrade.js";
import PracticeOrder from "../models/PracticeOrder.js";
import FuturesPosition from "../models/FuturesPosition.js";
import MentorshipEnrolment from "../models/MentorshipEnrolment.js";
import HpdmProgram from "../models/HpdmProgram.js";
import { getLivePrice, getLivePrices, isSupportedPair, normalizeSymbol } from "../utils/marketPrice.js";
import { MAX_OPEN, MIN_ORDER_USD, PRACTICE_FEE, PRACTICE_PAIRS, TRAIL_MAX, TRAIL_MIN } from "../config/practiceConfig.js";

export const PRACTICE_SIZES = [1000, 10000, 100000, 500000];
export const DEFAULT_SIZE = 10000;

export const fail = (status, message) => Object.assign(new Error(message), { status });
export const round = (v) => Math.round(v * 100) / 100;
const roundQty = (v) => Math.round(v * 1e8) / 1e8;
export const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const validId = (id) => mongoose.isValidObjectId(id);

/** Profit or loss on a timed trade: the price move as a share of the open price, times the capital. */
export const calculateProfitLoss = ({ direction, openPrice, closePrice, capital }) => {
  const priceDiff = direction === "buy" ? closePrice - openPrice : openPrice - closePrice;
  const raw = (priceDiff / openPrice) * capital;
  if (!Number.isFinite(raw)) throw new Error("Invalid profit calculation");
  return round(Math.max(raw, -capital));
};

export const pairOf = (pair) => {
  const symbol = normalizeSymbol(pair);
  if (!PRACTICE_PAIRS[symbol] || !isSupportedPair(symbol)) throw fail(400, "Choose a coin from the list");
  return symbol;
};

/** Buy and sell prices around the market price: buys pay half the spread above, sells get half below. */
export const sides = (symbol, price) => {
  const half = (PRACTICE_PAIRS[symbol]?.spread || 0.0005) / 2;
  return { price, bid: price * (1 - half), ask: price * (1 + half) };
};

export async function quote(symbol) {
  try {
    const q = await getLivePrice(symbol);
    return { ...sides(symbol, q.price), source: q.source, at: q.at };
  } catch (err) {
    throw fail(err.status || 503, err.message || "The market price is unavailable right now");
  }
}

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

const openCount = async (userId) =>
  (await PracticeTrade.countDocuments({ user: userId, status: "open" })) + (await PracticeOrder.countDocuments({ user: userId, status: "open" }));

// ---------- Older timed trades ----------
async function settleTimed(trade, q) {
  const profitLoss = calculateProfitLoss({ direction: trade.direction, openPrice: trade.openPrice, closePrice: q.price, capital: trade.capital });
  const closed = await PracticeTrade.findOneAndUpdate(
    { _id: trade._id, status: "open" },
    { $set: { status: "closed", closePrice: q.price, closePriceSource: q.source, profitLoss, result: profitLoss >= 0 ? "WIN" : "LOSS", closedAt: new Date() } },
    { new: true }
  );
  if (closed) await PracticeAccount.updateOne({ user: trade.user }, { $inc: { balance: round(trade.capital + profitLoss) } });
}

/** Close this member's expired timed trades (from before the upgrade) at the market price. */
export async function settleExpired(userId) {
  const open = await PracticeTrade.find({ user: userId, status: "open", kind: { $ne: "spot" }, expiresAt: { $lte: new Date() } });
  for (const t of open) {
    try {
      await settleTimed(t, await getLivePrice(t.pair));
    } catch {
      /* price unavailable: retried next time */
    }
  }
}

// ---------- Positions ----------
function checkLevels({ stopLoss, takeProfit }, entry) {
  if (stopLoss != null && !(stopLoss < entry)) throw fail(400, "Your stop-loss must be below the buy price");
  if (takeProfit != null && !(takeProfit > entry)) throw fail(400, "Your take-profit must be above the buy price");
}

/** Trailing-stop distance from the member, in percent (2 = 2%); returns a fraction or null. */
export const trailOf = (v) => {
  if (v === undefined || v === null || v === "") return null;
  const n = Number(v) / 100;
  if (!Number.isFinite(n) || n < TRAIL_MIN || n > TRAIL_MAX) throw fail(400, `Choose a trailing distance from ${TRAIL_MIN * 100}% to ${TRAIL_MAX * 100}%`);
  return n;
};

/** Share of a position to close, from a percentage (1-99); returns a fraction. */
export const partOf = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0 || n >= 100) throw fail(400, "Choose a part to close between 1% and 99%, or close the whole position");
  return n / 100;
};

export const level = (v, label) => {
  if (v === undefined || v === null || v === "") return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) throw fail(400, `Enter a valid ${label}`);
  return n;
};

/**
 * The first stop-loss to keep for a position opened without one (R is measured from it): the stop
 * it already has, or the new one, if that limits the loss. Null when one is already kept, or when
 * an older position's stop has been trailing, so its first level isn't known.
 */
export function firstStop(side, entry, trade, stopLoss) {
  if (trade.initialStop != null || trade.trailPct) return null;
  const limitsLoss = (s) => s != null && (side === "long" ? s < entry : s > entry);
  return [trade.stopLoss, stopLoss].find(limitsLoss) ?? null;
}

async function openPosition({ userId, symbol, amountUsd, price, stopLoss, takeProfit, note, order = null, source, trailPct = null, trailPeak = null }) {
  const account = await practiceAccount(userId);
  const quantity = roundQty(amountUsd / price);
  const entryFee = round(amountUsd * PRACTICE_FEE);
  return PracticeTrade.create({
    user: userId,
    kind: "spot",
    pair: symbol,
    direction: "buy",
    capital: round(amountUsd),
    quantity,
    accountSize: account.size,
    openPrice: price,
    openPriceSource: source,
    entryFee,
    stopLoss,
    initialStop: stopLoss ?? null,
    takeProfit,
    trailPct,
    trailPeak,
    note,
    order,
    status: "open",
  });
}

/** A trailing stop's level at this sell price: the given distance below it, never below `stop`. */
const trailedStop = (stop, bid, pct) => Math.max(stop ?? 0, bid * (1 - pct)) || null;

/** Sell a spot position at the sell price; returns the closed trade, or null if it was already closed. */
async function closePosition(trade, q, reason) {
  const value = trade.quantity * q.bid;
  const exitFee = round(value * PRACTICE_FEE);
  const profitLoss = round((trade.realizedPnl || 0) + value - exitFee - trade.capital - (trade.entryFee || 0));
  const closed = await PracticeTrade.findOneAndUpdate(
    { _id: trade._id, status: "open" },
    {
      $inc: { exitFee },
      $set: {
        status: "closed",
        closePrice: q.bid,
        closePriceSource: q.source,
        profitLoss,
        result: profitLoss > 0 ? "WIN" : "LOSS",
        closeReason: reason,
        closedAt: new Date(),
      },
    },
    { new: true }
  );
  if (!closed) return null;
  await PracticeAccount.updateOne({ user: trade.user }, { $inc: { balance: round(value - exitFee) } });
  return closed;
}

/**
 * Sell part of a spot position at the sell price. The rest stays open with its stop and target;
 * the part's result is kept on the trade and added to its final result.
 */
async function closePart(trade, q, fraction) {
  const part = roundQty(trade.quantity * fraction);
  const ratio = part / trade.quantity;
  const value = part * q.bid;
  const costShare = round(trade.capital * ratio);
  if (value < MIN_ORDER_USD || (trade.quantity - part) * q.bid < MIN_ORDER_USD) throw fail(400, `Both the part you close and the part left open must be worth at least $${MIN_ORDER_USD}`);
  const fee = round(value * PRACTICE_FEE);
  const entryFeeShare = round((trade.entryFee || 0) * ratio);
  const profitLoss = round(value - fee - costShare - entryFeeShare);
  const updated = await PracticeTrade.findOneAndUpdate(
    { _id: trade._id, status: "open", quantity: trade.quantity },
    {
      $set: {
        quantity: roundQty(trade.quantity - part),
        capital: round(trade.capital - costShare),
        entryFee: round((trade.entryFee || 0) - entryFeeShare),
        initialQuantity: trade.initialQuantity ?? trade.quantity,
        initialCapital: trade.initialCapital ?? trade.capital,
      },
      $inc: { realizedPnl: profitLoss, exitFee: fee },
      $push: { partials: { quantity: part, price: q.bid, fee, entryFeeShare, profitLoss, at: new Date() } },
    },
    { new: true }
  );
  if (!updated) throw fail(409, "This position changed: refresh and try again");
  await PracticeAccount.updateOne({ user: trade.user }, { $inc: { balance: round(value - fee) } });
  return updated;
}

// ---------- Orders ----------
/**
 * Buy a coin. `type` "market" fills now at the buy price; "limit" waits until the price falls
 * to `limitPrice`. Optional stop-loss, take-profit and a journal note.
 */
export async function placeOrder(userId, body = {}) {
  const symbol = pairOf(body.pair);
  const type = body.type === "limit" ? "limit" : "market";
  const amountUsd = Number(body.amountUsd);
  if (!Number.isFinite(amountUsd) || amountUsd < MIN_ORDER_USD) throw fail(400, `The smallest order is $${MIN_ORDER_USD}`);
  const stopLoss = level(body.stopLoss, "stop-loss");
  const takeProfit = level(body.takeProfit, "take-profit");
  const trailPct = trailOf(body.trailPct);
  const note = text(body.note, 1000);
  await settleExpired(userId);
  if ((await openCount(userId)) >= MAX_OPEN) throw fail(409, `You can have up to ${MAX_OPEN} open positions and orders. Close or cancel one first.`);

  const q = await quote(symbol);
  const amount = round(amountUsd);
  const cost = round(amount + amount * PRACTICE_FEE);

  if (type === "market") {
    const stop = trailPct ? trailedStop(stopLoss, q.bid, trailPct) : stopLoss;
    checkLevels({ stopLoss: stop, takeProfit }, q.ask);
    const updated = await PracticeAccount.findOneAndUpdate({ user: userId, balance: { $gte: cost } }, { $inc: { balance: -cost } }, { new: true });
    if (!updated) throw fail(400, "That's more than your practice balance (including the 0.1% fee)");
    try {
      const trade = await openPosition({ userId, symbol, amountUsd: amount, price: q.ask, stopLoss: stop, takeProfit, note, source: q.source, trailPct, trailPeak: trailPct ? q.bid : null });
      return { trade, balance: round(updated.balance) };
    } catch (err) {
      await PracticeAccount.updateOne({ user: userId }, { $inc: { balance: cost } });
      throw err;
    }
  }

  const limitPrice = level(body.limitPrice, "limit price");
  if (!limitPrice) throw fail(400, "Enter the price to buy at");
  if (limitPrice >= q.ask) throw fail(400, "A buy limit at or above the market price fills straight away: use a market order");
  checkLevels({ stopLoss, takeProfit }, limitPrice);
  const updated = await PracticeAccount.findOneAndUpdate({ user: userId, balance: { $gte: cost } }, { $inc: { balance: -cost } }, { new: true });
  if (!updated) throw fail(400, "That's more than your practice balance (including the 0.1% fee)");
  try {
    const order = await PracticeOrder.create({ user: userId, pair: symbol, limitPrice, amountUsd: amount, reserved: cost, stopLoss, takeProfit, trailPct, note, status: "open" });
    return { order, balance: round(updated.balance) };
  } catch (err) {
    await PracticeAccount.updateOne({ user: userId }, { $inc: { balance: cost } });
    throw err;
  }
}

export async function cancelOrder(userId, orderId, reason = "Cancelled") {
  if (!validId(orderId)) throw fail(404, "Order not found");
  const order = await PracticeOrder.findOneAndUpdate(
    { _id: orderId, user: userId, status: "open" },
    { $set: { status: "cancelled", cancelledAt: new Date(), cancelReason: reason } },
    { new: true }
  );
  if (!order) throw fail(404, "Order not found");
  const account = await PracticeAccount.findOneAndUpdate({ user: userId }, { $inc: { balance: order.reserved } }, { new: true });
  return { order, balance: round(account.balance) };
}

/** Fill a limit order at its limit price or better. Returns the new position, or null if it was no longer open. */
async function fillOrder(order, q) {
  const price = Math.min(q.ask, order.limitPrice);
  const bidAtFill = price * (q.bid / q.ask);
  const claimed = await PracticeOrder.findOneAndUpdate({ _id: order._id, status: "open" }, { $set: { status: "filled", filledAt: new Date() } }, { new: true });
  if (!claimed) return null;
  const trade = await openPosition({
    userId: order.user,
    symbol: order.pair,
    amountUsd: order.amountUsd,
    price,
    stopLoss: order.trailPct ? trailedStop(order.stopLoss, bidAtFill, order.trailPct) : order.stopLoss,
    takeProfit: order.takeProfit,
    trailPct: order.trailPct || null,
    trailPeak: order.trailPct ? bidAtFill : null,
    note: order.note,
    order: order._id,
    source: q.source,
  });
  await PracticeOrder.updateOne({ _id: order._id }, { $set: { trade: trade._id } });
  // The amount was set aside with its fee; anything left over goes back.
  const left = round(order.reserved - order.amountUsd - round(order.amountUsd * PRACTICE_FEE));
  if (left > 0) await PracticeAccount.updateOne({ user: order.user }, { $inc: { balance: left } });
  return trade;
}

/**
 * The background check (schedulers/practiceOrders.js): sell positions whose stop-loss or
 * take-profit is reached and fill limit orders whose price is reached. One price request per
 * provider for all pairs involved.
 */
export async function checkTriggers() {
  const [positions, orders] = await Promise.all([
    PracticeTrade.find({ status: "open", kind: "spot", $or: [{ stopLoss: { $ne: null } }, { takeProfit: { $ne: null } }] }).lean(),
    PracticeOrder.find({ status: "open" }).lean(),
  ]);
  if (!positions.length && !orders.length) return { closed: 0, filled: 0 };
  const prices = await getLivePrices([...positions.map((p) => p.pair), ...orders.map((o) => o.pair)]);
  let closed = 0;
  let filled = 0;
  for (const p of positions) {
    const live = prices[p.pair];
    if (!live) continue;
    const q = { ...sides(p.pair, live.price), source: live.source };
    if (p.trailPct && q.bid > (p.trailPeak || 0)) {
      const stopLoss = trailedStop(p.stopLoss, q.bid, p.trailPct);
      await PracticeTrade.updateOne({ _id: p._id, status: "open" }, { $set: { trailPeak: q.bid, stopLoss } });
      Object.assign(p, { trailPeak: q.bid, stopLoss });
    }
    const stopped = p.stopLoss != null && q.bid <= p.stopLoss;
    const reason = stopped ? (p.trailPct ? "trailing-stop" : "stop-loss") : p.takeProfit != null && q.bid >= p.takeProfit ? "take-profit" : null;
    if (reason && (await closePosition(p, q, reason))) closed++;
  }
  for (const o of orders) {
    const live = prices[o.pair];
    if (!live) continue;
    const q = { ...sides(o.pair, live.price), source: live.source };
    if (q.ask <= o.limitPrice && (await fillOrder(o, q))) filled++;
  }
  return { closed, filled };
}

// ---------- Member requests ----------
export async function accountView(userId) {
  await settleExpired(userId);
  const account = await practiceAccount(userId);
  const [open, orders] = await Promise.all([
    PracticeTrade.find({ user: userId, status: "open" }).select("capital").lean(),
    PracticeOrder.find({ user: userId, status: "open" }).select("reserved").lean(),
  ]);
  return {
    balance: round(account.balance),
    inPositions: round(open.reduce((s, t) => s + (t.capital || 0), 0)),
    inOrders: round(orders.reduce((s, o) => s + (o.reserved || 0), 0)),
    size: account.size,
    sizes: PRACTICE_SIZES,
    resets: account.resets,
    fee: PRACTICE_FEE,
    maxOpen: MAX_OPEN,
    minOrder: MIN_ORDER_USD,
    pairs: Object.entries(PRACTICE_PAIRS).map(([symbol, p]) => ({ symbol, ...p })),
  };
}

/** Buy and sell prices for the pairs asked for (the terminal polls this). */
export async function quotes(pairs) {
  const symbols = String(pairs || "")
    .split(",")
    .map(normalizeSymbol)
    .filter((s) => PRACTICE_PAIRS[s])
    .slice(0, 12);
  const live = await getLivePrices(symbols.length ? symbols : ["BTCUSDT"]);
  const out = {};
  for (const [s, q] of Object.entries(live)) out[s] = { ...sides(s, q.price), at: q.at };
  return { quotes: out };
}

export async function myTrades(userId) {
  await settleExpired(userId);
  return PracticeTrade.find({ user: userId }).sort({ createdAt: -1 }).limit(200);
}

export async function myOrders(userId) {
  return { orders: await PracticeOrder.find({ user: userId }).sort({ createdAt: -1 }).limit(100) };
}

/** Choose a practice balance size. Starts the balance again at that size; pending orders are cancelled. */
export async function resetAccount(userId, size) {
  const n = Number(size);
  if (!PRACTICE_SIZES.includes(n)) throw fail(400, "Choose one of the practice balance sizes");
  await settleExpired(userId);
  if (await PracticeTrade.exists({ user: userId, status: "open" })) throw fail(409, "Close your open positions first");
  await PracticeOrder.updateMany({ user: userId, status: "open" }, { $set: { status: "cancelled", cancelledAt: new Date(), cancelReason: "Balance reset" } });
  await practiceAccount(userId);
  await PracticeAccount.updateOne({ user: userId }, { $set: { size: n, balance: n, resetAt: new Date() }, $inc: { resets: 1 } });
  return accountView(userId);
}

/** The old timed-trade endpoint: the terminal was upgraded. */
export async function startTrade() {
  throw fail(410, "Practice trading has been upgraded. Refresh the page, or update the app, to use the new terminal.");
}

/** Sell a position, or with `percent` (1-99) only that share of it. */
export async function closeTrade(userId, tradeId, { percent } = {}) {
  const trade = await PracticeTrade.findOne({ _id: tradeId, user: userId });
  if (!trade) throw fail(404, "Trade not found");
  const fraction = percent === undefined || percent === null || percent === "" || Number(percent) === 100 ? null : partOf(percent);
  if (fraction && (trade.status !== "open" || trade.kind !== "spot")) throw fail(409, "Only open positions can be partly closed");
  if (trade.status === "open") {
    if (fraction) await closePart(trade, await quote(trade.pair), fraction);
    else if (trade.kind === "spot") await closePosition(trade, await quote(trade.pair), "manual");
    else await settleTimed(trade, await getLivePrice(trade.pair));
  }
  const account = await practiceAccount(userId);
  return { trade: await PracticeTrade.findById(trade._id), balance: round(account.balance) };
}

/** Change a position's stop-loss or take-profit, or its journal note and review. */
export async function updateTrade(userId, tradeId, body = {}) {
  if (!validId(tradeId)) throw fail(404, "Trade not found");
  const trade = await PracticeTrade.findOne({ _id: tradeId, user: userId }).lean();
  if (!trade) throw fail(404, "Trade not found");
  const set = {};
  if (body.note !== undefined) set.note = text(body.note, 1000);
  if (body.review !== undefined) set.review = text(body.review, 1000);
  if (body.stopLoss !== undefined || body.takeProfit !== undefined || body.trailPct !== undefined) {
    if (trade.status !== "open" || trade.kind !== "spot") throw fail(409, "Only open positions have a stop-loss and take-profit");
    const q = await quote(trade.pair);
    let stopLoss = body.stopLoss !== undefined ? level(body.stopLoss, "stop-loss") : trade.stopLoss;
    const takeProfit = body.takeProfit !== undefined ? level(body.takeProfit, "take-profit") : trade.takeProfit;
    if (body.trailPct !== undefined) {
      const trailPct = trailOf(body.trailPct);
      set.trailPct = trailPct;
      set.trailPeak = trailPct ? q.bid : null;
      if (trailPct) stopLoss = trailedStop(stopLoss, q.bid, trailPct);
    }
    if (stopLoss != null && !(stopLoss < q.bid)) throw fail(400, "Your stop-loss must be below the current sell price");
    if (takeProfit != null && !(takeProfit > q.bid)) throw fail(400, "Your take-profit must be above the current sell price");
    set.stopLoss = stopLoss;
    const first = firstStop("long", trade.openPrice, trade, stopLoss);
    if (first != null) set.initialStop = first;
    set.takeProfit = takeProfit;
  }
  await PracticeTrade.updateOne({ _id: trade._id }, { $set: set });
  return { trade: await PracticeTrade.findById(trade._id) };
}

// ---------- Stats ----------
export function statsOf(closed, startBalance) {
  const wins = closed.filter((t) => t.profitLoss > 0);
  const losses = closed.filter((t) => t.profitLoss <= 0);
  const sum = (list) => list.reduce((s, t) => s + (t.profitLoss || 0), 0);
  const grossWin = sum(wins);
  const grossLoss = Math.abs(sum(losses));
  const avgWin = wins.length ? grossWin / wins.length : null;
  const avgLoss = losses.length ? grossLoss / losses.length : null;
  // Largest drop from a peak in the balance, closed trades in order.
  let bal = startBalance;
  let peak = startBalance;
  let maxDrawdown = 0;
  for (const t of [...closed].sort((a, b) => new Date(a.closedAt) - new Date(b.closedAt))) {
    bal += t.profitLoss || 0;
    peak = Math.max(peak, bal);
    if (peak > 0) maxDrawdown = Math.max(maxDrawdown, (peak - bal) / peak);
  }
  return {
    trades: closed.length,
    wins: wins.length,
    losses: losses.length,
    winRate: closed.length ? Math.round((wins.length / closed.length) * 1000) / 10 : null,
    avgWin: avgWin == null ? null : round(avgWin),
    avgLoss: avgLoss == null ? null : round(avgLoss),
    payoff: avgWin != null && avgLoss ? Math.round((avgWin / avgLoss) * 100) / 100 : null,
    expectancy: closed.length ? round(sum(closed) / closed.length) : null,
    profitFactor: grossLoss ? Math.round((grossWin / grossLoss) * 100) / 100 : null,
    netProfit: round(sum(closed)),
    feesPaid: round(closed.reduce((s, t) => s + (t.entryFee || 0) + (t.exitFee || 0) + (t.partials || []).reduce((a, x) => a + (x.entryFeeShare || 0), 0), 0)),
    maxDrawdownPct: Math.round(maxDrawdown * 1000) / 10,
    best: closed.length ? round(Math.max(...closed.map((t) => t.profitLoss || 0))) : null,
    worst: closed.length ? round(Math.min(...closed.map((t) => t.profitLoss || 0))) : null,
  };
}

/** Stats for the member's current practice balance (since their last reset). */
export async function practiceStats(userId) {
  const account = await practiceAccount(userId);
  const since = account.resetAt || account.createdAt || new Date(0);
  const closed = await PracticeTrade.find({ user: userId, status: "closed", closedAt: { $gte: since } }).lean();
  return { since, size: account.size, stats: statsOf(closed, account.size) };
}

/** Closed practice trades (spot, older timed trades and futures), for mentorship requirements and mentors' view of a student. */
export async function practiceSummary(userId, { since } = {}) {
  const q = { user: userId, status: "closed", ...(since ? { closedAt: { $gte: since } } : {}) };
  const [spot, futures] = await Promise.all([
    PracticeTrade.find(q).select("profitLoss closedAt").lean(),
    FuturesPosition.find(q).select("profitLoss closedAt").lean(),
  ]);
  const trades = [...spot, ...futures];
  const wins = trades.filter((t) => t.profitLoss > 0).length;
  const losses = trades.filter((t) => t.profitLoss < 0).length;
  return {
    trades: trades.length,
    winRate: wins + losses ? Math.round((wins / (wins + losses)) * 1000) / 1000 : null,
    lastTradeAt: trades.reduce((m, t) => (t.closedAt > m ? t.closedAt : m), null),
  };
}

// ---------- Mentors ----------
/** A mentor reads a student's trade journal and stats: only for students they teach. */
export async function studentJournal(mentor, studentId) {
  if (!validId(studentId)) throw fail(404, "Student not found");
  const teaches =
    (await MentorshipEnrolment.exists({ mentor: mentor._id, student: studentId, status: { $in: ["planning", "proposed", "awaiting-payment", "active", "ended"] } })) ||
    (await HpdmProgram.exists({ "review.mentor": mentor._id, student: studentId })) ||
    (await (await import("./family.js")).mentorTeachesMember(mentor._id, studentId));
  if (!teaches) throw fail(404, "Student not found");
  const { futuresStats } = await import("./futuresTrading.js");
  const [{ stats, since, size }, futures, trades, positions] = await Promise.all([
    practiceStats(studentId),
    futuresStats(studentId),
    PracticeTrade.find({ user: studentId, kind: "spot" }).sort({ createdAt: -1 }).limit(50).lean(),
    FuturesPosition.find({ user: studentId }).sort({ createdAt: -1 }).limit(50).lean(),
  ]);
  const futuresTrades = positions.map((p) => ({
    id: p._id,
    market: "futures",
    pair: p.pair,
    side: p.side,
    leverage: p.leverage,
    status: p.status,
    capital: p.margin,
    openPrice: p.entryPrice,
    closePrice: p.exitPrice ?? null,
    stopLoss: p.stopLoss,
    takeProfit: p.takeProfit,
    profitLoss: p.status === "closed" ? p.profitLoss : null,
    closeReason: p.closeReason,
    note: p.note || "",
    review: p.review || "",
    openedAt: p.createdAt,
    closedAt: p.closedAt || null,
  }));
  return {
    since,
    size,
    stats,
    futures: futures.stats.trades ? { since: futures.since, size: futures.size, stats: futures.stats } : null,
    trades: [
      ...trades.map((t) => ({
        id: t._id,
        market: "spot",
        pair: t.pair,
        status: t.status,
        capital: t.capital,
        openPrice: t.openPrice,
        closePrice: t.closePrice ?? null,
        stopLoss: t.stopLoss,
        takeProfit: t.takeProfit,
        profitLoss: t.status === "closed" ? t.profitLoss : null,
        closeReason: t.closeReason,
        note: t.note || "",
        review: t.review || "",
        openedAt: t.createdAt,
        closedAt: t.closedAt || null,
      })),
      ...futuresTrades,
    ]
      .sort((a, b) => new Date(b.openedAt) - new Date(a.openedAt))
      .slice(0, 60),
  };
}
