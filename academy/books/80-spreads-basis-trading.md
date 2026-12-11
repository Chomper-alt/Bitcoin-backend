# Spreads and Basis Trading

Most trading, by far, is directional: you buy because you expect a rise, or sell because you expect a fall. **Spread trading** is different. A spread trader buys one thing and sells a related thing at the same time, aiming to profit from a change in the gap between them rather than from the direction of the market. The gap might be between spot and futures, between two futures expiries, between two exchanges, or between two related assets such as ETH and BTC. Spread trades are often less risky than outright positions, because the two legs offset most of the market's movement, but they have their own risks: the gap can widen instead of narrowing, leverage can turn small gaps into large losses, and execution and exchange problems can break the hedge. This book completes the derivatives track. It explains what spreads are, the cash-and-carry basis trade, calendar spreads, funding and venue spreads, pairs and ratio trades, spreads in traditional markets, sizing and capital, the risks of spread trading, and how to approach it.

## What a Spread Trade Is

### Two legs, one view

A **spread trade** combines a long position in one instrument and a short position in a related one. The trade profits if the price difference, the **spread**, moves in the expected direction.

| Element | Meaning |
|---|---|
| Legs | The individual positions that make up the spread |
| Spread | The price difference (or ratio) between the legs |
| Convergence | The spread narrowing |
| Divergence | The spread widening |

### Spread or ratio?

Spreads can be measured as a price difference, such as $1,800, or as a ratio, such as 0.05 ETH per BTC. Differences suit contracts on the same asset, such as futures and spot. Ratios suit different assets with different price levels, such as ETH and BTC, because a ratio stays meaningful as both prices change.

### Why trade spreads?

| Reason | Explanation |
|---|---|
| Lower directional risk | The legs offset most of the market's moves |
| Exploit mispricing | Profit when related prices drift apart |
| Earn carry | Collect a basis or funding with little directional exposure |
| Express relative views | "ETH will outperform BTC" without a view on crypto overall |

### Spreads as information

Even traders who never trade spreads can learn from them. A rising futures basis suggests growing demand for leverage; a widening calendar spread suggests confidence; an ETH/BTC ratio in steady decline suggests that risk appetite is concentrating in the largest asset (Book 59).

### Spreads you've already met

| Spread | Where |
|---|---|
| Futures basis (futures minus spot) | Book 73 |
| Perpetual funding arbitrage | Book 74 |
| Options spreads | Book 77 |
| Yield curve (10-year minus 2-year) | Book 71 |
| Credit spreads | Book 71 |

This book focuses on spreads between prices of related assets and contracts.

### Who trades spreads

Spread trading is dominated by professional firms: market makers, arbitrage desks, commodity traders and hedge funds. They have low costs, fast execution and large capital. Individual traders can still learn a great deal from spreads, and some spread trades, such as basis trades held to expiry, don't depend on speed. But many quick arbitrage opportunities are taken long before an individual could act.

### Lower risk isn't no risk

Spread trades usually move far less than outright positions, so traders often use more leverage on them. That leverage can make spread trades just as dangerous as directional ones when the spread moves the wrong way.

> **Key idea:** A spread trade buys one instrument and sells a related one, profiting from changes in the gap between them rather than from market direction.

> **Practice:** List three pairs of related instruments in markets you follow, and for each, write down what would make the gap between them widen or narrow.

## The Cash-and-Carry Basis Trade

### The idea

When futures trade above spot, a trader can buy the asset spot and short the futures. At expiry, the futures price converges with spot (Book 73), and the trader collects the difference, whatever the market does in between.

> **Example:** BTC trades at $60,000 spot. Futures expiring in 120 days trade at $61,800, a basis of 3%, or about 9.1% annualised. A trader buys 1 BTC spot and shorts 1 BTC of futures. At expiry, if BTC is at $50,000, the spot loses $10,000 and the futures short gains $11,800; if BTC is at $75,000, the spot gains $15,000 and the futures lose $13,200. Either way, the result is $1,800 before costs.

