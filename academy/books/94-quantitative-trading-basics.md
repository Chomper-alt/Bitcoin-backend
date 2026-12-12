# Quantitative Trading Basics

**Quantitative trading** uses data, statistics and precise rules to make trading decisions. Instead of judging each chart by eye, a quantitative trader measures things: how far a market has risen relative to others, how volatile it is, how much it pays to hold, and how these measures have related to future returns in the past. Large funds run quantitative strategies across thousands of instruments, but the core ideas are accessible to individual traders with a spreadsheet and some patience. Learning them improves any trader's thinking, because it forces ideas to be defined, measured and tested rather than assumed. This book explains the quantitative mindset, working with returns and data, signals and how to standardise them, common factors such as momentum, value, carry and low volatility, time-series and cross-sectional approaches, combining signals, portfolio construction and volatility targeting, rebalancing and costs, the research process, and the realistic limits of quantitative trading for individuals. It builds on backtesting (Book 89), statistics (Book 90) and system design (Book 92).

## The Quantitative Mindset

### Measure, don't assume

| Discretionary question | Quantitative version |
|---|---|
| "Is this market trending strongly?" | "What's its return over the past 12 months, adjusted for volatility?" |
| "Is this cheap?" | "How does its valuation compare with its own history and with peers?" |
| "Is volatility high?" | "Is current volatility above its one-year average?" |
| "Does this pattern work?" | "What were average returns after this pattern, over many examples and markets?" |

### Breadth

**Breadth** is the number of independent bets a strategy makes. A small edge applied across many independent trades or markets can produce more reliable results than a larger edge applied rarely. This is why quantitative strategies often trade many instruments at once, and why correlation between them matters so much (Book 45).

### Many small edges

Quantitative traders rarely look for one perfect trade. They look for small, persistent tendencies and apply them across many markets and trades, relying on large numbers to let the edge show through the noise (Book 90).

### Quantitative and discretionary together

Many discretionary traders use quantitative tools without running fully systematic strategies. A trader might use a volatility-based position size, a momentum ranking to choose which markets to focus on or a z-score to judge whether funding is extreme. Quantitative thinking improves decisions even when the final choice is made by judgement.

### Rules and evidence

Every decision in a quantitative approach is a rule that can be measured and tested. This makes strategies easier to evaluate and improve, but also exposes them to the dangers of overfitting and data mining (Book 89).

### What quantitative trading isn't

It isn't a guarantee of profit, and complex mathematics doesn't make a strategy better. Many of the most durable quantitative strategies are simple. The value lies in discipline, measurement and diversification, not in complexity.

> **Key idea:** Quantitative trading turns ideas into measurements and rules, then tests them across many markets and periods. Its strength comes from discipline and breadth, not from complexity.

> **Practice:** Take three questions you ask when analysing a trade and rewrite each as something that can be measured with a number.

## Returns and Data

### Excess returns

Quantitative traders often measure **excess returns**: returns above what cash would have earned. A strategy that made 5% when cash paid 5% added nothing for its risk. Measuring excess returns makes strategies comparable across periods with very different interest rates (Book 82).

### Simple and log returns

| Type | Calculation | Use |
|---|---|---|
| Simple return | (New price − old price) ÷ old price | Intuitive; adds across assets in a portfolio |
| Log return | Natural log of (new price ÷ old price) | Adds across time; convenient for statistics |

For small moves, the two are almost identical. For large moves, such as those common in crypto, they differ, so be consistent.

### Compounding and annualising

Returns over different periods are often converted to annual figures for comparison. A monthly return of 1% compounds to about 12.7% a year, not 12%. Volatility is annualised differently, by multiplying by the square root of the number of periods (Book 90). Be clear which convention a figure uses.

### Total return

Returns should include all income and costs: dividends for stocks, interest for bonds, funding payments for perpetual swaps and roll yields for futures (Books 66, 71, 73 and 74). Price-only returns can give a misleading picture.

### Frequency of data

Daily data is enough for most strategies that hold positions for weeks or months. Monthly data is simpler still and reduces noise. Intraday data is needed only for short-term strategies, and it's larger, more expensive and more prone to errors.

