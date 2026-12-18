// services/events.js
// Live events, the quarterly crypto seminar and weekend classes (the Lecture Theater).
// Members buy a pass for one event through the catalogue cart ("pass:<event>:<tier>" items).
// Weekend classes use tickets instead: bought in the shop at any time and kept, then one is
// used when the member joins a class that's open (services/classTickets.js). Content is links
// and text the owners add; only pass holders see it. Weekend classes are also open to members
// with an active mentorship plan (general or HPDM), without a ticket.
import mongoose from "mongoose";
import Event from "../models/Event.js";
import EventPass from "../models/EventPass.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import MentorshipEnrolment from "../models/MentorshipEnrolment.js";
import HpdmProgram from "../models/HpdmProgram.js";
import User from "../models/User.js";
import { academySettings } from "../config/academyConfig.js";
import { EVENT_KINDS, EVENTS_TERMS, PASSES } from "../config/eventsConfig.js";
import { JOIN_EARLY_MINUTES, TICKETS, ticketBalance } from "./classTickets.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const sameId = (a, b) => String(a) === String(b);
const validId = (id) => mongoose.isValidObjectId(id);
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const personName = (u) => (u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown");

export const PASS_PREFIX = "pass:";
export const isPassItem = (id) => typeof id === "string" && id.startsWith(PASS_PREFIX);
const passItem = (eventId, tier) => `${PASS_PREFIX}${eventId}:${tier}`;
const parseItem = (id) => {
  const [, eventId, tier] = id.split(":");
  return { eventId, tier };
};

const now = () => new Date();
const isOver = (e) => new Date(e.endsAt || new Date(new Date(e.startsAt).getTime() + 6 * 3600 * 1000)) < now();
const seatTiers = (kind) => Object.entries(PASSES[kind] || {}).filter(([, t]) => t.seat).map(([k]) => k);

/** The passes on sale for an event: seat tiers need a venue; travel packs need the owners' refund terms.
 *  Class tickets aren't sold per class: they're bought in the shop and used when joining. */
function tiersOf(e) {
  const all = PASSES[e.kind] || {};
  const chosen = (e.tiers?.length ? e.tiers.filter((t) => all[t]) : Object.keys(all)).filter((t) => !all[t].retired && !all[t].ticket);
  return chosen.filter((t) => (!all[t].seat || e.venue) && (!all[t].travel || (e.venue && e.travelTerms)));
}

async function mentorshipActive(userId) {
  const chain = academySettings().chain;
  const t = now();
  const [g, h] = await Promise.all([
    MentorshipEnrolment.exists({ student: userId, status: "active", endsAt: { $gt: t }, paidChain: chain }),
    HpdmProgram.exists({ student: userId, status: "active", endsAt: { $gt: t }, paidChain: chain }),
  ]);
  return Boolean(g || h);
}

async function accessFor(user, e) {
  const passes = await EventPass.find({ event: e._id, user: user._id, status: "active" }).lean();
  const gives = new Set();
  for (const p of passes) for (const g of PASSES[e.kind]?.[p.tier]?.gives || []) gives.add(g);
  let via = passes.length ? "pass" : null;
  if (e.kind === "class" && !(gives.has("stream") && gives.has("recording")) && (await mentorshipActive(user._id))) {
    ["text", "stream", "recording"].forEach((g) => gives.add(g));
    via = via ? "pass+mentorship" : "mentorship";
  }
  if (user.role === "admin") {
    ["text", "podcast", "stream", "recording", "venue"].forEach((g) => gives.add(g));
    via = via || "admin";
  }
  return { passes, gives, via };
}

async function seatsTaken(e) {
  const tiers = seatTiers(e.kind);
  if (!tiers.length) return 0;
  return EventPass.countDocuments({ event: e._id, tier: { $in: tiers }, status: "active" });
}

function contentFor(e, gives) {
  const c = e.content || {};
  return {
    ...(gives.has("text") && c.text ? { text: c.text } : {}),
    ...(gives.has("podcast") && c.podcastUrl ? { podcastUrl: c.podcastUrl } : {}),
    ...(gives.has("stream") && c.streamUrl ? { streamUrl: c.streamUrl } : {}),
    ...(gives.has("recording") && c.recordingUrl ? { recordingUrl: c.recordingUrl } : {}),
    ...(gives.has("venue") && c.venueDetails ? { venueDetails: c.venueDetails } : {}),
  };
}

async function memberView(user, e, { full = false } = {}) {
  const { passes, gives, via } = await accessFor(user, e);
  const taken = e.seats != null ? await seatsTaken(e) : 0;
  const seatsLeft = e.seats != null ? Math.max(0, e.seats - taken) : null;
  const ownedRank = Math.max(0, ...passes.map((p) => PASSES[e.kind]?.[p.tier]?.rank || 0));
  const over = isOver(e);
  const tiers = tiersOf(e).map((tier) => {
    const t = PASSES[e.kind][tier];
    const owned = passes.some((p) => p.tier === tier);
    // Seminar tiers include the ones below: no point buying one at or under what you have.
    const covered = (e.kind === "seminar" || e.kind === "class") && t.rank <= ownedRank && !owned;
    const soldOut = Boolean(t.seat && seatsLeft === 0);
    return {
      tier,
      item: passItem(e._id, tier),
      label: t.label,
      priceUsd: t.priceUsd,
      rank: t.rank,
      gives: t.gives,
      ...(t.includes ? { includes: t.includes } : {}),
      ...(t.travel ? { travel: true } : {}),
      owned,
      covered,
      soldOut,
      available: e.status === "published" && !over && !owned && !covered && !soldOut,
    };
  });
  const travelPass = passes.find((p) => PASSES[e.kind]?.[p.tier]?.travel);
  const join = e.kind === "class" ? await joinState(user, e, { gives, via, over }) : null;
  return {
    id: e._id,
    slug: e.slug,
    kind: e.kind,
    title: e.title,
    summary: e.summary || "",
    description: e.description || "",
    topic: e.topic || "",
    startsAt: e.startsAt,
    endsAt: e.endsAt || null,
    speakers: e.speakers || [],
    location: e.venue ? e.venue.split("\n")[0] : "",
    seats: e.seats ?? null,
    seatsLeft,
    status: e.status,
    over,
    tiers,
    ...(join ? { join } : {}),
    access: { via, gives: [...gives], passes: passes.map((p) => ({ id: p._id, tier: p.tier, label: PASSES[e.kind]?.[p.tier]?.label || p.tier })) },
    ...(full
      ? {
          content: contentFor(e, gives),
          ...(tiers.some((t) => t.travel) ? { travelTerms: e.travelTerms } : {}),
          ...(travelPass ? { travel: { passId: travelPass._id, details: travelPass.travel || {} } } : {}),
        }
      : {}),
  };
}

// ---------- Joining a class ----------
const opensAt = (e) => new Date(new Date(e.startsAt).getTime() - JOIN_EARLY_MINUTES * 60000);
const hasFull = (gives) => gives.has("stream") && gives.has("recording");

/** What the class page's Join button can do for this member right now. */
async function joinState(user, e, { gives, via, over }) {
  const tickets = await ticketBalance(user._id);
  const open = e.status === "published" && !over && opensAt(e) <= now();
  const joined = gives.has("text");
  return {
    opensAt: opensAt(e),
    open,
    joined,
    // Mentorship plans (and admins) include every class: joining uses no ticket.
    free: via === "mentorship" || via === "pass+mentorship" || via === "admin",
    // A member who joined with a text ticket can still upgrade with a video ticket.
    canUpgrade: joined && !hasFull(gives),
    tickets: Object.fromEntries(Object.entries(tickets).map(([tier, t]) => [tier, t.left])),
    ticketTypes: Object.values(TICKETS).map((t) => ({ tier: t.tier, label: t.label, priceUsd: t.priceUsd, gives: t.gives })),
  };
}

/** Join a class that's open: uses one ticket of the chosen kind (none with a mentorship plan). */
export async function joinClass(user, slug, body = {}) {
  const e = await Event.findOne(validId(slug) ? { _id: slug } : { slug: String(slug) }).lean();
  if (!e || e.kind !== "class" || e.status === "draft") throw fail(404, "Class not found");
  if (e.status !== "published") throw fail(409, "This class was cancelled");
  if (isOver(e)) throw fail(409, "This class has finished");
  if (opensAt(e) > now()) throw fail(409, `The class opens ${JOIN_EARLY_MINUTES} minutes before it starts`);
  const { gives, via } = await accessFor(user, e);
  if (hasFull(gives) || via === "mentorship" || via === "admin") return getEvent(user, e._id); // nothing to use
  const tier = TICKETS[body.tier] ? body.tier : null;
  if (!tier) throw fail(400, "Choose which ticket to use");
  if (gives.has("text") && TICKETS[tier].rank <= 1) throw fail(409, "You've already joined this class with a text ticket");
  const before = (await ticketBalance(user._id))[tier];
  if (before.left < 1) throw fail(409, `You have no ${TICKETS[tier].label.replace("Weekend class: ", "")}s left. Buy more in the shop.`);
  let pass;
  try {
    pass = await EventPass.create({ event: e._id, user: user._id, tier, viaTicket: true, priceUsd: TICKETS[tier].priceUsd });
  } catch (err) {
    if (err.code === 11000) return getEvent(user, e._id); // already joined with this kind (double tap)
    throw err;
  }
  // Two joins at once on different classes could use a ticket that isn't there: undo this one.
  const after = await ticketBalance(user._id);
  if (after[tier].bought - after[tier].used < 0) {
    await EventPass.deleteOne({ _id: pass._id });
    throw fail(409, "You have no tickets of that kind left");
  }
  return getEvent(user, e._id);
}

// ---------- Members ----------
export async function listEvents(user, { kind } = {}) {
  const kinds = kind === "class" ? ["class"] : kind === "events" ? ["event", "seminar"] : EVENT_KINDS;
  const list = await Event.find({ kind: { $in: kinds }, status: { $in: ["published", "cancelled"] } }).sort({ startsAt: 1 }).limit(200).lean();
  const views = await Promise.all(list.map((e) => memberView(user, e)));
  const mentorship = kinds.includes("class") ? await mentorshipActive(user._id) : false;
  return {
    upcoming: views.filter((v) => !v.over && v.status === "published"),
    past: views.filter((v) => v.over || v.status === "cancelled").reverse().slice(0, 30),
    mentorship,
    // Weekend class tickets left, for the Lecture Theater banner.
    ...(kinds.includes("class") ? { tickets: Object.fromEntries(Object.entries(await ticketBalance(user._id)).map(([tier, t]) => [tier, t.left])) } : {}),
    terms: EVENTS_TERMS,
  };
}

export async function getEvent(user, slug) {
  const e = await Event.findOne(validId(slug) ? { _id: slug } : { slug: String(slug) }).lean();
  if (!e || (e.status === "draft" && user.role !== "admin")) throw fail(404, "Event not found");
  return { event: await memberView(user, e, { full: true }), terms: EVENTS_TERMS };
}

export async function saveTravel(user, passId, body = {}) {
  if (!validId(passId)) throw fail(404, "Pass not found");
  const p = await EventPass.findOne({ _id: passId, user: user._id, status: "active" }).lean();
  if (!p) throw fail(404, "Pass not found");
  const e = await Event.findById(p.event).lean();
  if (!PASSES[e?.kind]?.[p.tier]?.travel) throw fail(400, "This pass doesn't include travel");
  const travel = {
    fullName: text(body.fullName, 120),
    departure: text(body.departure, 160),
    nationality: text(body.nationality, 80),
    phone: text(body.phone, 40),
    dietary: text(body.dietary, 300),
    notes: text(body.notes, 1000),
    updatedAt: now(),
  };
  if (travel.fullName.split(/\s+/).length < 2) throw fail(400, "Enter your full name as it appears on your passport");
  if (travel.departure.length < 2) throw fail(400, "Enter the city or airport you'll fly from");
  await EventPass.updateOne({ _id: p._id }, { $set: { travel } });
  return { travel };
}

// ---------- Cart ----------
/** Check a cart's passes before the invoice is made. Returns { id, label, priceUsd } for each. */
export async function priceCartPasses(user, items) {
  const out = [];
  for (const item of items) {
    const { eventId, tier } = parseItem(item);
    if (!validId(eventId)) throw fail(400, "Choose passes from the events pages");
    const e = await Event.findById(eventId).lean();
    if (!e || e.status !== "published") throw fail(400, "One of the events in your cart isn't on sale");
    const v = await memberView(user, e);
    const t = v.tiers.find((x) => x.tier === tier);
    if (!t) throw fail(400, "That pass isn't on sale for this event");
    if (t.owned) throw fail(409, `You already have the ${t.label} for ${e.title}`);
    if (t.covered) throw fail(409, `Your pass for ${e.title} already includes ${t.label}`);
    if (t.soldOut) throw fail(409, `${e.title} has no seats left`);
    if (!t.available) throw fail(400, `${e.title} has already taken place`);
    out.push({ id: item, label: `${e.title}: ${t.label}`, priceUsd: t.priceUsd });
  }
  const events = new Set(items.map((i) => parseItem(i).eventId));
  const parsed = items.map(parseItem);
  for (const ev of events) {
    if (parsed.filter((x) => x.eventId === ev).length > 1) throw fail(400, "Choose one pass for each event or class");
  }
  return out;
}

/** When a cart invoice is paid: give each pass. Safe to run more than once. */
export async function deliverPasses(invoice) {
  for (const item of (invoice.shopItems || []).filter(isPassItem)) {
    const { eventId, tier } = parseItem(item);
    if (await EventPass.exists({ event: eventId, user: invoice.user, tier })) continue;
    const e = await Event.findById(eventId).lean();
    const t = PASSES[e?.kind]?.[tier];
    let problem = !e || !t ? "Event not found" : null;
    if (!problem && t.seat && e.seats != null && (await seatsTaken(e)) >= e.seats) problem = "No seats left";
    if (problem) {
      await AcademyInvoice.updateOne(
        { _id: invoice._id },
        { $push: { shopIssues: { item, name: e ? `${e.title}: ${t?.label || tier}` : item, priceUsd: t?.priceUsd ?? null, reason: problem, at: now(), resolved: false } } }
      );
      continue;
    }
    try {
      await EventPass.create({ event: e._id, user: invoice.user, tier, invoice: invoice._id, priceUsd: t.priceUsd });
    } catch (err) {
      if (err.code !== 11000) throw err;
    }
  }
}

// ---------- Owners (admins) ----------
const forSale = () => Object.fromEntries(Object.entries(PASSES).map(([k, tiers]) => [k, Object.fromEntries(Object.entries(tiers).filter(([, t]) => !t.retired))]));
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 100) || "event";
async function uniqueSlug(title, exceptId = null) {
  const base = slugify(title);
  for (let i = 0; i < 50; i++) {
    const slug = i ? `${base}-${i + 1}` : base;
    const other = await Event.findOne({ slug }).select("_id").lean();
    if (!other || (exceptId && sameId(other._id, exceptId))) return slug;
  }
  return `${base}-${Date.now()}`;
}
const url = (v) => {
  const s = text(v, 500);
  if (s && !/^https:\/\/\S+$/i.test(s)) throw fail(400, "Links must start with https://");
  return s;
};

