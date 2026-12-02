// config/academyConfig.js
// Trading Academy plans and Bitcoin payment settings.
//
// Environment variables (set in the hosting provider, not committed to git):
//   ACADEMY_BTC_XPUB            Fee wallet's extended PUBLIC key (xpub/zpub, or tpub/vpub for testing). Required.
//   ACADEMY_BTC_CHAIN           mainnet | signet | testnet4 | testnet. Default: mainnet for xpub/zpub, testnet for tpub/vpub.
//   ACADEMY_BTC_API             Override the block explorer API base URL(s), comma-separated, tried in order.
//   ACADEMY_BTC_CONFIRMATIONS   Confirmations required before access unlocks. Default: 2 on mainnet, 1 on test networks.
//   ACADEMY_CHECK_MINUTES       How often the payment checker runs. Default: 10.
//   ACADEMY_TEST_AMOUNT_SCALE   Test networks only: multiply invoice amounts (e.g. 0.01) so faucet coins are enough.
//
// With a test key (tpub/vpub) the site is in TEST MODE: only admin accounts can buy plans, and
// access paid with test coins only counts while the site is on that same test network.
import { parseExtendedKey } from "../utils/btcAddress.js";

// Each plan sets how many tracks it covers (in track order; null = every track) and which
// PDFs it may download: "none", "watermark" (account ID across each page and in the footer)
// or "footer" (account ID in the footer only). PDFs are only for books the member has
// unlocked. A higher `rank` wins when a member holds more than one unexpired plan.
export const ACADEMY_PLANS = {
  monthly: {
    id: "monthly", label: "1 month", priceUsd: 100, days: 30, rank: 1, tracks: 3, pdf: "none",
    features: ["Tracks 1–3", "Books open five at a time", "Read online"],
  },
  halfyear: {
    id: "halfyear", label: "6 months", priceUsd: 500, days: 182, rank: 2, tracks: 5, pdf: "none",
    features: ["Tracks 1–5", "Books open five at a time", "Read online"],
  },
  yearly: {
    id: "yearly", label: "1 year", priceUsd: 1000, days: 365, rank: 3, tracks: null, pdf: "watermark",
    features: ["Every track", "Books open five at a time", "PDFs of unlocked books, watermarked"],
  },
  fiveyear: {
    id: "fiveyear", label: "5 years", priceUsd: 3500, days: 1826, rank: 4, tracks: null, pdf: "footer",
    features: ["Every track", "Books open five at a time", "PDFs of unlocked books, account ID in the footer only"],
  },
};

// Shown at checkout and recorded with each invoice when accepted.
export const ACADEMY_TERMS = {
  version: "2026-12-02.2",
  points: [
    "Each plan covers the tracks shown with it, including books published later in those tracks, for the plan period: 1 month covers Tracks 1–3, 6 months Tracks 1–5, and 1 year and 5 years every track.",
    "Books open five at a time, in order. When you've finished the open books, the next five open 24 hours later.",
    "Books are read online on this site. The 1-year and 5-year plans can also download PDFs of books they have unlocked. Chapters and PDFs are marked with your account ID, and sharing them is not permitted.",
    "Buying a higher plan upgrades your access straight away; its time is added after your current plan ends.",
    "Access starts automatically once the Bitcoin payment has the required confirmations on the blockchain.",
    "Fees are non-refundable once access has started.",
    "Send the exact amount shown to the address shown, before the invoice expires. Payments sent elsewhere or to an old invoice may be lost.",
    "This is an educational product. It is not an investment, does not pay returns, and does not credit any trading balance.",
  ],
};

// Free books (whole books, including PDFs) are set in academy/catalog.js: FREE_BOOK_IDS.
// Unlocking five books at a time is in services/academyReading.js.

// Block explorers with the same (Esplora) API, tried in order: if one is down or blocked,
// the next is used.
const API_BASES = {
  mainnet: ["https://mempool.space/api", "https://blockstream.info/api"],
  signet: ["https://mempool.space/signet/api", "https://blockstream.info/signet/api"],
  testnet4: ["https://mempool.space/testnet4/api"],
  testnet: ["https://mempool.space/testnet/api", "https://blockstream.info/testnet/api"],
};

export function academySettings() {
  const xpub = (process.env.ACADEMY_BTC_XPUB || "").trim();
  let network = null;
  let configError = null;
  if (!xpub) configError = "ACADEMY_BTC_XPUB is not set";
  else {
    try {
      network = parseExtendedKey(xpub).network;
    } catch (err) {
      configError = err.message;
    }
  }
  const isTest = network === "testnet";
  const chain = process.env.ACADEMY_BTC_CHAIN || (isTest ? "testnet" : "mainnet");
  if (!configError && isTest === (chain === "mainnet")) {
    configError = `ACADEMY_BTC_CHAIN=${chain} doesn't match a ${network} key`;
  }

  return {
    enabled: !configError,
    testMode: isTest, // test network: checkout is limited to admins
    configError,
    xpub,
    network,
    chain,
    apiBases: process.env.ACADEMY_BTC_API
      ? process.env.ACADEMY_BTC_API.split(",").map((u) => u.trim()).filter(Boolean)
      : API_BASES[chain] || API_BASES.mainnet,
    confirmations: Number(process.env.ACADEMY_BTC_CONFIRMATIONS || (isTest ? 1 : 2)),
    checkMinutes: Math.max(1, Number(process.env.ACADEMY_CHECK_MINUTES || 10)),
    invoiceMinutes: 60, // how long the BTC amount is guaranteed
    latePaymentDays: 7, // keep watching expired invoices this long for late payments
    underpaymentTolerance: 0.01, // accept payments within 1% below the amount (exchange-rate wobble)
    testAmountScale: isTest ? Number(process.env.ACADEMY_TEST_AMOUNT_SCALE || 1) : 1,
  };
}
