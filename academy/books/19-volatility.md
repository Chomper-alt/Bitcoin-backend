# Volatility and the ATR

Volatility is how much price moves. It changes constantly: quiet weeks turn into wild ones, and violent markets settle back into calm. Traders who ignore volatility use the same stop distance and the same position size whether the market is moving 1% a day or 8% a day, and pay for it. This book teaches you to measure volatility with the Average True Range, to set stops and position sizes that adapt to it, to read Bollinger Bands and Keltner Channels, and to recognise the cycle of contraction and expansion that runs through every market.

## What Volatility Is

Volatility describes the size of price movements, regardless of direction. A market that rises 5% and then falls 5% is highly volatile, even though it ends where it started.

### Why it matters to every trader

- **Stops:** a stop that's sensible in a quiet market is hit by ordinary noise in a volatile one.
- **Position size:** the same position carries far more risk when the market is moving twice as much.
- **Targets:** what's a realistic target depends on how far price typically moves.
- **Strategy choice:** some approaches work better in calm markets, others in volatile ones.

### Volatility clusters

Volatility isn't random from day to day. It **clusters**: volatile periods tend to be followed by more volatility, and quiet periods by more quiet. That makes recent volatility a reasonable guide to the near future, though never a guarantee.

### Volatility regimes

| Regime | Description | Typical features |
|---|---|---|
| Low volatility | Small candles, narrow ranges | Ranges, tight patterns, coiling before a breakout |
| Normal volatility | Typical candle sizes for the market | Regular trends and pullbacks |
| High volatility | Large candles, wide swings | News events, liquidations, trend starts or climaxes |

### Volatility mean-reverts

Over longer periods, volatility tends to return toward its typical level. Extremely quiet periods rarely last forever, and neither do extreme spikes. This is the basis of the contraction-and-expansion cycle in Chapter 8.

### Scheduled and unscheduled volatility

Some volatility is predictable. Major economic announcements, such as interest-rate decisions and inflation reports, often cause sharp moves at known times. Other volatility comes without warning: exchange problems, regulatory headlines or large liquidations. Check an economic calendar before trading, and treat the minutes around major releases as a high-volatility regime even if the chart looks calm beforehand.

### Crypto is volatile

Major crypto assets are considerably more volatile than most large stock indices or major currency pairs, and smaller crypto assets are usually more volatile still. That doesn't make crypto impossible to trade; it means volatility-aware stops and sizing aren't optional.

> **Key idea:** Volatility isn't good or bad. It's a condition you measure and adapt to, just like trend direction.

> **Practice:** On the practice chart, find the quietest week and the most volatile week of the last three months. Write down the average candle size in each, and how the price action looked different.

## True Range and the ATR

The Average True Range (ATR), developed by J. Welles Wilder, is the most widely used measure of volatility. It measures how much price typically moves per candle.

### True range

A candle's simple range is its high minus its low. But that misses gaps: if a candle opens far from the previous close, the real movement was larger than the candle's range. True range fixes this.

**True range = the largest of:**
1. High − Low
2. |High − Previous close|
3. |Low − Previous close|

> **Example 1:** The previous close is 60,000. The current candle has a high of 61,200 and a low of 60,400.
> - High − Low = 800
> - |61,200 − 60,000| = 1,200
> - |60,400 − 60,000| = 400
>
> True range = **1,200**. The candle itself only spans 800, but price moved 1,200 from the previous close.

> **Example 2:** The previous close is 61,000. The current candle has a high of 61,300 and a low of 59,900.
> - High − Low = 1,400
> - |61,300 − 61,000| = 300
> - |59,900 − 61,000| = 1,100
>
> True range = **1,400**, the candle's own range.

In 24-hour crypto markets, gaps between candles are small on most timeframes, so true range is usually close to the simple range. It matters more around sudden moves and on markets that close.

### Average true range

ATR is the average of true range over a period, usually 14 candles, smoothed with Wilder's method:

**New ATR = (Previous ATR × 13 + Current true range) ÷ 14**

> **Example:** The previous ATR is 1,000 and the current true range is 1,400.
> New ATR = (1,000 × 13 + 1,400) ÷ 14 = 14,400 ÷ 14 ≈ **1,029**.
>
> One large candle nudges the ATR up only slightly; a run of large candles raises it steadily.

