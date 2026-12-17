// utils/candles.js
// Price candles for the practice terminal's chart, from Binance's public data with
// Binance US and Coinbase as fallbacks. Cached briefly, since every open terminal asks.
import axios from "axios";
import { LIVE_PAIRS, normalizeSymbol } from "./marketPrice.js";

// Chart intervals the terminal offers, with Coinbase's granularity in seconds.
export const INTERVALS = { "1m": 60, "5m": 300, "15m": 900, "1h": 3600, "4h": 14400, "1d": 86400 };
const LIMIT = 300;
const CACHE_MS = 15000;
const TIMEOUT_MS = 4000;
const cache = new Map(); // "BTCUSDT:15m" -> { candles, at }

const fail = (status, message) => Object.assign(new Error(message), { status });

// Binance kline rows: [openTime, open, high, low, close, volume, ...]
const fromBinance = (rows) => rows.map((r) => ({ time: Math.floor(r[0] / 1000), open: +r[1], high: +r[2], low: +r[3], close: +r[4] }));

// Coinbase rows: [time, low, high, open, close, volume], newest first; no 4h, so build it from 1h.
function fromCoinbase(rows, seconds) {
  const asc = rows.map((r) => ({ time: r[0], low: +r[1], high: +r[2], open: +r[3], close: +r[4] })).sort((a, b) => a.time - b.time);
  if (seconds !== 14400) return asc;
  const out = [];
  for (const c of asc) {
    const t = Math.floor(c.time / 14400) * 14400;
    const last = out.at(-1);
    if (last && last.time === t) Object.assign(last, { high: Math.max(last.high, c.high), low: Math.min(last.low, c.low), close: c.close });
    else out.push({ ...c, time: t });
  }
  return out;
}

const sources = [
  { name: "binance", get: (m, i) => `https://api.binance.com/api/v3/klines?symbol=${m.binance}&interval=${i}&limit=${LIMIT}`, read: fromBinance },
  { name: "binance.us", get: (m, i) => `https://api.binance.us/api/v3/klines?symbol=${m.binance}&interval=${i}&limit=${LIMIT}`, read: fromBinance },
  {
    name: "coinbase",
    get: (m, i) => (m.coinbase ? `https://api.exchange.coinbase.com/products/${m.coinbase}/candles?granularity=${i === "4h" ? 3600 : INTERVALS[i]}` : null),
    read: (rows, i) => fromCoinbase(rows, INTERVALS[i]),
  },
];

/** Up to 300 candles, oldest first: { time (seconds), open, high, low, close }. */
export async function getCandles(pair, interval = "15m") {
  const symbol = normalizeSymbol(pair);
  const meta = LIVE_PAIRS[symbol];
  if (!meta) throw fail(400, "Choose one of the practice pairs");
  if (!INTERVALS[interval]) throw fail(400, "Choose a chart interval");
  const key = `${symbol}:${interval}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return { pair: symbol, interval, candles: hit.candles, source: hit.source };
  for (const s of sources) {
    const url = s.get(meta, interval);
    if (!url) continue;
    try {
      const { data } = await axios.get(url, { timeout: TIMEOUT_MS });
      const candles = Array.isArray(data) ? s.read(data, interval).filter((c) => c.close > 0) : [];
      if (candles.length) {
        cache.set(key, { candles, source: s.name, at: Date.now() });
        return { pair: symbol, interval, candles, source: s.name };
      }
    } catch {
      /* next source */
    }
  }
  if (hit) return { pair: symbol, interval, candles: hit.candles, source: hit.source };
  throw fail(503, "Chart prices are unavailable right now. Please try again shortly.");
}
