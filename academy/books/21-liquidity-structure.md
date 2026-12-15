# Market Structure and Liquidity

Book 4 introduced market structure: the pattern of swing highs and lows that defines a trend. This book takes structure further, and adds the idea of liquidity: where orders are resting, why price is so often drawn toward obvious highs and lows, and how stop runs and sweeps happen. These ideas help explain many of the false breakouts and sudden reversals that frustrate traders, and they'll change where you place your own stops. They're also surrounded by a lot of exaggerated claims online, so this book explains them plainly, with their limits.

## Structure Revisited: Swings and Their Hierarchy

Structure is the sequence of swing highs and swing lows. In an uptrend, price makes higher highs and higher lows; in a downtrend, lower highs and lower lows. But not every swing is equally important.

### Major and minor swings

- **Major swings** are the significant turning points that define the trend on your chosen timeframe. They're clear at a glance.
- **Minor swings** are the smaller wiggles within a leg. They matter on lower timeframes, but on your trading timeframe they're noise.

A practical rule: a major swing high is one that caused price to fall far enough to make a meaningful pullback, for example at least one ATR or a visible retracement of the prior leg. Small pauses that don't meet your rule are minor.

### External and internal structure

| Term | Meaning |
|---|---|
| External structure | The major swing highs and lows that define the trend |
| Internal structure | The smaller swings inside a single leg or pullback |

During a pullback in an uptrend, the internal structure is bearish: lower highs and lower lows. The external structure is still bullish, as long as the pullback holds above the last major higher low. Confusing the two causes many traders to call the end of a trend during an ordinary pullback.

### The protected low and high

In an uptrend, the **higher low that started the latest move up** is the level that must hold for the trend to remain intact. Many traders call it the protected low. In a downtrend, the equivalent is the lower high that started the latest move down.

> **Example:** BTC rallies from a higher low at 58,400 to a new high at 62,600, then pulls back. The pullback makes internal lower highs and lower lows down to 60,300. External structure is still bullish because 58,400 is intact. If price falls below 58,400, the uptrend's structure is broken.

> **Key idea:** Structure has layers. Decide which swings are major on your timeframe, and judge the trend only from those.

> **Practice:** On a 4H practice chart, mark only the major swing highs and lows for the last two months using a fixed rule. Then mark the protected low or high for the current trend.

## Breaks of Structure and Changes of Character

Two terms are widely used to describe what happens when structure changes. They're useful labels, as long as you define them precisely.

### Break of structure (BOS)

A break of structure occurs when price closes beyond a major swing point **in the direction of the trend**: a new higher high in an uptrend, or a new lower low in a downtrend. It confirms that the trend is continuing.

### Change of character (CHoCH)

A change of character occurs when price closes beyond a major swing point **against the trend**: in an uptrend, a close below the protected higher low. It's the first sign that the trend may be ending.

| Event | Uptrend example | Meaning |
|---|---|---|
| Break of structure | Close above the previous major high | Trend continuing |
| Change of character | Close below the protected higher low | Trend in question |
| Confirmation of reversal | After a change of character, a lower high forms and the next low breaks | New downtrend |

### Close or wick?

Decide whether a break needs a candle **close** beyond the swing point or only a wick. Closes give fewer false signals; wicks give earlier ones. Many traders use closes for breaks and treat wicks beyond a level as possible sweeps (Chapter 5).

### A change of character isn't a reversal yet

> **Example:** ETH's uptrend has a protected low at 3,050. Price closes at 3,020: a change of character. Over the next few days, price rallies to 3,180 but fails below the previous high at 3,260, forming a lower high. Then it breaks below 3,020 again. Now the reversal has structure behind it: a lower high and a lower low.

Many changes of character are followed by a recovery instead, especially when the break happens at a higher-timeframe support level.

### Structure across timeframes

