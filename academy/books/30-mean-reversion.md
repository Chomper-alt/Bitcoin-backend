# Mean Reversion

Prices that move too far, too fast often snap back. A sharp sell-off overshoots fair value, panicked sellers run out, and price bounces back towards its average. Mean reversion is the family of strategies that trades these snap-backs: buying when price is stretched far below an average and selling when it's stretched far above. It can produce a high win rate and a steady stream of small gains. It can also produce rare, large losses when a stretched market keeps stretching. This book explains why prices revert, how to measure a stretch, which market conditions to trade it in, three complete setups, and the disciplined risk control that separates professional mean reversion from catching falling knives.

## What Mean Reversion Is

Mean reversion is based on a simple observation: in many conditions, prices oscillate around a central value. When they move far from it, they tend to come back.

### The mean

The **mean** is whatever you use to represent central or fair value:

- A **moving average**, such as the SMA 20 or EMA 20 (Book 16).
- **VWAP** for intraday trading (Book 25).
- The **midpoint of a range** (Book 29).
- The **Kijun-sen**, the Ichimoku equilibrium line (Book 24).

Unlike the fixed edges of a range, most of these move with price. That lets mean reversion work in ranges and, with care, inside trends.

### Two kinds of trader

| Trend follower (Book 26) | Mean reversion trader |
|---|---|
| Buys strength, sells weakness | Buys weakness, sells strength |
| Low win rate, large winners | High win rate, small winners |
| Holds for weeks or months | Holds for hours or days |
| Profits from big, sustained moves | Profits from overreactions that fade |
| Suffers in ranges | Suffers in strong trends |

The two approaches profit in opposite conditions, which is why some traders use both and switch between them depending on the market regime.

### The profile of a mean reversion strategy

Mean reversion strategies often win 60% to 75% of their trades, but the average loss is usually larger than the average win. This is called **negative skew**: many small gains and occasional large losses.

> **Example:** A strategy wins 70% of its trades with an average win of 0.6R, and loses 30% with an average loss of 1R.
> - Expectancy = (0.70 × 0.6) − (0.30 × 1) = 0.42 − 0.30 = **0.12R per trade.**
> - It's profitable, but thin. A few unusually large losses, from stops gapped through or rules broken, can erase months of small gains.

> **Key idea:** Mean reversion offers frequent small wins in exchange for exposure to rare large losses. Everything in this book is about collecting the first while limiting the second.

> **Practice:** On a 4H practice chart, add the SMA 20. Find ten occasions when price moved far from it. Record how many times price returned to the average within ten candles.

## Why Prices Revert

A strategy is more trustworthy when you understand why its edge exists.

### Overreaction

Traders react emotionally to news and to price itself (Book 8). Fear causes selling beyond what the information justifies, and greed causes buying beyond it. Once the emotional selling or buying is exhausted, price drifts back.

### Liquidity and forced flows

Many short-term extremes are caused by forced trading: stop-losses being triggered, leveraged positions being liquidated, or large orders being executed quickly. These flows push price far for a short time. When they end, there's no one left to keep pushing, and price returns towards where willing buyers and sellers meet.

### Market makers and arbitrage

Market makers and arbitrage traders profit by providing liquidity when others need it urgently. They buy when forced sellers push price down and sell when forced buyers push it up, which pulls price back towards fair value.

### Mean reversion in crypto

Crypto markets have features that create both opportunities and dangers for mean reversion. Leveraged futures trading means liquidation cascades are common: sharp moves that overshoot and then recover once forced selling or buying ends. That creates frequent stretches to trade. But the same leverage means some cascades keep going far longer than seems reasonable, and crypto markets can also react violently to news at any hour, including weekends. Mean reversion in crypto needs smaller position sizes and more respect for stops than the same strategy might in slower markets.

### When reversion doesn't happen

Prices don't revert when the move reflects a **real change in value**: important news, a change in the trend, or the start of a new regime. In those cases, the "stretch" is the beginning of a move, not an overreaction. Mean reversion strategies lose most of their money in exactly these moments.

