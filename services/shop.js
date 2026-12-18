// services/shop.js
// The shop: an EXP boost, app themes and weekend class tickets, paid with a Bitcoin invoice.
// Boosts and themes are owned once paid; tickets are kept until used to join a class.
// What a member owns is worked out from their paid shop invoices on the current network, so
// nothing can be granted by hand and test-network purchases don't carry over to the live site.
import AcademyInvoice from "../models/AcademyInvoice.js";
import { academySettings } from "../config/academyConfig.js";
import { SHOP_ITEMS, SHOP_TERMS, XP_BOOST_MULTIPLIER } from "../config/shopConfig.js";
import { canCheckout, createInvoice, currentInvoice, onInvoicePaid } from "./academyPayments.js";
import { deliverPasses, isPassItem, priceCartPasses } from "./events.js";
import { MAX_TICKETS, isTicketItem, priceCartTickets, ticketBalance, ticketCatalog } from "./classTickets.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

// Collectibles were removed from the catalogue (December 2026). An invoice made before that and
// paid later is flagged so the owners refund those items.
const isNftItem = (id) => typeof id === "string" && id.startsWith("nft:");
async function flagRemovedCollectibles(invoice) {
  const items = (invoice.shopItems || []).filter(isNftItem);
  for (const item of items) {
    if ((invoice.shopIssues || []).some((x) => x.item === item)) continue;
    await AcademyInvoice.updateOne(
      { _id: invoice._id },
      { $push: { shopIssues: { item, name: "Digital collectible (no longer sold)", priceUsd: null, reason: "Collectibles were removed: refund this item", at: new Date(), resolved: false } } }
    );
  }
}

// Ownership of shop items comes from the paid invoice itself.
// Event and class passes are recorded for the member.
onInvoicePaid("shop", async (invoice) => {
  await flagRemovedCollectibles(invoice);
  await deliverPasses(invoice);
});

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

/** Whether this member can use a Shop tool: they bought it, or they're an admin. */
export async function ownsItem(user, itemId) {
  return user?.role === "admin" || Boolean((await ownedItems(user._id))[itemId]);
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
    tickets: { types: ticketCatalog(), balance: await ticketBalance(user._id), maxPerOrder: MAX_TICKETS },
  };
}

export const MAX_CART = 30;

/** Pay for a cart: one invoice for every item in it. `{ items: [ids] }` (or `{ item: id }` for one). */
export async function buy(user, body = {}) {
  const ids = Array.isArray(body.items) ? body.items : body.item ? [body.item] : [];
  if (!ids.length) throw fail(400, "Your cart is empty");
  if (ids.length > MAX_CART || new Set(ids).size !== ids.length) throw fail(400, "Each item can be in your cart once");
  const shopIds = ids.filter((id) => !isNftItem(id) && !isPassItem(id) && !isTicketItem(id));
  const items = shopIds.map((id) => SHOP_ITEMS[id]);
  if (items.some((i) => !i)) throw fail(400, "Choose items from the shop");
  const owned = await ownedItems(user._id);
  const already = items.filter((i) => owned[i.id]);
  if (already.length) throw fail(409, `You already own the ${already.map((i) => i.label).join(", ")}`);
  if (ids.some(isNftItem)) throw fail(400, "Collectibles are no longer sold. Remove them from your cart.");
  const collectibles = [...(await priceCartPasses(user, ids.filter(isPassItem))), ...priceCartTickets(ids.filter(isTicketItem))];
  // Same order every time, so the same cart finds the same unpaid invoice.
  const sorted = [...Object.keys(SHOP_ITEMS).filter((id) => shopIds.includes(id)), ...collectibles.map((c) => c.id).sort()];
  const list = [...Object.keys(SHOP_ITEMS).filter((id) => shopIds.includes(id)).map((id) => SHOP_ITEMS[id]), ...collectibles.sort((a, b) => (a.id < b.id ? -1 : 1))];
  const label = list.length === 1 ? list[0].label : `${list.length} items: ${list.map((i) => i.label.replace(/ theme$/, "")).join(", ")}`;
  // Shop prices are fixed: no referral discount.
  return createInvoice(user, sorted.join("+"), {
    acceptTerms: body.acceptTerms === true,
    product: "shop",
    custom: { id: sorted.join("+"), label: label.slice(0, 120), priceUsd: list.reduce((s, i) => s + i.priceUsd, 0), discountPct: 0 },
    shopItems: sorted,
  });
}
