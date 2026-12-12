# Execution and Slippage

A trading idea only makes money once it's turned into real fills at real prices. **Execution** is the process of getting those fills, and **slippage** is the difference between the price you expected and the price you actually got. For many traders, execution is an afterthought: they spend hours on analysis and seconds on placing the order. Yet poor execution quietly eats into every trade. A strategy with a small edge can be turned from profitable to unprofitable by careless order types, trading at the wrong times or ignoring fees. Professional traders treat execution as a skill in its own right, measuring it carefully and working to improve it. This book explains the full cost of a trade, what causes slippage, choosing order types, timing your trades, executing larger orders, execution around news and in fast markets, crypto-specific execution, measuring your execution quality, how execution affects backtests and strategy design, and a practical plan to cut your trading costs. It builds on the order book and microstructure ideas in Book 93.

## The Full Cost of a Trade

### Visible and hidden costs

| Cost | Visible? | Description |
|---|---|---|
| Commissions and fees | Yes | Charged by the broker or exchange |
| Spread | Partly | The gap between bid and ask (Book 93) |
| Slippage | No | Difference between expected and actual fill |
| Market impact | No | Price movement caused by your own order |
| Funding and financing | Yes | Costs of holding leveraged or perpetual positions (Book 74) |
| Opportunity cost | No | Profits lost when an order doesn't fill |

Fees are easy to see on statements. Spread, slippage, impact and missed trades don't appear as separate items, so they're often ignored, even when they're larger.

### Round-trip costs

Every trade has two sides: entry and exit. Costs should be counted for both. A spread of 0.05% and fees of 0.05% per side add up to about 0.2% for a round trip, before slippage. For traders who think about costs only on entry, this doubles the real figure.

### Implementation shortfall

Professionals measure execution with **implementation shortfall**: the difference between the result of a trade on paper, at the price when the decision was made, and the actual result after all costs.

> **Example:** A trader decides to buy 2 BTC when the price is $100,000. By the time the order is placed and filled, the average fill is $100,150, and fees at an example rate of 0.05% come to about $100. Slippage costs $150 × 2 = $300. The total implementation shortfall is about $400, or 0.2% of the $200,000 trade, before the trade has even had a chance to work.

### Costs in R

Expressing costs in R, the amount risked per trade, shows their effect on the edge directly (Book 41).

> **Example:** A strategy has an expectancy of 0.26R per trade before costs. If fees, spreads and slippage together cost 0.08R per trade, they consume about 30% of the edge. Reducing costs to 0.04R would raise net expectancy from 0.18R to 0.22R, a larger improvement than most changes to entry rules could deliver.

### Costs compound

Costs are paid on every trade, so their effect grows with trading frequency. A trader making 500 round trips a year at a cost of 0.2% each pays, over the year, costs equal to the full value of a typical position. Even small reductions in cost per trade make a large difference over time.

### Why execution matters more for short-term trading

The shorter the holding period and the smaller the target, the larger costs are relative to the expected profit. A position trader aiming for a 20% move barely notices a 0.1% cost; a scalper aiming for 0.2% loses half the target (Book 64).

> **Key idea:** Every trade pays fees, spread and slippage, and most of these costs are invisible on statements. Measuring them in R shows how much of your edge they consume.

> **Practice:** For your last ten trades, estimate the total cost of each, including fees, spread and slippage, and express it in R.

## What Causes Slippage

Slippage has several sources, and most of them can be reduced with planning.

### Main causes

| Cause | Description |
|---|---|
| Delay | Price moves between the decision and the order reaching the market |
| Spread | Market orders pay the spread on entry and exit |
| Order size | Large orders walk the book (Book 93) |
| Volatility | Fast markets move before orders fill |
| Thin liquidity | Few orders near the current price |
| Gaps | Price jumps past stop levels (Book 36) |
| Crowded levels | Many stops at the same price trigger together |

### Volatility and slippage

Slippage rises with volatility. A stop that slips $5 in calm conditions might slip $50 during a liquidation cascade. When volatility is unusually high, assume larger slippage, and consider reducing position sizes so that the extra cost doesn't push losses beyond your plan (Book 41).

### Positive and negative slippage

Slippage can occasionally be favourable, for example when a limit order fills at a better price than expected, or a stop fills better after a sudden reversal. But on average, for traders using market and stop orders, slippage is negative, and it's largest exactly when markets are most volatile.

### Latency and delay

The time between seeing a signal and the order reaching the market adds slippage, especially in fast markets. Manual traders lose seconds deciding and clicking; automated systems lose milliseconds to network delays. For slower strategies this matters little, but for short-term trading it can be significant (Book 91).

### Slippage on stops

Stop orders usually suffer the worst slippage of all, because they're triggered when price is moving quickly against you, often with others' stops being triggered at the same time.

