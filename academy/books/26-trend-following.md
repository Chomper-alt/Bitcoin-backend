# Trend Following

Trend following is one of the oldest and most thoroughly tested approaches in trading. Its idea is simple: don't try to predict where the market will go. Wait until it's clearly moving, join the move, cut losing trades quickly, and let winning trades run for as long as the trend lasts. Trend followers are wrong more often than they're right, yet the approach has worked across many markets and decades, because a few large winners pay for many small losses. This book is the first in the Strategy Casebook. It takes you through a complete trend-following approach: the rules for defining a trend, entering, placing stops, trailing exits and sizing positions, then a full worked system, its failure cases, and how to test it before you trust it.

## What Trend Following Is

A trend follower buys markets that are rising and sells markets that are falling. They don't buy because they think a market is cheap, or sell because they think it's expensive. They act because price has already started moving, and they stay in until price shows the move is over.

### The core principles

| Principle | What it means in practice |
|---|---|
| Follow, don't predict | Enter only after price confirms a trend |
| Cut losses short | Every trade has a stop from the start |
| Let profits run | No fixed profit targets; exit only when the trend weakens |
| Keep risk small | Risk a small fixed fraction of the account per trade |
| Stay consistent | Take every valid signal; the big winners can't be predicted |

### A long history

Trend following has a long public record. In the 1950s and 1960s, Richard Donchian popularised trading breakouts of recent highs and lows. In the 1980s, the trader Richard Dennis taught a group of novices, later known as the Turtles, a set of trend-following rules based on Donchian's breakouts, and several of them went on to trade professionally. Many managed futures funds still use trend-following methods today. None of this guarantees future results, but it does mean the approach has been tested in public far more than most.

### What it feels like

The rules are simple. Following them isn't. A typical trend follower experiences:

- **Many small losses** from trends that start and immediately fail.
- **Long flat or losing periods** when markets range.
- **A few very large winners** that make the year.
- **Giving back profit** at the end of every trend, because the exit waits for the trend to weaken.

> **Key idea:** Trend following doesn't try to be right often. It tries to lose small when it's wrong and win big when it's right.

> **Practice:** Open a weekly BTC practice chart covering five years. Mark the three largest trends. For each, note how far price had already moved from its low before the trend was obvious, and how far it continued after that.

## Why It Works and Why It's Hard

Before you trade any strategy, you should understand why it might have an edge and why that edge hasn't disappeared.

### Why trends exist

- **Gradual reaction to information.** News, economic changes and adoption trends are absorbed by the market over weeks and months, not instantly.
- **Herding.** Traders and investors join moves that are already under way, which extends them (Book 8).
- **Forced flows.** Stop-losses, liquidations and margin calls push price further in the direction it's already moving, especially in leveraged crypto markets.
- **Large positions take time.** Big funds build and unwind positions over weeks, creating sustained pressure in one direction.

### Fat tails

Market returns have **fat tails**: very large moves happen far more often than a normal bell curve would suggest. Most of the time, markets drift or range. Occasionally, they make enormous moves. Trend following is designed to be in the market for those rare large moves, and a few of them can produce most of a year's result.

### Why the edge survives

If trend following works, why doesn't everyone do it until the edge disappears? Mostly because it's psychologically difficult:

| Difficulty | Why it drives people away |
|---|---|
| Low win rate | Being wrong 60% of the time feels like failure |
| Long drawdowns | Months without a new equity high test patience |
| Late entries | Buying after a big move feels like chasing |
| Giving back profit | Watching open profit shrink before the exit feels wasteful |
| Boredom | Most days there's nothing to do |

The edge is, in part, payment for tolerating discomfort that most traders won't.

### The maths of a low win rate

Expectancy (Book 7) explains how a strategy that loses most of the time can still make money.

