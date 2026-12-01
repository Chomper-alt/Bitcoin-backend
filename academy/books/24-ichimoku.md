# The Ichimoku Cloud

Ichimoku Kinko Hyo, usually called the Ichimoku Cloud, looks overwhelming at first: five lines and a shaded cloud covering the chart. But each component answers a simple question, and together they form a complete view of trend, momentum, support and resistance. This book takes the indicator apart line by line, shows how each one is calculated, explains how to read them together, and builds a practical trading plan with clear entries, stops and targets.

## What Ichimoku Is

Ichimoku Kinko Hyo means roughly "one-glance equilibrium chart". It was developed by a Japanese journalist, Goichi Hosoda, over several decades and published in the late 1960s. The aim was a single indicator that shows, at a glance, whether a market is trending, in which direction, how strongly, and where support and resistance lie.

### What makes it different

Most indicators are built from averages of closing prices. Ichimoku is built mostly from **midpoints**: the average of the highest high and lowest low over a period. A midpoint represents the centre of the recent range, a kind of "equilibrium" price.

Ichimoku also **shifts some lines forward and backward in time**. The cloud is plotted ahead of current price, giving a view of where support and resistance may sit in the future. One line is plotted behind price, to compare today's close with the past.

### The five components

| Component | Japanese name | Common English name |
|---|---|---|
| Conversion line | Tenkan-sen | Fast line |
| Base line | Kijun-sen | Slow line |
| Leading span A | Senkou span A | Cloud edge A |
| Leading span B | Senkou span B | Cloud edge B |
| Lagging span | Chikou span | Lagging line |

The area between leading spans A and B is shaded to form the **cloud** (kumo).

### Is it worth the complexity?

Ichimoku is a trend-following system. It works best in markets that trend well, and poorly in long, choppy ranges, like all trend tools. Its advantage is that it combines several trend checks in one picture. Its disadvantage is that those checks all come from the same price data, so they often agree simply because they measure similar things.

> **Key idea:** Ichimoku is a trend toolkit in one indicator. Learn what each line measures, and you'll find the chart becomes readable at a glance.

> **Practice:** Add the Ichimoku indicator to a demo chart with the default settings. Without reading further, describe in one sentence what you think the market is doing, using only where price sits relative to the cloud.

## The Five Lines

Each line is simple to calculate. Understanding the calculations removes most of the mystery.

### Tenkan-sen (conversion line)

**Tenkan-sen = (Highest high of the last 9 periods + Lowest low of the last 9 periods) ÷ 2**

It's the midpoint of the short-term range, a fast measure of equilibrium.

> **Example:** Over the last 9 candles, BTC's highest high is 61,800 and lowest low is 59,600.
> Tenkan-sen = (61,800 + 59,600) ÷ 2 = **60,700**.

### Kijun-sen (base line)

**Kijun-sen = (Highest high of the last 26 periods + Lowest low of the last 26 periods) ÷ 2**

It's the midpoint of the medium-term range, and one of the most important lines in the system.

> **Example:** Over the last 26 candles, the highest high is 62,400 and the lowest low is 57,600.
> Kijun-sen = (62,400 + 57,600) ÷ 2 = **60,000**.

### Senkou span A (leading span A)

**Senkou A = (Tenkan-sen + Kijun-sen) ÷ 2, plotted 26 periods ahead**

> **Example:** (60,700 + 60,000) ÷ 2 = **60,350**, drawn 26 candles into the future.

### Senkou span B (leading span B)

**Senkou B = (Highest high of the last 52 periods + Lowest low of the last 52 periods) ÷ 2, plotted 26 periods ahead**

> **Example:** Over the last 52 candles, the highest high is 63,000 and the lowest low is 55,000.
> Senkou B = (63,000 + 55,000) ÷ 2 = **59,000**, drawn 26 candles ahead.
>
> The cloud 26 candles from now will run between 59,000 and 60,350, a thickness of 1,350.

### Chikou span (lagging span)

**Chikou span = today's close, plotted 26 periods back**

It lets you compare the current close with price action 26 candles ago.

### Flat lines matter

Because Tenkan, Kijun and Senkou B are midpoints of ranges, they go **flat** whenever the highest high and lowest low of their period don't change. Flat sections often act as magnets and support or resistance, because they represent a range's equilibrium that has held for a while.