### Costs

| Cost | Example |
|---|---|
| Trading fees | Four transactions: buy and sell spot, short and close futures |
| Spreads and slippage | On each leg |
| Margin on the futures short | Capital tied up that could earn elsewhere |
| Transfer costs | Moving funds between venues |

> **Example:** With fees of 0.1% per transaction, the four trades in the example cost about $60 + $60 + $62 + $62 = $244, reducing the profit to about $1,556.

### Return on capital

The trade needs capital for the spot purchase and also margin for the futures short. If margin is 20% of the futures position, about $12,000, total capital is about $72,000. The $1,800 return is about 2.5% over 120 days, or roughly 7.6% annualised, before costs. Comparing this with the yield on government bills shows whether the trade is worth its risks (Book 71).

### Regulated venues and ETFs

Institutions often run basis trades using regulated futures, such as CME Bitcoin futures, against spot holdings or spot exchange-traded funds. When the basis is high, this activity can be large enough to show up in futures positioning data, with asset managers holding long spot and leveraged funds holding short futures (Book 73).

### Reverse cash and carry

When futures trade below spot, a trader can do the reverse: sell or borrow the asset spot and buy futures. This is harder in crypto, because borrowing coins to sell can be expensive or limited.

### Holding the spot leg

The spot leg must be held safely until the trade closes. Holding it on the same exchange as the futures short simplifies margin, and some exchanges allow the spot holding to count as collateral. But concentrating both legs on one exchange increases the damage if that exchange fails.

### When the basis is high

A high basis usually reflects strong demand for leveraged long exposure, often in bull markets (Book 73). As more traders do the cash-and-carry trade, they push futures down and spot up, narrowing the basis.

> **Practice:** Find the spot BTC price and the nearest quarterly futures price on one regulated exchange. Calculate the basis, its annualised rate and the rough return on capital of a cash-and-carry trade, assuming 20% margin.

## Calendar Spreads

### Trading the curve

A **calendar spread** buys a futures contract for one expiry and sells another for a different expiry. It profits from changes in the difference between them, which reflects the shape of the futures curve (Book 73).

> **Example:** BTC March futures trade at $61,800 and June futures at $63,300, a calendar spread of $1,500. A trader who expects the curve to flatten sells June and buys March. If, a month later, March is at $59,500 and June at $60,500, the spread has narrowed to $1,000. The trader gains $500 per BTC, even though BTC fell.

### What moves calendar spreads

| Factor | Effect |
|---|---|
| Rising demand for leveraged longs | Later contracts rise more; spread widens |
| Falling interest rates | Lower carry; spread narrows |
| Market fear | Spread narrows or inverts |
| Expiry approaching | The near contract converges with spot |

### Rolling and calendar spreads

When hedgers and funds roll futures positions from one expiry to the next (Book 73), they effectively trade the calendar spread. Large, predictable rolls, such as those of commodity index funds, can move calendar spreads around the roll period, and some traders position for these flows.

### Calendar spreads in commodities

In commodities, calendar spreads reflect supply and storage (Book 70). In a tight oil market, near-term contracts rise above later ones (backwardation); in a glutted market, later contracts rise above near ones (contango). Calendar spreads are among the most traded positions in commodity markets.

### Calendar spreads and the basis

A calendar spread is closely related to the basis. If both contracts are priced from spot plus carry, the calendar spread reflects the difference in carry between the two dates. Changes in interest rates, demand for leverage and market mood shift both together.

### Margin benefits

Because the legs offset each other, exchanges often require much lower margin for calendar spreads than for outright positions. This lowers the capital needed but can tempt traders into large positions.

> **Practice:** Find the prices of the two nearest quarterly BTC futures. Calculate the calendar spread and its annualised equivalent.

## Funding and Venue Spreads

### Funding spreads

The perpetual funding trade, buying spot and shorting the perpetual to collect funding, is itself a spread trade (Book 74). So is holding a long perpetual on one exchange and a short on another when their funding rates differ.

