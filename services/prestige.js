// services/prestige.js
// VIP (trader prestige): experience points worked out from what a member has actually done:
// chapters read to the end, books and tracks finished, and practice trades closed in profit.
// Nothing is stored or added by hand, so XP can't be granted or double-counted, and existing
// members' past reading and practice already count. The shop's EXP boost multiplies the XP
// for what the member does from the day it's paid; it never adds XP on its own.
import AcademyRead from "../models/AcademyRead.js";
import PracticeTrade from "../models/PracticeTrade.js";
import User from "../models/User.js";
import { BOOKS, TRACKS } from "../academy/catalog.js";
import { DEFAULT_THEME, LEVELS, THEMES, XP } from "../config/prestigeConfig.js";
import { SHOP_THEMES, XP_BOOST_MULTIPLIER } from "../config/shopConfig.js";
import { ownedThemes, xpBoostSince } from "./shop.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

const publishedBook = (b) => Boolean(b.published && b.chapters?.length);
// A track counts once every book planned for it is published and finished.
const completableTracks = () =>
  TRACKS.filter((t) => {
    const books = BOOKS.filter((b) => b.track === t.id);
    return books.length > 0 && books.every(publishedBook);
  });

export const levelFor = (xp) => [...LEVELS].reverse().find((l) => xp >= l.xp) || LEVELS[0];

/** What a member has read: chapters, finished books and finished tracks, with dates. */
async function learning(userId) {
  const rows = await AcademyRead.find({ user: userId, readAt: { $ne: null } }).select("book chapter readAt").lean();
  const byBook = new Map();
  for (const r of rows) {
    if (!byBook.has(r.book)) byBook.set(r.book, new Map());
    byBook.get(r.book).set(r.chapter, new Date(r.readAt));
  }

  const chapters = [];
  const books = [];
  for (const book of BOOKS.filter(publishedBook)) {
    const read = byBook.get(book.id);
    if (!read) continue;
    const done = book.chapters.filter((c) => read.has(c.slug));
    for (const c of done) chapters.push({ book, chapter: c, at: read.get(c.slug) });
    if (done.length === book.chapters.length) {
      books.push({ book, at: new Date(Math.max(...done.map((c) => read.get(c.slug).getTime()))) });
    }
  }

  const finished = new Map(books.map((b) => [b.book.id, b.at]));
  const tracks = [];
  for (const t of completableTracks()) {
    const ids = BOOKS.filter((b) => b.track === t.id).map((b) => b.id);
    if (ids.every((id) => finished.has(id))) tracks.push({ track: t, at: new Date(Math.max(...ids.map((id) => finished.get(id).getTime()))) });
  }
  return { chapters, books, tracks };
}

const practiceWins = { user: null, status: "closed", profitLoss: { $gt: 0 } };

/**
 * A member's VIP status. With activity, also the latest achievements (newest first).
 */
