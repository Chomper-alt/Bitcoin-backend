// config/practiceConfig.js
// Practice trading rules (agreed in the practice trading upgrade plan, December 2026).
// Spot-style: members buy a coin with their practice balance and sell it later; there is no
// borrowing, leverage or shorting. Every fill pays a fee and crosses a small spread, like a
// real exchange, so practice results match what a real account would show.

export const PRACTICE_FEE = 0.001; // 0.1% of the value of every fill (buy and sell)
export const MAX_OPEN = 10; // open positions plus pending orders
export const MIN_ORDER_USD = 10;
export const CHECK_EVERY_MS = 5000; // stop-loss, take-profit and limit orders are checked this often

// Spread: buys fill a little above the market price and sells a little below it.
// The half-spread is applied each side (0.02% spread = 0.01% each way).
export const PRACTICE_PAIRS = {
  BTCUSDT: { label: "BTC/USDT", name: "Bitcoin", spread: 0.0002 },
  ETHUSDT: { label: "ETH/USDT", name: "Ethereum", spread: 0.0002 },
  BNBUSDT: { label: "BNB/USDT", name: "BNB", spread: 0.0003 },
  SOLUSDT: { label: "SOL/USDT", name: "Solana", spread: 0.0003 },
  XRPUSDT: { label: "XRP/USDT", name: "XRP", spread: 0.0004 },
  ADAUSDT: { label: "ADA/USDT", name: "Cardano", spread: 0.0005 },
  DOGEUSDT: { label: "DOGE/USDT", name: "Dogecoin", spread: 0.0005 },
  AVAXUSDT: { label: "AVAX/USDT", name: "Avalanche", spread: 0.0005 },
  LINKUSDT: { label: "LINK/USDT", name: "Chainlink", spread: 0.0005 },
  DOTUSDT: { label: "DOT/USDT", name: "Polkadot", spread: 0.0005 },
  LTCUSDT: { label: "LTC/USDT", name: "Litecoin", spread: 0.0004 },
};

// Trailing stops: the distance the stop follows the price by, as a share of the price.
export const TRAIL_MIN = 0.001; // 0.1%
export const TRAIL_MAX = 0.2; // 20%