> **Example:** A trader's stop on a short-term ETH trade is at $3,000. A sharp sell-off triggers the stop, but the fill comes at $2,985. With an entry at $3,060, the planned loss was $60 per ETH; the actual loss is $75. The trade lost 1.25R instead of 1R. Over many trades, stop slippage like this can noticeably reduce results.

### Weekend and overnight gaps

Markets that close overnight or at weekends can open far from the previous close. Stops can't protect against gaps: they're filled at the first available price. Positions held over closures should be sized with gap risk in mind, especially before major scheduled events (Book 36).

### Requotes and rejections

Some brokers, particularly in forex and CFDs, may requote prices or reject orders in fast markets. Frequent requotes or one-sided slippage, where slippage is almost never in your favour, are warning signs about a broker's execution quality (Book 72).

> **Practice:** Review your stop fills over the past month. Calculate the average slippage in price and in R.

## Choosing Order Types

### Order types and their trade-offs

| Order | Price certainty | Fill certainty | Typical use |
|---|---|---|---|
| Market | Low | High | Urgent entries and exits |
| Limit | High | Low | Patient entries, profit targets |
| Stop (market) | Low | High once triggered | Stop-losses, breakout entries |
| Stop-limit | High | Low once triggered | Controlled breakout entries; risky for stop-losses |
| Post-only limit | High | Low | Earning maker fees (Book 93) |
| Good-till-cancelled | Depends | Depends | Orders that stay active until filled or cancelled |
| Fill-or-kill and immediate-or-cancel | High | Low | Large orders that must fill at once or not at all |

### Brackets and attached orders

Many platforms allow a stop and a target to be attached to an entry order, so both are placed automatically once the entry fills. This ensures the position is protected from the start and removes the risk of forgetting to place a stop in a fast market.

### Matching orders to purpose

| Purpose | Suitable order |
|---|---|
| Protecting against large losses | Stop-market order, accepting slippage |
| Entering a pullback | Limit order |
| Entering a breakout | Stop order, or a limit order just above the level |
| Exiting at a target | Limit order |
| Exiting urgently in a crisis | Market order, in small pieces if size is large |

### Trailing stop orders

Some platforms offer trailing stop orders that move automatically as price moves in your favour. They save time but follow fixed rules that may not match your exit plan, and they may trail based on brief spikes. Check exactly how your platform calculates them before relying on them.

### Why stop-limits are risky for exits

A stop-limit order becomes a limit order when triggered. In a fast fall, the price may pass straight through the limit, leaving the order unfilled and the position open with losses growing. For protecting against losses, most traders prefer stop-market orders, accepting some slippage in exchange for certainty.

### Order duration

Decide how long each order should remain active. A day order expires at the end of the session; a good-till-cancelled order remains until filled or cancelled. Forgotten orders can fill unexpectedly weeks later, after conditions have changed, so review open orders regularly.

### Marketable limit orders

A **marketable limit order** is a limit order placed at or slightly beyond the current best price, so it fills immediately up to that limit. It behaves like a market order but protects against extreme fills in thin conditions, making it a useful default for many entries.

> **Practice:** For each type of trade you make, write down which order type you'll use and why.

## Timing Your Trades

### Liquidity through the day

| Market | Typically most liquid | Typically least liquid |
|---|---|---|
| Major stock markets | After the first minutes of the session and near the close | Pre-market and after-hours |
| Major forex pairs | London and New York overlap | Late US afternoon and around rollover (Book 63) |
| Crypto | European and US daytime hours | Weekends and quiet overnight hours (Book 57) |
| Futures | During the main underlying market's session | Overnight sessions for many contracts (Book 73) |

### Session overlaps

Liquidity is often highest when major trading centres overlap, such as London and New York for forex. Crypto, although it trades continuously, also tends to see higher volume when European and US traders are active. Planning entries for these windows can noticeably reduce spreads.

### Avoiding the open

The first minutes of a stock market session often have wide spreads and erratic prices as overnight orders are matched and news is absorbed. Many traders wait for the opening rush to settle before entering, unless their strategy is specifically designed for the open.

### Releases and scheduled events

Economic releases, central bank decisions and company earnings cause predictable bursts of volatility (Book 84). Check the calendar before placing orders and avoid entering just before an event unless your strategy is designed for it.

### Using the close

For daily strategies, trading near the close can reduce slippage relative to signals calculated on closing prices. Some traders use closing auction orders in stocks to trade at the official closing price (Book 93).

### Month-end and index rebalancing

Large flows from funds rebalancing at month-end, quarter-end or index changes can create unusual volume and price moves near the close on specific days (Book 68). These can be an opportunity for liquidity or a source of unexpected slippage, depending on which side you're on.

### Weekends and holidays

Holiday periods and weekends in crypto often have thinner liquidity. Large orders placed at these times can move prices more than expected, and stops are more vulnerable to sudden moves.

