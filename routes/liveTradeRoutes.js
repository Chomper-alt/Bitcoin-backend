// routes/liveTradeRoutes.js
import express from "express";
import {
  startLiveTrade,
  closeLiveTrade,
  getMyTrades,
  getLiveTradeBalance,
  autoCloseExpiredTrades,
  repairBrokenLiveTrades,
} from "../controllers/liveTradeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Start a new live trade
router.post("/start", protect, startLiveTrade);

// Get user's live trading balance (from Wallet model)
router.get("/balance", protect, getLiveTradeBalance);

// Get user's trade history
router.get("/mytrades", protect, getMyTrades);

// Emergency current-user repair for broken/expired open live trades
router.post("/repair-broken", protect, repairBrokenLiveTrades);

// Close a trade manually
router.put("/close/:tradeId", protect, closeLiveTrade);

export default router;