A change of character on the 15m chart is often just internal structure on the 4H chart. Before treating any structural event as important, check where it sits on the timeframe above (Book 20). The higher the timeframe on which the protected low or high breaks, the more significant the change. A useful habit is to label every structural event with its timeframe, for example "1H CHoCH" or "daily BOS", so you never confuse a small internal shift with a change in the larger trend.

> **Practice:** Find five changes of character on the practice chart's history. For each, record whether a lower high (or higher low) followed and confirmed a reversal, or whether the original trend resumed.

## What Liquidity Means

In trading, **liquidity** has two related meanings. Understanding both explains a lot about how price moves.

### Market liquidity

In general, a liquid market is one where you can buy or sell large amounts without moving the price much, because there are many orders waiting on both sides. BTC and ETH on major exchanges are liquid; small tokens on minor exchanges often are not.

### Liquidity as resting orders

The second meaning is more specific: **liquidity is the pool of orders resting at particular prices**. Every market order needs a resting order on the other side to trade against. A large buyer needs sellers; a large seller needs buyers.

### Stops are orders too

A stop-loss on a long position is a sell order that activates when price falls to a certain level. A stop on a short is a buy order above price. Breakout traders also place buy-stop orders above highs and sell-stop orders below lows to enter on breaks. So around obvious highs and lows, large numbers of orders cluster:

| Location | Orders typically resting there |
|---|---|
| Just above a clear high | Stops from short sellers; buy-stops from breakout traders |
| Just below a clear low | Stops from buyers; sell-stops from breakdown traders |

### Why this matters

When price reaches one of these clusters, many orders are triggered at once. That produces a burst of volume and often a fast move, which can carry price beyond the level briefly. What happens next depends on whether new participants continue the move or whether the triggered orders were simply absorbed by the other side.

> **Key idea:** Clear highs and lows are not just lines on a chart. They're places where many orders rest, which is why price behaves differently when it reaches them.

> **Practice:** On the practice chart, mark the three most obvious highs and three most obvious lows in the last month. For each, write down which traders would likely have stops or entry orders just beyond it.

## Where Stops Cluster

Some places attract far more stop orders than others. Learning to recognise them helps you anticipate sweeps and avoid putting your own stops in the most crowded spots.

### The most common clusters

1. **Equal highs and equal lows:** two or more swings at almost the same price. They look like strong support or resistance, so many traders place stops just beyond them.
2. **Obvious swing highs and lows:** especially the most recent major swing points.
3. **Range edges:** the high and low of a clearly visible range.
4. **Round numbers:** 60,000, 3,000, 100.
5. **Trendlines:** stops placed just beyond a well-known trendline.
6. **Previous day, week or month highs and lows:** watched by many intraday and swing traders.

### Equal highs and lows deserve special attention

> **Example:** BTC makes three lows at 58,020, 57,990 and 58,010 over a week. To many traders this is "triple support at 58,000", and they buy there with stops at 57,900–57,950. Breakdown traders place sell-stops at 57,950 too. A large cluster of sell orders now sits just below 58,000.

### Ranking a cluster

| Factor | Adds weight to the cluster |
|---|---|
| Number of touches at the level | More touches, more stops |
| How obvious it is on the chart | Visible to everyone, more stops |
| Higher-timeframe significance | Daily and weekly levels attract more |
| Round number nearby | Adds another reason for orders to gather |
| Time since the level formed | Older, untouched levels gather more orders |

### How far price travels beyond a cluster

Sweeps usually extend only a short distance beyond the level, enough to trigger the resting orders, before either reversing or continuing. Measuring this distance in ATR on your market and timeframe is useful. If your records show that most sweeps of equal lows on the 4H chart reach between 0.2 and 0.6 ATR below the level, you know roughly where a sweep would end and where a genuine breakdown would begin. That knowledge helps with both stop placement and judging breaks.

### Your own stops

If you can see a stop cluster, so can everyone else. Placing your stop in the same spot means it'll be triggered alongside everyone else's when the level is swept. Chapter 9 covers better placement.

> **Practice:** On the current practice chart, rank the three most likely stop clusters above price and below price using the factors in the table. Note how far each is from current price in ATR.

