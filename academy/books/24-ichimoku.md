# The Ichimoku Cloud

Ichimoku Kinko Hyo, usually shortened to Ichimoku, means roughly "one-glance equilibrium chart". It was developed by a Japanese journalist, Goichi Hosoda, who refined it over decades before publishing it in the late 1960s. At first sight it looks like the busiest chart you've ever seen: five lines and a shaded cloud. Once you know what each part measures, it becomes one of the most complete single tools in technical analysis, showing trend direction, momentum, support and resistance, and the strength of a move all at once. This book explains each component, how to read them together, the main trade setups, and the conditions where Ichimoku stops working.

## What Ichimoku Is

Most indicators measure one thing. Moving averages show trend direction, oscillators show momentum, and horizontal levels show support and resistance. Ichimoku tries to answer all of these questions on the price chart itself.

### Midpoints, not averages

The key to understanding Ichimoku is that most of its lines aren't moving averages. They're **midpoints**: the average of the highest high and lowest low over a period.

**Midpoint = (highest high + lowest low) ÷ 2**

A midpoint represents the **equilibrium** of a period: the middle of the range buyers and sellers have traded over. When price is above the equilibrium, buyers have the upper hand; below it, sellers do. A midpoint also only changes when a new high or low enters or leaves the period, so Ichimoku lines often run **flat** for a while. As you'll see, flat lines matter.

### Time shifts

Ichimoku also shifts some lines in time. Two lines are plotted **26 periods ahead** of the current candle to form the cloud, and one is plotted **26 periods behind**. This sounds strange, but it lets you compare today's price with past equilibrium and see where support and resistance will sit in the future.

### The questions Ichimoku answers

| Question | Main component |
|---|---|
| What's the trend? | Price relative to the cloud |
| Is momentum with the trend? | Tenkan-sen relative to Kijun-sen |
| Where's support or resistance? | Kijun-sen and the cloud |
| Is the move confirmed? | The lagging span (Chikou) |
| What's coming next? | The future cloud |

> **Key idea:** Ichimoku is built on equilibrium. Every line asks the same question over a different period: is price above or below the middle of its recent range?

> **Practice:** Add the Ichimoku indicator with default settings to a daily BTC practice chart. Without reading further, describe in one sentence where price is relative to the shaded cloud, and whether the cloud ahead of price is rising or falling.

## The Five Lines

Ichimoku has five components. Learn each one separately before you read them together.

### Tenkan-sen (conversion line)

The midpoint of the last **9** periods. It's the fastest line and reacts quickly to price. Think of it as short-term equilibrium, similar in role to a fast moving average.

### Kijun-sen (base line)

The midpoint of the last **26** periods. It's the most important single line in Ichimoku: it represents medium-term equilibrium and often acts as support in uptrends and resistance in downtrends.

### Senkou Span A (leading span A)

The average of the Tenkan-sen and Kijun-sen, **plotted 26 periods ahead**.

### Senkou Span B (leading span B)

The midpoint of the last **52** periods, **plotted 26 periods ahead**. Because it covers the longest period, it's the slowest line and is often flat for long stretches.

### Chikou Span (lagging span)

The current closing price, **plotted 26 periods behind**. It's the simplest line, and it lets you compare today's close with the price action of 26 periods ago.

### The cloud (Kumo)

The shaded area between Senkou Span A and Senkou Span B is the **cloud**, or Kumo. When Span A is above Span B, the cloud is usually coloured green (bullish). When Span B is above Span A, it's usually red (bearish).

### Summary

| Component | Calculation | Plotted | Role |
|---|---|---|---|
| Tenkan-sen | 9-period midpoint | Current | Short-term equilibrium |
| Kijun-sen | 26-period midpoint | Current | Medium-term equilibrium; key level |
| Senkou Span A | (Tenkan + Kijun) ÷ 2 | 26 ahead | Faster cloud edge |
| Senkou Span B | 52-period midpoint | 26 ahead | Slower cloud edge; strong level |
| Chikou Span | Current close | 26 behind | Confirmation |

### A worked calculation

