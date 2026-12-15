# Measuring Your Performance

"Am I getting better?" is one of the most important questions a trader can ask, and one of the hardest to answer. Account balances swing with luck, a good month can follow a bad process, and a bad month can follow a good one. To know whether you're really improving, you need the right statistics, calculated the right way, on enough trades to mean something. This book explains the core statistics every trader should track, the risk and consistency measures that show how rough the ride is, how sample size affects what you can conclude, how to measure the quality of your execution, how to compare live results with your tests, how to tell whether you're improving over time, and how to put it all together in a simple performance dashboard.

## Why Measure

### The balance isn't enough

Your account balance tells you where you are, but not why. A rising balance might come from a good process, from luck, or from one large trade that hides many problems. A falling balance might be a normal drawdown in a good strategy, or a sign that something is wrong (Book 44).

### What measurement gives you

| Question | Measure |
|---|---|
| Does my strategy make money? | Expectancy, profit factor |
| How rough is the ride? | Drawdown, losing streaks, monthly variation |
| Is my edge real or luck? | Sample size and confidence ranges |
| Am I executing well? | Slippage, exit efficiency, discipline score |
| Is live trading matching my tests? | Comparison with tested results |
| Am I improving? | Rolling statistics over time |

### What not to obsess over

Checking your profit and loss many times a day doesn't measure anything useful; it mostly produces emotion. Day-to-day changes in the balance are dominated by noise. Look at statistics at the scheduled times in your routines (Book 53), and leave the balance alone in between.

### Measure in R

As throughout this academy, measure results in R, the multiple of the amount risked per trade (Book 40). R makes trades of different sizes comparable and separates the quality of your trading from changes in your risk level or account size.

### Measure from your journal

Everything in this book comes from a well-kept journal (Book 50). If your journal is incomplete or inconsistent, fix that first: statistics calculated from poor records are worse than none, because they create false confidence.

> **Key idea:** You can't manage what you don't measure. The right statistics, calculated honestly on enough trades, show whether your trading works and whether it's getting better.

> **Practice:** Write down the statistics you currently track, if any. Note which of the questions in the table you can't answer yet.

## The Core Statistics

### The four essentials

| Statistic | Calculation |
|---|---|
| Win rate | Winning trades ÷ all trades |
| Average win | Total R from winners ÷ number of winners |
| Average loss | Total R from losers ÷ number of losers |
| Expectancy | Total R ÷ number of trades |

### A worked example

> **Example:** A trader's journal has 150 trades: 62 winners averaging +1.9R and 88 losers averaging −0.95R.
> - Win rate: 62 ÷ 150 = 41.3%.
> - Total R from winners: 62 × 1.9 = 117.8R.
> - Total R from losers: 88 × 0.95 = 83.6R.
> - Total: 117.8 − 83.6 = +34.2R.
> - Expectancy: 34.2 ÷ 150 = about **+0.23R per trade**.

### Profit factor

**Profit factor = total R won ÷ total R lost**

In the example, 117.8 ÷ 83.6 = about **1.41**. A profit factor above 1 means the strategy made money; below 1 means it lost.

### Payoff ratio

**Payoff ratio = average win ÷ average loss**

In the example, 1.9 ÷ 0.95 = 2.0. The payoff ratio and win rate together determine expectancy, and they're closely linked: strategies with high payoff ratios usually have lower win rates, and the other way round.

| Win rate | Payoff ratio needed to break even |
|---|---|
| 25% | 3.0 |
| 33% | 2.0 |
| 40% | 1.5 |
| 50% | 1.0 |
| 60% | 0.67 |

### Averages and outliers

An average can be pulled a long way by one unusual trade. A single +12R winner in 50 trades adds 0.24R to the expectancy on its own. Look at the **median** result, the middle trade when all are sorted, alongside the average. If the average is far above the median, a few large trades are carrying the results, which the consistency chapter explores further.

### Breakeven trades