function cleanEvent(body, { partial = false, kind } = {}) {
  const out = {};
  const has = (k) => !partial || body[k] !== undefined;
  if (!partial) {
    if (!EVENT_KINDS.includes(body.kind)) throw fail(400, "Choose event, seminar or weekend class");
    out.kind = body.kind;
  }
  if (has("title")) {
    out.title = text(body.title, 120);
    if (out.title.length < 3) throw fail(400, "Give it a title");
  }
  if (has("summary")) out.summary = text(body.summary, 300);
  if (has("description")) out.description = text(body.description, 4000);
  if (has("topic")) out.topic = text(body.topic, 120);
  if (has("startsAt")) {
    const d = new Date(body.startsAt);
    if (Number.isNaN(d.getTime())) throw fail(400, "Choose when it starts");
    out.startsAt = d;
  }
  if (has("endsAt")) {
    if (!body.endsAt) out.endsAt = null;
    else {
      const d = new Date(body.endsAt);
      if (Number.isNaN(d.getTime())) throw fail(400, "Choose when it ends");
      out.endsAt = d;
    }
  }
  if (has("speakers")) {
    const list = Array.isArray(body.speakers) ? body.speakers : [];
    out.speakers = list.slice(0, 20).map((s) => ({ name: text(s?.name, 80), role: text(s?.role, 160) })).filter((s) => s.name);
  }
  if (has("venue")) out.venue = text(body.venue, 300);
  if (has("seats")) {
    if (body.seats === undefined || body.seats === null || body.seats === "") out.seats = null;
    else {
      const n = Number(body.seats);
      if (!Number.isInteger(n) || n < 1 || n > 100000) throw fail(400, "Seats must be a whole number, or empty for no limit");
      out.seats = n;
    }
  }
  if (has("tiers")) {
    const k = kind || body.kind;
    const allowed = Object.keys(PASSES[k] || {}).filter((t) => !PASSES[k][t].retired);
    out.tiers = (Array.isArray(body.tiers) ? body.tiers : []).filter((t) => allowed.includes(t));
  }
  if (has("content")) {
    const c = body.content || {};
    out.content = {
      text: text(c.text, 20000),
      podcastUrl: url(c.podcastUrl),
      streamUrl: url(c.streamUrl),
      recordingUrl: url(c.recordingUrl),
      venueDetails: text(c.venueDetails, 2000),
    };
  }
  if (has("travelTerms")) out.travelTerms = text(body.travelTerms, 4000);
  return out;
}

