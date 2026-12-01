# Reading Price Charts

A chart is a picture of every agreement between buyers and sellers over time. Once you can read it, you can see who has been in control, how strongly, and where the market has hesitated before. This book teaches the language of charts: the different chart types, how a candlestick records a battle between buyers and sellers, how timeframes nest inside each other, what volume tells you, and how to read a chart as a story rather than a random squiggle.

## Why Charts Matter

You could trade by reading news and company reports alone, and many investors do. But every piece of news, every opinion and every large order eventually shows up in one place: the price. A chart is a record of how the crowd actually behaved, not how they said they would.

### What a chart can tell you

- **Direction:** is price generally rising, falling or moving sideways?
- **Strength:** are moves fast and decisive, or slow and hesitant?
- **Memory:** where has price turned before? Those levels often matter again.
- **Volatility:** how far does price usually move in a given time?
- **Participation:** is a move happening on heavy trading or very little?

### What a chart cannot tell you

A chart can't tell you the future. It shows what *has* happened and lets you judge what is *more likely* to happen next. Two skilled traders can look at the same chart and reach different conclusions. That's normal. The goal is not certainty but a reasonable, testable view with a clear point at which you would admit you're wrong.

### Technical and fundamental analysis

- **Technical analysis** studies price and volume on charts to find patterns and probabilities.
- **Fundamental analysis** studies the underlying value: earnings, economic data, adoption and so on.

Most short-term traders lean on technical analysis because it gives precise levels for entries and stops. Fundamentals explain *why* big moves happen and help you avoid trading into major events. Book 10 introduces fundamentals; Books 3 to 6 focus on charts.

> **Key idea:** Price is the final judge. You can be right about the news and still lose if the market reacts differently than you expected. Charts show you the reaction.

## Line, Bar and Candlestick Charts

There are three common ways to draw the same price data.

### Line charts

A line chart connects the **closing price** of each period. It is clean and easy to read, which makes it good for seeing the big picture, but it hides what happened *during* each period.

### Bar charts (OHLC)

A bar chart shows four prices for each period:

- **Open:** a small tick on the left.
- **High:** the top of the bar.
- **Low:** the bottom of the bar.
- **Close:** a small tick on the right.

These four numbers are known as **OHLC**. Bar charts contain all the information of candlesticks but are harder to read at a glance.

### Candlestick charts

Candlesticks show the same OHLC data in a way that makes the battle between buyers and sellers easy to see. They were developed in Japan centuries ago for trading rice and are now the standard on almost every trading platform, including this one.

| Chart type | Shows | Best for |
|---|---|---|
| Line | Closes only | Big-picture trend, very clean view |
| Bar (OHLC) | Open, high, low, close | Detailed analysis, traditional style |
| Candlestick | Open, high, low, close, coloured | Seeing buying and selling pressure at a glance |

### Which should you use?

Use candlesticks for trading, because they show the most information most clearly. It is still worth switching to a line chart now and then. Removing the detail often makes the overall trend and major turning points easier to see.

> **Practice:** On the demo chart, look at the 1H timeframe and try to describe the overall direction of the last few days in one sentence. Then imagine only the closing prices joined by a line. Does the big picture become clearer?

## Anatomy of a Candlestick

Each candlestick summarises everything that happened during one period, for example one minute, one hour or one day.

### The parts of a candle

- **Body:** the thick part, drawn between the open and the close.
- **Upper wick (shadow):** the thin line above the body, reaching up to the high.
- **Lower wick (shadow):** the thin line below the body, reaching down to the low.
- **Colour:** on this platform, **green** means the close was *higher* than the open (buyers won the period) and **red** means the close was *lower* than the open (sellers won).

> **Example:** A one-hour green candle with open 60,000, high 60,400, low 59,850 and close 60,300. During that hour price dipped to 59,850, rallied as high as 60,400, and finished at 60,300, 300 above where it started. Buyers were in control, though sellers pushed it back slightly from the high.

### What the shape tells you

Learn to "read" a candle as a short story.

| Candle shape | What it suggests |
|---|---|
| Long green body, small wicks | Buyers in firm control from open to close |
| Long red body, small wicks | Sellers in firm control from open to close |
| Small body, long upper wick | Buyers pushed up but sellers rejected the high |
| Small body, long lower wick | Sellers pushed down but buyers rejected the low |
| Tiny body, wicks both sides | Indecision; neither side won |
| Gap between candles | Price jumped with little trading in between (rare in crypto) |

### Wicks are rejections