> **Practice:** Compare the spread of a market you trade at three different times of day over a week. Identify your best execution window.

## Executing Larger Orders

### When size matters

An order is "large" when it's a meaningful share of the volume available near the current price. For a small token, a few thousand dollars may be large; for BTC on a major exchange, much larger amounts can trade with little impact.

### Splitting orders

| Approach | Description |
|---|---|
| Time slicing (TWAP) | Split the order into equal pieces traded at regular intervals |
| Volume-weighted (VWAP) | Trade in proportion to market volume through the period |
| Iceberg | Show only part of the order at a time (Book 93) |
| Opportunistic | Trade more when liquidity is good, less when it's thin |

> **Example:** A trader needs to buy 10 BTC on an exchange where a single market order of that size would move the price noticeably. They split it into 12 pieces of about 0.83 BTC, placing one every ten minutes over two hours, using marketable limit orders. Each piece fills close to the best price, and the total impact is far smaller than a single large order would have caused.

### Liquidity across instruments

The same exposure can sometimes be traded through more liquid instruments. A trader wanting gold exposure might find futures or a large exchange-traded fund cheaper to trade than smaller alternatives (Book 69). Choose the instrument with the best liquidity for your size.

### The trade-off

Splitting orders reduces impact, but it takes time. While the order is being worked, the price may move away. Urgent trades, such as exits in a crisis, may justify paying more impact; patient trades can be spread out.

### Hiding your intentions

Large visible orders can attract other traders who trade ahead of them, worsening your fills. Splitting orders, using iceberg orders and avoiding predictable timing make it harder for others to detect and exploit your activity.

### Benchmarks

Professionals compare fills with benchmarks such as the price when the decision was made, the volume-weighted average price over the period or the closing price. Choosing a benchmark before trading makes execution quality measurable.

> **Practice:** Estimate the size at which your typical order would start to move the price in each market you trade, using the order book.

## News and Fast Markets

### What happens around news

| Effect | Consequence |
|---|---|
| Spreads widen | Higher cost to enter or exit |
| Liquidity is withdrawn | Larger slippage, including on stops |
| Prices gap | Stops filled far from their levels |
| Platforms slow down | Orders delayed or rejected |

### Stops before news

Traders sometimes widen or remove stops before news to avoid being stopped out by a spike. This exposes the position to much larger losses if the move continues. A better approach is to reduce the position size, so that a normal stop can be kept in place with acceptable risk.

### Approaches

| Approach | Description |
|---|---|
| Stand aside | No new trades shortly before and after major releases (Book 84) |
| Reduce size | Smaller positions to limit the effect of slippage |
| Use defined risk | Options or smaller positions where gaps are likely (Book 77) |
| Pre-place orders | Avoid trying to click during the event itself |

### Panic exits

When a position moves sharply against you, the urge is to exit immediately at any price. Sometimes this is correct, but market orders during extreme volatility can fill at the worst prices of the move. A pre-planned stop and a calm decision process usually produce better results than a panic exit (Book 52).

### After the news

Liquidity usually returns within minutes of a major release, and spreads narrow again. Waiting for the initial reaction to settle and entering on the first pullback or consolidation often gives better fills than chasing the first move (Book 35).

### Platform and connection risk

Fast markets can overload even well-run trading platforms. Have a backup way to reach your broker or exchange, such as a mobile app or a second device, and know how to close positions if your main platform fails.

> **Practice:** Write a plan for how you'll handle open positions and new orders around the next major economic release.

## Crypto Execution

### Exchange choice

| Factor | Why it matters |
|---|---|
| Liquidity | Depth and spreads vary widely between exchanges |
| Fees | Maker and taker rates differ (Book 93) |
| Reliability | Some exchanges slow down or go offline in volatile periods |
| Security and regulation | Protection of funds (Book 98) |

### Perpetual swap execution

On perpetual swaps, the mark price used for liquidations and the last traded price can differ. Stops can usually be set to trigger on either. Using the mark price can reduce the chance of being stopped out by a brief spike on a single exchange, though it may trigger later in a genuine move (Book 79).

### Decentralised exchange execution

On decentralised exchanges, large trades move the price along the pool's curve, and pending transactions may be exploited by others (Book 93). Setting a sensible maximum slippage, trading in smaller pieces and using reputable aggregators can reduce costs.

### Funding and execution timing

On perpetual swaps, funding is paid at set times, often every eight hours. Opening a position just before a funding payment in the costly direction, or closing just after, can make a small difference to costs for short-term trades (Book 74).

### Transfers and timing

Moving funds between exchanges always takes some time, especially during busy periods. Traders who need to act quickly should keep funds where they trade, while balancing that against the risk of holding funds on an exchange (Book 98).

