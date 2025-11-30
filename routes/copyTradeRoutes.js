import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import * as ctrl from "../controllers/copyTradeController.js";

const router = express.Router();

// ================= USER =================
// Start a copy trade
router.post("/start", protect, ctrl.start);
// Get current user's trades
router.get("/mytrades", protect, ctrl.mine);

// ================= ADMIN =================
// Generate a copy trade code
router.post("/admin/generate", protect, adminOnly, ctrl.generate);
// List all copy trade codes
router.get("/admin/codes", protect, adminOnly, ctrl.listCodes);

// ✅ Complete a single trade manually
router.post("/complete/:tradeId", protect, ctrl.completeTrade);

// Settle all due trades
router.post("/admin/settle", protect, adminOnly, ctrl.settle);

export default router;