export async function prestige(userId, { activity = false } = {}) {
  const { chapters, books, tracks } = await learning(userId);
  const winsQuery = { ...practiceWins, user: userId };
  const boostSince = await xpBoostSince(userId);
  const [wins, boostedWins] = await Promise.all([
    PracticeTrade.countDocuments(winsQuery),
    boostSince ? PracticeTrade.countDocuments({ ...winsQuery, closedAt: { $gte: boostSince } }) : 0,
  ]);
  // XP for one achievement: tripled when it happened after the EXP boost was paid.
  const boosted = (at) => Boolean(boostSince && at && new Date(at) >= boostSince);
  const xpOf = (base, at) => base * (boosted(at) ? XP_BOOST_MULTIPLIER : 1);
  const sum = (list, base) => list.reduce((s, x) => s + xpOf(base, x.at), 0);

  const breakdown = {
    chapters: { count: chapters.length, xp: sum(chapters, XP.chapter) },
    books: { count: books.length, xp: sum(books, XP.book) },
    tracks: { count: tracks.length, xp: sum(tracks, XP.track) },
    practice: { count: wins, xp: (wins - boostedWins) * XP.practiceWin + boostedWins * XP.practiceWin * XP_BOOST_MULTIPLIER },
  };
  const xp = Object.values(breakdown).reduce((s, b) => s + b.xp, 0);
  const current = levelFor(xp);
  const next = LEVELS.find((l) => l.level === current.level + 1) || null;
  const progress = next ? Math.min(100, Math.floor(((xp - current.xp) / (next.xp - current.xp)) * 100)) : 100;

  const result = {
    xp,
    level: current.level,
    name: current.name,
    next: next && { level: next.level, name: next.name, xp: next.xp, theme: next.theme },
    progress,
    breakdown,
    rates: XP,
    levels: LEVELS.map((l) => ({ ...l, unlocked: xp >= l.xp })),
    boost: boostSince ? { multiplier: XP_BOOST_MULTIPLIER, since: boostSince } : null,
  };

  if (activity) {
    const recentWins = await PracticeTrade.find(winsQuery).sort({ closedAt: -1 }).limit(20).select("symbol profitLoss closedAt").lean();
    const events = [
      ...tracks.map((t) => ({ type: "track", xp: xpOf(XP.track, t.at), boosted: boosted(t.at), title: `Finished the ${t.track.title} track`, at: t.at })),
      ...books.map((b) => ({ type: "book", xp: xpOf(XP.book, b.at), boosted: boosted(b.at), title: `Finished Book ${b.book.number}: ${b.book.title}`, at: b.at })),
      ...chapters.map((c) => ({ type: "chapter", xp: xpOf(XP.chapter, c.at), boosted: boosted(c.at), title: `Read "${c.chapter.title}"`, detail: `Book ${c.book.number}`, at: c.at })),
      ...recentWins.map((w) => ({ type: "practice", xp: xpOf(XP.practiceWin, w.closedAt), boosted: boosted(w.closedAt), title: "Practice trade closed in profit", detail: w.symbol || undefined, at: w.closedAt })),
    ];
    result.activity = events.filter((e) => e.at).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 20);
  }
  return result;
}

/** The badge shown with a member's name: level number and name. Never blocks sign-in. */
export async function badgeFor(userId) {
  try {
    const p = await prestige(userId);
    return { level: p.level, name: p.name, xp: p.xp };
  } catch (err) {
    console.error("VIP badge error:", err.message);
    return { level: 0, name: LEVELS[0].name, xp: 0 };
  }
}

/** The member's chosen theme, if their level still unlocks it or they bought it in the shop. */
export const themeFor = (user, level, owned = []) => {
  const chosen = user?.vipTheme;
  const unlocked = [...LEVELS.filter((l) => l.level <= level).map((l) => l.theme), ...owned];
  return chosen && unlocked.includes(chosen) ? chosen : DEFAULT_THEME;
};

/** The member's theme, checking the shop themes they own. */
export async function currentTheme(user, level) {
  return themeFor(user, level, user?.vipTheme && SHOP_THEMES.includes(user.vipTheme) ? await ownedThemes(user._id) : []);
}

/** Choose an app theme the member's level has unlocked, or one they bought in the shop. */
export async function setTheme(user, theme) {
  if (SHOP_THEMES.includes(theme)) {
    if (!(await ownedThemes(user._id)).includes(theme)) throw fail(403, "Buy this theme in the shop to use it.");
  } else {
    if (!THEMES.includes(theme)) throw fail(400, "Unknown theme");
    const { level } = await prestige(user._id);
    const needs = LEVELS.find((l) => l.theme === theme);
    if (needs.level > level) throw fail(403, `The ${theme} theme unlocks at ${needs.name} (level ${needs.level}).`);
  }
  await User.updateOne({ _id: user._id }, { $set: { vipTheme: theme } });
  return { theme };
}
