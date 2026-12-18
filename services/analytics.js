// services/analytics.js
// Advanced Analytics, a Shop tool (config/analyticsConfig.js), over a member's closed spot and
// futures practice trades. Old timed trades are left out: they had no stop, target or size in coins.
//
// R is the result divided by the risk taken: |entry - first stop| x the coins bought, so a trade
// that loses exactly what was planned is -1R (a little more after fees). The first stop is kept as
// `initialStop`; trades from before that field use their stop if it wasn't trailing (`estimated`).
// The best and worst price during a trade come from market candles and are kept on the trade.
import mongoose from "mongoose";
import PracticeTrade from "../models/PracticeTrade.js";
import PracticeAccount from "../models/PracticeAccount.js";
import FuturesPosition from "../models/FuturesPosition.js";
import FuturesAccount from "../models/FuturesAccount.js";
import { SHOP_ITEMS } from "../config/shopConfig.js";
import { ANALYTICS_ITEM, FEW_TRADES, LIST_TRADES, MAX_TAGS, MAX_TRADES, MEASURE_BATCH, PERIODS, SUGGESTED_TAGS, TAG_LENGTH } from "../config/analyticsConfig.js";
import { ownsItem } from "./shop.js";
import { statsOf } from "./practiceTrading.js";
import { getPriceRange } from "../utils/candles.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const r2 = (v) => Math.round(v * 100) / 100;
const DAY = 86400000;
const MODELS = { spot: PracticeTrade, futures: FuturesPosition };

const requireAnalytics = async (user) => {
  if (!(await ownsItem(user, ANALYTICS_ITEM))) throw fail(403, "Advanced Analytics is a Shop tool. Buy it in the Shop to use it.");
};

// ---------- One trade ----------
/** A spot trade or futures position in one shape, with its R and how far it went each way. */
export function readTrade(t, market) {
  const long = market === "spot" || t.side === "long";
  const entry = market === "spot" ? t.openPrice : t.entryPrice;
  const exit = (market === "spot" ? t.closePrice : t.exitPrice) ?? null;
  const quantity = t.initialQuantity ?? t.quantity ?? 0;
  const dir = long ? 1 : -1;
  const isRisk = (stop) => stop != null && dir * (entry - stop) > 0;
  const recorded = isRisk(t.initialStop);
  const stop = recorded ? t.initialStop : t.initialStop == null && !t.trailPct && isRisk(t.stopLoss) ? t.stopLoss : null;
  const riskPrice = stop == null ? null : Math.abs(entry - stop);
  const riskUsd = riskPrice ? riskPrice * quantity : null;
  const result = t.profitLoss || 0;
  const out = {
    id: String(t._id),
    market,
    pair: t.pair,
    side: long ? "long" : "short",
    leverage: t.leverage || 1,
    status: t.status,
    entry,
    exit,
    stop,
    result: r2(result),
    r: riskUsd ? r2(result / riskUsd) : null,
    estimated: riskUsd ? !recorded : false,
    reason: t.closeReason || "manual",
    tags: t.tags || [],
    openedAt: t.createdAt,
    closedAt: t.closedAt || null,
    best: null,
  };
  const { high, low } = t.excursion || {};
  if (high > 0 && low > 0) {
    const favour = Math.max(0, dir * ((long ? high : low) - entry));
    const against = Math.max(0, dir * (entry - (long ? low : high)));
    out.best = {
      forPct: r2((favour / entry) * 100),
      againstPct: r2((against / entry) * 100),
      forR: riskPrice ? r2(favour / riskPrice) : null,
      againstR: riskPrice ? r2(against / riskPrice) : null,
      // Share of the best move that was still there at the close.
      kept: favour > 0 && exit != null ? Math.round(((dir * (exit - entry)) / favour) * 100) : null,
    };
  }
  return out;
}

// ---------- Groups ----------
const avg = (list) => (list.length ? r2(list.reduce((s, v) => s + v, 0) / list.length) : null);

function group(trades, keysOf, order) {
  const map = new Map();
  for (const t of trades) {
    for (const key of keysOf(t)) {
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    }
  }
  const rows = [...map].map(([key, list]) => {
    const wins = list.filter((t) => t.result > 0).length;
    return {
      key,
      trades: list.length,
      wins,
      winRate: Math.round((wins / list.length) * 1000) / 10,
      net: r2(list.reduce((s, t) => s + t.result, 0)),
      average: avg(list.map((t) => t.result)),
      averageR: avg(list.filter((t) => t.r != null).map((t) => t.r)),
      few: list.length < FEW_TRADES,
    };
  });
  return order ? rows.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)) : rows.sort((a, b) => b.trades - a.trades || String(a.key).localeCompare(String(b.key)));
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 24 }, (_, h) => h);
const R_BANDS = [
  ["Below -2R", (r) => r < -2],
  ["-2R to -1R", (r) => r >= -2 && r < -1],
  ["-1R to 0", (r) => r >= -1 && r < 0],
  ["0 to 1R", (r) => r >= 0 && r < 1],
  ["1R to 2R", (r) => r >= 1 && r < 2],
  ["2R to 3R", (r) => r >= 2 && r < 3],
  ["3R or more", (r) => r >= 3],
];

