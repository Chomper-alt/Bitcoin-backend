# Building Your Own Strategy

The books in this casebook have described complete trading strategies: trend following, pullbacks, breakouts, ranges, mean reversion, scalping, day, swing and position trading, news, gaps, momentum, counter-trend and session trading. None of them will suit every trader, and none should be traded exactly as written without testing. This final book of the Strategy Casebook shows you how to build a strategy of your own: how to start from a sound idea, turn it into rules precise enough to test, test it honestly, measure the results, avoid the traps that make tested strategies fail in real trading, and write it down as a plan you can follow. It's the process professional traders use, simplified for one person with a chart, a spreadsheet and a practice account.

## Why Build Your Own

### No strategy fits everyone

A strategy has to fit the market you trade, the time you have, your account size and your temperament. A trend-following system that holds positions for months suits someone very different from a scalper who trades for minutes. The strategies in this casebook are starting points, not finished products.

### Confidence comes from evidence

The hardest part of trading a strategy is following it through a losing streak. A trader who has tested the strategy, knows its expected losing streaks and has written its rules can keep following it when it's uncomfortable. A trader who copied it from someone else usually abandons it at exactly the wrong time (Book 8).

### What "building" means

Building a strategy doesn't mean inventing something nobody has thought of. Most good strategies combine well-known ideas: a trend filter, a setup, a trigger, a stop, an exit and a sizing rule. What makes a strategy yours is that you chose each part deliberately, tested the combination in your market, and know how it behaves.

### Expect most ideas to fail

Most strategy ideas don't survive honest testing. That isn't a failure of the process; it's the process working. Every idea you reject in testing is one you didn't lose money on. Professional traders test many ideas for each one they trade, and a beginner should expect the same.

### The process

| Stage | Question | Chapter |
|---|---|---|
| Idea | What market behaviour am I trying to profit from? | 2 |
| Rules | Exactly what will I do, and when? | 3 |
| Testing | What would have happened in the past? | 4 |
| Measuring | Are the results good enough? | 5 |
| Checking | Are the results real? | 6, 7 |
| Practice trading | Can I trade it in real time? | 8 |
| Writing and reviewing | How will I follow and improve it? | 9 |

> **Key idea:** A strategy is a set of written rules with evidence behind them. Without the rules you can't test it; without the evidence you can't trust it.

> **Practice:** List the casebook strategies that interest you most, and for each, note whether it fits the time you have, the markets you follow and the way you prefer to trade.

## Start With an Idea

Every strategy starts with an idea about market behaviour. A good idea explains **why** a pattern should exist, not just that it appeared on a few charts.

### Sources of ideas

- **Market behaviour covered in this academy:** trends persist (Book 26), stretched prices revert (Book 30), ranges hold until they break (Book 29), sessions differ (Book 39).
- **Your own observations:** something you notice repeatedly in your charts or journal.
- **Combinations:** a setup from one book with a filter from another, such as pullbacks only in top-ranked momentum markets (Book 37).

### Ask why it should work

| Reason | Example |
|---|---|
| Behaviour | Traders underreact to news, so trends continue |
| Structure | Stops cluster beyond obvious levels, so sweeps happen |
| Flows | Large participants trade at predictable times |
| Risk | The strategy is paid for accepting uncomfortable losses |

An idea with a sensible reason behind it is more likely to keep working than a pattern you found by searching charts with no explanation.

### Keep it simple

The best first strategy usually has one clear idea, one market or a small group of similar markets, and one timeframe. Complexity can be added later, if testing shows it helps.

> **Example:** A trader notices in their journal that their best trades were pullbacks in strong daily uptrends that ended at the EMA 20 during the London–New York overlap. Their idea: "In strong uptrends, buyers return at the EMA 20, and they're most active when Europe and the US are both trading." The idea combines behaviour from Books 27 and 39, with a reason behind each part.

> **Practice:** Write one strategy idea in a single sentence, followed by one sentence explaining why it should work.

## Turning an Idea Into Rules

An idea becomes a strategy when it's written as rules precise enough that two people following them would take the same trades.

### The parts of a strategy

| Part | Question | Example |
|---|---|---|
| Market | What do I trade? | BTC and ETH, spot or perpetuals |
| Timeframe | Which chart decides? | Daily for trend, 1H for entries |
| Condition | When is the strategy active? | Daily close above the EMA 50, EMA 20 above EMA 50 |
| Setup | What am I waiting for? | A pullback to within 0.5 ATR of the 1H EMA 20 |
| Trigger | What makes me enter? | A 1H close above the previous candle's high |
| Stop | Where am I wrong? | Below the pullback low, minus 0.2 ATR |
| Exit | How do I take profit? | Half at 2R, rest on a 1H close below the EMA 20 |
| Size | How much do I risk? | 0.75% of the account per trade |
| Limits | When do I stop trading? | Two losses in a day, 4% loss in a week |

