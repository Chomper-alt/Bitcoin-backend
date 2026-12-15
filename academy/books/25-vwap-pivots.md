# VWAP, Pivots and Session Levels

Intraday traders don't only watch swing highs and lows. They watch a small set of reference prices that almost everyone in the market can see: the volume-weighted average price, the day's pivot points, yesterday's high and low, and the levels set by each trading session. These prices matter partly because of what they measure and partly because so many traders and execution algorithms watch them. This book explains how each reference price is calculated, what it tells you, how traders use it, and how to combine them into a simple intraday map without drowning your chart in lines.

## Why Reference Prices Matter

Book 13 showed that support and resistance form where traders remember prices: swing points, round numbers, previous breakouts. Reference prices are a special group of levels that are **calculated the same way by everyone**. Because they're objective, large numbers of traders and algorithms act around them at the same time.

### Three kinds of reference price

| Kind | Examples | What it measures |
|---|---|---|
| Volume-based | VWAP, anchored VWAP | The average price paid, weighted by volume |
| Formula-based | Pivot points | Projections from the previous period's range |
| Time-based | Previous day's high and low, session highs and lows, opening range | Where price traded in a specific window |

### Who uses them

- **Institutional traders** judge the quality of their execution against VWAP. A fund buying a large position over a day wants to pay less than VWAP.
- **Execution algorithms** often split orders to track VWAP through the day.
- **Day traders** use pivots and previous-day levels to plan entries, targets and stops before the session starts.
- **Market makers and short-term traders** watch session highs and lows, where stop orders tend to cluster (Book 21).

### What they're not

Reference prices aren't magic. Price doesn't have to react at them, and on a strong trend day it can pass straight through all of them. They're places to pay attention, not places to trade blindly.

> **Key idea:** Reference prices work best as a map prepared before the session: where buyers and sellers are likely to pay attention, and where your plan changes if price gets there.

> **Practice:** Open a 15m BTC practice chart. Before adding any indicators, mark yesterday's high, low and close by hand. Watch how price behaved the next time it reached each level.

## VWAP: Calculation and Meaning

The Volume-Weighted Average Price is the average price of every trade since a starting point, weighted by the volume traded at each price.

### The calculation

For each candle, take the **typical price**, (high + low + close) ÷ 3, and multiply it by the candle's volume. Add these up from the start of the session, then divide by the total volume.

**VWAP = Σ (typical price × volume) ÷ Σ volume**

> **Example:** Three 1H BTC candles at the start of the day:
> - Candle 1: typical price 60,000, volume 10 BTC. Price × volume = 600,000.
> - Candle 2: typical price 60,200, volume 30 BTC. Price × volume = 1,806,000.
> - Candle 3: typical price 60,100, volume 20 BTC. Price × volume = 1,202,000.
>
> VWAP = 3,608,000 ÷ 60 = about 60,133. A simple average of the three prices would be 60,100. VWAP sits higher because the most volume traded at 60,200.

### When it resets

Standard VWAP resets at the start of each session. Stock markets reset at the opening bell. Crypto trades around the clock, so most platforms reset VWAP at 00:00 UTC. Check what your platform uses, because a different reset time gives a different VWAP.

### What VWAP tells you

- **Price above VWAP:** buyers today have, on average, been willing to pay more than the average price. The day's balance is bullish.
- **Price below VWAP:** the day's balance is bearish.
- **Price crossing VWAP repeatedly:** no one is in control; the day is likely to range.

### VWAP gets slower through the day

Early in the session, VWAP is based on only a little volume and moves easily. Later, so much volume is in the calculation that each new candle barely changes it. That's why VWAP is most responsive in the first hours of the day and acts more like a stable level later on.

> **Practice:** Add VWAP to a 15m chart. For five days, record whether price spent most of the day above or below VWAP, and whether that matched the day's overall direction.

## Trading Around VWAP

VWAP is used in three main ways: as a trend filter, as a pullback level, and as a target in ranges.

### VWAP as a trend filter

