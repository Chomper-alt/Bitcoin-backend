// services/shop.js
// The shop: an EXP boost and app themes, paid with a Bitcoin invoice and owned once paid.
// What a member owns is worked out from their paid shop invoices on the current network, so
// nothing can be granted by hand and test-network purchases don't carry over to the live site.
import AcademyInvoice from "../models/AcademyInvoice.js";
import { academySettings } from "../config/academyConfig.js";
import { SHOP_ITEMS, SHOP_TERMS, XP_BOOST_MULTIPLIER } from "../config/shopConfig.js";
import { canCheckout, createInvoice, currentInvoice, onInvoicePaid } from "./academyPayments.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

// Ownership comes from the paid invoice itself.
onInvoicePaid("shop", async () => {});

/** Items the member owns: { [itemId]: paidAt }. */
export async function ownedItems(userId) {
  const paid = await AcademyInvoice.find({ user: userId, product: "shop", status: "paid", chain: academySettings().chain }).select("plan shopItems paidAt").lean();
  const out = {};
  for (const inv of paid) {
    // A cart invoice lists its items; older single-item invoices name the item as the plan.
    const ids = inv.shopItems?.length ? inv.shopItems : [inv.plan];
    const at = inv.paidAt ? new Date(inv.paidAt) : new Date(0);
    for (const id of ids) {
      if (!SHOP_ITEMS[id]) continue;
      if (!out[id] || at < out[id]) out[id] = at;
    }
  }
  return out;
}

/** When the member's EXP boost started, or null. */
export async function xpBoostSince(userId) {
  return (await ownedItems(userId))["xp-boost"] || null;
}

/** Shop themes the member owns. */
export async function ownedThemes(userId) {
  const owned = await ownedItems(userId);
  return Object.keys(owned).map((id) => SHOP_ITEMS[id]).filter((i) => i.kind === "theme").map((i) => i.theme);
}

export async function shopHome(user) {
  const settings = academySettings();
  const owned = await ownedItems(user._id);
  return {
    items: Object.values(SHOP_ITEMS).map((i) => ({ ...i, owned: Boolean(owned[i.id]), ownedAt: owned[i.id] || null })),
    xpMultiplier: XP_BOOST_MULTIPLIER,
    terms: SHOP_TERMS,
    payments: { open: settings.enabled && canCheckout(user, settings), testMode: settings.testMode },
    invoice: await currentInvoice(user._id, { product: "shop" }),
  };
}

export const MAX_CART = Object.keys(SHOP_ITEMS).length;

/** Pay for a cart: one invoice for every item in it. `{ items: [ids] }` (or `{ item: id }` for one). */
export async function buy(user, body = {}) {
  const ids = Array.isArray(body.items) ? body.items : body.item ? [body.item] : [];
  if (!ids.length) throw fail(400, "Your cart is empty");
  if (ids.length > MAX_CART || new Set(ids).size !== ids.length) throw fail(400, "Each item can be in your cart once");
  const items = ids.map((id) => SHOP_ITEMS[id]);
  if (items.some((i) => !i)) throw fail(400, "Choose items from the shop");
  const owned = await ownedItems(user._id);
  const already = items.filter((i) => owned[i.id]);
  if (already.length) throw fail(409, `You already own the ${already.map((i) => i.label).join(", ")}`);
  // Same order every time, so the same cart finds the same unpaid invoice.
  const sorted = Object.keys(SHOP_ITEMS).filter((id) => ids.includes(id));
  const list = sorted.map((id) => SHOP_ITEMS[id]);
  const label = list.length === 1 ? list[0].label : `${list.length} items: ${list.map((i) => i.label.replace(/ theme$/, "")).join(", ")}`;
  // Shop prices are fixed: no referral discount.
  return createInvoice(user, sorted.join("+"), {
    acceptTerms: body.acceptTerms === true,
    product: "shop",
    custom: { id: sorted.join("+"), label: label.slice(0, 120), priceUsd: list.reduce((s, i) => s + i.priceUsd, 0), discountPct: 0 },
    shopItems: sorted,
  });
}
