// services/academyReading.js
// Reading progress and step-by-step unlocking for the Trading Academy.
//
// Published books open in batches of five, in book order. The first batch is open from
// the start. When a member has finished every book in the open batch, the next batch
// opens 24 hours after the last of those books was finished.
//
// A chapter counts as finished only when the reader reaches its end, and no sooner than
// a quarter of its reading time after it was first opened, so clicking straight through
// a book doesn't count. Progress is stored on the server, so it's the same on every device.
//
// A plan may cover only the first few tracks (`maxTracks`). Books in later tracks are left
// out of the sequence entirely, and are reported as outside the plan.
import AcademyRead from "../models/AcademyRead.js";
import { BOOKS, TRACKS } from "../academy/catalog.js";

export const UNLOCK_BATCH = 5;
export const UNLOCK_DELAY_MS = 24 * 60 * 60 * 1000;
const MIN_READ_SHARE = 0.25;

/** Shortest time between opening a chapter and having it count as read. */
export const minReadMs = (chapter) => Math.max(60_000, Math.round(chapter.minutes * 60_000 * MIN_READ_SHARE));

const trackIndex = (book) => TRACKS.findIndex((t) => t.id === book.track);

/** Is this book in one of the first `maxTracks` tracks? (null or undefined = every track) */
export const inPlanTracks = (book, maxTracks) => maxTracks == null || trackIndex(book) < maxTracks;

const publishedBooks = (maxTracks) => BOOKS.filter((b) => b.published && inPlanTracks(b, maxTracks)); // in book order
const batchStart = (open) => Math.floor((Math.max(open, 1) - 1) / UNLOCK_BATCH) * UNLOCK_BATCH;

/**
 * Which books this member has open, their progress, and when the next batch opens.
 * `maxTracks` limits the sequence to the plan's tracks; `allOpen` (admins) opens every
 * book in them, for reviewing content.
 */
export async function readingState(userId, { allOpen = false, maxTracks = null, now = new Date() } = {}) {
  const rows = await AcademyRead.find({ user: userId, readAt: { $ne: null } }).lean();
  const readByBook = new Map();
  for (const r of rows) {
    if (!readByBook.has(r.book)) readByBook.set(r.book, new Map());
    readByBook.get(r.book).set(r.chapter, new Date(r.readAt));
  }

  const published = publishedBooks(maxTracks);
  const progress = {}; // bookId -> chapter indexes read
  const finishedAt = {}; // bookId -> when its last chapter was finished
  for (const book of BOOKS.filter((b) => b.published)) {
    const read = readByBook.get(book.id);
    if (!read) continue;
    const chapters = book.chapters.filter((c) => read.has(c.slug));
    if (chapters.length) progress[book.id] = chapters.map((c) => c.index);
    if (book.chapters.length && chapters.length === book.chapters.length) {
      finishedAt[book.id] = new Date(Math.max(...chapters.map((c) => read.get(c.slug).getTime())));
    }
  }

  let open = allOpen ? published.length : Math.min(UNLOCK_BATCH, published.length);
  let nextUnlockAt = null;
  while (open < published.length) {
    const batch = published.slice(batchStart(open), open);
    if (!batch.every((b) => finishedAt[b.id])) break;
    const at = new Date(Math.max(...batch.map((b) => finishedAt[b.id].getTime())) + UNLOCK_DELAY_MS);
    if (now < at) {
      nextUnlockAt = at;
      break;
    }
    open = Math.min(open + UNLOCK_BATCH, published.length);
  }

  const batch = published.slice(batchStart(open), open);
  return {
    progress,
    openBooks: published.slice(0, open).map((b) => b.id),
    batch: {
      books: batch.map((b) => b.id),
      finished: batch.filter((b) => finishedAt[b.id]).length,
    },
    nextUnlockAt,
    allOpen: open >= published.length,
    maxTracks,
    batchSize: UNLOCK_BATCH,
    delayHours: UNLOCK_DELAY_MS / 3_600_000,
  };
}

/** Record that a chapter was opened (the first time only). */
export async function recordOpened(userId, book, chapter) {
  await AcademyRead.updateOne(
    { user: userId, book: book.id, chapter: chapter.slug },
    { $setOnInsert: { openedAt: new Date(), readAt: null } },
    { upsert: true }
  );
}

/**
 * Mark a chapter finished. Fails with status 409 if the chapter wasn't opened first, or
 * if it's too soon after opening it (the error carries `readyAt`).
 */
export async function recordFinished(userId, book, chapter, { now = new Date() } = {}) {
  const row = await AcademyRead.findOne({ user: userId, book: book.id, chapter: chapter.slug }).lean();
  if (!row) throw Object.assign(new Error("Open the chapter before marking it read"), { status: 409 });
  if (row.readAt) return { readAt: new Date(row.readAt) };
  const readyAt = new Date(new Date(row.openedAt).getTime() + minReadMs(chapter));
  if (now < readyAt) throw Object.assign(new Error("Keep reading: this chapter isn't finished yet"), { status: 409, readyAt });
  await AcademyRead.updateOne({ _id: row._id, readAt: null }, { $set: { readAt: now } });
  return { readAt: now };
}