> **Example:** A trend system wins 35% of its trades. The average winner is 3R and the average loser is 0.9R (some losses are cut before the full stop).
> - Expectancy = (0.35 × 3) − (0.65 × 0.9) = 1.05 − 0.585 = **0.465R per trade.**
> - Over 100 trades, that's an expected result of about 46R, even though about 65 of those trades lose.

> **Practice:** Calculate the expectancy for a system with a 40% win rate, an average win of 2.5R and an average loss of 1R. Then find the average win it would need to break even at a 30% win rate.

## Defining the Trend

Every trend-following system starts with an objective definition of a trend. The definition must be mechanical: two traders applying it to the same chart should reach the same answer.

### Common trend filters

| Filter | Uptrend when | Strengths | Weaknesses |
|---|---|---|---|
| Long moving average | Price closes above the EMA 200 (Book 16) | Simple, widely watched | Slow to change |
| Moving average slope | The EMA 50 is rising | Captures direction, not just position | Whipsaws in ranges |
| Two averages | EMA 50 above EMA 200 | Smooth | Very late |
| Donchian channel | Price makes a new 55-day high | Pure price, no averaging | Many false starts in ranges |
| Market structure | Higher highs and higher lows (Book 4) | Matches how traders see charts | Harder to make fully mechanical |

### Choose a timeframe first

Trend following works best on higher timeframes, usually daily and weekly charts. Lower timeframes have more noise and higher costs relative to the size of the moves. Trend following on the daily chart typically holds trades for weeks or months.

### One filter is usually enough

Adding more filters reduces the number of trades but often removes good ones too. A common, robust combination is one **direction filter** (for example, the EMA 200) and one **entry signal** (for example, a 55-day breakout). Keep it simple enough to explain in two sentences.

### A note on ADX

The Average Directional Index measures the strength of a trend regardless of direction. Some traders require ADX above 20 or 25 before taking trend signals. It can reduce trades in ranges, but it's also slow, and the strongest trend moves often begin while ADX is still low. If you use it, test it as one filter, not as an additional layer on top of three others.

> **Practice:** Apply two trend filters, the EMA 200 and a 55-day high, to the same daily chart over two years. Count how many days each filter said "uptrend" and how often they agreed.

## Entry Rules

Trend followers use three main families of entry. Each has a trade-off between getting in early and avoiding false signals.

### Breakout entries

Enter when price closes above the highest high of the last N periods (a **Donchian breakout**). Common lengths are 20 and 55 days.

- **Strength:** you can't miss a big trend: every major trend must, at some point, make a new N-day high.
- **Weakness:** many breakouts fail, and the entry is often far from a logical stop.

### Moving average entries

Enter when price closes above a moving average, or when a fast average crosses above a slow one.

- **Strength:** simple and smooth.
- **Weakness:** entries come late, and crossovers whipsaw in ranges.

### Pullback entries

Enter on a pullback within a trend that's already been confirmed by the filter. Book 27 covers this in depth.

- **Strength:** better entry price and a tighter stop.
- **Weakness:** the strongest trends often don't pull back enough to trigger an entry, so you miss some of the best moves.

### Comparing entries

| Entry | Gets in | False signals | Misses big trends? |
|---|---|---|---|
| 55-day breakout | Moderately late | Moderate | Almost never |
| 20-day breakout | Earlier | Many | Almost never |
| EMA cross | Late | Many in ranges | Rarely |
| Pullback | At a better price | Fewer | Sometimes |

Many trend followers combine two: a breakout entry so they never miss a major trend, and pullback entries to add to positions that are already working.

> **Practice:** On a daily chart, mark every 55-day breakout over the past two years. For each, record whether price went on to make a move of at least three times the daily ATR before closing back below the 20-day low.

## Initial Stops

Every trend-following trade has a stop from the moment it's entered. The initial stop decides how much you lose when the trend doesn't develop, and therefore how large your position can be.

### ATR stops

The most common method uses a multiple of the Average True Range (Book 19), placed below the entry for a long:

**Stop = entry − (multiple × ATR)**

| Multiple | Effect |
|---|---|
| 1.5–2 × ATR | Tighter; more stop-outs from normal noise |
| 2.5–3 × ATR | Typical for daily trend systems |
| 4+ × ATR | Very loose; fewer stop-outs but much smaller positions |

### Structure stops

An alternative is to place the stop below the last significant swing low, or below the base the breakout came from. Structure stops respect the chart, but their distance varies widely from trade to trade.

### Why wide stops don't mean big losses

A wide stop doesn't mean taking a bigger loss. Position size is set so that the loss at the stop is always the same fraction of the account (Book 7). A wider stop simply means a smaller position.

> **Example:** BTC closes at 58,600 on a 55-day breakout. The daily ATR is 1,800. A 3 × ATR stop sits at 58,600 − 5,400 = 53,200. With a practice account of $10,000 and a risk of 1% ($100), the position is $100 ÷ 5,400 = about 0.0185 BTC, worth about $1,085. If the stop is hit, the loss is $100.

> **Practice:** For your last five breakout signals from the previous chapter, calculate a 2 × ATR stop and a 3 × ATR stop. Check which would have been hit by normal pullbacks before the trend developed.

## Exits and Trailing Stops

Exits are where trend following makes or loses its money. The goal is to stay in during normal pullbacks and get out once the trend has clearly weakened.

### No fixed targets

Trend followers usually don't use profit targets. A fixed target of 2R or 3R would cut off exactly the large winners that pay for all the losses. Instead, they use a **trailing stop** that only moves in the direction of the trade.

### Common trailing exits

| Exit | Rule (for a long) | Character |
|---|---|---|
| Donchian exit | Close below the lowest low of the last 20 days (or 10) | Simple; gives back a fair amount |
| Chandelier exit | Highest high since entry − 3 × ATR | Adapts to volatility |
| Moving average exit | Close below the EMA 50 | Smooth; can be slow |
| Structure exit | Close below the last higher low | Matches market structure |

### The trade-off

A tighter trailing stop gives back less profit at the end of a trend, but gets shaken out of more trends during normal pullbacks. A looser one stays in longer but gives back more. There's no perfect answer; you choose the trade-off and test it.

| Trailing exit | Profit given back at the end | Shaken out by pullbacks |
|---|---|---|
| Tight (10-day low, 2 × ATR) | Less | More often |
| Medium (20-day low, 3 × ATR) | Moderate | Sometimes |
| Loose (EMA 100, 5 × ATR) | More | Rarely |

### Never widen the stop

Trailing stops move only towards profit. Moving a stop further away because a trade "needs more room" turns a controlled loss into an uncontrolled one, and breaks the system you tested.

> **Example:** Continuing the BTC trade: over the next ten weeks, price rises to a high of 84,000. The 20-day low trails up behind it, reaching 77,000. Price then falls and closes at 76,800, below the 20-day low, and the trade is closed there. Profit: 76,800 − 58,600 = 18,200 per BTC, or about 3.4R. The trade gave back 7,200 from the high, and that's the normal cost of waiting for the trend to end.

> **Practice:** Take the three largest trends you marked earlier. For each, compare the exit price from a 10-day low, a 20-day low and the EMA 50. Record the profit and the amount given back from the peak in each case.

## Position Sizing and Portfolio

Trend following depends on surviving long losing streaks. Position sizing and diversification decide whether you do.

### Risk per trade

Most trend followers risk between 0.5% and 1% of their account per trade. That sounds small, but it needs to be, because losing streaks are long.

> **Example:** With a 35% win rate, the chance of any given trade losing is 65%. The chance of eight losses in a row is 0.65 to the power of 8, about 3%. Over a few hundred trades, a streak of eight or more losses is likely to happen at some point. At 1% risk, eight losses cost about 8% of the account. At 5% risk, they cost about a third.

### Diversification

