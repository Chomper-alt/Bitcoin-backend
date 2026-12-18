// config/replayConfig.js
// Market Replay (a Shop tool): trade a past market day, candle by candle, at 1x to 10x speed,
// with the practice terminal's rules (fees, spread, stops, futures leverage and liquidation).
// Replay results are kept apart: they never count towards practice stats, mentorship or VIP XP.

export const REPLAY_ITEM = "tool-replay";
export const REPLAY_FIRST_DAY = "2019-01-01"; // the earliest day members can pick
export const REPLAY_SIZES = [1000, 10000, 100000];
export const REPLAY_MAX_SAVED = 50; // finished replays kept per member (oldest dropped)
export const REPLAY_MAX_TRADES = 200; // trades stored per finished replay

// Well-known market days, for "famous days". Notes describe what happened, not what to do.
export const FAMOUS_DAYS = [
  { id: "covid-crash", pair: "BTCUSDT", date: "2020-03-12", title: "The March 2020 crash", note: "Markets sold off worldwide as the pandemic spread; Bitcoin had one of its largest one-day falls." },
  { id: "coinbase-listing", pair: "BTCUSDT", date: "2021-04-14", title: "Coinbase listing day", note: "Coinbase listed on the stock market and Bitcoin traded near its high of the time." },
  { id: "may-2021", pair: "BTCUSDT", date: "2021-05-19", title: "The May 2021 sell-off", note: "A fast fall and a sharp rebound within hours, with very wide candles." },
  { id: "terra", pair: "BTCUSDT", date: "2022-05-12", title: "The Terra (LUNA) collapse", note: "The TerraUSD stablecoin lost its peg and the whole market fell." },
  { id: "ftx", pair: "BTCUSDT", date: "2022-11-08", title: "The FTX collapse", note: "Withdrawals stopped at the FTX exchange and prices fell through the day." },
  { id: "aug-2024", pair: "BTCUSDT", date: "2024-08-05", title: "The August 2024 sell-off", note: "A global sell-off in stocks and crypto, with a fast fall overnight." },
  { id: "btc-100k", pair: "BTCUSDT", date: "2024-12-05", title: "Bitcoin passes $100,000", note: "Bitcoin crossed $100,000 for the first time, then swung sharply." },
  { id: "eth-merge", pair: "ETHUSDT", date: "2022-09-15", title: "The Ethereum Merge", note: "Ethereum switched to proof of stake; a busy day of news-driven trading." },
];