> **Example:** BTC perpetual funding is 0.03% every eight hours on one exchange and 0.01% on another. A trader shorts $20,000 of the perpetual on the first and buys $20,000 on the second. Each day, they receive about $18 and pay about $6, a net $12, while price moves cancel out. If the rates converge or reverse, the income disappears.

### Venue spreads

The same asset can trade at slightly different prices on different exchanges. **Venue arbitrage** buys on the cheaper exchange and sells on the dearer one.

| Challenge | Why it matters |
|---|---|
| Speed | Professional traders close obvious gaps in seconds |
| Transfer times | Moving coins or cash between exchanges can take minutes or longer |
| Fees | Trading and withdrawal fees can exceed the gap |
| Capital | Funds must be held on both venues |
| Exchange risk | Funds on several exchanges multiply counterparty risk |

### Stablecoin and currency spreads

Prices also differ between trading pairs on the same exchange, such as BTC/USDT and BTC/USDC, reflecting small differences between stablecoins (Book 60). During stress, when a stablecoin trades below $1, these spreads can widen sharply.

### Persistent premiums

Some markets have shown large, persistent premiums for long periods, for example when capital controls or local demand make it hard to move money in and out of a country. These premiums exist because they're hard to arbitrage, and attempting to exploit them can involve legal and practical risks.

> **Practice:** Compare the BTC price on three major exchanges at the same moment. Calculate the largest difference as a percentage and compare it with the fees to trade and transfer between them.

## Pairs and Ratio Trades

### Trading relative value

A **pairs trade** goes long one asset and short a closely related one, betting that one will outperform the other. It removes much of the shared market move.

### The ETH/BTC ratio

The price of ETH divided by the price of BTC shows how ETH is performing relative to BTC over time.

> **Example:** ETH is at $3,000 and BTC at $60,000: the ratio is 0.05. A trader expects ETH to outperform. They buy $10,000 of ETH and short $10,000 of BTC. If both fall 10% but ETH then recovers to −5% while BTC stays at −10%, the ETH long loses $500 and the BTC short gains $1,000, a net gain of $500.

### Ratio trades and sizing

To make a ratio trade neutral, the legs should have equal dollar values at entry. As prices move, the dollar values drift apart, and the trade starts to carry some directional exposure. Rebalancing the legs periodically keeps the trade focused on relative performance.

### Mean reversion in spreads

Some pairs traders specifically look for spreads or ratios that move far outside their usual range, expecting them to return (Book 30). A common measure is the **z-score**: how many standard deviations the current ratio is from its average.

| Z-score | Common reading |
|---|---|
| Above +2 | Ratio unusually high; consider shorting the first asset and buying the second |
| Between −1 and +1 | Normal range |
| Below −2 | Ratio unusually low; consider the reverse |

### The trap of permanent change

Relationships can change permanently. A token can lose relevance and keep falling against BTC for years, never "reverting". Pairs trades need a reason to expect reversion, not just a stretched number, and a stop if the relationship breaks (Book 59).

### Pairs in stocks

Pairs trading began in stock markets, where traders paired similar companies, such as two banks or two oil producers, betting on the relative performance of one against the other. The same ideas apply in crypto, with the added risk that many tokens are far less stable businesses than established companies (Book 66).

### Beta-adjusted pairs

If one asset is more volatile than the other, equal dollar amounts won't offset market moves. Adjust leg sizes by beta, so the pair is neutral to the overall market (Book 78).

> **Practice:** Chart the ETH/BTC ratio over the past two years. Mark its range and note any periods when it trended steadily rather than reverting.

## Spreads in Traditional Markets

### Common spreads

| Spread | Legs | What it reflects |
|---|---|---|
| Yield curve (2s10s) | Short- and long-term government bonds | Growth and policy expectations (Book 71) |
| Crack spread | Crude oil versus refined products | Refining margins (Book 70) |
| Gold/silver ratio | Gold versus silver | Relative value of the metals (Book 69) |
| Index spreads | One index versus another | Relative performance of regions or sectors (Book 68) |
| Credit spread | Corporate versus government bonds | Default risk (Book 71) |
| Equity pairs | Two companies in the same sector | Relative company performance (Book 66) |

