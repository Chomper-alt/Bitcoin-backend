// academy/catalog.js
// The Trading Academy library: 10 tracks, 100 planned books.
//
// A book with a `file` is published: its markdown lives in ./books (an optional
// introduction, then one "## " heading per chapter) and its PDF in ./pdfs (built by the
// frontend script scripts/build-academy-pdfs.mjs). A book without a `file` is listed as
// "Coming soon" with no content.
//
// To publish a book: write its markdown file, add `file` to its entry, rebuild the PDFs.
// Members get every published book, including ones published after they paid.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

export const TRACKS = [
  { id: "foundations", title: "Foundations", description: "From what a market is to your first tested trading plan. Start here." },
  { id: "technical-analysis", title: "Technical Analysis in Depth", description: "Every major chart tool, explained thoroughly and in context." },
  { id: "strategies", title: "Strategy Casebook", description: "Complete trading approaches with rules, examples and failure cases." },
  { id: "risk", title: "Risk and Money Management", description: "Sizing, stops, exits and the maths of staying in the game." },
  { id: "psychology", title: "Psychology and Performance", description: "Discipline, biases, routines and measuring your own results." },
  { id: "markets", title: "Markets", description: "How crypto, forex, stocks, commodities and bonds really work." },
  { id: "derivatives", title: "Derivatives", description: "Futures, perpetuals and options, and how to use them safely." },
  { id: "macro", title: "Fundamentals and Macro", description: "The economic forces and data that move every market." },
  { id: "advanced", title: "Advanced and Professional", description: "Testing, statistics, systems and how professionals operate." },
  { id: "practical", title: "Safety and Practical", description: "Protecting your money, accounts and records." },
];

// Track 1 (Foundations) is free for everyone signed in, including PDFs. Free books still open
// five at a time, like every other book (services/academyReading.js).
export const FREE_TRACKS = 1;

const B = (track, id, title, subtitle, level, file) => ({ track, id, title, subtitle, level, file });

