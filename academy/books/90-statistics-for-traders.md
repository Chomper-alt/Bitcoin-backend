# Statistics for Traders

Trading is a game of probabilities. No single trade is certain, but a strategy with a real edge should come out ahead over many trades. Statistics is the language for describing that: how big the edge is, how confident you can be that it's real, how bad the bad periods might get and whether recent results are a warning or just bad luck. You don't need advanced mathematics to use statistics well. You need a handful of ideas, a spreadsheet and the discipline to let numbers, rather than feelings, judge your trading. This book explains averages and spread, distributions and fat tails, samples and sample size, confidence intervals and significance, streaks and randomness, correlation, risk measures such as volatility, drawdown and risk-adjusted return, and the most common statistical traps that mislead traders. Each idea is explained in plain language, with worked examples using a single strategy.

## Why Traders Need Statistics

### Process and outcome

A trader who follows a sound plan and loses has made a good decision with a bad outcome. A trader who breaks their rules and wins has made a bad decision with a good outcome. Statistics helps you see past individual outcomes to the quality of the process, which is what you can control.

### Thinking in probabilities

Every single trade has a genuinely uncertain outcome. A good trade can lose and a bad trade can win. Judging decisions by single outcomes leads to learning the wrong lessons (Book 8). Statistics lets you judge a strategy by its results across many trades.

### The example strategy

Throughout this book, the examples use one strategy:

| Statistic | Value |
|---|---|
| Win rate | 45% |
| Average win | 1.8R |
| Average loss | 1R |
| Expectancy | 0.45 × 1.8 − 0.55 × 1 = 0.26R per trade |

R is the amount risked per trade (Book 41). Expressing results in R makes them comparable across markets and account sizes.

### Questions statistics can answer

| Question | Tool |
|---|---|
| Is my edge real or luck? | Sample size, confidence intervals |
| How bad could a losing streak get? | Probability and simulation |
| How much should I risk per trade? | Drawdown and ruin analysis (Book 48) |
| Is this market behaving unusually? | Volatility and distributions |
| Do these two markets move together? | Correlation |

### A spreadsheet is enough

Everything in this book can be done in a spreadsheet using built-in functions for averages, standard deviations, correlations and random numbers. Keep a single sheet with one row per trade, including the result in R, and the statistics follow easily.

### What statistics can't do

Statistics can only describe the data you actually have. If market conditions change, past statistics may no longer apply. Statistics also can't fix bad data or a flawed backtest (Book 89).

> **Key idea:** Statistics lets you judge a strategy by its results over many trades rather than by single outcomes, and tells you how much confidence those results deserve.

> **Practice:** Calculate the win rate, average win, average loss and expectancy in R for your last 30 trades or 30 backtested trades.

## Averages and Spread

### Mean and median

| Measure | Meaning | Use |
|---|---|---|
| Mean (average) | Sum divided by count | Expectancy; total results |
| Median | The middle value when sorted | Typical outcome, less affected by extremes |

In trading, the mean and median often differ. A trend-following strategy might have a median trade of −1R, most trades lose, but a positive mean because of a few large winners.

### Outliers

**Outliers** are unusually large or small results. In trading, they're often the most important trades, such as the rare large winner in a trend-following strategy or a gap through a stop. Don't remove outliers from your statistics to make results look tidier; understand them instead.

### Standard deviation

**Standard deviation** measures how spread out results are around the average. A larger standard deviation means more variable results.

> **Example:** For the example strategy, each trade is either +1.8R (45% of the time) or −1R (55%). The standard deviation of a single trade's result works out at about 1.4R. That's more than five times the 0.26R expectancy: any single trade's outcome is dominated by chance, and the edge only shows over many trades.

### The edge-to-noise ratio

The ratio of expectancy to standard deviation per trade shows how strong the edge is relative to the noise. For the example, 0.26 ÷ 1.4 ≈ 0.19. Most real trading edges are small compared with the noise, which is why large samples are needed.

### Win rate and payoff together