async function adminView(e) {
  const passes = await EventPass.find({ event: e._id }).lean();
  const counts = {};
  for (const p of passes.filter((x) => x.status === "active")) counts[p.tier] = (counts[p.tier] || 0) + 1;
  return {
    ...e,
    id: e._id,
    onSale: tiersOf(e),
    passCounts: counts,
    passTotal: passes.filter((x) => x.status === "active").length,
    seatsTaken: await seatsTaken(e),
    travelWaiting: PASSES[e.kind] && Object.values(PASSES[e.kind]).some((t) => t.travel) && !e.travelTerms,
  };
}

export async function adminList() {
  const list = await Event.find({}).sort({ startsAt: -1 }).limit(300).lean();
  const issues = await AcademyInvoice.find({ "shopIssues.0": { $exists: true } }).select("user shopIssues receiptNumber paidAt").lean();
  const users = await User.find({ _id: { $in: issues.map((i) => i.user) } }).select("firstName lastName username email").lean();
  return {
    passes: forSale(),
    events: await Promise.all(list.map(adminView)),
    issues: issues.flatMap((inv) =>
      inv.shopIssues
        .filter((x) => !x.resolved)
        .map((x) => ({ invoice: inv._id, receipt: inv.receiptNumber, paidAt: inv.paidAt, member: personName(users.find((u) => sameId(u._id, inv.user))), email: users.find((u) => sameId(u._id, inv.user))?.email, item: x.item, name: x.name, priceUsd: x.priceUsd, reason: x.reason }))
    ),
  };
}