export const BOOK_LIST = [
  // 1. Foundations (10)
  B("foundations", "markets", "What Markets Are", "Prices, exchanges and the people behind every trade", "Beginner", "01-markets.md"),
  B("foundations", "how-trades-work", "How a Trade Works", "Orders, long and short, fees, leverage and profit maths", "Beginner", "02-how-trades-work.md"),
  B("foundations", "reading-charts", "Reading Price Charts", "Candlesticks, timeframes and volume", "Beginner", "03-reading-charts.md"),
  B("foundations", "market-structure", "Trends, Ranges and Levels", "Market structure, support and resistance", "Intermediate", "04-market-structure.md"),
  B("foundations", "price-action", "Price Action and Patterns", "Candlestick and chart patterns in context", "Intermediate", "05-price-action.md"),
  B("foundations", "indicators", "Technical Indicators", "Moving averages, RSI, MACD, Bollinger Bands and ATR", "Intermediate", "06-indicators.md"),
  B("foundations", "risk-management", "Risk Management", "Position sizing, stops, risk-reward and survival", "Essential", "07-risk-management.md"),
  B("foundations", "psychology", "Trading Psychology", "Fear, greed, discipline and the trading journal", "Essential", "08-psychology.md"),
  B("foundations", "trading-plan", "Building a Trading Plan", "Rules, testing, review and steady improvement", "Advanced", "09-trading-plan.md"),
  B("foundations", "fundamentals-and-safety", "Fundamentals and Staying Safe", "News, macro, crypto basics and how to spot scams", "Advanced", "10-fundamentals-and-safety.md"),

  // 2. Technical Analysis in Depth (15)
  B("technical-analysis", "candlestick-encyclopedia", "The Candlestick Encyclopedia", "Every important candle and combination, and when it matters", "Intermediate", "11-candlestick-encyclopedia.md"),
  B("technical-analysis", "chart-patterns", "Chart Patterns Field Guide", "Triangles, flags, wedges, heads and shoulders, measured moves", "Intermediate", "12-chart-patterns.md"),
  B("technical-analysis", "support-resistance", "Support and Resistance Mastery", "Drawing, grading and trading the levels that matter", "Intermediate", "13-support-resistance.md"),
  B("technical-analysis", "trendlines-channels", "Trendlines and Channels", "Drawing trends correctly and trading their boundaries", "Intermediate", "14-trendlines-channels.md"),
  B("technical-analysis", "fibonacci", "Fibonacci Retracements and Extensions", "Pullback depth, targets and confluence", "Intermediate", "15-fibonacci.md"),
  B("technical-analysis", "moving-average-systems", "Moving Average Systems", "SMA, EMA, ribbons, crossovers and dynamic levels", "Intermediate", "16-moving-average-systems.md"),
  B("technical-analysis", "momentum-oscillators", "Momentum Oscillators", "RSI, Stochastic and MACD in real depth", "Intermediate", "17-momentum-oscillators.md"),
  B("technical-analysis", "volume-analysis", "Volume Analysis and Volume Profile", "Participation, value areas and high-volume nodes", "Advanced", "18-volume-analysis.md"),
  B("technical-analysis", "volatility", "Volatility and the ATR", "Measuring movement and adapting to it", "Intermediate", "19-volatility.md"),
  B("technical-analysis", "multi-timeframe", "Multi-Timeframe Analysis", "Aligning the big picture with precise entries", "Intermediate", "20-multi-timeframe.md"),
  B("technical-analysis", "liquidity-structure", "Market Structure and Liquidity", "Swing structure, stop clusters and liquidity sweeps", "Advanced", "21-liquidity-structure.md"),
  B("technical-analysis", "divergence", "Divergence Trading", "When momentum disagrees with price", "Intermediate", "22-divergence.md"),
  B("technical-analysis", "elliott-wave", "Elliott Wave Essentials", "Wave counts, rules and practical limits", "Advanced", "23-elliott-wave.md"),
  B("technical-analysis", "ichimoku", "The Ichimoku Cloud", "A complete trend system in one indicator", "Advanced", "24-ichimoku.md"),
  B("technical-analysis", "vwap-pivots", "VWAP, Pivots and Session Levels", "Intraday reference prices professionals watch", "Advanced", "25-vwap-pivots.md"),

  // 3. Strategy Casebook (15)
  B("strategies", "trend-following", "Trend Following", "Riding the big moves with simple, robust rules", "Intermediate", "26-trend-following.md"),
  B("strategies", "pullback-trading", "Pullback Trading", "Entering established trends at better prices", "Intermediate", "27-pullback-trading.md"),
  B("strategies", "breakout-trading", "Breakout Trading", "Catching expansions and avoiding fakeouts", "Intermediate", "28-breakout-trading.md"),
  B("strategies", "range-trading", "Range Trading", "Buying floors and selling ceilings with discipline", "Intermediate", "29-range-trading.md"),
  B("strategies", "mean-reversion", "Mean Reversion", "Trading stretches back toward the average", "Advanced", "30-mean-reversion.md"),
  B("strategies", "scalping", "Scalping", "Very short-term trading, its costs and its demands", "Advanced", "31-scalping.md"),
  B("strategies", "day-trading", "The Day Trading Playbook", "Structuring a trading day from preparation to review", "Intermediate", "32-day-trading.md"),
  B("strategies", "swing-trading", "The Swing Trading Playbook", "Multi-day trades that fit around a job", "Intermediate", "33-swing-trading.md"),
  B("strategies", "position-trading", "Position Trading", "Holding for weeks and months with wide stops", "Intermediate", "34-position-trading.md"),
  B("strategies", "news-trading", "Trading Around the News", "Before, during and after scheduled events", "Advanced", "35-news-trading.md"),
  B("strategies", "gap-trading", "Gap Trading", "Opening gaps in stocks and weekend moves in crypto", "Advanced", "36-gap-trading.md"),
  B("strategies", "momentum-trading", "Momentum Trading", "Joining strength and exiting before it fades", "Intermediate", "37-momentum-trading.md"),
  B("strategies", "counter-trend", "Counter-Trend Trading", "Fading exhaustion, carefully", "Advanced", "38-counter-trend.md"),
  B("strategies", "session-trading", "Session Trading", "Asian, London and New York session behaviour", "Intermediate", "39-session-trading.md"),
  B("strategies", "build-a-strategy", "Building Your Own Strategy", "From idea to tested, written rules", "Advanced", "40-build-a-strategy.md"),

  // 4. Risk and Money Management (8)
  B("risk", "position-sizing", "Position Sizing Methods", "Fixed fractional, volatility-based and more", "Essential", "41-position-sizing.md"),
  B("risk", "stop-loss-techniques", "Stop-Loss Techniques", "Structure, volatility, time and trailing stops", "Essential", "42-stop-loss-techniques.md"),
  B("risk", "exits", "Exits and Trade Management", "Targets, partials, break-even and letting winners run", "Essential", "43-exits.md"),
  B("risk", "drawdowns", "Drawdowns and Recovery", "Surviving bad runs and coming back stronger", "Essential", "44-drawdowns.md"),
  B("risk", "correlation", "Correlation and Portfolio Risk", "When many trades are really one trade", "Advanced", "45-correlation.md"),
  B("risk", "kelly", "Kelly, Fixed Fractional and Optimal Risk", "How much to risk, mathematically and practically", "Advanced", "46-kelly-optimal-risk.md"),
  B("risk", "leverage", "Leverage Without Ruin", "Using margin without letting it use you", "Essential", "47-leverage.md"),
  B("risk", "risk-of-ruin", "The Mathematics of Ruin", "Probability, streaks and why size decides survival", "Advanced", "48-mathematics-of-ruin.md"),

  // 5. Psychology and Performance (8)
  B("psychology", "discipline", "Discipline by Design", "Building rules and habits that hold under pressure", "Essential", "49-discipline-by-design.md"),
  B("psychology", "journal", "The Trading Journal in Depth", "What to record and how to learn from it", "Essential", "50-trading-journal.md"),
  B("psychology", "biases", "Cognitive Biases in Trading", "The mental shortcuts that cost traders money", "Essential", "51-cognitive-biases.md"),
  B("psychology", "losses", "Handling Losses", "Accepting, reviewing and recovering from losing trades", "Essential", "52-handling-losses.md"),
  B("psychology", "routines", "Routines of Consistent Traders", "Preparation, execution and review cycles", "Intermediate", "53-routines.md"),
  B("psychology", "performance-stats", "Measuring Your Performance", "The statistics that show whether you are improving", "Intermediate", "54-measuring-performance.md"),
  B("psychology", "confidence", "Building Real Confidence", "Earning trust in your process with evidence", "Intermediate", "55-building-confidence.md"),
  B("psychology", "trading-business", "Trading as a Business", "Capital, costs, goals and sustainability", "Advanced", "56-trading-business.md"),

  // 6. Markets (16)
  B("markets", "bitcoin", "Bitcoin Explained", "How Bitcoin works and what moves its price", "Beginner", "57-bitcoin-explained.md"),
  B("markets", "ethereum", "Ethereum and Smart Contracts", "The platform, its token and its economics", "Intermediate", "58-ethereum.md"),
  B("markets", "tokenomics", "Altcoins and Tokenomics", "Supply, unlocks, incentives and red flags", "Intermediate", "59-altcoins-tokenomics.md"),
  B("markets", "stablecoins", "Stablecoins", "How they hold their value, and how they fail", "Intermediate", "60-stablecoins.md"),
  B("markets", "on-chain", "On-Chain Analysis", "Reading blockchain data for market insight", "Advanced", "61-on-chain-analysis.md"),
  B("markets", "defi", "DeFi Fundamentals", "Exchanges, lending and yields without intermediaries", "Advanced", "62-defi-fundamentals.md"),
  B("markets", "forex-fundamentals", "Forex Fundamentals", "How currency markets work", "Beginner", "63-forex-fundamentals.md"),
  B("markets", "currency-pairs", "Currency Pairs and Sessions", "Majors, crosses, pips and the trading day", "Intermediate", "64-currency-pairs-sessions.md"),
  B("markets", "central-banks-fx", "Central Banks and Currencies", "Rates, policy and exchange-rate moves", "Intermediate", "65-central-banks-currencies.md"),
  B("markets", "stocks", "How Stocks Work", "Shares, exchanges, dividends and valuation basics", "Beginner", "66-how-stocks-work.md"),
  B("markets", "earnings", "Earnings and Company Results", "Reading reports and trading the reaction", "Intermediate", "67-earnings-company-results.md"),
  B("markets", "indices", "Indices and Sectors", "Market-wide moves and sector rotation", "Intermediate", "68-indices-sectors.md"),
  B("markets", "gold", "Gold and Precious Metals", "Safe havens, real rates and the dollar", "Intermediate", "69-gold-precious-metals.md"),
  B("markets", "energy", "Oil and Energy Markets", "Supply, demand, inventories and geopolitics", "Intermediate", "70-oil-energy-markets.md"),
  B("markets", "bonds", "Bonds and Interest Rates", "Yields, curves and why they move everything", "Intermediate", "71-bonds-interest-rates.md"),
  B("markets", "comparing-markets", "Choosing Your Market", "Matching a market to your schedule and style", "Beginner", "72-choosing-your-market.md"),

  // 7. Derivatives (8)
  B("derivatives", "futures", "Futures Basics", "Contracts, expiry, margin and settlement", "Intermediate", "73-futures-basics.md"),
  B("derivatives", "perpetuals", "Perpetual Swaps and Funding", "The most traded crypto derivative, explained", "Intermediate", "74-perpetual-swaps-funding.md"),
  B("derivatives", "options-basics", "Options Basics", "Calls, puts, premiums and payoffs", "Intermediate", "75-options-basics.md"),
  B("derivatives", "options-greeks", "The Options Greeks", "Delta, gamma, theta, vega and what they mean for you", "Advanced", "76-options-greeks.md"),
  B("derivatives", "options-strategies", "Options Strategies", "Spreads, covered calls and protective positions", "Advanced", "77-options-strategies.md"),
  B("derivatives", "hedging", "Hedging", "Reducing risk on positions you already hold", "Advanced", "78-hedging.md"),
  B("derivatives", "margin-liquidation", "Margin and Liquidation", "How leveraged accounts are closed, and how to avoid it", "Essential", "79-margin-liquidation.md"),
  B("derivatives", "spreads-basis", "Spreads and Basis Trading", "Trading the gap between related prices", "Advanced", "80-spreads-basis-trading.md"),

  // 8. Fundamentals and Macro (8)
  B("macro", "economic-indicators", "Economic Indicators", "GDP, employment, PMIs and what markets watch", "Intermediate", "81-economic-indicators.md"),
  B("macro", "monetary-policy", "Central Banks and Monetary Policy", "How rate decisions ripple through markets", "Intermediate", "82-monetary-policy.md"),
  B("macro", "inflation", "Inflation", "Measuring it, causes and its effect on assets", "Intermediate", "83-inflation.md"),
  B("macro", "economic-calendar", "Using the Economic Calendar", "Planning trades around scheduled data", "Beginner", "84-economic-calendar.md"),
  B("macro", "intermarket", "Intermarket Analysis", "How stocks, bonds, dollar and commodities interact", "Advanced", "85-intermarket-analysis.md"),
  B("macro", "sentiment", "Sentiment Analysis", "Positioning, surveys and crowd extremes", "Intermediate", "86-sentiment-analysis.md"),
  B("macro", "business-cycles", "Business Cycles", "Expansion, slowdown, recession and recovery", "Intermediate", "87-business-cycles.md"),
  B("macro", "geopolitics", "Geopolitics and Markets", "Elections, conflict and policy shocks", "Intermediate", "88-geopolitics-markets.md"),

  // 9. Advanced and Professional (8)
  B("advanced", "backtesting", "Backtesting Properly", "Avoiding the traps that make bad strategies look good", "Advanced", "89-backtesting-properly.md"),
  B("advanced", "statistics", "Statistics for Traders", "Distributions, samples and significance in plain language", "Advanced", "90-statistics-for-traders.md"),
  B("advanced", "algorithmic-trading", "Algorithmic Trading Concepts", "From rules to code, and what automation changes", "Advanced", "91-algorithmic-trading.md"),
  B("advanced", "system-design", "Designing a Trading System", "Combining entries, exits, sizing and filters", "Advanced", "92-designing-trading-system.md"),
  B("advanced", "order-flow", "Order Flow and Market Microstructure", "The order book, tape and how prices really form", "Advanced", "93-order-flow-microstructure.md"),
  B("advanced", "quant-basics", "Quantitative Trading Basics", "Data, factors and systematic thinking", "Advanced", "94-quantitative-trading-basics.md"),
  B("advanced", "execution", "Execution and Slippage", "Getting good fills and measuring trading costs", "Advanced", "95-execution-slippage.md"),
  B("advanced", "careers", "Professional Trading Careers", "How the industry works and the paths into it", "Intermediate", "96-professional-trading-careers.md"),

  // 10. Safety and Practical (4)
  B("practical", "scams", "Trading Scams in Depth", "How fraud works and how to protect yourself and others", "Essential", "97-trading-scams-in-depth.md"),
  B("practical", "security", "Exchange and Wallet Security", "Keeping accounts and coins safe", "Essential", "98-exchange-wallet-security.md"),
  B("practical", "records-tax", "Records and Tax Basics", "Keeping the records your tax return will need", "Essential", "99-records-tax-basics.md"),
  B("practical", "choosing-a-broker", "Choosing a Broker or Exchange", "Regulation, costs, safety and red flags", "Essential", "100-choosing-broker-exchange.md"),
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

export const pdfFileName = (book) => `metatraderx-academy-book-${String(book.number).padStart(3, "0")}-${book.id}.pdf`;
export const pdfPath = (book) => join(here, "pdfs", pdfFileName(book));

// Parsed once at start-up.
export const BOOKS = BOOK_LIST.map((meta, i) => {
  const book = {
    id: meta.id,
    number: i + 1,
    track: meta.track,
    title: meta.title,
    subtitle: meta.subtitle,
    level: meta.level,
    free: TRACKS.findIndex((t) => t.id === meta.track) < FREE_TRACKS,
    published: Boolean(meta.file),
    intro: "",
    chapters: [],
    minutes: 0,
    words: 0,
    hasPdf: false,
  };
  if (meta.file) {
    const source = readFileSync(join(here, "books", meta.file), "utf8");
    Object.assign(book, parseBook(source));
    book.minutes = book.chapters.reduce((sum, c) => sum + c.minutes, 0);
    book.words = wordCount(source);
    book.hasPdf = existsSync(pdfPath(book));
  }
  return book;
});

export const getBook = (id) => BOOKS.find((b) => b.id === id);
export const isFreeBook = (book) => Boolean(book?.free);

// What anyone signed in may see: tracks, titles, chapter lists and reading times, but no chapter text.
export const catalogSummary = () => ({
  tracks: TRACKS,
  books: BOOKS.map(({ chapters, ...book }) => ({
    ...book,
    chapters: chapters.map(({ body, ...c }) => c),
  })),
});
