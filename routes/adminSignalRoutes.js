// routes/signalRoutes.js
import express from "express";
import { body, validationResult } from "express-validator";
import SignalCode from "../models/SignalCode.js";
import User from "../models/User.js";
import { protect , adminOnly  } from "../middleware/authMiddleware.js";

const router = express.Router();

//
// === ADMIN ROUTES ===
//
router.use(protect, adminOnly);

// === Generate a new signal code ===
router.post(
  "/signal-codes",
  adminOnly,
  [
    body("level").isIn(["trial", "bronze", "silver", "gold", "diamond", "platinum"]),
    body("durationDays").isInt({ min: 1 }),
    body("expectedProfit").isInt({ min: 1 }),
    body("commissionRate").isInt({ min: 1, max: 100 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { level, durationDays, expectedProfit, commissionRate } = req.body;

      // generate random 8-digit one-time code
      const code = Math.random().toString(36).substring(2, 10).toUpperCase();

      const signalCode = await SignalCode.create({
        code,
        level,
        durationDays,
        expectedProfit,
        commissionRate,
        generatedBy: req.user._id,
      });

      res.status(201).json(signalCode);
    } catch (err) {
      console.error("Error creating signal code:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// === Get all active signal codes ===
router.get("/signal-codes", adminOnly, async (req, res) => {
  try {
    const codes = await SignalCode.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(codes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// === Manually deactivate a code ===
router.patch("/signal-codes/:id/deactivate", adminOnly, async (req, res) => {
  try {
    const code = await SignalCode.findById(req.params.id);
    if (!code) return res.status(404).json({ message: "Signal code not found" });

    code.isActive = false;
    await code.save();

    res.json({ message: "Signal code deactivated", code });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

//
// === USER ROUTES ===
//

// === Redeem a signal code (single-use) ===
router.post("/signal-codes/redeem", protect , async (req, res) => {
  try {
    const { code } = req.body;
    const userId = req.user._id;

    const signal = await SignalCode.findOne({ code, isActive: true });
    if (!signal) return res.status(404).json({ message: "Invalid or expired code" });

    const user = await User.findById(userId);

    // check if already redeemed
    const alreadyUsed = user.signalAccess.some(
      (access) => access.code.toString() === signal._id.toString()
    );
    if (alreadyUsed) {
      return res.status(400).json({ message: "You already redeemed this code" });
    }

    // set expiration date
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + signal.durationDays);

    // push into user access
    user.signalAccess.push({ code: signal._id, expiresAt });
    await user.save();

    // single use → deactivate
    signal.isActive = false;
    await signal.save();

    res.json({
      message: "Code redeemed successfully",
      level: signal.level,
      expiresAt,
    });
  } catch (err) {
    console.error("Error redeeming signal code:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
