import mongoose from "mongoose";

const CopyTradeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
      required: true,
    },
    level: {
      type: String,
      enum: ["trial", "bronze", "silver", "gold", "diamond", "platinum"],
      required: true,
    },
    capital: { type: Number, required: true, min: 1 },
    signalCode: { type: String, required: true }, // stored for audit
    commissionPct: { type: Number, required: true },

    expectedProfitPct: { type: Number, required: true }, // percent
    startAt: { type: Date, default: Date.now },
    endAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ["active", "completed", "cancelled", "suspended"],
      default: "active",
      index: true,
    },

    // settlement
    grossProfit: { type: Number, default: 0 },   // capital * expectedProfitPct / 100
    commission: { type: Number, default: 0 },    // grossProfit * commissionPct / 100
    netPayout: { type: Number, default: 0 },     // capital + (grossProfit - commission)
    settledAt: { type: Date },

    // wallet audit (optional)
    debitTxnId: { type: String },
    creditTxnId: { type: String },
  },
  { timestamps: true }
);

// ✅ Prevent OverwriteModelError
const CopyTrade =
  mongoose.models.CopyTrade || mongoose.model("CopyTrade", CopyTradeSchema);

export default CopyTrade;


