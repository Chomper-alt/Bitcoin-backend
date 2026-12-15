# Correlation and Portfolio Risk

A trader opens five positions, each risking 1% of the account: long BTC, long ETH, long SOL and long two other large coins. On paper, that's five separate trades. In practice, it's close to one large bet on crypto rising, because those markets usually move together. When the market falls, all five stops are hit at once, and a planned 1% loss becomes 5% or more. **Correlation** measures how closely markets move together, and it's the reason that position sizing trade by trade isn't enough. This book explains what correlation is, how strongly crypto markets are correlated, how to measure correlation and beta yourself, how to group positions into risk buckets, how to hedge, and how to diversify across strategies and timeframes rather than only across coins.

## When Many Trades Are One Trade

### The hidden concentration

Every trade has its own stop and its own size, but trades share risks. If several positions all depend on the same thing, such as the crypto market rising, then one event can hit all of them together.

> **Example:** A $10,000 practice account holds five long positions in large crypto coins, each risking $100 (1%). Over a weekend, an exchange failure causes the whole market to fall 15%. All five stops are hit, three with slippage. The total loss is $560, 5.6% of the account in a single day, even though no individual trade risked more than 1%.

### Why it matters

Your drawdown limits (Book 44) and total open risk limit (Book 41) only work if they account for how positions move together. Five correlated positions should be treated more like one large position than like five independent ones.

### Independent bets

The benefit of taking many trades comes from their outcomes being at least partly independent: some win while others lose, and the results average out. Correlation reduces that benefit. A useful approximation for the number of truly independent bets among N positions with an average correlation ρ is:

**Effective bets ≈ N ÷ (1 + (N − 1) × ρ)**

| Positions | Average correlation | Effective independent bets |
|---|---|---|
| 5 | 0.8 | About 1.2 |
| 5 | 0.5 | About 1.7 |
| 5 | 0.2 | About 2.8 |
| 5 | 0 | 5 |

Five crypto positions with a correlation of 0.8 give barely more diversification than a single position.

### Check your own trade log

Your journal can show hidden concentration. Sort your losing trades by date and look for days or weeks when several losses happened together. If your largest losing days nearly always involve several positions stopped out at once, correlation is a bigger risk in your trading than any individual trade.

> **Key idea:** Count your risks by what drives them, not by the number of positions. Five trades that depend on the same thing are one trade.

> **Practice:** List your current or most recent open practice positions. For each, write the main thing it depends on, such as "crypto market up" or "ETH outperforming BTC". Count how many distinct drivers you really have.

## What Correlation Is

### The correlation coefficient

**Correlation** measures how two markets' returns move together, on a scale from −1 to +1:

| Correlation | Meaning | Example |
|---|---|---|
| +1 | Always move in the same direction by proportional amounts | A coin and a leveraged token on the same coin |
| +0.7 to +0.9 | Usually move together | Most large crypto coins |
| +0.3 to +0.6 | Often move together, with many exceptions | Crypto and stock indexes in some periods |
| Around 0 | No consistent relationship | Unrelated markets |
| Negative | Tend to move in opposite directions | A long position and a short position in related markets |

### Returns, not prices

Correlation should be measured on **returns**, the percentage change from one period to the next, not on price levels. Two markets that both rose over a year can show a high correlation of prices even if their day-to-day moves were unrelated. Day-to-day returns show whether they actually move together.

### Correlation isn't the size of the move

A correlation of 0.9 means two markets usually move in the same direction at the same time. It doesn't mean they move by the same amount. A small coin can have a high correlation with BTC but move twice as far. That second idea is **beta**, covered later in this book.

### Correlation isn't cause

A high correlation doesn't mean one market causes the other's moves. BTC and a stock index might both react to the same interest-rate news, without either driving the other. For risk management, the cause matters less than the fact: if they usually move together, a shock to one is likely to show up in both.

### Correlation changes

Correlations aren't fixed. They change with market conditions, news and the mood of the market. Most importantly, they tend to rise during sell-offs, when traders sell everything at once. A diversified-looking portfolio can suddenly behave like one position when it matters most.