### Data needed

| Data | Uses |
|---|---|
| Prices | Returns, trends, volatility |
| Volume | Liquidity and activity |
| Fundamentals | Valuations, earnings (Book 67) |
| Funding rates and futures prices | Carry signals |
| Macro data | Regime analysis (Book 81) |
| On-chain data | Crypto activity measures (Book 61) |

### Aligning data

When comparing assets that trade at different times, such as crypto, which trades continuously, and stocks, which close each afternoon, returns must be aligned to the same periods. Otherwise, correlations and signals can be distorted by timing differences rather than real relationships (Book 85).

### Data hygiene

Quantitative strategies depend entirely on the quality of their data. Check for missing values, outliers, splits, delistings and time zone differences before using any dataset. Survivorship bias and look-ahead bias are especially dangerous when testing across many assets (Book 89).

> **Practice:** Download daily prices for three assets and calculate their daily simple and log returns. Compare the two for the largest moves.

## Signals and Standardisation

### What a signal is

A **signal** is a number calculated from data that's expected to relate to future returns. A 12-month return, a valuation ratio or a funding rate can all be signals.

### Signal decay

Signals lose predictive power over time after they're measured. A short-term reversal signal might matter for a few days; a value signal might matter for years. Knowing how quickly a signal decays helps decide how often to rebalance: fast-decaying signals need frequent trading, which raises costs.

### Why standardise

Raw signals often aren't directly comparable across different assets. A 20% return means something different for a calm stock index than for a volatile token. **Standardising** puts signals on a common scale.

### Z-scores

A **z-score** expresses how far a value is from its average, in standard deviations:

z = (value − average) ÷ standard deviation

> **Example:** An asset's current funding rate, annualised, is 15%. Over the past year, its average was 5% with a standard deviation of 10%. The z-score is (15 − 5) ÷ 10 = 1.0: funding is one standard deviation above normal. Another asset's funding is −2% compared with an average of 1% and a standard deviation of 3%, a z-score of −1.0. The two can now be compared directly.

### Choosing the lookback

Signals depend on the period used to calculate them, such as a 3-month or 12-month return. Rather than searching for the single best lookback, many quantitative traders average signals across several, such as 3, 6 and 12 months. This reduces dependence on one setting and makes results more robust (Book 89).

### Ranks

Another way to standardise is to **rank** assets from highest to lowest signal. Ranking ignores the size of differences and is less affected by outliers. Many cross-sectional strategies use ranks for this reason.

### Signals and forecasts

Some quantitative traders convert signals into **forecasts**: a scaled number, such as from −20 to +20, that indicates both direction and conviction. Position size then depends on the forecast as well as volatility. Stronger signals get larger positions, within limits.

### Capping extremes

Extreme signal values can dominate a portfolio. Many quantitative traders cap z-scores, for example at plus or minus two, so that one unusual reading doesn't create an outsized position.

> **Practice:** Calculate the z-score of the current 30-day volatility for three markets you trade, compared with each market's one-year average and standard deviation.

## Common Factors

### What factors are

A **factor** is a characteristic shared by many assets that has historically been associated with returns. Academic research and industry experience have identified several factors that appear across many markets and long periods.

| Factor | Idea | Typical measure |
|---|---|---|
| Momentum | Assets that have risen tend to keep rising for a while | Past 3–12 month return |
| Value | Cheap assets tend to outperform expensive ones over time | Price relative to earnings or book value |
| Carry | Assets that pay more to hold tend to earn more | Interest rate differences, futures curve, funding |
| Low volatility | Calmer assets have often delivered better returns per unit of risk | Past volatility |
| Quality | Profitable, stable companies tend to perform well | Profitability, debt levels |
| Size | Smaller companies have historically earned higher returns over some periods | Market value |

### Factor crowding

When many investors pursue the same factor, its returns can shrink, and sudden exits can cause sharp losses. In 2007, several quantitative equity funds suffered rapid losses over a few days as similar positions were sold at the same time. Crowding is a reminder that popular strategies carry hidden risks.

### Why factors might work

