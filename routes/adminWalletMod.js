// routes/adminWalletMod.js
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import Wallet from "../models/Wallet.js";
import Transaction from "../models/Transaction.js";
import {
  adminAddBalance,
  adminSubtractBalance,
  // ... other controllers
} from "../controllers/adminController.js";

const router = express.Router();

// ✅ All routes require admin access
router.use(protect, adminOnly);

// PATCH /api/admin/wallet-mod/add
router.patch("/wallet-mod/add", async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (!userId || !amount || amount <= 0)
      return res.status(400).json({ message: "Invalid userId or amount" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    let wallet = await Wallet.findOne({ user: user._id });
    if (!wallet) {
      wallet = await Wallet.create({ user: user._id, balance: 0 });
    }

    // Add funds
    wallet.balance += amount;
    await wallet.save();

    // Create transaction record
    const transaction = await Transaction.create({
      user: user._id,
      type: "Deposit",
      amount,
      status: "Approved", // manual admin override
      meta: { note: "Admin Mod Box: manual deposit" },
    });

    res.json({ message: `Added $${amount} to ${user.username}'s wallet`, wallet, transaction });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update wallet" });
  }
});

// PATCH /api/admin/wallet-mod/subtract
router.patch("/wallet-mod/subtract", async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (!userId || !amount || amount <= 0)
      return res.status(400).json({ message: "Invalid userId or amount" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    let wallet = await Wallet.findOne({ user: user._id });
    if (!wallet) {
      wallet = await Wallet.create({ user: user._id, balance: 0 });
    }

    if (wallet.balance < amount)
      return res.status(400).json({ message: "Insufficient balance" });

    // Subtract funds
    wallet.balance -= amount;
    await wallet.save();

    // Create transaction record
    const transaction = await Transaction.create({
      user: user._id,
      type: "Withdraw",
      amount,
      status: "Approved", // manual admin override
      meta: { note: "Admin Mod Box: manual withdrawal" },
    });

    res.json({ message: `Subtracted $${amount} from ${user.username}'s wallet`, wallet, transaction });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update wallet" });
  }
});


// ----- WALLET MOD -----
router.patch("/wallet-mod/add", adminAddBalance);
router.patch("/wallet-mod/subtract", adminSubtractBalance);
export default router;