> **Practice:** On a chart showing BTC and ETH together, compare their daily moves over the past month. Count how many days they closed in the same direction.

## Correlation in Crypto Markets

### BTC leads

Bitcoin is the largest crypto asset, and most other coins move with it most of the time. When BTC falls sharply, most of the market falls with it; when it rallies strongly, most coins follow, often by more.

### Typical relationships

The figures below are illustrative. They change over time, so measure them yourself.

| Pair | Typical daily-return correlation |
|---|---|
| BTC and ETH | High, often 0.8 or above |
| BTC and other large coins | High, often 0.7 to 0.85 |
| Small coins and BTC | Moderate to high, with more independent moves |
| BTC and major US stock indexes | Varies a lot; sometimes 0.4 or more, sometimes near 0 |
| BTC and stablecoins | Near zero, as stablecoins aim to stay at $1 |

### Correlations rise in sell-offs

In calm markets, individual coins may follow their own stories: a new product, a token unlock, a narrative (Book 37). In sharp sell-offs and liquidation cascades, correlations jump towards 1, as leveraged positions across the whole market are closed together. That's exactly when diversification within crypto helps least.

### Stablecoins aren't risk-free

Stablecoins have a near-zero correlation with BTC in normal times, but they carry their own risks: the issuer, the reserves behind them and the platform holding them. On rare occasions, stablecoins have lost their link to the dollar during crises.

### Sectors and narratives

Coins in the same sector or narrative often move together even more closely than with BTC. A portfolio of several coins from one sector can be heavily concentrated even if each coin looks different.

### Relative positions

Correlation can work in your favour. A trade that's long ETH and short BTC in equal amounts is mostly a bet on ETH outperforming BTC; much of the market's general direction cancels out. These relative trades carry their own risks, but they're far less exposed to a general crash than two long positions.

> **Example:** In a calm month, a trader holds long positions in BTC and in a coin from a popular sector. The coin rises on sector news while BTC is flat; correlation appears low. The next month, the market sells off sharply on a large liquidation cascade. Both positions fall on the same day, by 9% and 17%. The low correlation of the calm month disappeared exactly when it was needed.

> **Practice:** Choose five coins you trade. For each, find the worst day for BTC in the past year and record what each coin did that day.

## Measuring Correlation Yourself

You don't need special software. A spreadsheet is enough.

### The steps

1. Export or copy the daily closing prices of two markets for the same dates, for example the last 90 days.
2. Calculate the daily return for each: (today's close − yesterday's close) ÷ yesterday's close.
3. Use your spreadsheet's correlation function on the two columns of returns.

### A quick check without a spreadsheet

If you don't want to calculate, overlay two markets on the same chart, using percentage scales. Count how many of the last 30 daily candles closed in the same direction for both. If it's 25 or more, treat them as highly correlated. This is rough, but it's far better than assuming positions are independent.

### Choosing the period

| Period | Character |
|---|---|
| 30 days | Responsive; changes quickly |
| 90 days | A good balance for most traders |
| 1 year | Stable, but slow to show changes |

Comparing a short-period correlation with a long-period one shows whether the relationship is changing. If the 30-day correlation is far above the 1-year figure, the markets are moving together more than usual.

### Rolling correlation

A **rolling correlation** recalculates the figure each day using the most recent period, such as the last 30 days. Plotted as a line, it shows how the relationship between two markets has changed over time, and makes sudden jumps, such as those in sell-offs, easy to see.

### A correlation table

With several markets, build a table showing every pair:

| | BTC | ETH | SOL | Coin X |
|---|---|---|---|---|
| BTC | 1.00 | 0.86 | 0.79 | 0.62 |
| ETH | 0.86 | 1.00 | 0.81 | 0.66 |
| SOL | 0.79 | 0.81 | 1.00 | 0.70 |
| Coin X | 0.62 | 0.66 | 0.70 | 1.00 |