### Make every rule testable

Each rule must have a yes-or-no answer you could check on a chart:

| Vague | Testable |
|---|---|
| "A strong trend" | "Daily close above the EMA 50, and EMA 20 above EMA 50" |
| "A good pullback" | "Price touches within 0.5 ATR of the 1H EMA 20" |
| "Bullish confirmation" | "A 1H close above the previous candle's high" |
| "A sensible stop" | "Below the pullback low, minus 0.2 ATR" |
| "Take profit when it looks done" | "Half at 2R, rest on a 1H close below the EMA 20" |

### Discretion

Some traders keep a small amount of judgement, such as skipping trades straight into a major level. That's acceptable if the judgement is written as a rule ("skip if a weekly level is within 1R of entry") and recorded every time it's used. Unrecorded judgement can't be tested or improved.

> **Practice:** Write your idea from the previous chapter as a complete set of rules, using every row of the parts table. Ask someone else, or yourself a day later, to apply the rules to five charts, and check that the same trades are found.

## Testing by Hand

A **backtest** applies your rules to past data to see what would have happened. You can do this by hand, with a chart and a spreadsheet, without any programming.

### How to test by hand

1. Choose a period: ideally at least two years, including different conditions such as a rising market, a falling market and a range.
2. Hide the future. Scroll the chart forward one candle at a time, so you can't see what happened next. Many charting platforms have a replay mode for this.
3. Apply the rules exactly. When a trade triggers, record it.
4. Record each trade's date, direction, entry, stop, exit, result in R and any notes.
5. Don't skip trades you think would have lost, and don't add trades the rules didn't give.

### How many trades?

A handful of trades tells you almost nothing. Aim for at least 30 trades as a minimum and 100 or more before drawing firm conclusions. A strategy that trades rarely may need a longer history or several similar markets to reach that number.

### A trade log

| Date | Market | Direction | Entry | Stop | Exit | Result (R) | Notes |
|---|---|---|---|---|---|---|---|
| 3 Mar | BTC | Long | 61,520 | 60,770 | 63,020 | +2.0 | Reached the 2R target |
| 9 Mar | ETH | Long | 3,410 | 3,350 | 3,350 | −1.0 | Stopped out next candle |
| 15 Mar | BTC | Long | 64,100 | 63,250 | 64,180 | +0.1 | Closed early on EMA exit |

### Testing with software

Some charting platforms let you write simple rules and test them automatically on years of data in seconds. Automated tests are fast and remove some human error, but they bring their own risks: it's easy to test hundreds of setting combinations and pick the best, which is overfitting by another name (Chapter 6). If you use software, write the rules by hand first, test them once, and treat the automated result as a check on your hand test rather than a replacement for understanding the trades.

### Include costs

Record every trade's fees and an estimate of slippage, in R. For short-term strategies, costs can turn a profitable test into a losing one (Book 31).

> **Practice:** Test your rules by hand on at least 30 historical trades, recording every trade in a log like the one above.

## Measuring Results

Once you have a log, measure it. A few numbers describe almost everything important about a strategy.

### The key measures

| Measure | How to calculate | What it tells you |
|---|---|---|
| Win rate | Winning trades ÷ all trades | How often you win |
| Average win | Total R from winners ÷ number of winners | How much winners make |
| Average loss | Total R from losers ÷ number of losers | How much losers cost |
| Expectancy | Average R per trade, after costs | Whether the strategy makes money |
| Profit factor | Total R won ÷ total R lost | Gains compared with losses |
| Maximum drawdown | Largest fall from a peak in cumulative R | The worst period to sit through |
| Longest losing streak | Most consecutive losses | What you must tolerate |

### Measure in R, not money

Record results in R, the multiple of the amount risked, rather than in dollars or percentages. R makes trades with different stop distances and position sizes comparable, and it separates the strategy's edge from your sizing decisions. You can turn R into money later by multiplying by your risk per trade.

### Expectancy

The most important single number is expectancy:

**Expectancy = (win rate × average win) − (loss rate × average loss)**

> **Example:** A test of 60 trades has 24 winners averaging +2.1R and 36 losers averaging −0.9R. The win rate is 24 ÷ 60 = 40%. Expectancy = (0.40 × 2.1) − (0.60 × 0.9) = 0.84 − 0.54 = **+0.30R per trade**. The profit factor is (24 × 2.1) ÷ (36 × 0.9) = 50.4 ÷ 32.4 = about **1.56**. If costs average 0.05R per trade, expectancy after costs is about +0.25R.

### What's good enough?

There's no universal answer, but as a rough guide for a hand-tested strategy:

