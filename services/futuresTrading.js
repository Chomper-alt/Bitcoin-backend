// services/futuresTrading.js
// Practice perpetual futures at real market prices, with a separate free practice balance (not
// money). Rules in config/futuresConfig.js; prices, spread and coins are the spot terminal's.
//
// Isolated margin: a member puts `margin` into a position and picks a leverage (1x-10x); the
// position size is margin x leverage. Longs profit when the price rises, shorts when it falls.
//   - Longs open at the buy price and close at the sell price; shorts the other way round.
//   - Every fill pays 0.05% of the position size.
//   - Every 8 hours (00:00, 08:00, 16:00 UTC) longs pay shorts 0.01% of the position value.
//     Funding is taken from, or added to, the position's margin.
//   - A position is liquidated when its margin plus its result falls to 0.5% of its value
//     (checked at the market price): its whole margin is lost.
//   - Stop-loss, take-profit and limit orders are checked every 5 seconds in the background.
//   - Above 5x leverage a stop-loss is required, and every stop must sit before liquidation.
// Nothing can go below zero: a position can lose its margin, never more.
import FuturesAccount from "../models/FuturesAccount.js";
import FuturesPosition from "../models/FuturesPosition.js";
import FuturesOrder from "../models/FuturesOrder.js";
import { getLivePrices } from "../utils/marketPrice.js";
import { PRACTICE_PAIRS } from "../config/practiceConfig.js";
import {
  DEFAULT_LEVERAGE,
  FUNDING_EVERY_HOURS,
  FUNDING_RATE,
  FUTURES_FEE,
  FUTURES_MAX_OPEN,
  FUTURES_MIN_MARGIN,
  MAINTENANCE_MARGIN,
  MAX_LEVERAGE,
  STOP_REQUIRED_ABOVE,
} from "../config/futuresConfig.js";
import { DEFAULT_SIZE, PRACTICE_SIZES, fail, firstStop, level, pairOf, partOf, quote, round, sides, statsOf, text, trailOf } from "./practiceTrading.js";

const roundQty = (v) => Math.round(v * 1e8) / 1e8;
const FUNDING_MS = FUNDING_EVERY_HOURS * 3600 * 1000;
const isId = (id) => /^[a-f\d]{24}$/i.test(String(id));

// ---------- Maths ----------
/** Profit or loss from the price move alone, at `price`. */
export const movePnl = (p, price) => (p.side === "long" ? p.quantity * (price - p.entryPrice) : p.quantity * (p.entryPrice - price));

/** The market price at which this position is liquidated (its margin, after funding, runs out). */
export function liquidationPrice(p) {
  const collateral = p.margin - (p.fundingPaid || 0);
  const q = p.quantity;
  const price = p.side === "long" ? (q * p.entryPrice - collateral) / (q * (1 - MAINTENANCE_MARGIN)) : (collateral + q * p.entryPrice) / (q * (1 + MAINTENANCE_MARGIN));
  return Math.max(0, price);
}

/** Whether the position's margin plus its result is at or below the maintenance margin at `price`. */
const isLiquidated = (p, price) => p.margin - (p.fundingPaid || 0) + movePnl(p, price) <= MAINTENANCE_MARGIN * p.quantity * price;

/** The price a position closes at: longs sell at the bid, shorts buy back at the ask. */
const exitSide = (p, q) => (p.side === "long" ? q.bid : q.ask);

/**
 * A trailing stop's level when the best exit price so far is `peak`: longs trail below it and
 * shorts above it, and the stop only ever tightens.
 */
export const trailedStop = (p, stop, peak, pct) =>
  p.side === "long" ? Math.max(stop ?? 0, peak * (1 - pct)) : Math.min(stop ?? Infinity, peak * (1 + pct));

/** Whether `price` is a better exit than the trailing stop's peak so far. */
const newPeak = (p, price) => (p.side === "long" ? price > (p.trailPeak || 0) : price < (p.trailPeak ?? Infinity));

/** The most recent funding time (00:00, 08:00 or 16:00 UTC). */
export const lastFundingTime = (now = Date.now()) => new Date(Math.floor(now / FUNDING_MS) * FUNDING_MS);