These are example figures. In this table, BTC, ETH and SOL are closely related; Coin X is less so, but still positively correlated with all of them.

### Down-day correlation

Because correlations rise in sell-offs, some traders also calculate correlation using only the days when BTC fell more than a set amount, for example 3%. This **down-day correlation** is often much higher than the overall figure, and it's the one that matters for risk.

> **Practice:** Build a 90-day correlation table for four markets you trade. Then calculate the correlations using only days when BTC fell more than 3%, and compare.

## Beta: How Far Each Market Moves

Correlation tells you whether markets move together. **Beta** tells you how far one moves when the other does.

### What beta means

A coin with a beta of 1.5 to BTC tends to move about 1.5% for every 1% BTC moves, in the same direction. A beta of 0.5 means it tends to move about half as much.

### Calculating beta

**Beta = correlation × (coin's volatility ÷ BTC's volatility)**

Here, volatility is the standard deviation of daily returns, which most spreadsheets calculate directly.

> **Example:** SOL's daily returns have a correlation of 0.8 with BTC's. SOL's daily volatility is 4%, and BTC's is 2%. Beta = 0.8 × (4 ÷ 2) = 1.6. If BTC falls 5% in a day, SOL would be expected to fall about 8%.

### Why beta matters for risk

Two positions of the same dollar value can carry very different exposure to the market. A $2,000 position in a coin with a beta of 2 behaves roughly like a $4,000 position in BTC when the market moves.

### BTC-equivalent exposure

Multiplying each position's value by its beta gives its **BTC-equivalent exposure**:

| Position | Value | Beta | BTC-equivalent exposure |
|---|---|---|---|
| BTC long | $3,000 | 1.0 | $3,000 |
| ETH long | $2,000 | 1.2 | $2,400 |
| SOL long | $1,500 | 1.6 | $2,400 |
| Coin X long | $1,000 | 2.0 | $2,000 |
| Total | $7,500 | | $9,800 |

These positions are worth $7,500, but they behave roughly like $9,800 of BTC. A 10% fall in BTC would be expected to cost the portfolio about $980.

### Beta and short positions

Beta works the same way for shorts, in reverse. A short position in a coin with a beta of 1.6 gains about 1.6% when BTC falls 1%, but also loses about 1.6% when BTC rises 1%. High-beta coins make powerful shorts in falling markets and dangerous ones in sharp rallies, especially short squeezes (Book 38).

### Beta changes too

Like correlation, beta changes over time and is usually higher in sharp sell-offs. Use it as a guide, not a precise measure.

> **Practice:** Calculate the beta of three coins you trade against BTC, using 90 days of daily returns. Then calculate the BTC-equivalent exposure of a portfolio you might hold.

## Risk Buckets and Limits

The practical way to control correlated risk is to group positions into **buckets** and set limits on each bucket, as well as on each trade.

### Defining buckets

| Bucket | Contents |
|---|---|
| Crypto market long | Long positions in BTC and coins highly correlated with it |
| Crypto market short | Short positions in the same group |
| Sector | Coins from the same sector or narrative |
| Relative trades | Long–short pairs, such as long ETH, short BTC |
| Other markets | Positions in markets with low correlation to crypto |

### Bucket limits

A common set of limits:

| Limit | Example |
|---|---|
| Per trade | 1% |
| Per bucket | 2.5% |
| All open trades | 5% |

### A worked bucket check

> **Example:** A trader with a $10,000 practice account wants to open a fourth long: Coin X, risking 1%. Their open positions are BTC long (1%), ETH long (1%) and SOL long (1%). All four belong to the "crypto market long" bucket. Adding Coin X would bring the bucket to 4%, above the 2.5% limit. The trader can:
> - skip Coin X;
> - reduce every position so the bucket totals 2.5%, for example 0.625% each;
> - close the weakest existing position and take Coin X at a reduced size.

### Longs and shorts in the same bucket

A long BTC position and a short ETH position aren't two separate bets on direction; together they're mostly a relative bet that BTC will outperform ETH. Treat matched long–short pairs as one position in the "relative trades" bucket, sized by the risk of the pair as a whole. Unmatched positions, such as a large long and a small short, still leave a net exposure to the market, which belongs in the market bucket.

