// routes/academyRoutes.js
// Trading Academy: catalogue, protected chapters, free-book PDFs, reading progress,
// Bitcoin invoices and access.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { catalogSummary, getBook, isFreeBook, pdfFileName, pdfPath } from "../academy/catalog.js";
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
import { readingState, recordFinished, recordOpened } from "../services/academyReading.js";

const router = express.Router();
router.use(protect);

const send = (res, err) => res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });

// ---------- Library ----------
// Paid books are read on the site only: PDFs are offered for the free books alone, and
// paid books open five at a time as the member finishes the ones before them.
const isAdmin = (user) => user?.role === "admin";

router.get("/catalog", async (req, res) => {
  const [access, reading] = await Promise.all([
    getAccess(req.user._id),
    readingState(req.user._id, { allOpen: isAdmin(req.user) }),
  ]);
  const summary = catalogSummary();
  res.json({
    ...summary,
    books: summary.books.map((b) => ({ ...b, hasPdf: b.hasPdf && b.free })),
    access,
    reading,
  });
});

// Finds the chapter and checks the member may read it. Returns null after sending an error.
async function readableChapter(req, res) {
  const book = getBook(req.params.bookId);
  const chapter = book?.chapters.find((c) => c.slug === req.params.slug);
  if (!chapter) {
    res.status(404).json({ message: "Chapter not found" });
    return null;
  }
  if (isFreeBook(book)) return { book, chapter, free: true };

  const access = await getAccess(req.user._id);
  if (!access.active) {
    res.status(402).json({ message: "This chapter needs an Academy plan", locked: true });
    return null;
  }
  const reading = await readingState(req.user._id, { allOpen: isAdmin(req.user) });
  if (!reading.openBooks.includes(book.id)) {
    res.status(423).json({
      message: "This book opens after you finish the books before it",
      locked: true,
      reason: "sequence",
      nextUnlockAt: reading.nextUnlockAt,
    });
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
    res.json({ reading: await readingState(req.user._id, { allOpen: isAdmin(req.user) }) });
  } catch (err) {
    if (err.status === 409) return res.status(409).json({ message: err.message, readyAt: err.readyAt || null });
    send(res, err);
  }
});

router.get("/books/:bookId/pdf", async (req, res) => {
  const book = getBook(req.params.bookId);
  if (!book?.hasPdf) return res.status(404).json({ message: "PDF not found" });
  if (!isFreeBook(book)) return res.status(403).json({ message: "Member books are read online only" });
  res.download(pdfPath(book), pdfFileName(book));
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
  res.json({
    available: canCheckout(req.user, settings),
    testMode: settings.enabled && settings.testMode,
    chain: settings.enabled ? settings.chain : null,
    btcUsd,
    plans: Object.values(ACADEMY_PLANS).map((p) => ({
      ...p,
      approxBtc: btcUsd ? ((p.priceUsd / btcUsd) * settings.testAmountScale).toFixed(8) : null,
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