A long wick shows that price *went* somewhere but *couldn't stay* there. A long lower wick means sellers drove price down but buyers stepped in strongly and pushed it back up. Where several candles show long wicks at the same price, that price is being defended. You'll use this idea constantly when you study support and resistance in Book 4.

### The close matters most

Of the four prices, many traders give the most weight to the **close**, because it shows where buyers and sellers finally agreed by the end of the period. A candle that spikes above an important level but closes back below it tells a very different story from one that closes firmly above it.

### Context beats any single candle

A single candle means little on its own. A long green candle after a long decline might signal a turn; the same candle after a long rise might be the last burst before exhaustion. Always read candles together with what came before them and where they formed. Book 5 covers candlestick patterns in detail.

> **Practice:** Pick ten consecutive candles on the demo chart. For each one, write a short sentence: who won the period, and was there a rejection? Then read your ten sentences back. You've just described a piece of market history.

## Timeframes and How They Fit Together

The same market looks completely different depending on the timeframe you choose. Understanding how timeframes relate is one of the most valuable chart skills you can learn.

### What a timeframe is

The **timeframe** is how much time each candle represents. On the demo chart you can switch between 1m, 5m, 15m and 1H.

- On a **1m** chart, each candle is one minute.
- On a **1H** chart, each candle is one hour, so it contains all sixty 1-minute candles of that hour.

A single 1H candle with a long lower wick might, on the 1m chart, be a sharp fall followed by a steady 45-minute recovery. The data is identical; only the level of detail changes.

### Higher timeframes carry more weight

Moves and levels on higher timeframes (4H, daily, weekly) involve more traders and more money, so they tend to be more reliable. Lower timeframes (1m, 5m) contain more noise: random movement that looks meaningful but isn't.

| Timeframe | Noise | Signals | Good for |
|---|---|---|---|
| 1m – 5m | Very high | Many, often false | Precise entries, scalping |
| 15m – 1H | Medium | Moderate | Day trading, timing swings |
| 4H – Daily | Low | Fewer, more reliable | Trend direction, swing trading |
| Weekly | Very low | Rare | Big-picture context |

### Top-down analysis

Professional traders usually look at more than one timeframe, starting high and working down:

1. **Higher timeframe** (e.g. 4H or daily): what is the main trend? Where are the big levels?
2. **Trading timeframe** (e.g. 1H): where is a sensible trade setting up in line with that trend?
3. **Entry timeframe** (e.g. 5m or 15m): exactly where to enter and place the stop.

> **Key idea:** The higher timeframe tells you *which direction* to look for trades; the lower timeframe tells you *when* to take them. Trading against the higher-timeframe trend is like swimming against a current: possible, but tiring and risky.

### Matching timeframe to trade duration

Your chart should suit how long you plan to hold. If you are taking a 5-minute trade, a daily chart is too slow to time it and a 1-minute chart is useful for the entry. If you plan to hold for days, a 1-minute chart is mostly distraction.

> **Practice:** On the demo chart, note the general direction on 1H. Switch to 15m and find where the last pullback against that direction ended. Then switch to 1m and look at what price did right at that turning point. Practise moving between timeframes until it feels natural.

## Volume: The Fuel Behind Moves

Price tells you *where* the market went. Volume tells you *how much conviction* was behind it.

### What volume is

**Volume** is the amount of an asset traded during a period. On the demo chart it is shown as bars at the bottom, coloured to match their candles. A tall volume bar means a lot of trading happened during that candle.

### Why volume matters

Every trade has a buyer and a seller, so volume doesn't tell you who "won". What it tells you is how many people took part, and therefore how significant a move was.

- A breakout through an important level on **high volume** suggests many participants agree with it; it is more likely to continue.
- The same breakout on **low volume** suggests little interest; it is more likely to fail and reverse.
- A long trend whose moves happen on **shrinking volume** may be running out of fuel.
- A sudden **volume spike** after a long move often marks exhaustion: the last buyers (or sellers) rushing in at once.

### Reading price and volume together

| Price | Volume | Interpretation |
|---|---|---|
| Rising | Rising | Healthy uptrend, strong participation |
| Rising | Falling | Uptrend losing conviction; be cautious |
| Falling | Rising | Strong selling pressure |
| Falling | Falling | Selling drying up; decline may slow |
| Sideways | Very low | Market waiting; a larger move may follow |
| Big candle | Spike | Important event; watch what happens next |

### Volume in crypto: a caution

Crypto trades on many exchanges, and each exchange shows only its own volume. Some smaller exchanges have historically reported inflated volume. Treat volume as a *relative* guide (is it higher or lower than usual on this chart?) rather than an exact count.

