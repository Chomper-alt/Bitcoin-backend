import SignalRequest from "../models/signalRequest.js";
import User from "../models/User.js";

// 📩 User requests a signal code
export const requestSignalCode = async (req, res) => {
  try {
    const { type } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    console.log("📩 Signal request from:", user.username);
    console.log("User VIP level:", user.vipLevel);
    console.log("Requested type:", type);

    // Correct VIP → Signal type mapping
    const signalAccess = [
      "trial",        // Beginner
      "bronze",       // Amateur
      "silver",       // Senior
      "gold",         // Talented
      "diamond",      // Expert
      "platinum",     // Professional
      "master",       // Master
      "legendary",    // Legendary
      "eternal"       // Eternal
    ];

    const userTier = signalAccess[user.vipLevel] || "trial";

    // Requested type must be within tier
    const validTiers = signalAccess.slice(0, user.vipLevel + 1);

    if (!validTiers.includes(type)) {
      return res.status(403).json({
        message: `❌ You cannot request '${type}' signals — your current level allows: ${userTier}.`,
      });
    }

    // Save request
    const newRequest = new SignalRequest({
      user: user._id,
      email: user.email,       // automatically use user's email
      type,
    });

    await newRequest.save();
    console.log("✅ New signal request saved:", newRequest);

    return res.status(200).json({
      message: "✅ Signal request submitted. Admin will contact you via email.",
      request: newRequest,
    });

  } catch (err) {
    console.error("Error creating signal request:", err);
    return res.status(500).json({
      message: "Failed to submit signal request",
      error: err.message,
    });
  }
};

// 📋 Admin: Get all signal requests
export const getAllSignalRequests = async (req, res) => {
  try {
    console.log("Admin request from user:", req.user.username, "isAdmin:", req.user.role === "admin");

    const requests = await SignalRequest.find()
      .populate("user", "username email vipLevel")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (err) {
    console.error("Error fetching signal requests:", err);
    res.status(500).json({ message: "Failed to fetch signal requests", error: err.message });
  }
};

// Update status (approve/reject)
export const updateSignalRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const request = await SignalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = status;
    await request.save();

    return res.json({ message: `Request ${status} successfully`, request });
  } catch (err) {
    return res.status(500).json({ message: "Failed to update status", error: err.message });
  }
};
