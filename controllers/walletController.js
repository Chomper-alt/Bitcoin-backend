import Wallet from "../models/Wallet.js";
import Transaction from "../models/Transaction.js";
import { handleReferralEvent } from "../utils/referralHelper.js";

// Get user balance
export const getBalance = async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ userId: req.user.id });
    if (!wallet) wallet = await Wallet.create({ userId: req.user.id, balance: 0 });
    res.json({ balance: wallet.balance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Deposit request (Pending until admin approves)
export const deposit = async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!amount || amount <= 0) return res.status(400).json({ msg: "Invalid deposit amount" });

    // create a pending transaction
    const tx = await Transaction.create({
      user: req.user.id,
      type: "Deposit",
      amount,
      currency: req.body.currency || "USDT",
      status: "Pending",
    });

    res.json({ msg: "Deposit request submitted for approval", transaction: tx });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

await handleReferralEvent(req.user._id, "deposit", depositAmount);

// Withdraw request (Pending until admin approves)
export const withdraw = async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!amount || amount <= 0) return res.status(400).json({ msg: "Invalid withdrawal amount" });

    // optional: check balance first
    const wallet = await Wallet.findOne({ userId: req.user.id });
    if (!wallet || wallet.balance < amount)
      return res.status(400).json({ msg: "Insufficient balance" });

    // create a pending transaction
    const tx = await Transaction.create({
      user: req.user.id,
      type: "Withdraw",
      amount,
      currency: req.body.currency || "USDT",
      address: req.body.address, // required for withdraw
      status: "Pending",
    });

    res.json({ msg: "Withdrawal request submitted for approval", transaction: tx });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Get user transactions
export const getTransactions = async (req, res) => {
  try {
    const tx = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ transactions: tx });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


