# Backtesting Properly

A **backtest** applies a trading strategy's rules to historical data to see how it would have performed. Done well, backtesting is one of the most valuable tools a trader has: it turns an idea into evidence before real money is at risk. Done badly, it's one of the most dangerous, because it can make a worthless strategy look brilliant. Many traders have built strategies with beautiful historical results that failed immediately in live markets, not because markets changed, but because the backtest was flawed. Book 40 introduced testing as part of building a strategy. This book, which opens the Advanced and Professional track, goes deeper. It covers what backtesting can and can't tell you, data quality, look-ahead bias and other leaks, realistic costs, overfitting, in-sample and out-of-sample testing, reading results, robustness tests, manual backtesting and forward testing, and a checklist to avoid the traps that make bad strategies look good.

## What Backtesting Is For

### Evidence, not proof

A backtest shows how a set of rules would have performed on past data. It can't prove a strategy will work in the future, but it can:

| Use | Example |
|---|---|
| Reject bad ideas cheaply | A strategy that lost money historically is unlikely to win now |
| Estimate typical behaviour | Win rate, average win and loss, drawdowns |
| Set expectations | How long losing streaks have lasted |
| Compare variations | Which exit rule worked better, and why |
| Build confidence | Knowing what to expect makes rules easier to follow (Book 55) |

### What a backtest can't tell you

- Whether the conditions that made the strategy work will continue.
- How you'll feel and behave when following it live.
- How it will perform in market regimes not covered by the data.
- Whether its edge is real or a statistical accident, unless tested carefully.

### Tools for backtesting

| Tool | Suits |
|---|---|
| Spreadsheets | Simple daily strategies and small datasets |
| Charting platform strategy testers | Indicator-based rules; quick experiments |
| Programming languages and libraries | Complex, multi-market or large-scale tests (Book 91) |
| Manual replay | Discretionary setups and learning |

The tool matters less than the discipline with which it's used.

### Rules must be precise

A strategy can only be backtested if its rules are exact: what triggers entry, where the stop goes, how size is set and when the trade exits. "Buy strong pullbacks in an uptrend" can't be tested; "buy when the price closes above the 20-day average after touching it, while the 50-day average is rising" can (Book 40).

### Backtests and discretionary trading

Even discretionary traders benefit from backtesting the core of their approach: the setup, stop placement and exits. The discretionary part, such as filtering trades by context, can be tested in forward trading and reviewed in the journal (Book 50).

### The cost of skipping it

Trading untested ideas live means paying the market to discover what a backtest could have shown for free. Many strategies fail on simple historical checks.

> **Key idea:** A backtest is evidence about the past, not a promise about the future. Its value depends entirely on how honestly and carefully it's done.

> **Practice:** Take one strategy idea you have and rewrite its rules so precisely that someone else could test it without asking you a single question.

## Data Quality

### Garbage in, garbage out

A backtest is only ever as good as the data it uses.

| Data problem | Effect |
|---|---|
| Missing bars or gaps | Trades triggered or missed incorrectly |
| Bad ticks and errors | False signals and impossible fills |
| Wrong time zones | Signals at the wrong session times |
| Unadjusted prices | Splits and dividends create false moves (Book 66) |
| Futures roll gaps | False breakouts at each roll (Book 73) |
| Single-exchange crypto data | Prices that differ from where you trade |

### Survivorship bias

**Survivorship bias** occurs when the data includes only assets that still exist today. Companies that went bankrupt and tokens that collapsed are missing, so the results look better than reality.

> **Example:** A trader tests a strategy that buys the 20 best-performing tokens each month, using today's list of top coins and their histories. Many coins that were in the top 20 in earlier years have since collapsed and been delisted, so they're missing from the data. The strategy looks highly profitable, but in reality it would have bought many of those failing coins.

### Corporate actions and delistings

Stock data must account for splits, dividends, mergers and delistings. A stock that was acquired at a premium or went bankrupt affects any strategy that held it. Good data sources record these events; cheap or free sources often don't.