Decide how to count trades that close at or near zero, such as those stopped at breakeven (Book 43), and apply the same rule every time. Many traders count anything between −0.1R and +0.1R as a "scratch" and track scratches separately, so they don't distort the win rate.

### Costs

Calculate every statistic after fees, funding and slippage, using the actual fills recorded in your journal. Statistics before costs describe a strategy you can't actually trade.

> **Practice:** Calculate the win rate, average win, average loss, expectancy, profit factor and payoff ratio for all the trades in your journal, after costs.

## Risk Statistics

The core statistics tell you how much you make on average. Risk statistics tell you how painful it is along the way.

### The main measures

| Statistic | What it shows |
|---|---|
| Maximum drawdown | The largest fall from a peak, in R or percent (Book 44) |
| Average drawdown | How deep drawdowns typically are |
| Longest drawdown | The longest time spent below a previous peak |
| Recovery time | How long it took to recover from the largest drawdown |
| Longest losing streak | Most consecutive losses (Book 48) |
| Largest single loss | Whether any loss far exceeded the plan |

### Return relative to drawdown

A useful single number compares your total return with your worst drawdown:

**Return-to-drawdown ratio = total R ÷ maximum drawdown in R**

> **Example:** The trader in the previous chapter made +34.2R over 150 trades. Their maximum drawdown was 9.5R. The return-to-drawdown ratio is 34.2 ÷ 9.5 = 3.6. A ratio above about 2 over a meaningful period suggests the returns are reasonably large compared with the pain of the drawdowns.

### Worst day and worst week

Also record your worst single day and worst single week in R. These show how bad a short period can get, which matters for setting daily and weekly loss limits (Book 44). If your worst day was 6R when your daily limit is 2R, the limit wasn't followed, or losses slipped far beyond their stops.

### Largest loss compared with plan

Check whether any single loss was much larger than 1R. Losses of 2R, 3R or more point to slippage, gaps, moved stops or oversizing (Books 42 and 47). Even one or two such losses can wipe out many trades' worth of edge.

### Compare with what you expected

Compare your actual drawdowns and losing streaks with the ranges from your shuffled tests and simulations (Books 44 and 48). A drawdown inside the expected range is normal, however unpleasant. One well outside it is a signal to run the diagnostic checklist in Book 44.

### Risk statistics change with risk per trade

In percentage terms, drawdowns scale with your risk per trade: a 9.5R drawdown is 9.5% at 1% risk and 4.75% at 0.5%. Measuring in R lets you compare across changes in risk, and then translate into percentages at your chosen level (Book 46).

> **Practice:** Calculate your maximum drawdown, longest drawdown, longest losing streak, largest single loss and return-to-drawdown ratio.

## Consistency Statistics

Two traders can have the same total result with very different journeys. Consistency statistics describe how smooth or rough the journey is.

### Monthly results

Group your results by calendar month, after costs, and look at:

- the percentage of months that were profitable;
- the best and worst months;
- how much monthly results vary.

> **Example:** Over twelve months, a trader has eight profitable months and four losing ones. Their best month was +9.1R and their worst −4.3R. Their total for the year is +34.2R. Even though a third of the months lost money, the year was strongly positive.

### Variation of trade results

The **standard deviation** of your results in R measures how widely individual trades vary around the average. Most spreadsheets calculate it with a single function. Strategies with large occasional winners, such as trend following, have high standard deviations; those with fixed targets have lower ones.

### Expectancy relative to variation

Dividing expectancy by the standard deviation of results gives a measure of how strong the edge is compared with the noise:

**Edge-to-noise ratio = expectancy ÷ standard deviation of R**

> **Example:** For the 150 trades above, the standard deviation of results is about 1.4R. The edge-to-noise ratio is 0.23 ÷ 1.4 = about 0.16. A higher ratio means smoother results and a clearer edge; a lower one means results are dominated by noise, and many trades are needed before the edge shows.

### Trades per month

