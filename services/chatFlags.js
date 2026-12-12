// services/chatFlags.js
// Spots chat messages that may move a mentorship outside MetaTrader X: contact details,
// payments, crypto addresses, outside links, or access to someone's accounts. Flagged messages
// are still delivered; a moderator (an admin) reviews them.

export const FLAG_LABELS = {
  contact: "Contact details or an outside messaging app",
  payment: "Money or payments outside the site",
  "crypto-address": "A crypto wallet address",
  link: "A link to another website",
  "account-access": "Logins, passwords or access to accounts",
  "trading-for-you": "Trading, signals or managing money for someone",
};

const SITE_HOSTS = ["metatraderx", "meta-trader-x", "metaxtrader", "tradingview.com", "binance.com", "bybit.com", "coinmarketcap.com", "coingecko.com", "investopedia.com"];

const RULES = [
  ["contact", /\b(whats\s?app|telegram|signal app|wechat|we chat|viber|discord|snap\s?chat|instagram|insta|facebook|messenger|tiktok|skype|zoom|google meet|imo|line app|kik)\b/i],
  ["contact", /\b(t\.me|wa\.me|chat\.whatsapp\.com|discord\.gg|ig\.me|m\.me)\b/i],
  ["contact", /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i],
  ["contact", /\b(call|text|dm|message|add|reach|contact) me (on|at|via)\b/i],
  ["contact", /\bmy (number|phone|cell|handle|username|email|e-mail|ig|insta)\b/i],
  ["payment", /\b(pay\s?pal|cash\s?app|zelle|venmo|western union|moneygram|wise transfer|revolut|skrill|payoneer|gift ?card|itunes card|steam card|bank transfer|wire transfer|account number|routing number|iban|sort code)\b/i],
  ["payment", /\b(send|transfer|pay|deposit|wire)\b[^.!?\n]{0,30}\b(money|cash|funds|usdt|usdc|btc|bitcoin|eth|crypto|dollars|\$\s?\d)/i],
  ["payment", /\b(pay|send|tip) me\b/i],
  ["payment", /\b(invest|investment|double your|guaranteed (profit|return)s?|profit shar(e|ing)|returns? (of|per) \d+\s?%)\b/i],
  ["account-access", /\b(password|passcode|seed phrase|recovery phrase|secret phrase|private key|2fa code|otp|verification code|log ?in details|login details|api (key|secret)|remote desktop|anydesk|teamviewer)\b/i],
  ["account-access", /\b(give|send|share)\b[^.!?\n]{0,20}\b(your|my) (account|login|wallet)\b/i],
  ["trading-for-you", /\b(i('| wi)ll trade for you|trade for you|manage your (money|account|funds|portfolio)|copy my trades|copy ?trad(e|ing)|signal group|vip signals?|account management)\b/i],
];

const BTC = /\b(bc1[a-z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})\b/;
const ETH = /\b0x[a-fA-F0-9]{40}\b/;
const TRON = /\bT[1-9A-HJ-NP-Za-km-z]{33}\b/;
const SOL = /\b[1-9A-HJ-NP-Za-km-z]{43,44}\b/;
const URL = /\b((https?:\/\/)?(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|net|org|io|co|me|app|xyz|info|biz|ly|gg|link|site|online|shop|vip|top|club|live|pro|tv|us|uk|ng|in|ru|cn)\b[^\s]*)/gi;

const hasPhone = (s) => (s.match(/[+\d][\d\s().-]{6,}\d/g) || []).some((m) => m.replace(/\D/g, "").length >= 9);

/** The flags for a message: an empty list if nothing looks wrong. */
export function chatFlags(text) {
  const s = String(text || "");
  const flags = new Set();
  for (const [flag, re] of RULES) if (re.test(s)) flags.add(flag);
  if (hasPhone(s)) flags.add("contact");
  if (BTC.test(s) || ETH.test(s) || TRON.test(s) || SOL.test(s)) flags.add("crypto-address");
  const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
  for (const m of s.replace(EMAIL, " ").match(URL) || []) {
    const host = m.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
    if (!SITE_HOSTS.some((h) => host.includes(h))) flags.add("link");
  }
  return [...flags];
}