// ---------- Account ----------
export async function futuresAccount(userId) {
  const existing = await FuturesAccount.findOne({ user: userId });
  if (existing) return existing;
  try {
    return await FuturesAccount.create({ user: userId, size: DEFAULT_SIZE, balance: DEFAULT_SIZE });
  } catch (err) {
    if (err?.code === 11000) return FuturesAccount.findOne({ user: userId });
    throw err;
  }
}

const openCount = async (userId) =>
  (await FuturesPosition.countDocuments({ user: userId, status: "open" })) + (await FuturesOrder.countDocuments({ user: userId, status: "open" }));

const leverageOf = (v) => {
  const n = v === undefined || v === null || v === "" ? DEFAULT_LEVERAGE : Number(v);
  if (!Number.isInteger(n) || n < 1 || n > MAX_LEVERAGE) throw fail(400, `Choose a leverage from 1x to ${MAX_LEVERAGE}x`);
  return n;
};

/**
 * Check a stop-loss and take-profit against the price they're measured from and the position's
 * liquidation price. `p` is the position (or the one an order would open).
 */
function checkLevels(p, { stopLoss, takeProfit }, ref) {
  const long = p.side === "long";
  if (p.leverage > STOP_REQUIRED_ABOVE && stopLoss == null) throw fail(400, `Above ${STOP_REQUIRED_ABOVE}x leverage a stop-loss is required`);
  if (stopLoss != null && (long ? !(stopLoss < ref) : !(stopLoss > ref))) throw fail(400, long ? "A long's stop-loss must be below the price" : "A short's stop-loss must be above the price");
  if (takeProfit != null && (long ? !(takeProfit > ref) : !(takeProfit < ref))) throw fail(400, long ? "A long's take-profit must be above the price" : "A short's take-profit must be below the price");
  if (stopLoss != null) {
    const liq = liquidationPrice(p);
    if (long ? stopLoss <= liq : stopLoss >= liq) throw fail(400, `Your stop-loss is past the liquidation price ($${round(liq)}): move it closer, or lower the leverage`);
  }
}

// ---------- Opening and closing ----------
async function openPosition({ userId, symbol, side, leverage, margin, price, stopLoss, takeProfit, note, order = null, source, trailPct = null, trailPeak = null }) {
  const account = await futuresAccount(userId);
  const size = margin * leverage;
  return FuturesPosition.create({
    user: userId,
    pair: symbol,
    side,
    leverage,
    margin: round(margin),
    quantity: roundQty(size / price),
    entryPrice: price,
    entrySource: source,
    accountSize: account.size,
    entryFee: round(size * FUTURES_FEE),
    stopLoss,
    initialStop: stopLoss ?? null,
    takeProfit,
    trailPct,
    trailPeak,
    note,
    order,
    status: "open",
  });
}

/**
 * Close a position. `reason` "liquidation" loses the whole margin; otherwise it closes at the
 * exit-side price and the margin plus the result, less the closing fee, goes back to the balance.
 */
async function closePosition(p, q, reason) {
  const liquidated = reason === "liquidation";
  const exitPrice = liquidated ? liquidationPrice(p) : exitSide(p, q);
  const exitFee = liquidated ? 0 : round(p.quantity * exitPrice * FUTURES_FEE);
  const returned = liquidated ? 0 : Math.max(0, round(p.margin - (p.fundingPaid || 0) + movePnl(p, exitPrice) - exitFee));
  const profitLoss = round((p.realizedPnl || 0) + returned - p.margin - (p.entryFee || 0));
  const closed = await FuturesPosition.findOneAndUpdate(
    { _id: p._id, status: "open" },
    { $inc: { exitFee }, $set: { status: "closed", exitPrice, exitSource: q.source, profitLoss, closeReason: reason, closedAt: new Date() } },
    { new: true }
  );
  if (!closed) return null;
  if (returned > 0) await FuturesAccount.updateOne({ user: p.user }, { $inc: { balance: returned } });
  return closed;
}

/**
 * Close part of a position at the exit-side price. The part takes its share of the margin, opening
 * fee and funding with it, so the rest keeps the same leverage and liquidation price.
 */
