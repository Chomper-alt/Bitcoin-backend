// routes/referralRoutes.js
// The Referrals page: your code, your referral discount and the friends you invited.
// The discount itself is applied to plan prices in services/academyPayments.js.
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { referralSummary } from "../services/referrals.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    res.json(await referralSummary(req.user));
  } catch (err) {
    console.error("Error fetching referrals:", err);
    res.status(500).json({ message: "Your referrals couldn't be loaded. Please try again." });
  }
});

export default router;
