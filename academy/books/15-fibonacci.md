# Fibonacci Retracements and Extensions

Fibonacci tools are among the most popular in trading. Traders use retracement levels to judge how deep a pullback might go, and extension levels to estimate where a move might end. This book explains the tools honestly: where the ratios come from, how to draw them consistently, how to combine them with structure so they mean something, how to use them for entries and targets, and why you should never treat them as magic.

## Where the Ratios Come From, and What They Can't Do

The Fibonacci sequence is a series of numbers where each is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 and so on. Ratios between numbers in the sequence approach a few constant values.

### The key ratios

| Ratio | How it arises | Common name |
|---|---|---|
| 0.618 | A number divided by the next (e.g. 55 ÷ 89) | The "golden ratio" |
| 0.382 | A number divided by the one two places later (e.g. 34 ÷ 89) | |
| 0.236 | A number divided by the one three places later | |
| 0.786 | The square root of 0.618 | |
| 1.618 | A number divided by the previous one (e.g. 89 ÷ 55) | |
| 1.272 | The square root of 1.618 | |
| 0.5 | Not a Fibonacci ratio, but always included | The halfway point |

### Why 50% is included

The 50% level isn't derived from the Fibonacci sequence at all. It's included because traders have long watched the halfway point of a move: older market theories treated a half-retracement as a natural correction, and it remains one of the most-watched levels on any chart. Treat it like the others, as a zone that matters only when other evidence agrees.

### Why traders use them

These ratios appear in many natural patterns, which led traders to look for them in markets. Whether markets have any natural tendency toward them is debated. What isn't debated is that **many traders watch these levels**, place orders near them and react when price reaches them. That alone can make them matter, especially on liquid, widely traded markets.

### An honest assessment

- Fibonacci levels are not predictions. Price may turn at a level, near it, or nowhere near it.
- With several levels on every swing, price will almost always be close to *some* Fibonacci level, which makes them look more accurate than they are.
- They're most useful when they **agree with other evidence**: structure, horizontal levels, trendlines, moving averages.

> **Key idea:** Treat Fibonacci levels as places to pay attention, not places where price must turn. Their power comes from confluence, not from the numbers themselves.

> **Practice:** Take any five swings on the practice chart's history and draw retracements on each. Record where each pullback actually ended. Count how many ended within a small distance of a Fibonacci level, and how many did not.

## Drawing Retracements Correctly

A Fibonacci retracement measures how much of a move a pullback has taken back. Drawing it consistently is essential; if you choose the swing points to make the levels fit, the tool tells you nothing.

### Choosing the swing

1. Identify a clear impulse move: from a significant swing low to a significant swing high (in an uptrend), or high to low (in a downtrend).
2. Use the **start** of the move and the **end** of the move, the extreme points before the pullback began.
3. Draw in the direction of the move: from low to high in an uptrend, so the levels appear below the high.

### Calculating the levels

**Retracement level = High − (High − Low) × ratio** (for an uptrend)

> **Example:** BTC rises from a swing low of 58,000 to a swing high of 62,000, a 4,000-point move.
> - 23.6%: 62,000 − 944 = **61,056**
> - 38.2%: 62,000 − 1,528 = **60,472**
> - 50%: 62,000 − 2,000 = **60,000**
> - 61.8%: 62,000 − 2,472 = **59,528**
> - 78.6%: 62,000 − 3,144 = **58,856**

### Retracements in a downtrend

In a downtrend, the tool is drawn from the swing high down to the swing low, and the levels appear above the low. The formula flips:

**Retracement level = Low + (High − Low) × ratio** (for a downtrend)

> **Example:** ETH falls from a swing high of 3,400 to a swing low of 3,000, a 400-point move.
> - 38.2%: 3,000 + 152.8 = **3,152.8**
> - 50%: 3,000 + 200 = **3,200**
> - 61.8%: 3,000 + 247.2 = **3,247.2**
> - 78.6%: 3,000 + 314.4 = **3,314.4**

These are the areas where sellers in a downtrend may return. Everything in this book applies in mirror image: shallow bounces show strong sellers, deep bounces show the downtrend weakening.

### Wicks or bodies?

Most traders anchor at the wick extremes, because those were the prices actually traded. If a single extreme spike distorts the move, some use the candle bodies instead. As with trendlines, choose a rule and apply it every time.

