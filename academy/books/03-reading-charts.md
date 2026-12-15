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

> **Practice:** On the practice chart, look at the 1H timeframe and try to describe the overall direction of the last few days in one sentence. Then imagine only the closing prices joined by a line. Does the big picture become clearer?

## Other Chart Types: Heikin-Ashi, Renko and More

Candlesticks are the standard, and they're what the rest of this Academy uses. But you'll meet other chart types on trading platforms and in other traders' screenshots. Each one shows the market differently, and each hides something. Knowing what they do keeps you from being misled.

### Heikin-Ashi

Heikin-Ashi ("average bar" in Japanese) candles look like ordinary candlesticks, but they're calculated from averages:

- **Close:** the average of the period's open, high, low and close.
- **Open:** the midpoint of the previous Heikin-Ashi candle's open and close.
- **High and low:** the highest and lowest of the period's high, the Heikin-Ashi open and the Heikin-Ashi close (and likewise for the low).

The result is a much smoother chart. Trends appear as long runs of same-coloured candles, often with no wick on one side, and pullbacks are less noisy.

The catch: **Heikin-Ashi prices are not real prices.** The "close" of a Heikin-Ashi candle is not where the market actually traded at the end of the period. Never place stops, targets or entries using Heikin-Ashi values. Some traders use Heikin-Ashi to judge the trend, then switch to normal candles for exact levels.

### Renko

Renko charts ignore time entirely. A new "brick" is drawn only when price moves a fixed amount (the **box size**) beyond the previous brick. If price drifts sideways within that range for hours, no new bricks appear.

- **Strengths:** very clean trends and clear support and resistance; noise below the box size disappears.
- **Weaknesses:** you lose all sense of time and volume; the chart depends heavily on the box size you choose; a fast reversal may show up late.

### Range and tick charts

- **Range bars** close when price has moved a set distance from high to low, regardless of time.
- **Tick charts** draw a new bar after a set number of trades.

Both adapt to activity: busy periods produce many bars, quiet periods few. They're mostly used by very short-term traders.

### Point and figure

One of the oldest chart types: columns of X's (rising prices) and O's (falling prices), with a new column only when price reverses by a set amount. Like Renko, it filters out time and small moves, and it's still used by some longer-term traders.

| Chart type | Based on | Real prices? | Best for | Main drawback |
|---|---|---|---|---|
| Candlestick | Time | Yes | General trading | Can look noisy |
| Heikin-Ashi | Time, averaged | No | Seeing trend direction | Hides true prices and gaps |
| Renko | Price movement | Approximately | Clean trends and levels | Loses time and volume |
| Range / tick | Price range or trade count | Yes | Very short-term trading | Hard to compare across sessions |
| Point and figure | Price reversals | Approximately | Long-term levels | Unfamiliar, loses detail |

> **Key idea:** Smoother charts aren't more accurate. They hide information. Use them to see the big picture if they help you, but always make decisions about exact prices on ordinary candlesticks.

> **Practice:** If your charting platform offers Heikin-Ashi, switch a BTC chart to it and compare it with normal candles over the same period. Count how many "pullbacks" disappear on the Heikin-Ashi version. Then check whether any of those hidden pullbacks would have hit a sensible stop-loss.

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

> **Practice:** Pick ten consecutive candles on the practice chart. For each one, write a short sentence: who won the period, and was there a rejection? Then read your ten sentences back. You've just described a piece of market history.

## Timeframes and How They Fit Together

The same market looks completely different depending on the timeframe you choose. Understanding how timeframes relate is one of the most valuable chart skills you can learn.

### What a timeframe is

The **timeframe** is how much time each candle represents. On the practice chart you can switch between timeframes from one minute to weekly.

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

> **Practice:** On the practice chart, note the general direction on 1H. Switch to 15m and find where the last pullback against that direction ended. Then switch to 1m and look at what price did right at that turning point. Practise moving between timeframes until it feels natural.

## Volume: The Fuel Behind Moves

Price tells you *where* the market went. Volume tells you *how much conviction* was behind it.

### What volume is

**Volume** is the amount of an asset traded during a period. On the practice chart it is shown as bars at the bottom, coloured to match their candles. A tall volume bar means a lot of trading happened during that candle.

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

> **Practice:** Find the three tallest volume bars on the practice chart's 15m view. For each, note what price did in the same candle and in the next five candles. Did big volume mark the start of a move, the end of one, or neither?

## Spikes, Gaps and Unusual Candles

Most candles are ordinary. Occasionally you'll see something extreme: a huge wick, a sudden gap, or a candle that seems to come from nowhere. Knowing what usually causes these helps you avoid overreacting, and avoid being caught by them.

### Flash moves and long wicks

A **flash crash** (or flash spike) is a sudden, very large move that reverses almost as quickly, leaving a long wick. Common causes:

- **Thin liquidity:** a large market order walks through an order book that has few resting orders.
- **Cascading stops and liquidations:** price hits a cluster of stop-losses or leveraged positions, whose forced orders push price further, triggering more stops.
- **Errors:** a mistyped order (a "fat finger") or a malfunctioning algorithm.

On the chart, the result is a candle with a wick far longer than anything around it, and often a quick return to the previous level.

### What a spike means for you

- **Stops can be filled far away.** In a flash move, a stop-market order may be filled at a much worse price than the stop.
- **Wicks can mislead levels.** A single extreme wick isn't necessarily a meaningful support or resistance level; the area where candle bodies repeatedly turned is usually more important.
- **Exchange-specific spikes:** a spike that appears on one exchange's chart but not others was probably caused by that exchange's local order book, not by the wider market.

