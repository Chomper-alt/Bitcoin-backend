# Moving Average Systems

Moving averages are the most widely used indicators in trading, and among the simplest. They smooth out price so you can see the trend, act as dynamic support and resistance, and form the basis of many complete trading systems. This book explains what a moving average really measures, the differences between the main types, how to choose lengths, and how to build, test and use moving-average systems without fooling yourself.

## What a Moving Average Measures

A moving average is the average price over a fixed number of recent candles, recalculated on each new candle. As old candles drop out and new ones are added, the average "moves" with price.

### A simple calculation

A 5-period simple moving average (SMA) on closing prices adds the last five closes and divides by five.

> **Example:** The last five closes are 100, 102, 104, 103 and 106.
> SMA5 = (100 + 102 + 104 + 103 + 106) ÷ 5 = 515 ÷ 5 = **103**.
> On the next candle, if price closes at 108, the 100 drops out: (102 + 104 + 103 + 106 + 108) ÷ 5 = **104.6**.

### Which price to average

Most averages use the **closing price**, because the close is the price the market settled on for that candle. Some traders use alternatives:

| Source | Calculation | Effect |
|---|---|---|
| Close | Closing price | Standard; most widely watched |
| Typical price | (High + Low + Close) ÷ 3 | Includes the candle's range |
| Median price | (High + Low) ÷ 2 | Ignores where the candle closed |

The differences are usually small. Use the close unless you have a tested reason not to, so that your averages match the ones most other traders are watching.

### Smoothing and lag

Averaging removes noise: single spikes matter less, and the underlying direction becomes clearer. The price of that clarity is **lag**. A moving average always describes the past, and it turns only after price has already turned.

For a simple moving average, the lag is roughly **(n − 1) ÷ 2 candles**, where n is the length:

| Moving average | Approximate lag |
|---|---|
| SMA 10 | 4.5 candles |
| SMA 20 | 9.5 candles |
| SMA 50 | 24.5 candles |
| SMA 200 | 99.5 candles |

### The core trade-off

Every moving-average decision balances two things:

- **Short averages** react quickly but give more false signals.
- **Long averages** give cleaner signals but react slowly, so you enter late and exit late.

There is no length that avoids this trade-off. Choosing an average is choosing which error you prefer.

> **Key idea:** A moving average doesn't predict. It summarises recent price so you can see the trend more clearly, and it always lags.

> **Practice:** Calculate a 5-period SMA by hand for ten consecutive candles on the practice chart. Plot your values and compare how quickly they turn against how quickly price turns.

## The Main Types of Moving Average

There are many kinds of moving average. They differ mainly in how they weight recent prices compared with older ones.

### Simple moving average (SMA)

Every candle in the window has equal weight. It's smooth and easy to understand, but it reacts slowly, and it can jump when a large old candle drops out of the window, even if current price hasn't changed.

### Exponential moving average (EMA)

The EMA gives more weight to recent prices. Each new value moves part of the way toward the latest close:

**EMA today = EMA yesterday + k × (Close − EMA yesterday)**, where **k = 2 ÷ (n + 1)**

| EMA | Multiplier k |
|---|---|
| EMA 9 | 0.2 |
| EMA 20 | ≈ 0.0952 |
| EMA 50 | ≈ 0.0392 |
| EMA 200 | ≈ 0.00995 |

> **Example:** Yesterday's EMA was 103, and price closes at 108.
> - EMA 9: 103 + 0.2 × (108 − 103) = **104**
> - EMA 20: 103 + 0.0952 × 5 ≈ **103.48**
>
> The shorter EMA moves further toward the new price.

### Weighted moving average (WMA)

The WMA weights candles in a straight line: the newest gets weight n, the next n − 1, and so on down to 1.

> **Example:** For the closes 100, 102, 104, 103 and 106, with weights 1 to 5:
> (100×1 + 102×2 + 104×3 + 103×4 + 106×5) ÷ 15 = 1,558 ÷ 15 ≈ **103.87**, compared with the SMA of 103.

### Others you may meet