### Which swing?

On any chart there are big swings and small ones. A pullback on the 15m chart may be measured against the last 15m impulse, while the same pullback on the daily chart is tiny. Use swings that are clear on your trading timeframe, and consider the higher-timeframe swing for context.

### Common drawing errors

| Error | Problem |
|---|---|
| Drawing from the middle of a move | Levels don't represent the real retracement |
| Choosing points to make a level fit an existing reaction | Hindsight; the tool can't be tested fairly |
| Mixing wick and body anchors | Inconsistent levels between trades |
| Drawing on tiny swings | Levels everywhere, meaning nothing |

> **Practice:** Choose three clear impulse moves on the practice chart. Calculate the retracement levels by hand using the formula, then compare them with your charting tool's levels if it has one.

## Reading Retracement Depth

How far a pullback retraces tells you a great deal about the strength of the trend, whether or not price turns precisely at a Fibonacci level.

### What depth suggests

| Retracement | Typical interpretation |
|---|---|
| Less than 23.6% | Very strong trend; buyers barely let price pause |
| 23.6% – 38.2% | Strong trend; a healthy, shallow pullback |
| 38.2% – 61.8% | Normal pullback; the most common zone |
| 61.8% – 78.6% | Deep pullback; trend weakening, still intact while above the swing low |
| Beyond 78.6% | Trend in doubt; a full retrace of the move is becoming likely |

### The "golden zone"

Many traders focus on the area between **50% and 61.8%**, often called the golden zone, as the most common place for normal pullbacks to end in established trends. It's a useful zone to watch, but only when other evidence agrees.

### Depth and the next move

Shallow pullbacks in strong trends often lead to strong continuations. Deep pullbacks show the other side gaining ground, and the following move is often weaker, or the trend changes entirely.

### Depth across successive pullbacks

Watch how the depth changes during a trend:

- **Pullbacks getting shallower:** trend strengthening.
- **Pullbacks getting deeper:** trend weakening; be selective about new entries and protect profits.

> **Example:** ETH's first pullback in a new uptrend retraces 38% of its impulse. The second retraces 50%. The third retraces 76%. Even though each pullback held above the previous low, the deepening retracements show buyers losing control. The fourth pullback breaks the low and the trend ends.

> **Practice:** For three trends on the practice chart's history, measure the retracement depth of every pullback. Plot the sequence and note whether deepening pullbacks preceded the end of each trend.

## Confluence: Fibonacci With Structure

A Fibonacci level on its own is a weak signal. When it lines up with other independent reasons for price to react, it becomes much more meaningful. This is where Fibonacci tools earn their place.

### What to combine

- **Horizontal levels and flip zones** (Book 13): a 61.8% retracement landing on old resistance that has become support.
- **Trendlines** (Book 14): a retracement level coinciding with a rising trendline.
- **Moving averages** (Book 16): a 50% level meeting a respected moving average.
- **Higher-timeframe Fibonacci levels:** levels from two different swings landing at the same price (Chapter 7).
- **Round numbers.**

### A confluence score

| Factor | Point if present at the Fibonacci level |
|---|---|
| Horizontal level or flip zone | 1 |
| Trendline | 1 |
| Respected moving average | 1 |
| Second Fibonacci level from another swing | 1 |
| Round number | 1 |
| Higher-timeframe trend agrees | 1 |

Three points or more marks a high-quality area. A bare Fibonacci level with nothing else around it scores zero, and deserves little attention.

> **Example:** BTC's impulse from 58,000 to 62,000 puts the 61.8% retracement at 59,528. A previous resistance zone, broken last week, sits at 59,450–59,600. The 4H rising trendline is projected at 59,550, and 59,500 is a minor round number. Four factors meet within 150 points: a strong area to watch for a bullish reaction.

### Confluence is about independence

Two tools that measure the same thing don't add much. A Fibonacci level matching another Fibonacci level from the *same* swing, for example, is not real confluence. Look for agreement between different kinds of evidence.

> **Practice:** For the next five pullbacks on the practice chart, score the confluence at each Fibonacci level before price arrives. Afterwards, check whether the highest-scoring level produced the strongest reaction.

## Entries at Retracement Levels

Retracements are mainly used to enter trends during pullbacks. Combined with confirmation and sensible stops, they offer clear, measurable trades.

