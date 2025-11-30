// scripts/fixWallets.js
import mongoose from "mongoose";
import User from "./models/User.js";
import Wallet from "./models/wallet.js";
import dotenv from "dotenv";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const users = await User.find({ walletBalance: { $gt: 0 } });

for (const user of users) {
  const wallet = await Wallet.findOne({ user: user._id });
  if (wallet) {
    wallet.balance += user.walletBalance;
    await wallet.save();
    user.walletBalance = 0;
    await user.save();
    console.log(`✅ Synced user ${user.username}: new wallet = ${wallet.balance.toFixed(2)}`);
  }
}

await mongoose.disconnect();
console.log("🎯 Wallet sync complete!");