| Line | Period | Speed | Measures |
|---|---|---|---|
| Tenkan-sen | 9 | Fast | Short-term equilibrium |
| Kijun-sen | 26 | Medium | Medium-term equilibrium |
| Senkou A | Average of the two above | Medium | Near-term cloud edge |
| Senkou B | 52 | Slow | Long-term equilibrium; the stronger cloud edge |
| Chikou span | Close, shifted back | — | Current price versus the past |

> **Practice:** Calculate Tenkan-sen and Kijun-sen by hand for the latest candle on a demo chart, using the highs and lows of the last 9 and 26 candles. Compare your results with the indicator.

## The Cloud

The cloud (kumo) is the most recognisable part of Ichimoku. It shows a zone of support or resistance, and its colour and thickness describe the longer-term trend.

### Cloud colour

- When **Senkou A is above Senkou B**, the cloud is bullish (often shaded green).
- When **Senkou A is below Senkou B**, the cloud is bearish (often shaded red).

The colour reflects whether the shorter-term equilibrium is above or below the longer-term equilibrium.

### Price and the cloud

| Price position | Interpretation |
|---|---|
| Above the cloud | Bullish trend conditions |
| Below the cloud | Bearish trend conditions |
| Inside the cloud | No clear trend; transition or range |

### Cloud thickness

- **A thick cloud** represents strong support or resistance. Price often struggles to break through it.
- **A thin cloud** is weak. Price breaks through thin clouds more easily.

### The cloud as support and resistance

In an uptrend, pullbacks often reach the top of the cloud (the upper of the two spans) and hold. A pullback that enters the cloud and reaches its bottom edge is a deeper test; a close below the cloud means the uptrend conditions are gone.

### The future cloud

Because the cloud is plotted 26 periods ahead, you can see its shape before price gets there:

- A **twist** (kumo twist), where Senkou A and B cross, shows the balance of short-term and long-term equilibrium changing. It's often an early sign of a trend change.
- A future cloud that's **thin** shows where price might break through more easily.
- A future cloud that's **rising** supports the bullish case; **falling** supports the bearish case.

> **Example:** BTC trades above a green cloud. Looking 26 candles ahead, the cloud is thinning, and Senkou A is about to cross below Senkou B. A twist is forming. That doesn't mean the uptrend is over, but it shows that short-term equilibrium is falling toward the long-term level. A trader who is long notes the warning and tightens risk.

> **Practice:** On a demo chart, find three kumo twists. For each, note what the trend did over the following 26 candles.

## Reading the Trend With Ichimoku

The strength of Ichimoku is that it gives several independent-looking checks of trend direction at once. Combining them into a checklist turns a busy chart into a clear verdict.

### The five-point trend check (bullish)

1. **Price is above the cloud.**
2. **The future cloud is bullish**: Senkou A above Senkou B.
3. **Tenkan-sen is above Kijun-sen.**
4. **Price is above Kijun-sen.**
5. **Chikou span is above price** from 26 periods ago, and clear of it.

The bearish check mirrors each point.

### Scoring

| Points met | Trend reading |
|---|---|
| 5 of 5 | Strong trend |
| 3 – 4 of 5 | Trend present but mixed |
| 0 – 2 | No reliable trend in this direction |

> **Example:** ETH's 4H chart shows price at 3,250, above a green cloud whose top is at 3,180. The future cloud is green and rising. Tenkan-sen is at 3,230 and Kijun-sen at 3,190. The chikou span sits well above the price of 26 candles ago. All five points are met: a strong bullish trend reading.

### What the lines say about momentum

- **Distance between Tenkan and Kijun:** a widening gap shows momentum building; a narrowing gap shows it fading.
- **Price far from Kijun:** price is stretched from its medium-term equilibrium and may pull back toward it.
- **Flat Kijun with price above:** the medium-term range hasn't changed, and the Kijun level is a likely support area.

### Don't mix the signals up

Remember that Ichimoku's components are all calculated from the same highs, lows and closes. Five points agreeing is a clearer picture, not five independent confirmations. Use other evidence, such as structure, levels and volume, for genuine confluence.

> **Practice:** Apply the five-point check to BTC and ETH on the daily and 4H demo charts every day for a week. Record the scores, and compare them with what price did next.