### A retracement entry plan

1. **Trend:** a clear trend on the trading timeframe, in line with the higher timeframe.
2. **Impulse:** a clean impulse move to measure.
3. **Zone:** mark the 38.2% to 61.8% retracement zone, and note which level has the most confluence.
4. **Wait:** let price reach the zone. Don't place blind limit orders at a bare Fibonacci level.
5. **Trigger:** a rejection or engulfing candle in the zone, or a break of lower-timeframe structure in the trend direction.
6. **Stop:** beyond the 78.6% level or beyond the swing low/high that started the impulse, whichever is more logical, plus a buffer.
7. **Target:** the previous swing extreme first, then extension levels (Chapter 6).

### Stop placement options

| Stop | Pros | Cons |
|---|---|---|
| Below the trigger candle | Tightest, best reward-to-risk | Easily hit by noise |
| Below 78.6% | Gives room for deep pullbacks | Wider; smaller position |
| Below the impulse's starting low | Logical invalidation of the whole idea | Widest; may make the trade unattractive |

### Limit orders or confirmation?

Placing limit orders directly at Fibonacci levels gives better prices, but many of those orders will be filled in pullbacks that keep going. Waiting for confirmation gives worse prices but fewer losing trades. Test both approaches; many traders find confirmation entries perform better at bare levels and limit entries work only at high-confluence areas.

> **Example:** Using the BTC example, price reaches 59,540 in the confluence area and forms a hammer with a low of 59,480, closing at 59,700. Entry 59,700; stop 59,350 (below the zone, near the 78.6% region with a buffer); risk 350. First target the previous high at 62,000: reward 2,300, more than 6:1. Even a partial exit at 60,700 offers about 2.9:1.

> **Practice:** Apply the seven-step plan to ten historical pullbacks on the practice chart. Record results for two versions: limit entries at the 61.8% level, and confirmation entries. Compare the expectancy of each.

## Extensions and Projections for Targets

Retracements help you enter; extensions help you plan where to exit. They project possible targets beyond the end of the previous move.

### Fibonacci extensions

Extensions measure the original swing and project it beyond the swing extreme.

**Extension level = Low + (High − Low) × ratio** (for an uptrend)

> **Example:** Using BTC's swing from 58,000 to 62,000 (4,000 points):
> - 127.2%: 58,000 + 5,088 = **63,088**
> - 161.8%: 58,000 + 6,472 = **64,472**
> - 200%: 58,000 + 8,000 = **66,000**

### Projections (AB = CD)

A projection measures a completed swing and repeats it from the end of the pullback. With an impulse A to B and a pullback to C:

**Target D = C + (B − A) × ratio**

> **Example:** A = 58,000, B = 62,000, C = 60,000 (a 50% pullback).
> - 100% projection (AB = CD): 60,000 + 4,000 = **64,000**
> - 161.8% projection: 60,000 + 6,472 = **66,472**

The 100% projection, where the second leg equals the first, is one of the most widely used targets in swing trading.

### Extensions in a downtrend

In a downtrend the extensions project below the swing low:

**Extension level = High − (High − Low) × ratio**

> **Example:** ETH's swing from 3,400 down to 3,000 (400 points):
> - 127.2%: 3,400 − 508.8 = **2,891.2**
> - 161.8%: 3,400 − 647.2 = **2,752.8**

### What to do when a target is reached

A target is a place to act, not a place to hope. When price reaches one, make a decision based on what price is doing there:

- **Strong rejection** (long wick, engulfing candle against you): close most or all of the position.
- **Slow grind into the level** with shrinking candles: take partial profit and tighten the stop.
- **Clean break and hold beyond the level** with momentum: keep a portion running toward the next target, with the stop moved behind the broken level.

Decide which response you'll use before the trade, and write it in your plan. Making this decision at the level, with profit on the screen, usually leads to exiting too early or holding too long.

### Using targets well

- **Prefer targets with confluence:** an extension level at a horizontal resistance zone or a round number is more likely to cause a reaction.
- **Take partial profits** at the first logical target; let the rest run with a trailing stop.
- **Check the reward-to-risk** before entering. If the nearest sensible target doesn't offer at least 1.5R, skip the trade.