Count trades per month as well. A month with three trades and a month with thirty aren't comparable, and a sharp change in the number of trades often signals a change in behaviour, such as overtrading after losses or hesitation after a drawdown, or a change in market conditions that produces fewer setups.

### The equity curve

Plot your cumulative R over time, trade by trade, with the date on the horizontal axis. A steadily rising curve with shallow dips suggests consistent performance. A curve that rises in a few sharp jumps, with long flat or falling periods between them, suggests results depend on a small number of large trades, which is normal for some strategies but needs patience.

### Dependence on a few trades

Remove your best five trades and recalculate the total. If the result falls close to zero or below, your performance depends on rare large winners. That's not necessarily a problem, but it means missing even one of those trades would have changed your year.

> **Practice:** Calculate your percentage of profitable months, your standard deviation of R, your edge-to-noise ratio, and your total without your five best trades.

## Sample Size and Confidence

Every statistic from a limited number of trades is an estimate. The question is how reliable it is.

### Expectancy has a margin of error

The likely range of your true expectancy depends on the number of trades and the variation of their results. A rough estimate of the range is:

**Expectancy ± 2 × (standard deviation ÷ √number of trades)**

> **Example:** For the 150 trades with expectancy +0.23R and standard deviation 1.4R: 1.4 ÷ √150 = 1.4 ÷ 12.2 = about 0.115. The likely range is 0.23 ± 0.23, roughly **0 to +0.46R**. Even after 150 trades, the data can't completely rule out that the true edge is close to zero.

### How the range narrows

| Trades | Approximate margin (±) for a standard deviation of 1.4R |
|---|---|
| 30 | ±0.51R |
| 100 | ±0.28R |
| 300 | ±0.16R |
| 1,000 | ±0.09R |

With 30 trades, the margin is larger than most strategies' expectancy. That's why 30 trades is a minimum for testing, and why firm conclusions need hundreds (Book 40).

### What this means in practice

- Be cautious about calling a strategy "proven" from a few dozen trades.
- Be equally cautious about calling it "broken" after a few bad weeks.
- Combine evidence: historical tests, out-of-sample tests, practice trades and live trades together give a larger sample than any one alone.
- Size as if the true edge were towards the lower end of the range (Book 46).

### Win rate has a margin too

The same caution applies to the win rate. With 100 trades and a 40% win rate, the true win rate could reasonably be anywhere from about 30% to 50% (Book 46). A swing of that size changes expectancy a great deal, which is why sizing and confidence should both allow for it.

### Comparing two periods or setups

The same caution applies when comparing setups, months or time periods. A difference of 0.2R per trade between two setups with 25 trades each is well within the noise. Look for differences that persist across larger samples.

> **Practice:** Calculate the likely range of your expectancy using the formula. Write down how many more trades you'd need to halve the margin.

## Execution Statistics

A good strategy can be ruined by poor execution. These statistics measure how well you carry out your plan, separately from whether the plan itself is good.

### The main measures

| Statistic | Calculation | Shows |
|---|---|---|
| Entry slippage | Actual entry − planned entry, in R | Fill quality |
| Stop slippage | Actual exit − stop level on stopped trades, in R | Fill quality at stops (Book 42) |
| Exit efficiency | Result ÷ maximum favourable excursion | How much of each move you kept (Book 43) |
| Discipline score | Trades with all rules followed ÷ all trades | Rule-following (Book 49) |
| Missed-trade rate | Valid setups not taken ÷ all valid setups | Hesitation (Book 50) |
| Costs as share of profit | Fees and funding ÷ gross profit | Cost drag |

### Holding time

Compare the average holding time of winners and losers. If losers are held much longer than winners, you may be cutting winners short and letting losers run, the disposition effect (Book 51). If both are much shorter than your tests suggested, you may be exiting early on both sides.

### Disciplined versus undisciplined trades

The most revealing execution statistic is usually the comparison of trades that followed every rule with those that didn't. If disciplined trades have a clearly better expectancy, improving discipline is the fastest way to improve results.