### Data resolution

| Resolution | Suitable for |
|---|---|
| Daily | Swing and position strategies |
| Hourly | Short-term swing and some day trading |
| Minute | Day trading |
| Tick or order book | Scalping and execution-sensitive strategies |

Using daily data to test a strategy whose stop and target can both be hit on the same day creates uncertainty: you don't know which was hit first. Use finer data or assume the worse outcome.

### Crypto data specifics

Crypto prices differ between exchanges, especially in volatile periods and on smaller venues. Early data from exchanges that no longer exist can be unreliable. Perpetual swap data needs funding history, and spot data may not include weekend gaps that appear in regulated futures (Book 73). Use data from the venue you trade, or a reliable aggregate, and note its limits.

### Enough history

Test over enough data to include many different conditions: trends and ranges, calm and volatile periods, rising and falling markets. For crypto, which has a shorter history, this means including at least one full bull and bear cycle where possible.

> **Practice:** For your data source, check how it handles splits, futures rolls or exchange differences, and whether delisted assets are included.

## Look-Ahead Bias and Other Leaks

### Look-ahead bias

**Look-ahead bias** occurs when a backtest uses information that wouldn't have been available at the time of the trade.

| Common cause | Example |
|---|---|
| Using the close to trade the same bar | Signal on today's close, but entry at today's open |
| Revised data | Using final GDP figures that weren't known on release day (Book 81) |
| Indicators that repaint | Values that change after the bar closes |
| Future highs and lows | Pivot points confirmed only several bars later |
| Index membership | Testing today's index members as if they were members in the past |

> **Example:** A strategy buys when the day's close is above the 20-day high. The backtest enters at that day's open price, which was earlier and lower. Every trade starts with a gain that wasn't really available. Corrected to enter at the next day's open, the strategy's returns fall by more than half.

### Signals based on bars that haven't closed

Some platforms calculate indicators on the current, unfinished bar. A signal that appears mid-bar can disappear by the close. Unless your strategy is designed to trade intrabar, base signals only on completed bars.

### Repainting indicators

Some indicators, such as certain swing point or zigzag tools, change their past values once new data arrives. On a chart, they look perfectly timed, but in real time they'd have given different signals. Test only with values as they were at each moment.

### Timing and order of events

Be precise about when a signal is known and when the order is placed. A signal at the close can only be acted on at the next bar, unless you can place orders in the final seconds of the bar, and even then execution may differ.

### Point-in-time data

Professional backtests use **point-in-time** data: the information exactly as it was known on each date, including the original, unrevised economic figures, company fundamentals as first reported and index memberships at the time. Without it, fundamental and macro strategies can look far better than they would have been.

### Leaks from your own knowledge

Traders sometimes design rules after looking at charts of the same period they test, unconsciously tuning to known events. A strategy designed around avoiding the 2022 crypto crash will, unsurprisingly, avoid the 2022 crash in a backtest.

> **Practice:** Review one backtest you've done or seen. For each rule, write down exactly when the information it uses would have been known.

## Realistic Costs and Execution

### Every cost matters

| Cost | Notes |
|---|---|
| Commissions and fees | Per trade, per side |
| Spread | Crossing the bid–ask on entry and exit |
| Slippage | Fills worse than the signal price, especially on stops and in fast markets |
| Funding and financing | Perpetual funding, overnight financing (Book 74) |
| Borrowing costs | For short positions in stocks |
| Roll costs | For futures-based strategies (Book 73) |

### How costs change results

> **Example:** A strategy wins 45% of trades, with an average win of 1.8R and an average loss of 1R. Its expectancy is 0.45 × 1.8 − 0.55 × 1 = 0.26R per trade. If realistic costs average 0.1R per trade, expectancy falls to 0.16R, nearly 40% lower. If the strategy trades very often with small targets, costs can wipe out the edge entirely (Book 64).