/** The member's time zone, or UTC if it isn't a real one. */
export function zoneOf(tz) {
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: String(tz || "UTC").slice(0, 60) }).resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
}

/** Everything the page shows, from closed trades in readTrade's shape. */
export function analyse(trades, tz = "UTC") {
  const list = [...trades].sort((a, b) => new Date(a.closedAt) - new Date(b.closedAt));
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "numeric", hourCycle: "h23" });
  const opened = (t) => {
    const parts = Object.fromEntries(fmt.formatToParts(new Date(t.openedAt)).map((p) => [p.type, p.value]));
    return { day: parts.weekday, hour: Number(parts.hour) % 24 };
  };
  let total = 0;
  const curve = list.map((t) => ({ at: t.closedAt, total: (total = r2(total + t.result)), result: t.result }));
  const withR = list.filter((t) => t.r != null);
  const measured = list.filter((t) => t.best);
  const moves = (part) => ({
    trades: part.length,
    forPct: avg(part.map((t) => t.best.forPct)),
    againstPct: avg(part.map((t) => t.best.againstPct)),
    forR: avg(part.filter((t) => t.best.forR != null).map((t) => t.best.forR)),
    againstR: avg(part.filter((t) => t.best.againstR != null).map((t) => t.best.againstR)),
  });
  const winners = measured.filter((t) => t.result > 0);
  const losers = measured.filter((t) => t.result <= 0);
  return {
    curve,
    byCoin: group(list, (t) => [t.pair]),
    byTag: group(list, (t) => (t.tags.length ? t.tags : ["No tag"])),
    byWeekday: group(list, (t) => [opened(t).day], WEEKDAYS),
    byHour: group(list, (t) => [opened(t).hour], HOURS),
    bySide: group(list, (t) => [t.side], ["long", "short"]),
    byReason: group(list, (t) => [t.reason]),
    r: {
      trades: withR.length,
      withoutStop: list.length - withR.length,
      estimated: withR.filter((t) => t.estimated).length,
      average: avg(withR.map((t) => t.r)),
      total: r2(withR.reduce((s, t) => s + t.r, 0)),
      best: withR.length ? Math.max(...withR.map((t) => t.r)) : null,
      worst: withR.length ? Math.min(...withR.map((t) => t.r)) : null,
      bands: R_BANDS.map(([label, test]) => ({ label, trades: withR.filter((t) => test(t.r)).length })),
    },
    moves: {
      measured: measured.length,
      winners: moves(winners),
      losers: moves(losers),
      winnersKept: avg(winners.filter((t) => t.best.kept != null).map((t) => t.best.kept)),
      losersOnceUp1R: losers.filter((t) => t.best.forR != null && t.best.forR >= 1).length,
      losersWithR: losers.filter((t) => t.best.forR != null).length,
    },
  };
}

// ---------- The page ----------
const marketsOf = (v) => (v === "spot" || v === "futures" ? [v] : ["spot", "futures"]);

async function closedTrades(userId, markets, period, limit = MAX_TRADES) {
  const out = [];
  for (const market of markets) {
    const where = { user: userId, status: "closed", ...(market === "spot" ? { kind: "spot" } : {}) };
    if (period === "reset") {
      const account = await (market === "spot" ? PracticeAccount : FuturesAccount).findOne({ user: userId }).lean();
      if (account?.resetAt) where.closedAt = { $gte: account.resetAt };
    } else if (PERIODS[period]) where.closedAt = { $gte: new Date(Date.now() - PERIODS[period] * DAY) };
    const rows = await MODELS[market].find(where).sort({ closedAt: -1 }).limit(limit).lean();
    out.push(...rows.map((raw) => ({ raw, market })));
  }
  return out;
}

const periodOf = (v) => (Object.hasOwn(PERIODS, String(v)) ? String(v) : "reset");

