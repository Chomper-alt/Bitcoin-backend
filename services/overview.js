// services/overview.js
// The member's dashboard overview: their practice trading (the only trading on the site, with a
// free practice balance) and their account value, which the owners define as the total the
// member has paid for learning: Academy plans, mentorship, HPDM and shop items. It is not a
// balance: none of it can be withdrawn or traded.
import AcademyInvoice from "../models/AcademyInvoice.js";
import PracticeTrade from "../models/PracticeTrade.js";
import PracticeOrder from "../models/PracticeOrder.js";
import { academySettings } from "../config/academyConfig.js";
import { practiceAccount, settleExpired } from "./practiceTrading.js";

const round = (v) => Math.round(v * 100) / 100;
const DAY = 86400000;
const PRODUCT_LABELS = { academy: "Academy plans", mentorship: "Mentorship", hpdm: "HPDM", shop: "Shop" };

async function accountValue(userId) {
  const paid = await AcademyInvoice.find({ user: userId, status: "paid", chain: academySettings().chain })
    .select("product priceUsd paidAt")
    .lean();
  const byProduct = Object.fromEntries(Object.keys(PRODUCT_LABELS).map((k) => [k, 0]));
  for (const inv of paid) byProduct[inv.product || "academy"] = round((byProduct[inv.product || "academy"] || 0) + (inv.priceUsd || 0));
  return {
    totalUsd: round(paid.reduce((s, i) => s + (i.priceUsd || 0), 0)),
    purchases: paid.length,
    byProduct: Object.entries(byProduct).map(([key, usd]) => ({ key, label: PRODUCT_LABELS[key] || key, usd })),
    lastPaidAt: paid.reduce((m, i) => (i.paidAt && (!m || i.paidAt > m) ? i.paidAt : m), null),
  };
}

async function practice(userId) {
  await settleExpired(userId);
  const account = await practiceAccount(userId);
  const since = account.resetAt || account.createdAt || new Date(0);
  const [open, closed, recent] = await Promise.all([
    PracticeTrade.find({ user: userId, status: "open" }).select("pair direction capital entryFee openPrice expiresAt createdAt").lean(),
    PracticeTrade.find({ user: userId, status: "closed", closedAt: { $gte: since } }).select("profitLoss closedAt capital").sort({ closedAt: 1 }).lean(),
    PracticeTrade.find({ user: userId }).sort({ createdAt: -1 }).limit(8).select("pair direction capital profitLoss status result openPrice closePrice createdAt closedAt").lean(),
  ]);
  const wins = closed.filter((t) => t.profitLoss > 0).length;
  const losses = closed.filter((t) => t.profitLoss < 0).length;
  const pl = round(closed.reduce((s, t) => s + (t.profitLoss || 0), 0));
  // At cost: what open positions cost, including their buy fee.
  const inTrades = round(open.reduce((s, t) => s + (t.capital || 0) + (t.entryFee || 0), 0));
  // Money set aside for pending limit orders still belongs to the member.
  const orders = await PracticeOrder.find({ user: userId, status: "open" }).select("reserved").lean();
  const inOrders = round(orders.reduce((s, o) => s + (o.reserved || 0), 0));
  // Balance after each day of the last 30, for the chart.
  const days = 30;
  const start = new Date(Date.now() - (days - 1) * DAY);
  start.setHours(0, 0, 0, 0);
  let running = account.size + closed.filter((t) => new Date(t.closedAt) < start).reduce((s, t) => s + t.profitLoss, 0);
  const curve = [];
  for (let i = 0; i < days; i++) {
    const from = start.getTime() + i * DAY;
    running += closed.filter((t) => {
      const at = new Date(t.closedAt).getTime();
      return at >= from && at < from + DAY;
    }).reduce((s, t) => s + t.profitLoss, 0);
    curve.push({ day: new Date(from).toISOString().slice(0, 10), balance: round(running) });
  }
  return {
    size: account.size,
    balance: round(account.balance),
    inTrades,
    inOrders,
    equity: round(account.balance + inTrades + inOrders),
    profitLoss: pl,
    profitLossPct: account.size ? round((pl / account.size) * 100) : 0,
    trades: closed.length,
    wins,
    losses,
    winRate: wins + losses ? round((wins / (wins + losses)) * 100) : null,
    best: closed.length ? round(Math.max(...closed.map((t) => t.profitLoss))) : null,
    worst: closed.length ? round(Math.min(...closed.map((t) => t.profitLoss))) : null,
    since,
    open: open.length,
    curve,
    recent,
  };
}

export async function overview(user) {
  const [value, prac] = await Promise.all([accountValue(user._id), practice(user._id)]);
  return { accountValue: value, practice: prac };
}
