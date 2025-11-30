// models/Wallet.js
import mongoose from "mongoose";

const walletSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    balance: { type: Number, default: 0 },
    currency: { type: String, enum: ["USDT", "BTC", "ETH"], default: "USDT" },
  },
  { timestamps: true }
);

// ✅ Prevent OverwriteModelError in dev/hot-reload
const Wallet = mongoose.models.Wallet || mongoose.model("Wallet", walletSchema);

export default Wallet;
