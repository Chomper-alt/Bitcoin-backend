// services/replay.js
// Market Replay, a Shop tool (config/replayConfig.js). The server serves a past day's 1-minute
// candles to members who own the tool, and keeps their finished replays. The replay itself runs
// in the browser (bitcoin-frontend/src/dashboard/trade/replayEngine.js) with the practice
// terminal's rules, so pausing and 10x speed stay smooth. Replays never count towards practice
// stats, mentorship or VIP XP, and the replay balance is not money.
import axios from "axios";
import mongoose from "mongoose";
import ReplaySession from "../models/ReplaySession.js";
import { ownedItems } from "./shop.js";
import { SHOP_ITEMS } from "../config/shopConfig.js";
import { PRACTICE_PAIRS } from "../config/practiceConfig.js";
import { FUTURES_FEE, MAX_LEVERAGE } from "../config/futuresConfig.js";
import { PRACTICE_FEE } from "../config/practiceConfig.js";
import { FAMOUS_DAYS, REPLAY_FIRST_DAY, REPLAY_ITEM, REPLAY_MAX_SAVED, REPLAY_MAX_TRADES, REPLAY_SIZES } from "../config/replayConfig.js";
import { LIVE_PAIRS } from "../utils/marketPrice.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const DAY = 86400000;
const TIMEOUT_MS = 8000;

/** Whether this member can use Market Replay: they bought it, or they're an admin. */
export async function ownsReplay(user) {
  if (user?.role === "admin") return true;
  return Boolean((await ownedItems(user._id))[REPLAY_ITEM]);
}

async function requireReplay(user) {
  if (!(await ownsReplay(user))) throw fail(403, "Market Replay is a Shop tool. Buy it in the Shop to replay past market days.");
}

const yesterday = () => new Date(Date.now() - DAY).toISOString().slice(0, 10);

/** A YYYY-MM-DD day from the first replay day to yesterday (UTC), or a 400. */
export function replayDate(v) {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(`${v}T00:00:00Z`))) throw fail(400, "Choose a day");
  if (new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) !== v) throw fail(400, "Choose a day");
  if (v < REPLAY_FIRST_DAY || v > yesterday()) throw fail(400, `Choose a day from ${REPLAY_FIRST_DAY} to yesterday`);
  return v;
}

const replayPair = (v) => {
  const p = String(v || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (!PRACTICE_PAIRS[p] || !LIVE_PAIRS[p]) throw fail(400, "Choose a coin from the list");
  return p;
};

export async function replayHome(user) {
  const owned = await ownsReplay(user);
  const item = SHOP_ITEMS[REPLAY_ITEM];
  return {
    owned,
    item: { id: item.id, label: item.label, priceUsd: item.priceUsd, description: item.description },
    pairs: Object.entries(PRACTICE_PAIRS).map(([pair, p]) => ({ pair, label: p.label, name: p.name, spread: p.spread })),
    famous: FAMOUS_DAYS,
    firstDay: REPLAY_FIRST_DAY,
    lastDay: yesterday(),
    sizes: REPLAY_SIZES,
    rules: { spotFee: PRACTICE_FEE, futuresFee: FUTURES_FEE, maxLeverage: MAX_LEVERAGE },
    sessions: owned ? await mySessions(user._id) : [],
  };
}

// ---------- Past candles ----------
// A past day never changes, so fetched days are kept in memory (the most recent ones).
const cache = new Map(); // "BTCUSDT:2022-11-08" -> { history, day, source }
const CACHE_DAYS = 40;
const remember = (key, v) => {
  cache.delete(key);
  cache.set(key, v);
  while (cache.size > CACHE_DAYS) cache.delete(cache.keys().next().value);
};

// Rows are [time (seconds), open, high, low, close].
const binanceRows = (rows) => rows.map((r) => [Math.floor(r[0] / 1000), +r[1], +r[2], +r[3], +r[4]]);

async function fromBinance(host, symbol, start, end) {
  const out = [];
  let from = start;
  while (from < end) {
    const { data } = await axios.get(`https://${host}/api/v3/klines`, { params: { symbol, interval: "1m", startTime: from, endTime: end - 1, limit: 1000 }, timeout: TIMEOUT_MS });
    if (!Array.isArray(data) || !data.length) break;
    out.push(...binanceRows(data));
    const last = data.at(-1)[0];
    if (last + 60000 <= from) break;
    from = last + 60000;
  }
  return out;
}

async function fromCoinbase(product, start, end) {
  const out = [];
  for (let from = start; from < end; from += 300 * 60000) {
    const to = Math.min(end, from + 300 * 60000) - 60000;
    const { data } = await axios.get(`https://api.exchange.coinbase.com/products/${product}/candles`, {
      params: { granularity: 60, start: new Date(from).toISOString(), end: new Date(to).toISOString() },
      timeout: TIMEOUT_MS,
    });
    // Coinbase rows: [time, low, high, open, close, volume], newest first.
    if (Array.isArray(data)) out.push(...data.map((r) => [r[0], +r[3], +r[2], +r[1], +r[4]]));
  }
  return out.sort((a, b) => a[0] - b[0]);
}

const clean = (rows, start, end) => {
  const seen = new Set();
  return rows.filter((r) => r[0] * 1000 >= start && r[0] * 1000 < end && r.slice(1).every((v) => v > 0) && !seen.has(r[0]) && seen.add(r[0]));
};

/**
 * One day's 1-minute candles for replay, with the day before as chart history:
 * { pair, date, history: [[t,o,h,l,c]...], day: [[t,o,h,l,c]...], source }.
 */
export async function replayCandles(user, query = {}) {
  await requireReplay(user);
  const pair = replayPair(query.pair);
  const date = replayDate(query.date);
  const key = `${pair}:${date}`;
  const hit = cache.get(key);
  if (hit) return { pair, date, ...hit };
  const dayStart = Date.parse(`${date}T00:00:00Z`);
  const start = dayStart - DAY;
  const end = dayStart + DAY;
  const meta = LIVE_PAIRS[pair];
  const sources = [
    ["binance", () => fromBinance("api.binance.com", meta.binance, start, end)],
    ["binance.us", () => fromBinance("api.binance.us", meta.binance, start, end)],
    ["coinbase", () => (meta.coinbase ? fromCoinbase(meta.coinbase, start, end) : [])],
  ];
  for (const [name, get] of sources) {
    try {
      const rows = clean(await get(), start, end);
      const day = rows.filter((r) => r[0] * 1000 >= dayStart);
      // Most of the day must be there; a coin that wasn't trading yet has nothing to replay.
      if (day.length < 1200) continue;
      const v = { history: rows.filter((r) => r[0] * 1000 < dayStart), day, source: name };
      remember(key, v);
      return { pair, date, ...v };
    } catch {
      /* next source */
    }
  }
  throw fail(404, `There's no full day of ${PRACTICE_PAIRS[pair].label} prices for ${date}. Try another day or coin.`);
}

// ---------- Finished replays ----------
const num = (v, min, max) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};
const at = (v, from, to) => {
  const d = new Date(v);
  return Number.isNaN(d.getTime()) || d.getTime() < from || d.getTime() > to ? null : d;
};
const view = (s) => ({
  id: String(s._id),
  pair: s.pair,
  date: s.date,
  famous: s.famous,
  mode: s.mode,
  startBalance: s.startBalance,
  endBalance: s.endBalance,
  result: Math.round((s.endBalance - s.startBalance) * 100) / 100,
  trades: s.trades,
  note: s.note,
  createdAt: s.createdAt,
});

