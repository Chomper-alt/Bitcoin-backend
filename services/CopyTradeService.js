// services/copyTradeService.js
import Wallet from "../models/wallet.js";
import Transaction from "../models/Transaction.js";
import CopyTrade from "../models/CopyTrade.js";
import SignalCode from "../models/SignalCode.js";
import User from "../models/User.js";

// ================== Wallet Helpers ==================
async function getWallet(userId) {
  const wallet = await Wallet.findOne({ user: userId });
  if (!wallet) throw new Error("Wallet not found");
  return wallet;
}

async function debitWallet(userId, amount, meta = {}) {
  const wallet = await getWallet(userId);
  if (wallet.balance < amount) throw new Error("Insufficient balance");

  wallet.balance -= amount;
  await wallet.save();

  await Transaction.create({
    user: userId,
    type: "CopyTrade",
    currency: "USDT",
    amount: -amount,
    status: "Completed",
    meta: { action: "debit", ...meta },
  });
}

async function creditWallet(userId, amount, meta = {}) {
  const wallet = await getWallet(userId);
  wallet.balance += amount;
  await wallet.save();

  await Transaction.create({
    user: userId,
    type: "CopyTrade",
    currency: "USDT",
    amount,
    status: "Completed",
    meta: { action: "credit", ...meta },
  });
}

// ================== CopyTrade Logic ==================

// Start a new copy trade
export async function startCopyTrade({ userId, capital, signalCode }) {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  // 🔒 Check if locked
  if (user.copyTradeLockedUntil && user.copyTradeLockedUntil > new Date()) {
    throw new Error("Account locked due to multiple invalid attempts. Try again later.");
  }

  const signal = await SignalCode.findOne({ code: signalCode, isActive: true });
  if (!signal) {
    user.copyTradeFailedAttempts = (user.copyTradeFailedAttempts || 0) + 1;
    let remaining = 5 - user.copyTradeFailedAttempts;

    if (user.copyTradeFailedAttempts >= 5) {
      user.copyTradeLockedUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);
      user.copyTradeFailedAttempts = 0;
      await user.save();
      throw new Error("Too many failed attempts. Account locked for 24 hours.");
    }

    await user.save();
    throw new Error(`Invalid signal code. You have ${remaining} attempt(s) left.`);
  }

  // ✅ Reset attempts on success
  user.copyTradeFailedAttempts = 0;
  user.copyTradeLockedUntil = null;
  await user.save();

  const wallet = await getWallet(userId);
  if (capital > wallet.balance) throw new Error("Insufficient wallet balance");

  // Debit capital from wallet
  await debitWallet(userId, capital, {
    signalLevel: signal.level,
    code: signal.code,
  });

  // Calculate end date
  const now = new Date();
  const endAt = new Date(now.getTime() + signal.durationDays * 24 * 60 * 60 * 1000);

  // Expected profit is randomized within a range
  let expectedProfitPct = signal.expectedProfit;
  if (Array.isArray(signal.expectedProfit)) {
    const [min, max] = signal.expectedProfit;
    expectedProfitPct = Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const trade = await CopyTrade.create({
    user: userId,
    level: signal.level,
    capital,
    signalCode: signal.code,  // ✅ stored for audit
    commissionPct: signal.commissionRate,
    expectedProfitPct,
    startAt: now,
    endAt,
    status: "active",
  });

  // One-time use code
  signal.isActive = false;
  await signal.save();

  return trade;
}


// Complete a trade and payout
export async function completeCopyTrade(tradeId) {
  const trade = await CopyTrade.findById(tradeId).populate("user");
  if (!trade) throw new Error("Trade not found");
  if (trade.status !== "active") throw new Error("Trade is not active");

  // Calculate profit
  const grossProfit = trade.capital * (trade.expectedProfitPct / 100);
  const grossPayout = trade.capital + grossProfit;
  const commission = grossProfit * (trade.commissionPct / 100);
  const netPayout = trade.capital + (grossProfit - commission);

  // Credit wallet
  await creditWallet(trade.user._id, netPayout, {
    tradeId: trade._id,
    level: trade.level,
    grossProfit,
    commission,
  });

  // Update trade
  trade.grossProfit = grossProfit;
  trade.commission = commission;
  trade.netPayout = netPayout;
  trade.status = "completed";
  trade.settledAt = new Date();
  await trade.save();

  return trade;
}

// Admin generate new codes
export async function generateCodes({ adminId, level, quantity }) {
  const levelConfig = {
    trial: { durationDays: 30, expectedProfit: [900, 1000], commissionRate: 30 },
    bronze: { durationDays: 10, expectedProfit: [200, 400], commissionRate: 30 },
    silver: { durationDays: 20, expectedProfit: [600, 900], commissionRate: 25 },
    gold: { durationDays: 30, expectedProfit: [1000, 1500], commissionRate: 20 },
    diamond: { durationDays: 60, expectedProfit: [1500, 2000], commissionRate: 15 },
    platinum: { durationDays: 90, expectedProfit: [2000, 3000], commissionRate: 10 },
  };

  if (!levelConfig[level]) throw new Error("Invalid signal level");

  const codes = [];
  for (let i = 0; i < quantity; i++) {
    const code = `${level.toUpperCase()}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
    const newCode = await SignalCode.create({
      code,
      level,
      durationDays: levelConfig[level].durationDays,
      expectedProfit: levelConfig[level].expectedProfit,
      commissionRate: levelConfig[level].commissionRate,
      generatedBy: adminId,
    });
    codes.push(newCode.code);
  }

  return codes;
}

// List all codes (admin only)
export async function adminListCodes() {
  return SignalCode.find().sort({ createdAt: -1 });
}

// Settle all due trades
export async function settleDueTrades() {
  const now = new Date();
  const dueTrades = await CopyTrade.find({
    status: "active",
    endAt: { $lte: now },
  });

  let settled = 0;
  for (const trade of dueTrades) {
    await completeCopyTrade(trade._id);
    settled++;
  }

  return settled;
}

// User’s trades
export async function getMyTrades(userId) {
  return CopyTrade.find({ user: userId }).sort({ createdAt: -1 });
}