| Explanation | Example |
|---|---|
| Risk compensation | Value and carry assets may suffer in crises, so investors demand a premium |
| Behavioural biases | Under-reaction to news supports momentum (Book 26) |
| Structural constraints | Some investors can't use leverage, so they bid up volatile assets |

### Factor definitions vary

The same factor can be measured in many ways. Value might use earnings, book value or cash flow; momentum might use 6 or 12 months, with or without the most recent month. Results can differ noticeably between definitions, which is another reason to average several rather than rely on one.

### Factors can disappoint for years

Factors aren't guaranteed to work in any given year. Value, for example, underperformed growth stocks for much of the decade before 2020. Momentum can suffer sharp losses when markets suddenly reverse. Any factor strategy needs patience and diversification.

### Factors and the business cycle

Factors behave differently through the cycle. Momentum often works well in sustained trends, value has sometimes recovered strongly after recessions, and low-volatility stocks have often held up better in downturns (Book 87). Holding several factors helps smooth these differences.

### Factors in crypto

Some research has found momentum effects in crypto, and carry can be measured through funding rates and futures basis (Book 80). With a short history, frequent structural changes and many failed tokens, crypto factor results are less reliable than those from long-established markets.

> **Practice:** For five assets you follow, calculate their 12-month return and 60-day volatility. Rank them on each measure.

## Time-Series and Cross-Sectional Approaches

### Two ways to use a signal

| Approach | Question | Example |
|---|---|---|
| Time-series | Is this asset's signal positive or negative compared with its own history? | Long BTC if its 12-month return is positive, otherwise flat |
| Cross-sectional | How does this asset compare with others right now? | Long the strongest three assets, short or avoid the weakest three |

### Trend strength and speed

Fast trend signals, such as one-month returns, react quickly but give more false signals. Slow signals, such as 12-month returns, are steadier but slower to exit when trends end. Combining fast and slow signals is a common way to balance responsiveness and stability.

### Time-series momentum

**Time-series momentum**, often called trend following, holds an asset long when its past return is positive and short or flat when it's negative. It's been one of the most widely used systematic strategies in futures markets, and it tends to do well in long, persistent trends, including some crises (Book 26).

### Absolute and relative strength

Time-series momentum measures **absolute** strength: is this asset rising? Cross-sectional momentum measures **relative** strength: is it rising more than others? Some strategies combine the two, buying the relatively strongest assets only when their absolute trend is also positive, which avoids holding the "least bad" assets in a broad decline.

### Cross-sectional momentum

**Cross-sectional momentum** compares assets with each other, favouring recent winners over recent losers. It can make money even when all assets fall, if the strongest fall less, but it can also suffer sharp losses when previous losers rebound strongly.

### Shorting constraints

Cross-sectional strategies often need to short weak assets. Shorting stocks involves borrowing costs and availability limits; shorting crypto through perpetual swaps involves funding payments (Book 74). Many individuals use long-only versions, holding the strongest assets and avoiding the weakest, which is simpler but keeps market exposure.

### Market exposure

Time-series strategies can be fully long, fully short or flat, so their exposure to the overall market changes. Cross-sectional strategies that are long winners and short losers in equal amounts are closer to **market neutral**, reducing exposure to the overall direction of the market.

> **Example:** A trader applies time-series momentum to BTC, ETH, a stock index and gold. Each month, any asset with a positive 12-month return is held long; others are held flat. During a broad crypto bear market, BTC and ETH turn negative and are sold, while gold remains positive and stays long. The strategy's exposure adapts automatically to conditions.

> **Practice:** For the assets you follow, decide which would be held this month under a simple time-series momentum rule using 12-month returns.

## Combining Signals

### Why combine

No single factor or signal works well all the time. Combining signals that are only loosely related can produce smoother results than any one alone.

### Diversifying across signals and markets

A portfolio using two signals across ten markets has many more sources of return than a single signal in one market. Diversification across both dimensions is one of the most reliable ways to improve risk-adjusted returns (Book 90).

### Methods

| Method | Description |
|---|---|
| Equal weighting | Average the standardised signals |
| Risk weighting | Weight signals so each contributes similar volatility |
| Conditional rules | Use one signal only when another agrees |

