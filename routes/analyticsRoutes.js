// routes/analyticsRoutes.js
// Advanced Analytics (a Shop tool): a member's own closed practice trades, and setup tags.
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import * as a from "../services/analytics.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Analytics error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

router.get("/", handle((req) => a.analyticsHome(req.user, req.query)));
router.post("/measure", handle((req) => a.measureTrades(req.user, req.body)));
router.get("/tags", handle((req) => a.myTags(req.user)));
router.put("/trades/:market/:id/tags", handle((req) => a.setTags(req.user, req.params.market, req.params.id, req.body)));

export default router;