The simplest use is directional: only look for longs while price is above VWAP and only look for shorts while it's below. This keeps you on the same side as the day's average participant. Combine it with the higher-timeframe trend (Book 20): a long above VWAP in a daily uptrend has two filters on its side.

### VWAP pullbacks

On trending days, price often pulls back to VWAP and bounces, especially in the first test after it has moved away.

1. **Trend:** price has spent the session above VWAP, and the higher timeframe agrees.
2. **Pullback:** price returns to VWAP, ideally where it lines up with another level.
3. **Trigger:** a bullish candle or lower-timeframe structure break at VWAP.
4. **Stop:** below the pullback low and VWAP, plus a buffer.
5. **Target:** the session high first, then the next reference level.

> **Example:** BTC has stayed above VWAP since the London open. During the New York session, price pulls back to VWAP at 60,780, which is close to the daily pivot at 60,700. A 15m bullish engulfing candle closes at 60,860.
> - Entry: 60,860
> - Stop: 60,550, below the VWAP and pivot zone. Risk: 310.
> - Target 1: the Asia session high at 61,300. Reward: 440, about 1.4R. Take partial profit.
> - Target 2: the previous day's high at 61,800. Reward: 940, about 3R.

### VWAP reclaim and loss

A move back across VWAP can signal a change in the day's balance. A strong close back above VWAP after a morning spent below it suggests buyers have taken control. As with any signal, it's more reliable at a meaningful level and with rising volume (Book 18).

### VWAP in ranges

On range days, price crosses VWAP many times. Here VWAP works as a **target** rather than an entry: a fade from the top of the range often aims for VWAP in the middle. Don't use VWAP pullbacks on a day when price has already crossed it several times.

| Day type | How price treats VWAP | How to use it |
|---|---|---|
| Trend day | Stays on one side; pullbacks bounce | Filter and pullback entries |
| Range day | Crosses back and forth | Target for fades from the edges |
| Reversal day | Crosses once and stays on the other side | Watch for a strong reclaim or loss |

> **Practice:** Classify the last ten sessions as trend, range or reversal days by how price behaved around VWAP. Note how early in the session you could have told which type of day it was.

## VWAP Bands and Anchored VWAP

Two extensions make VWAP more useful: standard deviation bands, which measure how stretched price is, and anchored VWAP, which measures the average price from an event you choose.

### Standard deviation bands

Many platforms draw bands at one, two and sometimes three standard deviations above and below VWAP, calculated from how far price has traded away from VWAP, weighted by volume. They work in a similar way to Bollinger Bands (Book 19):

- **Inside the first band:** price is near fair value for the session.
- **Beyond the second band:** price is stretched. On range days, the second band is a common area for fades back towards VWAP. On strong trend days, price can ride the first or second band for hours.

### Anchored VWAP

Standard VWAP starts at the session reset. **Anchored VWAP** starts from a candle you choose, usually a meaningful event:

- A major swing high or low.
- A breakout from a range.
- A news event or the start of a large move.
- The start of a week, month or quarter.

It shows the average price paid by everyone who has traded since that event. If price is above an anchored VWAP from a major low, the average buyer since that low is in profit. If price falls back to it, those buyers are at breakeven, and many of them defend that level.

> **Example:** ETH breaks out of a month-long range at 3,000 on high volume. A trader anchors VWAP to the breakout candle. Two weeks later, the anchored VWAP sits at 3,180 as price pulls back from 3,450. Price finds support at 3,190, close to the anchored VWAP, which marks the average cost of everyone who bought since the breakout. A close well below it would mean the average breakout buyer is now losing money, a warning sign for the trend.

### Choosing anchors

Anchor to events that changed the market, not to random candles. Two or three anchored VWAPs from clear events are useful; ten from arbitrary points are clutter. Anchored VWAP works on any timeframe, including daily and weekly charts.

> **Practice:** On a daily chart, anchor VWAP to the three most important swing lows of the past year. Record how price behaved each time it returned to one of them.

## Floor Pivot Points