### ATR has no direction

ATR rises in strong rallies and in crashes alike. It tells you nothing about which way price will go, only how far it's been moving.

### ATR depends on timeframe

A 15m ATR, a 4H ATR and a daily ATR measure completely different things. Always use the ATR from the timeframe your trade is based on.

> **Practice:** Calculate the true range by hand for ten consecutive candles on the practice chart. Average them to get a 10-period ATR, and compare it with an ATR indicator if your chart has one.

## Reading the ATR

Once you can calculate ATR, the next step is interpreting it: is volatility high, low or normal, and is it rising or falling?

### Compare with its own history

An ATR of 1,200 on BTC's 4H chart means nothing alone. Compare it with the ATR's own recent range:

| ATR compared with its 3-month range | Regime |
|---|---|
| Near the bottom | Low volatility; expect expansion eventually |
| Middle | Normal |
| Near the top | High volatility; expect wider swings and faster moves |

### ATR as a percentage

To compare volatility across different prices or markets, express ATR as a percentage of price:

**ATR% = ATR ÷ Price × 100**

> **Example:** BTC trades at 60,000 with a daily ATR of 1,200.
> ATR% = 1,200 ÷ 60,000 × 100 = **2%**. On a typical day, BTC moves about 2%.
> If ETH trades at 3,000 with a daily ATR of 90, its ATR% is **3%**: more volatile relative to its price.

### Rising and falling ATR

| ATR behaviour | Common meaning |
|---|---|
| Rising from a low level | Volatility expanding; a breakout or new trend may be starting |
| Rising sharply to an extreme | Panic, climax or major news; moves may soon exhaust |
| Falling from a high level | Market calming after a big move |
| Low and flat | Quiet consolidation; a coil building |

### ATR and trends

Trends often begin with an expansion in ATR as price breaks out of a quiet range. Mature trends can see ATR rise further into a climax. Calm, low-ATR trends with steady small candles are often the most comfortable to trade, because pullbacks are orderly.

> **Practice:** Plot a 14-period ATR on the 4H practice chart. Mark the three lowest and three highest ATR readings of the last three months. For each, note what price did over the following week.

## Volatility-Based Stops

A stop should sit where the trade idea is proven wrong, and far enough away that ordinary noise doesn't hit it. ATR helps you judge "ordinary noise".

### The noise problem

If BTC's 4H ATR is 1,200, a stop 300 points from entry is a quarter of a typical candle. Normal price movement will hit it often, even when the trade idea is correct.

### ATR multiple stops

A common method sets the stop at a multiple of ATR from entry:

**Stop distance = ATR × multiple**

> **Example:** Long BTC at 60,000 with a 4H ATR of 1,200.
> - 1.5 × ATR = 1,800 → stop at **58,200**
> - 2 × ATR = 2,400 → stop at **57,600**

| Multiple | Use |
|---|---|
| 1 × ATR | Tight; short-term trades; frequently hit |
| 1.5 – 2 × ATR | Common for swing trades |
| 3 × ATR | Wide; long-term trend following |

### Combine with structure

The best stops use both structure and ATR. Find the logical invalidation point (below the swing low, beyond the zone), then add an ATR-based buffer, such as 0.25 to 0.5 ATR, so the stop isn't sitting exactly where everyone else's is.

> **Example:** BTC's pullback low is 59,400, and the 4H ATR is 1,200. A buffer of 0.25 × ATR = 300 puts the stop at **59,100**, beyond the structure and outside the most obvious stop cluster.

### ATR trailing stops

ATR can also trail a winning trade. The **chandelier exit** hangs a stop a set number of ATRs below the highest high since entry:

**Chandelier stop (long) = Highest high since entry − (ATR × multiple)**

> **Example:** Since entry, the highest high is 64,000 and the ATR is 1,200. With a multiple of 3, the stop is 64,000 − 3,600 = **60,400**. As new highs are made, the stop rises; it never moves down.

### Slippage in fast markets

A stop order becomes a market order when it's triggered. In calm markets, it usually fills at or very close to the stop price. In fast, volatile markets, especially during liquidation cascades or major news, price can jump past the stop before the order fills. The difference is called **slippage**.

