// utils/marketPrice.js
// Server-side market prices for live trading. Trades are opened and closed at the
// price this module returns, never at a price sent by the browser.
import axios from "axios";

// Pairs the live trading page offers. Keys are normalised symbols ("BTCUSDT").
export const LIVE_PAIRS = {
  BTCUSDT: { binance: "BTCUSDT", coingecko: "bitcoin", coinbase: "BTC-USD" },
  ETHUSDT: { binance: "ETHUSDT", coingecko: "ethereum", coinbase: "ETH-USD" },
  BNBUSDT: { binance: "BNBUSDT", coingecko: "binancecoin", coinbase: null },
  SOLUSDT: { binance: "SOLUSDT", coingecko: "solana", coinbase: "SOL-USD" },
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

// For tests only.
export const _clearPriceCache = () => cache.clear();