| Type | Idea | Typical use |
|---|---|---|
| Hull MA | Combines WMAs to cut lag sharply | Fast trend reading; can overshoot |
| Adaptive MAs (e.g. KAMA) | Speeds up in trends, slows in noise | Filtering choppy markets |
| Volume-weighted MA | Weights prices by volume | Showing where most trading occurred |
| Smoothed MA (RMA) | Very slow EMA variant | Used inside indicators like RSI and ATR |

### Which is best?

None is best in all conditions. EMAs are popular for short-term trading because they react faster; SMAs are widely watched on higher timeframes, especially the 50 and 200 daily. The difference between an SMA and EMA of the same length is usually smaller than the difference between two lengths.

> **Practice:** Plot an SMA 20 and an EMA 20 on the same practice chart. Find three turning points and note how many candles each average took to change direction.

## Choosing Lengths

The length of a moving average determines what it measures. Choose lengths to match the trend you're trying to trade, not because a number is popular.

### Common lengths and their roles

| Length | Common role |
|---|---|
| 8–10 | Very short-term momentum; fast trailing stops |
| 20–21 | Short-term trend; pullback entries in strong trends |
| 50 | Medium-term trend; widely watched on daily charts |
| 100 | Intermediate trend |
| 200 | Long-term trend; the most widely watched average |

### Why popular lengths matter

The 50 and 200 daily averages attract attention partly because so many people watch them. Reactions around them can be stronger than their maths alone would suggest, the same self-fulfilling effect seen with Fibonacci levels (Book 15).

### Matching length to your trade

A useful rule is to match the average to the swing you're trading:

- If your trades last a few candles, a 9–20 average reflects the trend you care about.
- If your trades last weeks on a 4H chart, a 50 average or a higher-timeframe 20 is more relevant.

### Avoid optimising lengths

It's tempting to test every length from 5 to 200 and pick the one with the best past results. That almost always produces a number that fitted the past by chance and fails in the future. Choose a small number of sensible lengths, decide in advance, and test those.

> **Warning:** If changing a length from 21 to 23 turns a losing system into a winning one, the system has no real edge. Robust systems work across a range of nearby settings.

> **Practice:** Choose three lengths you'll use for the rest of this book, for example 20, 50 and 200. Write down why each one fits your style of trading.

## Slope and Price Position

The two simplest readings of a moving average are its slope and where price sits relative to it. Together they give a quick, objective view of the trend.

### Slope

| Slope | Interpretation |
|---|---|
| Rising steeply | Strong uptrend |
| Rising gently | Uptrend, moderate strength |
| Flat | No trend; range or transition |
| Falling gently | Downtrend, moderate strength |
| Falling steeply | Strong downtrend |

A flat average is often the most important reading. It warns you that trend-following tools, including moving-average crossovers, are likely to give false signals.

### Price position

- **Price above a rising average:** uptrend conditions.
- **Price below a falling average:** downtrend conditions.
- **Price crossing back and forth across a flat average:** range conditions.

### Distance from the average

How far price has stretched from its average shows how extended a move is.

> **Example:** BTC trades at 66,000 while its EMA 20 is at 62,000. Price is 4,000 ÷ 62,000 ≈ **6.5%** above the average. If moves of this size have usually been followed by pullbacks toward the average on this chart, chasing a new long here carries more risk than usual.

A large distance doesn't mean price must return to the average immediately. In strong trends, price can stay extended for a long time. It does mean new entries have a worse reward-to-risk, because the natural pullback target is far away.

### A three-state filter

Many traders use one average to define what kinds of trades they take:

| State | Rule |
|---|---|
| Price above a rising 50 | Look for longs only |
| Price below a falling 50 | Look for shorts only |
| Average flat, or price crossing it repeatedly | Range tools or no trade |

> **Practice:** Apply the three-state filter to the last three months of a practice chart. Label each period, then check how your past practice trades performed in each state.

## Moving Averages as Dynamic Support and Resistance

In trending markets, price often pulls back to a moving average and resumes the trend. The average acts like a trendline that updates itself.

### Why it happens