## The Tenkan/Kijun Cross

The cross of Tenkan-sen and Kijun-sen is Ichimoku's best-known signal, similar to a fast/slow moving average crossover (Book 16).

### The signal

- **Bullish cross:** Tenkan-sen crosses above Kijun-sen.
- **Bearish cross:** Tenkan-sen crosses below Kijun-sen.

### Strength depends on location

The traditional way to grade a cross is by where it happens relative to the cloud:

| Cross location | Bullish cross strength | Bearish cross strength |
|---|---|---|
| Above the cloud | Strong | Weak |
| Inside the cloud | Neutral | Neutral |
| Below the cloud | Weak | Strong |

A bullish cross above the cloud agrees with the larger trend. A bullish cross below the cloud is a short-term bounce against a bearish trend, and is more likely to fail.

### Whipsaws

In ranges, Tenkan and Kijun cross back and forth repeatedly. Filters help:

- Take only strong crosses (with the cloud direction).
- Require the chikou span to be clear of past price.
- Skip crosses when the cloud ahead is thin and flat, which suggests a range.

### Worked cross

> **Example:** BTC has been pulling back inside a strong uptrend above the cloud. Tenkan-sen dips below Kijun-sen during the pullback, then crosses back above at 60,600, while price is still above the cloud. The cross is strong by location. Price closes at 60,800.
> - Entry: 60,800
> - Stop: 59,900, below the Kijun-sen at 60,000 with a buffer. Risk: 900.
> - Target: the previous high at 62,600. Reward: 1,800, or 2R.

> **Practice:** Mark every Tenkan/Kijun cross on six months of a demo chart's history. Grade each as strong, neutral or weak by location, and compare the results of each group in R.

## Kijun-sen: Equilibrium and Pullbacks

Many experienced Ichimoku traders consider Kijun-sen the single most useful line. It represents the medium-term equilibrium price, and trends often pull back to it.

### Why Kijun matters

- It's the midpoint of the last 26 periods' range, so it moves only when that range expands.
- Flat sections show a range equilibrium that hasn't changed, often acting as strong support or resistance.
- In trends, price frequently returns to the Kijun before continuing.

### The Kijun pullback setup

1. Five-point trend check scores 4 or 5 in the trend direction.
2. Price pulls back to, or slightly through, the Kijun-sen.
3. Trigger: a bullish candle or a lower-timeframe structure break at the Kijun.
4. Stop: below the Kijun and below the cloud top, or below the pullback low, with a buffer.
5. Target: the previous swing high; trail the rest using the Kijun.

> **Example:** BTC is above a green cloud whose top is at 59,300. Kijun-sen is flat at 60,000. A pullback reaches 60,050, and a bullish engulfing candle closes at 60,400.
> - Entry: 60,400
> - Stop: 59,400, below the Kijun and just below the cloud top with a buffer. Risk: 1,000.
> - Target: the previous high at 62,400. Reward: 2,000, or 2R.

### The same setup in a downtrend

Everything mirrors in a downtrend. Price is below a red cloud, Tenkan is below Kijun, and the chikou span is below past price. Rallies toward the Kijun are selling opportunities.

> **Example:** SOL's 4H chart scores 5 of 5 bearish. The cloud bottom is at 152, and Kijun-sen is flat at 146. A rally reaches 146.4 and forms a shooting star, followed by a bearish candle closing at 144.8.
> - Entry: 144.8
> - Stop: 148.6, above the Kijun and the shooting star's high with a buffer, still below the cloud. Risk: 3.8.
> - Target: the previous swing low at 137. Reward: 7.8, about 2.1R.
>
> If price instead closes back above the Kijun and pushes into the cloud, the bearish conditions are weakening, and the stop limits the loss.

### Kijun as a trailing stop

Once a trade is working, Kijun-sen makes a natural trailing exit: stay in while price closes above it (for a long), exit on a close below it. Because Kijun only moves when the 26-period range expands, it trails in steps rather than continuously, giving trades room during normal pullbacks.

### Distance from Kijun

When price stretches far from Kijun, a pullback toward it becomes more likely. Measuring this distance in ATR (Book 19) helps judge how stretched a move is. Avoid new entries when price is several ATRs away from Kijun.