- Expectancy after costs comfortably above zero, for example above +0.15R.
- Profit factor above about 1.3.
- A drawdown you could genuinely sit through at your planned risk.
- Results that aren't dependent on one or two huge winners.

### Losing streaks are normal

Even a profitable strategy will have long losing streaks. With a 40% win rate, a run of eight losses in a row has a small chance on any given eight trades, but over a few hundred trades it becomes likely, and the longest streak over 200 trades is often around ten. At 0.75% risk per trade, ten losses is a drawdown of about 7.5%. Knowing this in advance helps you keep following the rules when it happens.

> **Practice:** Calculate every measure in the table for your test. Then remove your single best trade and recalculate the expectancy. If it falls close to zero, the strategy depends too much on one trade.

## Avoiding Testing Traps

Backtests often look better than real trading. Most of the gap comes from a few well-known traps.

### Overfitting

**Overfitting** means adjusting the rules until they fit the past data perfectly. Each extra filter or tweaked setting removes a few losing trades from the test, but the result describes the past rather than a real pattern, and it usually fails in the future.

> **Example:** A trader's 60-trade test shows +0.30R expectancy. They add three filters: only trade on Tuesdays to Thursdays, only when RSI is between 42 and 58, and only after a candle with a lower wick longer than 0.3 ATR. The test now shows +0.65R, but on just 22 trades. Applied to the following six months of data, the filtered strategy makes +0.05R per trade, while the original rules make +0.24R. The filters had fitted the past, not improved the strategy.

### Signs of overfitting

- Many rules and precise settings, such as "RSI between 42 and 58".
- Large improvements from small changes to settings.
- Results that collapse when a setting changes slightly.
- A small number of trades after all the filters.

### Look-ahead bias

Using information that wasn't available at the time of the trade: for example, entering at the open of a candle based on that same candle's close, or using a daily close to decide a trade taken during the day. Hand testing with a replay mode, one candle at a time, prevents most of this.

### Survivorship bias

Testing only on markets that exist today ignores those that collapsed or were delisted (Book 37). In crypto, this is especially important: many coins that were popular a few years ago have lost almost all their value.

### Cherry-picking periods

Testing only on a strong bull market makes almost every long strategy look good. Include falling and sideways markets.

### Ignoring costs and slippage

Fees, spreads, slippage and funding all reduce real results. Include them in every test (Book 33).

> **Practice:** Review your test for each trap in this chapter. Write down one change you made, or would make, to remove each bias.

## Out-of-Sample and Forward Testing

The best defence against overfitting is testing on data the strategy has never seen.

### Splitting the data

1. **In-sample:** the period you use to develop and adjust the rules, for example the first two-thirds of your history.
2. **Out-of-sample:** a period you set aside and don't look at until the rules are final, for example the last third.
3. **Test once:** apply the final rules to the out-of-sample period, without further changes.

If the out-of-sample results are broadly similar to the in-sample ones, perhaps a little worse, that's encouraging. If they collapse, the strategy was probably overfitted.

### Other markets

A strategy built on BTC can also be tested on ETH or other large, liquid markets without changing the rules. A sound idea usually works, at least roughly, across similar markets. A strategy that works on one market only should be treated with suspicion.

### Robustness checks

Change each setting slightly, such as using an EMA 18 or 22 instead of an EMA 20, or a stop 0.3 ATR beyond the low instead of 0.2. A robust strategy's results change a little; an overfitted one's results change a lot.

| Check | Encouraging result | Warning sign |
|---|---|---|
| Out-of-sample | Similar, slightly weaker | Expectancy collapses |
| Other markets | Roughly similar | Works on one market only |
| Small setting changes | Results change a little | Results change a lot |

### Forward testing

**Forward testing** means applying the final rules to new data as it arrives, in real time, without trading. A few weeks of forward testing shows whether you can identify the setups as they happen, not only with hindsight.

> **Practice:** Apply your final rules to an out-of-sample period you haven't studied, then to one other market. Compare the expectancy in each with your original test.

## Practice Trading the Strategy

Testing shows what the rules would have done. Practice trading shows whether you can follow them in real time.

### Why practice trading is different

- Setups appear while you're busy, tired or distracted.
- You don't know the outcome, so doubts appear.
- Order types, fills and slippage are real (Book 2).
- Losing streaks feel different when they're happening now.

### How to practice trade a strategy

1. Trade only the strategy's rules, with its exact risk settings, on the practice account.
2. Record every trade in the same log format as your test, plus a note on how you felt and whether you followed every rule.
3. Record every setup you missed or skipped, and why.
4. Continue for at least 30 trades or two to three months, whichever is longer.

### Comparing practice results with the test

| Difference | Likely cause |
|---|---|
| Lower win rate | Entering early, or taking setups the rules didn't give |
| Smaller winners | Exiting early from fear |
| Larger losers | Moving stops or late exits |
| Fewer trades | Missing or skipping setups |
| Higher costs | Market orders, poor timing, slippage |