async function closePart(p, q, fraction) {
  const part = roundQty(p.quantity * fraction);
  const ratio = part / p.quantity;
  const marginShare = round(p.margin * ratio);
  if (marginShare < FUTURES_MIN_MARGIN || p.margin - marginShare < FUTURES_MIN_MARGIN)
    throw fail(400, `Both the part you close and the part left open need at least $${FUTURES_MIN_MARGIN} of margin`);
  const price = exitSide(p, q);
  const fee = round(part * price * FUTURES_FEE);
  const entryFeeShare = round((p.entryFee || 0) * ratio);
  const fundingShare = round((p.fundingPaid || 0) * ratio);
  const returned = Math.max(0, round(marginShare - fundingShare + movePnl({ ...p, quantity: part }, price) - fee));
  const profitLoss = round(returned - marginShare - entryFeeShare);
  const updated = await FuturesPosition.findOneAndUpdate(
    { _id: p._id, status: "open", quantity: p.quantity },
    {
      $set: {
        quantity: roundQty(p.quantity - part),
        margin: round(p.margin - marginShare),
        entryFee: round((p.entryFee || 0) - entryFeeShare),
        fundingPaid: round((p.fundingPaid || 0) - fundingShare),
        initialQuantity: p.initialQuantity ?? p.quantity,
        initialMargin: p.initialMargin ?? p.margin,
      },
      $inc: { realizedPnl: profitLoss, exitFee: fee },
      $push: { partials: { quantity: part, price, fee, entryFeeShare, fundingShare, profitLoss, at: new Date() } },
    },
    { new: true }
  );
  if (!updated) throw fail(409, "This position changed: refresh and try again");
  if (returned > 0) await FuturesAccount.updateOne({ user: p.user }, { $inc: { balance: returned } });
  return updated;
}

/**
 * Open a long or short. `type` "market" fills now; "limit" waits for the price: a long below the
 * market, a short above it. Body: pair, side, type, leverage, margin, limitPrice, stopLoss,
 * takeProfit, note.
 */
export async function placeFuturesOrder(userId, body = {}) {
  const symbol = pairOf(body.pair);
  const side = body.side === "short" ? "short" : body.side === "long" ? "long" : null;
  if (!side) throw fail(400, "Choose long or short");
  const type = body.type === "limit" ? "limit" : "market";
  const leverage = leverageOf(body.leverage);
  const margin = round(Number(body.margin));
  if (!Number.isFinite(margin) || margin < FUTURES_MIN_MARGIN) throw fail(400, `The smallest margin is $${FUTURES_MIN_MARGIN}`);
  const stopLoss = level(body.stopLoss, "stop-loss");
  const takeProfit = level(body.takeProfit, "take-profit");
  const trailPct = trailOf(body.trailPct);
  const note = text(body.note, 1000);
  if ((await openCount(userId)) >= FUTURES_MAX_OPEN) throw fail(409, `You can have up to ${FUTURES_MAX_OPEN} open positions and orders. Close or cancel one first.`);

  const q = await quote(symbol);
  const cost = round(margin + margin * leverage * FUTURES_FEE);
  let price;
  if (type === "market") price = side === "long" ? q.ask : q.bid;
  else {
    price = level(body.limitPrice, "limit price");
    if (!price) throw fail(400, "Enter the price to open at");
    if (side === "long" && price >= q.ask) throw fail(400, "A long limit at or above the market price fills straight away: use a market order");
    if (side === "short" && price <= q.bid) throw fail(400, "A short limit at or below the market price fills straight away: use a market order");
  }
  const draft = { side, leverage, margin, quantity: (margin * leverage) / price, entryPrice: price, fundingPaid: 0 };
  // A trailing stop starts its distance from the price the position opens at.
  const stop = trailPct ? trailedStop(draft, stopLoss, price, trailPct) : stopLoss;
  checkLevels(draft, { stopLoss: stop, takeProfit }, price);

  const account = await futuresAccount(userId);
  const updated = await FuturesAccount.findOneAndUpdate({ _id: account._id, balance: { $gte: cost } }, { $inc: { balance: -cost } }, { new: true });
  if (!updated) throw fail(400, "That's more than your futures balance (including the 0.05% fee)");
  try {
    if (type === "market") {
      const position = await openPosition({ userId, symbol, side, leverage, margin, price, stopLoss: stop, takeProfit, note, source: q.source, trailPct, trailPeak: trailPct ? price : null });
      return { position, balance: round(updated.balance) };
    }
    const order = await FuturesOrder.create({ user: userId, pair: symbol, side, leverage, limitPrice: price, margin, reserved: cost, stopLoss, takeProfit, trailPct, note, status: "open" });
    return { order, balance: round(updated.balance) };
  } catch (err) {
    await FuturesAccount.updateOne({ _id: account._id }, { $inc: { balance: cost } });
    throw err;
  }
}