### Why professionals favour spreads

Large funds, banks and commodity firms trade spreads extensively, because they can isolate specific views, use exchange margin efficiently and reduce exposure to broad market crashes. Many traditional futures exchanges offer spread contracts that trade as a single instrument.

### Seasonal spreads

Some commodity spreads follow seasonal patterns, such as heating oil in winter or gasoline before summer driving season (Book 70). Spread traders study these patterns, though they don't repeat reliably every year.

### Lessons for crypto traders

Traditional spreads show how relationships between markets are traded. They also provide context: a widening credit spread or a flattening yield curve says something about risk appetite that affects crypto (Book 71).

> **Practice:** Choose one traditional spread from the table and track it weekly for a month alongside BTC.

## Sizing and Capital

### Size by spread risk

The first question for any spread is how far it could realistically move against you before the trade works.

A spread's risk is how far the spread itself can move against you, not the size of each individual leg.

> **Example:** A trader holds a calendar spread of 2 BTC, buying March and selling June. Historically, the spread has moved up to $800 per BTC in a bad month. Their worst reasonable loss is about 2 × $800 = $1,600. If their risk limit is $1,000, the position is too large (Book 41).

### Correlation and spread risk

The tighter the relationship between two legs, the smaller the spread's normal moves, and the larger the position a given risk limit allows. But tight relationships can break suddenly, so size for the possibility of an unusual move, not just a normal one (Book 45).

### Stops on spreads

Set stops on the spread itself, not on each of the legs separately. Some platforms allow spread orders with stops; otherwise, monitor the spread and close both legs together if it reaches your limit.

### Expected return versus worst case

Before entering, compare the expected profit with the worst reasonable loss. A cash-and-carry trade with an expected $1,800 profit and a realistic worst case of a few hundred dollars from fees and execution is attractive. A ratio trade expecting $500 with a worst case of $3,000 needs a high probability of success to be worthwhile.

### Capital and leverage

| Factor | Consideration |
|---|---|
| Margin on each leg | Each leg may need margin unless the exchange recognises the spread |
| Liquidation risk | A leg can be liquidated even if the spread is fine (Book 79) |
| Spare capital | Keep extra margin for large moves in either leg |
| Return on capital | Compare the expected return with capital tied up |

### The liquidation trap

> **Example:** A trader holds spot BTC on one exchange and a short perpetual on another, with low margin on the short. BTC rallies 25% in a day. The spot holding has gained, but it's on a different exchange, and the short is liquidated. The trader is left with an unhedged long position, after paying liquidation fees, and the "riskless" carry trade has become a directional bet.

> **Practice:** For a cash-and-carry trade on 1 BTC, calculate how much margin on the futures short would be needed to survive a 50% rally without liquidation.

## The Risks of Spread Trading

### Main risks

| Risk | Description |
|---|---|
| Spread moves against you | The gap widens instead of narrowing, or the relationship breaks |
| Leverage | Small spread moves become large losses with high leverage |
| Liquidation of one leg | One side is closed, leaving the other exposed |
| Execution risk | Prices move between placing the legs |
| Exchange risk | One venue fails, freezes or halts withdrawals |
| Funding changes | Carry trades become costly when funding flips |
| Crowding | Many traders in the same spread trade exit together |

### Basis collapses

In sharp sell-offs, the crypto futures basis can fall from high positive levels to near zero or below within days. Traders who entered cash-and-carry trades still profit if they hold to expiry, but those using borrowed money or closing early may suffer losses or margin pressure.

### Crowded trades

When many funds pursue the same spread trade with leverage, a sudden move can force them to unwind together, widening the spread sharply. Several major market disruptions in traditional finance have involved crowded spread and relative-value trades, where positions that looked low-risk produced large losses.