| Situation | Likely to revert? |
|---|---|
| Sharp drop on no news in a range | Often |
| Liquidation cascade that's clearly exhausted | Often |
| Pullback within a strong uptrend | Often, towards the trend |
| Breakout from a long range | Rarely |
| Major news that changes value | Rarely |
| Start of a new trend | Rarely |

> **Practice:** Find five sharp moves on your practice chart. For each, note whether there was news behind it and whether price reverted. Record any pattern you see.

## Measuring the Stretch

To trade mean reversion, you need an objective way to say when price is "far" from the mean.

### Distance in ATR

Measure the distance between price and the moving average in units of ATR (Book 19). A close 2.5 ATR below the EMA 20 is stretched in almost any market, because the measure adapts to volatility.

### Bollinger Bands and the z-score

Bollinger Bands are drawn two standard deviations above and below the SMA 20. The **z-score** measures how many standard deviations price is from the average:

**z-score = (price − SMA 20) ÷ standard deviation**

A close at the lower band has a z-score of −2. A close beyond it, such as −2.5, is unusually stretched.

> **Example:** ETH's 4H SMA 20 is 3,100 and its standard deviation is 50. The lower Bollinger Band is at 3,000. A candle closes at 2,985. Its z-score is (2,985 − 3,100) ÷ 50 = −2.3: a significant stretch below the mean.

### Short-term RSI

A very short RSI, such as **RSI (2)**, reaches extremes often and is widely used for mean reversion. Readings below 10 signal a short-term oversold condition; readings above 90, overbought. Unlike RSI (14), which can stay extreme for long periods in trends, RSI (2) resets quickly.

### Consecutive closes

A simple measure: three or more consecutive down closes, or a close at the lowest point of the last several candles, signals a short-term stretch.

### VWAP bands

Intraday, standard deviation bands around VWAP measure the stretch from the session's average price (Book 25). A move beyond the second band on a range day is a classic intraday mean reversion signal.

### Comparing measures

| Measure | Signal | Best for |
|---|---|---|
| ATR distance from EMA 20 | 2–3 ATR away | Any timeframe; adapts to volatility |
| Bollinger z-score | Beyond ±2 | Ranges; swing trading |
| RSI (2) | Below 10 or above 90 | Daily pullbacks in trends |
| Consecutive closes | 3+ in one direction | Simple daily systems |
| VWAP bands | Beyond the second band | Intraday range days |

Choose one main measure and stick with it. Several stretch indicators usually say the same thing in different ways.

> **Practice:** Add Bollinger Bands and RSI (2) to a daily chart. Record every close beyond a band and every RSI (2) reading below 10 or above 90 over three months. Compare how often each was followed by a move back to the SMA 20.

## The Regime Filter

The single most important rule in mean reversion is when **not** to trade it. A stretch in a strong trend is often the start of a bigger move, not an overreaction.

### Trading with the larger trend

The most robust form of mean reversion buys short-term stretches **in the direction of the long-term trend**: buying oversold dips in an uptrend, and selling overbought rallies in a downtrend.

- **Uptrend filter:** price above the SMA 200 on the daily chart. Only take long mean reversion trades.
- **Downtrend filter:** price below the SMA 200. Only take short trades, or none.

This turns mean reversion into a type of pullback trading (Book 27), entered at short-term extremes rather than at support zones.

### Trading ranges

In a confirmed range (Book 29), mean reversion can be traded in both directions, using the range midpoint or a moving average as the target.

### When to stand aside

| Condition | Why |
|---|---|
| Price far beyond the SMA 200 and accelerating | A strong trend can keep stretching |
| Breakout from a long range | The stretch is the start of a move |
| Major scheduled news within hours | The move may reflect real new information |
| Volatility suddenly much higher than normal | Stretches go further; stops are hit by noise |
| Several consecutive stretches with no reversion | The regime has changed |

### Walking the band

In strong trends, price can ride along the outer Bollinger Band for many candles: a "walk" along the band. Each close beyond the band looks like a stretch, but it's actually a sign of strength. Mean reversion traders who fade a walking band take loss after loss.

