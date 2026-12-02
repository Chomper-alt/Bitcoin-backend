// models/PracticeTrade.js
// A practice trade at real market prices, priced by the server. Same shape as LiveTrade so the
// trading page can show either.
import mongoose from "mongoose";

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
  },
  { timestamps: true }
);

practiceTradeSchema.index({ user: 1, status: 1 });

export default mongoose.models.PracticeTrade || mongoose.model("PracticeTrade", practiceTradeSchema);
