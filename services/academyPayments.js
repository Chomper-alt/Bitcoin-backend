// services/academyPayments.js
// Trading Academy payments in Bitcoin, verified on the blockchain.
//
// 1. A buyer picks a plan and accepts the terms; we create an invoice with a fresh
//    receiving address derived from the fee wallet's public key, priced in USD and
//    converted to BTC at that moment.
// 2. The checker (schedulers/academyPayments.js) reads the blockchain for each open
//    invoice's address via a public block explorer API.
// 3. Once the amount has enough confirmations, the invoice is marked paid and an
//    access period is created. Nobody can grant access by hand.
import axios from "axios";
import AcademyInvoice from "../models/AcademyInvoice.js";
import AcademySubscription from "../models/AcademySubscription.js";
import AcademyAddressCounter from "../models/AcademyAddressCounter.js";
import { ACADEMY_PLANS, ACADEMY_TERMS, academySettings } from "../config/academyConfig.js";
import { MENTORSHIP_PLANS, STUDENT_TERMS } from "../config/mentorshipConfig.js";
import { HPDM_TERMS } from "../config/hpdmConfig.js";
import { SHOP_ITEMS, SHOP_TERMS } from "../config/shopConfig.js";
import { FAMILY_PLANS, FAMILY_TERMS } from "../config/familyConfig.js";
import { deriveReceiveAddress } from "../utils/btcAddress.js";
import { getLivePrice } from "../utils/marketPrice.js";
import { discounted, referralDiscount } from "./referrals.js";

const SATS = 100_000_000;
const DAY_MS = 24 * 60 * 60 * 1000;

const httpError = (status, message) => Object.assign(new Error(message), { status });

// Products paid with these invoices. Academy plans grant Academy access here; other products
// register what happens when their invoice is paid (see services/mentorshipStudents.js).
const PRODUCTS = {
  academy: { plans: ACADEMY_PLANS, termsVersion: () => ACADEMY_TERMS.version },
  mentorship: { plans: MENTORSHIP_PLANS, termsVersion: () => STUDENT_TERMS.version },
  // HPDM invoices are priced per program, so they pass their own plan (see `custom` below).
  hpdm: { plans: {}, termsVersion: () => HPDM_TERMS.version },
  // Shop items are owned once paid: nothing else happens when the invoice is paid (see services/shop.js).
  shop: { plans: SHOP_ITEMS, termsVersion: () => SHOP_TERMS.version },
  // Family plans are monthly and priced without the referral discount (see services/family.js).
  family: { plans: FAMILY_PLANS, termsVersion: () => FAMILY_TERMS.version },
};
const paidHandlers = {};
export const onInvoicePaid = (product, handler) => {
  paidHandlers[product] = handler;
};
// Invoices made before products existed have no product field: they're Academy invoices.
const OTHER_PRODUCTS = Object.keys(PRODUCTS).filter((p) => p !== "academy");
const productQuery = (product) => (product === "academy" ? { product: { $nin: OTHER_PRODUCTS } } : { product });
const planLabel = (inv) => inv.planLabel || PRODUCTS[inv.product || "academy"]?.plans[inv.plan]?.label || inv.plan;

// ---------- Blockchain reads (Esplora API: mempool.space, blockstream.info) ----------
// Each read tries the configured explorers in order and uses the first that answers.
const fromAnyExplorer = async (apiBases, path, read) => {
  const failures = [];
  for (const base of apiBases) {
    try {
      const { data } = await axios.get(`${base}${path}`, { timeout: 15000, responseType: "text", transformResponse: (d) => d });
      return read(data);
    } catch (err) {
      failures.push(`${base}: ${err.message}`);
    }
  }
  throw new Error(`No block explorer answered (${failures.join("; ")})`);
};

export const chainClient = {
  tipHeight: (apiBases) =>
    fromAnyExplorer(apiBases, "/blocks/tip/height", (text) => {
      const height = Number(text);
      if (!Number.isFinite(height)) throw new Error("Bad tip height");
      return height;
    }),
  addressTxs: (apiBases, address) =>
    fromAnyExplorer(apiBases, `/address/${address}/txs`, (text) => {
      const list = JSON.parse(text);
      if (!Array.isArray(list)) throw new Error("Bad transaction list");
      return list;
    }),
};

