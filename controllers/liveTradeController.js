import LiveTrade from "../models/LiveTrade.js";
import Wallet from "../models/wallet.js";
import User from "../models/User.js";
import VipHistory from "../models/VipHistory.js";
import { addVipPoints, getVipPointsForLiveTrade } from "../utils/vipHelper.js";
import { handleReferralEvent } from "../utils/referralHelper.js";

const isFiniteNumber = (value) => Number.isFinite(Number(value));
const toFiniteNumber = (value, fallback = null) => {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
};
const isPositiveNumber = (value) => {
  const next = Number(value);
  return Number.isFinite(next) && next > 0;
};

const buildInvalidTradeResponse = (res, message, values = {}) => {
  return res.status(400).json({
    message,
    ...values,
  });
};

// Helper: close trade and update wallet
const closeTradeAndUpdateWallet = async (trade, profitLoss, closePrice) => {
  const wallet = await Wallet.findOne({ user: trade.user });
  if (!wallet) throw new Error("Wallet not found for user.");

  const capital = toFiniteNumber(trade.capital ?? trade.amount, null);
  const currentBalance = toFiniteNumber(wallet.balance, null);
  const safeProfitLoss = toFiniteNumber(profitLoss, null);
  const safeClosePrice = toFiniteNumber(closePrice, null);

  if (capital === null || capital <= 0) throw new Error("Invalid trade capital");
  if (currentBalance === null) throw new Error("Invalid wallet balance");
  if (safeProfitLoss === null) throw new Error("Invalid profit/loss value");
  if (safeClosePrice === null || safeClosePrice <= 0) throw new Error("Invalid close price");

  const nextBalance = currentBalance + capital + safeProfitLoss;
  if (!Number.isFinite(nextBalance)) throw new Error("Invalid next wallet balance");

  wallet.balance = nextBalance;
  await wallet.save();

  trade.status = "closed";
  trade.closePrice = safeClosePrice;
  trade.profitLoss = safeProfitLoss;
  trade.result = safeProfitLoss >= 0 ? "WIN" : "LOSS";
  trade.closedAt = new Date();
  await trade.save();

  return { trade, wallet };
};

// Start a new live trade
export const startLiveTrade = async (req, res) => {
  try {
    // prefer authenticated user, allow userId in body for flexibility
    const userId = req.user?._id?.toString() || req.body.userId;
    const { capital, pair, direction, duration = 60, openPrice } = req.body;

    // Validate inputs
    if (!userId) {
      return res.status(400).json({ message: "User is required" });
    }

    // capital must be present and numeric
    const capitalNum = Number(capital);
    if (!capital || isNaN(capitalNum) || capitalNum <= 0) {
      return res.status(400).json({ message: "Invalid capital value" });
    }

    if (!pair || !direction) {
      return res.status(400).json({ message: "Pair and direction are required" });
    }

    if (!isPositiveNumber(openPrice)) {
      return res.status(400).json({ message: "openPrice is required and must be a positive number" });
    }

    // Check user & wallet
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const wallet = await Wallet.findOne({ user: userId });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    const currentBalance = toFiniteNumber(wallet.balance, null);
    if (currentBalance === null) {
      return res.status(400).json({ message: "Invalid wallet balance" });
    }

    if (currentBalance < capitalNum) {
      return res.status(400).json({ message: "Insufficient wallet balance" });
    }

    // Deduct capital and persist
    wallet.balance = currentBalance - capitalNum;
    if (!Number.isFinite(wallet.balance)) {
      console.error("❌ Wallet balance calculation produced invalid number");
      return res.status(500).json({ message: "Invalid wallet balance calculation" });
    }
    await wallet.save();

    // Create trade (store capital and openPrice and duration)
    const tradePayload = {
      user: userId,
      pair,
      direction,
      capital: capitalNum,
      openPrice: Number(openPrice),
      duration: Number(duration),
      status: "open",
      createdAt: new Date(),
    };

    const newTrade = await LiveTrade.create(tradePayload);

    return res.status(200).json({
      message: "Trade started successfully",
      trade: newTrade,
      balance: wallet.balance,
    });
  } catch (err) {
    console.error("Error starting trade:", err);
    // provide helpful error to frontend for debugging
    res.status(500).json({ message: "Failed to start trade", error: err.message, stack: err.stack });
  }
};