### Before risking real money

A strategy that works on the practice account still faces one more difference with real money: the emotions of real losses. If you ever move a tested strategy to a real account, start with a fraction of your planned risk, such as a quarter, and increase it only after your real results match your practice results over a meaningful number of trades. Never risk money you can't afford to lose (Book 10).

> **Example:** A trader's test shows +0.25R expectancy after costs. After 34 practice trades, their result is −0.05R. Their log shows that they closed seven winning trades early, before the 2R target, because of nerves, giving up about 0.30R per trade on average. Following the exit rule exactly would have brought the result close to the test. The strategy was fine; the execution needed work.

> **Practice:** Practice trade your strategy for 30 trades. Compare every measure with your test, and use the table above to explain each difference.

## Writing the Strategy Document and Reviewing It

The final step is writing the strategy down in a single document you can follow every day, and setting a schedule for reviewing it. This becomes part of your trading plan (Book 9).

### The strategy document

| Section | Contents |
|---|---|
| Idea | One sentence on what you're profiting from and why |
| Markets and timeframes | Exactly what you trade and which charts you use |
| Rules | Condition, setup, trigger, stop, exit, size and limits, all testable |
| Checklist | A short pre-trade checklist built from the rules |
| Expected results | Win rate, expectancy, drawdown and losing streak from testing |
| Stop rules | When you'll pause the strategy |
| Review schedule | When and how you'll review it |

### Keep it to one page

A strategy document longer than a page or two is hard to use in the moment. Keep the rules and checklist on the first page, where you'll see them before every trade, and put the test results and review notes after them.

### When to pause

Write down in advance what would make you stop trading the strategy and review it, for example:

- a drawdown 1.5 times larger than the largest in testing;
- a losing streak much longer than tested;
- a change in the market that removes the reason the strategy works.

Deciding this in advance prevents two opposite mistakes: abandoning a good strategy during a normal losing streak, and continuing a broken one because you hope it will recover.

### Reviewing and improving

Review the strategy at fixed intervals, such as monthly, using your journal. Change one thing at a time, test the change on past data and out-of-sample data before trading it, and record every version of the rules with the date it started. Most improvements come from better execution and fewer mistakes, not from new indicators.

### Combining strategies

Once one strategy is working, a second one that behaves differently, such as a range strategy alongside a trend strategy, can smooth your results, because each tends to do well when the other struggles. Add strategies one at a time, each with its own document and log, and watch your total risk when both are active (Book 7).

> **Practice:** Write your strategy document using the table above, including your pause rules and review schedule.

## Common Mistakes and the Road Ahead

### Common mistakes

| Mistake | Better habit |
|---|---|
| Starting with indicators instead of an idea | State the behaviour and why it should exist |
| Vague rules | Every rule has a yes-or-no answer |
| Too few test trades | 30 minimum, 100 or more preferred |
| Peeking at future candles | Test one candle at a time |
| Adding filters until the test looks perfect | Keep rules simple; check out-of-sample |
| Ignoring costs | Include fees, slippage and funding in every test |
| Skipping practice trading | Practice trade at least 30 trades |
| Changing rules after every loss | Review on a schedule, one change at a time |
| No pause rules | Decide in advance when to stop and review |

### Your strategy-building checklist

| Step | Done when |
|---|---|
| Idea | One sentence, with a reason |
| Rules | Two people would find the same trades |
| Test | At least 30 trades, costs included, no look-ahead |
| Measures | Expectancy, profit factor, drawdown and losing streak calculated |
| Checks | Out-of-sample, another market and small setting changes |
| Practice trading | At least 30 real-time trades, compared with the test |
| Document | Written, with pause rules and a review schedule |

### A six-week practice plan

1. **Week 1:** write your idea and rules.
2. **Weeks 2–3:** test by hand on in-sample data and calculate the measures.
3. **Week 4:** run the out-of-sample, other-market and setting checks.
4. **Weeks 5–6:** forward test and begin practice trading; write the strategy document.

Continue practice trading until you have at least 30 trades and your results are close to the test.

### The road ahead

This book completes the Strategy Casebook. The next part of the academy, Risk and Money Management, goes deeper into position sizing, stop placement, exits, drawdowns, correlation and how much to risk, the parts of every strategy that decide whether a trader survives long enough for the edge to work.

> **Key idea:** A strategy you build yourself, from a sound idea, with testable rules, honest testing and real-time practice, is one you understand and can follow through the hard periods. That understanding is worth more than any strategy you could copy.

> **Practice:** At the end of the six weeks, write a one-page summary of your strategy: the idea, the rules, the test and practice results, and your decision on whether it's ready to become part of your trading plan.