### Combined risk of correlated positions

When positions are correlated, their combined risk is close to the sum of their individual risks. For two positions each risking 1%, an approximate measure of their combined risk is:

| Correlation | Approximate combined risk |
|---|---|
| 1.0 | 2.0% |
| 0.8 | 1.9% |
| 0.5 | 1.7% |
| 0 | 1.4% |
| −0.5 | 1.0% |

Even at a correlation of 0.5, two positions combine to much more than one. And on a day when both stops are hit, the loss is the full 2%, whatever the correlation.

> **Practice:** Define the buckets you'll use and set per-trade, per-bucket and total limits. Check your current or recent practice positions against them.

## Hedging

A **hedge** is a position that offsets some of the risk of another. In crypto, it's usually a short position used to protect long positions.

### Hedging with BTC

Because most coins move with BTC, a short BTC position can offset much of a portfolio's market risk. The size of the hedge comes from the BTC-equivalent exposure, not the dollar value.

> **Example:** A trader holds $6,000 of long positions in several coins with an average beta of 1.5: a BTC-equivalent exposure of $9,000. To remove most of the market risk, they short about $9,000 of BTC on a futures exchange. If the market falls 10%, the coins are expected to lose about $900 and the BTC short to gain about $900. What remains is the coins' performance **relative** to BTC, which is what the trader wanted to bet on.

### When hedges fail

| Problem | What happens |
|---|---|
| Beta changes | The coins fall further than expected, and the hedge covers only part of it |
| Correlation breaks down | A coin falls on its own news while BTC is flat |
| Costs | Funding and fees on the hedge reduce returns (Book 33) |
| Over-hedging | The hedge becomes a separate short bet |

### Counterparty risk

A hedge held on the same exchange as the positions it protects doesn't protect you if that exchange fails, freezes withdrawals or goes offline during a crash. Correlation within an exchange is a risk too. Spreading large holdings and hedges across reliable platforms, and not keeping more on any one exchange than you can afford to lose access to, is part of portfolio risk management (Book 10).

### Partial hedges

Many traders hedge only part of their exposure, such as half, during uncertain periods or around major events (Book 35). This reduces the damage from a sharp fall without removing all the upside.

### Review the hedge regularly

Betas and correlations drift, and the value of your long positions changes as prices move. Recalculate the hedge size at set times, such as weekly or after large moves, so that the hedge still matches the exposure it's meant to offset.

### Hedging vs closing

If you want less market exposure, closing or reducing positions is usually simpler and cheaper than hedging. Hedges make sense when you want to keep specific positions, for example for their relative strength (Book 37), while reducing exposure to the whole market.

> **Practice:** For a practice portfolio of three or four long positions, calculate the BTC short needed to hedge half of its BTC-equivalent exposure, and estimate the daily funding cost.

## Diversifying by Strategy and Timeframe

If most crypto markets move together, diversifying across coins achieves less than you might expect. Diversifying across strategies and timeframes can achieve more.

### Different strategies, different drawdowns

| Strategy | Tends to do well when | Tends to struggle when |
|---|---|---|
| Trend following (Book 26) | Strong, persistent trends | Choppy ranges |
| Range trading (Book 29) | Stable ranges | Strong trends and breakouts |
| Mean reversion (Book 30) | Overreactions that snap back | Persistent trends |
| Momentum (Book 37) | Strong sector rotations | Sudden reversals of leaders |

A trend strategy and a range strategy on the same market often have drawdowns at different times. Combined, their equity curves can be smoother than either alone.

### Different timeframes

A daily trend strategy and an intraday session strategy (Book 39) on the same market can have quite different results day to day. The intraday strategy might profit from swings that the daily strategy simply holds through.

### Long and short

A strategy that can go short, or a separate short strategy, can make money in falling markets, when every long-only crypto strategy is losing. Even occasional profitable shorts reduce the correlation of your overall results with the crypto market.