> **Example:** On ETH's 4H chart:
> - The last 9 candles have a high of 3,240 and a low of 3,080. **Tenkan-sen** = (3,240 + 3,080) ÷ 2 = 3,160.
> - The last 26 candles have a high of 3,240 and a low of 2,960. **Kijun-sen** = (3,240 + 2,960) ÷ 2 = 3,100.
> - **Senkou Span A** = (3,160 + 3,100) ÷ 2 = 3,130, plotted 26 candles ahead.
> - The last 52 candles have a high of 3,240 and a low of 2,780. **Senkou Span B** = (3,240 + 2,780) ÷ 2 = 3,010, plotted 26 candles ahead.
> - The future cloud runs from 3,010 to 3,130, with Span A on top: a bullish (green) cloud.

> **Practice:** On a practice chart, pick any candle and calculate the Tenkan-sen and Kijun-sen by hand from the highs and lows. Check your numbers against the indicator.

## Reading the Cloud

The cloud is the first thing to read on an Ichimoku chart. It tells you the trend, the strength of support or resistance, and how the picture may change.

### Price relative to the cloud

| Price position | Reading |
|---|---|
| Above the cloud | Bullish trend; look for longs |
| Below the cloud | Bearish trend; look for shorts |
| Inside the cloud | No clear trend; equilibrium; usually stand aside |

This one rule filters out many poor trades. A bullish setup below the cloud is fighting the larger picture, in the same way that a long against the higher-timeframe trend is (Book 20).

### The cloud as support and resistance

In an uptrend, the top of the cloud often acts as support on pullbacks, and the bottom of the cloud as a last line of defence. In a downtrend, the cloud acts as resistance on rallies.

### Thickness

The distance between Span A and Span B is the cloud's thickness:

- A **thick cloud** represents a wide gap between short- and long-term equilibrium. It's harder for price to break through, and acts as stronger support or resistance.
- A **thin cloud** is easy to break. Price can cut through a thin cloud with little resistance, so thin areas are where trend changes often happen.

### Flat edges

When Senkou Span B is flat for a long stretch, it marks a price where the 52-period range hasn't changed. Flat Span B levels often act as strong support or resistance, and price tends to be drawn back towards them, like a magnet. A flat Kijun-sen behaves the same way on a shorter scale.

### The future cloud and the twist

Because the cloud is plotted 26 periods ahead, you can see its shape before price gets there. When Span A crosses Span B, the cloud changes colour. This is called a **Kumo twist**. A twist in the future cloud is an early warning that the balance of equilibrium is changing, but it's only a warning: price and the other components have to confirm it.

> **Example:** BTC's daily chart shows price above a thick green cloud between 55,800 and 57,900. Twenty candles ahead, the cloud thins to only 300 points and twists red. Price is still in an uptrend, but a pullback reaching the cloud around the twist would meet much weaker support than it would today.

> **Practice:** On a daily chart, mark five places where price tested the cloud. Note the cloud's thickness at each test and whether price held or broke through.

## The Lagging Span

The Chikou Span is the current close plotted 26 periods back. Many traders ignore it because it looks odd, but it's a simple and useful confirmation tool.

### What it shows

Plotting today's close 26 periods back lets you compare it directly with the price action of that time:

- **Chikou above the price of 26 periods ago:** today's price is higher than it was then. Momentum over that period is bullish.
- **Chikou below the price of 26 periods ago:** bearish.
- **Chikou tangled in past price:** no clear momentum; often a range.

### Chikou and obstacles

The Chikou Span also shows whether price has room to move. If it's about to run into past candles or the past cloud, it's meeting old support or resistance from 26 periods ago. A Chikou Span in open space, with no past candles nearby, suggests a move has room to continue.

### Why it's useful

The Chikou Span is a momentum check that doesn't depend on a formula like RSI's. It simply asks whether price has made progress over 26 periods. It's especially useful for filtering crossovers: a bullish cross with the Chikou still below past price is less reliable than one with the Chikou free and above.

> **Example:** ETH's 4H close is 3,200. Plotted 26 candles back, it sits above the candles there, which ranged between 3,020 and 3,090. Nothing blocks it for the next several candles. The Chikou confirms that price has made clear progress and has room to continue.

> **Practice:** On a 4H practice chart, find five moments when the Chikou Span crossed back above past price. Record what price did over the next ten candles.

## Tenkan–Kijun Crosses

The cross of the Tenkan-sen and Kijun-sen is Ichimoku's best-known signal. It works similarly to a moving average crossover (Book 16), but its location matters as much as the cross itself.

