# Momentum Oscillators

Book 6 introduced RSI and MACD as supporting tools. This book goes much deeper. You'll learn exactly how the main momentum oscillators are calculated, what each one really measures, how their settings change their behaviour, and how to use them for trend filtering, pullback timing and spotting exhaustion, without falling into the "overbought means sell" trap that catches most beginners.

## What Momentum Means

Momentum is the speed of price change. A market can be rising quickly, rising slowly, or rising while slowing down. Price alone shows direction; momentum shows how much force is behind it.

### Why momentum matters

- **Strong momentum** tends to persist in the short term. Moves that start with force often continue further than expected.
- **Fading momentum** often comes before a pause, a pullback or a reversal. A car usually slows before it turns.
- **Momentum shifts** at pullback lows can show when the trend is resuming.

### Measuring momentum directly

The simplest momentum measure compares today's close with the close a set number of candles ago.

**Momentum = Close − Close n candles ago**

**Rate of change (ROC) = (Close − Close n ago) ÷ Close n ago × 100**

> **Example:** BTC closes at 62,000. Ten candles ago it closed at 60,000.
> - Momentum (10) = 62,000 − 60,000 = **2,000**
> - ROC (10) = 2,000 ÷ 60,000 × 100 ≈ **3.33%**
>
> If the next candles show ROC falling to 2.5%, then 1.8%, then 1.1% while price still edges higher, the rise is losing speed.

### What an oscillator is

An **oscillator** is a momentum indicator that moves back and forth within a range or around a centre line. Some are **bounded**, such as RSI and Stochastic (always between 0 and 100). Others are **unbounded**, such as MACD and ROC, which can go as high or low as price moves allow.

| Type | Examples | Strength | Weakness |
|---|---|---|---|
| Bounded | RSI, Stochastic, Williams %R | Easy to compare across markets | Can sit at extremes for long periods |
| Unbounded | MACD, ROC, Momentum | Show the true size of moves | Hard to say what counts as "extreme" |

### Momentum lags too

Oscillators react faster than moving averages, but they're still calculated from past prices. They describe what has happened, usually a little earlier than other indicators do. They don't know what happens next.

> **Key idea:** Momentum tells you how hard the market is pushing. It's most useful for judging the quality of a move, not for predicting where price will turn.

> **Practice:** On the practice chart, calculate the 10-candle rate of change by hand at five points during a trend. Note how ROC behaves near the end of the trend compared with the middle.

## RSI in Depth

The Relative Strength Index, developed by J. Welles Wilder, is the most widely used oscillator. It compares the size of recent gains with the size of recent losses.

### The calculation

1. For each candle, record the **gain** (close up from previous close) or **loss** (close down), with the other set to zero.
2. Average the gains and losses over the period, usually 14 candles.
3. **RS = Average gain ÷ Average loss**
4. **RSI = 100 − 100 ÷ (1 + RS)**

> **Example:** Over 14 candles the average gain is 1.2 and the average loss is 0.8.
> RS = 1.2 ÷ 0.8 = 1.5
> RSI = 100 − 100 ÷ 2.5 = 100 − 40 = **60**

### Wilder's smoothing

After the first value, RSI updates with a smoothed average rather than a fresh 14-candle average:

**New average gain = (Previous average gain × 13 + Current gain) ÷ 14**

> **Example:** The next candle closes up 2.0 (gain 2.0, loss 0).
> - Average gain = (1.2 × 13 + 2.0) ÷ 14 = 17.6 ÷ 14 ≈ 1.257
> - Average loss = (0.8 × 13 + 0) ÷ 14 = 10.4 ÷ 14 ≈ 0.743
> - RS ≈ 1.692, so RSI = 100 − 100 ÷ 2.692 ≈ **62.9**

This smoothing makes RSI change gradually, which is why one big candle rarely sends it from 50 to 90.

### Reading RSI

| RSI reading | What it measures |
|---|---|
| Above 50 | Average gains are larger than average losses |
| Below 50 | Average losses are larger than average gains |
| Above 70 | Gains have heavily outweighed losses recently |
| Below 30 | Losses have heavily outweighed gains recently |

### RSI ranges in trends

One of the most useful RSI ideas is that trends shift its normal range:

| Market | Typical RSI range | Pullbacks usually hold near |
|---|---|---|
| Uptrend | 40 – 80 | 40 – 50 |
| Downtrend | 20 – 60 | 50 – 60 |
| Range | 30 – 70 | Moves through 50 freely |

If RSI in an uptrend has been bouncing from 45 on every pullback, and then a pullback drops it to 28, buyers have lost much more ground than usual. That's a warning even if price structure still looks intact.

### Changing the period

| Period | Behaviour |
|---|---|
| 7–9 | Faster, more extremes, more noise |
| 14 | Standard; most widely watched |
| 21–25 | Slower, fewer extremes, smoother |

> **Practice:** Find an uptrend on the practice chart and record the RSI value at each pullback low. Then find a downtrend and record RSI at each rally high. Do the values fall within the ranges in the table above?

## Overbought and Oversold, Properly Understood

"Overbought" and "oversold" are the most misunderstood words in trading. Correcting this one misunderstanding will save you a lot of losing trades.

### What they really mean

An RSI above 70 means recent gains have been much larger than recent losses. That describes **strength**. It doesn't say the market is too expensive, or that it must fall. In a strong trend, RSI can stay above 70 for weeks while price keeps climbing.

### The classic mistake

> **Example:** BTC breaks out of a long range and RSI rises to 74. A beginner sells short because the market is "overbought". Price keeps rising for another 4,000 points while RSI stays between 68 and 82. The short is stopped out, and the trader tries again at 78, and loses again.

### When extremes are useful

Overbought and oversold readings are more useful in some situations than others:

| Situation | Use of RSI extremes |
|---|---|
| Clear range with flat moving averages | Useful: extremes near range edges can mark turning areas |
| Strong trend | Extremes in the trend direction are a sign of strength, not a signal to fade |
| Pullback within a trend | An oversold reading in an uptrend can mark a buying area |
| Extreme readings at a major higher-timeframe level | Worth noting as a possible exhaustion sign |

### Pullback timing in trends

A more reliable use of extremes is to trade **with** the trend:

- In an uptrend, look for RSI to dip toward 40 (or briefly below) during a pullback, then turn back up.
- In a downtrend, look for RSI to rise toward 60 during a rally, then turn back down.

### Failure swings

Wilder described a pattern called the **failure swing**, which uses RSI's own structure:

1. RSI rises above 70, then falls back.
2. RSI rises again but fails to exceed 70, making a lower peak.
3. RSI then falls below its previous dip.

That last step is the signal. It shows momentum breaking down in RSI's own structure. The bullish version mirrors this below 30. Like all signals, it works best at important price levels and when price structure agrees.

> **Warning:** Never take a trade against a strong trend just because an oscillator reads "overbought" or "oversold". Require price structure to agree first.

> **Practice:** Find five times RSI went above 70 on the practice chart. For each, record whether price was in a range or a trend, and what happened over the next 20 candles. Note how often selling at 70 would have worked.

## The Stochastic Oscillator

The Stochastic oscillator, popularised by George Lane, measures where the current close sits within the recent high-low range. It's faster and more sensitive than RSI.

### The calculation

**%K = (Close − Lowest low of n) ÷ (Highest high of n − Lowest low of n) × 100**

**%D = 3-period simple average of %K**

The usual period is 14, with the slow version smoothing %K before calculating %D.

> **Example:** Over the last 14 candles, BTC's highest high is 62,000 and lowest low is 58,000. The latest close is 61,000.
> %K = (61,000 − 58,000) ÷ (62,000 − 58,000) × 100 = 3,000 ÷ 4,000 × 100 = **75**
> If the last three %K values are 75, 80 and 70, then %D = (75 + 80 + 70) ÷ 3 = **75**.

### What it tells you

A Stochastic of 75 means price closed three-quarters of the way up its recent range. In uptrends, closes tend to be near the top of the range; in downtrends, near the bottom. A Stochastic that stops reaching the top of its range during an uptrend is an early sign that buying pressure is weakening.

### Fast, slow and full

| Version | Construction | Behaviour |
|---|---|---|
| Fast | Raw %K, with %D as its 3-period average | Very sensitive; noisy |
| Slow | Fast %D becomes the new %K, smoothed again | Smoother; most common |
| Full | You choose the period and both smoothing lengths | Flexible |

### Reading signals

