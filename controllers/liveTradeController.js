import LiveTrade from "../models/LiveTrade.js";
import Wallet from "../models/wallet.js";
import User from "../models/User.js";
import VipHistory from "../models/VipHistory.js";
import { addVipPoints, getVipPointsForLiveTrade } from "../utils/vipHelper.js";
import { handleReferralEvent } from "../utils/referralHelper.js";
import { getLivePrice, isSupportedPair, normalizeSymbol } from "../utils/marketPrice.js";

// Prices always come from the server (utils/marketPrice.js). Any openPrice or
// closePrice the browser sends is ignored.

const ALLOWED_DURATIONS = [60, 300, 900]; // seconds, matching the live trading page
const DIRECTIONS = ["buy", "sell"];

const toFiniteNumber = (value, fallback = null) => {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
};

const roundMoney = (value) => Math.round(value * 100) / 100;

const tradeExpiry = (trade) => {
  if (trade.expiresAt) return new Date(trade.expiresAt);
  if (trade.createdAt && trade.duration) {
    return new Date(new Date(trade.createdAt).getTime() + Number(trade.duration) * 1000);
  }
  return null;
};

// Profit or loss for a trade closed at closePrice. A loss can never exceed the capital.
export const calculateProfitLoss = ({ direction, openPrice, closePrice, capital }) => {
  const priceDiff = direction === "buy" ? closePrice - openPrice : openPrice - closePrice;
  const raw = (priceDiff / openPrice) * capital;
  if (!Number.isFinite(raw)) throw new Error("Invalid profit calculation");
  return roundMoney(Math.max(raw, -capital));
};

/**
 * Close one open trade at a server-fetched quote and pay capital + P/L back to the wallet.
 * The open -> closed switch is atomic, so a trade closed at the same moment by the user
 * and by the scheduler is only paid out once.
 * @returns {{ trade, wallet, closedNow: boolean }}
 */
