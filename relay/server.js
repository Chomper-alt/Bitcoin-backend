// relay/server.js
// Exchange relay: a tiny separate service, deployed in a region Binance and Bybit serve
// (for example Render's Frankfurt region), so mentors' read-only record checks don't come
// from the main server's US location.
//
// It only makes GET requests, only to the exchange addresses and paths in allowlist.js, and
// only for callers holding RELAY_SECRET (the main backend). It stores and logs nothing about
// the requests: no keys, signatures, URLs or responses.
//
// Render: New → Web Service, same repository, region Frankfurt.
//   Build command: echo relay      Start command: node relay/server.js
//   Environment:   RELAY_SECRET = a long random value (the same value goes in the main
//                  backend's EXCHANGE_RELAY_SECRET)
// Uses only Node built-ins (Node 18+).
import http from "node:http";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allowedHeaders, allowedUrl } from "./allowlist.js";

const MAX_BODY = 16 * 1024;
const TIMEOUT_MS = 15000;

const send = (res, status, data) => {
  const body = JSON.stringify(data);
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store", "Content-Length": Buffer.byteLength(body) });
  res.end(body);
};

const secretOk = (given, secret) => {
  if (!secret || secret.length < 32 || typeof given !== "string") return false;
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size <= MAX_BODY) chunks.push(c); // past the limit: read and discard the rest, then refuse
    });
    req.on("end", () => (size > MAX_BODY ? reject(Object.assign(new Error("too large"), { status: 413 })) : resolve(Buffer.concat(chunks).toString("utf8"))));
    req.on("error", reject);
  });

export function createRelay({ secret = process.env.RELAY_SECRET, fetchImpl = (...a) => globalThis.fetch(...a) } = {}) {
  return http.createServer(async (req, res) => {
    try {
      if (req.method === "GET" && req.url === "/health") return send(res, 200, { ok: true, configured: Boolean(secret && secret.length >= 32) });
      if (req.method !== "POST" || req.url !== "/fetch") return send(res, 404, { message: "Not found" });
      if (!secretOk(req.headers["x-relay-secret"], secret)) return send(res, 401, { message: "Not allowed" });

      let input;
      try {
        input = JSON.parse(await readBody(req));
      } catch (err) {
        return send(res, err.status || 400, { message: "Bad request" });
      }
      const url = allowedUrl(input?.url);
      if (!url) return send(res, 403, { message: "That address isn't allowed" });

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        const upstream = await fetchImpl(url.toString(), { method: "GET", headers: allowedHeaders(input.headers), signal: controller.signal, redirect: "error" });
        const text = await upstream.text();
        return send(res, 200, { status: upstream.status, body: text.slice(0, 5 * 1024 * 1024) });
      } catch {
        return send(res, 502, { message: "The exchange didn't respond" });
      } finally {
        clearTimeout(timer);
      }
    } catch {
      if (!res.headersSent) send(res, 500, { message: "Relay error" });
    }
  });
}

// Started directly (node relay/server.js): listen on Render's port.
const isMain = process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
if (isMain) {
  const port = Number(process.env.PORT) || 10000;
  if (!process.env.RELAY_SECRET || process.env.RELAY_SECRET.length < 32) console.warn("RELAY_SECRET is missing or shorter than 32 characters: every request will be refused.");
  createRelay().listen(port, () => console.log(`Exchange relay listening on ${port}`));
}
