import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {adminProtect} from "../middleware/adminMiddleware.js";
import Wallet from "../models/wallet.js";

const router = express.Router();

// GET /api/wallet/deposit-address
router.get("/deposit-address", protect, async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ user: req.user._id });
    if (!wallet) {
      wallet = await Wallet.create({
        user: req.user._id,
        balance: 0,
        cryptoAddresses: {
          BTC: generateDummyAddress("BTC"),
          ETH: generateDummyAddress("ETH"),
          USDT: generateDummyAddress("USDT"),
        },
      });
    }

    // If wallet exists but no addresses, generate them
    if (!wallet.cryptoAddresses) {
      wallet.cryptoAddresses = {
        BTC: generateDummyAddress("BTC"),
        ETH: generateDummyAddress("ETH"),
        USDT: generateDummyAddress("USDT"),
      };
      await wallet.save();
    }

    res.json({ address: wallet.cryptoAddresses.BTC, all: wallet.cryptoAddresses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch deposit address" });
  }
});

router.get("/admin/transactions/pending", protect, adminProtect, async (req, res) => {
  // only admin can access this
});

// Helper to generate a dummy crypto address
function generateDummyAddress(type) {
  // In real life, integrate with crypto wallet API
  return type + "_ADDR_" + Math.random().toString(36).substr(2, 15).toUpperCase();
}

export default router;
