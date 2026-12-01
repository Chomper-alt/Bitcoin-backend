# Technical Indicators

Indicators are calculations based on price and volume, drawn on or beneath the chart. They can make trends, momentum and volatility easier to see, but they can also bury a chart in conflicting signals. This book teaches the handful of indicators that most professional traders actually use, what each one measures, how to read it, its weaknesses, and how to combine them sensibly with the structure skills from Books 4 and 5.

## What Indicators Are (and Aren't)

Every indicator is a formula applied to past prices (and sometimes volume). That has two important consequences.

### Indicators contain no new information

An indicator can't know anything the price doesn't already show. It simply rearranges price data to highlight something: the average, the speed of change, the range. That can be very helpful, but it means an indicator is never a substitute for reading the chart itself.

### Most indicators lag

Because they're calculated from past prices, most indicators react *after* price moves. A moving average turns up after price has already risen. This lag is the price you pay for smoothing out noise. The smoother the indicator, the more it lags.

| Type | Measures | Examples | Typical use |
|---|---|---|---|
| Trend | Direction and slope | Moving averages | Is the market trending, and which way? |
| Momentum | Speed of price change | RSI, MACD | Is a move strengthening or tiring? |
| Volatility | Size of price swings | Bollinger Bands, ATR | How far does price normally move? |
| Volume | Participation | Volume bars, OBV | Is there conviction behind the move? |

### What indicators are good for

- **Confirming** what structure already suggests ("the trend is up, and price is above the rising moving average").
- **Filtering** trades ("only take longs when the RSI is above 50").
- **Measuring** volatility to size stops and positions (ATR).
- **Highlighting** possible exhaustion ("momentum is weakening while price makes a new high").

### What indicators are bad for

- Generating trades on their own, in isolation from structure and levels.
- Predicting exact turning points.
- Working equally well in every market condition. Trend tools fail in ranges; range tools fail in trends.

> **Key idea:** Use indicators as supporting witnesses, not as the judge. Price and structure come first; indicators help you confirm, filter and measure.

## Moving Averages

The moving average is the most widely used indicator in the world, and the simplest. It's an excellent first tool to master.

### Simple moving average (SMA)

An SMA is the average closing price over a set number of periods. A 20-period SMA on a 1H chart is the average close of the last 20 hours. Each new candle adds the newest close and drops the oldest.

### Exponential moving average (EMA)

An EMA gives more weight to recent prices, so it reacts faster than an SMA of the same length. The demo chart on this platform shows a **9-period EMA**, a fast EMA commonly used for short-term momentum.

| Average | Reacts | Smoothness | Common lengths |
|---|---|---|---|
| Short EMA | Fast | Noisy | 9, 12, 20 |
| Medium | Moderate | Balanced | 20, 50 |
| Long SMA | Slow | Smooth | 100, 200 |

### Reading moving averages

1. **Direction:** a rising average suggests an uptrend; a falling one, a downtrend; a flat one, a range.
2. **Price position:** price consistently above a rising average shows buyers in control.
3. **Slope:** a steep slope shows a strong trend; a flattening slope shows a weakening one.
4. **Distance:** when price stretches far from its average, it often snaps back toward it.

### Moving averages as dynamic support and resistance

In trends, price often pulls back to a moving average and bounces. In a strong uptrend, a 20 EMA may act like a rising floor. This doesn't happen at an exact price, so treat the average as a zone, just like a horizontal level.

### Crossovers

When a faster average crosses above a slower one (for example the 20 above the 50), it's called a **bullish crossover**; the opposite is a **bearish crossover**. Crossovers confirm a change in trend, but they lag, and in ranging markets they produce many whipsaws: crossing back and forth with no follow-through.

> **Example:** On the 1H chart, BTC has been making higher highs and higher lows, and the 9 EMA is sloping up with price above it. Price pulls back, briefly touches the EMA near 60,250 with a long lower wick, and closes back above it. Structure, the moving average and a rejection candle all point the same way: a reasonable long setup with a stop below the pullback low.

> **Practice:** Turn on the EMA 9 on the demo chart and watch the 15m timeframe. Count how many times price touched the EMA and bounced during a trend, and how many times it cut straight through during a range. Moving averages are trend tools; notice where they stop working.

## RSI and Momentum

The Relative Strength Index (RSI) measures the speed and size of recent price changes. It's shown in its own panel below the demo chart.

### How RSI works

