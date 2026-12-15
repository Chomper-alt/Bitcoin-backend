# The Mathematics of Ruin

Most traders who fail don't fail because they never had a good idea. They fail because they ran out of money, or out of nerve, before their ideas had time to work. **Ruin** is the end of the game: an account too damaged to continue. This final book of the Risk and Money Management track uses probability to show how likely ruin is, why losing streaks are longer than intuition suggests, how risk per trade and the size of your edge together decide your chance of survival, and why the biggest threats often come from outside your strategy entirely. You don't need advanced maths: the ideas here use simple multiplication, a few tables and a spreadsheet. By the end, you'll be able to build a **survival budget**: a set of limits designed to make ruin extremely unlikely.

## What Ruin Means

### Absolute ruin

**Absolute ruin** is losing the whole account. With fixed fractional sizing (Book 41), absolute ruin is technically impossible, because each loss is a fraction of what's left. With fixed-size positions, leverage or no stops, it's entirely possible.

### Practical ruin

**Practical ruin** comes long before zero. It's the point at which the account is too small to trade properly, the recovery needed is unrealistic, or the trader can no longer follow their plan. For most people, that point is somewhere between a 30% and 60% drawdown.

| Drawdown | Gain needed to recover | Typical effect |
|---|---|---|
| 20% | 25% | Painful but recoverable |
| 30% | 43% | Very hard; many traders change behaviour |
| 50% | 100% | Recovery takes years at sensible risk |
| 70% | 233% | Practically unrecoverable |

### Defining ruin for yourself

In this book, **ruin** means reaching a drawdown you've defined in advance as unacceptable, often 50%. You can choose a different level, such as 30%, if that's where you know your behaviour would break down.

### Time and opportunity

Ruin also costs time. An account that halves might take years to recover at sensible risk, years in which the trader could have been growing a healthy account instead. Avoiding deep drawdowns protects your future opportunities, not just your current balance.

### Why ruin deserves special attention

A trader can recover from almost any bad week, bad month or bad strategy, as long as they're not ruined. Ruin is the one outcome that ends everything. That makes avoiding it more important than any amount of extra growth.

> **Key idea:** Ruin isn't losing everything. It's losing enough that you can't, or won't, continue. Define that point for yourself, then make it extremely unlikely.

> **Practice:** Write down the drawdown at which you believe you would stop following your trading plan. That's your personal ruin level for the rest of this book.

## Probability Basics for Traders

### Independent events

Two events are **independent** if one doesn't affect the other. Each trade's outcome is often treated as independent of the last, although in practice markets and your own behaviour can link them (Book 45).

### Multiplying probabilities

The chance of several independent events all happening is found by multiplying their probabilities.

> **Example:** A strategy loses 60% of its trades. The chance that any particular five trades all lose is 0.6 × 0.6 × 0.6 × 0.6 × 0.6 = 0.6⁵ = about 7.8%. The chance that any particular ten trades all lose is 0.6¹⁰ = about 0.6%.

### "Rare" events happen often

A 0.6% chance for any particular ten trades sounds remote. But over hundreds of trades, there are hundreds of overlapping groups of ten. The chance that a ten-loss streak appears **somewhere** is far higher, as the next chapter shows.

### The law of large numbers

Over many trades, results tend towards the strategy's true expectancy. Over a few trades, they can be almost anything. This is why a strategy must be judged on a large number of trades (Book 40), and why sizing must allow you to survive the short-term randomness to reach the long run.

### Expected value isn't what happens to you

A strategy's expectancy describes the average over a very large number of trades. You only ever experience one sequence of trades: yours. Two traders with the same strategy and the same size can have very different years, simply because their trades came in a different order. Sizing has to work for the unlucky version of your sequence, not just the average one.

### Gambler's fallacy

After several losses, many traders feel a win is "due". It isn't. If trades are independent, the chance of the next trade winning is the same as always. Increasing size because a win "must be coming" is one of the most common roads to ruin.