### Execution by conditions

Break execution statistics down by time of day, market and volatility. Slippage that's small on BTC during busy hours may be large on smaller coins at quiet times, and exit efficiency often falls when you're trading late or tired. These patterns help decide where and when you trade, not just how (Book 39).

### Missed trades

Missed trades don't appear in your results, but they affect them. If you skip a quarter of your valid setups, and those setups have positive expectancy, your results are a quarter smaller than they should be, or worse if the trades you skip are disproportionately the winners.

> **Example:** A trader records 40 valid setups in a month and takes 31 of them, a missed-trade rate of 22.5%. The 31 trades made +6.2R. The 9 missed setups would have made +4.1R, mostly from two large winners skipped after a losing streak. Missing trades cost more than any single mistake in the month.

> **Practice:** Calculate your entry and stop slippage, exit efficiency, discipline score, missed-trade rate and costs as a share of gross profit.

## Comparing Live Results With Tests

Your strategy test (Book 40) gives a benchmark for every statistic in this book. Comparing live or practice results with it shows exactly where the differences lie.

### The comparison table

| Statistic | Test | Live | Likely cause of a large gap |
|---|---|---|---|
| Win rate | 42% | 40% | Late entries, taking setups the rules didn't give |
| Average win | +2.0R | +1.7R | Early exits |
| Average loss | −1.0R | −1.05R | Slippage, moved stops |
| Trades per month | 22 | 15 | Missed setups |
| Expectancy | +0.26R | +0.05R | Combination of the above |

### Reading the gaps

- **Small gaps** are normal: tests are idealised, and live samples are smaller.
- **Gaps in one statistic** point to a specific execution problem.
- **Gaps in every statistic** may mean the market has changed, or the test was overfitted (Book 40).

### Check the sample size first

Before concluding that live results differ from tests, check whether the difference is larger than the margin of error. With 40 live trades, a gap of 0.2R in expectancy may simply be noise.

### Practice and real money

If you ever trade real money elsewhere, compare it separately with your practice results. Real-money results are often weaker at first, as emotions affect execution. The size of that gap, measured with the execution statistics in this book, shows how much work remains before your real trading matches your practice.

### Use the comparison to focus

The comparison usually points clearly to one or two areas: exits, entries, missed trades or costs. Those become the focus of your weekly and monthly reviews (Book 53).

> **Practice:** Build the comparison table for your own strategy, using your test results and at least 30 live or practice trades. Identify the largest gap and its most likely cause.

## Are You Improving?

### Rolling statistics

A **rolling** statistic is recalculated each time a new trade is added, using only the most recent trades, such as the last 30 or 50. Plotting rolling expectancy and rolling discipline score shows trends over time that totals hide.

> **Example:** A trader plots rolling 50-trade expectancy. It starts at around +0.05R, rises to about +0.25R over the following months as their discipline score climbs from 70% to 90%, then dips to +0.10R during a ranging market that their trend strategy struggles in. The chart shows both genuine improvement in execution and a normal market-driven dip.

### Compare like with like

When comparing periods, make sure they're comparable: similar market conditions, the same strategy rules and enough trades in each. Improvement during a strong trending market may reflect the market rather than you.

### Process statistics improve first

Results are noisy; process statistics are much less so. A rising discipline score, falling slippage, fewer missed trades and better exit efficiency are signs of real improvement even before they show clearly in your expectancy.

| Signs of improvement | Signs of decline |
|---|---|
| Rising discipline score | Falling discipline score |
| Fewer missed trades | More missed or impulsive trades |
| Exit efficiency rising | More early exits |
| Fewer losses larger than 1R | More oversized or slipped losses |
| Rolling expectancy trending up over large samples | Rolling expectancy below the test range for long periods |

### Plateaus

Progress in trading is rarely smooth. Most traders improve quickly at first, as obvious mistakes are removed, then reach long plateaus where the statistics barely move. Plateaus are normal. They're often the time to work on a different area: a new review habit, a second setup, a better routine. Measuring process statistics through a plateau shows whether the foundations are holding even when results are flat.

