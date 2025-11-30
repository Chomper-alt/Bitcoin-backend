import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import VipHistory from "../models/VipHistory.js";
import { getReferralVipPoints } from "../config/vipConfig.js";
import { addVipPoints } from "../utils/vipHelper.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("referralCode");
    if (!user) return res.status(404).json({ message: "User not found" });

    const referrals = await User.find({ referredBy: user.referralCode })
      .select("username email firstName lastName createdAt");

    res.json({ referrals });
  } catch (err) {
    console.error("Error fetching referrals:", err);
    res.status(500).json({ message: "Failed to fetch referrals" });
  }
});


router.post("/reward", protect, async (req, res) => {
  try {
    const { referredUserId } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const points = getReferralVipPoints(1);
    await addVipPoints(user, points);

    await VipHistory.create({
      user: user._id,
      source: "referral",
      points,
      details: `Referred user ID: ${referredUserId}`,
    });

    res.json({ msg: "Referral recorded & VIP updated", vip: user.vipLevel });
  } catch (err) {
    console.error("Error adding referral reward:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;