Trends don't appear in every market at the same time. Professional trend followers trade many markets, so that one strong trend somewhere pays for flat periods elsewhere. For a crypto trader, this is harder than it looks:

- **Crypto assets are highly correlated.** BTC, ETH and most large altcoins tend to rise and fall together (Book 7). Five crypto longs at 1% risk each can behave like one trade at 5%.
- **Real diversification needs different drivers:** for example, different asset classes, or long and short positions in assets that aren't closely related.

### Limits on total risk

Set a maximum total open risk, for example 4% to 6% of the account across all positions. When it's reached, take no new trades until existing stops have moved up or positions have closed.

### Adding to winners

Some trend systems add to positions as the trend develops, for example adding a unit every time price moves another 1 × ATR in favour, up to a maximum. This increases exposure to the biggest trends. Each addition must have its own stop, and the total risk must stay inside your limits. Never add to a losing position.

> **Practice:** List five crypto assets you might trade. Using a practice chart, compare their daily moves over the last three months. Decide how many correlated positions you'd allow at once and write down your maximum total open risk.

## A Complete Trend System

Here is a complete, simple trend-following system that brings the previous chapters together. It isn't a recommendation to trade with real money. It's a template to test on the practice account and adapt.

### The rules

| Element | Rule |
|---|---|
| Timeframe | Daily |
| Direction filter | Long only when the daily close is above the EMA 200; short only when below |
| Entry | Daily close above the 55-day high (long) or below the 55-day low (short) |
| Initial stop | 3 × ATR (20) from the entry |
| Exit | Daily close below the 20-day low (long) or above the 20-day high (short), or the initial stop, whichever comes first |
| Risk | 1% of the account per trade |
| Portfolio limit | Maximum 4% total open risk |
| Re-entry | A new 55-day breakout after an exit is a new trade |

### Why each rule is there

- The **EMA 200 filter** keeps you on the side of the long-term trend and reduces counter-trend breakouts.
- The **55-day breakout** guarantees you'll be in every major trend.
- The **3 × ATR stop** gives the trade room to survive normal noise.
- The **20-day exit** stays in during normal pullbacks but exits once a trend has clearly stalled.
- The **1% risk** and **4% limit** let you survive the long losing streaks the system will produce.

### A sequence of trades

> **Example:** Five consecutive trades from the system, in R:
> - Trade 1: Breakout fails within a week; stopped out: **−1R**
> - Trade 2: Breakout runs a little, then closes below the 20-day low: **−0.6R**
> - Trade 3: Breakout fails: **−1R**
> - Trade 4: Small trend, exited near entry: **−0.1R**
> - Trade 5: The BTC trend from the earlier chapters: **+3.4R**
>
> Net result: **+0.7R**. Four of the five trades lost money, and the sequence was still profitable. A trader who stopped after trade 3 would have locked in the losses and missed the trade that paid for them.

### Running the system each day

A daily trend system takes only a few minutes a day. After the daily close, check each market on your list: has a new 55-day high or low closed beyond the filter? Has any open position closed beyond its 20-day exit? Update trailing stops, record any trades, and close the chart. Keeping the routine short and fixed helps you resist the urge to interfere with trades during the day.

### Adapting the template

You can change the lengths, the stop multiple or the filter, but change one thing at a time and test each change on a long history. Most improvements that look impressive on one market and one period disappear on others.

> **Practice:** Apply this system by hand to two years of daily data for one market on the practice terminal. Record every trade in a table with the entry, stop, exit and result in R. Calculate the win rate, average win, average loss and expectancy.

## When Trend Following Fails

Trend following doesn't fail occasionally; it fails regularly, by design. The question is whether the failures stay small enough for the winners to pay for them.

### Ranges and whipsaws

The biggest enemy is a sideways market that keeps making false breakouts. Each one triggers an entry and a loss. In crypto, multi-month ranges after a big move are common, and a trend system can lose ten trades in a row during one.