export async function cancelFuturesOrder(userId, orderId, reason = "Cancelled") {
  if (!isId(orderId)) throw fail(404, "Order not found");
  const order = await FuturesOrder.findOneAndUpdate(
    { _id: orderId, user: userId, status: "open" },
    { $set: { status: "cancelled", cancelledAt: new Date(), cancelReason: reason } },
    { new: true }
  );
  if (!order) throw fail(404, "Order not found");
  const account = await FuturesAccount.findOneAndUpdate({ user: userId }, { $inc: { balance: order.reserved } }, { new: true });
  return { order, balance: round(account.balance) };
}

async function fillOrder(order, q) {
  const price = order.side === "long" ? Math.min(q.ask, order.limitPrice) : Math.max(q.bid, order.limitPrice);
  const claimed = await FuturesOrder.findOneAndUpdate({ _id: order._id, status: "open" }, { $set: { status: "filled", filledAt: new Date() } }, { new: true });
  if (!claimed) return null;
  const position = await openPosition({
    userId: order.user,
    symbol: order.pair,
    side: order.side,
    leverage: order.leverage,
    margin: order.margin,
    price,
    stopLoss: order.trailPct ? trailedStop(order, order.stopLoss, price, order.trailPct) : order.stopLoss,
    takeProfit: order.takeProfit,
    trailPct: order.trailPct || null,
    trailPeak: order.trailPct ? price : null,
    note: order.note,
    order: order._id,
    source: q.source,
  });
  await FuturesOrder.updateOne({ _id: order._id }, { $set: { position: position._id } });
  const left = round(order.reserved - order.margin - position.entryFee);
  if (left > 0) await FuturesAccount.updateOne({ user: order.user }, { $inc: { balance: left } });
  return position;
}

/** Why a position should close at these prices, if it should: liquidation first, then stop, then target. */
export function triggerOf(p, q) {
  if (isLiquidated(p, q.price)) return "liquidation";
  const exit = exitSide(p, q);
  if (p.side === "long") {
    if (p.stopLoss != null && exit <= p.stopLoss) return p.trailPct ? "trailing-stop" : "stop-loss";
    if (p.takeProfit != null && exit >= p.takeProfit) return "take-profit";
  } else {
    if (p.stopLoss != null && exit >= p.stopLoss) return p.trailPct ? "trailing-stop" : "stop-loss";
    if (p.takeProfit != null && exit <= p.takeProfit) return "take-profit";
  }
  return null;
}

/** The background check: liquidations, stops, targets and limit orders, one price request for all. */
export async function checkFuturesTriggers() {
  const [positions, orders] = await Promise.all([FuturesPosition.find({ status: "open" }).lean(), FuturesOrder.find({ status: "open" }).lean()]);
  if (!positions.length && !orders.length) return { closed: 0, liquidated: 0, filled: 0 };
  const prices = await getLivePrices([...positions.map((p) => p.pair), ...orders.map((o) => o.pair)]);
  let closed = 0;
  let liquidated = 0;
  let filled = 0;
  for (const p of positions) {
    const live = prices[p.pair];
    if (!live) continue;
    const q = { ...sides(p.pair, live.price), source: live.source };
    const exit = exitSide(p, q);
    if (p.trailPct && newPeak(p, exit)) {
      const stopLoss = trailedStop(p, p.stopLoss, exit, p.trailPct);
      await FuturesPosition.updateOne({ _id: p._id, status: "open" }, { $set: { trailPeak: exit, stopLoss } });
      Object.assign(p, { trailPeak: exit, stopLoss });
    }
    const reason = triggerOf(p, q);
    if (reason && (await closePosition(p, q, reason))) reason === "liquidation" ? liquidated++ : closed++;
  }
  for (const o of orders) {
    const live = prices[o.pair];
    if (!live) continue;
    const q = { ...sides(o.pair, live.price), source: live.source };
    const reached = o.side === "long" ? q.ask <= o.limitPrice : q.bid >= o.limitPrice;
    if (reached && (await fillOrder(o, q))) filled++;
  }
  return { closed, liquidated, filled };
}