> **Practice:** On a trending demo chart, record every pullback that touched the Kijun-sen. Apply the setup and record the results. Then test a Kijun-close trailing exit on the same trades and compare it with a fixed target.

## Cloud Breakouts

When price moves from inside or below the cloud to above it, the market's longer-term equilibrium is shifting. Cloud breakouts can mark the start of new trends.

### A strong cloud breakout

1. Price closes above the cloud, ideally after a period of consolidation inside or below it.
2. The future cloud is bullish, or turning bullish with a twist.
3. Tenkan-sen is above Kijun-sen.
4. Chikou span is above price from 26 periods ago and has clear space above it.
5. Volume expands on the breakout (Book 18).

### Thin and thick clouds

- **Breakouts through thin clouds** are easier and more common, but also more likely to fail.
- **Breakouts through thick clouds** are harder but often more meaningful, because they overcome strong resistance.

### Worked breakout

> **Example:** BTC has traded inside a cloud between 59,000 and 60,350 for two weeks. A strong candle closes at 60,900, above the cloud, on relative volume of 2.1. The future cloud has just twisted bullish, Tenkan is above Kijun (60,000), and the chikou span is above past price.
> - Entry: 60,900
> - Stop: 59,700, back inside the cloud and below the Kijun. Risk: 1,200.
> - Target: the next major resistance at 63,300. Reward: 2,400, or 2R.

### Retests

After a breakout, price often returns to test the top of the cloud. A test that holds, with a bullish trigger, gives a second, often better, entry. A close back inside the cloud is a warning; a close below it means the breakout has failed.

### Failed breakouts

Price can break above a thin cloud and quickly fall back in. This is common when the chikou span is still tangled in past price, or when the higher timeframe is bearish. Checking these conditions before entering filters out many failures.

> **Practice:** Find ten cloud breakouts on the demo chart's history. Score each on the five conditions above and compare the success rate of breakouts scoring 4–5 with those scoring 3 or less.

## The Chikou Span, Settings and Timeframes

This chapter covers the most misunderstood line, the chikou span, and how to set up Ichimoku for different markets and timeframes.

### Reading the chikou span

The chikou span is today's close plotted 26 periods back. What matters is whether it has **clear space** around it:

| Chikou position | Meaning |
|---|---|
| Above past price, with clear space | Bullish; current price is above the market of 26 periods ago |
| Below past price, with clear space | Bearish |
| Tangled in past candles | Current price is near where it was; likely range or transition |
| About to run into past candles | Possible resistance (or support) ahead |

A common filter is to take long trades only when the chikou span is above past price and not running into a cluster of past candles just above it.

### Settings

The standard settings are **9, 26, 52**, with a 26-period displacement. They come from the Japanese trading week of the time, which included Saturdays: 9 is about a week and a half, 26 about a month, 52 about two months.

Crypto markets trade seven days a week, so some crypto traders scale the settings up, for example to 20, 60, 120, to cover similar calendar spans. There's no proof that one set works better. The standard settings remain the most widely watched, which gives them a small advantage of their own. Choose one set, test it, and keep it.

### Timeframes

Ichimoku works on any timeframe, but its lines become noisier on very short ones. It's most widely used on:

- **Daily and 4H charts** for swing trading.
- **1H charts** for shorter swings, with the 4H or daily cloud for context.

Use the multi-timeframe approach from Book 20: let the higher-timeframe cloud set the bias and the lower-timeframe Kijun or cloud time the entry.

> **Example:** BTC's daily chart scores 5 of 5 bullish. On the 4H chart, price pulls back to the 4H Kijun while staying above the 4H cloud. The daily bias and the 4H entry agree, making a stronger setup than either alone.

> **Practice:** Compare the standard settings with a scaled set on the same demo chart. Note where the cloud and Kijun differ, and whether either set's lines were respected better over the last three months.

## A Complete Ichimoku Trading Plan

This chapter combines the book's elements into a single plan you can test.

### The plan

| Part | Rule |
|---|---|
| Market and timeframe | BTC or ETH, 4H chart; daily cloud for bias |
| Bias | Daily five-point check scores 4 or 5 |
| Setup A | 4H pullback to Kijun-sen with price above the 4H cloud |
| Setup B | 4H cloud breakout or retest, with the conditions from Chapter 7 |
| Trigger | Bullish candle or Tenkan crossing back above Kijun |
| Stop | Below Kijun and the cloud top (Setup A) or back inside the cloud (Setup B), with an ATR buffer |
| Size | Risk 1% of the account, sized from stop distance |
| Exit | First target at the previous high; trail the rest with a 4H close below Kijun |
| No trade | Price inside the daily cloud, or chikou tangled in past price |