> **Example:** SOL breaks out of a two-month range and closes above the upper Bollinger Band for six consecutive 4H candles, rising from 150 to 178. RSI (2) stays above 90 throughout. A mean reversion trader shorting each close above the band would have been stopped out repeatedly. The range breakout and the walk along the band were both signs to stand aside.

> **Practice:** Mark the SMA 200 on three daily charts. Count how many RSI (2) oversold signals occurred above and below it over two years, and compare what happened after each group.

## Entries

Entering a mean reversion trade means buying while price is falling or selling while it's rising. How you time it matters.

### Entering at the stretch

The simplest method enters at the close of the stretched candle: for example, buying when RSI (2) closes below 10 above the SMA 200. It gives the best price but no evidence that the move has stopped.

### Entering on a turn

A safer method waits for the first sign of reversal:

- **Close back inside the Bollinger Band** after a close beyond it.
- **A reversal candle**, such as a hammer or bullish engulfing (Book 5).
- **A close above the previous candle's high**, showing that buyers have returned.

This sacrifices some of the move but avoids many entries in moves that keep stretching.

### Scaling in

Some mean reversion traders split their position: one part at the first stretch, another if price stretches further. This can improve the average entry, but it also increases risk exactly when the trade is going wrong. If you scale in, decide the **total maximum risk** before the first entry, place one stop for the combined position, and never add beyond that plan.

### Averaging down without a plan

Adding to a losing position because "it has to come back" is the most dangerous habit in mean reversion. It turns a normal loss into a catastrophic one. Planned scaling within a fixed total risk is a method; unplanned averaging down is hope.

| Entry | Price | Reliability | Risk of chasing a falling market |
|---|---|---|---|
| At the stretch close | Best | Lowest | Highest |
| On a turn | Moderate | Higher | Lower |
| Planned scaling | Average | Moderate | Controlled by total risk |
| Unplanned averaging down | Worst outcome when wrong | Low | Unlimited |

> **Practice:** For twenty historical stretches, compare the result of entering at the stretch close with entering on a close back inside the band. Record the result in R for each.

## Exits: Target the Mean

Mean reversion trades have a natural target: the mean itself. The edge comes from the return to average, not from a new trend.

### Exit at the mean

Close the trade when price returns to the moving average, VWAP or range midpoint you measured the stretch from. Holding beyond it turns a mean reversion trade into a trend trade, with a different edge and different risks.

### Indicator exits

Some systems exit on an indicator rather than a price:

- Close above the **SMA 5** for a daily RSI (2) long.
- RSI (2) rises above **50** or **70**.
- The z-score returns to **0**.

These exits are often quick, which keeps the holding period short.

### Time exits

Mean reversion should happen relatively quickly. If it hasn't after a set number of candles, the reason for the trade is weakening. Many systems close any position that hasn't reached its target within five to ten candles.

### Why targets are small

Because the target is the mean, the reward is usually small compared with the stop. That's the reason for the high win rate and the negative skew. Accept it as the nature of the strategy, and focus on keeping losses within plan.

> **Practice:** Apply three exits, the mean, an RSI (2) above 70 and a five-candle time exit, to the same twenty stretches. Compare the win rate, average win and total result of each.

## Stops

Stops are the hardest part of mean reversion. A tight stop gets hit by the very volatility you're trying to trade. A wide stop, or no stop, risks the rare large loss that defines negative skew.

### The dilemma

| Stop | Effect |
|---|---|
| Tight (just beyond the extreme) | Many small losses; lower win rate; cuts the edge |
| Moderate (1–1.5 ATR beyond the extreme) | Balanced; common choice |
| Wide (3+ ATR or no stop) | High win rate; rare, very large losses |

Testing often shows that wider stops, or no stops, give better historical results for mean reversion. That's a trap. A history of a few years may not contain the one extreme event that would have destroyed the account. Always use a stop that limits a single loss to your planned risk.