## Liquidity Sweeps and Stop Runs

A **liquidity sweep** (also called a stop run or stop hunt) happens when price moves briefly beyond a stop cluster, triggers the orders resting there, and then reverses back through the level.

### Why sweeps happen

There's no need to imagine a conspiracy. Sweeps happen for ordinary reasons:

- **Large participants need liquidity.** Someone wanting to buy a large amount needs many sellers. The stops of long traders below a low are exactly that: a pool of sell orders. Buying into them allows a large position to be filled without pushing price up first.
- **Breakout traders get trapped.** Sell-stops below a low trigger short entries. If no further selling follows, those shorts are quickly in losses and must buy back, which adds fuel to the reversal.
- **Chain reactions.** Triggered stops push price further, triggering more stops, until the cluster is exhausted.

### Anatomy of a sweep

1. A clear stop cluster forms beyond an obvious high or low.
2. Price pushes through the level, often quickly and with a surge in volume.
3. The push fails to continue: no follow-through beyond the level.
4. Price closes back inside the level, often leaving a long wick.
5. Price moves away in the opposite direction, sometimes sharply.

### Sweeps on different timeframes

A sweep on the 1H chart might look like a single wick on the daily chart. When you study sweeps, check the timeframe above: a daily candle with a long wick below a major low is often a sweep that played out over several lower-timeframe candles.

> **Example:** After the equal lows at 58,000 form, price drops to 57,650 on relative volume of 2.6. The 4H candle closes at 58,250, back above the lows, with a long lower wick. The stops below 58,000 have been triggered, the shorts who sold the breakdown are now losing, and price is back inside the range.

> **Practice:** Find five sweeps of equal highs or lows on the practice chart's history. For each, record how far beyond the level price went in ATR, the volume on the sweep candle, and what happened over the next ten candles.

## Sweep or Breakout?

The hard part is that a sweep and a genuine breakout look identical while they're happening. The difference only becomes clear afterwards. These clues help you judge which is more likely.

### Comparing the two

| Clue | Genuine breakout | Sweep |
|---|---|---|
| Candle close | Closes well beyond the level | Closes back inside the level |
| Wick | Small wick against the direction | Long wick back toward the level |
| Follow-through | Next candles continue | Next candles reverse |
| Retest | Broken level holds as support/resistance | Price moves back through the level easily |
| Higher-timeframe context | Breaks in the direction of the higher trend | Pushes against the higher trend, or into a higher-timeframe level |
| Volume after the break | Stays elevated in the breakout direction | Spikes, then shifts to the reversal direction |

### Context is the best clue

Breakouts in the direction of the higher-timeframe trend are more likely to be genuine. Pushes against the higher-timeframe trend, especially into major higher-timeframe levels, are more likely to be sweeps.

### Wait for the close

The single most useful rule: **don't judge a break until the candle closes**. Many apparent breakouts are reversed within the same candle. A close back inside the level is the first evidence of a sweep; a close well beyond it is the first evidence of a breakout.

### Accepting uncertainty

No set of clues makes this certain. Some genuine breakouts close back inside once before continuing; some sweeps close beyond the level before reversing. That's why every trade needs a stop at a point where the idea is clearly wrong.

> **Practice:** For the next ten breaks of obvious levels on the practice chart, write "breakout" or "sweep" after the break candle closes, using the table. Check your calls after ten more candles and record your accuracy.

## Trading Sweep Reversals

When a sweep is confirmed, it can offer a high-quality reversal trade with a clear invalidation point: the extreme of the sweep.

### The sweep reversal setup

1. **Context:** the sweep happens at a meaningful level: a range edge, equal highs or lows, or a higher-timeframe level. Prefer sweeps against the higher-timeframe trend's pullback, or at range extremes.
2. **Sweep:** price pushes beyond the level and closes back inside.
3. **Confirmation:** a break of lower-timeframe structure in the reversal direction, such as a close above the last minor lower high after a sweep of lows.
4. **Entry:** on the confirmation, or on a pullback after it.
5. **Stop:** beyond the sweep's extreme, plus a buffer.
6. **Target:** the opposite side of the range, or the next stop cluster on the other side.

