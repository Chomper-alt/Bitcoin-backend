// services/classTickets.js
// Weekend class tickets. Members buy them in the shop at any time, like any other item, and
// keep them. Joining a class that's open uses one ticket and gives a pass for that class.
// The balance is worked out each time from paid shop invoices on the current network minus
// the passes made from tickets, so nothing can be granted by hand. A ticket used on a class
// that's then cancelled (or a pass the owners refund) counts as unused again.
import AcademyInvoice from "../models/AcademyInvoice.js";
import EventPass from "../models/EventPass.js";
import Event from "../models/Event.js";
import { academySettings } from "../config/academyConfig.js";
import { PASSES } from "../config/eventsConfig.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

export const TICKET_PREFIX = "ticket:";
export const MAX_TICKETS = 10; // per cart line
export const JOIN_EARLY_MINUTES = 15; // a class opens this long before it starts

export const TICKETS = Object.fromEntries(
  Object.entries(PASSES.class)
    .filter(([, t]) => t.ticket)
    .map(([tier, t]) => [tier, { tier, label: t.label, priceUsd: t.priceUsd, rank: t.rank, gives: t.gives }])
);

export const isTicketItem = (id) => typeof id === "string" && id.startsWith(TICKET_PREFIX);
export const ticketItem = (tier, qty) => `${TICKET_PREFIX}${tier}:${qty}`;

/** "ticket:video:3" → { tier: "video", qty: 3 }, or null if it isn't a valid ticket line. */
export function parseTicket(id) {
  const m = /^ticket:([a-z]+):(\d{1,2})$/.exec(String(id));
  if (!m || !TICKETS[m[1]]) return null;
  const qty = Number(m[2]);
  return qty >= 1 && qty <= MAX_TICKETS ? { tier: m[1], qty } : null;
}

/** Check a cart's ticket lines before the invoice is made. Returns { id, label, priceUsd } for each. */
export function priceCartTickets(items) {
  const lines = items.map((id) => ({ id, ...parseTicket(id) }));
  if (lines.some((l) => !l.tier)) throw fail(400, `Choose between 1 and ${MAX_TICKETS} tickets`);
  if (new Set(lines.map((l) => l.tier)).size !== lines.length) throw fail(400, "Put each kind of ticket in your cart once");
  return lines.map((l) => ({ id: l.id, label: `${l.qty} × ${TICKETS[l.tier].label}`, priceUsd: l.qty * TICKETS[l.tier].priceUsd }));
}

/** Tickets bought, used and left, per kind: { text: { bought, used, left }, video: {...} }. */
export async function ticketBalance(userId) {
  const out = Object.fromEntries(Object.keys(TICKETS).map((t) => [t, { bought: 0, used: 0, left: 0 }]));
  const paid = await AcademyInvoice.find({ user: userId, product: "shop", status: "paid", chain: academySettings().chain }).select("shopItems").lean();
  for (const inv of paid) {
    for (const id of inv.shopItems || []) {
      const t = parseTicket(id);
      if (t) out[t.tier].bought += t.qty;
    }
  }
  const used = await EventPass.find({ user: userId, viaTicket: true, status: "active" }).select("event tier").lean();
  const cancelled = new Set(
    (await Event.find({ _id: { $in: used.map((p) => p.event) }, status: "cancelled" }).select("_id").lean()).map((e) => String(e._id))
  );
  for (const p of used) if (out[p.tier] && !cancelled.has(String(p.event))) out[p.tier].used += 1;
  for (const t of Object.values(out)) t.left = Math.max(0, t.bought - t.used);
  return out;
}

export const ticketCatalog = () => Object.values(TICKETS);
