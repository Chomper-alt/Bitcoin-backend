// models/PracticeAccount.js
// A free practice balance for trading at real market prices. It's separate from the wallet:
// nothing can be deposited to it or withdrawn from it, and it has no money value.
import mongoose from "mongoose";

const practiceAccountSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    size: { type: Number, required: true }, // the starting balance the member chose
    balance: { type: Number, required: true },
    resets: { type: Number, default: 0 },
    resetAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.PracticeAccount || mongoose.model("PracticeAccount", practiceAccountSchema);