export async function adminGet(id) {
  if (!validId(id)) throw fail(404, "Event not found");
  const e = await Event.findById(id).lean();
  if (!e) throw fail(404, "Event not found");
  return { event: await adminView(e), passes: forSale() };
}

export async function adminCreate(admin, body = {}) {
  const fields = cleanEvent(body);
  const e = await Event.create({ ...fields, slug: await uniqueSlug(fields.title), status: "draft", createdBy: admin._id });
  return { event: await adminView(e.toObject ? e.toObject() : e) };
}

export async function adminUpdate(admin, id, body = {}) {
  if (!validId(id)) throw fail(404, "Event not found");
  const e = await Event.findById(id).lean();
  if (!e) throw fail(404, "Event not found");
  const fields = cleanEvent(body, { partial: true, kind: e.kind });
  if (fields.title && fields.title !== e.title) fields.slug = await uniqueSlug(fields.title, e._id);
  if (fields.seats != null) {
    const taken = await seatsTaken(e);
    if (fields.seats < taken) throw fail(400, `${taken} seats are already sold: there can't be fewer seats than that`);
  }
  await Event.updateOne({ _id: e._id }, { $set: fields });
  return adminGet(e._id);
}

export async function adminSetStatus(admin, id, status) {
  if (!["draft", "published", "cancelled"].includes(status)) throw fail(400, "Unknown status");
  if (!validId(id)) throw fail(404, "Event not found");
  const e = await Event.findById(id).lean();
  if (!e) throw fail(404, "Event not found");
  if (status === "draft" && (await EventPass.exists({ event: e._id }))) throw fail(400, "Members already have passes: cancel it instead");
  if (status === "published" && e.kind !== "class" && !e.speakers?.length) throw fail(400, "Add the confirmed speakers before publishing");
  await Event.updateOne({ _id: e._id }, { $set: { status } });
  return adminGet(e._id);
}

