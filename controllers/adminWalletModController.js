
import Wallet from "../models/Wallet.js";
import User from "../models/User.js";

// Add funds to user wallet
export const addWalletFunds = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || !amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid user or amount" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    let wallet = await Wallet.findOne({ user: userId });
    if (!wallet) {
      wallet = await Wallet.create({ user: userId, balance: 0 });
    }

    wallet.balance += Number(amount);
    await wallet.save();

    res.json({
      message: `Successfully added $${amount} to ${user.username}'s wallet.`,
      balance: wallet.balance,
    });
  } catch (err) {
    console.error("❌ Add Wallet Funds Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Subtract funds from user wallet
export const subtractWalletFunds = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || !amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid user or amount" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    let wallet = await Wallet.findOne({ user: userId });
    if (!wallet) return res.status(400).json({ message: "Wallet not found" });

    if (wallet.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    wallet.balance -= Number(amount);
    await wallet.save();

    res.json({
      message: `Successfully subtracted $${amount} from ${user.username}'s wallet.`,
      balance: wallet.balance,
    });
  } catch (err) {
    console.error("❌ Subtract Wallet Funds Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