- **Above 80 / below 20:** price closing near the top or bottom of its range.
- **%K crossing %D:** a short-term change in momentum.
- **Crosses from extreme zones:** a %K cross below %D from above 80 suggests short-term momentum turning down.

### Using Stochastic in trends

Because Stochastic is fast, it's best suited to timing pullback entries within a trend identified by other tools:

1. Trend confirmed by structure and moving averages (Book 16).
2. In an uptrend, wait for Stochastic to drop below 20 during a pullback.
3. Enter when %K crosses back above %D and price shows a bullish trigger candle.

> **Practice:** Add a slow Stochastic (14, 3, 3) to a practice chart in a clear uptrend. Mark every time it crossed up from below 20. How many marked the end of a pullback?

### Williams %R

Williams %R is closely related to Stochastic but plotted on a scale from 0 to −100:

**%R = (Highest high − Close) ÷ (Highest high − Lowest low) × −100**

> **Example:** Using the same numbers, %R = (62,000 − 61,000) ÷ 4,000 × −100 = **−25**, the same information as a %K of 75.

## MACD in Depth

The Moving Average Convergence Divergence, created by Gerald Appel, measures the gap between two exponential moving averages. It combines trend and momentum in one tool.

### The three components

1. **MACD line** = EMA 12 − EMA 26
2. **Signal line** = EMA 9 of the MACD line
3. **Histogram** = MACD line − Signal line

> **Example:** BTC's EMA 12 is 61,250 and its EMA 26 is 60,800.
> - MACD line = 61,250 − 60,800 = **450**
> - If the signal line is 380, the histogram = 450 − 380 = **70**
>
> The positive MACD shows the short-term average above the long-term average: upward momentum. The positive histogram shows that momentum is still increasing relative to its recent average.

### Reading the zero line

- **MACD above zero:** EMA 12 above EMA 26; momentum leans bullish.
- **MACD below zero:** momentum leans bearish.
- **MACD crossing zero:** the same as the 12/26 EMA crossover.

### The signal line cross

A MACD line crossing above its signal line is a bullish signal; crossing below is bearish. These crosses are frequent and, in ranges, produce many whipsaws. They're more reliable when they happen in the trend direction.

| Signal | Stronger when |
|---|---|
| Bullish cross | Occurs above zero in an uptrend, after a pullback |
| Bearish cross | Occurs below zero in a downtrend, after a rally |
| Any cross near zero in a range | Weak; usually whipsaw |

### The histogram as an early warning

The histogram turns before the signal line cross happens. When the histogram's bars start shrinking after a strong run, momentum is slowing, even while the MACD line is still rising. Many traders watch the histogram for the first sign that a move is tiring.

### MACD is unbounded

Because MACD is measured in price units, a MACD of 450 on BTC isn't comparable with a MACD of 12 on ETH, or even with BTC's MACD from a year ago when prices were different. Compare MACD values only with recent values on the same chart.

> **Practice:** On the practice chart, record the last ten MACD signal-line crosses. Separate them into "with the trend" and "against the trend". Compare the results of each group.

## Reading Momentum Within Trends

Rather than looking for buy and sell signals, the most valuable use of oscillators is to read the **health** of a trend. This chapter shows how.

### Healthy trend momentum

In a healthy uptrend:

- Each push higher comes with RSI reaching similar or higher levels than the previous push.
- Pullbacks hold RSI above 40.
- MACD stays mostly above zero, with the histogram expanding on each new push.

### Weakening trend momentum

Warning signs include:

- New price highs with lower oscillator peaks (divergence, covered in depth in Book 22).
- Pullbacks pushing RSI lower each time: 50, then 42, then 33.
- MACD histogram bars getting smaller on each new push.
- MACD drifting back toward zero while price still rises.

### A momentum health check

| Question | Healthy | Weakening |
|---|---|---|
| Is RSI making new highs with price? | Yes | No |
| Where do pullbacks take RSI? | 40–50 | Below 40 |
| Is the MACD histogram expanding on pushes? | Yes | Shrinking |
| Is MACD above zero? | Yes | Approaching or crossing zero |

### What to do with a weakening reading

Weakening momentum isn't a reason to reverse your position. It's a reason to:

- **Protect profits:** tighten stops or take partial profits.
- **Be selective:** require stronger confirmation before new trend entries.
- **Watch structure:** if a weakening momentum reading is followed by a break of structure, the trend may be ending.

> **Example:** ETH makes three pushes higher in a 4H uptrend. RSI peaks at 78, then 72, then 66, while price makes higher highs each time. The MACD histogram is visibly smaller on each push. A trader who is already long tightens the stop to below the last higher low. Two days later that low breaks and the stop locks in most of the profit.

> **Practice:** For three past trends on the practice chart, fill in the momentum health check at each new push. Note how many pushes before the end of each trend the "weakening" readings appeared.

## Oscillators in Ranges

In sideways markets, oscillators behave very differently, and their classic signals work better.

### Identifying a range first

Use structure (Book 4), flat moving averages (Book 16), and repeated reactions at the same horizontal levels (Book 13) to confirm a range before applying range rules. Never assume a market is ranging simply because an oscillator is at an extreme.

### Range rules for oscillators

1. Mark the range high and low.
2. Near the range low, look for RSI below 30–35, or Stochastic below 20, turning up.
3. Near the range high, look for RSI above 65–70, or Stochastic above 80, turning down.
4. Enter with a trigger candle; stop beyond the range edge; target the middle or the opposite edge.

### Agreement with location

An oversold reading in the middle of a range means little. An oversold reading at the range low, where buyers have defended several times, is far more significant. Location always comes first.

> **Example:** BTC has ranged between 58,000 and 62,000 for three weeks, with flat moving averages. Price drops to 58,150 and RSI reaches 29. A hammer forms with a low of 57,950, and the next candle closes at 58,600 with RSI turning up to 36.
> - Entry: 58,600
> - Stop: 57,700, below the range low and the hammer's low. Risk: 900.
> - Target 1: the range middle at 60,000. Reward: 1,400, about 1.6R.
> - Target 2: near the range high at 61,800. Reward: 3,200, about 3.6R.

### When the range breaks

The biggest risk with range trading using oscillators is the breakout that finally comes. Oscillators will read "overbought" at the very moment a real breakout begins. Always keep your stops beyond the range edges, and never add to a losing range trade.

> **Practice:** Find two clear ranges on the practice chart's history. Apply the range rules and record the results. Then note how the oscillators behaved on the candles where each range finally broke.

## Momentum Across Timeframes

The same oscillator gives different readings on different timeframes. A daily RSI might read 65 while the 1H RSI reads 30. Neither is wrong; they're measuring momentum over different spans of time. Using them together is one of the most effective ways to time entries.

### The higher timeframe sets the direction

Use the higher timeframe's momentum to decide which way you want to trade:

| Higher-timeframe reading | Bias |
|---|---|
| RSI above 50 and rising; MACD above zero | Look for long entries |
| RSI below 50 and falling; MACD below zero | Look for short entries |
| RSI hovering around 50; MACD flat near zero | No strong bias; be selective or stand aside |

### The lower timeframe times the entry

Once the bias is set, use the lower timeframe's oscillator to find pullbacks that are ending. In a higher-timeframe uptrend, a lower-timeframe oversold reading that turns up is a pullback within strength, not a sign of weakness.

> **Example:** BTC's daily RSI is 58 and rising, and the daily MACD is above zero: a bullish bias. On the 1H chart, a pullback drops RSI to 34 as price reaches a 4H support zone. A 1H bullish engulfing candle forms and RSI turns up through 40. The trader buys, with a stop below the 1H pullback low. The lower-timeframe "oversold" reading has become a buying opportunity because the higher timeframe is strong.

### Matching timeframes

A common ratio is four to six times between timeframes:

| Trading timeframe | Higher timeframe for bias |
|---|---|
| 15m | 1H |
| 1H | 4H |
| 4H | Daily |
| Daily | Weekly |

### When timeframes disagree

If the higher timeframe shows weakening momentum (lower RSI peaks, a shrinking MACD histogram) while the lower timeframe gives a buy signal, the trade is fighting fading strength. Reduce size, take profits sooner, or skip it.

> **Practice:** For the next ten setups you see on the practice chart, note the higher-timeframe RSI and MACD state before looking at the trading timeframe. Record which setups agreed with the higher-timeframe bias and compare the results.

## Combining Oscillators Sensibly

