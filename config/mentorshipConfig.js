// config/mentorshipConfig.js
// Mentorship program rules. Applicants accept these when they apply; students will see them
// when they sign up. Bump the version whenever the wording changes.

export const MENTORSHIP_RULES = {
  version: "2026-12-02",
  points: [
    "Meta X Trader mentorship is a crypto trading LEARNING program, not an investment program. Mentors must never introduce or suggest any investment, and students should report any mentor who does.",
    "Meta X Trader does not accept deposits or process withdrawals. Mentors must never ask a student for money, crypto or access to any account.",
    "Mentorship plans are paid and processed only through the website. Mentors must never collect payment outside it.",
    "Mentors and students communicate only through the website or app, and classes and live sessions are held only there. Mentors must never move a student to WhatsApp, Telegram, Snapchat or any other outside messaging app.",
    "Mentors may point students only to trusted educational resources (such as YouTube lessons, or AI assistants like Gemini, ChatGPT or Claude), and only to study the course material: never to any investment platform or \"opportunity\".",
    "Mentors don't trade for students, copy trades to them, sell signals or see their balances. Mentors teach.",
    "Breaking these rules ends the mentor role, and serious cases may be reported to the authorities.",
  ],
};

export const MENTOR_MARKETS = ["Bitcoin", "Ethereum", "Altcoins", "Spot", "Futures / derivatives", "Forex", "Stocks"];
