// ----- SIGNAL CODE REDEMPTION -----
import SignalCode from "../models/SignalCode.js";
import User from "../models/User.js";

// ----- Redeem Signal Code -----
export const redeemSignalCode = async (req, res) => {
  try {
    const { code } = req.body;
    const userId = req.user._id;

    // 1. Find active code
    const signal = await SignalCode.findOne({ code, isActive: true });
    if (!signal) return res.status(404).json({ message: "Invalid or expired code" });

    // 2. Get user
    const user = await User.findById(userId);

    // 3. Check if user already redeemed
    const alreadyUsed = user.signalAccess.some(
      (access) => access.code.toString() === signal._id.toString()
    );
    if (alreadyUsed) return res.status(400).json({ message: "Code already redeemed" });

    // 4. Calculate expiration date
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + signal.durationDays);

    // 5. Add to user’s access
    user.signalAccess.push({ code: signal._id, expiresAt });
    await user.save();

    // 6. Mark code inactive (single use only)
    signal.isActive = false;
    await signal.save();

    res.json({
      message: "Code redeemed successfully",
      level: signal.level,
      expiresAt,
      expectedProfit: signal.expectedProfit,
      commissionRate: signal.commissionRate,
    });
  } catch (err) {
    console.error("❌ Redeem error:", err);
    res.status(500).json({ message: "Failed to redeem code" });
  }
};

