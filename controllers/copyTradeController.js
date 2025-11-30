import * as svc from "../services/CopyTradeService.js";
import User from "../models/User.js";
import CopyTrade from "../models/CopyTrade.js";
import VipHistory from "../models/VipHistory.js";
import { getCopyTradeVipPoints } from "../config/vipConfig.js";
import { addVipPoints } from "../utils/vipHelper.js";

// ===== USER =====
export const start = async (req, res) => {
  try {
    const { capital, signalCode } = req.body;
    const trade = await svc.startCopyTrade({
      userId: req.user._id,
      capital: Number(capital),
      signalCode: String(signalCode || "").trim().toUpperCase(),
    });
    res.json({ ok: true, trade });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
};

export const mine = async (req, res) => {
  try {
    const trades = await svc.getMyTrades(req.user._id);
    res.json({ ok: true, trades });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
};

// ===== ADMIN =====
export const generate = async (req, res) => {
  try {
    const { level, quantity } = req.body;
    const codes = await svc.generateCodes({
      adminId: req.user._id,
      level,
      quantity: Number(quantity || 1),
    });
    res.json({ ok: true, codes });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
};

export const listCodes = async (req, res) => {
  try {
    const codes = await svc.adminListCodes();
    res.json({ ok: true, codes });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
};

// ===== SETTLE =====
export async function settleDueTrades() {
  const now = new Date();
  const trades = await CopyTrade.find({
    status: "active",
    endAt: { $lte: now },
  });

  let settledCount = 0;

  for (const trade of trades) {
    // Reuse service to settle trade (service will perform wallet credit & trade updates)
    const settledTrade = await svc.completeCopyTrade(trade._id);

    // VIP points handling (kept here so service stays focused on trade lifecycle)
    const user = await User.findById(settledTrade.user);
    if (user) {
      const points = getCopyTradeVipPoints(settledTrade.grossProfit || 0);
      if (points > 0) {
        addVipPoints(user, points);
        await user.save();

        await VipHistory.create({
          user: user._id,
          source: "copytrade",
          points,
          details: `Profit earned: $${(settledTrade.grossProfit || 0).toFixed(2)}`,
        });
      }
    }

    settledCount++;
  }

  return settledCount;
}

// ✅ ADMIN ROUTE HANDLER
export const settle = async (req, res) => {
  try {
    const count = await settleDueTrades();
    res.json({ ok: true, settled: count });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
};

// ===== USER COMPLETE TRADE =====
export const completeTrade = async (req, res) => {
  try {
    const { tradeId } = req.params;

    // Use service to complete trade (updates status & wallet)
    const trade = await svc.completeCopyTrade(tradeId);

    if (!trade) {
      return res.status(404).json({ ok: false, message: "Trade not found" });
    }

    // Update VIP points
    const user = await User.findById(trade.user);
    if (user) {
      const points = getCopyTradeVipPoints(trade.grossProfit || 0);
      if (points > 0) {
        addVipPoints(user, points);
        await user.save();

        await VipHistory.create({
          user: user._id,
          source: "copytrade",
          points,
          details: `Profit earned: $${(trade.grossProfit || 0).toFixed(2)}`,
        });
      }
    }

    res.json({
      ok: true,
      trade,
      newBalance: user.balance,
      vipPoints: user.vipPoints,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ ok: false, message: err.message });
  }
};
