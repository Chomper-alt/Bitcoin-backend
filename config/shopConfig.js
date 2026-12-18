// config/shopConfig.js
// The shop: items paid with a Bitcoin invoice, like Academy plans. Each item is bought once and
// kept. Items change how the app looks, how fast XP builds up, or add practice tools such as
// Market Replay. They have no cash value, can't be sold or withdrawn, and unlock no real
// trading, deposits or money features.

export const XP_BOOST_MULTIPLIER = 3; // "200% more XP": three times the usual XP

export const SHOP_ITEMS = {
  "xp-boost": {
    id: "xp-boost",
    kind: "boost",
    label: "EXP boost",
    priceUsd: 100,
    description: "Earn 200% more XP (3× the usual) from every source: chapters, books, tracks and practice wins, for everything you do from the day it's paid.",
  },
  "tool-replay": {
    id: "tool-replay",
    kind: "tool",
    label: "Market Replay",
    priceUsd: 40,
    description:
      "Trade past market days candle by candle, at 1× to 10× speed, with the practice terminal's fees, spread, stops and futures leverage. Includes famous days such as the March 2020 crash and the FTX collapse. Replay results are kept apart from your practice stats.",
  },
  "theme-pink": { id: "theme-pink", kind: "theme", theme: "shop-pink", label: "Pink theme", priceUsd: 25 },
  "theme-red": { id: "theme-red", kind: "theme", theme: "shop-red", label: "Red theme", priceUsd: 25 },
  "theme-green": { id: "theme-green", kind: "theme", theme: "shop-green", label: "Green theme", priceUsd: 25 },
  "theme-yellow": { id: "theme-yellow", kind: "theme", theme: "shop-yellow", label: "Yellow theme", priceUsd: 25 },
  "theme-rainbow": { id: "theme-rainbow", kind: "theme", theme: "shop-rainbow", label: "Rainbow theme", priceUsd: 50, premium: true },
  "theme-gold": { id: "theme-gold", kind: "theme", theme: "shop-gold", label: "Gold Luxe theme", priceUsd: 50, premium: true },
};

export const SHOP_THEMES = Object.values(SHOP_ITEMS).filter((i) => i.kind === "theme").map((i) => i.theme);

export const SHOP_TERMS = {
  version: "2026-12-19",
  points: [
    "Shop items are paid in Bitcoin through this website. The item is yours once the payment has the required confirmations.",
    "Each item is bought once and stays on your account. Themes change how the app looks; the EXP boost triples the XP you earn from then on.",
    "Practice tools such as Market Replay use practice money only. Replay results are for your own learning: they don't count towards practice stats, mentorship or XP, and past results don't predict future prices.",
    "Weekend class tickets stay on your account until you join a class; joining uses one ticket. They don't expire. A ticket used on a class that's cancelled comes back.",
    "Shop items have no cash value. They can't be sold, transferred, withdrawn or exchanged, and they unlock no trading, deposits or financial features.",
    "Purchases are non-refundable once the item is on your account.",
    "Send the exact amount shown to the address shown, before the invoice expires. Payments sent elsewhere or to an old invoice may be lost.",
  ],
};