### Different markets

Markets with genuinely different drivers, such as currencies, commodities or stock indexes, can add diversification that more crypto coins can't. They also bring new things to learn, different trading hours and different costs. If you add them, start small and test your strategies on them separately before combining (Book 40).

### Measuring strategy correlation

Record each strategy's results separately, by day or week, and calculate the correlation between them, just as for markets. Strategies with low or negative correlation of results are the most valuable to combine.

> **Example:** A trader runs a trend strategy and a range strategy on BTC, each risking 0.5% per trade. Over six months, the trend strategy's weekly results have a correlation of −0.2 with the range strategy's. The trend strategy's largest drawdown was 9R, and the range strategy's 7R; the combined account's largest drawdown was only 8R in total, smaller than the sum of the two, because they rarely lost in the same weeks.

> **Practice:** If you trade more than one strategy, record their weekly results separately for a month, and calculate the correlation between them.

## Correlation With the Wider World

Crypto doesn't trade in isolation. Its correlation with other markets affects your risk, especially around major events.

### Stock markets

At times, BTC and other large coins have moved closely with stock indexes, especially technology stocks, reacting to the same interest-rate news and risk appetite. At other times, the link has been weak. When it's strong, a stock market sell-off can drag crypto down regardless of crypto-specific news.

### The dollar and interest rates

Crypto often reacts to changes in expectations about interest rates and the strength of the US dollar, through releases such as inflation data and central bank decisions (Book 35). These events affect many markets at once, raising correlations across all of them.

### Risk-on and risk-off

Traders often describe markets as **risk-on**, when investors are buying riskier assets, and **risk-off**, when they're selling them for safety. Crypto usually behaves as a risk-on asset. In a broad risk-off move, crypto, stocks and other risky assets often fall together.

### Weekends and stock market hours

When stock markets are closed, at weekends and on public holidays, crypto loses one of its usual sources of correlated movement and often trades more on its own news. When they reopen, any shift in global sentiment over the closure can arrive in crypto at the same moment, raising correlation sharply for a few hours (Book 36).

### What this means for your risk

| Situation | Action |
|---|---|
| Major macro release ahead | Count all crypto longs, and any stock positions, as one exposure |
| Strong crypto–stock correlation | Watch stock index futures as well as crypto |
| Global risk-off move | Expect correlations near 1; reduce total exposure |

> **Practice:** Calculate the 90-day correlation between BTC and a major US stock index. Repeat it for a period a year earlier and compare.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Counting positions instead of drivers | Count what each position depends on |
| Measuring correlation on prices | Use returns |
| Assuming calm-period correlations hold in crashes | Check down-day correlations |
| Ignoring beta | Calculate BTC-equivalent exposure |
| No bucket limits | Set per-trade, per-bucket and total limits |
| Diversifying only across similar coins | Diversify across strategies, timeframes and direction |
| Over-hedging | Size hedges from BTC-equivalent exposure |
| Ignoring macro events | Treat all risk-on positions as one exposure around them |

### Your portfolio risk checklist

1. What are the drivers behind my open positions?
2. What's my BTC-equivalent exposure?
3. Is each bucket within its limit?
4. Is total open risk within its limit?
5. What would a 10% fall in BTC cost, using beta?
6. Are there major events ahead that would raise correlations?

### A four-week practice plan

1. **Week 1:** build a correlation table and calculate betas for the markets you trade.
2. **Week 2:** define your risk buckets and limits, and check every new practice trade against them.
3. **Week 3:** calculate your portfolio's BTC-equivalent exposure daily, and the cost of a 10% fall.
4. **Week 4:** if you trade more than one strategy, measure their correlation; review whether your bucket limits held during the month.

> **Key idea:** Portfolio risk is about what your positions have in common. Measure correlation and beta, group related trades into buckets with limits, and diversify across strategies and directions, because in a crypto crash, most coins become one trade.

> **Practice:** Add your bucket definitions, limits and portfolio risk checklist to your written trading plan.
