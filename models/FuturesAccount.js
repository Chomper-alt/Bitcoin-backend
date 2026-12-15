// models/FuturesAccount.js
// The practice futures balance: separate from the spot practice balance so each keeps its own
// results. Practice money: nothing can be deposited to it or withdrawn from it.
import mongoose from "mongoose";

const futuresAccountSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    size: { type: Number, required: true },
    balance: { type: Number, required: true },
    resets: { type: Number, default: 0 },
    resetAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.FuturesAccount || mongoose.model("FuturesAccount", futuresAccountSchema);
