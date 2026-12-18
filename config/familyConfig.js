// config/familyConfig.js
// Family access: one host pays for a mentorship plan and a monthly family plan, and invites
// relatives or close friends to learn with the same mentor. Prices and places were set by the
// owners (2026-12-18). Places count everyone in the family, the host included.

export const FAMILY_PLANS = {
  simple: { id: "simple", label: "Simple family plan", people: 3, priceUsd: 100, days: 30, mentorshipDiscountPct: 0 },
  standard: { id: "standard", label: "Standard family plan", people: 4, priceUsd: 200, days: 30, mentorshipDiscountPct: 0 },
  premium: { id: "premium", label: "Premium family plan", people: 5, priceUsd: 300, days: 30, mentorshipDiscountPct: 5 },
};

export const FAMILY_RULES = {
  graceDays: 3, // members keep access this long after a month runs out unpaid
  reminderDays: 7, // the host is reminded this long before it runs out
  inviteDays: 7, // invites and invite links expire after this
};

// Shown on the invite screen, and to the host when they start a family. Bump the version
// whenever the wording changes.
export const FAMILY_AGREEMENT = {
  version: "2026-12-18",
  points: [
    "Family access is for learning together. It is not an investment, pays no returns and adds nothing to any balance.",
    "Don't buy, sell or rent family places or family accounts.",
    "Only invite and join people you know personally: family, close friends or study partners.",
    "Everyone in a family must be 18 or over.",
    "Each member keeps their own account, practice trading, journal and Academy progress. The mentor can read each member's journal; members can't see each other's balances.",
    "The host pays for the family plan. If it isn't renewed, members lose family access but keep their own accounts and progress.",
    "Mentorship rules apply to everyone: payments only through the site, contact only in the site or app, and mentors never ask for money or account access.",
    "Members can leave at any time, and the host can remove a member, which frees the place.",
  ],
};

// Shown to the host before they pay a family plan.
export const FAMILY_TERMS = {
  version: "2026-12-18",
  points: [
    "A family plan lasts 30 days from the Bitcoin payment's confirmation. Paying again adds another 30 days.",
    "Family members have access only while both your mentorship plan and your family plan are active. If the family plan runs out, members keep access for 3 more days.",
    "Changing plan takes effect when that plan's payment is confirmed.",
    "Family plan fees are non-refundable once the month has started, including if you remove members or close the family.",
    "Family access is education only. It is not an investment, pays no returns and adds nothing to any trading balance.",
  ],
};