### The basic signal

- **Bullish cross:** Tenkan-sen crosses above Kijun-sen. Short-term equilibrium has moved above medium-term equilibrium.
- **Bearish cross:** Tenkan-sen crosses below Kijun-sen.

### Strength depends on location

Traditional Ichimoku grades every cross by where it happens relative to the cloud:

| Cross | Above the cloud | Inside the cloud | Below the cloud |
|---|---|---|---|
| Bullish | Strong | Neutral | Weak |
| Bearish | Weak | Neutral | Strong |

A bullish cross above the cloud agrees with the larger trend. A bullish cross below the cloud is a short-term bounce inside a downtrend, and usually fails.

### Adding confirmation

A cross is stronger when:

- The Chikou Span is above past price (for a bullish cross) and free of obstacles.
- The future cloud is green, or about to twist green.
- The Kijun-sen is flat or rising, not falling.
- The cross happens close to a support level, not after a long extended move.

### Crosses in ranges

When price is ranging, the Tenkan-sen and Kijun-sen run close together and cross often. Most of these crosses fail. A range is easy to spot on an Ichimoku chart: flat lines, price inside or around a thin cloud, and a Chikou tangled in past price.

> **Example:** SOL's 4H chart shows price above a green cloud. After a pullback, the Tenkan-sen crosses back above a flat Kijun-sen at 148. The Chikou is above past price with no obstacles, and the future cloud is green. This is a strong bullish cross. A week earlier, a bullish cross had formed at 139 while price was inside a thin cloud, with the Chikou tangled in past candles. That one was neutral, and price ranged for three more days.

> **Practice:** Mark the last twenty Tenkan–Kijun crosses on a 4H chart. Grade each one by location and record which grade produced the best follow-through.

## Kumo Breakouts

A breakout from the cloud is Ichimoku's main trend-change signal. When price moves from below or inside the cloud to above it, the larger balance has shifted.

### The setup

1. **Before:** price is below or inside the cloud for a significant period.
2. **Breakout:** a candle closes above the top of the cloud.
3. **Confirmation:** the Tenkan-sen is above the Kijun-sen, the Chikou Span is above past price, and the future cloud is green or twisting green.
4. **Entry:** on the breakout close, or on a pullback to the top of the cloud or the Kijun-sen.
5. **Stop:** below the Kijun-sen or below the cloud, plus a buffer.
6. **Exit:** trail the stop along the Kijun-sen, or exit on a close back below it.

### Thin cloud versus thick cloud

Breakouts through thin clouds happen easily and fail more often. Breakouts through thick clouds are harder, but more meaningful when they hold. Combine this with volume (Book 18): a breakout through a thick cloud on high relative volume is much stronger evidence than a drift through a thin one.

### A worked breakout

> **Example:** BTC's daily chart has spent three weeks below and inside a red cloud. The cloud ahead now runs from 57,100 to 58,400, with Span B flat at 58,400. Price closes at 58,900, above the cloud, on relative volume of 1.6. The Tenkan-sen is above the Kijun-sen at 57,600, the Chikou is above past price, and the future cloud has just twisted green.
> - Entry: 58,900
> - Stop: 57,400, below the Kijun-sen with a buffer. Risk: 1,500.
> - Target 1: the previous swing high at 62,000. Reward: 3,100, about 2.1R.
> - Then trail the stop below the Kijun-sen, closing the trade on a daily close below it.

### Retest entries

Many cloud breakouts come back to test the top of the cloud or the Kijun-sen before continuing, as broken resistance becomes support (Book 13). Entering on that retest gives a tighter stop and a better reward-to-risk, at the cost of sometimes missing breakouts that never come back.

> **Practice:** Find ten Kumo breakouts on daily charts. For each, note the cloud's thickness, whether all the confirmations were present, and how far price went before closing back below the Kijun-sen.

## Trading With the Kijun-sen

In an established trend, the Kijun-sen is the single most useful Ichimoku line. It acts as a trend filter, a pullback level and a trailing stop.

### The Kijun-sen as a pullback level

In an uptrend above the cloud, pullbacks often find support at the Kijun-sen, especially when it's flat. A flat Kijun-sen marks a medium-term equilibrium that hasn't moved, and price often returns to it before the trend resumes.

