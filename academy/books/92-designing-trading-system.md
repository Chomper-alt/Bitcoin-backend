# Designing a Trading System

A strategy is an idea for finding trades. A **trading system** is everything needed to turn that idea into consistent results: which markets to trade, when to trade them, how to enter and exit, how much to risk, how positions interact, what to do when things go wrong and how the whole thing is reviewed and improved. Many traders have a reasonable strategy but no system around it. They size positions differently from day to day, trade markets that don't suit their approach, take too much combined risk in correlated positions and change rules after every loss. Book 40 showed how to build a single strategy. This book goes further, showing how to combine entries, exits, sizing, filters and portfolio rules into one coherent system, how to document it, how to test the whole system rather than its parts, and how to run and maintain it over time. Throughout, a single example system is built step by step, so you can see how each decision fits with the others.

## What Makes a System

### Strategy versus system

| Element | Strategy | System |
|---|---|---|
| Setup and entry | Yes | Yes |
| Stop and exit | Usually | Yes |
| Position sizing | Sometimes | Yes |
| Market selection | Rarely | Yes |
| Portfolio and correlation limits | No | Yes |
| Filters for market conditions | Sometimes | Yes |
| Routines and execution rules | No | Yes |
| Review and change process | No | Yes |

A system answers every question a trader faces, in advance, so that decisions in the moment become mechanical or tightly guided.

### Systems and confidence

A tested, written system gives you something to trust during bad periods. Instead of asking "am I a bad trader?" after five losses, you can ask "is this within the system's normal range?" That question has an answer, which makes the losses far easier to handle (Book 55).

### Why systems matter

Most costly trading mistakes happen when a decision is made under pressure without a prepared answer: whether to take a trade after three losses, how much to risk on a "high conviction" idea, whether to move a stop. A system removes many of those decisions from the moment (Book 52).

### Coherence

The parts of a system must fit together as a whole. A trend-following entry paired with a tight profit target cuts winners short and destroys the edge. A mean-reversion entry paired with a trailing stop gives back the gains it was designed to capture. Each part should support the same underlying idea about how the market really behaves.

### Simple systems survive

Professional systematic traders often run surprisingly simple rules. Simplicity makes systems easier to test, easier to follow under pressure and less likely to be overfitted. When two designs perform similarly, choose the one with fewer rules.

### Discretionary and systematic systems

A system doesn't have to be fully mechanical. Discretionary traders can have systems too: clear rules for markets, setups, risk and review, with judgement confined to defined areas, such as rating the quality of a setup. What matters is that the boundaries of judgement are written down.

> **Key idea:** A strategy finds trades; a system decides everything else. A coherent system, where every part supports the same idea, is what turns an edge into consistent results.

> **Practice:** List every decision you made on your last ten trades. Mark which ones were covered by a written rule and which were made in the moment.

## Starting With the Idea and the Trader

### The core idea

Every good system starts with a clear idea about why it should make money. Clear ideas make better systems.

| Core idea | Behaviour it relies on |
|---|---|
| Trends persist | Traders and investors under-react to new information, then follow the crowd (Book 26) |
| Extremes revert | Short-term overreaction in liquid markets (Book 30) |
| Breakouts expand | Volatility clusters; quiet periods are followed by active ones (Book 28) |
| Carry pays | Being paid to hold an asset, such as through funding or interest differences (Book 80) |

### Ideas without a reason

Patterns found by searching charts without a reason behind them, such as "BTC rises on the third Tuesday of each month", rarely last. If you can't explain why a pattern should exist and who is on the other side of the trade, treat it with great suspicion (Book 89).

### Fitting the trader

A system must fit the person running it, not just the market it trades.

| Question | Why it matters |
|---|---|
| How much time do I have each day? | Day trading systems need hours; daily-chart systems need minutes |
| How do I handle losing streaks? | Low-win-rate systems have long ones (Book 90) |
| How much capital do I have? | Small accounts limit diversification and some instruments |
| Which markets do I understand? | Knowledge of a market helps manage unusual events |
| Do I prefer rules or judgement? | Determines how mechanical the system should be |

> **Example:** A trader works full time and can spend about 30 minutes each evening on trading. A day-trading system is impossible for them. They choose a daily-chart trend-following system, with orders placed in the evening and stops held on the exchange, so nothing needs watching during the working day.

### The example system

The rest of this book builds one example system step by step:

| Feature | Choice |
|---|---|
| Core idea | Trends persist in liquid markets |
| Timeframe | Daily charts, reviewed each evening |
| Markets | BTC, ETH, a major stock index and gold |
| Account | $50,000 |
| Style | Fully rule-based, placed by hand |