### A worked trade

> **Example:** BTC ranges between 58,000 and 62,000. Equal lows at 58,000 are swept to 57,650, and the candle closes at 58,250 (Chapter 5). The next candles break above the last minor lower high at 58,600. Price pulls back to 58,450 and a bullish candle closes at 58,500.
> - Entry: 58,500
> - Stop: 57,500, below the sweep low of 57,650 with a buffer. Risk: 1,000.
> - Target 1: the range middle at 60,000. Reward: 1,500, or 1.5R.
> - Target 2: equal highs near the range top at 61,800, the next stop cluster. Reward: 3,300, or 3.3R.

### Targeting the opposite liquidity

A useful idea is that after one side's stops have been swept, the next obvious stop cluster is on the other side. In a range, that's often the opposite edge. This gives a logical target, not a guarantee.

### When sweep reversals fail

If price returns and closes beyond the sweep's extreme, the move wasn't a sweep; it was the start of a real breakout, possibly with a retest first. Accept the stop. Don't re-enter the same reversal idea after its extreme has been broken.

A failed sweep reversal is itself useful information. When price breaks a level, closes back inside, then breaks it again and holds, the second break is often stronger than the first, because the traders who bought the apparent sweep are now trapped too. Some traders look for a breakout entry on the retest after such a failure, in the direction of the new move.

> **Practice:** Apply the six-step setup to ten past sweeps on the practice chart. Record entry, stop, targets and results in R, including the ones that failed.

## Imbalances and Fair Value Gaps

When price moves very quickly in one direction, it sometimes leaves areas where very little trading took place. These are often called **imbalances** or **fair value gaps** (FVGs).

### The three-candle definition

A common way to define a bullish fair value gap is with three consecutive candles:

- Candle 1's high is **below** candle 3's low.
- The space between them was covered only by candle 2's strong move up.

> **Example:** Candle 1 has a high of 60,400. Candle 2 is a large bullish candle from 60,350 to 61,100. Candle 3 has a low of 60,900. The gap between 60,400 and 60,900, a zone of 500 points, was crossed so fast that little trading happened there. Its midpoint is 60,650.

A bearish gap is the mirror image: candle 1's low above candle 3's high.

### Why gaps can matter

- **Fast moves leave few resting orders behind.** When price returns, there may be little to slow it down until it reaches the other side of the gap.
- **Traders who missed the move** may wait for a return to the gap to enter.
- **Volume profile agrees:** gaps usually appear as low-volume nodes (Book 18), with similar behaviour.

### How to use them, honestly

Fair value gaps are popular online, and some sources claim price "must" return to fill them. It doesn't. Many gaps are never revisited, especially in strong trends. Treat them as:

- **Possible pullback areas** within a trend, best when they overlap other evidence such as a support zone or a Fibonacci level.
- **Signs of strength:** a series of unfilled gaps in one direction shows a strong, one-sided move.

| Claim you may hear | Reality |
|---|---|
| Price always fills gaps | Many gaps are never filled |
| Gaps show where institutions entered | Gaps show where price moved fast; the reason is unknown |
| Every gap is a trade | Only gaps with confluence and context are worth attention |

> **Practice:** Mark ten fair value gaps on the practice chart's history. Record how many were revisited within 20 candles, and how price behaved in the ones that were.

## Liquidations, Cascades and Protecting Your Stops

Crypto markets have a feature that makes liquidity events especially sharp: large amounts of leveraged trading.

### What a liquidation is

When a trader uses leverage, the exchange closes the position automatically if losses approach the margin posted. That forced close is a **liquidation**. It's a market order, so it adds to the move that caused it.

> **Example:** A trader goes long BTC at 60,000 with 10× leverage. A move of roughly 10% against them, somewhat less once fees and maintenance requirements are included, wipes out their margin. Somewhere above 54,000, the exchange sells their position for them, whether they want it or not.

