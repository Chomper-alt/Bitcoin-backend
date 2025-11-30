import User from "../models/User.js";

export const getReferrals = async (req, res) => {
  try {
    const referredUsers = await User.find({ referredBy: req.user.id }).select("username email createdAt");
    res.json({ referrals: referredUsers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
