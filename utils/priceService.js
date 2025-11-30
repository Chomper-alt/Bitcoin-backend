import axios from "axios";

const normalizePair = (pair) => {
  if (!pair) throw new Error("Pair is required");
  return pair.replace("/", "").toUpperCase(); // BTC/USDT → BTCUSDT
};

// === PRICE ===
export const getMarketPrice = async (pair) => {
  const symbol = normalizePair(pair);
  const [base, quote] = pair.split("/");

  // Try Binance
  try {
    const url = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;
    const { data } = await axios.get(url, { timeout: 8000 });
    if (data?.price) return parseFloat(data.price);
  } catch (err) {
    console.warn("⚠ Binance price fetch failed:", err.message);
  }

  // Try CoinGecko
  try {
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${base.toLowerCase()}&vs_currencies=${quote.toLowerCase()}`;
    const { data } = await axios.get(url, { timeout: 8000 });
    if (data?.[base.toLowerCase()]?.[quote.toLowerCase()]) {
      return parseFloat(data[base.toLowerCase()][quote.toLowerCase()]);
    }
  } catch (err) {
    console.warn("⚠ CoinGecko price fetch failed:", err.message);
  }

  // Try Coinbase
  try {
    const url = `https://api.exchange.coinbase.com/products/${base}-${quote}/ticker`;
    const { data } = await axios.get(url, { timeout: 8000 });
    if (data?.price) return parseFloat(data.price);
  } catch (err) {
    console.warn("⚠ Coinbase price fetch failed:", err.message);
  }

  throw new Error("All providers failed to fetch market price");
};

// === CANDLES ===
export const getMarketCandles = async (pair, interval = "1m", limit = 50) => {
  const symbol = normalizePair(pair);
  const [base, quote] = pair.split("/");

  // Try Binance
  try {
    const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
    const { data } = await axios.get(url, { timeout: 8000 });

    if (Array.isArray(data)) {
      return data.map((c) => ({
        time: c[0],
        open: parseFloat(c[1]),
        high: parseFloat(c[2]),
        low: parseFloat(c[3]),
        close: parseFloat(c[4]),
        volume: parseFloat(c[5]),
      }));
    }
  } catch (err) {
    console.warn("⚠ Binance candles fetch failed:", err.message);
  }

  // Try CoinGecko (minute-level data for 1 day)
  try {
    const url = `https://api.coingecko.com/api/v3/coins/${base.toLowerCase()}/market_chart?vs_currency=${quote.toLowerCase()}&days=1&interval=minute`;
    const { data } = await axios.get(url, { timeout: 8000 });

    if (data?.prices) {
      return data.prices.slice(-limit).map(([time, price]) => ({
        time,
        open: price,
        high: price,
        low: price,
        close: price,
        volume: 0, // Coingecko free API has no minute volume
      }));
    }
  } catch (err) {
    console.warn("⚠ CoinGecko candles fetch failed:", err.message);
  }

  // Try Coinbase (they return latest trades, not full OHLC, so we fake candles)
  try {
    const url = `https://api.exchange.coinbase.com/products/${base}-${quote}/candles?granularity=60`;
    const { data } = await axios.get(url, { timeout: 8000 });

    if (Array.isArray(data)) {
      return data
        .slice(0, limit)
        .map((c) => ({
          time: c[0] * 1000, // Coinbase returns seconds
          low: c[1],
          high: c[2],
          open: c[3],
          close: c[4],
          volume: c[5],
        }))
        .reverse(); // Coinbase returns newest first
    }
  } catch (err) {
    console.warn("⚠ Coinbase candles fetch failed:", err.message);
  }

  throw new Error("All providers failed to fetch candles");
};