### The setup

1. **Trend:** price above the cloud, a green future cloud, and the Chikou above past price.
2. **Pullback:** price pulls back to a flat or rising Kijun-sen.
3. **Trigger:** a bullish candle at the Kijun-sen, or a lower-timeframe structure break.
4. **Stop:** below the pullback low and the Kijun-sen, plus a buffer.
5. **Target:** the previous high first; trail the remainder along the Kijun-sen.

### A worked long

> **Example:** ETH's 4H chart shows price above a green cloud. It pulls back to a flat Kijun-sen at 3,100, which also lines up with a former resistance zone. A hammer forms with a low of 3,085 and closes at 3,135.
> - Entry: 3,135
> - Stop: 3,060, below the hammer low and the Kijun-sen. Risk: 75.
> - Target 1: the previous high at 3,320. Reward: 185, about 2.5R.
> - Then trail the stop below the Kijun-sen.

### Stretched away from the Kijun-sen

When price moves far from the Kijun-sen, it's stretched away from equilibrium. It often pauses or pulls back towards the line before continuing. This isn't a reason to trade against the trend, but it is a reason not to chase new entries far from the Kijun-sen. It works in the same way as price stretching far from a moving average (Book 16).

### The Kijun-sen as a trailing stop

A close back below the Kijun-sen in an uptrend is a common exit rule. It keeps you in a trend while it holds its medium-term equilibrium and gets you out when that changes. It's simple, objective and easy to test.

> **Practice:** On a daily chart with a clear trend, record every pullback to the Kijun-sen. Mark how many held and how many closed through. Then test the Kijun-sen trailing stop on that trend and compare the result with a fixed 2R target.

## Settings, Timeframes and Crypto

Ichimoku's standard settings are 9, 26 and 52, with a 26-period shift. Their origin matters when you apply them to crypto.

### Where the numbers came from

When Hosoda developed Ichimoku, Japanese markets traded six days a week. Nine periods was a week and a half, 26 was roughly a month of trading days, and 52 roughly two months. The numbers were chosen for that calendar, not discovered as universal constants.

### Crypto trades all week

Crypto markets trade every day, around the clock. Some crypto traders use adjusted settings, such as 10, 30 and 60, or doubled settings such as 20, 60 and 120 with a 30-period shift, to reflect a seven-day week. Others keep the standard settings because so many traders watch them.

### A sensible approach

| Option | Advantage | Disadvantage |
|---|---|---|
| Standard (9, 26, 52) | Widely watched; most material uses it | Built for a different calendar |
| Adjusted (e.g. 10, 30, 60) | Fits a seven-day week | Fewer traders watch the same levels |
| Doubled (e.g. 20, 60, 120) | Smoother; fewer false signals | Slower; later entries |

Start with the standard settings. Change them only if testing on your markets and timeframe shows a clear improvement, and never change them to make the chart in front of you look the way you want.

### Timeframes

Ichimoku was designed for daily charts and works best on higher timeframes: 4H, daily and weekly. On very low timeframes, the cloud and crosses become noisy. If you use it intraday, check the daily Ichimoku first, in the same top-down way as Book 20 describes.

### Combining Ichimoku with other tools

Ichimoku already covers trend, momentum and levels, so adding more indicators of the same kind usually repeats what it says. The tools that add something new measure different things:

| Tool | What it adds | How to combine |
|---|---|---|
| Horizontal support and resistance (Book 13) | Levels the market remembers | Prefer Kijun pullbacks and cloud tests that line up with a horizontal zone |
| Volume (Book 18) | Participation | Require above-average volume on Kumo breakouts |
| ATR (Book 19) | Volatility | Size positions from the distance to the Kijun-sen in ATR terms |
| Divergence (Book 22) | Fading momentum | Treat divergence above a thin cloud as a warning to tighten stops |

Avoid adding moving averages and a second trend oscillator: the Kijun-sen, the cloud and the Tenkan–Kijun cross already do those jobs. A clean Ichimoku chart with volume and a few horizontal levels is easier to read than one with five extra indicators.

> **Practice:** Compare the standard settings with one adjusted set on the same daily crypto chart over a year. Count the Kumo breakouts each produced and how many reached 2R before closing below the Kijun-sen.