### A worked trade from start to finish

> **Example:**
> - **Daily:** ETH scores 5 of 5 bullish. Bias: long.
> - **4H:** price pulls back to a flat Kijun at 3,190, above a cloud whose top is at 3,140. The chikou span has clear space above past price.
> - **Trigger:** a bullish engulfing candle closes at 3,215.
> - **Entry:** 3,215. **Stop:** 3,120, below the cloud top with a buffer. Risk: 95.
> - **Size:** with $100 at risk on a $10,000 demo account, size = 100 ÷ 95 ≈ 1.05 ETH.
> - **Target 1:** the previous high at 3,360. Reward: 145, about 1.5R. Close half; move the stop to breakeven.
> - **Trail:** the rest is held until a 4H close below Kijun, which comes at 3,420. Reward on the second half: 205, about 2.2R.
> - **Overall:** about 1.8R on the full position, the average of the two halves.

### Testing the plan

1. Apply it to at least 30–50 historical signals, recording every trade in R.
2. Separate Setup A and Setup B results; one may perform much better than the other on your market.
3. Trade the plan on the demo account for a month before judging it.

> **Practice:** Write your own version of the plan table, changing any rule you have a tested reason to change. Then test it on 30 historical signals.

## Limits, Mistakes and a Practice Plan

Ichimoku is a well-designed trend system, but it isn't immune to the limits of all trend tools.

### Limits

- **Ranges:** in long sideways markets, price weaves in and out of a thin, flat cloud, producing repeated false signals.
- **Lag:** midpoints of 26 and 52 periods react slowly. Trends are often well under way before all five points agree.
- **Shared inputs:** all components come from the same price data, so agreement between them is less meaningful than it looks.
- **Crowding the chart:** the full indicator can hide price action. Many traders show only the cloud and Kijun most of the time.

### A simplified view

If the full indicator feels cluttered, try a reduced version for a few weeks: show only the cloud and the Kijun-sen. The cloud gives you trend direction and the major support or resistance zone; the Kijun gives you the pullback level and the trailing exit. Add the Tenkan and chikou span back only when you need their extra detail. Many traders find this simplified view keeps most of Ichimoku's value while leaving the price action itself easy to read.

### Common mistakes

| Mistake | Better habit |
|---|---|
| Trading Tenkan/Kijun crosses against the cloud | Take crosses only in the cloud's direction |
| Trading inside the cloud | Treat the inside of the cloud as "no trend" |
| Ignoring cloud thickness | Expect thick clouds to resist and thin clouds to break |
| Reading the chikou span as a forecast | Use it only to compare current price with the past |
| Changing settings to fit recent moves | Choose settings once and test them |
| Treating five agreeing lines as five confirmations | Add structure, levels and volume for real confluence |
| Holding through a close below Kijun and the cloud | Respect the exit rules |

### Ichimoku in your toolkit

| Question | Ichimoku's role |
|---|---|
| What's the trend? | Strong: price versus cloud, five-point check |
| Where are support and resistance? | Useful: Kijun, flat lines, cloud edges |
| Is a trend change coming? | Useful: twists, Kijun breaks, chikou crossing past price |
| Where do I enter? | Useful: Kijun pullbacks and cloud retests |
| Where do I exit? | Useful: Kijun trailing exit |

### A four-week practice plan

1. **Week 1:** apply the five-point check to two markets on two timeframes each day.
2. **Week 2:** study Kijun pullbacks only; record every touch and what followed.
3. **Week 3:** trade the complete plan on the demo account.
4. **Week 4:** review results, separating Setup A and Setup B, and decide which to keep.

> **Key idea:** Ichimoku packs a full trend analysis into one chart: the cloud for direction and support, Kijun for equilibrium and pullbacks, Tenkan for momentum, and the chikou span for perspective. Use it to trade trends, and stand aside when the cloud says there isn't one.

> **Practice:** At the end of the four weeks, write down the Ichimoku rules you'll keep, with the evidence from your journal for each one.
