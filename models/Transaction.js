import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    type: {
      type: String,
      enum: ["Deposit", "Withdraw", "CopyTrade"],
      required: true,
    },

    currency: {
      type: String,
      enum: ["BTC", "ETH", "USDT"],
      default: "USDT",
    },

    address: {
      type: String,
      required: function () {
        return this.type === "Withdraw";
      },
    },

    amount: { type: Number, required: true },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected", "Completed"],
      default: "Pending", // 🔑 Default to Pending
    },

    meta: { type: Object }, // flexible extra info (signalLevel, duration, etc.)
  },
  { timestamps: true }
);

// ✅ Pre-save hook to auto-complete CopyTrade
transactionSchema.pre("save", function (next) {
  if (this.type === "CopyTrade" && this.isNew) {
    this.status = "Completed"; // CopyTrades finish instantly
  }
  next();
});

const Transaction =
  mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);

export default Transaction;
