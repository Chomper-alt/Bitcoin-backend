import mongoose from "mongoose";

const signalCodeSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    level: {
      type: String,
      enum: ["trial", "bronze", "silver", "gold", "diamond", "platinum"],
      required: true,
    },
    durationDays: { type: Number, required: true },
    expectedProfit: { type: mongoose.Schema.Types.Mixed, required: true }, 
    // ^ Mixed type so it can be a single % (Number) or a [min,max] array
    commissionRate: { type: Number, required: true }, // %
    isActive: { type: Boolean, default: true },
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

// ✅ Prevent OverwriteModelError
const SignalCode =
  mongoose.models.SignalCode || mongoose.model("SignalCode", signalCodeSchema);

export default SignalCode;