Win rate alone says little. A 70% win rate with average wins of 0.4R and losses of 1R has an expectancy of 0.7 × 0.4 − 0.3 × 1 = −0.02R per trade, a losing strategy. A 35% win rate with average wins of 2.5R has an expectancy of 0.35 × 2.5 − 0.65 = 0.225R. Always combine win rate and payoff (Book 43).

### Distribution of R-multiples

Recording every trade's result in R and charting them as a histogram shows the shape of your results: how often you lose a full 1R, how often you exit early, and how often you catch large winners (Book 54).

> **Practice:** Calculate the mean, median and standard deviation of your trade results in R using a spreadsheet.

## Distributions and Fat Tails

### The normal distribution

Many statistical tools assume a **normal distribution**, the familiar bell curve, where most values cluster around the average and extreme values are rare.

| Range around the average | Share of outcomes in a normal distribution |
|---|---|
| Within 1 standard deviation | About 68% |
| Within 2 standard deviations | About 95% |
| Within 3 standard deviations | About 99.7% |

### Markets have fat tails

In practice, market returns aren't normally distributed. Extreme moves happen far more often than the normal distribution predicts. These are **fat tails**.

> **Example:** If BTC's daily returns were normally distributed, a move of four standard deviations would be expected about once every 40 years or so. In reality, BTC has had moves of that size many times in its history. The same is true, to a lesser degree, of stocks, currencies and commodities.

### Percentiles

Instead of relying on standard deviations, many traders describe distributions with **percentiles**: the value below which a given share of results falls. For example, "on 95% of days, BTC moved less than 7%". Percentiles calculated from real data automatically include fat tails, unlike normal-distribution estimates.

### Why fat tails matter

| Consequence | Response |
|---|---|
| Losses can far exceed "normal" expectations | Size positions for extreme moves |
| Stops can gap | Allow for slippage (Book 36) |
| Volatility-based risk models understate risk | Stress test with historical crises |
| Selling options or using high leverage is riskier than it looks | Use defined risk (Book 77) |

### Skew

**Skew** describes whether a distribution leans more to one side than the other.

| Skew | Trading example |
|---|---|
| Positive | Trend following: many small losses, occasional large wins |
| Negative | Option selling or mean reversion with wide stops: many small wins, occasional large losses |

Negatively skewed strategies often look attractive in short backtests, because the rare large loss may not appear in the sample.

### Returns compound, averages mislead

Averages of percentage returns can mislead. A 50% loss followed by a 50% gain leaves you 25% down, even though the average return is zero. The deeper a drawdown, the larger the gain needed to recover: a 20% loss needs a 25% gain, a 50% loss needs 100% (Book 44).

### Volatility clustering

Volatile periods tend to cluster: large moves are often followed by more large moves, and calm periods by calm. This is why recent volatility is a useful guide to near-term volatility, and why position sizes based on recent volatility can adapt to conditions (Book 41).

> **Practice:** Chart a histogram of BTC's daily returns over the past three years and compare its shape with a normal distribution with the same average and standard deviation.

## Samples and Sample Size

### Why sample size matters

A small number of trades can give a very misleading picture of a strategy. Luck dominates small samples; skill shows only in large ones.

### Standard error

The **standard error** measures how precisely a sample average estimates the true average. It equals the standard deviation divided by the square root of the number of trades.

> **Example:** With a standard deviation of 1.4R per trade, the standard error of the expectancy is about 0.25R after 30 trades, 0.14R after 100 trades and 0.07R after 400 trades. To halve the uncertainty, you need four times as many trades.

### Time versus trades

What matters is the number of trades, not the length of time. A day trader may collect 200 trades in a few months; a position trader may need several years. Slower strategies require more patience before their results can be judged, which is one reason backtesting is especially valuable for them (Book 89).

### How many trades are enough?

| Trades | Standard error for the example | Expectancy 0.26R compared with its standard error |
|---|---|---|
| 30 | About 0.25R | About 1.0 times |
| 50 | About 0.20R | About 1.3 times |
| 100 | About 0.14R | About 1.9 times |
| 200 | About 0.10R | About 2.6 times |
| 400 | About 0.07R | About 3.7 times |