### Partial fills and minimum sizes

Futures and options trade in whole contracts, and some markets have minimum order sizes. A backtest that assumes perfectly divisible positions may overstate the precision of risk control, especially for small accounts (Book 73).

### Stops and gaps

Backtests often assume stops fill exactly at their level. In reality, gaps and fast moves cause slippage (Book 36). Add a slippage allowance for stops, larger for volatile markets and around news.

### Limit order fills

Backtests often assume a limit order fills whenever price touches it. In reality, price may touch the level without your order being filled, especially if others were ahead of you in the queue. A conservative rule is to count a limit fill only if price trades through the level.

### Funding and financing in crypto

Strategies that hold perpetual positions for days or weeks must include historical funding payments. In strongly trending crypto markets, funding on long positions has at times cost several percent a month, enough to turn a profitable-looking long strategy into a losing one (Book 74).

### Liquidity and size

A strategy that works with small sizes may fail with larger ones, because large orders move prices. Check whether your intended size is small compared with typical volume in the instruments you trade (Book 95).

> **Practice:** Re-run a backtest with double your estimated costs. If the strategy no longer makes money, its edge is too thin to rely on.

## Overfitting

### What overfitting is

**Overfitting**, or **curve fitting**, means tuning a strategy so closely to past data that it captures random noise rather than a real pattern. It looks excellent historically and fails on new data.

### Signs of overfitting

| Sign | Why it's suspicious |
|---|---|
| Many rules and parameters | Each adds flexibility to fit noise |
| Very precise parameters | A 17-period average works, but 15 and 20 fail |
| Unrealistically smooth equity curve | Real edges have rough patches |
| Few trades | Small samples are easy to fit |
| Results collapse on new data | The classic symptom |

### Degrees of freedom

Each parameter, filter or extra condition is a **degree of freedom**. The more you have relative to the number of trades, the easier it is to fit noise. A strategy with ten parameters tested on 50 trades is almost certainly overfitted.

### The researcher's own bias

Every time you look at results and adjust the strategy, you add a hidden degree of freedom. Ten rounds of "just one more tweak" can overfit a strategy as surely as ten parameters. Keep a log of every variation tested, so you know how many you really tried.

### Multiple testing

If you test enough variations, some will look good by chance alone.

> **Example:** A trader tests 100 random variations of a strategy, none with any real edge. Using a common test for statistical significance, each has about a 5% chance of looking significant by luck. The chance that at least one of the 100 looks significant is over 99%. Picking the best of many tests and treating it as a discovery is one of the most common backtesting errors (Book 90).

### Optimisation with care

Optimisation, searching for the best parameter values, isn't wrong in itself. The problem is trusting the single best result. Use optimisation to understand how results change with parameters, choose values in the middle of a stable range rather than at the peak, and always confirm on out-of-sample data.

### Keep it simple

Simple strategies with few rules and a clear logic, such as following trends or buying pullbacks in strong markets, are more likely to hold up than complex ones. Each rule should have a reason beyond "it improved the backtest".

> **Practice:** Count the parameters in a strategy you've tested and compare them with its number of trades. Remove any rule you can't justify with a clear reason.

## In-Sample, Out-of-Sample and Walk-Forward

### Splitting the data

| Data set | Purpose |
|---|---|
| In-sample | Used to develop and tune the strategy |
| Out-of-sample | Held back and used once, to check results on unseen data |

> **Example:** A trader has eight years of data. They develop the strategy on the first six years and test it once on the last two. In-sample expectancy is 0.30R; out-of-sample expectancy is 0.18R. The fall is normal; a strategy that holds a meaningful edge out of sample is encouraging. If out-of-sample expectancy had been negative, the strategy would be rejected or rethought, not re-tuned on the same data.

### Use out-of-sample data only once

Each time you look at out-of-sample results and change the strategy, the out-of-sample data effectively becomes in-sample. Keep it untouched until the strategy is finished.

