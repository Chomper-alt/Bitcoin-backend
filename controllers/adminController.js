import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import SignalCode from "../models/SignalCode.js";
import Wallet from "../models/wallet.js"
import Ticket from "../models/Ticket.js";
import CopyTrade from "../models/CopyTrade.js";


// ----- USERS -----
export const getAllUsers = async (req, res) => {
  try {
    // Only send necessary fields to avoid leaking password hashes etc.
    const users = await User.find().select("username email firstName lastName role");

    res.json({ users }); // ✅ Wrap in { users }
  } catch (err) {
    console.error("❌ Failed to fetch users:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};


export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }
    const user = await User.findByIdAndUpdate(id, { role }, { new: true, runValidators: true })
      .select("-password -resetPasswordToken -resetPasswordExpire");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to update role" });
  }
};

export const suspendUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(id, { suspended: true }, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to suspend user" });
  }
};

export const deactivateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(id, { active: false }, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to deactivate user" });
  }
};

// ----- TRANSACTIONS -----
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "username email walletBalance")
      .sort({ createdAt: -1 });

    res.json({ transactions });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
};

export const updateTransactionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "Approved" | "Rejected"

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const transaction = await Transaction.findById(id).populate("user");
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Only pending requests can be decided; re-approving used to change the balance again.
    if (transaction.status !== "Pending") {
      return res.status(400).json({ message: `Transaction is already ${transaction.status}` });
    }

    // Admins can no longer credit balances, so deposit requests can only be rejected.
    if (status === "Approved" && transaction.type === "Deposit") {
      return res.status(400).json({ message: "Deposits can't be approved: admins can no longer credit balances." });
    }

    // Approving a withdrawal deducts it, and only if the balance still covers it.
    if (status === "Approved" && transaction.type === "Withdraw") {
      const wallet = await Wallet.findOneAndUpdate(
        { user: transaction.user._id, balance: { $gte: transaction.amount } },
        { $inc: { balance: -transaction.amount } },
        { new: true }
      );
      if (!wallet) {
        return res.status(400).json({ message: "Insufficient funds for withdrawal" });
      }
    }

    transaction.status = status;
    await transaction.save();

    res.json({ message: `Transaction ${status}`, transaction });
  } catch (err) {
    console.error("❌ Transaction update failed:", err);
    res.status(500).json({ message: "Failed to update transaction" });
  }
};

// ----- SIGNAL CODES -----
import { v4 as uuidv4 } from "uuid"; // for generating unique codes

export const getAllSignalCodes = async (req, res) => {
  try {
    const codes = await SignalCode.find()
      .populate("generatedBy", "username email")
      .sort({ createdAt: -1 });

    res.json({ codes });
  } catch (err) {
    console.error("❌ Failed to fetch signal codes:", err);
    res.status(500).json({ message: "Failed to fetch signal codes" });
  }
};

export const createSignalCode = async (req, res) => {
  try {
    const { level, durationDays, expectedProfit, commissionRate } = req.body;

    if (!level || !durationDays || !expectedProfit || !commissionRate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newCode = await SignalCode.create({
      code: uuidv4().split("-")[0].toUpperCase(), // e.g. "AB12CD"
      level,
      durationDays,
      expectedProfit,
      commissionRate,
      generatedBy: req.user._id,
    });

    res.status(201).json({ message: "Signal code created", signal: newCode });
  } catch (err) {
    console.error("❌ Failed to create signal code:", err);
    res.status(500).json({ message: "Failed to create signal code" });
  }
};

export const toggleSignalCode = async (req, res) => {
  try {
    const { id } = req.params;
    const code = await SignalCode.findById(id);
    if (!code) return res.status(404).json({ message: "Not found" });

    code.isActive = !code.isActive;
    await code.save();
    res.json({ message: `Signal ${code.isActive ? "activated" : "deactivated"}`, signal: code });
  } catch (err) {
    console.error("❌ Failed to toggle signal code:", err);
    res.status(500).json({ message: "Failed to toggle signal code" });
  }
};

export const deleteSignalCode = async (req, res) => {
  try {
    const { id } = req.params;
    await SignalCode.findByIdAndDelete(id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("❌ Failed to delete signal code:", err);
    res.status(500).json({ message: "Failed to delete signal code" });
  }
};


// ----- TICKETS -----
// --- Get all tickets ---
export const getAllTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 }); // no populate needed
    res.json(tickets);
  } catch (err) {
    console.error("Error fetching tickets:", err.message);
    res.status(500).json({ message: "Failed to fetch tickets" });
  }
};


// Reply to ticket
export const replyTicket = async (req, res) => {
  try {
    const { message } = req.body;
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    ticket.replies.push({
      message,
      admin: req.user._id,
      date: new Date(),
    });

    ticket.status = "In Progress";
    await ticket.save();

    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: "Failed to reply" });
  }
};

// Close ticket
export const closeTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    ticket.status = "Closed";
    await ticket.save();

    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: "Failed to close ticket" });
  }
};


// Admin wallet add/subtract controls were removed: balances only change through trades.

// ----- OVERVIEW STATS -----

export const getAdminStats = async (req, res) => {
  try {
    // Total users
    const totalUsers = await User.countDocuments();

    // Active users (you may define "active" differently later)
    const activeUsers = await User.countDocuments({ active: true });

    // Transactions
    const totalTransactions = await Transaction.countDocuments();

    // Pending withdrawals
    const pendingWithdrawals = await Transaction.countDocuments({
      type: "Withdraw",
      status: "Pending",
    });

    // Total deposits
    const depositsAgg = await Transaction.aggregate([
      { $match: { type: "Deposit", status: "Approved" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const totalDeposits = depositsAgg.length > 0 ? depositsAgg[0].total : 0;

    // Revenue (sum of commissions from completed copy trades)
    const revenueAgg = await CopyTrade.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$commission" } } },
    ]);
    const revenue = revenueAgg.length > 0 ? revenueAgg[0].total : 0;

    res.json({
      ok: true,
      stats: {
        totalUsers,
        activeUsers,
        totalTransactions,
        pendingWithdrawals,
        totalDeposits,
        revenue,
      },
    });
  } catch (err) {
    console.error("❌ Failed to fetch admin stats:", err);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};

