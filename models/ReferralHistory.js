// models/ReferralHistory.js

import mongoose from "mongoose";

const referralHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // the referrer
    referredUser: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    level: { type: Number, enum: [1, 2], required: true },
    action: { type: String, enum: ["register", "trade", "deposit"], required: true },
    reward: { type: Number, default: 0 },
    vipPoints: { type: Number, default: 0 },
    message: { type: String },
  },
  { timestamps: true }
);

const ReferralHistory =
  mongoose.models.ReferralHistory || mongoose.model("ReferralHistory", referralHistorySchema);

export default ReferralHistory;