/**
 * Funding: positions open at the last funding time that haven't paid it yet. Longs pay 0.01% of
 * the position value at the market price, shorts receive it, through their margin. Safe to run
 * as often as wanted: each funding time is charged once.
 */
export async function applyFunding(now = Date.now()) {
  const at = lastFundingTime(now);
  const due = await FuturesPosition.find({ status: "open", createdAt: { $lt: at }, $or: [{ lastFundingAt: null }, { lastFundingAt: { $lt: at } }] }).lean();
  if (!due.length) return { charged: 0 };
  let prices = {};
  try {
    prices = await getLivePrices(due.map((p) => p.pair));
  } catch {
    /* use the entry price below */
  }
  let charged = 0;
  for (const p of due) {
    const price = prices[p.pair]?.price || p.entryPrice;
    const amount = Math.round(p.quantity * price * FUNDING_RATE * 10000) / 10000;
    const res = await FuturesPosition.updateOne(
      { _id: p._id, status: "open", $or: [{ lastFundingAt: null }, { lastFundingAt: { $lt: at } }] },
      { $inc: { fundingPaid: p.side === "long" ? amount : -amount }, $set: { lastFundingAt: at } }
    );
    if (res.modifiedCount) charged++;
  }
  return { charged };
}

// ---------- Member requests ----------
const withLiquidation = (p) => {
  const o = typeof p.toObject === "function" ? p.toObject() : p;
  return { ...o, liquidationPrice: o.status === "open" ? round(liquidationPrice(o) * 1e6) / 1e6 : null, size: round(o.margin * o.leverage) };
};

export async function futuresAccountView(userId) {
  const account = await futuresAccount(userId);
  const [open, orders] = await Promise.all([
    FuturesPosition.find({ user: userId, status: "open" }).select("margin fundingPaid").lean(),
    FuturesOrder.find({ user: userId, status: "open" }).select("reserved").lean(),
  ]);
  return {
    balance: round(account.balance),
    inPositions: round(open.reduce((s, p) => s + p.margin - (p.fundingPaid || 0), 0)),
    inOrders: round(orders.reduce((s, o) => s + (o.reserved || 0), 0)),
    size: account.size,
    sizes: PRACTICE_SIZES,
    resets: account.resets,
    fee: FUTURES_FEE,
    maxLeverage: MAX_LEVERAGE,
    defaultLeverage: DEFAULT_LEVERAGE,
    stopRequiredAbove: STOP_REQUIRED_ABOVE,
    maintenanceMargin: MAINTENANCE_MARGIN,
    fundingRate: FUNDING_RATE,
    nextFundingAt: new Date(lastFundingTime().getTime() + FUNDING_MS),
    maxOpen: FUTURES_MAX_OPEN,
    minMargin: FUTURES_MIN_MARGIN,
    pairs: Object.entries(PRACTICE_PAIRS).map(([symbol, p]) => ({ symbol, ...p })),
  };
}

export async function myPositions(userId) {
  const list = await FuturesPosition.find({ user: userId }).sort({ createdAt: -1 }).limit(200).lean();
  return { positions: list.map(withLiquidation) };
}

export async function myFuturesOrders(userId) {
  return { orders: await FuturesOrder.find({ user: userId }).sort({ createdAt: -1 }).limit(100) };
}

