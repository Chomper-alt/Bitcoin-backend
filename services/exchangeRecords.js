// services/exchangeRecords.js
// Reads a mentor applicant's real-money futures record from Binance (USDⓈ-M) or Bybit (USDT
// perpetuals) with a READ-ONLY API key. Keys that can trade, transfer or withdraw are refused
// before anything else is read. Only GET requests are ever made.
//
// Returns { trades, adjustments, startEquity, from, to } for measureRecord(), covering the last
// 90 days (Binance keeps about three months of account history).
//
// Note: both exchanges refuse requests from some countries, including the US. The server must
// run in a region they serve (on Render, for example Frankfurt or Singapore).
import crypto from "node:crypto";
import { exchangeFetch } from "../utils/exchangeRelay.js";

export const EXCHANGES = {
  binance: { id: "binance", label: "Binance (USDⓈ-M futures)" },
  bybit: { id: "bybit", label: "Bybit (USDT perpetuals)" },
};

const DAY = 86400000;
const WINDOW_DAYS = 90;
const STEP = 7 * DAY; // both exchanges limit history queries to 7-day windows

const fail = (status, message) => Object.assign(new Error(message), { status });
const hmac = (secret, text) => crypto.createHmac("sha256", secret).update(text).digest("hex");
const num = (v) => Number(v) || 0;

function windows(from, to) {
  const out = [];
  for (let s = from; s < to; s += STEP) out.push([s, Math.min(to, s + STEP - 1)]);
  return out;
}

async function getJson(fetchImpl, url, headers) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetchImpl(url, { method: "GET", headers, signal: controller.signal });
    let body = null;
    try {
      body = await res.json();
    } catch {
      /* not JSON */
    }
    return { status: res.status, body };
  } catch {
    throw fail(502, "The exchange didn't respond. Please try again in a few minutes.");
  } finally {
    clearTimeout(timer);
  }
}

const regionBlocked = () =>
  fail(503, "The exchange refused our server's location. The site owners need to set up the exchange relay in a region the exchange serves.");

// ---------- Binance ----------
function binanceClient({ apiKey, apiSecret, fetchImpl }) {
  return async (base, path, params = {}) => {
    const qs = new URLSearchParams({ ...params, recvWindow: "10000", timestamp: String(Date.now()) }).toString();
    const url = `${base}${path}?${qs}&signature=${hmac(apiSecret, qs)}`;
    const { status, body } = await getJson(fetchImpl, url, { "X-MBX-APIKEY": apiKey });
    if (status === 451 || status === 403) throw regionBlocked();
    if (status === 401 || [-2014, -2015, -1022].includes(body?.code)) {
      throw fail(400, "Binance didn't accept this API key. Check the key and secret, and that the key isn't limited to other IP addresses.");
    }
    if (status !== 200) throw fail(502, `Binance returned an error${body?.msg ? `: ${body.msg}` : ""}. Please try again later.`);
    return body;
  };
}

// Every permission that could move money or place orders must be off.
const BINANCE_DANGEROUS = [
  "enableWithdrawals",
  "enableInternalTransfer",
  "permitsUniversalTransfer",
  "enableSpotAndMarginTrading",
  "enableMargin",
  "enableFutures",
  "enableVanillaOptions",
  "enablePortfolioMarginTrading",
];

