// utils/marketPrice.js
// Server-side market prices for practice trading. Trades are opened and closed at the
// price this module returns, never at a price sent by the browser.
import axios from "axios";

// Pairs the practice terminal offers. Keys are normalised symbols ("BTCUSDT").
export const LIVE_PAIRS = {
  BTCUSDT: { binance: "BTCUSDT", coingecko: "bitcoin", coinbase: "BTC-USD" },
  ETHUSDT: { binance: "ETHUSDT", coingecko: "ethereum", coinbase: "ETH-USD" },
  BNBUSDT: { binance: "BNBUSDT", coingecko: "binancecoin", coinbase: null },
  SOLUSDT: { binance: "SOLUSDT", coingecko: "solana", coinbase: "SOL-USD" },
  XRPUSDT: { binance: "XRPUSDT", coingecko: "ripple", coinbase: "XRP-USD" },
  ADAUSDT: { binance: "ADAUSDT", coingecko: "cardano", coinbase: "ADA-USD" },
  DOGEUSDT: { binance: "DOGEUSDT", coingecko: "dogecoin", coinbase: "DOGE-USD" },
  AVAXUSDT: { binance: "AVAXUSDT", coingecko: "avalanche-2", coinbase: "AVAX-USD" },
  LINKUSDT: { binance: "LINKUSDT", coingecko: "chainlink", coinbase: "LINK-USD" },
  DOTUSDT: { binance: "DOTUSDT", coingecko: "polkadot", coinbase: "DOT-USD" },
  LTCUSDT: { binance: "LTCUSDT", coingecko: "litecoin", coinbase: "LTC-USD" },
};

const CACHE_MS = 3000; // reuse a price for 3s so many trades don't hammer the providers
const TIMEOUT_MS = 3000; // per provider, so a full outage fails in ~12s instead of hanging
const cache = new Map(); // symbol -> { price, source, at }

// "BINANCE:BTCUSDT", "BTC/USDT", "btcusdt" -> "BTCUSDT"
export const normalizeSymbol = (pair) =>
  String(pair || "")
    .replace(/^BINANCE:/i, "")
    .replace("/", "")
    .trim()
    .toUpperCase();

export const isSupportedPair = (pair) => Boolean(LIVE_PAIRS[normalizeSymbol(pair)]);

const positive = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const providers = [
  {
    name: "binance",
    url: (m) => `https://api.binance.com/api/v3/ticker/price?symbol=${m.binance}`,
    read: (data) => data?.price,
  },
  {
    // api.binance.com refuses some server regions (HTTP 451); binance.us serves the same symbols.
    name: "binance.us",
    url: (m) => `https://api.binance.us/api/v3/ticker/price?symbol=${m.binance}`,
    read: (data) => data?.price,
  },
  {
    name: "coinbase",
    url: (m) => (m.coinbase ? `https://api.exchange.coinbase.com/products/${m.coinbase}/ticker` : null),
    read: (data) => data?.price,
  },
  {
    name: "coingecko",
    url: (m) => `https://api.coingecko.com/api/v3/simple/price?ids=${m.coingecko}&vs_currencies=usd`,
    read: (data, m) => data?.[m.coingecko]?.usd,
  },
];

/**
 * Current market price for a live-trading pair.
 * Tries each provider in turn and throws if none answers, so callers never
 * settle a trade on a made-up price.
 * @returns {Promise<{ price: number, source: string, at: Date }>}
 */
export async function getLivePrice(pair) {
  const symbol = normalizeSymbol(pair);
  const meta = LIVE_PAIRS[symbol];
  if (!meta) throw new Error(`Unsupported pair: ${pair}`);

  const cached = cache.get(symbol);
  if (cached && Date.now() - cached.at.getTime() < CACHE_MS) return cached;

  const failures = [];
  for (const provider of providers) {
    const url = provider.url(meta);
    if (!url) continue;
    try {
      const { data } = await axios.get(url, { timeout: TIMEOUT_MS });
      const price = positive(provider.read(data, meta));
      if (price) {
        const quote = { price, source: provider.name, at: new Date() };
        cache.set(symbol, quote);
        return quote;
      }
      failures.push(`${provider.name}: no price in response`);
    } catch (err) {
      failures.push(`${provider.name}: ${err.message}`);
    }
  }

  console.warn(`[MarketPrice] No price for ${symbol}: ${failures.join("; ")}`);
  const error = new Error("Market price is unavailable right now. Please try again shortly.");
  error.status = 503;
  throw error;
}

/**
 * Current prices for several pairs at once (one request per provider), for the practice
 * order checker. Pairs no provider answers for are left out; cached prices are reused.
 * @returns {Promise<Record<string, { price: number, source: string, at: Date }>>}
 */
export async function getLivePrices(pairs) {
  const symbols = [...new Set(pairs.map(normalizeSymbol))].filter((s) => LIVE_PAIRS[s]);
  const out = {};
  let missing = [];
  for (const s of symbols) {
    const c = cache.get(s);
    if (c && Date.now() - c.at.getTime() < CACHE_MS) out[s] = c;
    else missing.push(s);
  }
  const keep = (s, price, source) => {
    const p = positive(price);
    if (!p) return;
    const quote = { price: p, source, at: new Date() };
    cache.set(s, quote);
    out[s] = quote;
  };
  for (const host of ["api.binance.com", "api.binance.us"]) {
    if (!missing.length) break;
    try {
      const list = JSON.stringify(missing.map((s) => LIVE_PAIRS[s].binance));
      const { data } = await axios.get(`https://${host}/api/v3/ticker/price?symbols=${encodeURIComponent(list)}`, { timeout: TIMEOUT_MS });
      for (const row of Array.isArray(data) ? data : []) {
        const s = Object.keys(LIVE_PAIRS).find((k) => LIVE_PAIRS[k].binance === row.symbol);
        if (s) keep(s, row.price, host === "api.binance.com" ? "binance" : "binance.us");
      }
    } catch {
      /* next provider */
    }
    missing = missing.filter((s) => !out[s]);
  }
  if (missing.length) {
    try {
      const ids = missing.map((s) => LIVE_PAIRS[s].coingecko).join(",");
      const { data } = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`, { timeout: TIMEOUT_MS });
      for (const s of missing) keep(s, data?.[LIVE_PAIRS[s].coingecko]?.usd, "coingecko");
    } catch {
      /* the rest wait for the next check */
    }
  }
  return out;
}

// For tests only.
export const _clearPriceCache = () => cache.clear();