| Belief | Reality |
|---|---|
| "I've lost five in a row, so a win is due" | The next trade's odds haven't changed |
| "That losing streak was too long to happen by chance" | Long streaks are normal over many trades |
| "My strategy has a 40% win rate, so I'll win 4 of the next 10" | Anywhere from 0 to 10 is possible |

> **Practice:** Using your strategy's loss rate, calculate the chance that any particular 5, 8 and 10 trades in a row all lose.

## Losing Streaks: How Long, How Often

### The longest streak you'll see

The longest losing streak depends on your win rate and how many trades you take. The table shows typical longest streaks, from computer simulation:

| Win rate | 100 trades | 500 trades | 1,000 trades |
|---|---|---|---|
| 30% | About 11 | About 15 | About 17 |
| 40% | About 8 | About 11 | About 12 |
| 50% | About 6 | About 8 | About 9 |
| 60% | About 5 | About 6 | About 7 |

These are typical figures. Some traders will see longer streaks than these, and a few will see much longer ones.

### Streaks are almost certain

For a strategy with a 40% win rate over 200 trades, simulation shows:

| Losing streak of at least | Chance it happens at least once |
|---|---|
| 6 | About 98% |
| 8 | About 76% |
| 10 | About 38% |
| 12 | About 15% |

A trader with a 40% win rate who expects to avoid a streak of eight losses over 200 trades will very probably be disappointed.

### What streaks cost

| Losing streak | Drawdown at 1% risk | At 2% | At 5% |
|---|---|---|---|
| 6 | 5.9% | 11.4% | 26.5% |
| 10 | 9.6% | 18.3% | 40.1% |
| 15 | 14.0% | 26.1% | 53.7% |
| 20 | 18.2% | 33.2% | 64.2% |

At 1% risk, even a 20-trade losing streak is survivable. At 5%, a 15-trade streak, entirely possible for a strategy with a 30% win rate, is close to practical ruin.

### Streaks of wins mislead too

Long winning streaks happen by chance as well. A strategy with a 40% win rate will occasionally win six or seven trades in a row. Traders often take a winning streak as proof of skill and raise their size, just before the normal losing streaks return. Treat winning streaks with the same calm as losing ones.

### Lower win rates need smaller size

Strategies with low win rates, such as trend following (Book 26), have long losing streaks as a normal feature. They need smaller risk per trade than high-win-rate strategies, even if their expectancy is the same.

> **Practice:** Find the typical longest streak for your strategy's win rate and the number of trades you take in a year. Calculate the drawdown that streak would cause at your current risk per trade.

## Risk of Ruin: The Idea

**Risk of ruin** is the probability of reaching your ruin level at some point. It depends on three things:

| Factor | Effect |
|---|---|
| Edge | A larger edge lowers the risk of ruin |
| Size | Larger risk per trade raises it sharply |
| Ruin level | A deeper ruin level lowers it, but you must be able to tolerate the drawdown |

### A classic formula

For the simplest case, where each trade wins or loses the same fixed amount, there's a well-known formula:

**Risk of ruin = ((1 − edge) ÷ (1 + edge)) ^ units**

- **Edge** is the win rate minus the loss rate, for example 55% − 45% = 0.10.
- **Units** is how many losing trades it would take to lose the whole account at a fixed bet size.

> **Example:** A strategy wins 55% of the time and wins or loses the same amount each trade, so its edge is 0.10. Risking a fixed 10% of the starting account per trade (10 units), the risk of ruin is (0.9 ÷ 1.1)¹⁰ = about 13%. Risking a fixed 5% (20 units), it falls to about 1.8%. Risking a fixed 2% (50 units), it's about 0.004%.

### What the formula teaches

The formula is simplified: real trades don't win and lose equal fixed amounts, and most traders use fixed fractional sizing. But its message holds generally: risk of ruin falls **exponentially** as size decreases. Halving your risk per trade doesn't halve your risk of ruin; it can reduce it by a factor of ten or more.

