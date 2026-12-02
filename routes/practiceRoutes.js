// routes/practiceRoutes.js
// Practice trading at real prices with a free practice balance (not money).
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

router.get("/account", handle((req) => p.accountView(req.user._id)));
router.post("/account/reset", handle((req) => p.resetAccount(req.user._id, req.body?.size)));
router.get("/trades", handle((req) => p.myTrades(req.user._id)));
router.post("/trades", handle((req) => p.startTrade(req.user._id, req.body)));
router.put(
  "/trades/:id/close",
  handle((req) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw Object.assign(new Error("Trade not found"), { status: 404 });
    return p.closeTrade(req.user._id, req.params.id);
  })
);
router.get("/summary", handle((req) => p.practiceSummary(req.user._id)));

export default router;