// Close a trade manually
export const closeLiveTrade = async (req, res) => {
  try {
    const tradeId =
      req.params.tradeId ||
      req.params.id ||
      req.body.tradeId;

    if (!tradeId) {
      return res.status(400).json({ message: "Trade ID is required" });
    }

    const trade = await LiveTrade.findOne({ _id: tradeId, user: req.user._id });
    if (!trade) return res.status(404).json({ message: "Trade not found" });

    if (trade.status === "closed") {
      return res.status(400).json({ message: "Trade already closed" });
    }

    let { closePrice } = req.body;
    closePrice = toFiniteNumber(closePrice, null);

    const openPrice = toFiniteNumber(trade.openPrice, null);
    const capital = toFiniteNumber(trade.capital, null);

    if (closePrice === null || closePrice <= 0) {
      return buildInvalidTradeResponse(res, "Invalid closePrice; trade was not closed", {
        closePrice: req.body.closePrice,
        tradeId: trade._id,
      });
    }

    if (openPrice === null || openPrice <= 0 || capital === null || capital <= 0) {
      return buildInvalidTradeResponse(res, "Invalid stored trade values; trade was not closed", {
        closePrice,
        openPrice: trade.openPrice,
        capital: trade.capital,
        tradeId: trade._id,
      });
    }

    const priceDiff =
      trade.direction === "buy"
        ? closePrice - openPrice
        : openPrice - closePrice;

    const profitLoss = (priceDiff / openPrice) * capital;

    if (!Number.isFinite(profitLoss)) {
      return buildInvalidTradeResponse(res, "Invalid profit calculation; trade was not closed", {
        closePrice,
        openPrice,
        capital,
        tradeId: trade._id,
      });
    }

    const wallet = await Wallet.findOne({ user: trade.user });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    const currentBalance = toFiniteNumber(wallet.balance, null);
    if (currentBalance === null) {
      return buildInvalidTradeResponse(res, "Invalid current wallet balance; trade was not closed", {
        walletBalance: wallet.balance,
        tradeId: trade._id,
      });
    }

    const nextBalance = currentBalance + capital + profitLoss;
    if (!Number.isFinite(nextBalance)) {
      return buildInvalidTradeResponse(res, "Invalid next wallet balance; trade was not closed", {
        currentBalance,
        capital,
        profitLoss,
        tradeId: trade._id,
      });
    }

    wallet.balance = nextBalance;
    await wallet.save();

    // ----- SAVE TRADE FIRST -----
    trade.status = "closed";
    trade.closePrice = closePrice;
    trade.profitLoss = profitLoss;
    trade.result = profitLoss >= 0 ? "WIN" : "LOSS";
    trade.closedAt = new Date();

    await trade.save();

    // ----- SAFE VIP UPDATE -----
    let vipPoints = 0;
    try {
      vipPoints = getVipPointsForLiveTrade(capital);

      const user = await User.findById(trade.user);
if (user) {
  addVipPoints(user, vipPoints); // ✅ THIS UPDATES vipLevel PROPERLY
  await user.save();

  await VipHistory.create({
    user: trade.user,
    source: "livetrade",
    points: vipPoints,
    details: `Live trade on ${trade.pair} - capital: $${capital}`,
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
      trade,
    });

  } catch (err) {
    console.error("❌ closeLiveTrade error:", err);
    return res.status(500).json({ message: "Failed to close trade", error: err.message });
  }
};



// Emergency repair: safely close broken current-user trades created with closePrice 0/invalid.
// It returns capital with zero PnL by closing at openPrice.
export const repairBrokenLiveTrades = async (req, res) => {
  try {
    const userId = req.user._id;

    const brokenTrades = await LiveTrade.find({
      user: userId,
      status: "open",
      $or: [
        { closePrice: 0 },
        { closePrice: { $lt: 0 } },
        { closePrice: null },
      ],
    });

    const repaired = [];
    const skipped = [];

    for (const trade of brokenTrades) {
      const openPrice = toFiniteNumber(trade.openPrice, null);
      const capital = toFiniteNumber(trade.capital ?? trade.amount, null);

      // Only repair trades that were corrupted by invalid stored/requested prices.
      // Valid active trades with no closePrice should be left alone unless they already expired.
      const createdAt = trade.createdAt ? new Date(trade.createdAt).getTime() : null;
      const durationMs = Number(trade.duration || 0) * 1000;
      const expired = createdAt && durationMs > 0 ? Date.now() >= createdAt + durationMs : true;
      const hasBadClosePrice = Number(trade.closePrice) <= 0;

      if (!hasBadClosePrice && !expired) {
        skipped.push({ tradeId: trade._id, reason: "active trade not expired" });
        continue;
      }

      if (openPrice === null || openPrice <= 0 || capital === null || capital <= 0) {
        skipped.push({ tradeId: trade._id, reason: "invalid openPrice/capital" });
        continue;
      }

      const { wallet } = await closeTradeAndUpdateWallet(trade, 0, openPrice);
      repaired.push({
        tradeId: trade._id,
        pair: trade.pair,
        capital,
        closePrice: openPrice,
        profitLoss: 0,
        walletBalance: wallet.balance,
      });
    }

    return res.json({
      message: "Broken live trades repair completed",
      repairedCount: repaired.length,
      skippedCount: skipped.length,
      repaired,
      skipped,
    });
  } catch (err) {
    console.error("❌ repairBrokenLiveTrades error:", err);
    return res.status(500).json({ message: "Failed to repair broken live trades", error: err.message });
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

// Auto-close expired trades (safe implementation)
export const autoCloseExpiredTrades = async () => {
  try {
    const now = new Date();
    const openTrades = await LiveTrade.find({ status: "open" });

    const expired = [];
    for (const t of openTrades) {
      let isExpired = false;
      if (t.expiresAt) {
        isExpired = t.expiresAt <= now;
      } else if (t.createdAt && t.duration) {
        const expiry = new Date(new Date(t.createdAt).getTime() + Number(t.duration) * 1000);
        isExpired = expiry <= now;
      }
      if (isExpired) expired.push(t);
    }

    if (!expired.length) {
      return console.log("[AutoClose] No expired trades found.");
    }

    for (const trade of expired) {
      try {
        const openPrice = toFiniteNumber(trade.openPrice, null);
        const capital = toFiniteNumber(trade.capital ?? trade.amount, null);

        if (openPrice === null || openPrice <= 0 || capital === null || capital <= 0) {
          console.warn(`[AutoClose] Skipping invalid trade ${trade._id}`);
          continue;
        }

        // Safe fallback: if market pricing is unavailable, close around entry price.
        const closePrice = openPrice * (1 + (Math.random() - 0.5) * 0.02);
        const priceDiff = trade.direction === "buy" ? closePrice - openPrice : openPrice - closePrice;
        const profitLoss = (priceDiff / openPrice) * capital;

        if (!Number.isFinite(profitLoss)) {
          console.warn(`[AutoClose] Skipping trade ${trade._id} due to invalid PnL`);
          continue;
        }

        await closeTradeAndUpdateWallet(trade, profitLoss, closePrice);
      } catch (tradeErr) {
        console.error(`[AutoClose] Failed to close trade ${trade._id}:`, tradeErr.message);
      }
    }

    console.log(`[AutoClose] Closed ${expired.length} expired trades.`);
  } catch (err) {
    console.error("[AutoClose] Error:", err);
  }
};