### Where to place it

- **Beyond the stretch extreme**, plus a buffer of around 0.5 to 1 ATR.
- **At a fixed ATR distance** from entry, such as 2.5 ATR for daily systems.
- **Below a structural level**, such as the range floor or a major swing low.

### Size from the stop

As always, position size comes from the distance to the stop and your risk per trade (Book 7). Wide stops mean small positions. Many mean reversion traders also risk less per trade, for example 0.5%, to reduce the damage from the inevitable large loss.

### Gaps and fast markets

Stops can't protect you from every move. In fast crypto sell-offs or exchange outages, price can jump through a stop. Avoid heavy leverage in mean reversion trades: a leveraged position that's averaging down into a liquidation cascade is how traders lose entire accounts.

> **Practice:** For your twenty stretches, test a stop just beyond the extreme, 1 ATR beyond it, and 2.5 ATR from entry. Record the win rate, the largest single loss and the total result for each.

## Three Mean Reversion Setups

### Setup 1: Bollinger re-entry in a range

For confirmed ranges on the 4H or daily chart.

1. **Regime:** a confirmed range with flat Bollinger Bands.
2. **Stretch:** a candle closes beyond the band.
3. **Trigger:** the next candle closes back inside.
4. **Stop:** beyond the stretch extreme with a buffer.
5. **Target:** the SMA 20, the middle band.

> **Example:** ETH is in a range on the 4H chart, with the SMA 20 at 3,100 and the lower band at 3,000. A candle closes at 2,985 with a low of 2,960. The next candle closes back inside at 3,015.
> - Entry: 3,015
> - Stop: 2,945, below the extreme with a buffer. Risk: 70.
> - Target: the SMA 20 at 3,100. Reward: 85, about 1.2R.

### Setup 2: RSI (2) dip in an uptrend

For daily charts in established uptrends.

1. **Regime:** daily close above the SMA 200.
2. **Stretch:** RSI (2) closes below 10.
3. **Entry:** at the close.
4. **Stop:** 2.5 ATR below the entry.
5. **Exit:** the first close above the SMA 5, or after ten days.

> **Example:** BTC is above its SMA 200. After three down days, RSI (2) closes at 4 and BTC closes at 61,200. The daily ATR is 1,600.
> - Entry: 61,200
> - Stop: 61,200 − 4,000 = 57,200. Risk: 4,000.
> - Three days later, BTC closes at 63,100, above the SMA 5. Exit for a gain of 1,900, about 0.5R.
>
> A gain of half the risk is typical for this setup. Its results depend on a high win rate, which is why the stop and the trend filter matter so much.

### Setup 3: VWAP band fade on range days

For intraday trading on 5m or 15m charts.

1. **Regime:** a range day: price has crossed VWAP several times and the higher timeframe is sideways (Book 25).
2. **Stretch:** price moves beyond the second standard deviation band.
3. **Trigger:** a reversal candle with volume fading on the push.
4. **Stop:** beyond the stretch extreme.
5. **Target:** VWAP.

> **Example:** BTC is on a range day with VWAP at 60,400 and the upper second band at 61,300. Price spikes to 61,450 on fading volume, then a 15m bearish engulfing candle closes at 61,250.
> - Entry (short): 61,250
> - Stop: 61,600, above the spike with a buffer. Risk: 350.
> - Target: VWAP at 60,400. Reward: 850, about 2.4R.

### Testing the setups honestly

Mean reversion tests are particularly easy to flatter. Three habits keep them honest:

- **Include costs.** Short holding periods and small targets mean fees and spreads take a large share of each win.
- **Include the bad periods.** Make sure your test period contains at least one strong trend and one sharp crash, because those are where mean reversion loses most.
- **Test with the stop you'll really use.** Results without stops, or with stops you'd never actually tolerate, tell you nothing about live trading.

### Comparing the setups