### A simple combined score

> **Example:** For each asset, a trader calculates a momentum z-score and a carry z-score, both capped at plus or minus two. The combined score is the average of the two. An asset with momentum of 1.5 and carry of 0.5 scores 1.0; one with momentum of 1.5 and carry of −1.5 scores 0. The second asset's strong trend is offset by its high cost of holding, so the combined approach avoids it.

### Signal correlation

Before combining signals, check how closely they're related. Two momentum measures with different lookbacks may be highly correlated and add little diversification. Momentum and carry, or momentum and value, are often less related, so combining them tends to add more.

### Avoiding overfitting in combinations

Combining many signals with carefully tuned weights is a fast route to overfitting. Simple, equal weights often perform as well out of sample as optimised ones, and are far more robust (Book 89).

> **Practice:** Create a combined score for five assets using two standardised signals with equal weights.

## Portfolio Construction and Volatility Targeting

### From signals to positions

Signals say which assets look attractive; portfolio construction decides how much of each to hold. Common approaches include equal weights, weights in proportion to signal strength and weights adjusted for volatility.

### Volatility targeting

**Volatility targeting** sizes positions so that each contributes a similar amount of risk, or so the whole portfolio aims for a chosen level of volatility.

> **Example:** A trader wants each of two positions to contribute about 5% annual volatility. BTC has annual volatility of about 60%, so the position should be about 5 ÷ 60, or roughly 8% of the account. A stock index with 16% volatility should be about 5 ÷ 16, or roughly 31%. If the correlation between them is 0.3, the combined portfolio's volatility works out at about 8%, less than the sum of the two because of diversification.

### Risk parity

**Risk parity** applies volatility targeting across asset classes, giving stocks, bonds, commodities and other assets similar risk contributions. Because bonds are usually less volatile than stocks, risk parity portfolios hold more bonds and often use leverage. They can suffer when stocks and bonds fall together, as in 2022 (Book 71).

### Why volatility targeting helps

| Benefit | Explanation |
|---|---|
| Balance | Volatile assets don't dominate |
| Stability | Risk stays similar as markets calm or become turbulent |
| Diversification | Lower-volatility assets contribute meaningfully |

It isn't perfect. Volatility can jump suddenly, and positions sized for calm conditions can suffer when volatility spikes before they're adjusted (Book 90).

### Estimating volatility

Volatility is usually estimated from recent daily returns, for example over 20, 60 or 120 days. Shorter windows respond quickly but are noisy; longer windows are stable but slow. Many traders use a blend, or a method that gives more weight to recent days, to balance the two.

### Limits and constraints

Even with volatility targeting, set maximum position sizes, maximum leverage and limits on correlated groups (Book 92). Models can be wrong, and limits prevent any one position from causing severe damage.

> **Practice:** Calculate volatility-targeted position sizes for three assets, aiming for each to contribute 5% annual volatility.

## Rebalancing and Costs

### Rebalancing frequency

| Frequency | Pros | Cons |
|---|---|---|
| Daily | Responds quickly to signals | High trading costs |
| Weekly | Balance of responsiveness and cost | Some delay |
| Monthly | Low costs; simple | Slower to respond |

### Rebalancing and signal speed

Match rebalancing frequency to how quickly signals change. A 12-month momentum signal changes slowly, so monthly rebalancing loses little. A short-term signal may need weekly or daily updates, with costs to match.

### Turnover

**Turnover** measures how much of the portfolio is traded over a given period. High turnover means high costs.

> **Example:** A strategy trades the equivalent of twice its account value each year, a turnover of 200%. If trading costs, including spreads, fees and slippage, average 0.1% of the amount traded, the annual cost is about 0.2% of the account. If the strategy is changed to rebalance daily and turnover rises to 2,000%, costs rise to about 2% a year, which may exceed the strategy's edge.

### Costs differ by market

Trading costs vary widely. Major stock index futures and large-cap crypto on major exchanges are cheap to trade; small-cap stocks, small tokens and some commodity contracts are much more expensive. A strategy that's profitable in liquid markets may lose money when extended to illiquid ones (Book 93).

### Reducing costs