async function readBinance({ apiKey, apiSecret, fetchImpl, now }) {
  const call = binanceClient({ apiKey, apiSecret, fetchImpl });
  const SPOT = "https://api.binance.com";
  const FUT = "https://fapi.binance.com";

  const perms = await call(SPOT, "/sapi/v1/account/apiRestrictions");
  const on = BINANCE_DANGEROUS.filter((k) => perms?.[k] === true);
  if (on.length) throw fail(400, "This key can trade, transfer or withdraw. Create a new Binance API key with only \"Enable Reading\" ticked.");
  if (perms?.enableReading !== true) throw fail(400, "This key can't read account data. Tick \"Enable Reading\" on the Binance API key.");

  const to = now;
  const from = now - WINDOW_DAYS * DAY;

  // All balance changes (USDT) in the period: realized P/L, fees, funding, transfers...
  const income = new Map();
  for (const [s, e] of windows(from, to)) {
    let start = s;
    for (let page = 0; page < 50; page++) {
      const rows = await call(FUT, "/fapi/v1/income", { startTime: String(start), endTime: String(e), limit: "1000" });
      for (const r of rows || []) if (r.asset === "USDT") income.set(`${r.incomeType}:${r.tranId}:${r.tradeId || ""}`, r);
      if (!rows || rows.length < 1000) break;
      start = Number(rows[rows.length - 1].time);
    }
  }
  const incomeRows = [...income.values()];

  // Closing fills, per symbol that had realized P/L, grouped by order into trades.
  const symbols = [...new Set(incomeRows.filter((r) => r.incomeType === "REALIZED_PNL" && r.symbol).map((r) => r.symbol))];
  // Opening fees are charged to the next closing order on the same symbol, so each trade's
  // result is net of the fees for getting in and out.
  const orders = new Map();
  const chargedFillIds = new Set(); // fills whose fees are inside a trade's result
  for (const symbol of symbols) {
    const fills = [];
    for (const [s, e] of windows(from, to)) {
      fills.push(...((await call(FUT, "/fapi/v1/userTrades", { symbol, startTime: String(s), endTime: String(e), limit: "1000" })) || []));
    }
    fills.sort((a, b) => Number(a.time) - Number(b.time) || Number(a.id) - Number(b.id));
    let openingFees = 0;
    let openingIds = [];
    for (const f of fills) {
      const fee = f.commissionAsset === "USDT" ? num(f.commission) : 0;
      if (num(f.realizedPnl) === 0) {
        openingFees += fee;
        if (fee) openingIds.push(String(f.id));
        continue;
      }
      const key = `${symbol}:${f.orderId}`;
      const o = orders.get(key) || { closedAt: 0, pnl: 0, size: 0 };
      o.closedAt = Math.max(o.closedAt, Number(f.time));
      o.pnl += num(f.realizedPnl) - fee - openingFees;
      o.size += Math.abs(num(f.quoteQty) || num(f.qty) * num(f.price));
      orders.set(key, o);
      chargedFillIds.add(String(f.id));
      for (const id of openingIds) chargedFillIds.add(id);
      openingFees = 0;
      openingIds = [];
    }
  }
  const trades = [...orders.values()].map((o) => ({ closedAt: new Date(o.closedAt), pnl: o.pnl, size: o.size }));

  // Everything else that changed the balance. Realized P/L and the fees charged to trades are
  // already in the trades above.
  const adjustments = incomeRows
    .filter((r) => r.incomeType !== "REALIZED_PNL" && !(r.incomeType === "COMMISSION" && chargedFillIds.has(String(r.tradeId))))
    .map((r) => ({ at: new Date(Number(r.time)), amount: num(r.income), kind: r.incomeType === "TRANSFER" ? "transfer" : "other" }));

  const balances = await call(FUT, "/fapi/v2/balance");
  const balanceNow = num((balances || []).find((b) => b.asset === "USDT")?.balance);
  const change = incomeRows.reduce((s, r) => s + num(r.income), 0);
  return { trades, adjustments, startEquity: balanceNow - change, from: new Date(from), to: new Date(to) };
}

// ---------- Bybit ----------
function bybitClient({ apiKey, apiSecret, fetchImpl }) {
  return async (path, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const ts = String(Date.now());
    const recv = "10000";
    const { status, body } = await getJson(fetchImpl, `https://api.bybit.com${path}${qs ? `?${qs}` : ""}`, {
      "X-BAPI-API-KEY": apiKey,
      "X-BAPI-TIMESTAMP": ts,
      "X-BAPI-RECV-WINDOW": recv,
      "X-BAPI-SIGN": hmac(apiSecret, ts + apiKey + recv + qs),
    });
    if (status === 403) throw regionBlocked();
    if (status === 401 || [10003, 10004, 10005, 33004].includes(body?.retCode)) {
      throw fail(400, "Bybit didn't accept this API key. Check the key and secret, and that the key isn't limited to other IP addresses.");
    }
    if (status !== 200 || body?.retCode !== 0) throw fail(502, `Bybit returned an error${body?.retMsg ? `: ${body.retMsg}` : ""}. Please try again later.`);
    return body.result;
  };
}

