// config/analyticsConfig.js
// Advanced Analytics (a Shop tool): a closer look at a member's own closed practice trades.
// It only reads trades and adds setup tags; it changes no balance, result, XP or mentorship figure.

export const ANALYTICS_ITEM = "tool-analytics";
export const MAX_TAGS = 5; // per trade
export const TAG_LENGTH = 24;
export const SUGGESTED_TAGS = ["Breakout", "Pullback", "Trend", "Range", "Reversal", "News"];
export const MAX_TRADES = 2000; // newest closed trades analysed per market
export const LIST_TRADES = 100; // trades listed on the page
export const MEASURE_BATCH = 10; // trades whose best and worst price are looked up per request
export const FEW_TRADES = 10; // groups smaller than this are marked: too few to judge
export const PERIODS = { reset: null, 30: 30, 90: 90, all: null }; // days