### Edge alone isn't enough

A positive edge doesn't protect against ruin if size is too large. Even a strategy that wins most of the time can be ruined by risking too much per trade, because a normal losing streak can do the damage before the edge has time to work.

> **Practice:** Calculate the risk of ruin from the formula for an edge of 0.10 at 5, 10, 25 and 50 units. Note how quickly it falls.

## Risk of Ruin by Simulation

For real strategies, with uneven wins and losses, fixed fractional sizing and a ruin level other than zero, the most practical method is simulation.

### How a simulation works

1. Start with an account balance of 1.
2. For each trade, draw a random result based on your strategy: for example, a 40% chance of +2R and a 60% chance of −1R. Or draw a random trade from your actual trade log.
3. Apply the result at your risk per trade.
4. Track the peak and check whether the drawdown from the peak reaches your ruin level.
5. Repeat for the number of trades you'll take, such as 500.
6. Run the whole process thousands of times and count how often ruin occurred.

A spreadsheet with a random-number function can do this for a few hundred runs. Simple programs can do tens of thousands in seconds.

### Using your own trades

Drawing results from your actual trade log, rather than from fixed win and loss figures, captures the real shape of your results: the occasional large loss from slippage, the spread of winning sizes, and the costs. This is the same idea as shuffling your trades (Book 44), extended to many runs.

### Reading the results

| Result | Meaning |
|---|---|
| Ruin in under 1% of runs | Size is conservative for this edge |
| Ruin in 1%–5% of runs | Uncomfortable; consider reducing size |
| Ruin in more than 5% of runs | Size is too large for this edge |
| Ruin in most runs | The strategy has no edge, or size is far too large |

### How many runs?

A few dozen runs show the general picture. A few hundred give a reasonable estimate of common outcomes, such as the chance of a 20% drawdown. Rare outcomes, such as a 1% chance of ruin, need thousands of runs to estimate reliably, because they only appear a handful of times even then.

### Simulations have limits

A simulation only knows what you tell it. If your trade log doesn't include a gap, an exchange failure or a period of much worse performance, the simulation won't either. Treat simulated risk of ruin as a minimum, not a guarantee.

> **Practice:** Set up a simple simulation in a spreadsheet for your strategy, using 200 trades and at least 100 runs. Record how often a 30% drawdown occurred at your current risk per trade.

## How Size Changes Ruin

### The size table

For a strategy that wins 40% of trades at +2R and loses 60% at −1R, an expectancy of +0.2R, simulation over 500 trades gives:

| Risk per trade | Chance of a 20% drawdown | Chance of a 50% drawdown |
|---|---|---|
| 0.5% | Under 1% | Practically zero |
| 1% | About 19% | Practically zero |
| 2% | About 95% | About 2% |
| 3% | Practically certain | About 20% |
| 5% | Certain | About 84% |

### What the table shows

- At 0.5% to 1% risk, the strategy is very likely to survive 500 trades without a serious drawdown.
- At 2%, a 20% drawdown is almost certain, though ruin at 50% is still unlikely.
- At 3%, there's about a one-in-five chance of a 50% drawdown.
- At 5%, a 50% drawdown is more likely than not, with a winning strategy.

The jump from 1% to 3% risk doesn't triple the danger; it multiplies it many times over.

### Why the jump is so steep

Two things work against larger sizes at once. Each loss takes a bigger bite, so a losing streak goes deeper. And the account has to grow by more to recover from each deeper drawdown, so the next streak often arrives before the last one has been repaired. Small sizes keep both effects mild; large sizes let them compound.

### Size and the number of trades

The more trades you take, the more chances there are for a bad sequence. A risk level that's safe over 100 trades can be dangerous over 1,000. Active traders who take many trades a year need smaller risk per trade than those who take few.

### Size and your ruin level