### A benchmark

It can help to compare your results with a simple alternative, such as holding BTC for the same period. Use this with care: holding BTC carries very large drawdowns, and your strategy may aim for steadier results with smaller risk. Compare return-to-drawdown ratios as well as totals. The point isn't to beat the benchmark every month, but to know whether your active trading is adding something over time.

### Skill versus luck

Over a few months, luck can easily outweigh skill. Over years and hundreds of trades, skill shows. Judge your progress over the longest period you have, and focus on the process statistics you control.

> **Practice:** Plot your rolling 30-trade expectancy and discipline score. Describe the trend in each and what might explain it.

## A Performance Dashboard

A **dashboard** brings your key statistics together in one place, updated at each monthly review.

### A simple dashboard

| Area | Statistic | This month | Last 3 months | All time |
|---|---|---|---|---|
| Results | Trades, total R, expectancy | | | |
| Results | Win rate, payoff ratio, profit factor | | | |
| Risk | Maximum drawdown, longest losing streak | | | |
| Risk | Largest single loss | | | |
| Consistency | Profitable months, edge-to-noise ratio | | | |
| Execution | Discipline score, missed-trade rate | | | |
| Execution | Slippage, exit efficiency, costs | | | |
| Comparison | Live vs test expectancy | | | |

### Show the trend, not just the number

Where possible, show each statistic for three periods side by side, as in the table: this month, the last three months and all time. A single number tells you where you are; three numbers tell you which way you're heading. A falling discipline score this month, against a steady three-month figure, is an early warning worth acting on.

### Keep it focused

A dashboard with fifty numbers won't be read. Choose the ten or so that matter most for your strategy and your current focus. A trader working on exits might add exit efficiency and MFE; one working on discipline might add rule-break counts by type.

### Automate the calculations

Set up your spreadsheet so that the dashboard updates automatically as you add trades, using formulas that read from your journal. Calculating by hand each month is slow and invites errors. Once it's automatic, the monthly review is about understanding the numbers, not producing them.

### Use it to make decisions

Each monthly review, look at the dashboard and ask:

1. Is the strategy performing within its expected range?
2. Is my execution improving?
3. What's the single largest drag on results?
4. What will I focus on next month?

### By strategy and by setup

If you trade several strategies or setups, keep a dashboard section for each. Combined statistics can hide a strong strategy and a weak one averaging out (Book 50).

> **Practice:** Build your dashboard in a spreadsheet, with the statistics you've calculated in this book. Fill in the columns for all time and, if possible, the last three months.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Judging by the account balance alone | Track expectancy, drawdown and process statistics |
| Measuring in money, not R | Measure in R |
| Ignoring costs | Calculate everything after costs |
| Trusting small samples | Calculate the margin of error |
| Comparing periods with different conditions | Compare like with like |
| Focusing only on results | Track process statistics too |
| Huge dashboards | Ten or so key numbers |
| Changing strategy on a bad month | Check whether it's within the expected range |

### What to measure, and how often

| Frequency | Statistics |
|---|---|
| Daily | Discipline score, trades, R |
| Weekly | Total R, discipline, mistakes, missed trades |
| Monthly | Full dashboard |
| Quarterly | Live versus test comparison, rolling trends |

### A four-week practice plan

1. **Week 1:** clean your journal and calculate the core statistics after costs.
2. **Week 2:** add the risk and consistency statistics, and the margin of error on expectancy.
3. **Week 3:** add the execution statistics and build the comparison with your tests.
4. **Week 4:** build your dashboard, plot rolling expectancy and discipline, and choose next month's focus.

> **Key idea:** Measure what matters: expectancy and costs, drawdowns and streaks, consistency, execution and discipline. Respect the margin of error, compare live results with tests, and watch the process statistics, because they improve before the results do.

> **Practice:** Add your dashboard and measurement schedule to your written trading plan.
