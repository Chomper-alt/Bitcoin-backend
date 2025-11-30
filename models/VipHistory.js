import mongoose from "mongoose";

const vipHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // FIX: allow ALL actual sources that your system uses
    source: {
      type: String,
      enum: ["trade", "livetrade", "referral", "copytrade", "signal"],
      required: true,
    },

    points: { type: Number, required: true },

    details: { type: String }, // optional context (trade id, referral id, etc.)
  },
  { timestamps: true }
);

const VipHistory =
  mongoose.models.VipHistory || mongoose.model("VipHistory", vipHistorySchema);

export default VipHistory;