export const settleTrade = async (trade, quote) => {
  const capital = toFiniteNumber(trade.capital ?? trade.amount, null);
  const openPrice = toFiniteNumber(trade.openPrice, null);
  if (capital === null || capital <= 0) throw new Error("Invalid trade capital");
  if (openPrice === null || openPrice <= 0) throw new Error("Invalid trade open price");

  const wallet = await Wallet.findOne({ user: trade.user });
  if (!wallet) throw new Error("Wallet not found for user.");

  const profitLoss = calculateProfitLoss({
    direction: trade.direction,
    openPrice,
    closePrice: quote.price,
    capital,
  });

  const closed = await LiveTrade.findOneAndUpdate(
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

  if (!closed) {
    // Someone else closed it first; nothing to pay.
    return { trade: await LiveTrade.findById(trade._id), wallet, closedNow: false };
  }

  const updatedWallet = await Wallet.findOneAndUpdate(
    { _id: wallet._id },
    { $inc: { balance: roundMoney(capital + profitLoss) } },
    { new: true }
  );

  return { trade: closed, wallet: updatedWallet, closedNow: true };
};

// Close every expired open trade (optionally for one user) at the current market price.
// Trades whose price can't be fetched stay open and are retried on the next run.
const closeExpiredTrades = async (filter = {}) => {
  const now = new Date();
  const openTrades = await LiveTrade.find({ status: "open", ...filter });
  const expired = openTrades.filter((t) => {
    const expiry = tradeExpiry(t);
    return expiry && expiry <= now;
  });

  const closed = [];
  const skipped = [];
  const quotes = new Map(); // one price lookup per pair per run

  for (const trade of expired) {
    try {
      const symbol = normalizeSymbol(trade.pair);
      if (!quotes.has(symbol)) quotes.set(symbol, await getLivePrice(symbol));
      const { trade: settled, wallet, closedNow } = await settleTrade(trade, quotes.get(symbol));
      if (closedNow) {
        closed.push({
          tradeId: settled._id,
          pair: settled.pair,
          capital: settled.capital,
          closePrice: settled.closePrice,
          profitLoss: settled.profitLoss,
          walletBalance: wallet?.balance,
        });
      }
    } catch (err) {
      skipped.push({ tradeId: trade._id, reason: err.message });
    }
  }

  return { closed, skipped };
};

// Start a new live trade
export const startLiveTrade = async (req, res) => {
  try {
    const userId = req.user._id;
    const { capital, pair, direction } = req.body;
    const duration = req.body.duration === undefined ? 60 : Number(req.body.duration);

    const capitalNum = toFiniteNumber(capital, null);
    if (capitalNum === null || capitalNum <= 0) {
      return res.status(400).json({ message: "Invalid capital value" });
    }
    if (!isSupportedPair(pair)) {
      return res.status(400).json({ message: "Unsupported trading pair" });
    }
    if (!DIRECTIONS.includes(direction)) {
      return res.status(400).json({ message: "Direction must be buy or sell" });
    }
    if (!ALLOWED_DURATIONS.includes(duration)) {
      return res.status(400).json({ message: "Duration must be 1, 5 or 15 minutes" });
    }

    const symbol = normalizeSymbol(pair);

    // Price first: if the market price is unavailable, nothing is deducted.
    let quote;
    try {
      quote = await getLivePrice(symbol);
    } catch (err) {
      return res.status(err.status || 503).json({ message: err.message });
    }

    // Atomic deduction: only succeeds if the balance covers the capital.
    const wallet = await Wallet.findOneAndUpdate(
      { user: userId, balance: { $gte: capitalNum } },
      { $inc: { balance: -capitalNum } },
      { new: true }
    );
    if (!wallet) {
      const exists = await Wallet.exists({ user: userId });
      return exists
        ? res.status(400).json({ message: "Insufficient wallet balance" })
        : res.status(404).json({ message: "Wallet not found" });
    }

    const now = new Date();
    let newTrade;
    try {
      newTrade = await LiveTrade.create({
        user: userId,
        pair: symbol,
        direction,
        capital: capitalNum,
        openPrice: quote.price,
        openPriceSource: quote.source,
        duration,
        status: "open",
        expiresAt: new Date(now.getTime() + duration * 1000),
      });
    } catch (createErr) {
      // Give the capital back if the trade couldn't be saved.
      await Wallet.updateOne({ _id: wallet._id }, { $inc: { balance: capitalNum } });
      throw createErr;
    }

    return res.status(200).json({
      message: "Trade started successfully",
      trade: newTrade,
      balance: wallet.balance,
    });
  } catch (err) {
    console.error("Error starting trade:", err);
    res.status(500).json({ message: "Failed to start trade" });
  }
};

// Close a trade (the user's Close button, or the page's timer at expiry)
export const closeLiveTrade = async (req, res) => {
  try {
    const tradeId = req.params.tradeId || req.params.id || req.body.tradeId;
    if (!tradeId) {
      return res.status(400).json({ message: "Trade ID is required" });
    }

    const trade = await LiveTrade.findOne({ _id: tradeId, user: req.user._id });
    if (!trade) return res.status(404).json({ message: "Trade not found" });

    const alreadyClosedResponse = async (closedTrade) => {
      const wallet = await Wallet.findOne({ user: req.user._id });
      return res.json({
        message: "Trade already closed",
        alreadyClosed: true,
        profitLoss: closedTrade.profitLoss,
        walletBalance: wallet?.balance,
        vipPoints: 0,
        trade: closedTrade,
      });
    };

    // The scheduler may have closed it a moment earlier; report that result instead of an error.
    if (trade.status === "closed") return alreadyClosedResponse(trade);

    let quote;
    try {
      quote = await getLivePrice(trade.pair);
    } catch (err) {
      return res.status(err.status || 503).json({ message: err.message });
    }

    const { trade: closedTrade, wallet, closedNow } = await settleTrade(trade, quote);
    if (!closedNow) return alreadyClosedResponse(closedTrade);

    const capital = toFiniteNumber(closedTrade.capital, 0);
    const profitLoss = closedTrade.profitLoss;

    // ----- SAFE VIP UPDATE -----
    let vipPoints = 0;
    try {
      vipPoints = getVipPointsForLiveTrade(capital);
      const user = await User.findById(closedTrade.user);
      if (user) {
        addVipPoints(user, vipPoints);
        await user.save();
        await VipHistory.create({
          user: closedTrade.user,
          source: "livetrade",
          points: vipPoints,
          details: `Live trade on ${closedTrade.pair} - capital: $${capital}`,
          newVipLevel: user.vipLevel,
        });
      }
    } catch (vipErr) {
      console.warn("⚠ VIP update failed but trade closed:", vipErr.message);
    }

    // ----- SAFE REFERRAL HANDLING -----
    try {
      if (profitLoss > 0) {
        await handleReferralEvent(req.user._id, "trade", capital);
      }
    } catch (refErr) {
      console.warn("⚠ Referral event failed but trade closed:", refErr.message);
    }

    return res.json({
      message: "Trade closed successfully",
      profitLoss,
      walletBalance: wallet.balance,
      vipPoints,
      trade: closedTrade,
    });
  } catch (err) {
    console.error("❌ closeLiveTrade error:", err);
    return res.status(500).json({ message: "Failed to close trade" });
  }
};

// Close the current user's expired open trades at the market price.
// (Previously this refunded any open trade at zero P/L, which let users undo losing trades.)
export const repairBrokenLiveTrades = async (req, res) => {
  try {
    const { closed, skipped } = await closeExpiredTrades({ user: req.user._id });
    return res.json({
      message: "Expired live trades closed at market price",
      repairedCount: closed.length,
      skippedCount: skipped.length,
      repaired: closed,
      skipped,
    });
  } catch (err) {
    console.error("❌ repairBrokenLiveTrades error:", err);
    return res.status(500).json({ message: "Failed to close expired live trades" });
  }
};

// Get all trades for current user
export const getMyTrades = async (req, res) => {
  try {
    const trades = await LiveTrade.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(trades);
  } catch (err) {
    console.error("Failed to fetch trades:", err);
    res.status(500).json({ message: "Failed to fetch trades" });
  }
};

// Get user's wallet balance (from Wallet model)
export const getLiveTradeBalance = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ user: req.user._id });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });
    res.json({ balance: wallet.balance });
  } catch (err) {
    console.error("Failed to fetch balance:", err);
    res.status(500).json({ message: "Failed to fetch balance" });
  }
};

// Scheduler entry point: close all expired trades at the market price.
export const autoCloseExpiredTrades = async () => {
  try {
    const { closed, skipped } = await closeExpiredTrades();
    if (closed.length) console.log(`[AutoClose] Closed ${closed.length} expired trade(s) at market price.`);
    for (const s of skipped) {
      console.warn(`[AutoClose] Trade ${s.tradeId} left open, will retry: ${s.reason}`);
    }
  } catch (err) {
    console.error("[AutoClose] Error:", err);
  }
};
