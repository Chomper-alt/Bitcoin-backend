// config/mentorshipConfig.js
// Mentorship program rules. Applicants accept these when they apply; students will see them
// when they sign up. Bump the version whenever the wording changes.

export const MENTORSHIP_RULES = {
  version: "2026-12-02.2",
  points: [
    "MetaTrader X mentorship is a crypto trading LEARNING program, not an investment program. Mentors must never introduce or suggest any investment, and students should report any mentor who does.",
    "MetaTrader X does not accept deposits or process withdrawals. Mentors must never ask a student for money, crypto or access to any account.",
    "Mentorship plans are paid and processed only through the website. Mentors must never collect payment outside it.",
    "Mentors and students communicate only through the website or app, and classes and live sessions are held only there. Mentors must never move a student to WhatsApp, Telegram, Snapchat or any other outside messaging app.",
    "Mentors may point students only to trusted educational resources (such as YouTube lessons, or AI assistants like Gemini, ChatGPT or Claude), and only to study the course material: never to any investment platform or \"opportunity\".",
    "Mentors don't trade for students, copy trades to them, sell signals or see their balances. Mentors teach.",
    "Breaking these rules ends the mentor role, and serious cases may be reported to the authorities.",
  ],
};

export const MENTOR_MARKETS = ["Bitcoin", "Ethereum", "Altcoins", "Spot", "Futures / derivatives", "Forex", "Stocks"];

// Student mentorship plans, paid in Bitcoin through the same invoices as the Academy.
export const MENTORSHIP_PLANS = {
  month1: { id: "month1", label: "1 month", priceUsd: 300, days: 30 },
  month3: { id: "month3", label: "3 months", priceUsd: 750, days: 91 },
  month6: { id: "month6", label: "6 months", priceUsd: 1200, days: 182 },
  year1: { id: "year1", label: "1 year", priceUsd: 2000, days: 365 },
};

// To join as a student: every published book in the first `tracks` tracks finished (the list
// grows as books are published), and at least `practiceTrades` closed practice trades.
export const STUDENT_REQUIREMENTS = { tracks: 4, practiceTrades: 100 };

// Shown to students before they pay, with the program rules above.
export const STUDENT_TERMS = {
  version: "2026-12-02",
  points: [
    "Your plan starts when the Bitcoin payment is confirmed, and runs for the plan's length.",
    "Classes and live sessions follow the weekly study plan you and your mentor agreed.",
    "If your mentor stops mentoring during your plan, the owners will assign you a new mentor or refund the unused time.",
    "Fees are otherwise non-refundable once your plan has started.",
    "Mentorship is education only. It is not an investment, pays no returns and adds nothing to any trading balance.",
  ],
};
