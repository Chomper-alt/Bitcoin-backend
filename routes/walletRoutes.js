import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Wallet from "../models/wallet.js";
import Transaction from "../models/Transaction.js";

const router = express.Router();

// GET /api/wallet/balance
router.get("/balance", protect, async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ user: req.user._id });
    if (!wallet) {
      wallet = await Wallet.create({ user: req.user._id, balance: 0 });
    }
    res.json({ balance: wallet.balance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch balance" });
  }
});

// GET /api/wallet/transactions
router.get("/transactions", protect, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ transactions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
});

// POST /api/wallet/deposit
router.post("/deposit", protect, async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ message: "Invalid amount" });

    // Create a pending transaction
    const transaction = await Transaction.create({
      user: req.user._id,
      type: "Deposit",
      amount,
      status: "Pending",
    });

    res.json({ message: "Deposit submitted, pending admin approval", transaction });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Deposit failed" });
  }
});


// POST /api/wallet/withdraw
router.post("/withdraw", protect, async (req, res) => {
  try {
    const { amount, currency, address } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }
    if (!currency || !["BTC", "ETH", "USDT"].includes(currency)) {
      return res.status(400).json({ message: "Invalid currency selected" });
    }
    if (!address) {
      return res.status(400).json({ message: "Wallet address is required" });
    }

    const wallet = await Wallet.findOne({ user: req.user._id });
    if (!wallet) {
      return res.status(400).json({ message: "Wallet not found" });
    }
    if (wallet.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Create pending withdrawal transaction
    const transaction = await Transaction.create({
      user: req.user._id,
      type: "Withdraw",
      currency,
      address,
      amount,
      status: "Pending",
    });

    res.json({
      message: "Withdrawal submitted, pending admin approval",
      transaction,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Withdrawal failed" });
  }
});



export default router;