> **Practice:** Write one sentence stating the core idea behind your system and three sentences explaining why it suits your time, temperament and capital.

## Market Selection and Filters

### Choosing markets

| Criterion | Reason |
|---|---|
| Liquidity | Tight spreads and reliable fills (Book 95) |
| Fit with the core idea | Trend systems need markets that trend; mean-reversion systems need markets that range |
| Diversification | Markets that don't all move together |
| Costs | Fees, spreads and funding that the edge can absorb |
| Trading hours | Compatible with your routine (Book 72) |

The example system trades BTC, ETH, a stock index and gold because they're liquid, have trended strongly at times and are driven by partly different forces (Book 85). BTC and ETH, however, are highly correlated, which the portfolio rules must handle.

### Starting small

A new system doesn't need many markets at first. Starting with two or three well-understood markets keeps the routine manageable and makes problems easier to spot. Markets can be added later, once the system runs smoothly and each addition has been tested.

### Regime filters

A **regime filter** decides when the system should be active. Trend systems lose money in choppy, directionless markets; filters can reduce those losses.

| Filter type | Example rule |
|---|---|
| Trend filter | Only take long trades when the 200-day average is rising |
| Volatility filter | Skip trades when volatility is extremely low or extremely high |
| Event filter | No new entries within a day of a major central bank decision (Book 84) |
| Liquidity filter | Avoid holidays and thin weekend markets for some instruments |

### Filters that turn off a market

Some filters apply to individual markets rather than the whole system. For example, a market might be paused if its spread or funding costs rise sharply, or during periods of exchange or regulatory uncertainty (Book 88). These filters protect against conditions the system wasn't designed for.

### Too many filters

Each filter removes some trades, good and bad. Too many filters leave a system that rarely trades and is likely overfitted to past data (Book 89). A good filter has a clear reason and improves results across many markets and periods, not just one.

### The example system's filters

| Filter | Rule |
|---|---|
| Direction | Long trades only when the 50-day average is above the 200-day; short trades only when it's below |
| Volatility | No new entries if the 20-day average true range is more than twice its one-year average |
| Events | No new entries on the day of a major central bank decision |

> **Practice:** List the markets your system trades and the reason each one was chosen. Write down every filter and the reason it exists.

## Entries

### Entry types

| Entry type | Description | Suits |
|---|---|---|
| Breakout | Enter as price moves beyond a range | Trend and momentum systems |
| Pullback | Enter after a move against the trend | Trend systems wanting better prices |
| Reversal | Enter after signs of a turn | Mean-reversion systems |
| Time-based | Enter at a set time or date | Seasonal or event systems |

### Order types and fills

The choice of order affects results. Market orders guarantee a fill but pay the spread and slippage. Limit orders get better prices but sometimes miss trades, often the best ones, because strong moves don't come back to fill them. Stop orders enter breakouts automatically but can slip in fast markets (Book 95).

### Entry precision

Entries must be precise enough that two people following the rules would take the same trades. The entry should define the trigger, the order type and when the order is valid.

### The example system's entry

| Element | Rule |
|---|---|
| Trigger | Price closes at a new 50-day high (for longs) or low (for shorts) |
| Order | Market order at the next day's open |
| Validity | If the open gaps more than one average true range beyond the signal close, skip the trade |

The gap rule avoids entering at a price far worse than the signal, which would distort the risk on the trade.

### Re-entry rules

Trend systems are often stopped out just before a trend resumes. A re-entry rule, such as allowing a new entry if price makes a fresh 50-day high after a stop, keeps the system in major trends. Without one, the system may miss the moves that pay for its losses.

### Entries matter less than most traders think

Traders often spend most of their effort perfecting entries. In many systems, exits and position sizing have a larger effect on results. A reasonable entry combined with good exits and sound sizing usually beats a brilliant entry with poor risk management.

> **Example:** A trader tests the example system's exit and sizing rules with entries on random days, only in the direction of the trend filter. The random entries still produce a small positive result over many trades, because the exits let winners run and cut losers. The real entry rule improves results further, but much of the edge comes from the exits and the trend filter.

> **Practice:** Write your entry rule so precisely that someone else could follow it without asking a question, including what happens if price gaps.

## Exits

### Types of exit

| Exit | Purpose |
|---|---|
| Initial stop | Limits the loss if the trade is wrong (Book 42) |
| Trailing stop | Locks in gains as the trade moves favourably |
| Profit target | Takes profits at a planned level |
| Time stop | Closes trades that go nowhere |
| Signal exit | Closes when the opposite signal appears |

### Matching exits to the idea

| System type | Typical exits |
|---|---|
| Trend following | Wide initial stop, trailing stop, no fixed target |
| Mean reversion | Fixed target near the average, time stop, firm initial stop |
| Breakout | Stop inside the range, trailing stop or partial target |