RSI compares the average size of up-moves to the average size of down-moves over a period, usually **14**. The result is a number between 0 and 100.

- Near **100**: recent moves have been mostly up and strong.
- Near **0**: recent moves have been mostly down and strong.
- Around **50**: up-moves and down-moves have been roughly balanced.

### Overbought and oversold

Traditionally, an RSI above **70** is called overbought and below **30** oversold. Beginners often read this as "sell above 70, buy below 30". That's dangerous. In a strong trend, RSI can stay above 70 for a long time while price keeps rising. Overbought means "strong", not "about to fall".

### Better ways to use RSI

1. **Trend filter:** In uptrends, RSI tends to stay roughly between 40 and 80; in downtrends, roughly between 20 and 60. An RSI that holds above 40–50 on pullbacks confirms buyers are still in control.
2. **The 50 line:** RSI above 50 means momentum leans bullish; below 50, bearish. A simple filter is to take only longs above 50 and shorts below 50.
3. **Divergence:** when price makes a new high but RSI makes a *lower* high, momentum is weakening even though price is still rising. This is **bearish divergence**. The opposite at lows is **bullish divergence**.

### Using divergence carefully

Divergence is a warning, not a signal. Price can show divergence several times in a row while continuing to trend. Treat divergence as a reason to tighten stops, take some profit, or watch closely for a structure break, not as a reason to trade against the trend on its own.

| RSI behaviour | What it suggests |
|---|---|
| Stays 40–80 | Uptrend momentum intact |
| Stays 20–60 | Downtrend momentum intact |
| Crosses above 50 | Momentum turning up |
| Price higher high, RSI lower high | Bearish divergence: upside momentum fading |
| Price lower low, RSI higher low | Bullish divergence: downside momentum fading |
| Above 70 for a long time | Strong uptrend, not automatically a sell |

> **Practice:** On the demo chart, find two examples of divergence on the 15m view. For each, note whether price actually reversed, paused, or kept going. Then check whether structure broke (Book 4) before any reversal began.

## MACD

The Moving Average Convergence Divergence (MACD) combines trend and momentum in one indicator. It isn't on the demo chart, but you'll see it on almost every other charting platform, so it's worth understanding.

### How MACD is built

With the common settings 12, 26 and 9:

1. **MACD line:** the 12-period EMA minus the 26-period EMA.
2. **Signal line:** a 9-period EMA of the MACD line.
3. **Histogram:** the MACD line minus the signal line, drawn as bars.

### Reading MACD

- **Above zero:** the shorter average is above the longer one, so the trend leans up. **Below zero:** it leans down.
- **MACD crossing above the signal line:** momentum turning up. **Crossing below:** momentum turning down.
- **Histogram growing:** momentum increasing. **Histogram shrinking:** momentum fading, even if price is still moving.
- **Divergence:** like RSI, MACD making lower highs while price makes higher highs warns of fading momentum.

### Strengths and weaknesses

MACD is good at showing the *rhythm* of a trend: impulses and pullbacks appear as the histogram expanding and contracting. Like all moving-average tools, it lags and whipsaws in ranges. Signal-line crossovers near the zero line in a sideways market are especially unreliable.

> **Key idea:** RSI and MACD measure similar things in different ways. Using both rarely adds much. Pick one momentum indicator and learn it deeply.

## Bollinger Bands and Volatility

Bollinger Bands show how far price is stretching relative to its recent average, and whether volatility is expanding or contracting.

### How they're built

Standard settings:

- **Middle band:** a 20-period simple moving average.
- **Upper band:** the middle band plus 2 standard deviations.
- **Lower band:** the middle band minus 2 standard deviations.

Standard deviation measures how spread out recent prices are. When prices swing widely, the bands widen; when prices are calm, they narrow.

### Reading the bands

- **The squeeze:** when the bands become very narrow, volatility is unusually low. Low volatility tends to be followed by higher volatility, so a squeeze often comes before a significant breakout. It doesn't tell you the direction.
- **Riding the band:** in strong trends, price can "walk" along the upper (or lower) band for a long time. As with RSI, touching the band means strength, not automatically reversal.
- **Mean reversion in ranges:** in sideways markets, price touching the outer bands and turning back toward the middle is common, and range traders use this.
- **The middle band** often acts as dynamic support in uptrends and resistance in downtrends.

