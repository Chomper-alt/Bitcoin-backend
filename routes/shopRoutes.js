// routes/shopRoutes.js
// The shop: an EXP boost and app themes, bought with a Bitcoin invoice. Paying and checking an
// invoice uses the Academy invoice endpoints (/api/academy/invoices/:id/check).
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { buy, shopHome } from "../services/shop.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Shop error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

router.get("/", handle((req) => shopHome(req.user)));
router.post("/invoices", handle(async (req) => ({ invoice: await buy(req.user, req.body) })));

export default router;
