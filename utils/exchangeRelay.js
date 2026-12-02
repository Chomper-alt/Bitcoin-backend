// utils/exchangeRelay.js
// Sends exchange requests through the exchange relay (relay/server.js) when one is set up, so
// they come from a region Binance and Bybit serve. Settings (main backend):
//   EXCHANGE_RELAY_URL     the relay's address, e.g. https://metatraderx-relay.onrender.com
//   EXCHANGE_RELAY_SECRET  the same value as the relay's RELAY_SECRET (32+ characters)
// Without them, requests go straight from this server.
import { allowedHeaders, allowedUrl } from "../relay/allowlist.js";

export function relaySettings() {
  const url = (process.env.EXCHANGE_RELAY_URL || "").trim().replace(/\/+$/, "");
  const secret = (process.env.EXCHANGE_RELAY_SECRET || "").trim();
  return { url, secret, enabled: Boolean(url && secret.length >= 32) };
}

class RelayError extends Error {}

/** fetch()-shaped: GET one allowed exchange URL through the relay. */
export function relayFetch({ url: relayUrl, secret }, fetchImpl = (...a) => globalThis.fetch(...a)) {
  return async (url, { headers, signal } = {}) => {
    if (!allowedUrl(url)) throw new RelayError("Not an allowed exchange address");
    const res = await fetchImpl(`${relayUrl}/fetch`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Relay-Secret": secret },
      body: JSON.stringify({ url, headers: allowedHeaders(headers) }),
      signal,
    });
    if (res.status !== 200) throw new RelayError(`Relay answered ${res.status}`);
    const { status, body } = await res.json();
    return { status, text: async () => body, json: async () => JSON.parse(body) };
  };
}

/** The fetch to use for exchange requests: through the relay when it's set up. */
export function exchangeFetch(fetchImpl = (...a) => globalThis.fetch(...a)) {
  const settings = relaySettings();
  return settings.enabled ? relayFetch(settings, fetchImpl) : fetchImpl;
}

// Public endpoints (no key needed): they answer normally unless our location is blocked.
const PROBES = [
  { exchange: "Binance (account)", url: "https://api.binance.com/api/v3/time", blocked: [451, 403] },
  { exchange: "Binance (futures)", url: "https://fapi.binance.com/fapi/v1/time", blocked: [451, 403] },
  { exchange: "Bybit", url: "https://api.bybit.com/v5/market/time", blocked: [403, 451] },
];

/** For the owners: can we reach each exchange from where requests go out? */
export async function checkExchangeAccess({ fetchImpl } = {}) {
  const settings = relaySettings();
  const doFetch = exchangeFetch(fetchImpl);
  const results = await Promise.all(
    PROBES.map(async (p) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        const res = await doFetch(p.url, { method: "GET", headers: {}, signal: controller.signal });
        const ok = res.status >= 200 && res.status < 300;
        return {
          exchange: p.exchange,
          status: res.status,
          ok,
          message: ok ? "Reachable" : p.blocked.includes(res.status) ? "Blocked: the exchange refuses this location" : `Unexpected answer (${res.status})`,
        };
      } catch (err) {
        return {
          exchange: p.exchange,
          status: null,
          ok: false,
          message: err instanceof RelayError ? `The relay refused or failed: ${err.message}` : "No answer (relay or exchange unreachable)",
        };
      } finally {
        clearTimeout(timer);
      }
    })
  );
  return { via: settings.enabled ? "relay" : "direct", relayUrl: settings.enabled ? settings.url : null, results };
}