export async function mySessions(userId) {
  const rows = await ReplaySession.find({ user: userId }).sort({ createdAt: -1 }).limit(REPLAY_MAX_SAVED).lean();
  return rows.map(view);
}

/**
 * Keep a finished replay. The browser ran it, so this only checks the shape; the result is the
 * member's own record and counts nowhere else.
 */
export async function saveSession(user, body = {}) {
  await requireReplay(user);
  const pair = replayPair(body.pair);
  const date = replayDate(body.date);
  const mode = body.mode === "futures" ? "futures" : body.mode === "spot" ? "spot" : null;
  if (!mode) throw fail(400, "Choose spot or futures");
  const startBalance = REPLAY_SIZES.includes(Number(body.startBalance)) ? Number(body.startBalance) : null;
  if (!startBalance) throw fail(400, "Choose a starting balance");
  const endBalance = num(body.endBalance, 0, startBalance * 1000);
  if (endBalance === null) throw fail(400, "The result is missing");
  const dayStart = Date.parse(`${date}T00:00:00Z`);
  const raw = Array.isArray(body.trades) ? body.trades.slice(0, REPLAY_MAX_TRADES) : [];
  const trades = raw
    .map((t) => ({
      side: t?.side === "short" && mode === "futures" ? "short" : "long",
      leverage: mode === "futures" ? num(t?.leverage, 1, MAX_LEVERAGE) || 1 : 1,
      quantity: num(t?.quantity, 0, 1e12),
      entryPrice: num(t?.entryPrice, 0, 1e9),
      exitPrice: num(t?.exitPrice, 0, 1e9),
      profitLoss: num(t?.profitLoss, -1e12, 1e12),
      fees: num(t?.fees, 0, 1e12) || 0,
      funding: num(t?.funding, -1e12, 1e12) || 0,
      reason: typeof t?.reason === "string" ? t.reason.slice(0, 20) : "",
      openedAt: at(t?.openedAt, dayStart, dayStart + DAY),
      closedAt: at(t?.closedAt, dayStart, dayStart + DAY),
    }))
    .filter((t) => t.quantity !== null && t.entryPrice !== null && t.exitPrice !== null && t.profitLoss !== null);
  const famous = FAMOUS_DAYS.find((f) => f.id === body.famous && f.date === date && f.pair === pair)?.id || "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1000) : "";
  const s = await ReplaySession.create({ user: user._id, pair, date, famous, mode, startBalance, endBalance: Math.round(endBalance * 100) / 100, trades, note });
  // Keep the most recent ones only.
  const old = await ReplaySession.find({ user: user._id }).sort({ createdAt: -1 }).skip(REPLAY_MAX_SAVED).select("_id").lean();
  if (old.length) await ReplaySession.deleteMany({ _id: { $in: old.map((o) => o._id) } });
  return { session: view(s.toObject ? s.toObject() : s) };
}

export async function deleteSession(user, id) {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Replay not found");
  const r = await ReplaySession.deleteOne({ _id: id, user: user._id });
  if (!r.deletedCount) throw fail(404, "Replay not found");
  return { ok: true };
}
