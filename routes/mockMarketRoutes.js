import express from "express";

const router = express.Router();

// Supported mock pairs with base prices
const pairs = {
  "BTC/USDT": 27000,
  "ETH/USDT": 1800,
  "BNB/USDT": 250,
  "SOL/USDT": 20,
};

// In-memory candles store per pair
const candleStore = {};

// Utility: generate 1 candle from last
function generateCandle(lastCandle, basePrice) {
  const base = lastCandle ? lastCandle.close : basePrice;
  const open = base;
  const high = open + (Math.random() - 0.4) * basePrice * 0.002; // ±0.2%
  const low = open - (Math.random() - 0.4) * basePrice * 0.002;
  const close = low + Math.random() * (high - low);
  const volume = Math.random() * 100;

  return {
    time: Date.now(),
    open,
    high,
    low,
    close,
    volume,
  };
}

// Initialize candles per pair
function bootstrapCandles() {
  for (const pair in pairs) {
    if (!candleStore[pair]) {
      candleStore[pair] = [];
      let c = generateCandle(null, pairs[pair]);
      for (let i = 0; i < 50; i++) {
        c = generateCandle(c, pairs[pair]);
        candleStore[pair].push(c);
      }
    }
  }
}
bootstrapCandles();

// === GET Candles ===
router.get("/candles", (req, res) => {
  const { pair = "BTC/USDT", limit = 50 } = req.query;
  if (!pairs[pair]) {
    return res.status(400).json({ message: "Unsupported pair" });
  }

  // generate new candle
  const last = candleStore[pair][candleStore[pair].length - 1];
  const newCandle = generateCandle(last, pairs[pair]);
  candleStore[pair].push(newCandle);

  // keep rolling window
  if (candleStore[pair].length > limit) {
    candleStore[pair] = candleStore[pair].slice(-limit);
  }

  res.json(candleStore[pair]);
});

// === GET Price ===
router.get("/price", (req, res) => {
  const { pair = "BTC/USDT" } = req.query;
  if (!pairs[pair]) {
    return res.status(400).json({ message: "Unsupported pair" });
  }

  const last = candleStore[pair][candleStore[pair].length - 1];
  res.json({
    pair,
    price: last.close,
    time: last.time,
  });
});

export default router;

