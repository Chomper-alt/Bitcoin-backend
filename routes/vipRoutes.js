// routes/vipRoutes.js
import express from "express";
import User from "../models/User.js";
import VipHistory from "../models/VipHistory.js";
import { addVipPoints, getVipStatusForUser } from "../utils/vipHelper.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Get VIP status
router.get("/status", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("vipPoints vipLevel");
    if (!user) return res.status(404).json({ msg: "User not found" });

    const { current, next, points } = getVipStatusForUser(user);

    res.json({
      points,
      currentLevel: current.level,
      currentName: current.name,
      currentIcon: current.icon,
      currentColor: current.color,
      nextLevel: next ? next.level : null,
      nextPoints: next ? next.points : null,
    });
  } catch (err) {
    console.error("VIP /status error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Get VIP history
router.get("/history", protect, async (req, res) => {
  try {
    const history = await VipHistory.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .lean();

    res.json(history);
  } catch (err) {
    console.error("VIP /history error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Get VIP progress
router.get("/progress", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("vipPoints vipLevel");
    if (!user) return res.status(404).json({ msg: "User not found" });

    const { current, next, points, progress } = getVipStatusForUser(user);

    res.json({
      points,
      level: current.level,
      currentName: current.name,
      currentIcon: current.icon,
      nextLevel: next ? next.level : null,
      currentPoints: points,
      nextLevelPoints: next ? next.points : null,
      progress, // already 0–100
    });
  } catch (err) {
    console.error("VIP /progress error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Add VIP points
router.post("/add-points", protect, async (req, res) => {
  try {
    const { points, source, details } = req.body;
    if (!points || points <= 0) {
      return res.status(400).json({ message: "Invalid points value" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update VIP points + possibly level up
    addVipPoints(user, points);
    await user.save();

    // Record history
    await VipHistory.create({
      user: user._id,
      source: source || "system",
      points,
      details: details || "",
    });

    res.json({
      message: "VIP points added",
      vipLevel: user.vipLevel,  // numeric level in DB
      vipPoints: user.vipPoints,
    });
  } catch (err) {
    console.error("VIP /add-points error:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