export async function analyticsHome(user, query = {}) {
  const item = SHOP_ITEMS[ANALYTICS_ITEM];
  const base = { item: { id: item.id, label: item.label, priceUsd: item.priceUsd, description: item.description } };
  if (!(await ownsItem(user, ANALYTICS_ITEM))) return { owned: false, ...base };
  const markets = marketsOf(query.market);
  const period = periodOf(query.period);
  const tz = zoneOf(query.tz);
  const rows = await closedTrades(user._id, markets, period);
  const trades = rows.map(({ raw, market }) => readTrade(raw, market));
  const { trades: count, winRate, netProfit, expectancy, profitFactor, feesPaid } = statsOf(rows.map((x) => x.raw), 0);
  return {
    owned: true,
    ...base,
    market: markets.length === 1 ? markets[0] : "all",
    period,
    tz,
    few: FEW_TRADES,
    summary: { trades: count, winRate, netProfit, expectancy, profitFactor, feesPaid },
    ...analyse(trades, tz),
    unmeasured: trades.filter((t) => !t.best).length,
    list: trades.sort((a, b) => new Date(b.closedAt) - new Date(a.closedAt)).slice(0, LIST_TRADES),
    tags: await tagList(user._id),
  };
}

/**
 * Look up the best and worst price of closed trades that don't have them yet, a few at a time.
 * The page calls this until `remaining` is 0 or a round measures nothing (prices unavailable).
 */
export async function measureTrades(user, body = {}) {
  await requireAnalytics(user);
  const rows = await closedTrades(user._id, marketsOf(body.market), periodOf(body.period));
  const todo = rows.filter(({ raw }) => !(raw.excursion?.high > 0)).sort((a, b) => new Date(b.raw.closedAt) - new Date(a.raw.closedAt));
  const done = await Promise.all(
    todo.slice(0, MEASURE_BATCH).map(async ({ raw, market }) => {
      const entry = market === "spot" ? raw.openPrice : raw.entryPrice;
      const exit = market === "spot" ? raw.closePrice : raw.exitPrice;
      try {
        const range = await getPriceRange(raw.pair, new Date(raw.createdAt).getTime(), new Date(raw.closedAt).getTime());
        // Only whole candles inside the trade are used, so the entry and exit are added.
        const prices = [entry, exit, range.high, range.low].filter((v) => v > 0);
        await MODELS[market].updateOne({ _id: raw._id }, { $set: { excursion: { high: Math.max(...prices), low: Math.min(...prices) } } });
        return true;
      } catch {
        return false;
      }
    })
  );
  const measured = done.filter(Boolean).length;
  return { measured, remaining: todo.length - measured };
}

// ---------- Setup tags ----------
export function cleanTags(v) {
  if (!Array.isArray(v)) throw fail(400, "Send the tags as a list");
  const out = [];
  for (const raw of v) {
    const tag = typeof raw === "string" ? raw.replace(/\s+/g, " ").trim() : "";
    if (!tag) continue;
    if (tag.length > TAG_LENGTH) throw fail(400, `A tag can be up to ${TAG_LENGTH} characters`);
    if (!out.some((t) => t.toLowerCase() === tag.toLowerCase())) out.push(tag);
  }
  if (out.length > MAX_TAGS) throw fail(400, `A trade can have up to ${MAX_TAGS} tags`);
  return out;
}

async function tagList(userId) {
  const [a, b] = await Promise.all([PracticeTrade.distinct("tags", { user: userId }), FuturesPosition.distinct("tags", { user: userId })]);
  const out = [];
  for (const t of [...a, ...b].filter((x) => typeof x === "string" && x).sort((x, y) => x.localeCompare(y)).concat(SUGGESTED_TAGS))
    if (!out.some((x) => x.toLowerCase() === t.toLowerCase())) out.push(t);
  return out.slice(0, 60);
}

/** For the journal: whether this member can tag trades, and the tags to offer. */
export async function myTags(user) {
  if (!(await ownsItem(user, ANALYTICS_ITEM))) return { owned: false, tags: [], max: MAX_TAGS };
  return { owned: true, tags: await tagList(user._id), max: MAX_TAGS };
}

export async function setTags(user, market, id, body = {}) {
  await requireAnalytics(user);
  const Model = Object.hasOwn(MODELS, market) ? MODELS[market] : null;
  if (!Model || !mongoose.isValidObjectId(id)) throw fail(404, "Trade not found");
  // Keep one spelling per tag, so "breakout" and "Breakout" are the same group.
  const known = await tagList(user._id);
  const tags = cleanTags(body.tags).map((t) => known.find((k) => k.toLowerCase() === t.toLowerCase()) || t);
  const res = await Model.findOneAndUpdate({ _id: id, user: user._id }, { $set: { tags } }, { new: true });
  if (!res) throw fail(404, "Trade not found");
  return { id: String(id), tags };
}
