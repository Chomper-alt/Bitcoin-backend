// models/FuturesPosition.js
// A practice perpetual futures position with isolated margin. `margin` is what the member put in;
// the position size is margin x leverage. `fundingPaid` is the net funding so far (negative when
// received). `profitLoss` is the result after fees and funding: what came back minus the margin
// and the opening fee. A liquidated position loses its whole margin.
import mongoose from "mongoose";

// One partial close: part of a position sold or closed while the rest stays open.
const partialSchema = new mongoose.Schema(
  {
    quantity: Number,
    price: Number,
    fee: Number, // closing fee on this part
    entryFeeShare: Number, // this part's share of the opening fee
    fundingShare: Number, // futures: this part's share of the funding paid
    profitLoss: Number, // this part's result after fees
    at: Date,
  },
  { _id: false }
);

const futuresPositionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pair: { type: String, required: true },
    side: { type: String, enum: ["long", "short"], required: true },
    leverage: { type: Number, required: true },
    margin: { type: Number, required: true },
    quantity: { type: Number, required: true },
    entryPrice: { type: Number, required: true },
    entrySource: { type: String },
    accountSize: { type: Number },
    entryFee: { type: Number, default: 0 },
    exitFee: { type: Number, default: 0 },
    fundingPaid: { type: Number, default: 0 },
    lastFundingAt: { type: Date },
    stopLoss: { type: Number, default: null },
    takeProfit: { type: Number, default: null },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    exitPrice: { type: Number },
    exitSource: { type: String },
    profitLoss: { type: Number, default: 0 },
    closeReason: { type: String, enum: ["manual", "stop-loss", "trailing-stop", "take-profit", "liquidation", null], default: null },
    // Trailing stop: follows the best close price by `trailPct` (longs: up only; shorts: down only).
    trailPct: { type: Number, default: null },
    trailPeak: { type: Number, default: null },
    // Partial closes: margin, quantity, entryFee and fundingPaid are what's still open;
    // profitLoss at the final close includes realizedPnl from the parts closed before.
    partials: { type: [partialSchema], default: [] },
    realizedPnl: { type: Number, default: 0 },
    initialQuantity: { type: Number },
    initialMargin: { type: Number },
    closedAt: { type: Date },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "FuturesOrder" },
    note: { type: String, maxlength: 1000, default: "" },
    review: { type: String, maxlength: 1000, default: "" },
    // Advanced Analytics: setup tags, the first stop-loss (R is measured from it), and the
    // highest and lowest market price while the trade was open.
    tags: { type: [String], default: undefined },
    initialStop: { type: Number, default: null },
    excursion: { high: Number, low: Number },
  },
  { timestamps: true }
);
futuresPositionSchema.index({ user: 1, status: 1 });
futuresPositionSchema.index({ status: 1 });

export default mongoose.models.FuturesPosition || mongoose.model("FuturesPosition", futuresPositionSchema);