### Gaps

A **gap** is a jump between one candle's close and the next candle's open, with no trading in between.

- **Stocks and futures** gap regularly, because markets close overnight and at weekends while news keeps arriving.
- **Forex** gaps mainly at the weekly open on Sunday evening.
- **Crypto** trades continuously, so true gaps are rare. You may see apparent gaps on futures markets that do close (such as some regulated Bitcoin futures), where traders talk about "CME gaps".

Gaps matter because your stop can't be filled at a price that never traded. If price gaps through your stop, you're filled at the first available price after the gap, which can be far worse.

| Gap type | Typical meaning |
|---|---|
| Breakaway gap | Starts a new move out of a range, often on strong news |
| Continuation gap | Appears in the middle of a strong trend |
| Exhaustion gap | Appears late in a trend, then fills; a sign of a final burst |
| Common gap | Small gap inside a range that fills quickly |

### "Gaps get filled"

You'll often hear that gaps tend to be filled, meaning price returns to the level before the gap. Many gaps do fill eventually, but "eventually" can mean minutes or months, and some never fill. Treat it as a tendency to keep in mind, not a rule to trade blindly.

### Wicks that don't tell the full story

On some charts, especially for small coins or illiquid markets, a few tiny trades can print extreme highs or lows that almost nobody could actually have traded at. If a wick looks impossible, compare the same period on another exchange or a higher-liquidity market before trusting it.

> **Warning:** Never place your stop-loss exactly at the tip of an obvious extreme wick or right on a round number. Those are exactly where liquidity hunts and flash moves tend to reach. Give your stop a sensible buffer, sized using volatility (Book 6).

> **Practice:** Scroll through the practice chart's history at 1m and look for the single longest wick. Measure how far it reached beyond the surrounding candles as a percentage of price. Now imagine your stop had been halfway along that wick. That's the kind of move your position sizing must be able to survive.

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

> **Practice:** Do the five-step routine on BTC/USDT and ETH/USDT on the practice chart and write a one-sentence story for each. Come back an hour later and compare what happened with what your story suggested.

## Charts Across Markets and Sessions

The same skills read every chart, but each market has its own rhythm. Knowing it stops you from misreading a quiet hour as weakness, or a session open as a breakout.

### Crypto: always open, uneven activity

Crypto trades 24 hours a day, 7 days a week, but activity is far from even:

- **Weekdays** usually see more volume than weekends.
- **Overlaps with traditional market hours** (especially the European and US daytime) often bring higher volume and bigger moves.
- **Weekends and late nights** can be quiet, with thinner order books. Thin markets are more prone to sudden spikes.

Because crypto never closes, a "daily candle" has to start somewhere. Most exchanges and charting platforms close the daily candle at **00:00 UTC**. Make sure you know which convention your chart uses, especially when comparing daily closes with other people's analysis.

### Forex: three overlapping sessions

The currency market runs 24 hours on weekdays, passing between regional centres:

| Session | Approximate hours (UTC) | Character |
|---|---|---|
| Asian (Tokyo, Sydney) | 23:00 – 08:00 | Often quieter, ranges common |
| European (London) | 07:00 – 16:00 | Highest volume; trends often start |
| US (New York) | 12:00 – 21:00 | Big moves on US data; overlaps with London |

*Exact hours shift with daylight-saving time.* The London–New York overlap is usually the busiest period of the day.

### Stocks: opening and closing auctions

Stock exchanges have fixed trading hours, with special behaviour at the edges:

- **The open** is often the most volatile part of the day, as overnight news and orders are absorbed. Many traders avoid trading the first few minutes.
- **Midday** is often quieter.
- **The close** sees heavy volume as funds adjust positions, often through a closing auction.
- **Pre-market and after-hours** trading exists but with much less liquidity and wider spreads.

### Why this matters when reading charts

- A breakout during a quiet weekend hour on low volume deserves more suspicion than one during the busiest session.
- Volume comparisons only make sense between similar times: compare Monday afternoon with other weekday afternoons, not with Sunday night.
- Daily and weekly candles depend on when your platform starts and ends them.
- Major scheduled news arrives at fixed times, often during the busiest sessions, and produces sudden jumps in volatility.

> **Key idea:** Before judging a move, ask "when did this happen?" The same candle means something different at the London open and at 3 a.m. on a Sunday.

### Time zones and your routine

Choose trading times that fit both your life and the market's active hours. If you can only trade late at night in your time zone, you'll often be trading the quietest part of the crypto day, which changes which setups work best. Your journal will show you which hours suit your trading.

> **Practice:** On the practice chart's 15m view, compare the average candle size and volume during the European and US daytime with the hours around midnight UTC. Note the difference, and add a line to your trading plan about which hours you will and won't trade.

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

The practice chart lets you:

- Switch timeframes, from one minute to weekly.
- Add indicators such as moving averages, RSI and volume from the Indicators menu.
- Draw trendlines, levels and channels with the drawing tools.
- Scroll back through history and zoom in or out.
- Hover with the crosshair to read exact prices and times.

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

> **Practice:** Scroll back on the practice chart to any point at least a day ago, and hide the candles to the right with your hand or a piece of paper. Write a one-sentence story, then reveal the next twenty candles. Repeat ten times. This "replay" exercise is one of the fastest ways to train your eye.