// ---------- Access ----------
// Only access paid on the site's current network counts, so access bought with test coins
// stops counting once the real wallet's key is set.
//
// A member may hold several unexpired plans (renewals stack their time after the current
// one). Access lasts until the last of them ends, and the member gets the best of them
// straight away, so buying a higher plan upgrades immediately.
export async function getAccess(userId) {
  const { chain } = academySettings();
  const subs = await AcademySubscription.find({ user: userId, chain, endsAt: { $gt: new Date() } }).lean();
  if (!subs.length) return { active: false, plan: null, endsAt: null, tracks: 0, pdf: "none" };
  const best = subs
    .map((s) => ACADEMY_PLANS[s.plan])
    .filter(Boolean)
    .sort((a, b) => b.rank - a.rank)[0];
  if (!best) return { active: false, plan: null, endsAt: null, tracks: 0, pdf: "none" };
  return {
    active: true,
    plan: best.id,
    planLabel: best.label,
    endsAt: new Date(Math.max(...subs.map((s) => new Date(s.endsAt).getTime()))),
    tracks: best.tracks, // null = every track
    pdf: best.pdf,
  };
}

// ---------- Invoices ----------
const publicInvoice = (inv, settings) => ({
  id: inv._id,
  plan: inv.plan,
  product: inv.product || "academy",
  planLabel: planLabel(inv),
  ...(inv.shopItems?.length ? { items: inv.shopItems } : {}),
  priceUsd: inv.priceUsd,
  listPriceUsd: inv.listPriceUsd ?? inv.priceUsd,
  discountPct: inv.discountPct || 0,
  btcUsd: inv.btcUsd,
  amountSats: inv.amountSats,
  amountBtc: (inv.amountSats / SATS).toFixed(8),
  address: inv.address,
  chain: inv.chain,
  status: inv.status,
  expiresAt: inv.expiresAt,
  receivedSats: inv.receivedSats,
  pendingSats: inv.pendingSats,
  remainingSats: Math.max(0, inv.amountSats - inv.receivedSats - inv.pendingSats),
  payments: inv.payments.map((p) => ({ txid: p.txid, sats: p.sats, confirmations: p.confirmations })),
  confirmationsRequired: settings.confirmations,
  paidAt: inv.paidAt,
  receiptNumber: inv.receiptNumber,
  createdAt: inv.createdAt,
  lastCheckedAt: inv.lastCheckedAt,
});

const counterKey = (settings) => `${settings.chain}:${settings.xpub.slice(0, 16)}`;

async function nextAddressIndex(settings) {
  const counter = await AcademyAddressCounter.findOneAndUpdate(
    { key: counterKey(settings) },
    { $inc: { next: 1 } },
    { new: true, upsert: true }
  );
  return counter.next - 1;
}

// An address this user was given before and never paid to can be given to them again,
// which keeps the fee wallet's unused-address gap small. Never shared between users.
async function reusableAddress(userId, settings, client) {
  const old = await AcademyInvoice.findOne({
    user: userId,
    chain: settings.chain,
    status: { $in: ["expired", "superseded"] },
    "payments.0": { $exists: false },
  }).sort({ createdAt: -1 });
  if (!old) return null;
  try {
    const txs = await client.addressTxs(settings.apiBases, old.address);
    if (txs.length) return null; // something arrived after all; leave it for the checker
  } catch {
    return null; // can't confirm it's unused right now; use a new address instead
  }
  await AcademyInvoice.updateMany({ address: old.address, status: { $in: ["expired", "superseded"] } }, { $set: { status: "superseded" } });
  return { address: old.address, addressIndex: old.addressIndex };
}

export const canCheckout = (user, settings = academySettings()) =>
  settings.enabled && (!settings.testMode || user?.role === "admin");