| Setup | Timeframe | Typical win rate | Typical win size | Main risk |
|---|---|---|---|---|
| Bollinger re-entry | 4H–daily | Moderate to high | About 1R | The range breaks |
| RSI (2) in uptrend | Daily | High | Under 1R | Trend ends during the trade |
| VWAP band fade | Intraday | Moderate | 1–2R | A trend day, not a range day |

> **Practice:** Test each setup on at least twenty historical examples. Record the win rate, average win, average loss and expectancy for each.

## When Mean Reversion Fails

Mean reversion fails in predictable ways. The goal is to keep those failures within your planned risk.

### Failure patterns

| Failure | What happens | Defence |
|---|---|---|
| Trend start | The stretch is the first leg of a new trend | Regime filter; stand aside after range breakouts |
| Walking the band | Price keeps closing beyond the band | Wait for a close back inside |
| News shock | Value has really changed | Avoid trades around major news |
| Liquidation cascade | Forced selling continues far beyond normal | Small size; no heavy leverage; firm stops |
| Averaging down | A normal loss becomes a disaster | Fixed total risk; no unplanned adds |
| Moving the stop | A small loss becomes a large one | Stops never move further away |

### A worked failure

> **Example:** BTC is above its SMA 200 when a surprise regulatory announcement triggers a sharp sell-off. RSI (2) closes at 3 at 58,700, and a trader buys with a 2.5 ATR stop at 54,700 (risk 4,000). The next day, BTC falls further. The trader, sure it "has to bounce", buys again at 56,500 and moves the stop to 52,000 to give the trade room. BTC keeps falling and hits the new stop at 52,000. The first position loses 6,700 and the second 4,500: a total of 11,200, or about 2.8R on the original risk of 4,000, instead of the planned 1R. Two rules were broken: trading into a major news event, and adding to a losing position outside the plan. Following them would have limited the loss to 1R, or avoided the trade entirely.

### Accept the losing trades

Even with perfect discipline, mean reversion will produce losing streaks during trending periods. Your job is to keep each loss at 1R or less and to notice when the regime has changed. A run of three or four consecutive mean reversion losses is a signal to check whether the market has started trending. If it has, pause the strategy until your regime filter says conditions have returned, rather than forcing trades the market isn't offering.

> **Practice:** Review every mean reversion loss from your testing. Classify each one using the failure table, and write down the rule that would have prevented it or limited it to 1R.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Fading strong trends | Use a regime filter; trade with the larger trend |
| Entering every stretch without a trigger | Wait for a close back inside or a reversal candle |
| No stop, or a stop moved further away | A fixed stop that limits each loss to plan |
| Averaging down without a plan | Fix total risk before the first entry |
| Holding past the mean for a bigger win | Exit at the mean; it's the edge |
| Heavy leverage | Small size; mean reversion's losses are rare but large |
| Trading through major news | Stand aside around scheduled events |
| Trusting tests with no stops | Test with real stops and include extreme periods |

### Mean reversion in your toolkit

| Question | The mean reversion trader's answer |
|---|---|
| Is this market reverting or trending? | Regime filter: SMA 200, range checks |
| How stretched is it? | One objective measure: ATR distance, z-score or RSI (2) |
| When do I enter? | At the stretch with a plan, or on a turn |
| Where do I exit? | At the mean, or after a time limit |
| Where am I wrong? | A fixed stop beyond the extreme |

### A four-week practice plan

1. **Week 1:** choose one stretch measure and one regime filter. Mark every signal on two years of historical data. Don't trade.
2. **Week 2:** test one setup on those signals with fixed stops and exits. Calculate win rate, average win, average loss and expectancy.
3. **Week 3:** trade the setup on the practice account, with every trade's maximum risk fixed before entry.
4. **Week 4:** review every loss, check whether the regime filter was respected, and compare the live practice results with your test.

> **Key idea:** Mean reversion buys fear and sells greed, but only in the right regime and with fixed risk. It wins often and loses rarely, so its long-term result depends almost entirely on keeping those rare losses small.

> **Practice:** At the end of the four weeks, write down your stretch measure, regime filter, setup and stop rule, and the largest single loss you'd accept, supported by the results in your journal.
