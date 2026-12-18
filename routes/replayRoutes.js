// routes/replayRoutes.js
// Market Replay (a Shop tool): past days' candles for owners, and their finished replays.
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import * as r from "../services/replay.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Market Replay error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

router.get("/", handle((req) => r.replayHome(req.user)));
router.get("/candles", handle((req) => r.replayCandles(req.user, req.query)));
router.post("/sessions", handle((req) => r.saveSession(req.user, req.body)));
router.delete("/sessions/:id", handle((req) => r.deleteSession(req.user, req.params.id)));

export default router;