> **Example:** A short has a stop at 62,000. A sudden spike takes price from 61,800 to 62,900 in seconds. The stop triggers at 62,000 but fills at 62,450. The planned risk was 800 points; the actual loss is 1,250 points, about 1.6 times the plan.

You can't eliminate slippage, but you can allow for it: use smaller sizes when volatility is extreme, avoid holding positions with tight stops into scheduled high-impact events, and record actual fills in your journal so you know how much slippage your style typically suffers.

### If the stop is too wide

Sometimes the logical stop is several ATRs away, making the trade's reward-to-risk poor. The answer isn't to tighten the stop to an illogical place. Either reduce the position size (Chapter 5) or skip the trade.

> **Practice:** Review your last 20 practice trades. For each, calculate the stop distance in ATR. Did the trades stopped out by noise have stops under 1 ATR?

## Position Sizing With ATR

A fixed position size means your risk changes every time volatility changes. Sizing positions using the stop distance keeps your risk constant, and ATR-based stops make the stop distance adapt to volatility automatically.

### The sizing formula

**Position size = Amount at risk ÷ Stop distance**

> **Example:** A practice account of $10,000, risking 1% per trade = **$100**.
> BTC is at 60,000, with a 4H ATR of 1,200. Using a 1.5 × ATR stop, the stop distance is 1,800.
> Position size = 100 ÷ 1,800 ≈ **0.0556 BTC**, a position worth about $3,333.
>
> A week later, the ATR has doubled to 2,400. The stop distance becomes 3,600.
> Position size = 100 ÷ 3,600 ≈ **0.0278 BTC**, about half the size, so the risk stays at $100.

### Why this matters

| Approach | When volatility doubles |
|---|---|
| Fixed position size | Risk per trade roughly doubles |
| Fixed stop in points | Stops get hit by noise far more often |
| ATR-based stop and sizing | Risk stays the same; stop stays outside noise |

### Volatility and leverage

Leverage multiplies exposure. In a volatile market, a leveraged position with a stop sized for a calm market can lose far more than planned, especially if price gaps through the stop in a fast move. Size from risk first; leverage is only a way of financing the position, not a reason to make it larger.

### Normalising across markets

ATR sizing also lets you risk the same amount on different markets. If ETH is more volatile than BTC as a percentage, the ETH position will automatically be smaller in value for the same dollar risk.

> **Key idea:** Decide how much you're willing to lose first, place the stop where the idea is wrong, then let the distance decide the size. Never decide the size first and squeeze the stop to fit.

> **Practice:** For your next ten practice trades, calculate the position size with the formula above before entering. Record the dollar risk on each, and check that it stays consistent.

## Bollinger Bands

Bollinger Bands, developed by John Bollinger, place bands around a moving average at a distance based on standard deviation, a statistical measure of how spread out prices are.

### The construction

1. **Middle band:** a 20-period simple moving average.
2. **Upper band:** middle band + 2 × standard deviation of the last 20 closes.
3. **Lower band:** middle band − 2 × standard deviation.

### What standard deviation measures

Standard deviation measures how far prices typically sit from their average.

> **Example:** For the closes 10, 12 and 14, the average is 12. The deviations are −2, 0 and +2. Their squares are 4, 0 and 4, which average 2.67. The square root, about **1.63**, is the standard deviation.

When prices are spread widely around the average, the bands widen; when prices cluster tightly, the bands narrow.

> **Example:** BTC's SMA 20 is 60,000 and the 20-period standard deviation is 800.
> - Upper band: 60,000 + 1,600 = **61,600**
> - Lower band: 60,000 − 1,600 = **58,400**

### Bandwidth and %B

Two derived measures make the bands easier to compare:

**Bandwidth = (Upper − Lower) ÷ Middle**

**%B = (Price − Lower) ÷ (Upper − Lower)**

> **Example:** Using the bands above, bandwidth = 3,200 ÷ 60,000 ≈ **5.3%**. If price is at 61,200, %B = (61,200 − 58,400) ÷ 3,200 = **0.875**, meaning price is in the upper part of the bands.