/** Close a position, or with `percent` (1-99) only that share of it. */
export async function closeFuturesPosition(userId, id, { percent } = {}) {
  if (!isId(id)) throw fail(404, "Position not found");
  const p = await FuturesPosition.findOne({ _id: id, user: userId }).lean();
  if (!p) throw fail(404, "Position not found");
  const fraction = percent === undefined || percent === null || percent === "" || Number(percent) === 100 ? null : partOf(percent);
  if (fraction && p.status !== "open") throw fail(409, "Only open positions can be partly closed");
  if (p.status === "open") {
    const q = await quote(p.pair);
    if (isLiquidated(p, q.price)) await closePosition(p, q, "liquidation");
    else if (fraction) await closePart(p, q, fraction);
    else await closePosition(p, q, "manual");
  }
  const account = await futuresAccount(userId);
  return { position: withLiquidation(await FuturesPosition.findById(p._id).lean()), balance: round(account.balance) };
}

/** Change an open position's stop-loss or take-profit, or its journal note and review. */
export async function updateFuturesPosition(userId, id, body = {}) {
  if (!isId(id)) throw fail(404, "Position not found");
  const p = await FuturesPosition.findOne({ _id: id, user: userId }).lean();
  if (!p) throw fail(404, "Position not found");
  const set = {};
  if (body.note !== undefined) set.note = text(body.note, 1000);
  if (body.review !== undefined) set.review = text(body.review, 1000);
  if (body.stopLoss !== undefined || body.takeProfit !== undefined || body.trailPct !== undefined) {
    if (p.status !== "open") throw fail(409, "Only open positions have a stop-loss and take-profit");
    const q = await quote(p.pair);
    let stopLoss = body.stopLoss !== undefined ? level(body.stopLoss, "stop-loss") : p.stopLoss;
    const takeProfit = body.takeProfit !== undefined ? level(body.takeProfit, "take-profit") : p.takeProfit;
    if (body.trailPct !== undefined) {
      const trailPct = trailOf(body.trailPct);
      set.trailPct = trailPct;
      set.trailPeak = trailPct ? exitSide(p, q) : null;
      if (trailPct) stopLoss = trailedStop(p, stopLoss, exitSide(p, q), trailPct);
    }
    checkLevels(p, { stopLoss, takeProfit }, exitSide(p, q));
    set.stopLoss = stopLoss;
    const first = firstStop(p.side, p.entryPrice, p, stopLoss);
    if (first != null) set.initialStop = first;
    set.takeProfit = takeProfit;
  }
  await FuturesPosition.updateOne({ _id: p._id }, { $set: set });
  return { position: withLiquidation(await FuturesPosition.findById(p._id).lean()) };
}

/** Start the futures balance again at a chosen size; pending orders are cancelled. */
export async function resetFuturesAccount(userId, size) {
  const n = Number(size);
  if (!PRACTICE_SIZES.includes(n)) throw fail(400, "Choose one of the practice balance sizes");
  if (await FuturesPosition.exists({ user: userId, status: "open" })) throw fail(409, "Close your open positions first");
  await FuturesOrder.updateMany({ user: userId, status: "open" }, { $set: { status: "cancelled", cancelledAt: new Date(), cancelReason: "Balance reset" } });
  await futuresAccount(userId);
  await FuturesAccount.updateOne({ user: userId }, { $set: { size: n, balance: n, resetAt: new Date() }, $inc: { resets: 1 } });
  return futuresAccountView(userId);
}

/** Futures stats since the last reset: the spot stats plus liquidations and funding. */
export async function futuresStats(userId) {
  const account = await futuresAccount(userId);
  const since = account.resetAt || account.createdAt || new Date(0);
  const closed = await FuturesPosition.find({ user: userId, status: "closed", closedAt: { $gte: since } }).lean();
  return {
    since,
    size: account.size,
    stats: {
      ...statsOf(closed, account.size),
      liquidations: closed.filter((p) => p.closeReason === "liquidation").length,
      fundingPaid: round(closed.reduce((s, p) => s + (p.fundingPaid || 0) + (p.partials || []).reduce((a, x) => a + (x.fundingShare || 0), 0), 0)),
      longs: closed.filter((p) => p.side === "long").length,
      shorts: closed.filter((p) => p.side === "short").length,
    },
  };
}
