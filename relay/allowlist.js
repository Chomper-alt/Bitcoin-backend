// relay/allowlist.js
// What the exchange relay may request. Shared by the relay (which enforces it) and the main
// backend (which only sends requests that pass it). Every request is a GET: neither exchange
// lets a GET place orders, move funds or change settings, so the relay can only read.
export const RELAY_HOSTS = ["api.binance.com", "fapi.binance.com", "api.bybit.com"];

export const RELAY_PATHS = [
  // Binance: key permissions, futures income, fills, balances, server time
  "/sapi/v1/account/apiRestrictions",
  "/fapi/v1/income",
  "/fapi/v1/userTrades",
  "/fapi/v2/balance",
  "/fapi/v1/time",
  "/api/v3/time",
  // Bybit: key info, balances, transaction logs, closed P/L, server time
  "/v5/user/query-api",
  "/v5/account/wallet-balance",
  "/v5/account/transaction-log",
  "/v5/account/contract-transaction-log",
  "/v5/position/closed-pnl",
  "/v5/market/time",
];

// Request headers the exchanges need for signed reads. Nothing else is forwarded.
export const RELAY_HEADERS = ["X-MBX-APIKEY", "X-BAPI-API-KEY", "X-BAPI-TIMESTAMP", "X-BAPI-RECV-WINDOW", "X-BAPI-SIGN"];

/** The parsed URL if the relay may fetch it, otherwise null. */
export function allowedUrl(raw) {
  let url;
  try {
    url = new URL(String(raw));
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
  if (!RELAY_HOSTS.includes(url.hostname) || !RELAY_PATHS.includes(url.pathname)) return null;
  return url;
}

export function allowedHeaders(headers = {}) {
  const out = {};
  for (const [k, v] of Object.entries(headers || {})) {
    const name = RELAY_HEADERS.find((h) => h.toLowerCase() === String(k).toLowerCase());
    if (name && typeof v === "string" && v.length <= 512) out[name] = v;
  }
  return out;
}