// `custom` prices an invoice that isn't on a plan list: { id, label, priceUsd, listPriceUsd, discountPct }.
// Its price is final (any discount already applied by the caller).
export async function createInvoice(user, planId, { acceptTerms, client = chainClient, product = "academy", enrolment = null, hpdm = null, family = null, custom = null, shopItems = null } = {}) {
  const settings = academySettings();
  const kind = PRODUCTS[product];
  if (!kind) throw httpError(400, "Unknown product");
  if (!settings.enabled) throw httpError(503, "Payments are not available right now.");
  if (!canCheckout(user, settings)) throw httpError(403, { academy: "Academy plans aren't available yet.", shop: "The shop isn't open yet.", family: "Family plans aren't available yet." }[product] || "Mentorship plans aren't available yet.");
  const userId = user._id;
  const plan = custom ? { id: custom.id, label: custom.label, priceUsd: custom.listPriceUsd ?? custom.priceUsd } : kind.plans[planId];
  if (!plan) throw httpError(400, "Unknown plan");
  if (acceptTerms !== true) throw httpError(400, "Please accept the terms to continue");

  // The referral discount is fixed when the invoice is made.
  const pct = custom ? custom.discountPct || 0 : (await referralDiscount(user)).pct;
  const priceUsd = custom ? custom.priceUsd : discounted(plan.priceUsd, pct);
  if (!(priceUsd > 0)) throw httpError(400, "Nothing to pay");

  const now = new Date();
  const open = await AcademyInvoice.findOne({
    user: userId,
    status: "pending",
    expiresAt: { $gt: now },
    ...productQuery(product),
    ...(enrolment ? { enrolment } : {}),
    ...(hpdm ? { hpdm } : {}),
    ...(family ? { family } : {}),
  }).sort({ createdAt: -1 });
  if (open) {
    // Same plan and price: show the same invoice. A bigger discount since then gets a fresh one.
    if (open.plan === plan.id && (open.discountPct || 0) === pct && open.priceUsd === priceUsd) return publicInvoice(open, settings);
    if (open.payments.length) throw httpError(409, "A payment for your current invoice is already in progress");
    open.status = "superseded";
    await open.save();
  }

  let quote;
  try {
    quote = await getLivePrice("BTCUSDT");
  } catch {
    throw httpError(503, "The Bitcoin price is unavailable right now. Please try again shortly.");
  }

  const reused = await reusableAddress(userId, settings, client);
  const addressIndex = reused ? reused.addressIndex : await nextAddressIndex(settings);
  const address = reused ? reused.address : deriveReceiveAddress(settings.xpub, addressIndex).address;
  const amountSats = Math.ceil((priceUsd / quote.price) * SATS * settings.testAmountScale);

  const invoice = await AcademyInvoice.create({
    user: userId,
    plan: plan.id,
    product,
    ...(enrolment ? { enrolment } : {}),
    ...(hpdm ? { hpdm } : {}),
    ...(family ? { family } : {}),
    ...(custom ? { planLabel: custom.label } : {}),
    ...(shopItems ? { shopItems } : {}),
    priceUsd,
    listPriceUsd: plan.priceUsd,
    discountPct: pct,
    btcUsd: quote.price,
    amountSats,
    chain: settings.chain,
    address,
    addressIndex,
    status: "pending",
    expiresAt: new Date(now.getTime() + settings.invoiceMinutes * 60 * 1000),
    watchUntil: new Date(now.getTime() + settings.latePaymentDays * DAY_MS),
    termsVersion: kind.termsVersion(),
    termsAcceptedAt: now,
  });
  return publicInvoice(invoice, settings);
}

export async function currentInvoice(userId, { product = "academy", enrolment = null, hpdm = null, family = null, plan = null } = {}) {
  const settings = academySettings();
  const inv = await AcademyInvoice.findOne({
    user: userId,
    chain: settings.chain,
    ...productQuery(product),
    ...(enrolment ? { enrolment } : {}),
    ...(hpdm ? { hpdm } : {}),
    ...(family ? { family } : {}),
    ...(plan ? { plan } : {}),
    $or: [{ status: "pending" }, { status: "expired", watchUntil: { $gt: new Date() }, "payments.0": { $exists: true } }],
  }).sort({ createdAt: -1 });
  return inv ? publicInvoice(inv, settings) : null;
}

export async function receipts(userId) {
  const settings = academySettings();
  const paid = await AcademyInvoice.find({ user: userId, status: "paid" }).sort({ paidAt: -1 });
  return paid.map((inv) => publicInvoice(inv, settings));
}

// ---------- Checking payments ----------
const receiptNumber = (inv, when) =>
  `MTX-${when.toISOString().slice(0, 10).replace(/-/g, "")}-${String(inv._id).slice(-6).toUpperCase()}`;

async function grantAccess(invoice) {
  if ((invoice.product || "academy") !== "academy") {
    const handler = paidHandlers[invoice.product];
    if (!handler) throw new Error(`No handler for paid ${invoice.product} invoices`);
    return handler(invoice);
  }
  const plan = ACADEMY_PLANS[invoice.plan];
  const latest = await AcademySubscription.findOne({ user: invoice.user, chain: invoice.chain }).sort({ endsAt: -1 });
  const now = new Date();
  const startsAt = latest && latest.endsAt > now ? latest.endsAt : now; // renewals extend the current period
  const endsAt = new Date(startsAt.getTime() + plan.days * DAY_MS);
  try {
    await AcademySubscription.create({ user: invoice.user, plan: invoice.plan, chain: invoice.chain, invoice: invoice._id, startsAt, endsAt });
  } catch (err) {
    if (err?.code !== 11000) throw err; // already granted for this invoice
  }
}

/**
 * Re-read one invoice's address on the blockchain and update it.
 * Marks it paid and grants access once enough is confirmed.
 */
