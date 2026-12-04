// services/referrals.js
// Referral discount. A friend counts once they sign up with your code and either pay for any
// Academy or mentorship plan, or read the whole of Track 1 (Foundations, free for everyone).
// Each friend who counts gives you 1% off your own Academy and mentorship plans, up to 20%.
// The discount is permanent: it is worked out from paid invoices and reading records each
// time, never spent. It applies when an invoice is created, so a plan you've already bought
// keeps its price and the discount applies to your next purchase. It is only ever a lower
// price: never cash, credit or a balance.
import User from "../models/User.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import AcademyRead from "../models/AcademyRead.js";
import { academySettings } from "../config/academyConfig.js";
import { BOOKS, TRACKS } from "../academy/catalog.js";

export const REFERRAL = { pctPerFriend: 1, maxPct: 20 };

const shortName = (u) => {
  const first = (u.firstName || "").trim();
  const last = (u.lastName || "").trim();
  return first ? `${first}${last ? ` ${last[0]}.` : ""}` : "A friend";
};

// Friends who signed up with this user's code (never the user themself).
async function invitedFriends(user) {
  if (!user?.referralCode) return [];
  return User.find({ referredBy: user.referralCode, _id: { $ne: user._id } }).select("firstName lastName createdAt");
}

// Of those friends, the ones with at least one paid plan on the live payment network.
async function friendsWhoPaid(friendIds) {
  if (!friendIds.length) return new Set();
  const paid = await AcademyInvoice.find({ user: { $in: friendIds }, status: "paid", chain: academySettings().chain }).select("user");
  return new Set(paid.map((inv) => String(inv.user)));
}

// Every chapter of Track 1, as "book/chapter" keys.
const trackOneChapters = () => {
  const books = BOOKS.filter((b) => b.track === TRACKS[0].id && b.published && b.chapters?.length);
  return new Set(books.flatMap((b) => b.chapters.map((c) => `${b.id}/${c.slug}`)));
};

// Of those friends, the ones who have read every chapter of Track 1 to the end.
async function friendsWhoReadTrackOne(friendIds) {
  const needed = trackOneChapters();
  if (!friendIds.length || !needed.size) return new Set();
  const bookIds = [...new Set([...needed].map((k) => k.split("/")[0]))];
  const rows = await AcademyRead.find({ user: { $in: friendIds }, book: { $in: bookIds }, readAt: { $ne: null } }).select("user book chapter").lean();
  const read = new Map();
  for (const r of rows) {
    const key = `${r.book}/${r.chapter}`;
    if (!needed.has(key)) continue;
    const id = String(r.user);
    if (!read.has(id)) read.set(id, new Set());
    read.get(id).add(key);
  }
  return new Set([...read].filter(([, keys]) => keys.size === needed.size).map(([id]) => id));
}

// How each friend counts: "plan", "track1" or null (not yet). A plan is shown first.
async function friendStatus(friends) {
  const ids = friends.map((f) => f._id);
  const [paid, readAll] = await Promise.all([friendsWhoPaid(ids), friendsWhoReadTrackOne(ids)]);
  const status = new Map();
  for (const f of friends) {
    const id = String(f._id);
    status.set(id, paid.has(id) ? "plan" : readAll.has(id) ? "track1" : null);
  }
  return status;
}

const pctFor = (qualified) => Math.min(REFERRAL.maxPct, qualified * REFERRAL.pctPerFriend);
const countQualified = (status) => [...status.values()].filter(Boolean).length;

/** The user's current referral discount, in whole percent. */
export async function referralDiscount(user) {
  const friends = await invitedFriends(user);
  const qualified = countQualified(await friendStatus(friends));
  return { pct: pctFor(qualified), qualified, invited: friends.length, ...REFERRAL };
}

/** A price after a percentage discount, to the cent. */
export const discounted = (priceUsd, pct) => Math.round(priceUsd * (100 - (pct || 0))) / 100;

/** Plans as shown to the buyer, with their discounted price. */
export const withDiscount = (plans, pct) => plans.map((p) => ({ ...p, discountPct: pct, finalUsd: discounted(p.priceUsd, pct) }));

/** The Referrals page: code, discount and invited friends (first name and last initial only). */
export async function referralSummary(user) {
  const friends = await invitedFriends(user);
  const status = await friendStatus(friends);
  const qualified = countQualified(status);
  return {
    code: user.referralCode || null,
    discount: { pct: pctFor(qualified), qualified, invited: friends.length, ...REFERRAL },
    friends: friends
      .map((f) => {
        const counts = status.get(String(f._id));
        return { name: shortName(f), joinedAt: f.createdAt, counts, startedPlan: counts === "plan" };
      })
      .sort((a, b) => new Date(b.joinedAt) - new Date(a.joinedAt)),
  };
}