| Band behaviour | Market condition | Possible approach |
|---|---|---|
| Very narrow bands | Low volatility, building energy | Prepare for a breakout; wait for the direction |
| Price walking upper band | Strong uptrend | Buy pullbacks to the middle band |
| Price bouncing between bands, flat middle | Range | Fade the outer bands with confirmation |
| Bands widening sharply | Volatility expanding | Reduce size; expect bigger swings |

> **Warning:** Selling every touch of the upper band in a strong uptrend is a classic way to lose money. Always check the trend first.

## ATR and Using Volatility for Stops

The Average True Range (ATR) is one of the most practical indicators for risk management, even though it gives no buy or sell signals at all.

### What ATR measures

ATR measures the average size of each candle's full range, including any gap from the previous close, over a set number of periods, usually **14**. If the 1H ATR of BTC is 300, then a typical hourly candle recently covered about 300 points from high to low.

ATR says nothing about direction. It only tells you how much the market is moving.

### Why ATR matters

1. **Stop placement:** a stop placed closer than about one ATR from your entry is likely to be hit by ordinary noise. Many traders place stops 1.5–2 ATR away, or beyond a structure level *plus* a fraction of ATR as a buffer.
2. **Position sizing:** when ATR is high, your stops need to be wider, so your position must be smaller to keep the same risk. Book 7 shows the formula.
3. **Targets:** if the daily ATR is 2,000 points, expecting a 6,000-point move in one day is unrealistic.
4. **Changing conditions:** a rising ATR warns that the market is becoming more volatile.

> **Example:** You plan a long on BTC at 60,000 with a support level at 59,700. The 1H ATR is 400. A stop at 59,680, just under the level, is only 320 points away, less than one ATR, so ordinary noise could easily hit it. A better stop might be 59,500 (below the level plus a buffer). Because your stop is now 500 points away, you reduce your position size so that the money at risk stays the same.

### Estimating ATR without the indicator

The demo chart doesn't plot ATR, but you can estimate it: look at the last 14 candles on your trading timeframe, estimate each one's high-to-low size, and average them. Even a rough figure is far better than none.

> **Practice:** Estimate the ATR of BTC/USDT on the demo chart's 15m and 1H views. Then look at your last five demo trades. Were your stops inside one ATR? If so, how many were stopped out before the move you expected happened anyway?

## Combining Indicators Without Clutter

With these tools in hand, the challenge is to use them together without drowning in signals.

### One from each family

Indicators from the same family tell you the same thing in slightly different ways. RSI, Stochastic and MACD are all momentum tools; using three of them is like asking the same witness three times. A clean combination uses at most one tool from each family:

| Family | Choose one | Purpose |
|---|---|---|
| Trend | 20 or 50 EMA (or the platform's 9 EMA for short-term trading) | Direction and dynamic levels |
| Momentum | RSI 14 | Strength, divergence, the 50 filter |
| Volatility | ATR 14 | Stop distance and position size |
| Participation | Volume | Conviction behind moves |

### A sample framework

Here's how the pieces can fit together with structure:

1. **Structure (Book 4):** the 1H chart is making higher highs and higher lows.
2. **Trend filter:** price is above a rising moving average.
3. **Location:** price has pulled back to a support zone or the moving average.
4. **Momentum:** RSI held above 40 during the pullback and is turning up.
5. **Trigger (Book 5):** a bullish engulfing or hammer forms at the zone.
6. **Risk:** stop below the pullback low with an ATR buffer; size adjusted accordingly.
7. **Target:** the previous high or a 2:1 reward-to-risk, whichever is closer.

Every element has a single job. No element contradicts another.

### Signs your chart is overloaded

- You regularly find one indicator saying "buy" while another says "sell".
- You add a new indicator after each losing trade.
- You can't explain in one sentence what each indicator is for.
- You spend more time looking at indicator panels than at price.

### Don't optimise endlessly

It's tempting to keep changing indicator settings (a 13 EMA instead of 9, RSI 11 instead of 14) until past trades look perfect. Settings tuned to fit the past rarely work in the future. Standard settings are standard because many traders watch them, which is part of why they work at all.

> **Key idea:** A simple, consistent set of tools that you understand deeply beats a complicated system you only half understand.

> **Practice:** Design your own "chart template": one trend tool, one momentum tool, volume, and your ATR estimate. Write down in one sentence what each tool is for. Use exactly this template for every demo trade over the next two weeks, without changing anything, and note whether it helps you make clearer decisions.
