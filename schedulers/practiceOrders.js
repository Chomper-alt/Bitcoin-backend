// schedulers/practiceOrders.js
// Practice trading: every few seconds, sell positions whose stop-loss or take-profit price is
// reached and fill limit orders whose price is reached, so they work with the page closed.
import cron from "node-cron";
import { checkTriggers } from "../services/practiceTrading.js";
import { applyFunding, checkFuturesTriggers } from "../services/futuresTrading.js";

let running = false;

cron.schedule("*/5 * * * * *", async () => {
  if (running) return; // don't overlap if a price provider is slow
  running = true;
  try {
    await checkTriggers();
  } catch (err) {
    console.error("[Practice] order check failed:", err.message);
  }
  try {
    await checkFuturesTriggers(); // liquidations, stops, targets, limit orders
  } catch (err) {
    console.error("[Practice] futures check failed:", err.message);
  } finally {
    running = false;
  }
});

// Futures funding every 8 hours (00:00, 08:00, 16:00 UTC). Checked every minute so a restart
// near a funding time doesn't miss it; each funding time is charged once.
let funding = false;
cron.schedule("0 * * * * *", async () => {
  if (funding) return;
  funding = true;
  try {
    await applyFunding();
  } catch (err) {
    console.error("[Practice] futures funding failed:", err.message);
  } finally {
    funding = false;
  }
});
