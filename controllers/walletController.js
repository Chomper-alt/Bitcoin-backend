import Wallet from "../models/Wallet.js";
import Transaction from "../models/Transaction.js";
import { handleReferralEvent } from "../utils/referralHelper.js";


// ============================
// ✅ GET USER BALANCE
// ============================
export const getBalance = async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ user: req.user.id });

    if (!wallet) {
      wallet = await Wallet.create({
        user: req.user.id,
        balance: 0,
      });
    }

    res.json({ balance: wallet.balance });
  } catch (err) {
    console.error("❌ Get Balance Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ============================
// ✅ DEPOSIT REQUEST (PENDING)
// ============================
export const deposit = async (req, res) => {
  try {
    const amount = Number(req.body.amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({ msg: "Invalid deposit amount" });
    }

    // ✅ Create pending transaction
    const tx = await Transaction.create({
      user: req.user.id,
      type: "Deposit",
      amount,
      currency: req.body.currency || "USDT",
      status: "Pending",
    });

    // ✅ SAFE referral handling
    await handleReferralEvent(req.user.id, "deposit", amount);

    res.json({
      msg: "Deposit request submitted for approval",
      transaction: tx,
    });
  } catch (err) {
    console.error("❌ Deposit Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ============================
// ✅ WITHDRAW REQUEST (PENDING)
// ============================
export const withdraw = async (req, res) => {
  try {
    const amount = Number(req.body.amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({ msg: "Invalid withdrawal amount" });
    }

    // ✅ CHECK BALANCE FIRST (FIXED USER FIELD)
    const wallet = await Wallet.findOne({ user: req.user.id });

    if (!wallet || wallet.balance < amount) {
      return res.status(400).json({ msg: "Insufficient balance" });
    }

    // ✅ Create pending withdrawal transaction
    const tx = await Transaction.create({
      user: req.user.id,
      type: "Withdraw",
      amount,
      currency: req.body.currency || "USDT",
      address: req.body.address,
      status: "Pending",
    });

    res.json({
      msg: "Withdrawal request submitted for approval",
      transaction: tx,
    });
  } catch (err) {
    console.error("❌ Withdraw Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ============================
// ✅ GET USER TRANSACTIONS
// ============================
export const getTransactions = async (req, res) => {
  try {
    const tx = await Transaction.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({ transactions: tx });
  } catch (err) {
    console.error("❌ Get Transactions Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