If your personal ruin level is 30% rather than 50%, every figure in the right-hand column rises. Choose your risk per trade from **your** ruin level, not a textbook one.

> **Practice:** Run your simulation at 0.5%, 1%, 2% and 3% risk per trade. Record the chance of reaching your personal ruin level at each, and choose the highest risk with a chance below 1%.

## How Edge Changes Ruin

### The edge table

The same simulation at different win rates, all with winners of +2R, over 500 trades:

| Win rate | Expectancy | Chance of a 50% drawdown at 1% risk | At 2% risk |
|---|---|---|---|
| 33.3% | 0 (no edge) | High, and rising with more trades | About 62% |
| 35% | +0.05R | About 1% | About 36% |
| 40% | +0.20R | Practically zero | About 2% |
| 45% | +0.35R | Practically zero | Practically zero |

### What the table shows

- With no edge, ruin is just a matter of time at any size.
- A small edge is very sensitive to size: at 35% wins, 2% risk carries a one-in-three chance of a 50% drawdown, while 1% carries about one in a hundred.
- A larger edge allows more room, but even then, size needs to stay moderate.

### You don't know your true edge

Your edge is estimated from a limited sample (Book 46). If you think your win rate is 40% but it's really 35%, a size that seemed safe can carry a much higher risk of ruin. This is the strongest argument for choosing your size as if your edge were smaller than your test suggests.

### Edges shrink

Markets change, other traders discover similar ideas, and costs rise. A strategy's edge is often smaller in live trading than in testing, and smaller still a few years later. Sizing that only works if the edge stays at its best is fragile.

> **Example:** A trader's test shows a 40% win rate, and they risk 2% per trade, with a simulated 2% chance of a 50% drawdown. In live trading, costs and execution reduce the true win rate to 35%. Their real chance of a 50% drawdown over 500 trades is now about 36%. Had they risked 1%, it would have been about 1%.

> **Practice:** Rerun your simulation with a win rate five percentage points lower than your test result. Record how much the chance of ruin changes at your current risk.

## Ruin From Outside the Strategy

Simulations based on your trade log assume the future looks like the past. Some of the largest threats to an account don't appear in any trade log until they happen.

### Fat tails

Financial markets have **fat tails**: extreme moves happen far more often than simple statistical models predict. Crypto has seen falls of 30% or more in a day several times in its history. A stop doesn't help if price jumps past it.

### Outside risks

| Risk | How it causes ruin | Defence |
|---|---|---|
| Gaps and cascades | Stops fill far beyond their levels (Book 36) | Smaller size; limited total and weekend risk |
| Correlated positions | Many stops hit at once (Book 45) | Bucket limits |
| High leverage | Liquidation before the stop (Book 47) | Low effective leverage; liquidation buffers |
| Exchange failure | Funds frozen or lost (Book 10) | Spread holdings; don't keep more on an exchange than necessary |
| Operational errors | Wrong size, missing stop, wrong direction | Checklists; confirm orders before sending |
| Behaviour | Revenge trading, abandoning rules (Book 44) | Drawdown limits; process reviews |

### Tail events in your simulation

You can make your simulation more realistic by adding rare large losses. For example, add a 1-in-200 chance on each trade of a loss three times the planned size, representing a gap or a slipped stop. Compare the results with and without it. If a few rare large losses change your risk of ruin a lot, your size is too large to absorb the unexpected.

### One decision can do it

Most accounts that are ruined aren't ruined by a long, slow series of normal losses. They're ruined by one or two decisions that broke the plan: a position ten times the normal size, a stop removed, a leveraged trade held through a crash. The mathematics of this book assume you follow your rules. Your rules have to be designed to make breaking them difficult (Book 49).

> **Example:** A trader with a well-tested strategy and 1% risk per trade has a simulated chance of ruin close to zero. One evening, they open a trade at 15× their normal size "just this once", without a stop, and it's caught in a liquidation cascade. A single trade costs 35% of the account, more than any losing streak their strategy had ever produced.