### The example system's exits

| Exit | Rule |
|---|---|
| Initial stop | Three times the 20-day average true range from entry |
| Trailing stop | The highest close since entry minus three average true ranges, for longs, moved only in the trade's favour |
| Signal exit | Close if price makes a 25-day low (for longs) or high (for shorts) |

### Partial exits

Some systems take part of a position off at a target and trail the rest. This smooths results and can make the system easier to follow emotionally, but it usually reduces the gains from the largest trends. Test both versions and choose consciously rather than by habit.

### Stops on the exchange

Placing stop orders with the broker or exchange, rather than relying on watching prices, ensures the exit happens even if you're away or your connection fails. For a system run in the evenings, like the example, this is essential.

### Exits create the payoff shape

Exits largely decide the overall distribution of results. The example system's exits produce many small losses and occasional large wins: a low win rate with large average winners. Knowing this in advance prepares the trader for long losing streaks (Book 90).

> **Practice:** For your system, describe the expected payoff shape: roughly how often you'll win, the typical size of wins and losses, and whether results depend on a few large trades.

## Position Sizing

### Sizing by risk

The most common method sizes each position so that the distance to the stop equals a fixed fraction of account equity (Book 41).

> **Example:** The example system risks 1% of its $50,000 account, or $500, on each trade. BTC's 20-day average true range is $2,500, so the initial stop is $7,500 from entry. Position size is $500 ÷ $7,500, or about 0.067 BTC. At a price of $100,000, that's about $6,700 of BTC. If volatility doubles, the stop widens and the position automatically halves.

### Why volatility-based sizing works

Sizing by risk gives each trade a broadly similar impact on the account, whatever the market's volatility. Without it, trades in volatile markets dominate results and drawdowns.

### Choosing the risk fraction

| Risk per trade | Typical use |
|---|---|
| 0.25–0.5% | Systems with many simultaneous positions or long losing streaks |
| 0.5–1% | Common for individual traders |
| Above 2% | Risky; deep drawdowns become likely during normal losing streaks (Book 48) |

Simulating losing streaks, as described in Book 90, helps choose a fraction you can live with. If an eight-trade losing streak would cost more than you can tolerate emotionally or financially, reduce the fraction.

### Leverage and sizing

Leverage doesn't change the risk of a trade sized by its stop distance; it only changes how much margin is used. The danger comes when leverage is used to increase position size beyond what the risk rules allow (Book 47). Keep sizing rules in charge, and treat leverage as a tool for margin efficiency only.

### Minimum sizes and rounding

Some instruments trade only in whole units, such as futures contracts and some options. If the calculated size is smaller than the minimum, the trade must be skipped or the market dropped, not traded at a larger size than the rules allow (Book 73).

> **Practice:** Calculate the position size for your next trade using your risk fraction, account size and stop distance. Check whether your instruments allow sizes that small.

## Portfolio Rules

### Total open risk

**Open risk**, or portfolio heat, is the total amount that would be lost if every open position hit its stop. Setting a maximum prevents the system from building dangerous combined exposure.

| Rule | Example system setting |
|---|---|
| Risk per trade | 1% |
| Maximum open risk | 4% |
| Maximum open risk in correlated markets | 1.5% for BTC and ETH combined |
| Maximum positions | Four |

### Correlation

BTC and ETH often move together, so two positions in them behave almost like one large position (Book 45). The example system treats them as a group, limiting their combined risk. When both signal at once, each is traded at 0.75% risk rather than 1%.

### Long and short balance

A system that trades both directions can end up with all positions on one side, such as all long during a broad rally. This concentrates risk in one direction. Some traders cap the total risk in long or short positions, for example 3% in either direction.

### Which signal to take

When there are more signals than allowed by the limits, the system needs a rule to choose. Options include taking the first signal, the strongest trend or the least correlated with existing positions. Whatever the choice, it must be written down and applied consistently.

### Cash and margin limits

Even with risk limits, positions use margin or cash. Set a maximum share of the account committed to margin, leaving a buffer for adverse moves and new signals. A system that runs out of available margin during a volatile period may be forced to close positions at the worst time (Book 79).

### Drawdown rules

| Drawdown from peak | Action |
|---|---|
| 10% | Review execution and rule-following |
| 15% | Reduce risk per trade by half |
| 20% | Stop new trades and conduct a full review (Book 44) |

Decide these levels before trading, with reference to the system's tested drawdowns. A drawdown within the tested range is normal; one far beyond it suggests something has changed.

> **Practice:** Set your maximum open risk, correlation group limits and drawdown rules. Write down how you'll choose between signals when limits are reached.