export async function checkInvoice(invoice, { tipHeight, client = chainClient, settings = academySettings() } = {}) {
  const tip = tipHeight ?? (await client.tipHeight(settings.apiBases));
  const txs = await client.addressTxs(settings.apiBases, invoice.address);

  // Transactions already credited to a different invoice at this address are not counted again.
  const others = await AcademyInvoice.find({ address: invoice.address, _id: { $ne: invoice._id } }).select("payments.txid");
  const creditedElsewhere = new Set(others.flatMap((o) => o.payments.map((p) => p.txid)));

  const payments = [];
  for (const tx of txs) {
    if (creditedElsewhere.has(tx.txid)) continue;
    const sats = (tx.vout || [])
      .filter((o) => o.scriptpubkey_address === invoice.address)
      .reduce((sum, o) => sum + Number(o.value || 0), 0);
    if (sats <= 0) continue;
    const confirmed = Boolean(tx.status?.confirmed);
    const blockHeight = confirmed ? tx.status.block_height : undefined;
    // A confirmed transaction has at least 1 confirmation, even if the explorer's tip height lags behind.
    payments.push({ txid: tx.txid, sats, blockHeight, confirmations: confirmed ? Math.max(1, tip - blockHeight + 1) : 0 });
  }

  const receivedSats = payments.filter((p) => p.confirmations >= settings.confirmations).reduce((s, p) => s + p.sats, 0);
  const pendingSats = payments.filter((p) => p.confirmations < settings.confirmations).reduce((s, p) => s + p.sats, 0);
  const now = new Date();
  const update = { payments, receivedSats, pendingSats, lastCheckedAt: now, lastCheckError: null };

  const fullyPaid = receivedSats >= Math.floor(invoice.amountSats * (1 - settings.underpaymentTolerance));
  if (fullyPaid && ["pending", "expired"].includes(invoice.status)) {
    // Atomic status change, so a payment can only ever grant access once.
    const paid = await AcademyInvoice.findOneAndUpdate(
      { _id: invoice._id, status: { $in: ["pending", "expired"] } },
      { $set: { ...update, status: "paid", paidAt: now, receiptNumber: receiptNumber(invoice, now) } },
      { new: true }
    );
    if (paid) await grantAccess(paid);
    return paid || AcademyInvoice.findById(invoice._id);
  }

  if (invoice.status === "pending" && invoice.expiresAt <= now) update.status = "expired";
  return AcademyInvoice.findByIdAndUpdate(invoice._id, { $set: update }, { new: true });
}

/** Check every invoice that could still receive a payment. Used by the scheduler. */
export async function checkOpenInvoices({ client = chainClient } = {}) {
  const settings = academySettings();
  if (!settings.enabled) return { checked: 0, paid: 0, errors: 0, skipped: settings.configError };

  const now = new Date();
  const open = await AcademyInvoice.find({
    chain: settings.chain,
    $or: [{ status: "pending" }, { status: "expired", watchUntil: { $gt: now } }],
  });
  if (!open.length) return { checked: 0, paid: 0, errors: 0 };

  const tipHeight = await client.tipHeight(settings.apiBases);
  let paid = 0;
  let errors = 0;
  for (const inv of open) {
    try {
      const result = await checkInvoice(inv, { tipHeight, client, settings });
      if (result?.status === "paid" && inv.status !== "paid") paid++;
    } catch (err) {
      errors++;
      await AcademyInvoice.updateOne({ _id: inv._id }, { $set: { lastCheckError: err.message, lastCheckedAt: now } });
    }
  }
  return { checked: open.length, paid, errors };
}

/** A buyer asking us to check their own invoice now ("I've paid"). Limited to once every 30 seconds. */
export async function checkOwnInvoice(userId, invoiceId, { client = chainClient } = {}) {
  const settings = academySettings();
  const inv = await AcademyInvoice.findOne({ _id: invoiceId, user: userId });
  if (!inv) throw httpError(404, "Invoice not found");
  if (inv.status === "paid" || inv.status === "superseded") return publicInvoice(inv, settings);
  if (inv.lastCheckedAt && Date.now() - inv.lastCheckedAt.getTime() < 30000) return publicInvoice(inv, settings);
  try {
    const updated = await checkInvoice(inv, { client, settings });
    return publicInvoice(updated, settings);
  } catch {
    throw httpError(503, "Couldn't reach the Bitcoin network just now. We'll keep checking automatically.");
  }
}

/** Admin: confirms the site derives the same first address as the owners' wallet. Read-only. */
export function walletCheck() {
  const settings = academySettings();
  if (!settings.enabled) return { enabled: false, error: settings.configError };
  return {
    enabled: true,
    chain: settings.chain,
    network: settings.network,
    firstAddress: deriveReceiveAddress(settings.xpub, 0).address,
    confirmations: settings.confirmations,
    checkMinutes: settings.checkMinutes,
    testAmountScale: settings.testAmountScale,
    testMode: settings.testMode,
  };
}

export { ACADEMY_PLANS, ACADEMY_TERMS };