When the expectancy is around two or more times its standard error, it becomes reasonably unlikely to be pure luck. For the example strategy, that takes roughly 100–200 trades.

### Sample size for different strategies

Strategies with low win rates and large winners, such as trend following, have larger standard deviations and need bigger samples to confirm their edge. Strategies with high win rates and small, steady outcomes need smaller samples to show their typical behaviour, but may hide rare large losses that small samples don't include.

### Implications

- Judging a strategy after 20 trades is almost meaningless.
- Strategies with small edges need large samples to confirm.
- Results in the first few weeks of a new strategy say little.
- Combining backtests, forward tests and live results increases the sample (Book 89).

> **Practice:** Calculate the standard error of your own expectancy, using your trade results' standard deviation and number of trades.

## Confidence Intervals and Significance

### Confidence intervals

A **confidence interval** gives a range within which the true value is likely to lie. A common choice is the 95% interval: roughly the sample average plus or minus two standard errors.

> **Example:** After 100 trades, the example strategy's expectancy is 0.26R with a standard error of 0.14R. The 95% confidence interval is roughly 0.26 ± 0.27, from about −0.01R to 0.53R. The true edge might be very good, or close to zero. After 200 trades, the interval narrows to about 0.07R to 0.45R, which no longer includes zero.

### Updating beliefs

A practical way to use statistics is to update your confidence gradually as evidence accumulates, rather than switching between full belief and total rejection. Early results shift your view a little; large samples shift it a lot. This mirrors how professional traders treat new strategies: small size at first, increasing as evidence grows.

### Win rate uncertainty

Win rates are also uncertain. After 100 trades with a 45% win rate, the 95% confidence interval for the true win rate is roughly 35% to 55%. A strategy's win rate can easily look ten points better or worse than its true value over 100 trades.

### Statistical significance

Significance is a useful filter, but it's easy to misunderstand and misuse.

A result is called **statistically significant** if it would be unlikely to occur by chance if there were no real edge. A common threshold is a 5% chance. Significance doesn't mean the edge is large or will persist, only that it's unlikely to be pure noise in the data tested.

### Multiple testing

Testing many strategies or variations increases the chance that some look significant by luck (Book 89). If you test 20 variations with no real edge, there's about a 64% chance at least one will look significant at the 5% level. Raise the bar for evidence when you've tested many ideas.

### Comparing two strategies

To judge whether one strategy is really better than another, compare the difference in expectancy with the uncertainty of both. Two strategies with expectancies of 0.22R and 0.28R after 80 trades each are, statistically, almost indistinguishable. Prefer the simpler or more robust one rather than the one with the slightly better number.

### Practical, not just statistical

An edge can be statistically real but too small to matter after costs, or too unstable to trade. Always ask whether the edge is large enough, consistent enough and robust enough to be worth trading.

> **Practice:** Calculate a rough 95% confidence interval for your expectancy and your win rate.

## Streaks and Randomness

### Losing streaks are normal

Even strategies with a genuinely good edge suffer long losing streaks purely by chance.

> **Example:** Simulating 200 trades of the example strategy, which loses 55% of the time, thousands of times shows that the longest losing streak is typically around eight trades. A streak of at least five losses happens in almost every run, at least eight in about half of runs, and at least ten in about one run in five. A trader who expects losing streaks of three or four is likely to abandon a perfectly good strategy.

### The gambler's fallacy

The **gambler's fallacy** is believing that after several losses, a win is "due". If trades are independent, the chance of a win on the next trade is the same, however many losses came before. Increasing size after losses to "catch up" is dangerous (Book 49).

### Drawdown expectations

Drawdowns follow from streaks. For the example strategy, a run of eight losses at 1% risk per trade means a drawdown of about 8% from losses alone, and real drawdowns often include losses mixed with a few wins over longer periods. Knowing this in advance makes a normal drawdown far less alarming (Book 44).

