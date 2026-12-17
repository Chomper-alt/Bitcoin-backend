// models/FuturesOrder.js
// A pending practice futures limit order: open a long when the price falls to `limitPrice`, or a
// short when it rises to it. The margin plus the opening fee is set aside while it waits.
import mongoose from "mongoose";

const futuresOrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pair: { type: String, required: true },
    side: { type: String, enum: ["long", "short"], required: true },
    leverage: { type: Number, required: true },
    limitPrice: { type: Number, required: true },
    margin: { type: Number, required: true },
    reserved: { type: Number, required: true }, // margin + opening fee at the limit price
    stopLoss: { type: Number, default: null },
    takeProfit: { type: Number, default: null },
    trailPct: { type: Number, default: null }, // trailing stop once filled
    note: { type: String, maxlength: 1000, default: "" },
    status: { type: String, enum: ["open", "filled", "cancelled"], default: "open" },
    position: { type: mongoose.Schema.Types.ObjectId, ref: "FuturesPosition" },
    filledAt: { type: Date },
    cancelledAt: { type: Date },
    cancelReason: { type: String, maxlength: 120 },
  },
  { timestamps: true }
);
futuresOrderSchema.index({ status: 1 });

export default mongoose.models.FuturesOrder || mongoose.model("FuturesOrder", futuresOrderSchema);