async function bybitPages(call, path, params) {
  const rows = [];
  let cursor = "";
  for (let page = 0; page < 50; page++) {
    const result = await call(path, { ...params, ...(cursor ? { cursor } : {}) });
    rows.push(...(result?.list || []));
    cursor = result?.nextPageCursor || "";
    if (!cursor) break;
  }
  return rows;
}

async function readBybit({ apiKey, apiSecret, fetchImpl, now }) {
  const call = bybitClient({ apiKey, apiSecret, fetchImpl });

  const info = await call("/v5/user/query-api");
  if (Number(info?.readOnly) !== 1) throw fail(400, "This key can trade or withdraw. Create a new Bybit API key set to \"Read-Only\".");

  // Unified trading account, or a classic contract account.
  let accountType = "UNIFIED";
  let wallet = await call("/v5/account/wallet-balance", { accountType: "UNIFIED", coin: "USDT" }).catch(() => null);
  let coin = wallet?.list?.[0]?.coin?.find((c) => c.coin === "USDT");
  if (!coin) {
    accountType = "CONTRACT";
    wallet = await call("/v5/account/wallet-balance", { accountType: "CONTRACT", coin: "USDT" });
    coin = wallet?.list?.[0]?.coin?.find((c) => c.coin === "USDT");
  }
  const balanceNow = num(coin?.walletBalance);

  const to = now;
  const from = now - WINDOW_DAYS * DAY;
  const closed = new Map();
  const log = new Map();
  const logPath = accountType === "UNIFIED" ? "/v5/account/transaction-log" : "/v5/account/contract-transaction-log";
  for (const [s, e] of windows(from, to)) {
    const range = { startTime: String(s), endTime: String(e) };
    for (const r of await bybitPages(call, "/v5/position/closed-pnl", { category: "linear", limit: "100", ...range })) {
      if (String(r.symbol || "").endsWith("USDT")) closed.set(r.orderId || `${r.symbol}:${r.updatedTime}`, r);
    }
    const logParams = { currency: "USDT", limit: "50", ...range, ...(accountType === "UNIFIED" ? { accountType: "UNIFIED" } : {}) };
    for (const r of await bybitPages(call, logPath, logParams)) log.set(r.id || `${r.transactionTime}:${r.type}:${r.change}`, r);
  }

  // closedPnl is already net of the position's trading fees.
  const trades = [...closed.values()].map((r) => ({
    closedAt: new Date(Number(r.updatedTime || r.createdTime)),
    pnl: num(r.closedPnl),
    size: Math.abs(num(r.cumEntryValue)),
  }));
  const logRows = [...log.values()];
  // Trade results are in the trades; everything else is an adjustment.
  const adjustments = logRows
    .filter((r) => !["TRADE", "LIQUIDATION"].includes(r.type))
    .map((r) => ({ at: new Date(Number(r.transactionTime)), amount: num(r.change), kind: /^TRANSFER/.test(r.type) ? "transfer" : "other" }));
  const change = logRows.reduce((s, r) => s + num(r.change), 0);
  return { trades, adjustments, startEquity: balanceNow - change, from: new Date(from), to: new Date(to) };
}

/** Read an applicant's record. Throws {status, message} errors that are safe to show them. */
export async function readExchangeRecord(exchange, { apiKey, apiSecret }, { fetchImpl = exchangeFetch(), now = Date.now() } = {}) {
  const key = String(apiKey || "").trim();
  const secret = String(apiSecret || "").trim();
  if (!EXCHANGES[exchange]) throw fail(400, "Choose Binance or Bybit");
  if (key.length < 16 || secret.length < 16 || /\s/.test(key + secret)) throw fail(400, "Paste the full API key and secret");
  const args = { apiKey: key, apiSecret: secret, fetchImpl, now };
  return exchange === "binance" ? readBinance(args) : readBybit(args);
}