| Target method | Based on | Typical use |
|---|---|---|
| Previous swing high/low | Structure | First target |
| 127.2% extension | Original swing | Conservative target beyond the high |
| 100% projection (AB = CD) | Repeating the first leg | Main swing target |
| 161.8% extension or projection | Original swing | Extended target in strong trends |

> **Practice:** On five completed trends on the practice chart's history, calculate the 127.2% and 161.8% extensions and the 100% projection. Record which levels price reached and where it actually turned.

## Fibonacci Clusters

When Fibonacci levels from several different swings land at roughly the same price, they form a **cluster**. Clusters are among the more objective ways to use Fibonacci tools, because they combine independent measurements.

### Building a cluster

1. Draw retracements on two or three distinct swings: for example, the latest impulse, the larger swing on the higher timeframe, and a previous impulse.
2. Look for levels from different swings falling within a narrow band, for example within about 0.25 ATR of each other.
3. Mark that band as a zone.

> **Example:** On BTC's 4H chart, the 61.8% retracement of the latest swing is at 59,528, the 38.2% retracement of the larger daily swing is at 59,480, and the 100% projection of a recent downswing points to 59,560. Three measurements from three different swings fall within 80 points. A cluster zone from 59,480 to 59,560 is worth watching.

### Clusters with other tools

A cluster that also meets a horizontal level or a trendline is especially strong. A cluster in empty space, with no other evidence, is still just a set of numbers.

### Don't hunt for clusters

With enough swings and enough ratios, you can find a "cluster" almost anywhere. Limit yourself to two or three clearly significant swings, and use only the main ratios (38.2%, 50%, 61.8%, and the 100% projection).

> **Key idea:** A cluster is valuable only when it comes from a few genuinely important swings. If you need ten swings to find one, it isn't a cluster.

> **Practice:** For BTC on the practice chart's 1H view, draw retracements on the two most important recent swings and a projection from the latest pullback. Mark any cluster, and watch how price behaves there.

## Worked Examples

This chapter walks through three complete trades from start to finish: one in a downtrend, one that fails, and one where targets are managed in stages. Follow the numbers yourself as you read.

### Example 1: a short at a downtrend retracement

ETH is in a clear 4H downtrend, with lower highs and lower lows, and the daily trend is also down. The latest impulse runs from 3,400 to 3,000, which puts the retracement levels at 3,152.8 (38.2%), 3,200 (50%), 3,247.2 (61.8%) and 3,314.4 (78.6%).

A former support zone at 3,230–3,260 sits right on the 61.8% level, and the falling 4H trendline projects to 3,255. That gives three confluence factors, plus the higher-timeframe trend: a score of four.

Price bounces to 3,262 and forms a bearish engulfing candle that closes at 3,230.

- **Entry:** 3,230
- **Stop:** 3,330, above the 78.6% level with a buffer. Risk: 100.
- **Target 1:** the swing low at 3,000. Reward: 230, or 2.3R.
- **Target 2:** the 127.2% extension, 3,400 − 508.8 = 2,891.2. Reward: about 339, or 3.4R.

The plan is to close half at Target 1, move the stop to breakeven, and hold the rest for Target 2.

### Example 2: a trade that fails

SOL rises from 120 to 150. The 61.8% retracement is at 150 − 18.54 = 131.46, and the 78.6% at 150 − 23.58 = 126.42. Price reaches 131.50 and forms a small hammer, but there is no horizontal level, trendline or moving average nearby. The confluence score is zero, and the daily chart is flat.

A trader who buys anyway at 132.50, with a stop at 125.90 below the 78.6% level, risks 6.60. Price drifts lower, slices through 78.6% and breaks the 120 low. The stop is hit for a 1R loss.

The lesson isn't that Fibonacci "didn't work". The setup broke the rules: no confluence and no higher-timeframe support. A trader following the routine in this book would have skipped it.

### Example 3: managing targets in stages

Back to BTC: entry at 59,700 after the hammer in the 61.8% confluence zone, stop at 59,350, risk 350. Instead of one target, the trader plans three:

| Target | Level | Reward | R multiple | Action |
|---|---|---|---|---|
| 1 | Previous high, 62,000 | 2,300 | 6.6R | Close one-third; stop to breakeven |
| 2 | 127.2% extension, 63,088 | 3,388 | 9.7R | Close one-third; trail the stop below the last higher low |
| 3 | 100% projection, 64,000 | 4,300 | 12.3R | Close the rest, or let the trailing stop decide |

