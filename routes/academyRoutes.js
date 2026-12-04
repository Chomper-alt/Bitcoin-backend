// routes/academyRoutes.js
// Trading Academy: catalogue, protected chapters, free-book PDFs, reading progress,
// Bitcoin invoices and access.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { FREE_TRACKS, catalogSummary, getBook, isFreeBook, pdfFileName, pdfPath } from "../academy/catalog.js";
import { ACADEMY_PLANS, ACADEMY_TERMS, academySettings } from "../config/academyConfig.js";
import {
  canCheckout,
  checkOwnInvoice,
  createInvoice,
  currentInvoice,
  getAccess,
  receipts,
  walletCheck,
} from "../services/academyPayments.js";
import { getLivePrice } from "../utils/marketPrice.js";
import { referralDiscount, withDiscount } from "../services/referrals.js";
import { inPlanTracks, readingState, recordFinished, recordOpened } from "../services/academyReading.js";
import { stampedPdf } from "../utils/pdfStamp.js";

const router = express.Router();
router.use(protect);

const send = (res, err) => res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });

// ---------- Library ----------
// Member books open five at a time as the member finishes the ones before them, within the
// tracks their plan covers. They're read on the site; the 1-year and 5-year plans can also
// download PDFs of unlocked books, marked with the member's account ID.
const isAdmin = (user) => user?.role === "admin";

// The reading state for this member: the plan's tracks are in the sequence, or the free
// track (Track 1) without a plan. Free books open five at a time too.
const memberReading = (req, access) =>
  readingState(req.user._id, { allOpen: isAdmin(req.user), maxTracks: access.active ? access.tracks : FREE_TRACKS });

// A free book: no plan needed, but it must be open in the member's reading sequence.
async function freeBookBlock(req, book) {
  const reading = await memberReading(req, await getAccess(req.user._id));
  if (reading.openBooks.includes(book.id)) return null;
  return { status: 423, body: { message: "This book opens after you finish the books before it", locked: true, reason: "sequence", nextUnlockAt: reading.nextUnlockAt } };
}

router.get("/catalog", async (req, res) => {
  const access = await getAccess(req.user._id);
  const reading = await memberReading(req, access);
  res.json({ ...catalogSummary(), access, reading });
});

// Can this member read (and, with the right plan, download) this member book?
// Returns null if so, or the error to send.
async function memberBookBlock(req, book) {
  const access = await getAccess(req.user._id);
  if (!access.active) return { status: 402, body: { message: "This book needs an Academy plan", locked: true, reason: "plan" } };
  if (!inPlanTracks(book, access.tracks)) {
    return {
      status: 403,
      body: { message: `Your plan covers Tracks 1–${access.tracks}`, locked: true, reason: "track", tracks: access.tracks },
    };
  }
  const reading = await memberReading(req, access);
  if (!reading.openBooks.includes(book.id)) {
    return {
      status: 423,
      body: { message: "This book opens after you finish the books before it", locked: true, reason: "sequence", nextUnlockAt: reading.nextUnlockAt },
    };
  }
  return { access };
}

// Finds the chapter and checks the member may read it. Returns null after sending an error.
async function readableChapter(req, res) {
  const book = getBook(req.params.bookId);
  const chapter = book?.chapters.find((c) => c.slug === req.params.slug);
  if (!chapter) {
    res.status(404).json({ message: "Chapter not found" });
    return null;
  }
  if (isFreeBook(book)) {
    const blocked = await freeBookBlock(req, book);
    if (blocked) {
      res.status(blocked.status).json(blocked.body);
      return null;
    }
    return { book, chapter, free: true };
  }
  const check = await memberBookBlock(req, book);
  if (check.status) {
    res.status(check.status).json(check.body);
    return null;
  }
  return { book, chapter, free: false };
}