## Documenting and Testing the System

### The system document

A written system document turns the design into a clear reference you follow every day.

| Section | Content |
|---|---|
| Core idea | Why the system should work |
| Markets and timeframe | What and when |
| Filters | When the system is active |
| Entry | Exact trigger and order rules |
| Exits | Stops, trailing stops, targets, time stops |
| Sizing | Risk fraction and calculation |
| Portfolio rules | Open risk, correlation and drawdown limits |
| Routine | Daily and weekly tasks (Book 53) |
| Exceptions | What to do with gaps, outages and unusual events |
| Review process | How and when the system is evaluated and changed |

### Testing the whole system

Always test the complete system, including filters, sizing and portfolio rules, not just the entry and exit. Portfolio rules can change results considerably, because they decide which trades are taken and at what size (Book 89).

### What to look for

| Check | Question |
|---|---|
| Expectancy | Is there an edge after costs? |
| Drawdowns | Are the worst periods tolerable? |
| Losing streaks | How long have they lasted? |
| Contribution by market | Does one market drive all the profit? |
| Robustness | Do small changes in parameters change results drastically? |
| Out-of-sample results | Does the system work on data not used to build it? |

### Benchmarking the system

Compare the system's tested results with a simple alternative, such as holding the same markets in equal amounts. If the system can't beat a passive approach after costs, or doesn't offer much smaller drawdowns, its complexity may not be worth it.

### Forward testing the routine

Before trading real money, run the system's daily routine for several weeks with no or very small positions. This checks that the routine fits your life and that the rules are clear in practice, not just on paper.

> **Practice:** Write your system document using the sections in the table. Keep it to two or three pages so it can be read quickly.

## Running and Maintaining the System

### Daily routine

The example system's evening routine takes about 20 minutes:

1. Update prices and calculate averages, highs, lows and average true ranges.
2. Check filters and look for new signals.
3. Calculate position sizes and check portfolio limits.
4. Prepare orders for the next open.
5. Update trailing stops on open positions.
6. Record everything in the journal (Book 50).

### Weekly and monthly reviews

| Review | Focus |
|---|---|
| Weekly | Rule-following, execution, upcoming events |
| Monthly | Performance against expectations; costs and slippage (Book 54) |
| Quarterly | Robustness, market selection, whether the core idea still holds |

### Recording execution quality

For each trade, note the signal price and the actual fill. Over time, the average difference shows your real slippage, which can be compared with the assumptions used in testing (Book 89). Rising slippage may mean a market has become less liquid or that orders should be placed differently.

### Changing the system

Change the system only through a deliberate, written process, never on impulse:

1. Identify a problem using enough evidence, not one painful trade.
2. Propose a specific change with a clear reason.
3. Test the change on historical data, including out-of-sample data.
4. Introduce it from a set date, recorded in the system document.
5. Review its effect after a meaningful sample.

### Keeping a change log

Record every change to the system with its date, reason and evidence. Over time, the change log shows whether changes have improved results or simply chased recent performance. It also prevents slow, unrecorded drift away from the tested rules.

### When rules and reality conflict

Occasionally, events fall outside the system's rules, such as an exchange outage or a market closure. The system document should include an exceptions section; when something new happens, handle it cautiously, record what you did and add a rule for next time.

> **Practice:** Write your daily routine as a numbered checklist and time it over a week.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Parts that don't fit together | Check every part supports the core idea |
| A system that doesn't fit your life | Match timeframe and routine to your time |
| Too many filters | Keep only filters with clear reasons |
| Focusing only on entries | Give exits and sizing equal attention |
| Ignoring correlation | Group correlated markets |
| No drawdown rules | Set them before trading |
| Changing rules after losses | Follow a change process |
| No written document | Write it down and follow it |

### System design checklist

1. Is the core idea clear and plausible?
2. Does the system fit my time, temperament and capital?
3. Are markets, filters, entries and exits precise and coherent?
4. Is position sizing based on risk and volatility?
5. Are open risk, correlation and drawdown limits defined?
6. Has the complete system been tested, including portfolio rules?
7. Is there a written document, routine and change process?

### A four-week practice plan

1. **Week 1:** define the core idea, markets and filters.
2. **Week 2:** define entries, exits and the expected payoff shape.
3. **Week 3:** define sizing and portfolio rules, then test the complete system.
4. **Week 4:** write the system document and forward test the routine.

> **Key idea:** A trading system answers every important question in advance. Build it around one clear idea, make every part support that idea, size by risk, limit combined exposure, write it down and change it only through a deliberate process.

> **Practice:** Use the system design checklist to review your current approach and fix the weakest area first.
