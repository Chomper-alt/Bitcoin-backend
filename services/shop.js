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
  const paid = await AcademyInvoice.find({ user: userId, product: "shop", status: "paid", chain: academySettings().chain }).select("plan paidAt").lean();
  const out = {};
  for (const inv of paid) {
    if (!SHOP_ITEMS[inv.plan]) continue;
    const at = inv.paidAt ? new Date(inv.paidAt) : new Date(0);
    if (!out[inv.plan] || at < out[inv.plan]) out[inv.plan] = at;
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

export async function buy(user, body = {}) {
  const item = SHOP_ITEMS[body.item];
  if (!item) throw fail(400, "Choose an item from the shop");
  const owned = await ownedItems(user._id);
  if (owned[item.id]) throw fail(409, `You already own the ${item.label}`);
  // Shop prices are fixed: no referral discount.
  return createInvoice(user, item.id, {
    acceptTerms: body.acceptTerms === true,
    product: "shop",
    custom: { id: item.id, label: item.label, priceUsd: item.priceUsd, discountPct: 0 },
  });
}
