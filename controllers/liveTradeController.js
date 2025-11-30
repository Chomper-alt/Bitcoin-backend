import LiveTrade from "../models/LiveTrade.js";
import Wallet from "../models/wallet.js";
import User from "../models/User.js";
import VipHistory from "../models/VipHistory.js";
import { addVipPoints, getVipPointsForLiveTrade } from "../utils/vipHelper.js";
import { handleReferralEvent } from "../utils/referralHelper.js";


// Helper: close trade and update wallet
const closeTradeAndUpdateWallet = async (trade, profitLoss, closePrice) => {
  const wallet = await Wallet.findOne({ user: trade.user });
  if (!wallet) throw new Error("Wallet not found for user.");

  // Return funds and PnL: add back capital + profitLoss (profitLoss may be negative)
  const capital = Number(trade.capital || trade.amount || 0);
  wallet.balance = Number(wallet.balance || 0) + capital + Number(profitLoss || 0);
  await wallet.save();

  trade.status = "closed";
  trade.closePrice = closePrice ?? trade.closePrice;
  trade.profitLoss = profitLoss;
  trade.result = profitLoss >= 0 ? "WIN" : "LOSS";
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

    if (openPrice === undefined || openPrice === null || isNaN(Number(openPrice))) {
      return res.status(400).json({ message: "openPrice is required and must be numeric" });
    }

    // Check user & wallet
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const wallet = await Wallet.findOne({ user: userId });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    const currentBalance = Number(wallet.balance || 0);
    if (currentBalance < capitalNum) {
      return res.status(400).json({ message: "Insufficient wallet balance" });
    }

    // Deduct capital and persist
    wallet.balance = currentBalance - capitalNum;
    if (isNaN(wallet.balance)) {
      console.error("❌ Wallet balance calculation produced NaN");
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
    if (closePrice === undefined || closePrice === null || isNaN(Number(closePrice))) {
      return res.status(400).json({ message: "closePrice required" });
    }

    closePrice = Number(closePrice);
    const openPrice = Number(trade.openPrice);
    const capital = Number(trade.capital);

    const priceDiff =
      trade.direction === "buy"
        ? closePrice - openPrice
        : openPrice - closePrice;

    const profitLoss = (priceDiff / openPrice) * capital;

    const wallet = await Wallet.findOne({ user: trade.user });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    wallet.balance =
      Number(wallet.balance) +
      capital +
      profitLoss;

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
        user.vipPoints = Number(user.vipPoints || 0) + vipPoints;
        await user.save();
      }

      await VipHistory.create({
        user: trade.user,
        source: "livetrade",
        points: vipPoints,
        details: `Live trade on BTCUSDT - capital: $${capital}`,
      });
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
      const closePrice = Number(trade.openPrice) * (1 + (Math.random() - 0.5) * 0.02);
      const openPrice = Number(trade.openPrice);
      const capital = Number(trade.capital || trade.amount || 0);
      const priceDiff = trade.direction === "buy" ? closePrice - openPrice : openPrice - closePrice;
      const profitLoss = (priceDiff / openPrice) * capital;
      await closeTradeAndUpdateWallet(trade, profitLoss, closePrice);
    }

    console.log(`[AutoClose] Closed ${expired.length} expired trades.`);
  } catch (err) {
    console.error("[AutoClose] Error:", err);
  }
};