### Sharp reversals

Trends sometimes end with a sudden collapse rather than a gradual rollover. The trailing stop is far below price, and the exit comes much lower than the peak. In leveraged markets, prices can gap through stops entirely during violent moves, so the loss can be larger than planned.

### Giving back profit

Every trade gives back part of its open profit before the exit triggers. Traders who can't tolerate this often start tightening stops by feel or taking profit early, which removes the large winners the system depends on.

### Over-optimisation

It's easy to find the perfect breakout length and stop multiple for one market's past. Those settings usually fail on new data. Robust trend systems work reasonably well with a wide range of settings; fragile ones only work with exact numbers.

### Failure cases

| Failure | What happens | Defence |
|---|---|---|
| Range whipsaw | Repeated false breakouts | Small risk per trade; accept it as a cost |
| Sudden reversal | Exit far below the peak | Accept it; don't tighten by feel |
| Gap through stop | Loss larger than 1R | Avoid excessive leverage; keep risk small |
| Abandoning the system | Missing the winner after a losing streak | Decide in advance how long you'll test it |
| Curve-fitting | Settings that only worked in the past | Test on several markets and periods |

### A worked failure period

> **Example:** After a strong rally, ETH ranges between 2,900 and 3,500 for five months. The trend system takes seven trades: four 55-day breakouts in each direction that each fail within days, and three small moves that are exited near breakeven. The result is −5.2R. A trader risking 1% per trade loses about 5% of the account. A trader risking 5% per trade loses about a quarter of it, and is unlikely to still be following the system when ETH finally breaks out and trends for 40%.

> **Practice:** Find the longest range on a daily chart of your main market in the past three years. Apply the system to that period only and calculate the result. Decide whether your risk per trade would have let you continue.

## Testing, Common Mistakes and a Practice Plan

Trend following is simple to describe and hard to follow. Testing builds the confidence you need to keep following it during the bad periods.

### How to test a trend system

1. **Write the rules** so that someone else could follow them without asking you anything.
2. **Test on a long history:** several years and more than one market. Include at least one long range and one strong trend.
3. **Record every trade**, including the ones you'd rather skip.
4. **Measure** the win rate, average win and loss, expectancy, the longest losing streak and the largest drawdown.
5. **Forward-test** on the practice account for several months before considering any real money (Book 9).

### Common mistakes

| Mistake | Better habit |
|---|---|
| Taking profit early on a winner | Let the trailing exit decide |
| Skipping signals after a losing streak | Take every signal; you can't predict the winner |
| Widening stops | Stops only move towards profit |
| Risking too much per trade | Risk 0.5% to 1% and limit total open risk |
| Treating five crypto longs as diversified | Count correlated positions as one |
| Optimising settings on one market | Test a range of settings on several markets |
| Trading trend signals on low timeframes | Use daily and weekly charts |

### Trend following in your toolkit

| Question | Trend following's answer |
|---|---|
| When do I enter? | When price confirms a trend by a mechanical rule |
| When do I exit? | When the trailing stop is hit, never by feeling |
| How much do I risk? | A small, fixed fraction per trade |
| What do I expect? | Many small losses, a few large wins and long flat periods |

### A four-week practice plan

1. **Week 1:** write your trend system rules on one page, using the template from this book.
2. **Week 2:** test them by hand on two years of daily data for two markets. Record every trade.
3. **Week 3:** calculate expectancy, the longest losing streak and the deepest drawdown. Decide whether you could have kept following the system through them.
4. **Week 4:** start forward-testing the system on the practice account, taking every signal, and keep doing so for at least three months.

> **Key idea:** Trend following works by losing small, often, and winning big, rarely. Its rules are simple; its difficulty is in following them through long losing streaks without changing them.

> **Practice:** At the end of the four weeks, write a short statement of the trend system you'll forward-test, the results you expect from your test, and the drawdown at which you'd stop and review it.