Moving averages describe the average recent price, which is close to where many recent buyers (in an uptrend) entered. Pullbacks to that area bring price back to a "fair" recent value, where trend traders are willing to add. And because many traders watch the same averages, orders cluster around them.

### Which average gets respected?

Each trend tends to respect a different average, depending on its pace:

- Very strong trends often hold the EMA 9–20.
- Normal trends hold the 20–50.
- Slower trends pull back to the 50–100.

Watch which average the current trend has respected on its last two or three pullbacks, and focus on that one.

### A pullback entry

1. Trend state: price above a rising average (Chapter 4).
2. Pullback reaches the average that the trend has been respecting.
3. Trigger: a rejection candle, or a lower-timeframe break of structure in the trend direction.
4. Stop: below the pullback low, with a buffer.
5. Target: the previous swing high, or more using a trailing stop.

> **Example:** BTC is above a rising EMA 20 on the 4H chart and has bounced from it twice. The EMA is at 61,400. Price pulls back to a low of 61,380 and closes at 61,700 with a hammer.
> - Entry: 61,700
> - Stop: 61,150, below the low with a buffer. Risk: 550.
> - Target: the previous high at 63,000. Reward: 1,300, about 2.4R.

### Confluence

As with every level, moving averages are stronger when they coincide with other evidence: a horizontal flip zone, a Fibonacci retracement, or a trendline. A pullback to the EMA 20 that also lands on the 50% retracement and a former resistance zone is a far better setup than the EMA alone.

> **Practice:** On the practice chart, find a trend and identify which average it respected. Record the next five pullbacks to that average and the result of the entry plan above, in R.

## Crossover Systems

A crossover occurs when one moving average crosses another, or when price crosses an average. Crossovers are among the oldest and most tested trading signals.

### Common crossovers

| Crossover | Signal |
|---|---|
| Price crosses above an average | Possible start of an uptrend |
| Fast average crosses above slow average | Bullish crossover |
| Fast average crosses below slow average | Bearish crossover |
| 50 crosses above 200 (daily) | Often called a "golden cross" |
| 50 crosses below 200 (daily) | Often called a "death cross" |

### What crossovers do well

Crossover systems catch big trends. Whenever a large, lasting move happens, a crossover system will be in it for much of the move. They're objective, easy to test, and remove much of the emotion from trading.

### What they do badly

In ranges, averages cross back and forth, producing a series of small losses known as **whipsaws**. A typical crossover system loses on most trades and makes its money from a few large winners.

> **Example:** Suppose a test of a crossover system shows a 38% win rate, an average win of 2.6R and an average loss of 1R.
> Expectancy = (0.38 × 2.6) − (0.62 × 1) = 0.988 − 0.62 = **+0.37R per trade.**
> The system is profitable even though it loses on nearly two trades in three. The hard part is following it through long losing streaks.

### Reducing whipsaws

- **Trend filter:** only take crossovers in the direction of a longer average's slope.
- **Confirmation:** require a close beyond the cross, or a second candle to hold.
- **Distance filter:** require the averages to separate by a minimum amount, such as a fraction of the ATR.
- **Range filter:** skip signals when a longer average is flat.

Each filter cuts some losing trades but also delays or removes some winners. Test them; don't assume they help.

### A worked crossover trade

> **Example:** On ETH's 4H chart, the EMA 20 crosses above the EMA 50 while the SMA 200 is rising, so the trend filter agrees. The crossover candle closes at 3,180.
> - Entry: 3,180, on the close of the crossover candle.
> - Stop: 3,080, below the most recent swing low. Risk: 100.
> - Exit rule: close the trade when the EMA 20 crosses back below the EMA 50.
>
> Over the following two weeks ETH trends up. The averages finally cross back down with price at 3,520, giving an exit of 3,520 and a profit of 340, or 3.4R. Notice that the exit came well below the eventual high of about 3,610: crossover systems give back part of every trend in exchange for staying in for most of it.

### The golden and death cross

These are popular in the news, but on their own they're slow signals. By the time a 50 crosses a 200, the trend has often been running for weeks. They're better used as context (the long-term trend state) than as entry signals.