### Reading the bands

| Observation | Meaning |
|---|---|
| Bands narrowing sharply | Volatility contracting: the "squeeze" |
| Bands widening sharply | Volatility expanding: often a breakout |
| Price walking along the upper band | Strong uptrend, not automatically overbought |
| Price crossing back through the middle band | Trend losing strength |
| Touches of the outer bands in a range with flat middle band | Possible mean-reversion opportunities |

### The bands are not barriers

A close outside the bands doesn't mean price must come back. In strong trends, price repeatedly closes on or beyond the outer band. As with oscillators (Book 17), extremes in the trend direction usually show strength.

> **Practice:** Add Bollinger Bands (20, 2) to the practice chart. Find three squeezes and three periods where price walked a band. Record what happened after each.

## Keltner Channels and the Squeeze

Keltner Channels are similar to Bollinger Bands but use ATR instead of standard deviation. Comparing the two gives one of the most popular volatility setups.

### Keltner construction

1. **Middle line:** a 20-period EMA.
2. **Upper channel:** EMA + 2 × ATR.
3. **Lower channel:** EMA − 2 × ATR.

> **Example:** BTC's EMA 20 is 60,000 and its ATR is 1,200.
> - Upper channel: 60,000 + 2,400 = **62,400**
> - Lower channel: 60,000 − 2,400 = **57,600**

### Bollinger versus Keltner

| Feature | Bollinger Bands | Keltner Channels |
|---|---|---|
| Distance based on | Standard deviation of closes | Average true range |
| Reaction to single large moves | Sharp widening | Smoother |
| Typical look | Bands bulge and pinch | Steadier channel |

### The squeeze

When the Bollinger Bands move **inside** the Keltner Channels, volatility has contracted unusually far relative to the market's normal range. This is often called a squeeze.

> **Example:** Using the numbers above, the Bollinger Bands are at 61,600 and 58,400, while the Keltner Channels are at 62,400 and 57,600. Both Bollinger Bands are inside the Keltner Channels: the squeeze is on.

### Trading the squeeze

A squeeze says that a volatility expansion is likely; it doesn't say which direction. A sensible approach:

1. Identify the squeeze.
2. Mark the range high and low that formed during it.
3. Wait for the Bollinger Bands to expand back outside the Keltner Channels and for price to close beyond the range.
4. Enter in the breakout direction, with volume confirmation if available (Book 18).
5. Stop on the other side of the range or beyond the breakout candle; target using the range height or the next major level.

### False starts

Squeezes often produce a fake move in one direction before the real move in the other. A tight stop and a willingness to re-enter if the opposite breakout comes can help, but limit yourself to two attempts per squeeze.

> **Practice:** Find five squeezes on the practice chart's history. For each, record the direction of the first breakout, whether it held, and the size of the move that followed compared with the range height.

## The Volatility Cycle

Markets alternate between contraction and expansion. Recognising where you are in that cycle helps you choose the right approach.

### The four phases

| Phase | What you see | Suitable approach |
|---|---|---|
| Contraction | Shrinking candles, falling ATR, narrowing bands | Prepare; mark ranges; small or no positions |
| Expansion | Large breakout candles, rising ATR, widening bands | Breakout and trend-entry setups |
| Trend | Steady movement, ATR stable | Pullback entries and trailing stops |
| Climax | Extreme candles, ATR spikes | Protect profits; avoid chasing |

After a climax, volatility usually contracts again, and the cycle repeats.

### Narrow-range candles

Individual candles can also show contraction:

- **Inside bar:** a candle whose high and low are both within the previous candle's range.
- **NR4 / NR7:** a candle with the narrowest range of the last four or seven candles.

These often come just before an expansion. Placing entry triggers just beyond their high and low is a simple way to catch the expansion in whichever direction it comes.

> **Example:** After a quiet week, BTC prints an NR7 candle with a high of 60,450 and a low of 60,150, a range of only 300 when the ATR is 900. A trader places a buy trigger at 60,500 and a sell trigger at 60,100. The next candle breaks to 61,300; the buy trigger fills, and the sell trigger is cancelled. The stop goes just below the NR7 low at 60,100.

### Don't anticipate the direction

