// routes/practiceRoutes.js
// Practice trading at real prices with a free practice balance (not money). Spot-style:
// buy with market or limit orders, sell when you choose or at a stop-loss / take-profit.
import express from "express";
import mongoose from "mongoose";
import { protect } from "../middleware/authMiddleware.js";
import * as p from "../services/practiceTrading.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Practice trading error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw Object.assign(new Error("Trade not found"), { status: 404 });
};

router.get("/account", handle((req) => p.accountView(req.user._id)));
router.post("/account/reset", handle((req) => p.resetAccount(req.user._id, req.body?.size)));
router.get("/quotes", handle((req) => p.quotes(req.query.pairs)));
router.get("/stats", handle((req) => p.practiceStats(req.user._id)));
router.get("/summary", handle((req) => p.practiceSummary(req.user._id)));

router.get("/trades", handle((req) => p.myTrades(req.user._id)));
router.post("/trades", handle(() => p.startTrade())); // old timed trades: the terminal was upgraded
router.put("/trades/:id", handle((req) => p.updateTrade(req.user._id, req.params.id, req.body)));
router.put(
  "/trades/:id/close",
  handle((req) => {
    checkId(req.params.id);
    return p.closeTrade(req.user._id, req.params.id);
  })
);

router.get("/orders", handle((req) => p.myOrders(req.user._id)));
router.post("/orders", handle((req) => p.placeOrder(req.user._id, req.body)));
router.post("/orders/:id/cancel", handle((req) => p.cancelOrder(req.user._id, req.params.id)));

// Mentors: a student's journal and stats (only students they teach).
router.get("/students/:id/journal", handle((req) => p.studentJournal(req.user, req.params.id)));

export default router;