| Technique | Effect |
|---|---|
| Rebalance less often | Fewer trades |
| Trade only when positions drift beyond a threshold | Avoids tiny adjustments |
| Use limit orders where practical | Lower spread costs (Book 93) |
| Avoid illiquid assets | Lower impact and slippage |

### Rebalancing bands

Instead of rebalancing to exact targets on a fixed date, many quantitative traders use **bands**: positions are adjusted only when they move more than a set amount away from their target, such as 20% of the target size. This cuts turnover substantially while keeping the portfolio close to its intended risk.

### Taxes

Frequent rebalancing may create many taxable events. Tax rules vary widely by country and asset; consider them when choosing rebalancing frequency, and keep careful records.

> **Practice:** Estimate the annual turnover and trading costs of your current approach.

## The Research Process and Realistic Limits

### A research process

1. Start with a clear hypothesis and a reason it should work.
2. Gather clean data, including failed and delisted assets.
3. Define the signal precisely before testing.
4. Test on in-sample data, then out of sample (Book 89).
5. Check robustness across markets, periods and parameters.
6. Include realistic costs and constraints.
7. Forward test with small size before committing capital.
8. Document everything, including ideas that failed.

### Peer review

Professional quantitative teams have ideas reviewed by colleagues who look for errors and biases. Individuals can do something similar by explaining their research to another trader or writing it up as if for publication. Having to justify every step often reveals mistakes.

### Recording failed ideas

Keeping a record of every idea tested, including failures, shows how many attempts preceded any success. This helps judge whether a successful result might be luck from testing many ideas (Book 90).

### Expect performance to decline

Live results of quantitative strategies are usually weaker than backtests, and published strategies often weaken after they become widely known. Plan for live returns well below those shown in tests, and size positions accordingly.

### Limits for individual traders

| Constraint | Effect |
|---|---|
| Data costs | Quality data for many markets can be expensive |
| Capital | Small accounts struggle to diversify and meet minimum sizes |
| Technology | Running many strategies requires reliable systems (Book 91) |
| Competition | Large firms with more resources exploit the most obvious edges |

### Learning tools

Spreadsheets are enough for many quantitative ideas, especially those using monthly data and a handful of assets. As ideas grow, programming languages with data analysis libraries make larger tests practical (Book 91). Start with the simplest tool that answers your question.

### Where individuals can still succeed

Individuals can apply simple, well-documented ideas, such as trend following and volatility targeting, across a modest number of liquid markets with low turnover. They also have advantages: no need to deploy huge amounts of capital, no pressure to beat a benchmark every quarter and freedom to be patient.

> **Practice:** Write a research log entry for one strategy idea using the eight steps of the research process.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Using price-only returns | Include income and costs |
| Comparing raw signals across assets | Standardise with z-scores or ranks |
| Expecting factors to work every year | Plan for long weak periods |
| Over-optimising signal combinations | Use simple, equal weights |
| Ignoring volatility in sizing | Target volatility |
| High turnover | Rebalance less often; use thresholds |
| Forgetting failed tests | Keep a research log |
| Complexity for its own sake | Prefer simple, robust ideas |

### What to remember

1. Measure ideas rather than assume them.
2. Standardise signals before comparing or combining them.
3. Factors such as momentum, value, carry and low volatility have long histories, but can disappoint for years.
4. Volatility targeting balances risk across assets.
5. Costs and turnover can destroy a small edge.
6. A disciplined research process protects against fooling yourself.

### A four-week practice plan

1. **Week 1:** gather clean data for five to ten assets and calculate returns and volatility.
2. **Week 2:** calculate momentum and carry signals and standardise them.
3. **Week 3:** build a simple volatility-targeted portfolio and test it with costs.
4. **Week 4:** forward test the portfolio and record results in a research log.

> **Key idea:** Quantitative trading is disciplined measurement: clear signals, standardised and combined simply, sized by volatility, traded with low costs and tested honestly. Simple, robust ideas applied consistently are the individual trader's best approach.

> **Practice:** Build a one-page summary of a simple quantitative strategy using momentum and volatility targeting, and add it to your trading plan (Book 92).