### Cascades

When many leveraged positions have liquidation prices in the same area, a move into that area forces many sales at once. Those sales push price lower, triggering the next group of liquidations. The result is a **liquidation cascade**: a fast, deep move, often followed by a sharp rebound once the forced selling ends. These events often appear as very long wicks.

### What this means for you

- **Leverage puts your position in the cascade.** Without it, you can't be liquidated; with high leverage, you become fuel for these moves.
- **Stops can slip badly** in a cascade (Book 19). Expect fills worse than planned.
- **Cascade lows and highs often become important levels,** because the forced selling or buying exhausted itself there.

### Placing your stops better

| Approach | Why it helps |
|---|---|
| Place stops beyond the obvious cluster, not inside it | Avoids being triggered by an ordinary sweep |
| Add an ATR-based buffer beyond the level | Keeps the stop outside normal noise |
| Reduce position size to allow the wider stop | Keeps dollar risk constant |
| Use structure that's less obvious, such as the swing before the equal lows | Fewer orders compete for the same price |
| Avoid high leverage | Keeps you out of forced liquidation |

> **Example:** Instead of a stop at 57,950, just under the equal lows at 58,000, a trader places it at 57,450, below the zone that a typical sweep reaches (about 0.5 ATR beyond the level) and reduces size to keep risk at $100. A sweep to 57,650 leaves the trade untouched.

> **Practice:** Review the stops on your last 20 practice trades. Mark any that were placed just beyond obvious highs, lows or round numbers. Note how many of those were hit by a wick that then reversed.

## Common Mistakes and a Practice Plan

Liquidity concepts are powerful, but they attract more myths than almost any other area of trading. Using them well means staying grounded in evidence.

### A note on "smart money" narratives

You'll find many sources describing markets as a battle between "smart money" and "retail traders", in which every move is engineered to hunt your stops. Some of the underlying ideas are real: stops cluster at obvious levels, large orders need liquidity, and sweeps happen. But the stories built on top often claim to know who is trading and why, which nobody can see from a chart. Use the observable parts (clusters, sweeps, closes back inside levels) and test them. Ignore claims that can't be tested.

### Common mistakes

| Mistake | Better habit |
|---|---|
| Calling every break a "sweep" | Wait for the close and use the comparison table |
| Fading breakouts in the direction of the higher trend | Favour sweep trades against pullbacks or at range edges |
| Placing stops just beyond obvious levels | Place them beyond the sweep zone, with a buffer |
| Re-entering a reversal after its extreme breaks | Accept the stop; the idea is invalid |
| Treating every fair value gap as a must-fill level | Use gaps only with confluence |
| Confusing internal pullbacks with trend changes | Judge the trend on external structure |
| Using high leverage | Keep leverage low and size from risk |

### Liquidity in your toolkit

| Question | Role of structure and liquidity |
|---|---|
| Is the trend intact? | Strong: external structure and the protected low or high |
| Where might price be drawn? | Useful: obvious stop clusters |
| Was that break real? | Useful: close, follow-through and context |
| Where should my stop go? | Strong: beyond clusters, with a buffer |
| Should I enter now? | Supporting: sweep plus confirmation |

### A four-week practice plan

1. **Week 1:** mark external structure, protected lows/highs and the top three stop clusters on your chart every day.
2. **Week 2:** classify every break of an obvious level as a breakout or sweep after the close, and track your accuracy.
3. **Week 3:** trade only confirmed sweep reversals at range edges on the practice account.
4. **Week 4:** review your stops and move them beyond clusters; compare how often you're stopped by wicks before and after.

> **Key idea:** Obvious levels attract orders, and orders attract price. Use that knowledge to judge breaks more carefully, to trade confirmed sweeps, and above all to keep your own stops out of the crowd.

> **Practice:** At the end of the four weeks, summarise the evidence from your journal: your breakout-versus-sweep accuracy, your sweep trade results in R, and the change in wick-triggered stops.
