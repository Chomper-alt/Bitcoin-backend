// services/traderStats.js
// Measures a trading record against the mentor standards. Pure functions: the record comes
// in as plain closed trades, from a connected exchange (real money) or from this platform.
//
// A trade: { closedAt: Date|string, pnl: number, risk: number }
//   pnl   profit or loss in the account currency (after fees where the source gives them)
//   risk  the amount put at risk on the trade (stake / margin), > 0
// startEquity: account value at the start of the record, used for drawdown and risk-per-trade.

export const MENTOR_STANDARDS = {
  minDays: 90, // evaluation period: 3 months
  minTrades: 200,
  minWinRate: 0.55,
  minProfitFactor: 1.5,
  maxDrawdown: 0.1, // 10% peak-to-trough
  maxRiskVariation: 0.5, // risk per trade: standard deviation / average, as a share of equity
};

const DAY = 86400000;
const round = (n, places = 4) => (Number.isFinite(n) ? Math.round(n * 10 ** places) / 10 ** places : n);

export function measureRecord(trades, { startEquity } = {}) {
  const list = (trades || [])
    .map((t) => ({ at: new Date(t.closedAt).getTime(), pnl: Number(t.pnl), risk: Number(t.risk) }))
    .filter((t) => Number.isFinite(t.at) && Number.isFinite(t.pnl))
    .sort((a, b) => a.at - b.at);

  const wins = list.filter((t) => t.pnl > 0);
  const losses = list.filter((t) => t.pnl < 0);
  const decided = wins.length + losses.length;
  const grossProfit = wins.reduce((s, t) => s + t.pnl, 0);
  const grossLoss = -losses.reduce((s, t) => s + t.pnl, 0);

  // Equity curve for drawdown and risk as a share of the account at the time of each trade.
  let maxDrawdown = null;
  let riskShares = [];
  if (Number(startEquity) > 0) {
    let equity = Number(startEquity);
    let peak = equity;
    maxDrawdown = 0;
    for (const t of list) {
      if (t.risk > 0 && equity > 0) riskShares.push(t.risk / equity);
      equity += t.pnl;
      peak = Math.max(peak, equity);
      maxDrawdown = Math.max(maxDrawdown, peak > 0 ? (peak - equity) / peak : 1);
    }
  }
  let riskPerTrade = null;
  let riskVariation = null;
  if (riskShares.length) {
    const mean = riskShares.reduce((s, x) => s + x, 0) / riskShares.length;
    const sd = Math.sqrt(riskShares.reduce((s, x) => s + (x - mean) ** 2, 0) / riskShares.length);
    riskPerTrade = mean;
    riskVariation = mean > 0 ? sd / mean : null;
  }

  return {
    trades: list.length,
    days: list.length ? Math.floor((list[list.length - 1].at - list[0].at) / DAY) : 0,
    from: list.length ? new Date(list[0].at) : null,
    to: list.length ? new Date(list[list.length - 1].at) : null,
    winRate: decided ? round(wins.length / decided) : null,
    // No losing trades: the factor is unbounded, shown as null with grossLoss 0.
    profitFactor: grossLoss > 0 ? round(grossProfit / grossLoss, 2) : null,
    noLosses: decided > 0 && grossLoss === 0,
    maxDrawdown: maxDrawdown == null ? null : round(maxDrawdown),
    riskPerTrade: riskPerTrade == null ? null : round(riskPerTrade),
    riskVariation: riskVariation == null ? null : round(riskVariation, 2),
  };
}

/** Each standard as { id, label, required, actual, passed }, plus passed overall. */
export function checkStandards(stats, standards = MENTOR_STANDARDS) {
  const pct = (x) => (x == null ? "not measurable" : `${round(x * 100, 1)}%`);
  const checks = [
    { id: "period", label: "Evaluation period", required: `${standards.minDays} days`, actual: `${stats.days} days`, passed: stats.days >= standards.minDays },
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
      label: "Consistent risk per trade",
      required: `variation ${standards.maxRiskVariation} or less`,
      actual: stats.riskVariation == null ? "not measurable" : `${stats.riskVariation} (average ${pct(stats.riskPerTrade)} of the account)`,
      passed: stats.riskVariation != null && stats.riskVariation <= standards.maxRiskVariation,
    },
  ];
  return { checks, passed: checks.every((c) => c.passed) };
}

/** What students may see of a mentor's record: ratios only, never amounts or balances. */
export const publicStats = (stats) =>
  stats && {
    trades: stats.trades,
    days: stats.days,
    winRate: stats.winRate,
    profitFactor: stats.profitFactor,
    maxDrawdown: stats.maxDrawdown,
    riskPerTrade: stats.riskPerTrade,
  };
