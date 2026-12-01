// routes/academyRoutes.js
// Trading Academy: catalogue, protected chapters and PDFs, Bitcoin invoices and access.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { catalogSummary, getBook, pdfFileName, pdfPath } from "../academy/catalog.js";
import { ACADEMY_PLANS, ACADEMY_TERMS, FREE_PREVIEW, academySettings } from "../config/academyConfig.js";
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

const router = express.Router();
router.use(protect);

const send = (res, err) => res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
const isPreview = (book, chapter) => book.id === FREE_PREVIEW.bookId && chapter.index === FREE_PREVIEW.chapterIndex;

// ---------- Library ----------
router.get("/catalog", async (req, res) => {
  const access = await getAccess(req.user._id);
  res.json({ books: catalogSummary(), access, freePreview: FREE_PREVIEW });
});

router.get("/books/:bookId/chapters/:slug", async (req, res) => {
  const book = getBook(req.params.bookId);
  const chapter = book?.chapters.find((c) => c.slug === req.params.slug);
  if (!chapter) return res.status(404).json({ message: "Chapter not found" });
  if (!isPreview(book, chapter)) {
    const access = await getAccess(req.user._id);
    if (!access.active) return res.status(402).json({ message: "This chapter needs an Academy plan", locked: true });
  }
  res.json({ bookId: book.id, index: chapter.index, slug: chapter.slug, title: chapter.title, minutes: chapter.minutes, body: chapter.body });
});

router.get("/books/:bookId/pdf", async (req, res) => {
  const book = getBook(req.params.bookId);
  if (!book?.hasPdf) return res.status(404).json({ message: "PDF not found" });
  const access = await getAccess(req.user._id);
  if (!access.active) return res.status(402).json({ message: "PDF downloads need an Academy plan", locked: true });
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
