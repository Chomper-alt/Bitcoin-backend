// models/LiveTrade.js
import mongoose from "mongoose";

const liveTradeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    pair: { type: String, required: true }, // e.g. BTC/USDT
    direction: { type: String, enum: ["buy", "sell"], required: true },
    capital: { type: Number, required: true }, // amount user risks
    openPrice: { type: Number, required: true },
    closePrice: { type: Number },
    profitLoss: { type: Number, default: 0 },
    result: { type: String, enum: ["WIN", "LOSS", null], default: null },
    duration: { type: Number, default: 60 }, // seconds
    status: { type: String, enum: ["open", "closed"], default: "open" },
    expiresAt: { type: Date },
    closedAt: { type: Date },
    // Where the server got each price (e.g. "binance"), for auditing.
    openPriceSource: { type: String },
    closePriceSource: { type: String },
  },
  { timestamps: true }
);

liveTradeSchema.index({ status: 1, expiresAt: 1 });

const LiveTrade = mongoose.models.LiveTrade || mongoose.model("LiveTrade", liveTradeSchema);

export default LiveTrade;


