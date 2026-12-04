// routes/reviewRoutes.js
// Member reviews: public list, the member's own review, and the owners' moderation.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import * as rv from "../services/reviews.js";

const router = express.Router();

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Reviews error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

router.get("/", handle((req) => rv.publicReviews(req.query)));

router.get("/mine", protect, handle((req) => rv.myReview(req.user)));
router.put("/mine", protect, handle((req) => rv.saveReview(req.user, req.body)));
router.delete("/mine", protect, handle((req) => rv.deleteMyReview(req.user)));

router.get("/admin", protect, adminOnly, handle(() => rv.adminReviews()));
router.post("/admin/:id/hide", protect, adminOnly, handle((req) => rv.hideReview(req.user, req.params.id, req.body)));
router.post("/admin/:id/show", protect, adminOnly, handle((req) => rv.showReview(req.user, req.params.id)));

export default router;