Pivot points are calculated from the previous period's high, low and close. They originated with floor traders in futures pits, who needed quick levels for the day ahead without charts. They're still widely watched today.

### The formulas

Using the previous day's high (H), low (L) and close (C):

| Level | Formula |
|---|---|
| Pivot (P) | (H + L + C) ÷ 3 |
| R1 | (2 × P) − L |
| S1 | (2 × P) − H |
| R2 | P + (H − L) |
| S2 | P − (H − L) |
| R3 | H + 2 × (P − L) |
| S3 | L − 2 × (H − P) |

### A worked calculation

> **Example:** Yesterday, BTC's high was 61,800, its low 59,400 and its close 60,900.
> - P = (61,800 + 59,400 + 60,900) ÷ 3 = 60,700
> - R1 = (2 × 60,700) − 59,400 = 62,000
> - S1 = (2 × 60,700) − 61,800 = 59,600
> - R2 = 60,700 + 2,400 = 63,100
> - S2 = 60,700 − 2,400 = 58,300
> - R3 = 61,800 + 2 × 1,300 = 64,400
> - S3 = 59,400 − 2 × 1,100 = 57,200

### Reading pivots

- **The pivot itself** is the day's balance point. Opening above it leans bullish; below it leans bearish.
- **R1 and S1** are the most commonly tested levels on a normal day.
- **R2 and S2** are reached on stronger days.
- **R3 and S3** are reached only on unusually large days. Price beyond them is a sign of a strong trend day, and fading it is dangerous.

### Crypto and the daily close

Crypto has no official daily close. Most platforms use the 00:00 UTC candle, so pivots depend on your platform's day boundary, just like VWAP. Use the same boundary for every calculation.

### Weekly and monthly pivots

The same formulas applied to the previous week's or month's high, low and close give weekly and monthly pivots. They're watched by swing traders and carry more weight than daily pivots. A daily pivot that lines up with a weekly one is a stronger level.

> **Practice:** Calculate the daily pivots by hand for three days, then compare them with your platform's pivot indicator. Record which level price tested first each day.

## Other Pivot Types

Several pivot variations exist. You don't need all of them, but you should know what you're looking at.

### Camarilla pivots

Camarilla pivots are based on the previous day's close and range (H − L), and produce levels much closer to the close than floor pivots. The most watched are R3, S3, R4 and S4:

| Level | Formula |
|---|---|
| R4 | C + (H − L) × 1.1 ÷ 2 |
| R3 | C + (H − L) × 1.1 ÷ 4 |
| S3 | C − (H − L) × 1.1 ÷ 4 |
| S4 | C − (H − L) × 1.1 ÷ 2 |

A common approach treats R3 and S3 as fade levels on range days, and a close beyond R4 or S4 as a sign of a breakout day.

> **Example:** Using the same BTC day (H 61,800, L 59,400, C 60,900, range 2,400):
> - R4 = 60,900 + 1,320 = 62,220
> - R3 = 60,900 + 660 = 61,560
> - S3 = 60,900 − 660 = 60,240
> - S4 = 60,900 − 1,320 = 59,580

### Fibonacci pivots

Fibonacci pivots start from the same central pivot, then add Fibonacci fractions of the previous range (Book 15): R1 = P + 0.382 × range, R2 = P + 0.618 × range, R3 = P + 1 × range, with the same distances below for support.

> **Example:** With P at 60,700 and a range of 2,400: R1 is about 61,620, R2 about 62,180, and R3 63,100. S1 is about 59,780, S2 about 59,220, and S3 58,300.

### Which to use

| Type | Distance from close | Best suited for |
|---|---|---|
| Floor (standard) | Moderate | General use; the most widely watched |
| Camarilla | Close | Range days and short-term fades |
| Fibonacci | Moderate | Traders who already use Fibonacci |

Choose one type and use it consistently. Plotting all three gives you a line every few hundred points, and some line will always seem to have "worked".

> **Practice:** For ten days, record which floor pivot and which Camarilla level price reacted to first. Decide which type gave you clearer levels on your market.