> **Practice:** Mark every EMA 20/50 crossover on six months of a practice chart's history. Record the result of each in R using a fixed stop. Calculate the win rate, average win, average loss and expectancy.

## Ribbons and Multiple Averages

Plotting several averages together shows the structure of a trend at a glance.

### Moving average ribbons

A ribbon is a set of averages with evenly spaced lengths, for example EMA 10, 15, 20, 25, 30, 35, 40 and 45.

| Ribbon appearance | Meaning |
|---|---|
| Fanned out, all sloping the same way, in order | Strong trend |
| Compressing, lines converging | Trend slowing; volatility contracting |
| Tangled, lines crossing each other | No trend |
| Re-expanding in the opposite order | New trend in the opposite direction |

### Ordering

In a healthy uptrend, the averages stack in order, from shortest on top to longest below, and price stays above them. When this order holds, the trend is intact. When the shortest averages start crossing below the longer ones, the trend is losing strength.

### A three-average framework

A simpler alternative to a full ribbon is three averages, for example 20, 50 and 200:

- **All three rising and in order (20 > 50 > 200):** strong uptrend; buy pullbacks.
- **Mixed order:** transition; reduce size or wait.
- **All three falling and in reverse order:** strong downtrend; sell rallies.

### Higher-timeframe averages

An average from a higher timeframe can be shown on a lower one. A daily EMA 20 plotted on a 4H chart is roughly an EMA of 120 candles, since there are six 4H candles in a day. Many traders keep one or two higher-timeframe averages on their trading chart to see the bigger trend without switching charts. Remember that the higher-timeframe value only updates properly when the higher-timeframe candle closes.

### Compression as a warning

When averages squeeze together, volatility has contracted. Contractions are often followed by expansion, but the direction isn't known in advance. Use compression as a signal to watch for a breakout, not as a reason to guess which way it will go.

> **Practice:** Add a 20/50/200 set to the practice chart. For the last three months, label each period as "in order up", "in order down" or "mixed". Compare your practice trade results across the three states.

## Envelopes and Mean Reversion

Not every moving-average approach follows trends. Envelopes and bands use the average as a centre line and look for price stretching too far from it.

### Moving average envelopes

An envelope places lines a fixed percentage above and below an average.

> **Example:** BTC's SMA 20 is at 60,000. With a 3% envelope:
> - Upper line: 60,000 × 1.03 = **61,800**
> - Lower line: 60,000 × 0.97 = **58,200**

In a range, touches of the envelope lines can mark overextension, with a possible return toward the centre.

### Volatility-based bands

A fixed percentage ignores changing volatility. Bands that widen and narrow with volatility, such as Bollinger Bands (based on standard deviation) or Keltner Channels (based on ATR), adapt better. These are covered in detail in the book on volatility.

### Mean reversion versus trend

The same touch of an upper band means different things in different conditions:

| Market state | Touch of the upper band suggests |
|---|---|
| Range, flat average | Overextended; possible return to the average |
| Strong uptrend, rising average | Strength; price can "walk" the band for a long time |

Selling every upper-band touch in a strong uptrend is a common and costly mistake. Use the trend state from Chapter 4 to decide which interpretation applies.

### A mean-reversion setup

1. The average is flat (range conditions).
2. Price closes outside the envelope or band.
3. A reversal candle forms back inside it.
4. Stop beyond the extreme; target the average.

> **Practice:** On a ranging period in the practice chart, test the mean-reversion setup on ten band touches. Then test the same setup during a trending period, and compare the results.

## Building and Testing an MA System

A complete trading system defines every decision in advance. Moving averages are ideal building blocks because their rules are objective.

### The parts of a system

| Part | Example |
|---|---|
| Market and timeframe | BTC, 4H chart |
| Trend filter | Price above a rising SMA 50 for longs |
| Setup | Pullback to the EMA 20 |
| Trigger | Close back above the EMA 20 after touching it |
| Stop | Below the pullback low, plus a buffer |
| Position size | Risk 1% of the account per trade |
| Exit | Trailing stop below the EMA 20, or a close below the SMA 50 |