With so many oscillators available, it's tempting to use several at once. Usually, that adds clutter rather than information.

### Most oscillators measure the same thing

RSI, Stochastic, Williams %R, ROC and the MACD histogram all respond to the speed of recent price changes. When RSI turns up, Stochastic usually turns up too. Seeing both agree doesn't mean you have two confirmations; you have the same information twice.

| Combination | Value |
|---|---|
| RSI + Stochastic | Low: largely the same information |
| RSI + MACD | Moderate: MACD adds a trend element |
| One oscillator + moving average trend filter | High: different kinds of information |
| One oscillator + horizontal levels and structure | High: momentum plus location |
| One oscillator + volume (Book 18) | High: momentum plus participation |

### A sensible stack

A practical approach is to pick one tool from each category:

1. **Trend:** a moving average or price structure.
2. **Momentum:** one oscillator, such as RSI or MACD.
3. **Location:** horizontal levels, trendlines or Fibonacci.
4. **Trigger:** a candle pattern or lower-timeframe structure break.

### Settings consistency

Choose your oscillator settings in advance and stick to them. Changing RSI from 14 to 9 because the 9 "would have caught that move" is a form of hindsight, and it guarantees the indicator will fit the past and fail in the future.

> **Key idea:** Choose one oscillator and learn it deeply. Knowing exactly how your RSI behaves in trends, pullbacks and ranges on your market is worth more than five indicators you only half understand.

> **Practice:** Remove all but one oscillator from your practice chart for the next two weeks. At the end, write down five specific behaviours you've learned about it on your market and timeframe.

## Building a Momentum Trading Plan

This chapter brings the book together into a tested plan, and lists the common mistakes to avoid.

### An example momentum pullback plan

| Part | Rule |
|---|---|
| Market and timeframe | BTC, 4H chart |
| Trend | Price above a rising SMA 50, with higher highs and higher lows |
| Setup | Pullback with RSI dropping to between 35 and 50 |
| Location | Pullback reaches a support zone, trendline or EMA 20 |
| Trigger | RSI turns up and a bullish candle closes |
| Stop | Below the pullback low, plus a buffer |
| Target | Previous high first; trail the rest |
| Exit warning | Momentum health check shows weakening and structure breaks |

> **Example:** BTC is above a rising SMA 50. A pullback brings RSI down from 71 to 43 as price reaches the EMA 20 at 61,400, which also sits near a former resistance zone. A bullish engulfing candle closes at 61,800, and RSI turns up to 49.
> - Entry: 61,800
> - Stop: 61,200, below the pullback low with a buffer. Risk: 600.
> - Target 1: the previous high at 63,300. Reward: 1,500, or 2.5R.

### Testing the plan

1. Apply the rules to at least 30–50 historical signals on the practice chart.
2. Record entry, stop, exit and result in R for every one, including the ones that look bad.
3. Calculate the win rate, average win, average loss and expectancy.
4. Trade the plan on the practice account in real time for a month before deciding whether to keep it.

### Common mistakes

| Mistake | Better habit |
|---|---|
| Selling because RSI is "overbought" in an uptrend | Use extremes in the trend direction as signs of strength |
| Using three or four oscillators together | Use one, plus different kinds of evidence |
| Treating every cross as a signal | Take crosses only in the trend direction and at a good location |
| Changing settings to fit past moves | Choose settings in advance and keep them |
| Ignoring where price is | Location first, momentum second |
| Comparing MACD values across markets | Compare only with recent values on the same chart |
| Trusting oscillators during a breakout | Respect structure and stops over oscillator readings |

### Oscillators in your toolkit

| Question | Oscillators' role |
|---|---|
| What's the trend? | Supporting: 50-line and normal-range readings |
| Is the trend healthy? | Strong: momentum health check |
| When might a pullback end? | Useful: RSI or Stochastic turning from a pullback zone |
| Should I enter now? | Supporting: candles and structure are the trigger |
| Is a move tiring? | Useful: shrinking histogram and lower RSI peaks |

> **Key idea:** Oscillators are best at describing the quality of a move. Use them to judge strength, time entries within trends and warn of exhaustion, and let price structure make the final call.

> **Practice:** Write your own momentum plan using the table above as a template. Test it on 30 historical signals, and record every result in your practice journal.