> **Practice:** Compare the fees, spreads and depth of two exchanges you could use for your main market and calculate the cost of a typical trade on each.

## Measuring Execution Quality

### What to record

| Field | Purpose |
|---|---|
| Signal or decision price | The benchmark |
| Order type and time | Context |
| Fill price and time | Actual result |
| Fees | Direct cost |
| Slippage in price and R | Indirect cost |
| Market conditions | Fast, normal or thin |

### Recording conditions honestly

Note whether each trade was placed in calm or fast conditions, and whether you followed your execution plan. Without this context, it's hard to tell whether high costs came from the market or from your own choices.

### Analysing the data

After 30 or more trades, calculate average slippage by order type, time of day, market and conditions. Patterns often appear quickly: stops in one market slip much more than others, or entries in the first minutes of the session cost far more than later ones.

### Slippage as a share of risk

Comparing slippage with your stop distance shows its true effect. A $15 slip on a $60 stop is 25% of the risk; the same slip on a $600 stop is 2.5%. Tight stops make execution costs far more important, which is one reason very short-term trading is so demanding.

### Missed trades

Limit orders that never fill have a cost too. Record them and check how those trades would have performed. If missed trades include many of your best winners, patient limit orders may be costing more than they save.

> **Example:** Over three months, a trader's limit entries save an average of 0.03R per filled trade compared with market orders. But 15% of signals were missed, and those missed trades would have averaged +0.8R, because strong moves didn't pull back to fill the order. The saving on filled trades is far smaller than the profit lost on missed ones. The trader switches to marketable limit orders for entries.

### Fees and tiers

Many exchanges and brokers offer lower fees to traders with higher volumes or who hold certain balances. Check whether your activity qualifies for a lower tier, but never trade more just to reach one: extra trades cost more than the discount saves.

### Comparing brokers and exchanges

Execution quality can differ noticeably between providers. Comparing your fills with an independent price feed, or with fills on another venue, can reveal whether you're consistently receiving worse prices.

> **Practice:** Add the execution fields from the table to your journal and analyse them after 30 trades (Book 50).

## Execution, Backtests and Strategy Design

### Backtests assume perfect execution

Many backtests assume fills exactly at the signal price with no slippage at all. Real results will be worse. Use your measured slippage to make backtest assumptions realistic (Book 89).

### Designing for execution

| Design choice | Effect on execution |
|---|---|
| Longer holding periods | Costs matter less relative to profits |
| Liquid markets only | Lower spreads and impact |
| Signals on daily closes | Time to plan orders calmly |
| Avoiding obvious stop levels | Less slippage from crowded stops |
| Fewer, larger moves targeted | Fewer trades, lower total costs |

### Measuring costs in testing

Include costs in backtests by subtracting a realistic amount per trade, based on your measured spreads, fees and slippage. Test with higher costs too: a strategy that only works with the lowest possible costs is fragile (Book 89).

### Capacity

A strategy's **capacity** is the amount of money it can trade before costs and impact erode its edge. Strategies in small markets or with frequent trading have low capacity. As an account grows, execution costs per trade may rise, which is why results can weaken as size increases (Book 94).

### Rebalancing and exits

Strategies that rebalance positions often pay costs on each adjustment. Using rebalancing bands and avoiding very small trades reduces these costs without changing the strategy's overall risk much (Book 94).

### Execution as an edge

For some traders, especially those trading frequently, better execution is one of the most reliable improvements available. Reducing costs is under your control in a way that market direction never is.

> **Practice:** Re-run a backtest using your measured slippage and fees instead of idealised assumptions. Compare the results.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Ignoring hidden costs | Measure spread and slippage in R |
| Market orders in thin conditions | Use marketable limit orders |
| Stop-limit orders for protection | Use stop-market orders |
| Trading at illiquid times | Trade during liquid sessions |
| Large single orders | Split them |
| Panic exits during spikes | Pre-plan exits |
| Never measuring execution | Record fills and analyse them |
| Backtests with perfect fills | Use measured costs |

### Execution checklist

1. Is this the most liquid time to trade this market?
2. Is the order type right for the purpose?
3. Is my order size small relative to available depth?
4. Is a major news release imminent?
5. Have I recorded the decision price?
6. After the fill, have I recorded slippage and fees?

### A four-week practice plan

1. **Week 1:** record decision prices, fills and fees for every trade.
2. **Week 2:** compare spreads and depth across times of day and venues.
3. **Week 3:** review order types and switch where a better choice is clear.
4. **Week 4:** analyse your execution data and update backtest cost assumptions.

> **Key idea:** Execution is where ideas meet reality. Measure every cost, choose order types deliberately, trade at liquid times, split large orders and use your real costs in testing. Lower costs are one of the most dependable ways to improve results.

> **Practice:** Add the execution checklist to your pre-trade routine (Book 53).