## When Ichimoku Fails

Ichimoku is a trend-following system. Like every trend-following tool, it struggles when there's no trend.

### Ranges and thin clouds

In sideways markets, price weaves in and out of a thin cloud, the Tenkan-sen and Kijun-sen cross repeatedly, and the Chikou Span tangles with past price. Every signal fires and most of them fail.

### Late signals

Because Ichimoku is built from midpoints over 26 and 52 periods, its major signals come after a move has started. A Kumo breakout often arrives after a large part of the first leg is already over. This is the cost of confirmation.

### Gaps and sudden events

Large sudden moves, such as news-driven crashes, can take price straight through the cloud and the Kijun-sen without any warning from the indicator. Stops must be placed with this in mind (Book 7).

### Failure patterns

| Failure | What you see | Defence |
|---|---|---|
| Range whipsaw | Price weaving through a thin cloud; frequent crosses | Stand aside while price is inside the cloud |
| Weak cross | Bullish cross below the cloud | Grade crosses by location |
| Late entry | Breakout far from the Kijun-sen | Wait for a retest of the cloud or Kijun-sen |
| Blocked move | Chikou running into past price or cloud | Reduce targets or skip |
| Sudden reversal | News candle through the cloud | Risk-based position size; accept the loss |

### A worked failure

> **Example:** SOL ranges between 140 and 152 for two weeks. The cloud is thin and flat. Price closes above it at 151 and the Tenkan-sen crosses above the Kijun-sen. A trader buys at 151 with a stop at 145.5 below the Kijun-sen (risk 5.5). The Chikou is still tangled in past candles, and relative volume is only 0.8. Price fails at the range high and closes back below the Kijun-sen at 146 two days later. The trader exits for a loss of about 0.9R. A thin cloud, a tangled Chikou and low volume were three warnings that this was a range, not a breakout.

> **Practice:** Find five Ichimoku signals that failed on your practice charts. Classify each using the table above and write down the filter that would have kept you out.

## Common Mistakes and a Practice Plan

Ichimoku rewards traders who read all of its parts together and stay out when they disagree.

### Common mistakes

| Mistake | Better habit |
|---|---|
| Trading every Tenkan–Kijun cross | Grade crosses by their location against the cloud |
| Trading while price is inside the cloud | Wait for price to leave the cloud |
| Ignoring the Chikou Span | Check that it's above past price and free |
| Treating a twist as an entry | Treat it as a warning; wait for price to confirm |
| Chasing breakouts far from the Kijun-sen | Wait for a retest |
| Using Ichimoku on very low timeframes | Use 4H and above, or check the daily first |
| Changing settings to fit one chart | Test settings on a year or more of data |

### A five-point checklist

Before a long trade (reverse everything for a short):

1. Price is above the cloud.
2. The Tenkan-sen is above the Kijun-sen.
3. The Chikou Span is above past price and free of obstacles.
4. The future cloud is green.
5. Price isn't stretched far from the Kijun-sen.

Five out of five is a strong setup. Fewer than four means waiting.

### Ichimoku in your toolkit

| Question | Ichimoku's role |
|---|---|
| What's the trend? | Strong: price relative to the cloud |
| Where's support or resistance? | Strong: the Kijun-sen, cloud edges and flat Span B |
| Is momentum with me? | Useful: Tenkan–Kijun and the Chikou |
| Should I enter now? | Useful with a trigger: crosses, breakouts and Kijun pullbacks |
| Where do I exit? | Useful: a close beyond the Kijun-sen |

### A four-week practice plan

1. **Week 1:** read the daily Ichimoku of three markets every day using the five-point checklist. Don't trade.
2. **Week 2:** grade every Tenkan–Kijun cross and record the results by grade.
3. **Week 3:** trade Kumo breakouts and Kijun pullbacks on the practice account, using the checklist and a trigger.
4. **Week 4:** test the Kijun-sen trailing stop against fixed targets on your trades, and compare the results in R.

> **Key idea:** Ichimoku shows trend, momentum, support and resistance in one view, but its signals only work when its parts agree and a trend exists. When price is inside the cloud, the best Ichimoku trade is usually no trade.

> **Practice:** At the end of the four weeks, write down the setups, settings and checklist score you'll keep using, supported by the results in your journal.