> **Practice:** List the outside risks in the table that apply to your trading, and write one specific defence you'll use against each.

## Building a Survival Budget

A **survival budget** brings together all the limits from this track into one set of rules, designed so that ruin is extremely unlikely.

### The parts

| Limit | Purpose | Book |
|---|---|---|
| Risk per trade | Keeps each loss small | 41, 46 |
| Total open risk | Limits loss if every stop is hit | 41 |
| Bucket limits | Limits correlated losses | 45 |
| Effective leverage | Limits damage from gaps and missing stops | 47 |
| Daily, weekly and monthly loss limits | Stop bad periods from spreading | 44 |
| Drawdown-based size reductions | Slow losses in deep drawdowns | 44 |
| Exchange exposure | Limits damage from a platform failure | 10 |

### A worked survival budget

> **Example:** A trader's personal ruin level is a 30% drawdown. Their strategy wins 40% of trades at +2R. Simulation over 500 trades puts the chance of a 30% drawdown at about 1.6% at 1% risk, and about 0.1% at 0.75% risk. If the true win rate were only 35%, the chance at 0.75% would rise to about 10%, which is why the other limits matter. Their budget:
> - Risk per trade: 0.75%.
> - Total open risk: 3%.
> - Crypto long bucket: 2%.
> - Effective leverage: 2× gross.
> - Daily loss limit: 1.5%; weekly: 3%; monthly: 6%.
> - Halve risk at a 10% drawdown; quarter it at 15%; stop and review at 20%.
> - No single exchange holds more than half of the trading funds.
>
> With these limits, the trader would have to break several rules at once to reach their ruin level.

### Layers of protection

Each limit is a layer. A gap can get past a stop, but not past a total risk limit and low leverage. A bad week can get past individual stops, but not past a weekly limit. Several layers, each imperfect, together make ruin very unlikely.

### Make the limits automatic where possible

Limits are only useful if they're followed. Where your platform allows it, enforce them with settings rather than willpower: maximum leverage settings, stop orders attached to every entry, alerts when daily losses reach the limit. The fewer limits that rely on a decision in the moment, the stronger the budget (Book 49).

### Review it

Review the budget when your account size, strategy, edge estimate or experience changes significantly, and at least every few months.

> **Practice:** Write your own survival budget using the table above, with a specific number for every limit.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Thinking only absolute ruin matters | Define your practical ruin level |
| Believing a win is "due" | Treat each trade as independent |
| Underestimating losing streaks | Use streak tables and simulation |
| Assuming a positive edge prevents ruin | Size decides survival too |
| Sizing from your best estimate of edge | Size as if the edge were smaller |
| Trusting simulations completely | Treat them as a minimum risk |
| Ignoring outside risks | Add layers: leverage, buckets, exchange limits |
| One "special" oversized trade | No exceptions to the survival budget |

### The core lessons

1. Losing streaks are longer and more common than intuition suggests.
2. Risk of ruin rises steeply as size increases.
3. A smaller edge than you think needs smaller size than you think.
4. The biggest threats often come from outside the strategy.
5. Layers of limits make ruin very unlikely; one broken rule can undo them all.

### A four-week practice plan

1. **Week 1:** define your ruin level and calculate streak probabilities for your win rate.
2. **Week 2:** build a simulation from your trade log and test different risk levels.
3. **Week 3:** rerun it with a lower win rate and higher costs, and choose your risk per trade.
4. **Week 4:** write your complete survival budget and check every practice trade against it.

> **Key idea:** Survival comes first. Define the drawdown you can't accept, use probability and simulation to size so that reaching it is extremely unlikely even if your edge is smaller than you hope, and build layers of limits so that no single event or decision can end the game.

> **Practice:** Add your ruin level, simulation results and survival budget to your written trading plan. This completes your Risk and Money Management section.