### The hot hand

The reverse error is believing that a winning streak means you've become better. Winning streaks are also expected by chance. Increasing size sharply during a hot streak exposes you to larger losses when the streak ends (Book 55).

### Random can look like a pattern

People are very good at seeing patterns in random data. Charts of random numbers can show trends, support and resistance and familiar patterns. This doesn't mean all patterns are meaningless, but it's why testing matters (Book 89).

### Are your trades independent?

Many statistical calculations assume each trade is independent of the last. In practice, trades can be linked: several positions in correlated markets, or trades clustered in the same market regime. Linked trades behave like fewer independent trades, so streaks and drawdowns can be larger than simple calculations suggest (Book 45).

### Simulating your strategy

A simple simulation in a spreadsheet, drawing random wins and losses at your strategy's win rate and sizes, shows the range of streaks and drawdowns you should expect. Doing this before trading prepares you for the bad periods that will come.

> **Practice:** Use a spreadsheet's random number function to simulate 200 trades of your strategy ten times. Record the longest losing streak and largest drawdown in each run.

## Correlation

### What correlation measures

**Correlation** measures how closely two sets of numbers tend to move together, from +1 to −1 (Books 45 and 85).

### Correlation between trades and markets

| Use | Question |
|---|---|
| Portfolio risk | Do my positions tend to win and lose together? |
| Diversification | Does adding this strategy reduce overall volatility? |
| Market relationships | How closely do BTC and a stock index move? |

### Correlation isn't stable

Correlations change, and often rise in crises, just when diversification is needed most. Use rolling correlations to see how relationships change over time (Book 85).

### Small correlations can still matter

A correlation of 0.3 looks weak, but over many positions it can add up. Several positions each modestly correlated with the same market can produce much larger combined swings than expected. Check the correlation of your whole portfolio, not just individual pairs.

### Correlation isn't causation

Two series can move together because of a shared cause, or purely by chance. Avoid building strategies on relationships without a sensible explanation.

### Correlation of strategies

Combining two strategies with low correlation between their results can smooth the equity curve. If one strategy follows trends and another trades ranges, their good and bad periods may partly offset. Calculating the correlation of monthly results shows whether this is really happening.

### Regression in brief

**Regression** estimates how much one variable changes, on average, when another changes. **Beta**, used in hedging, is a regression coefficient: how much an asset tends to move for each 1% move in a benchmark (Book 78). **R-squared** shows how much of one variable's movement is explained by the other.

> **Practice:** Calculate the correlation between the daily returns of two markets you trade over the past 90 days.

## Risk Measures

### Volatility

**Volatility** is simply the standard deviation of returns, usually expressed as an annual figure. Daily volatility can be converted to annual by multiplying by the square root of the number of trading days: about 19 for crypto's 365-day year, about 16 for markets with around 252 trading days (Book 75).

### Volatility of your account

The volatility of your account's returns depends on position size, the volatility of the markets you trade and how correlated your positions are. Tracking it helps keep risk consistent: if account volatility rises sharply, your positions may have become larger or more correlated than intended.

### Drawdown

**Drawdown** is the fall from a peak in account value to a subsequent low point (Book 44). Maximum drawdown is the largest such fall. Drawdowns matter more to most traders than volatility, because they measure the pain actually experienced.

### Risk-adjusted return

| Measure | Calculation | Notes |
|---|---|---|
| Sharpe ratio | (Return − risk-free rate) ÷ volatility | Most common; penalises upside and downside volatility equally |
| Sortino ratio | (Return − risk-free rate) ÷ downside volatility | Only penalises downside moves |
| Return to maximum drawdown | Annual return ÷ maximum drawdown | Intuitive for traders |

> **Example:** A strategy returns 20% a year with 25% volatility while cash earns 4%. Its Sharpe ratio is (20 − 4) ÷ 25 = 0.64. Sharpe ratios above 1 over long periods are considered good for most strategies; very high Sharpe ratios in backtests are often a sign of overfitting or hidden risks such as negative skew.