Large R multiples like these are possible when the entry is precise and the stop is tight. They are also rarer than beginners expect: many such trades are stopped out before the first target. Your journal, not one good example, should tell you what your real average is.

> **Practice:** Recreate each of the three examples on the practice chart using real swings of your own choosing. Write the full plan (levels, confluence score, entry, stop, targets and R multiples) before checking what price did next.

## When Fibonacci Fails

Fibonacci levels fail constantly; that's normal. What matters is knowing which failures are informative and how to avoid trading in conditions where Fibonacci tools are unreliable.

### Price slicing through levels

In strong momentum moves, price can cut straight through every retracement level without pausing. Trying to catch a bounce at each level in a fast-falling market is a classic way to lose repeatedly. Wait for momentum to slow and for structure to show buyers returning.

### Retracing beyond 78.6%

A pullback that goes beyond 78.6% has nearly erased the whole move. At that point the trend's structure is in serious doubt. If it also breaks the impulse's starting point, the trend has failed, and long trades based on that impulse are no longer valid.

### Ranges

In sideways markets, swings are small and overlapping, and Fibonacci levels fall everywhere. The tool is far less useful in ranges than in trends. Use range edges (Book 13) instead.

### Wrong anchors

Many "failures" are drawing errors: a swing measured from the wrong point, or on a timeframe that doesn't fit the trade. Review failed trades and check whether the anchors followed your rules.

| Situation | Reliability of Fibonacci tools |
|---|---|
| Clear trend, clean impulse | Good |
| Strong momentum crash or spike | Poor until momentum slows |
| Range or choppy market | Poor |
| Pullback beyond 78.6% | Trend in doubt |
| High-confluence area | Best |

> **Practice:** Review the five Fibonacci trades with the worst results in your practice journal. For each, check: was there a clear trend? Were the anchors drawn by your rules? Was there confluence? Write down the most common cause.

## Using Fibonacci Responsibly

This final chapter brings the tools together into a disciplined routine, and puts them in their proper place within your overall analysis.

### A Fibonacci routine

1. **Structure first.** Identify the trend and the latest clear impulse.
2. **Draw by your rules.** Retracement from start to end of the impulse, consistent anchors.
3. **Find confluence.** Score the levels; focus on the highest-scoring zone.
4. **Plan the entry.** Confirmation candle or lower-timeframe structure break in the zone.
5. **Set the stop** beyond the logical invalidation point.
6. **Set targets** using the previous extreme, extensions and projections, checked against horizontal levels.
7. **Check the maths:** at least 1.5R to the first target.
8. **Record the trade,** including which level held and the confluence score.

### Fibonacci's place in your toolkit

| Use | Fibonacci's role |
|---|---|
| Trend direction | None; use structure and moving averages |
| Entry area | Supporting: highlights likely pullback zones |
| Stop placement | Supporting: 78.6% and impulse start as references |
| Targets | Useful: extensions and projections |
| Decision trigger | None; use candles and structure |

### Common mistakes

| Mistake | Better habit |
|---|---|
| Drawing Fibonacci on every small swing | Use only clear impulses on your trading timeframe |
| Moving the anchors until a level fits | Fix your anchor rule and never adjust it after the fact |
| Buying at every level in a falling market | Wait for momentum to slow and structure to turn |
| Treating 61.8% as a guaranteed turning point | Treat every level as a zone to watch, not a promise |
| Ignoring the higher-timeframe trend | Trade retracements only in the higher-timeframe direction |
| Choosing targets with no structure behind them | Prefer extensions that meet horizontal levels |
| Widening the stop when price passes 78.6% | Accept the loss; the trade idea is invalid |

### Track its value

After 50 or more trades, compare results where Fibonacci confluence was present with trades where it wasn't. If confluence trades perform clearly better, Fibonacci is earning its place in your process. If not, simplify.

> **Key idea:** Fibonacci tools are best used to organise where you look and how you plan, not to decide whether to trade. Structure and price behaviour make the decision.

> **Practice:** For your next 20 practice trades, record whether a Fibonacci level was part of the setup and what its confluence score was. At the end, compare the results of trades with high, low and no Fibonacci confluence.