### Model risk

Spread trades often rely on statistics such as averages, z-scores and betas calculated from past data. If the period used was unusual, or the relationship has changed, the model can suggest trades that look attractive but aren't.

### Execution

Placing the legs separately creates **legging risk**: one fills and the other doesn't, or fills at a worse price. Use spread orders where available, or place the less liquid leg first.

### Regulatory risk

Changes in rules can disrupt spread trades: a ban on a product, a change in margin requirements or restrictions on moving funds between countries or venues. These risks are hard to predict but can affect positions that depend on several platforms working smoothly.

### Exchange and custody risk

Basis and funding trades often require funds on exchanges, which carries the risk of exchange failure (Book 10). The returns from these trades are partly compensation for that risk.

> **Practice:** For one spread trade from this book, write down how each risk in the table could cause a loss, and one way to reduce each.

## Managing and Exiting Spread Trades

### Plan the exit for both legs

Every spread trade needs exit rules for the spread as a whole:

| Exit | Example |
|---|---|
| Target | Close when the spread reaches its expected level |
| Stop | Close if the spread moves a set amount against you |
| Time | Close by a date, or hold to expiry for basis trades |
| Broken relationship | Close if the reason for the trade no longer holds |

### Holding to expiry or closing early

A cash-and-carry trade can be held to expiry, when convergence is certain, or closed early if the basis has already narrowed. Closing early locks in most of the profit and frees capital for other uses.

> **Example:** A trader opened the cash-and-carry trade with a 3% basis and 120 days to expiry. After 40 days, a market sell-off has pushed the basis down to 0.8%. Closing now captures about 2.2% of the 3% in a third of the time. Holding to expiry would capture the remaining 0.8% over the next 80 days, a much lower annualised rate. The trader closes and waits for a better opportunity.

### Monitoring

| Check | Frequency |
|---|---|
| Spread level and z-score | Daily |
| Margin on each leg | Daily, and during large moves |
| Funding rates | Each funding period for funding trades |
| Exchange health and withdrawals | Regularly |
| News affecting either leg | As it happens |

### Closing both legs together

Close spread positions as a single unit wherever you possibly can. Closing one leg and leaving the other open, even briefly, turns the trade into a directional position. If one leg must be closed first, close the less liquid leg first and the other immediately after.

### Recording spread trades

Record spread trades as single trades in your journal, with the spread at entry and exit, the costs of all legs and the capital used (Book 54). Recording each leg separately makes results look more volatile than they were and hides the true return on capital.

> **Practice:** For a hypothetical cash-and-carry trade, write exit rules covering target, stop, time and broken-relationship conditions.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Calling spread trades "risk-free" | Identify every risk before trading |
| Using high leverage because spreads move less | Size by worst-case spread moves |
| Thin margin on one leg | Keep enough to survive large moves |
| Assuming ratios always revert | Look for a reason; use stops |
| Placing legs one at a time carelessly | Use spread orders or plan execution |
| Ignoring fees and transfers | Calculate net returns |
| Ignoring return on capital | Compare with low-risk alternatives |

### Spread trade checklist

1. What is the spread, and why should it move as I expect?
2. What is its historical range and worst move?
3. What size keeps the worst move within my risk limit?
4. What margin does each leg need, and could either be liquidated?
5. What are all the costs?
6. How will I enter and exit both legs?
7. What is the expected return on the capital used?

### A four-week practice plan

1. **Week 1:** calculate the BTC futures basis and calendar spread daily.
2. **Week 2:** track funding differences between two exchanges.
3. **Week 3:** chart the ETH/BTC ratio and calculate its z-score.
4. **Week 4:** paper trade one spread with written rules and review it.

> **Key idea:** Spread trades profit from changes in the gap between related prices. They reduce directional risk but bring their own: leverage, liquidation of a single leg, execution and exchange risk. Size by the spread's worst move and keep every leg safely margined.

> **Practice:** Add your spread trade checklist to your trading plan. This completes your Derivatives section.