export async function adminAttendees(id) {
  if (!validId(id)) throw fail(404, "Event not found");
  const e = await Event.findById(id).lean();
  if (!e) throw fail(404, "Event not found");
  const passes = await EventPass.find({ event: e._id }).sort({ createdAt: 1 }).lean();
  const users = await User.find({ _id: { $in: passes.map((p) => p.user) } }).select("firstName lastName username email phone country").lean();
  return {
    attendees: passes.map((p) => {
      const u = users.find((x) => sameId(x._id, p.user));
      const t = PASSES[e.kind]?.[p.tier];
      return {
        id: p._id,
        member: personName(u),
        email: u?.email,
        tier: p.tier,
        label: p.viaTicket ? `${t?.label || p.tier} (used a ticket)` : t?.label || p.tier,
        priceUsd: p.priceUsd,
        status: p.status,
        at: p.createdAt,
        ...(t?.travel ? { travel: p.travel?.updatedAt ? p.travel : null } : {}),
      };
    }),
  };
}

/** After refunding a flagged cart item (a seat that sold out, or a removed collectible). */
export async function adminResolveIssue(admin, invoiceId, item) {
  if (!validId(invoiceId)) throw fail(404, "Not found");
  const inv = await AcademyInvoice.findById(invoiceId);
  if (!inv) throw fail(404, "Not found");
  const issue = (inv.shopIssues || []).find((x) => x.item === item && !x.resolved);
  if (!issue) throw fail(404, "Not found");
  issue.resolved = true;
  await inv.save();
  return { ok: true };
}

/** After refunding a member's pass from the owners' wallet (cancelled event or an agreed refund). */
export async function adminRefundPass(admin, passId) {
  if (!validId(passId)) throw fail(404, "Pass not found");
  const p = await EventPass.findById(passId).lean();
  if (!p || p.status !== "active") throw fail(404, "Pass not found");
  await EventPass.updateOne({ _id: p._id }, { $set: { status: "refunded" } });
  return { ok: true };
}
