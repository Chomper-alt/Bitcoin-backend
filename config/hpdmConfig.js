// config/hpdmConfig.js
// High Profile Dedicated Mentorship (HPDM): one-to-one programs planned by the owners.
//
// 1. A member sends a request form and pays a $2,000 assessment fee in Bitcoin.
// 2. The owners review it with their mentors and either decline it (the fee is refunded)
//    or send an offer: strategy, mentor, program length and monthly price.
// 3. Student and mentor agree a weekly plan, then both sign the teach-only agreement.
// 4. Each month is paid through the site. The assessment fee is taken off the first month.
// Mentors are paid by the owners off the site and never see what students pay.

export const HPDM = {
  assessmentUsd: 2000,
  minMonthlyUsd: 5000,
  monthDays: 30,
  maxMonths: 24,
  minAge: 18,
};

export const HPDM_TERMS = {
  version: "2026-12-12",
  points: [
    "HPDM starts with a $2,000 assessment fee, paid in Bitcoin through this website. The owners then review your request with their mentors.",
    "If the owners decline your request, the full $2,000 is refunded in Bitcoin to an address you give us.",
    "If you're accepted, the $2,000 is an advance: it's taken off your first month's invoice.",
    "Your offer sets the monthly price (from $5,000 a month) and the program length. Your referral discount applies to the monthly price.",
    "Every month is paid only through this website. Never pay a mentor, or anyone else, directly.",
    "You're free to turn down an offer you don't want, or to withdraw at any point before your first month is paid. If you do, the full $2,000 is refunded in Bitcoin.",
    "Each paid month runs for 30 days. If your mentor stops mentoring during your program, the owners will assign a new mentor or refund the unused time. Fees are otherwise non-refundable once a month has started.",
    "HPDM is education only. It is not an investment, pays no returns and promises no profits. Your program sets learning goals, not income targets.",
  ],
};

// Signed by the student and the mentor before the first month is paid. `{name}` and the
// bracketed words are filled in for each person.
export const HPDM_CONTRACT = {
  version: "2026-12-12",
  text: ({ name, role }) => {
    const student = role === "student";
    return (
      `I, ${name}, agree that on MetaTrader X I am only ${student ? "learning" : "teaching"} trading. ` +
      `I will never ask my ${student ? "mentor" : "student"}, or agree if asked, to trade for me or log in to my accounts, ` +
      `hold, manage or invest my money, send or receive copy-trading or trade signals, build or sell trading bots, ` +
      `or offer any investment, token or "opportunity". I will not send or ask for money or crypto outside MetaTrader X's own payments. ` +
      `If I break this teach-only, no-trading agreement, MetaTrader X may end my program and access, ` +
      `and may report the matter to the relevant authorities.`
    );
  },
};

// Request form choices.
export const HPDM_FORM = {
  experience: ["None", "Beginner", "Intermediate", "Advanced", "Professional"],
  styles: ["Scalping", "Day trading", "Swing trading", "Position trading", "Long-term investing", "Not sure yet"],
  markets: ["Bitcoin", "Ethereum", "Altcoins", "Spot", "Futures / derivatives", "Forex", "Stocks", "Commodities"],
  // Ranges, not exact figures: enough for planning without storing anyone's exact wealth.
  results: ["Prefer not to say", "Net loss", "About break-even", "Profit under $1,000", "Profit $1,000–$10,000", "Profit $10,000–$50,000", "Profit $50,000–$250,000", "Profit over $250,000"],
  capital: ["Prefer not to say", "Under $1,000", "$1,000–$10,000", "$10,000–$50,000", "$50,000–$250,000", "Over $250,000"],
  hours: ["Under 3 hours", "3–5 hours", "5–10 hours", "10–20 hours", "Over 20 hours"],
};
