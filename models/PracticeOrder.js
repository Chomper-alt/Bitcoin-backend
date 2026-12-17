// models/PracticeOrder.js
// A pending practice limit order: buy when the price falls to `limitPrice`. The amount plus the
// fee is set aside from the practice balance while it waits, as an exchange does.
import mongoose from "mongoose";

const practiceOrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pair: { type: String, required: true },
    side: { type: String, enum: ["buy"], default: "buy" },
    type: { type: String, enum: ["limit"], default: "limit" },
    limitPrice: { type: Number, required: true },
    amountUsd: { type: Number, required: true },
    reserved: { type: Number, required: true }, // set aside from the balance: amount + fee
    stopLoss: { type: Number, default: null },
    takeProfit: { type: Number, default: null },
    trailPct: { type: Number, default: null }, // trailing stop once filled
    note: { type: String, maxlength: 1000, default: "" },
    status: { type: String, enum: ["open", "filled", "cancelled"], default: "open" },
    trade: { type: mongoose.Schema.Types.ObjectId, ref: "PracticeTrade" },
    filledAt: { type: Date },
    cancelledAt: { type: Date },
    cancelReason: { type: String, maxlength: 120 },
  },
  { timestamps: true }
);
practiceOrderSchema.index({ status: 1 });

export default mongoose.models.PracticeOrder || mongoose.model("PracticeOrder", practiceOrderSchema);