### How much to hold back

Holding back 20–30% of the data for out-of-sample testing is a common choice. Holding back too little leaves too few trades to judge; holding back too much leaves too little for development. Use the most recent data for out-of-sample testing, as it's closest to current conditions.

### Walk-forward testing

**Walk-forward testing** repeats the process over rolling periods: tune on one period, test on the next, then move forward and repeat. It mimics how a strategy would be maintained in practice and shows whether tuning adds value or just fits noise.

| Step | Example |
|---|---|
| 1 | Tune on years 1–3; test on year 4 |
| 2 | Tune on years 2–4; test on year 5 |
| 3 | Tune on years 3–5; test on year 6 |
| 4 | Combine the test periods for an overall result |

### Different markets as out-of-sample data

Testing a strategy on related markets it wasn't designed on, such as other major currency pairs or coins, provides additional out-of-sample evidence. A real edge in trend following, for example, should usually appear in many markets, not just one.

> **Practice:** Split your data into in-sample and out-of-sample periods. Develop your strategy on the first and test it once on the second. Record both results.

## Reading Backtest Results

### Key metrics

| Metric | What it shows |
|---|---|
| Number of trades | Sample size and reliability |
| Win rate | Share of winning trades |
| Average win and loss | Size of typical outcomes, in R |
| Expectancy | Average result per trade (Book 54) |
| Profit factor | Gross profits divided by gross losses |
| Maximum drawdown | Largest fall from a peak (Book 44) |
| Longest losing streak | How many losses in a row to expect |
| Return and risk ratios | Return relative to volatility or drawdown |

### Profit factor

> **Example:** The strategy with a 45% win rate, 1.8R average win and 1R average loss has a profit factor of (0.45 × 1.8) ÷ (0.55 × 1) = about 1.47. Profit factors between about 1.3 and 2 are common for robust strategies; very high values, such as 4 or more, over many trades are unusual and often a sign of errors or overfitting.

### Comparing with a benchmark

Compare the strategy with a simple benchmark, such as buying and holding the same market over the same period. A strategy that made 40% while buy-and-hold made 120% may still be useful if it had much smaller drawdowns, but the comparison puts its results in context.

### Drawdowns are underestimated

A backtest shows one historical path. Future drawdowns can be larger, because the order of wins and losses will differ. Plan for drawdowns larger than the backtest's worst (Book 44).

### Look at the trades, not just the totals

Examine the full trade list and the equity curve. Are profits spread across the period, or concentrated in a few months? Do a handful of huge winners account for everything?

> **Example:** A backtest of 120 trades shows a total of 31.2R. The five largest winners contributed 25R. Without them, the remaining 115 trades made just 6.2R, about 0.05R each. The strategy depends heavily on rare outliers, which is acceptable for trend following but means long dry spells are likely and missing a few big trades would be costly.

> **Practice:** For one backtest, calculate the metrics in the table and check how much of the profit came from the top five trades.

## Robustness Tests

### Parameter sensitivity

Change each parameter a little, one at a time, and re-run the whole test. A robust strategy works across a range of values; an overfitted one works only at one precise setting.

| Moving average length | Expectancy |
|---|---|
| 15 | 0.21R |
| 20 | 0.26R |
| 25 | 0.23R |
| 30 | 0.19R |

A smooth "plateau" of results like this is reassuring. A sharp peak with poor results either side is a warning.

### Time in the market

Note what share of time the strategy holds positions. A strategy that's invested only 20% of the time but earns similar returns to one invested 80% of the time has much lower exposure to unexpected events, and its capital is free for other uses the rest of the time.

### Monte Carlo simulation

**Monte Carlo** testing reshuffles the order of historical trades, or resamples them, thousands of times to show the range of possible equity paths and drawdowns. It answers questions like "what drawdown should I expect 5% of the time?" and helps set position sizes (Book 48).

### Other robustness checks

