// models/ReplaySession.js
// A finished Market Replay: the day replayed and its result. Kept apart from practice trading:
// replays never count towards practice stats, mentorship or VIP XP.
import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema(
  {
    side: { type: String, enum: ["long", "short"] },
    leverage: Number,
    quantity: Number,
    entryPrice: Number,
    exitPrice: Number,
    profitLoss: Number,
    fees: Number,
    funding: Number,
    reason: String,
    openedAt: Date, // market time
    closedAt: Date,
  },
  { _id: false }
);

const replaySessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pair: { type: String, required: true },
    date: { type: String, required: true }, // YYYY-MM-DD (UTC) replayed
    famous: { type: String, default: "" },
    mode: { type: String, enum: ["spot", "futures"], required: true },
    startBalance: { type: Number, required: true },
    endBalance: { type: Number, required: true },
    trades: [tradeSchema],
    note: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("ReplaySession", replaySessionSchema);
