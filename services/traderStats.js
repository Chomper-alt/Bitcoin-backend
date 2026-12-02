// services/traderStats.js
// Measures a trading record against the mentor standards. Pure functions: the record comes
// in as plain closed trades, from a connected exchange (real money) or from this platform.
//
// trades:      [{ closedAt, pnl, size }]
//   pnl    profit or loss of the closed position, in the account currency (after fees where known)
//   size   the position's size (entry value), used for position size as a share of the account
// adjustments: [{ at, amount, kind }] other changes to the balance that aren't trades:
//   kind "transfer" (deposits/withdrawals: they move the balance but aren't gains or losses)
//   kind "other"    (funding, fees not tied to a trade, ...: they count as gains or losses)
// startEquity: account balance at the start of the record.
// from / to:   the period measured (defaults: first and last trade).

export const MENTOR_STANDARDS = {
  months: 3, // evaluation period: active in each of 3 months
  minMonthlyTrades: 20, // ...with at least this many trades in each
  minTrades: 200,
  minWinRate: 0.55,
  minProfitFactor: 1.5,
  maxDrawdown: 0.1, // 10% peak-to-trough
  maxSizeVariation: 0.5, // position size as a share of the account: standard deviation / average
};

const DAY = 86400000;
const MONTH = 30 * DAY;
const round = (n, places = 4) => (Number.isFinite(n) ? Math.round(n * 10 ** places) / 10 ** places : n);
const time = (v) => new Date(v).getTime();

export function measureRecord(trades, { startEquity, from, to, adjustments = [], months = MENTOR_STANDARDS.months } = {}) {
  const list = (trades || [])
    .map((t) => ({ at: time(t.closedAt), pnl: Number(t.pnl), size: Math.abs(Number(t.size)) }))
    .filter((t) => Number.isFinite(t.at) && Number.isFinite(t.pnl))
    .sort((a, b) => a.at - b.at);

  const wins = list.filter((t) => t.pnl > 0);
  const losses = list.filter((t) => t.pnl < 0);
  const decided = wins.length + losses.length;
  const grossProfit = wins.reduce((s, t) => s + t.pnl, 0);
  const grossLoss = -losses.reduce((s, t) => s + t.pnl, 0);

  const start = from != null ? time(from) : list[0]?.at;
  const end = to != null ? time(to) : list[list.length - 1]?.at;
  const monthlyTrades = Array.from({ length: months }, (_, i) =>
    start == null ? 0 : list.filter((t) => t.at >= start + i * MONTH && t.at < start + (i + 1) * MONTH).length
  );

  // Equity curve: trades and "other" changes move equity; transfers move equity and the peak
  // together, so a withdrawal isn't a drawdown and a deposit isn't a gain.
  let maxDrawdown = null;
  const sizeShares = [];
  if (Number(startEquity) > 0) {
    const events = [
      ...list.map((t) => ({ at: t.at, trade: t })),
      ...(adjustments || [])
        .map((a) => ({ at: time(a.at), amount: Number(a.amount), transfer: a.kind === "transfer" }))
        .filter((a) => Number.isFinite(a.at) && Number.isFinite(a.amount)),
    ].sort((a, b) => a.at - b.at);
    let equity = Number(startEquity);
    let peak = equity;
    maxDrawdown = 0;
    for (const e of events) {
      if (e.trade) {
        if (e.trade.size > 0 && equity > 0) sizeShares.push(e.trade.size / equity);
        equity += e.trade.pnl;
      } else if (e.transfer) {
        equity += e.amount;
        peak += e.amount;
      } else {
        equity += e.amount;
      }
      peak = Math.max(peak, equity);
      if (peak > 0) maxDrawdown = Math.max(maxDrawdown, (peak - equity) / peak);
    }
  }
  let positionSize = null;
  let sizeVariation = null;
  if (sizeShares.length) {
    const mean = sizeShares.reduce((s, x) => s + x, 0) / sizeShares.length;
    const sd = Math.sqrt(sizeShares.reduce((s, x) => s + (x - mean) ** 2, 0) / sizeShares.length);
    positionSize = mean;
    sizeVariation = mean > 0 ? sd / mean : null;
  }

  return {
    trades: list.length,
    from: start != null ? new Date(start) : null,
    to: end != null ? new Date(end) : null,
    days: start != null && end != null ? Math.floor((end - start) / DAY) : 0,
    monthlyTrades,
    winRate: decided ? round(wins.length / decided) : null,
    // No losing trades: the factor is unbounded, so it's null with noLosses set.
    profitFactor: grossLoss > 0 ? round(grossProfit / grossLoss, 2) : null,
    noLosses: decided > 0 && grossLoss === 0,
    maxDrawdown: maxDrawdown == null ? null : round(maxDrawdown),
    positionSize: positionSize == null ? null : round(positionSize),
    sizeVariation: sizeVariation == null ? null : round(sizeVariation, 2),
  };
}

/** Each standard as { id, label, required, actual, passed }, plus passed overall. */
export function checkStandards(stats, standards = MENTOR_STANDARDS) {
  const pct = (x) => (x == null ? "not measurable" : `${round(x * 100, 1)}%`);
  const monthly = stats.monthlyTrades || [];
  const checks = [
    {
      id: "period",
      label: "Evaluation period",
      required: `${standards.minMonthlyTrades}+ trades in each of ${standards.months} months`,
      actual: monthly.length ? `${monthly.join(", ")} trades by month` : "no trades",
      passed: monthly.length >= standards.months && monthly.every((x) => x >= standards.minMonthlyTrades),
    },
    { id: "trades", label: "Trades", required: `${standards.minTrades}+`, actual: String(stats.trades), passed: stats.trades >= standards.minTrades },
    { id: "winRate", label: "Win rate", required: pct(standards.minWinRate), actual: pct(stats.winRate), passed: stats.winRate != null && stats.winRate >= standards.minWinRate },
    {
      id: "profitFactor",
      label: "Profit factor",
      required: String(standards.minProfitFactor),
      actual: stats.profitFactor != null ? String(stats.profitFactor) : stats.noLosses ? "no losing trades" : "not measurable",
      passed: (stats.profitFactor != null && stats.profitFactor >= standards.minProfitFactor) || stats.noLosses,
    },
    { id: "drawdown", label: "Maximum drawdown", required: `${pct(standards.maxDrawdown)} or less`, actual: pct(stats.maxDrawdown), passed: stats.maxDrawdown != null && stats.maxDrawdown <= standards.maxDrawdown },
    {
      id: "risk",
      label: "Consistent risk per trade (position size)",
      required: `variation ${standards.maxSizeVariation} or less`,
      actual: stats.sizeVariation == null ? "not measurable" : `${stats.sizeVariation} (average position ${pct(stats.positionSize)} of the account)`,
      passed: stats.sizeVariation != null && stats.sizeVariation <= standards.maxSizeVariation,
    },
  ];
  return { checks, passed: checks.every((c) => c.passed) };
}

/** What students may see of a mentor's record: ratios only, never amounts or balances. */
export const publicStats = (stats) =>
  stats && {
    trades: stats.trades,
    months: (stats.monthlyTrades || []).length,
    winRate: stats.winRate,
    profitFactor: stats.profitFactor,
    maxDrawdown: stats.maxDrawdown,
    positionSize: stats.positionSize,
  };