## Previous Day, Week and Month Levels

The simplest reference prices are the high, low and close of previous periods. They need no formula, and almost every trader watches them.

### The key levels

| Level | Why it matters |
|---|---|
| Previous day's high and low | Yesterday's limits; stop orders cluster just beyond them |
| Previous day's close or today's open | The day's starting point; above it buyers are ahead |
| Previous week's high and low | Swing traders' reference range |
| Weekly open | The week's starting point |
| Monthly open, high and low | Longer-term references, often tested |

In crypto, today's open at 00:00 UTC is almost exactly yesterday's close, because the market never shuts. In stocks, the two differ when the market gaps overnight.

### Inside or outside yesterday's range

A useful first question each day is where price is relative to yesterday's range:

- **Inside the range:** the market is balanced. Expect rotation between the high and the low, and fades at the edges tend to work better.
- **Breaking out of the range:** the market is looking for a new price. Watch whether the break holds (acceptance) or quickly returns (rejection), as Book 21 describes for liquidity sweeps.

### Sweeps of the previous day's high and low

Because so many stops sit just beyond the previous day's high and low, price often runs through them briefly and reverses. A sweep followed by a close back inside the range is a classic failed breakout. A break followed by a retest that holds suggests real acceptance.

> **Example:** BTC's previous day's high is 61,800. In the New York session, price spikes to 61,950, triggering stops, then closes the 15m candle back at 61,700. The next two candles fail to get back above 61,800. That's a sweep and rejection. A trader planning a long breakout above 61,800 would have been stopped out; a trader who waited for acceptance (a close above and a retest that holds) would have stayed out.

> **Practice:** For two weeks, record what happened each time price reached the previous day's high or low: a clean break, a sweep and reversal, or a stall. Count each outcome.

## Sessions and the Opening Range

Even though crypto trades around the clock, activity isn't spread evenly. Volume and volatility rise and fall with the working hours of the world's major financial centres.

### The three main sessions

Approximate times in UTC. Exact times shift by an hour when the UK or US changes the clocks.

| Session | Approximate hours (UTC) | Typical character |
|---|---|---|
| Asia | 00:00–08:00 | Quieter; often ranges; sets an early high and low |
| London | 07:00–16:00 | Volume rises; often breaks the Asia range |
| New York | 13:00–21:00 | Highest volume when overlapping London; US data and the stock market open |

The London–New York overlap, roughly 13:00 to 16:00 UTC, is usually the most active period of the day. The US stock market opens at 13:30 UTC in the northern summer and 14:30 UTC in winter, and crypto volume often picks up around it. A later book in the Strategy Casebook covers session trading in depth.

### Session highs and lows

Each session leaves a high and a low that the next session often tests. The Asia high and low are especially watched: London frequently sweeps one side of the Asia range before choosing its direction.

### The opening range

The **opening range** is the high and low of the first part of a session, often the first 30 or 60 minutes. It captures the first balance between buyers and sellers once the session's participants arrive.

- **Opening range breakout:** a close beyond the range high or low, ideally on rising volume, in the direction of the higher-timeframe trend.
- **Opening range fade:** a break that fails and returns inside the range, traded back towards the other side.

### A worked opening range breakout

> **Example:** BTC's first London hour, 08:00 to 09:00 UTC, ranges between 60,950 and 61,250. The daily trend is up and price is above VWAP. At 09:30, a 15m candle closes at 61,300 on above-average volume.
> - Entry: 61,300
> - Stop: 61,100, at the range midpoint, back inside the range. Risk: 200.
> - Target: the previous day's high at 61,800. Reward: 500, or 2.5R.

### The weekend in crypto

Crypto weekends usually have lower volume and thinner order books. Moves can be exaggerated, and levels set over the weekend are often less reliable than those set during the week. Many traders treat the weekly open and Friday's levels with more respect than weekend highs and lows.

> **Practice:** For ten days, mark the Asia high and low on a 15m chart. Record whether London broke above, broke below, swept one side and reversed, or stayed inside.

