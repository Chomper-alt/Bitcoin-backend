// schedulers/autoCloseTrades.js
import cron from "node-cron";
import LiveTrade from "../models/LiveTrade.js";
import Wallet from "../models/wallet.js";

// Helper: get fake market price (for demo)
const mockPrice = (pair) => {
  const base = {
    BTCUSDT: 27000,
    ETHUSDT: 1800,
    BNBUSDT: 230,
    SOLUSDT: 20,
  }[pair] || 100;
  return base + (Math.random() - 0.5) * base * 0.01; // ±1%
};

const closeExpiredTrades = async () => {
  console.log("[AutoClose] Checking for expired trades...");
  const now = new Date();

  // find all open trades that have expired
  const expiredTrades = await LiveTrade.find({
    status: "open",
    closeTime: { $lte: now },
  });

  if (expiredTrades.length === 0) {
    console.log("[AutoClose] No expired trades found.");
    return;
  }

  for (const trade of expiredTrades) {
    const closePrice = mockPrice(trade.pair);
    const isBuy = trade.direction === "buy";
    const diff = isBuy
      ? closePrice - trade.openPrice
      : trade.openPrice - closePrice;

    const profitLoss = parseFloat(((diff / trade.openPrice) * trade.capital).toFixed(2));
    const result = profitLoss > 0 ? "WIN" : "LOSS";

    trade.status = "closed";
    trade.closePrice = closePrice;
    trade.profitLoss = profitLoss;
    trade.result = result;
    trade.closedAt = now;
    await trade.save();

    // update wallet
    const wallet = await Wallet.findOne({ user: trade.user });
    if (wallet) {
      wallet.balance += profitLoss;
      await wallet.save();
    }

    console.log(
      `[AutoClose] Closed ${trade.pair} (${trade.direction}) | Result: ${result} | PnL: ${profitLoss}`
    );
  }
};

// runs every 1 minute
cron.schedule("* * * * *", closeExpiredTrades);
console.log("[AutoClose] Scheduler started...");

