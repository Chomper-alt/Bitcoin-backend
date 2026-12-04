// services/referrals.js
// Referral discount. Every friend who signs up with your code and pays for any Academy or
// mentorship plan gives you 1% off your own Academy and mentorship plans, up to 20%.
// The discount is permanent: it is worked out from paid invoices each time, never spent.
// It applies when an invoice is created, so a plan you've already bought keeps its price
// and the discount applies to your next purchase. It is only ever a lower price: never
// cash, credit or a balance.
import User from "../models/User.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import { academySettings } from "../config/academyConfig.js";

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

const pctFor = (qualified) => Math.min(REFERRAL.maxPct, qualified * REFERRAL.pctPerFriend);

/** The user's current referral discount, in whole percent. */
export async function referralDiscount(user) {
  const friends = await invitedFriends(user);
  const paid = await friendsWhoPaid(friends.map((f) => f._id));
  return { pct: pctFor(paid.size), qualified: paid.size, invited: friends.length, ...REFERRAL };
}

/** A price after a percentage discount, to the cent. */
export const discounted = (priceUsd, pct) => Math.round(priceUsd * (100 - (pct || 0))) / 100;

/** Plans as shown to the buyer, with their discounted price. */
export const withDiscount = (plans, pct) => plans.map((p) => ({ ...p, discountPct: pct, finalUsd: discounted(p.priceUsd, pct) }));

/** The Referrals page: code, discount and invited friends (first name and last initial only). */
export async function referralSummary(user) {
  const friends = await invitedFriends(user);
  const paid = await friendsWhoPaid(friends.map((f) => f._id));
  return {
    code: user.referralCode || null,
    discount: { pct: pctFor(paid.size), qualified: paid.size, invited: friends.length, ...REFERRAL },
    friends: friends
      .map((f) => ({ name: shortName(f), joinedAt: f.createdAt, startedPlan: paid.has(String(f._id)) }))
      .sort((a, b) => new Date(b.joinedAt) - new Date(a.joinedAt)),
  };
}
