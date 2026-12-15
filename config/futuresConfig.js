// config/futuresConfig.js
// Practice futures rules (futures mode in the practice trading upgrade plan, December 2026).
// USDT perpetual futures with isolated margin: each position is backed only by the margin put
// into it. Long or short, 1x to 10x leverage. Prices, spread and coins are the spot terminal's
// (config/practiceConfig.js). The futures balance is practice money, like the spot one.

export const FUTURES_FEE = 0.0005; // 0.05% of the position size on every fill (open and close)
export const MAX_LEVERAGE = 10;
export const DEFAULT_LEVERAGE = 2;
export const STOP_REQUIRED_ABOVE = 5; // leverage above this needs a stop-loss
export const MAINTENANCE_MARGIN = 0.005; // 0.5% of the position value: liquidated below this
export const FUNDING_RATE = 0.0001; // 0.01% of the position value: longs pay shorts...
export const FUNDING_EVERY_HOURS = 8; // ...at 00:00, 08:00 and 16:00 UTC
export const FUTURES_MAX_OPEN = 10; // open positions plus pending orders
export const FUTURES_MIN_MARGIN = 10;
