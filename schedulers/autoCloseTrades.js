// schedulers/autoCloseTrades.js
// Closes expired live trades at the real market price (see utils/marketPrice.js).
// Runs every 10 seconds so a trade is settled close to its expiry time.
import cron from "node-cron";
import { autoCloseExpiredTrades } from "../controllers/liveTradeController.js";

let running = false;

cron.schedule("*/10 * * * * *", async () => {
  if (running) return; // don't overlap if a run is slow (e.g. a price provider timing out)
  running = true;
  try {
    await autoCloseExpiredTrades();
  } finally {
    running = false;
  }
});

console.log("[AutoClose] Scheduler started (every 10s, market prices)...");