The cycle tells you volatility will probably expand. It tells you nothing about which way price will go. Use structure and the higher-timeframe trend to decide whether you favour one side, and let the breakout confirm.

> **Practice:** For one month, label each day on the practice chart as contraction, expansion, trend or climax. At the end, compare the results of your practice trades in each phase.

## Volatility, Targets and Expectations

ATR doesn't only help with stops. It also tells you what's realistic for targets and how much movement is left in a session.

### Realistic targets

If the daily ATR is 2,000, a trade that needs a 6,000-point move to reach its target is asking for three average days of movement in one direction. That's possible in a strong trend, but unlikely in a single session.

| Target distance | Realistic for |
|---|---|
| Under 1 × ATR of the timeframe | A single candle or session |
| 1 – 3 × ATR | A swing of several candles |
| Over 3 × ATR | A trend lasting many candles |

### Range already used

Intraday traders often compare the day's range so far with the daily ATR.

> **Example:** BTC's daily ATR is 2,000. By midday, the day's range is already 1,800, or 90% of a typical day. A new intraday trade aiming for another 1,500 points in the same direction today is asking for an unusually large day. A more realistic target, or waiting for tomorrow, makes more sense.

### Reward-to-risk in ATR terms

Expressing both stop and target in ATR helps you compare trades fairly:

> **Example:** A trade with a stop of 1.5 ATR and a target of 3 ATR has a reward-to-risk of 2:1. If your records show that your setups typically travel 2.5 ATR before reversing, a 3 ATR target is ambitious; consider taking partial profit at 2 ATR.

### Volatility and expectations

In high-volatility regimes, both wins and losses are larger in points, and results swing more from week to week. In low-volatility regimes, progress is slower. Neither should change your risk per trade; ATR sizing keeps that constant.

> **Practice:** For your last 20 practice trades, record how far each moved in your favour before reversing, measured in ATR. Use the average to set more realistic targets for your next trades.

## Adapting to Volatility: Mistakes and a Practice Plan

This final chapter brings the book together and lists the most common volatility mistakes.

### A volatility checklist before every trade

1. **Regime:** is ATR low, normal or high compared with its recent history?
2. **Phase:** contraction, expansion, trend or climax?
3. **Stop:** structure-based, with an ATR buffer; at least about 1 ATR from entry for swing trades.
4. **Size:** calculated from the dollar risk and the stop distance.
5. **Target:** realistic in ATR terms for the timeframe.
6. **Events:** is major news due that could spike volatility beyond normal?

### Common mistakes

| Mistake | Better habit |
|---|---|
| Using the same stop distance in every market | Base stops on structure plus ATR |
| Using the same position size whatever the volatility | Size from risk and stop distance |
| Reading ATR as a direction signal | ATR measures movement, not direction |
| Fading every Bollinger Band touch | Check whether the market is trending first |
| Guessing the direction of a squeeze | Wait for the breakout to show it |
| Setting targets needing several days of movement for an intraday trade | Compare target distance with ATR |
| Increasing leverage when volatility is high | Reduce size; keep risk constant |

### Volatility in your toolkit

| Question | Volatility tools' role |
|---|---|
| How big is normal movement? | Strong: ATR and ATR% |
| Where should my stop go? | Strong: structure plus an ATR buffer |
| How big should my position be? | Strong: risk ÷ stop distance |
| Is a breakout likely? | Useful: squeezes, NR7 and inside bars |
| Is the move exhausting? | Useful: ATR spikes and climax candles |
| Which direction? | None: use structure and trend |

### A four-week practice plan

1. **Week 1:** add ATR to your chart and record the ATR and ATR% at the start of each day.
2. **Week 2:** calculate every practice trade's stop in ATR and its size from your fixed dollar risk.
3. **Week 3:** add Bollinger Bands and Keltner Channels; mark every squeeze and record what follows.
4. **Week 4:** review your journal and compare your results across volatility regimes.

> **Key idea:** You can't control how much the market moves, but you can control how much you risk when it does. Measure volatility, place stops outside the noise, and let the stop distance decide your size.

> **Practice:** At the end of the four weeks, compare your dollar risk per trade with the month before you started using ATR sizing. Note how much more consistent it has become.