> **Practice:** Find the three tallest volume bars on the demo chart's 15m view. For each, note what price did in the same candle and in the next five candles. Did big volume mark the start of a move, the end of one, or neither?

## Reading the Story of a Chart

Now let's combine everything into a method. Reading a chart well is like reading a short story: who was in control, when did that change, and what is happening now?

### A five-step routine

Use this routine every time you open a chart, before you think about trading.

1. **Zoom out.** On a higher timeframe, is the market rising, falling or moving sideways?
2. **Mark the obvious turning points.** Where did price clearly reverse? Note the highs and lows.
3. **Look at the most recent move.** Is it strong (large candles, high volume) or weak (small candles, overlapping, low volume)?
4. **Look at the right edge.** What are the last few candles saying? Rejection wicks? Indecision? Strong closes?
5. **Summarise in one sentence.** For example: "Uptrend on 1H, currently pulling back on weak volume towards a level that held twice before."

### An example narrative

> **Example:** On the 1H chart, BTC rose steadily for two days, making higher highs. Yesterday it reached 61,200 on a big volume spike, printed a candle with a long upper wick, and then fell back. Over the last eight hours it drifted down on small candles and shrinking volume to 60,300, where it also turned higher three days ago. The latest candle has a long lower wick. **Story:** the trend is up, the pullback looks tired, and buyers may be defending 60,300. **Not yet a trade**, but a situation to watch closely.

Notice that the narrative contains no prediction like "it will go to 63,000". It describes what has happened and what to watch for. That's how professionals think.

### Common mistakes when reading charts

- **Staring at one timeframe.** Always check the bigger picture.
- **Seeing what you want to see.** If you already hold a long position, every chart looks bullish. Read charts *before* you trade, not to justify a trade.
- **Over-reading tiny details.** A single 1-minute candle is noise.
- **Ignoring volume.** A dramatic move on no volume deserves suspicion.
- **Forgetting that the right edge is unfinished.** The last candle is still forming and can change completely before it closes.

> **Key idea:** Describe first, predict later. If you can't describe the chart in one clear sentence, it is not the time to trade it.

> **Practice:** Do the five-step routine on BTC/USDT and ETH/USDT on the demo chart and write a one-sentence story for each. Come back an hour later and compare what happened with what your story suggested.

## Chart Setup and Good Habits

A clean, consistent chart makes good decisions easier. A cluttered one makes them harder.

### Keep it simple

Beginners often cover their charts with every indicator they can find. The result is conflicting signals and confusion. Start with:

- Candlesticks.
- Volume.
- At most one or two indicators (you'll learn them in Book 6).
- A few horizontal lines for important levels (Book 4).

You can always add more later if a specific tool genuinely improves your decisions.

### Linear and logarithmic scales

Most charts use a **linear** price scale, where each step up is the same number of dollars. Over long periods, a **logarithmic** scale is often more useful, because each step represents the same *percentage* change. A move from 10,000 to 20,000 (+100%) and from 30,000 to 60,000 (+100%) look the same size on a log chart. For short-term trading, linear is fine.

### Use the chart tools on this platform

The demo chart lets you:

- Switch timeframes (1m, 5m, 15m, 1H).
- Turn the EMA 9, RSI and volume on and off.
- Scroll back through history and zoom in or out.
- Hover with the crosshair to read exact prices and times.
- See markers where your demo trades opened.

Spend time simply exploring the chart before trading on it. Comfort with your tools reduces mistakes under pressure.

### Habits that help

- **Look at charts at the same times each day.** It builds a feel for how the market normally behaves.
- **Screenshot interesting setups,** win or lose, and write what you noticed. These become your personal pattern library.
- **Review old charts.** Scroll back and practise the five-step routine on history, then scroll forward to see what happened. This is free, fast practice.
- **Don't trade the first time you see a setup.** Watch it develop, and trade it the next time with a plan.

### Key words from this book

| Term | Meaning |
|---|---|
| OHLC | Open, high, low and close of a period |
| Candlestick | A bar showing OHLC, coloured by direction |
| Body / wick | The open-to-close range / the high and low extremes |
| Rejection | A long wick showing price was pushed away from a level |
| Timeframe | The period each candle represents |
| Top-down analysis | Reading from higher to lower timeframes |
| Noise | Random movement with no lasting meaning |
| Volume | How much was traded in a period |

> **Practice:** Scroll back on the demo chart to any point at least a day ago, and hide the candles to the right with your hand or a piece of paper. Write a one-sentence story, then reveal the next twenty candles. Repeat ten times. This "replay" exercise is one of the fastest ways to train your eye.