## Building an Intraday Map

The final step is to combine these levels into a clear plan before the session starts, without filling the chart with lines.

### Pick a short list

Choose a small, consistent set. A good starting map:

1. **VWAP** (and, if you use them, its first and second bands).
2. **Daily pivot, R1 and S1.**
3. **Previous day's high and low.**
4. **The Asia session high and low** (or the opening range of your session).
5. **One or two higher-timeframe levels** from your daily chart (Book 13).

### Look for clusters

Levels matter most where they agree. A daily pivot that sits close to VWAP and a previous swing low is far more significant than any of them alone. Mark clusters as zones, not lines.

### A worked map

> **Example:** BTC's map for the day, prepared at 08:00 UTC as London opens:
> - Previous day: high 61,800, low 59,400, close 60,900.
> - Pivots: P 60,700, R1 62,000, S1 59,600.
> - Asia session: high 61,300, low 60,500.
> - VWAP: currently 60,850.
> - Higher-timeframe level: daily resistance zone at 61,700–62,000.
>
> Clusters:
> - **Resistance zone 61,700–62,000:** the previous day's high, R1 and daily resistance. The main upside target and a place to watch for rejection.
> - **Support zone 59,400–59,600:** the previous day's low and S1.
> - **Balance zone 60,500–60,900:** the pivot, VWAP and Asia low. Longs from here have room to the resistance zone; a break below it opens the way to the support zone.
>
> The plan: above 60,900 and VWAP, look for long pullbacks targeting 61,700; below 60,500, look for shorts targeting 59,600; in between, wait.

### Let price choose

A map doesn't predict which level will be reached. It tells you in advance what you'll do at each one. If price spends the morning above VWAP and the pivot, your long scenarios apply. If it falls through the balance zone, your short scenarios apply. Writing down both before the session removes most of the in-the-moment guessing that leads to impulsive trades (Book 8).

> **Practice:** Each morning for a week, write a map like the one above before the session. At the end of the day, mark which zones price reacted to and which it ignored.

## Common Mistakes and a Practice Plan

Reference prices are among the most practical tools in intraday trading, as long as you keep them simple.

### Common mistakes

| Mistake | Better habit |
|---|---|
| Plotting every pivot type and VWAP band | Use a short, consistent list |
| Trading every touch of a level | Require a trigger and agreement with the day type |
| Fading R3 or S3 on a trend day | Respect strong days; don't stand in front of them |
| Using VWAP pullbacks on range days | Use VWAP as a target on range days |
| Ignoring the reset time | Use one day boundary for VWAP and pivots |
| Buying every break of the previous day's high | Wait for acceptance; watch for sweeps |
| Treating weekend crypto levels like weekday ones | Give more weight to weekday and weekly levels |

### Reference prices in your toolkit

| Question | Role |
|---|---|
| Who controls the day? | Strong: price relative to VWAP and the pivot |
| Where might price react? | Strong: clusters of reference levels |
| Is this a trend or range day? | Useful: behaviour around VWAP and yesterday's range |
| Where are stops likely to sit? | Useful: beyond the previous day's and sessions' highs and lows |
| Should I enter now? | None alone: a trigger decides |

### A four-week practice plan

1. **Week 1:** prepare a daily map each morning and review it each evening. Don't trade.
2. **Week 2:** classify every day as trend, range or reversal from its behaviour around VWAP, and note how early you could tell.
3. **Week 3:** trade VWAP pullbacks on trend days and fades at range edges on range days, on the practice account, with triggers.
4. **Week 4:** add opening range breakouts in the direction of the higher-timeframe trend, and compare results by setup in R.

> **Key idea:** VWAP, pivots and session levels tell you where other traders are paying attention. Build a short map before the session, focus on clusters, and let price action at those levels decide your trades.

> **Practice:** At the end of the four weeks, write down the reference levels you'll keep on your chart, the setups you'll trade around them, and the evidence from your journal that supports each one.
