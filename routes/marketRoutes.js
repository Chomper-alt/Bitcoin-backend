import express from "express";
import { getMarketPrice, getMarketCandles } from "../utils/priceService.js";

const router = express.Router();

router.get("/price", async (req, res) => {
  try {
    const { pair } = req.query;
    const price = await getMarketPrice(pair);
    res.json({ pair, price });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/candles", async (req, res) => {
  try {
    const { pair, interval = "1m", limit = 50 } = req.query;
    const candles = await getMarketCandles(pair, interval, limit);
    res.json(candles);
  } catch (err) {
    console.error("Candles route error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

export default router;