router.get("/books/:bookId/chapters/:slug", async (req, res) => {
  const found = await readableChapter(req, res);
  if (!found) return;
  const { book, chapter, free } = found;
  await recordOpened(req.user._id, book, chapter);
  res.json({
    bookId: book.id,
    index: chapter.index,
    slug: chapter.slug,
    title: chapter.title,
    minutes: chapter.minutes,
    body: chapter.body,
    // Paid chapters are stamped with the reader's account ID.
    stamp: free ? null : { memberId: String(req.user._id) },
  });
});

router.post("/books/:bookId/chapters/:slug/read", async (req, res) => {
  const found = await readableChapter(req, res);
  if (!found) return;
  try {
    await recordFinished(req.user._id, found.book, found.chapter);
    res.json({ reading: await memberReading(req, await getAccess(req.user._id)) });
  } catch (err) {
    if (err.status === 409) return res.status(409).json({ message: err.message, readyAt: err.readyAt || null });
    send(res, err);
  }
});

router.get("/books/:bookId/pdf", async (req, res) => {
  const book = getBook(req.params.bookId);
  if (!book?.hasPdf) return res.status(404).json({ message: "PDF not found" });
  if (isFreeBook(book)) {
    const blocked = await freeBookBlock(req, book);
    if (blocked) return res.status(blocked.status).json(blocked.body);
    return res.download(pdfPath(book), pdfFileName(book));
  }

  const check = await memberBookBlock(req, book);
  if (check.status) return res.status(check.status).json(check.body);
  if (check.access.pdf === "none") {
    return res.status(403).json({ message: "PDF downloads come with the 1-year and 5-year plans", reason: "pdf-plan" });
  }
  try {
    const bytes = await stampedPdf(pdfPath(book), {
      memberId: String(req.user._id),
      style: check.access.pdf,
      title: `Book ${book.number}: ${book.title}`,
    });
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${pdfFileName(book)}"`,
      "Cache-Control": "private, no-store",
    });
    res.send(Buffer.from(bytes));
  } catch (err) {
    console.error("PDF stamp failed:", err.message);
    res.status(500).json({ message: "The PDF couldn't be prepared. Please try again." });
  }
});

// ---------- Plans and payment ----------
router.get("/plans", async (req, res) => {
  const settings = academySettings();
  let btcUsd = null;
  try {
    btcUsd = (await getLivePrice("BTCUSDT")).price;
  } catch {
    /* plans still show in USD */
  }
  const discount = await referralDiscount(req.user);
  res.json({
    available: canCheckout(req.user, settings),
    testMode: settings.enabled && settings.testMode,
    chain: settings.enabled ? settings.chain : null,
    btcUsd,
    referralDiscount: discount.pct,
    plans: withDiscount(Object.values(ACADEMY_PLANS), discount.pct).map((p) => ({
      ...p,
      approxBtc: btcUsd ? ((p.finalUsd / btcUsd) * settings.testAmountScale).toFixed(8) : null,
    })),
    terms: ACADEMY_TERMS,
    confirmations: settings.confirmations,
    access: await getAccess(req.user._id),
  });
});

router.post("/invoices", async (req, res) => {
  try {
    res.json(await createInvoice(req.user, req.body?.plan, { acceptTerms: req.body?.acceptTerms === true }));
  } catch (err) {
    send(res, err);
  }
});

router.get("/invoices/current", async (req, res) => {
  res.json({ invoice: await currentInvoice(req.user._id), access: await getAccess(req.user._id) });
});

router.post("/invoices/:id/check", async (req, res) => {
  try {
    const invoice = await checkOwnInvoice(req.user._id, req.params.id);
    res.json({ invoice, access: await getAccess(req.user._id) });
  } catch (err) {
    send(res, err);
  }
});

router.get("/receipts", async (req, res) => {
  res.json({ receipts: await receipts(req.user._id) });
});

// ---------- Admin: read-only wallet check ----------
router.get("/admin/wallet-check", adminOnly, (req, res) => {
  res.json(walletCheck());
});

export default router;