| Test | Question it answers |
|---|---|
| Different markets | Does the idea work beyond one instrument? |
| Different periods | Does it hold in bull, bear and sideways markets? |
| Higher costs | Does the edge survive realistic or worse costs? |
| Delayed entry | Does it still work if entry is one bar later? |
| Remove the best trades | Does it depend on a few outliers? |
| Random entry with the same exits | Is the edge in the entry, the exit or neither? |

### Testing the logic

Ask why the strategy should work. Is there a behavioural reason, such as traders under-reacting to news, or a structural one, such as hedgers paying for liquidity? Strategies with a plausible explanation are more likely to persist than patterns found by searching data alone.

### Regime analysis

Split results by market regime, such as trending versus ranging or high versus low volatility. Many strategies work only in certain regimes. Knowing which helps decide when to trade them and when to stand aside (Book 85).

> **Practice:** Run a parameter sensitivity test on one strategy, varying its main parameter across at least five values. Record whether the results form a plateau or a peak.

## Manual Backtesting and Forward Testing

### Manual backtesting

Not every trader writes code, and that's fine. **Manual backtesting** means scrolling through historical charts bar by bar, hiding future price action, and recording each trade according to the rules. It's slower but builds deep familiarity with how setups look and feel.

| Advantage | Drawback |
|---|---|
| No coding needed | Slow |
| Builds pattern recognition | Easy to cheat by glimpsing future bars |
| Tests discretionary rules | Smaller samples |

Many charting platforms offer a **replay** mode that reveals bars one at a time, which helps avoid peeking.

### Discretionary judgement in manual tests

If a manual test involves judgement, such as "a clean pullback", write examples of what qualifies and what doesn't before starting. Otherwise, it's easy to classify trades in hindsight to fit the result you hoped for.

### Forward testing

After backtesting, **forward testing** applies the strategy to live market data without real money, or with very small size, for a set period. It reveals execution problems, data differences and your own behaviour, which backtests can't show.

### Comparing results

| Stage | Expect |
|---|---|
| Backtest | The optimistic baseline |
| Out-of-sample | Somewhat weaker |
| Forward test | Weaker again, due to real execution and behaviour |
| Live trading | Track against the forward test |

If forward results fall far outside the backtest's range after a meaningful sample, investigate whether the cause is execution, a change in conditions or a flaw in the backtest (Book 54).

> **Practice:** Manually backtest 30 trades of one setup using bar replay, recording entries, stops, exits and results in R.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Using data with survivorship bias | Include delisted assets |
| Look-ahead bias | Check when each piece of information was known |
| Ignoring costs and slippage | Model them conservatively |
| Overfitting with many parameters | Keep rules few and logical |
| Testing many variations and picking the best | Account for multiple testing |
| Re-using out-of-sample data | Keep it untouched until the end |
| Trusting the backtest drawdown | Plan for worse |
| Too few trades | Collect larger samples (Book 90) |

### Backtest checklist

1. Are the rules precise and complete?
2. Is the data clean, adjusted and free of survivorship bias?
3. Is every signal based only on information available at the time?
4. Are costs, slippage and funding included conservatively?
5. Are there enough trades, and few parameters?
6. Did the strategy hold up out of sample?
7. Does it survive parameter changes, higher costs and removal of top trades?
8. What does Monte Carlo testing suggest about drawdowns?
9. Has it been forward tested?

### A four-week practice plan

1. **Week 1:** write precise rules and check your data for quality issues.
2. **Week 2:** run an in-sample backtest with conservative costs.
3. **Week 3:** test out of sample and run robustness checks.
4. **Week 4:** start a forward test and compare it with the backtest.

> **Key idea:** A good backtest is honest: clean data, no look-ahead, realistic costs, few rules, untouched out-of-sample data and thorough robustness checks. Treat any result that looks too good as a sign of a mistake until proven otherwise.

> **Practice:** Add the backtest checklist to your strategy development process (Book 40).