### Trailing stops with moving averages

A moving average makes a simple, objective trailing stop: stay in the trade while price closes above the average, and exit on the first close below it.

> **Example:** A BTC long is entered at 61,700 with a stop at 61,150 (risk 550). The trade is managed with a trailing exit on a 4H close below the EMA 20.

| Candle | Close | EMA 20 | Action |
|---|---|---|---|
| 1 | 62,300 | 61,500 | Hold |
| 5 | 63,400 | 62,100 | Hold |
| 9 | 64,200 | 63,000 | Hold |
| 12 | 63,600 | 63,450 | Hold; close still above |
| 13 | 63,250 | 63,430 | Exit at 63,250 |

The profit is 1,550, or about 2.8R. A fixed target at the previous high (63,000) would have given about 2.4R; the trailing exit captured a little more because the trend kept going.

Shorter averages keep more of the profit but exit on smaller pullbacks; longer averages give the trade more room but give back more at the end. Test which suits the trends you trade.

### Testing on history

1. **Write the rules down** before looking at results.
2. **Go through the chart candle by candle,** hiding the future, and record every signal the rules produce.
3. **Record each trade in R:** entry, stop, exit and result.
4. **Collect at least 30–50 trades** before drawing any conclusion.
5. **Calculate:** win rate, average win, average loss, expectancy, largest losing streak and largest drawdown.

### Signs of a robust system

- Positive expectancy across different periods (trends, ranges, high and low volatility).
- Similar results with nearby settings, such as EMA 18, 20 or 22.
- Few rules. Every added rule is a chance to fit the past.
- Losing streaks you could realistically sit through.

### From testing to practice

After testing on history, trade the system on the practice account in real time for at least a month. Real-time trading reveals problems that testing hides: hesitation, missed signals, and the temptation to override the rules after a few losses.

> **Warning:** Past results, even good ones, don't guarantee future results. Markets change, and a system that worked well in one period can stop working. Keep tracking its results and be ready to stop using it.

> **Practice:** Build the example system above, or your own version, and test it on 50 historical signals in the practice chart. Calculate all six statistics listed in step 5.

## Common Mistakes and a Practice Plan

Moving averages are simple to plot and easy to misuse. These are the mistakes traders make most often, and a plan to build real skill with them.

### Common mistakes

| Mistake | Better habit |
|---|---|
| Plotting too many averages | Use two or three with clear roles |
| Trading crossovers in ranges | Check the slope of a longer average first |
| Optimising lengths on past data | Choose sensible lengths in advance and test them |
| Treating the average as an exact line | Treat it as a zone; allow a buffer |
| Selling every upper-band touch | Check the trend state first |
| Expecting averages to predict | Remember they lag and describe the past |
| Abandoning a system after a short losing streak | Judge it on 30–50 trades, not five |

### Moving averages in your toolkit

| Question | Moving averages' role |
|---|---|
| What's the trend? | Strong: slope, price position and ordering |
| Where might pullbacks end? | Useful: dynamic support and resistance |
| When should I enter? | Supporting: use candles and structure as the trigger |
| Where should I exit? | Useful: trailing stops below a short average |
| Is the market ranging? | Useful: flat and tangled averages |

### A four-week practice plan

1. **Week 1:** plot your three chosen averages on the practice chart every day. Label the trend state each day without trading it.
2. **Week 2:** trade only pullbacks to the respected average in the direction of the trend state, with confirmation.
3. **Week 3:** test one crossover system on history, recording at least 30 signals.
4. **Week 4:** review your journal. Compare results by trend state, by average and by setup type, and decide which approach to keep.

### What success looks like

By the end of the plan, you should be able to state the trend in one sentence using your averages, know which average the current trend respects, and have tested evidence, not just belief, about whether your moving-average setups have positive expectancy.

> **Key idea:** Moving averages make trend analysis objective. Use them to define the market state and manage trades, let price action trigger entries, and test every rule before trusting it.