### Risk of ruin

Statistics also helps estimate the chance of losing so much that you can't continue: the **risk of ruin** (Book 48). It depends on the edge, the win rate and, above all, the fraction risked per trade. Even a good strategy carries a meaningful risk of ruin if each trade risks too much.

### Value at risk

**Value at risk (VaR)** estimates the loss that shouldn't be exceeded on a given share of days, such as 95%. It's widely used by institutions but tells you nothing about how bad the worst days can be, and it can understate risk badly when returns have fat tails. Stress tests using real historical crises are a useful complement.

> **Practice:** Calculate the annual volatility, maximum drawdown and Sharpe ratio of your account or a backtest over the past year.

## Common Statistical Traps

### The main traps

| Trap | Description | Better habit |
|---|---|---|
| Small samples | Drawing conclusions from a few trades | Wait for meaningful samples |
| Survivorship bias | Only looking at what survived | Include failures (Book 89) |
| Ignoring base rates | Overlooking how often something happens in general | Ask "how often does this usually work?" |
| Regression to the mean | Expecting extreme results to continue | Expect extremes to moderate |
| Outcome bias | Judging decisions by results | Judge by process (Book 54) |
| Cherry-picking | Showing only favourable examples | Use complete records |
| Confusing correlation with causation | Assuming one thing causes another | Look for a mechanism |

### Regression to the mean

Extreme results, whether good or bad, tend to be followed by more ordinary ones. A trader's best month is usually followed by a less spectacular one; a terrible month is often followed by a better one. Changing strategy after an extreme month often means reacting to luck.

### Hindsight

After an event, it often seems obvious that it was going to happen. This **hindsight bias** makes traders overestimate how predictable markets are and judge past decisions unfairly. Recording your reasoning before trades, in your journal, helps counter it (Book 50).

### Base rates

Before trusting a claim, ask how often similar claims are true. Most new tokens fail; most traders who promise extraordinary returns don't deliver them (Book 10). A dramatic success story is less persuasive when you consider how many similar stories ended in failure.

### Data snooping

**Data snooping** means repeatedly searching the same data for patterns until something looks good. It's closely related to overfitting and multiple testing (Book 89). The more searching, the more likely a pattern is a coincidence.

### Advertised track records

Short, impressive track records are easy to produce by chance or selection, especially when many people are trying. Ask for complete, verified records over long periods, including drawdowns. Treat performance claims you can't verify with scepticism.

> **Practice:** Review your last three changes to your trading approach. For each, decide whether it was based on enough evidence or on a small sample or extreme result.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Judging by single trades | Judge by many trades |
| Assuming normal distributions | Plan for fat tails |
| Trusting small samples | Calculate standard errors |
| Abandoning a strategy during a normal losing streak | Simulate expected streaks in advance |
| Increasing size to recover losses | Keep size rules fixed |
| Picking the best of many tests | Account for multiple testing |
| Focusing on win rate alone | Use expectancy and R |

### What to remember

1. Express results in R and judge by expectancy.
2. Standard deviation shows how noisy results are; edges are usually small relative to noise.
3. Market returns have fat tails; extreme moves are more common than normal models predict.
4. Uncertainty shrinks with the square root of sample size.
5. Losing streaks of eight or more are normal for many strategies.
6. Use risk-adjusted measures and drawdowns, not just returns.

### A four-week practice plan

1. **Week 1:** calculate averages, spread and expectancy for your trades.
2. **Week 2:** calculate standard errors and confidence intervals.
3. **Week 3:** simulate losing streaks and drawdowns.
4. **Week 4:** calculate volatility, drawdown and Sharpe ratio, and add a statistics section to your monthly review.

> **Key idea:** Statistics separates skill from luck. Judge strategies over large samples, expect long losing streaks, plan for fat tails and let the numbers, not recent feelings, guide changes to your trading.

> **Practice:** Add expectancy, standard error, maximum drawdown and the longest losing streak to your monthly performance review (Book 54).
