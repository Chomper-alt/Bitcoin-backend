// academy/catalog.js
// The Trading Academy library. Books are markdown files in ./books: an optional
// introduction, then one "## " heading per chapter. PDFs are built into ./pdfs by
// the frontend script scripts/build-academy-pdfs.mjs.
//
// To add a book: add its markdown file and an entry to BOOK_LIST, then rebuild the PDFs.
// Paying students get every book here, including ones added later.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

export const BOOK_LIST = [
  { id: "markets", file: "01-markets.md", title: "What Markets Are", subtitle: "Prices, exchanges and the people behind every trade", level: "Beginner" },
  { id: "how-trades-work", file: "02-how-trades-work.md", title: "How a Trade Works", subtitle: "Orders, long and short, fees, leverage and profit maths", level: "Beginner" },
  { id: "reading-charts", file: "03-reading-charts.md", title: "Reading Price Charts", subtitle: "Candlesticks, timeframes and volume", level: "Beginner" },
  { id: "market-structure", file: "04-market-structure.md", title: "Trends, Ranges and Levels", subtitle: "Market structure, support and resistance", level: "Intermediate" },
  { id: "price-action", file: "05-price-action.md", title: "Price Action and Patterns", subtitle: "Candlestick and chart patterns in context", level: "Intermediate" },
  { id: "indicators", file: "06-indicators.md", title: "Technical Indicators", subtitle: "Moving averages, RSI, MACD, Bollinger Bands and ATR", level: "Intermediate" },
  { id: "risk-management", file: "07-risk-management.md", title: "Risk Management", subtitle: "Position sizing, stops, risk-reward and survival", level: "Essential" },
  { id: "psychology", file: "08-psychology.md", title: "Trading Psychology", subtitle: "Fear, greed, discipline and the trading journal", level: "Essential" },
  { id: "trading-plan", file: "09-trading-plan.md", title: "Building a Trading Plan", subtitle: "Rules, testing, review and steady improvement", level: "Advanced" },
  { id: "fundamentals-and-safety", file: "10-fundamentals-and-safety.md", title: "Fundamentals and Staying Safe", subtitle: "News, macro, crypto basics and how to spot scams", level: "Advanced" },
];

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/^chapter\s+\d+[:.]?\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const wordCount = (text) => (text.match(/\b[\w'’-]+\b/g) || []).length;

const parseBook = (source) => {
  const text = source.replace(/\r\n/g, "\n").replace(/^#\s+.*\n/, "");
  const parts = text.split(/^##\s+/m);
  const intro = parts.shift().trim();
  const chapters = parts.map((part, index) => {
    const newline = part.indexOf("\n");
    const title = part.slice(0, newline).trim();
    const body = part.slice(newline + 1).trim();
    return { index, title, slug: slugify(title) || `chapter-${index + 1}`, body, minutes: Math.max(1, Math.round(wordCount(body) / 220)) };
  });
  return { intro, chapters };
};

export const pdfFileName = (book) => `metatraderx-academy-book-${String(book.number).padStart(2, "0")}-${book.id}.pdf`;
export const pdfPath = (book) => join(here, "pdfs", pdfFileName(book));

// Parsed once at start-up.
export const BOOKS = BOOK_LIST.map((meta, i) => {
  const { intro, chapters } = parseBook(readFileSync(join(here, "books", meta.file), "utf8"));
  const book = { id: meta.id, number: i + 1, title: meta.title, subtitle: meta.subtitle, level: meta.level, intro, chapters };
  book.minutes = chapters.reduce((sum, c) => sum + c.minutes, 0);
  book.hasPdf = existsSync(pdfPath(book));
  return book;
});

export const getBook = (id) => BOOKS.find((b) => b.id === id);

// What anyone signed in may see: titles, chapter lists and reading times, but no chapter text.
export const catalogSummary = () =>
  BOOKS.map(({ chapters, ...book }) => ({
    ...book,
    chapters: chapters.map(({ body, ...c }) => c),
  }));
