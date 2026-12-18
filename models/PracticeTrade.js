// models/PracticeTrade.js
// A practice trade at real market prices, priced by the server.
//   kind "spot" (from December 2026): a position bought with the practice balance and sold when
//     the member chooses or at its stop-loss / take-profit. `capital` is what the coins cost,
//     `profitLoss` is the result after fees.
//   kind "timed" (older trades, no kind stored): closed automatically when a 1/5/15-minute timer
//     ended. They stay in members' history and still count towards mentorship and VIP.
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

const practiceTradeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pair: { type: String, required: true },
    direction: { type: String, enum: ["buy", "sell"], required: true },
    capital: { type: Number, required: true },
    accountSize: { type: Number }, // practice balance size when the trade was placed
    openPrice: { type: Number, required: true },
    closePrice: { type: Number },
    profitLoss: { type: Number, default: 0 },
    result: { type: String, enum: ["WIN", "LOSS", null], default: null },
    duration: { type: Number, default: 60 },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    expiresAt: { type: Date },
    closedAt: { type: Date },
    openPriceSource: { type: String },
    closePriceSource: { type: String },
    kind: { type: String, enum: ["timed", "spot"], default: "timed" },
    quantity: { type: Number }, // coins held (spot)
    entryFee: { type: Number, default: 0 },
    exitFee: { type: Number, default: 0 },
    stopLoss: { type: Number, default: null },
    takeProfit: { type: Number, default: null },
    closeReason: { type: String, enum: ["manual", "stop-loss", "trailing-stop", "take-profit", null], default: null },
    // Trailing stop: the stop follows the best sell price by `trailPct` (0.02 = 2%), only upwards.
    trailPct: { type: Number, default: null },
    trailPeak: { type: Number, default: null },
    // Partial closes: quantity, capital and entryFee are what's still open; profitLoss at the
    // final close includes realizedPnl from the parts closed before.
    partials: { type: [partialSchema], default: [] },
    realizedPnl: { type: Number, default: 0 },
    initialQuantity: { type: Number },
    initialCapital: { type: Number },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "PracticeOrder" }, // the limit order it came from
    note: { type: String, maxlength: 1000, default: "" }, // journal: why I took this trade
    review: { type: String, maxlength: 1000, default: "" }, // journal: what happened, what I learned
    // Advanced Analytics: setup tags, the first stop-loss (R is measured from it), and the
    // highest and lowest market price while the trade was open.
    tags: { type: [String], default: undefined },
    initialStop: { type: Number, default: null },
    excursion: { high: Number, low: Number },
  },
  { timestamps: true }
);

practiceTradeSchema.index({ user: 1, status: 1 });

export default mongoose.models.PracticeTrade || mongoose.model("PracticeTrade", practiceTradeSchema);
