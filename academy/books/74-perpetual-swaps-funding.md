# Perpetual Swaps and Funding

The **perpetual swap**, or "perp", is the most traded instrument in crypto. On many days, trading volume in Bitcoin perpetuals is several times the volume in spot Bitcoin. Perpetuals work like futures without an expiry date: positions can be held indefinitely, and a regular **funding** payment between longs and shorts keeps the perpetual's price close to the spot market. Their popularity comes from simplicity and leverage, and those same features make them one of the main sources of crypto's sharp, liquidation-driven moves. This book explains what perpetual swaps are, how funding works and how to calculate it, the different prices used on perpetual exchanges, margin and liquidation basics, what funding rates and open interest reveal about market sentiment, the costs of holding perpetuals, funding arbitrage, the specific risks of perpetual venues, and how to use perpetuals, or their data, sensibly.

## What a Perpetual Swap Is

### A future that never expires

A **perpetual swap** is a derivative that tracks the price of an underlying asset, such as BTC, without an expiry date. Like a futures contract (Book 73), it lets traders go long or short with margin. Unlike a futures contract, it never settles, so there's no need to roll positions.

### Perpetuals and dated futures compared

| | Dated futures | Perpetual swaps |
|---|---|---|
| Expiry | Yes, on a set date | None |
| Rolling | Needed to keep exposure | Not needed |
| How price stays near spot | Convergence at expiry | Regular funding payments |
| Main cost of holding | The basis, paid through roll (Book 73) | Funding payments |
| Where traded | Regulated and crypto-native exchanges | Mainly crypto-native exchanges |

### A short history

Perpetual swaps were proposed by economists long before crypto existed, but they first became popular on crypto exchanges around 2016. Within a few years they had overtaken spot trading in volume, and almost every major crypto exchange now offers them on dozens or hundreds of coins.

### Why they became so popular

- No expiry dates to track.
- Simple pricing close to spot.
- Easy to go short as well as long.
- Available around the clock.
- High leverage on many platforms.

### Using perpetuals for hedging

Perpetuals aren't only for speculation. A long-term holder of BTC who expects a short-term fall can open a short perpetual position to offset part of their exposure, without selling their coins. Hedging is covered in Book 78.

### Linear and inverse contracts

| Type | Margin and profit in | Example |
|---|---|---|
| Linear | A stablecoin, such as USDT or USDC | A BTC/USDT perpetual: profits and losses in dollars |
| Inverse | The underlying coin | A BTC/USD perpetual margined in BTC: profits and losses in BTC |

Inverse contracts add an extra layer of exposure: if you post BTC as margin and go long, a falling BTC price hits both your position and the value of your margin. Most new traders find linear contracts easier to understand.

### Contract size and quantity

Perpetuals are usually quoted in units of the coin, such as 0.01 BTC, or in dollar value. Some exchanges use contracts worth a fixed amount, such as $100 each. Check how quantity is entered on your platform before placing an order, because a mistake can create a position many times larger than intended.

### Where they trade

Perpetuals are offered mainly by large crypto-native exchanges and, increasingly, by decentralised platforms (Book 62). In many countries, retail access to leveraged crypto derivatives is restricted or banned; check what's legally available where you live (Book 72).

> **Key idea:** A perpetual swap is a futures-like contract with no expiry. Funding payments between longs and shorts keep its price close to spot, and its simplicity and leverage have made it crypto's dominant instrument.

> **Practice:** In your own words, explain why a perpetual swap needs a funding mechanism when a dated future doesn't.

## How Funding Works

### The funding mechanism

At regular intervals, often every eight hours, though some venues use one hour or four, holders of perpetual positions exchange a **funding payment**:

| Funding rate | Who pays | What it means |
|---|---|---|
| Positive | Longs pay shorts | The perpetual trades above spot; demand to be long is high |
| Negative | Shorts pay longs | The perpetual trades below spot; demand to be short is high |

The payment pushes traders towards the side that brings the perpetual back towards spot: when funding is positive, holding a long becomes more expensive and holding a short earns income, and the reverse.

### How the rate is calculated

Funding rates are usually based on the **premium** of the perpetual over a spot index, plus a small interest component, often capped within limits. Each exchange publishes its formula. The rate for the next period is usually shown in advance.

> **Example:** The BTC perpetual trades at $60,300 while the spot index is $60,000, a premium of 0.5%. Over the funding period, this premium leads to a positive funding rate, so longs pay shorts. The payment encourages new shorts and discourages new longs until the premium narrows.

### Funding on altcoins

Funding rates on smaller coins are often more extreme than on BTC and ETH, swinging from strongly positive to strongly negative within days. Holding positions in small-coin perpetuals for long periods can be expensive, and sudden rate changes can surprise traders who checked only once.

### Calculating a payment

**Funding payment = position value × funding rate**

> **Example:** A trader holds a $10,000 long BTC perpetual position. Funding is 0.03% every eight hours. Each payment is $10,000 × 0.0003 = $3. Over a day, with three payments, they pay $9; over 30 days, about $270, or 2.7% of the position's value, before any change in price.

### Annualising funding

A typical baseline rate of 0.01% every eight hours is 0.03% a day, or about 11% a year. Rates in excited markets can be several times that; in fearful markets they can turn negative.

### Funding is between traders

Funding is paid from one group of traders to the other; the exchange usually doesn't keep it. It's a transfer between longs and shorts rather than a fee, though it feels like one to whoever pays. This is different from interest on a margin loan, which goes to the lender.

### Funding caps and extremes

Most exchanges cap their funding rates within set limits. In extreme markets, funding can hit these caps for days, which signals that the perpetual is pulling far away from spot and that one side of the market is heavily crowded.

### When payments happen

Funding is exchanged only by traders who hold positions at the exact funding time. A position opened and closed between funding times pays or receives nothing. Some traders time entries and exits around funding, though prices can move more than the funding saved.

> **Practice:** Find the current funding rate for the BTC perpetual on one exchange. Calculate the daily and 30-day cost or income for a $5,000 position, long and short.

## Mark Price, Index Price and Last Price

### Why prices can differ

Each exchange has its own order book, so its last price can drift from other venues, especially in fast markets or on smaller exchanges. The index and mark prices exist to anchor positions to a wider, more reliable view of the market.

### Three prices

Perpetual exchanges use several different prices, each for a different purpose.

| Price | What it is | Used for |
|---|---|---|
| Last price | The most recent trade on that exchange | Charts and order execution |
| Index price | An average of spot prices from several major exchanges | Funding and fair value |
| Mark price | A fair value based on the index, sometimes adjusted for the premium | Unrealised profit and loss, and liquidations |

### Why the mark price matters

Using the mark price for liquidations protects traders from brief, extreme moves on a single exchange. Without it, a sudden spike caused by one large order could liquidate many positions even though the wider market barely moved.

> **Example:** On one exchange, a large market sell order briefly drops the last price of BTC to $55,000, while the index price stays near $57,000. A trader whose liquidation price is $56,000 isn't liquidated, because the mark price, based on the index, never reached that level. Their chart shows a long wick through their liquidation price, but the position survives.

### Stops and trigger prices

Many exchanges let traders choose whether stop orders trigger on the last price or the mark price. Last-price triggers react faster to real trades but are more vulnerable to wicks; mark-price triggers are steadier but may fill further from the level. Know which your stops use.

### Index composition

The index price is built from several spot exchanges, with rules for excluding venues whose prices stray too far. If one constituent exchange has an outage or a sudden spike, the index rules are designed to limit its effect. Exchanges publish which venues make up their indices.

### Chart differences

Perpetual charts can differ slightly from spot charts, especially during sharp moves and at funding times. If you analyse spot charts and trade perpetuals, check that key levels match closely enough for your strategy.

> **Practice:** On one exchange, compare the last price, index price and mark price of the BTC perpetual several times during a day. Note the largest difference you see.

## Margin, Leverage and Liquidation

### Margin modes

| Mode | How it works |
|---|---|
| Isolated margin | Each position has its own margin; losses are limited to that margin |
| Cross margin | All positions share the account's balance; a losing position can draw on all available funds |

Isolated margin limits the damage that any single position can do. Cross margin can prevent some liquidations but puts the whole account at risk.

### Leverage and the liquidation price

Higher leverage means less margin and a liquidation price much closer to your entry.

> **Example:** A trader opens a 10× long BTC position with isolated margin. Ignoring fees, 10× leverage means their margin is 10% of the position. With a maintenance margin requirement of 0.5%, they're liquidated after a fall of roughly 10% − 0.5% = 9.5%. At 25× leverage, a fall of under 4% would liquidate them, well within BTC's normal daily range.

| Leverage | Approximate move to liquidation (before fees) |
|---|---|
| 2× | About 49.5% |
| 5× | About 19.5% |
| 10× | About 9.5% |
| 25× | About 3.5% |
| 50× | About 1.5% |
| 100× | About 0.5% |

These figures depend on each exchange's maintenance margin, which usually rises for larger positions. Fees and funding move the liquidation price closer over time.

### Adding margin

Some traders add margin to a losing position to push its liquidation price further away. This keeps the trade alive but increases the amount at risk, often turning a planned small loss into a large one. If your stop has been hit, close the position rather than feeding it more margin (Book 42).

### Your stop should come first

A liquidation is a forced exit at the worst moment, with extra fees. Your stop, set by your strategy and risk rules, should always be far closer than your liquidation price (Book 42). If the stop is beyond the liquidation price, the leverage is too high for the trade.

### Leverage doesn't change risk if size is fixed

Leverage only changes how much margin a position uses. A $10,000 position with a $300 stop risks $300 whether you post $1,000 or $5,000 as margin. Use leverage to free capital, not to increase position size beyond what your risk rules allow (Book 47).

Margin and liquidation mechanics, including auto-deleveraging and insurance funds, are covered fully in Book 79.

> **Practice:** For a planned trade with a stop 3% from entry, find the highest leverage that keeps your liquidation price at least twice as far away as your stop.

## Funding Rates as Sentiment

### What funding tells you

Funding rates reveal how traders are positioned across the market. Persistently high positive funding means longs are crowded and willing to pay heavily to stay long; negative funding means shorts are crowded.

| Funding | Typical market state |
|---|---|
| Around the baseline | Balanced positioning |
| Very high positive | Overheated, crowded longs; vulnerable to sharp drops |
| Negative | Fearful, crowded shorts; vulnerable to sharp squeezes |

### Contrarian signals

Extreme funding has often appeared near short-term turning points. When longs are paying very high funding, any drop can trigger liquidations that accelerate the fall. When funding is deeply negative, a rise can force shorts to buy, driving a squeeze.

> **Example:** BTC rallies 20% in two weeks. Funding on major exchanges rises to five times the baseline, and open interest reaches a record. A modest piece of bad news triggers a 7% fall within hours, liquidating hundreds of millions of dollars of longs. Funding drops back to the baseline, and the rally resumes days later from a less crowded position.

### Funding isn't a timing tool on its own

Funding can stay high for weeks in strong bull markets, and negative for long periods in bear markets. Shorting simply because funding is high has often been costly. Use funding as context for risk: reduce size or tighten conditions when it's extreme, rather than trading against it automatically.

### Funding and spot premiums together

Funding is most informative alongside other data. If funding is high while spot exchanges show strong buying, demand may be genuine. If funding is high while spot buying is weak, the rally may be driven mostly by leverage, which has often proved fragile (Book 61).

### Comparing venues

Funding differs between exchanges, reflecting their users. Aggregated funding across major venues gives a clearer picture than any single exchange.

> **Practice:** Record aggregated BTC funding each day for two weeks alongside price. Note any days when extreme funding was followed by a sharp move.

## Open Interest and Liquidation Data

### Open interest on perpetuals

As with futures, **open interest** shows the total value of open positions (Book 73). In perpetual markets, rising open interest means leverage is building.

| Price | Open interest | Funding | Common reading |
|---|---|---|---|
| Rising | Rising | Rising | Leveraged longs piling in; fragile if crowded |
| Rising | Falling | Falling | Short covering |
| Falling | Rising | Negative | Shorts piling in; squeeze risk |
| Falling | Falling | Falling | Longs liquidated or closing; leverage flushed out |

### Liquidation data

Exchanges and data services publish liquidation totals, showing how many longs and shorts were forcibly closed. Very large long liquidations often mark the climax of a sharp fall, as leverage is flushed out; very large short liquidations often mark the climax of a squeeze.

### Open interest across coins

Open interest rising fastest in small coins, rather than in BTC and ETH, has often signalled late-stage speculation. When leverage concentrates in the riskiest assets, sharp reversals tend to be most violent there.

### Liquidation heatmaps

Some services estimate where large clusters of liquidation prices sit, based on open interest and typical leverage. Price sometimes moves towards these clusters, as they represent pools of forced orders. The estimates are rough, because exchanges don't publish individual positions.

### Liquidation cascades

When prices move sharply, liquidations force more selling or buying, which moves prices further and triggers more liquidations. These **cascades** explain many of crypto's fastest moves, often followed by a quick partial recovery once forced orders are exhausted (Book 47).

### Leverage ratio

Dividing open interest by exchange reserves or market value gives an estimate of how much leverage is in the system. Rising leverage ratios have often preceded volatile periods (Book 61).

> **Practice:** After the next day with a large BTC move, find the total long and short liquidations on major exchanges. Note how open interest changed.

## The Costs of Holding Perpetuals

### All the costs

| Cost | Description |
|---|---|
| Trading fees | Maker and taker fees on every order |
| Spread and slippage | Especially for market orders and large sizes |
| Funding | Paid or received every funding period |
| Liquidation fees | Charged if a position is liquidated |

### Funding over time

For short trades lasting a few hours, funding is usually a minor cost. For swing and position trades, it can become the largest cost.

> **Example:** A swing trader holds a $20,000 long for three weeks. Funding averages 0.02% every eight hours. Total funding is $20,000 × 0.0002 × 3 × 21 = $252. If their stop risked $400, funding consumed 0.63R, more than half of their risk, even before trading fees.

### Funding can be income

When funding is positive, short positions receive payments. A swing trader holding a short during an excited market may earn funding as well as any price gain. Treat this as a bonus, not a reason to take the trade.

### Spot or perpetual?

| Situation | Often better suited |
|---|---|
| Long-term holding | Spot, which has no funding |
| Short positions | Perpetuals, which make shorting easy |
| Short-term trades | Either; perpetuals if fees and spreads are lower |
| Strongly positive funding and a long bias | Spot, to avoid funding |

### Fee tiers

Exchanges usually charge lower fees to **makers**, whose limit orders add liquidity, than to **takers**, whose market orders remove it. Fee tiers also fall with trading volume. Using limit orders where practical can noticeably reduce costs for active traders, though it risks missing some trades.

### Record funding in your journal

Always include funding in every trade's result, so your statistics reflect true costs (Book 54). Many exchanges show it separately in trade history.

> **Practice:** Calculate total funding for your last five perpetual trades, or for five hypothetical trades using recent funding rates, and express each as a fraction of R.

## Funding Arbitrage

### Cash and carry with perpetuals

When funding is strongly positive, traders can buy spot BTC and short the same amount of the perpetual. Price changes cancel out, and the position collects funding. This is a form of **basis trade**, covered in more detail in Book 80.

> **Example:** A trader buys $50,000 of spot BTC and shorts $50,000 of the BTC perpetual. Funding averages 0.02% every eight hours. Over 30 days, they collect about $50,000 × 0.0002 × 3 × 30 = $900, a simple annualised rate of about 22%, before fees. If BTC rises or falls, the spot gain or loss offsets the perpetual's.

### The risks

| Risk | Description |
|---|---|
| Funding turns negative | The position starts paying instead of earning |
| Liquidation on the short | A sharp rally can liquidate the perpetual short if margin is too thin, while the spot gain sits elsewhere |
| Exchange risk | Funds on exchanges can be frozen or lost (Book 57) |
| Fees | Opening and closing both legs costs money |
| Execution | Prices can move between placing the two legs |

### Not for beginners

Funding arbitrage looks like easy income, but it requires capital on more than one venue, careful margin management on the short leg and constant monitoring. Beginners are better served studying it than running it with significant money.

### Why yields compress

When funding is high, more traders do this trade, adding shorts and bringing funding back down. Very high funding rarely lasts long. Synthetic dollar products that run this strategy at scale have grown large, which can compress funding further (Book 60).

> **Practice:** Using the current funding rate, calculate the 30-day return of a $10,000 cash-and-carry trade, then subtract estimated trading fees for opening and closing both legs.

## The Risks of Perpetual Venues

### Exchange and counterparty risk

Perpetuals are usually traded on crypto exchanges, and positions and margin sit with the exchange. Exchange failures, hacks and frozen withdrawals have caused major losses in the past. Regulation, transparency and track record matter (Book 10).

### Insurance funds and auto-deleveraging

When a liquidated position can't be closed at a price that covers its losses, exchanges use an **insurance fund** to absorb the shortfall. If that isn't enough, some exchanges use **auto-deleveraging**, closing profitable positions on the other side. This is rare, but it means a winning position can be closed unexpectedly in extreme markets (Book 79).

### Outages in fast markets

Exchanges have sometimes slowed down or gone offline during the most volatile moments, leaving traders unable to close positions or adjust stops. Keep stops on the exchange rather than in your head, and size positions so an outage can't cause disaster.

### Extreme leverage offers

Some venues advertise leverage of 100× or more. At such levels, normal market noise liquidates positions within minutes. The availability of extreme leverage is a feature for the exchange, which earns fees and liquidation charges, not for the trader.

### Limit your exposure

Keep only the margin you need on any exchange, withdraw profits regularly and spread large balances across venues or self-custody (Book 57). Treat funds on an exchange as at risk, however reputable it seems.

### Decentralised perpetuals

On-chain perpetual exchanges let users trade without depositing with a company, but they carry smart contract, oracle and liquidity risks (Book 62).

### Legal restrictions

Many regulators restrict or prohibit leveraged crypto derivatives for retail traders. Using offshore platforms to get around local rules removes legal protections and may be unlawful. Check the rules where you live.

> **Practice:** For one exchange you've used or considered, find its insurance fund size, its auto-deleveraging policy and its regulatory status.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Using high leverage because it's available | Size from stop and risk; keep liquidation far away |
| Ignoring funding on longer trades | Calculate it before entering |
| Confusing last price and mark price | Know which triggers your stops and liquidations |
| Shorting just because funding is high | Use funding as context, not a signal alone |
| Using cross margin carelessly | Prefer isolated margin for individual trades |
| Treating cash and carry as risk-free | Account for funding flips and liquidation risk |
| Ignoring exchange risk | Use reputable, lawful venues; limit balances |
| Leaving funding out of the journal | Record all costs |

### Your perpetuals checklist

1. Linear or inverse contract?
2. Margin mode: isolated or cross?
3. Position size from stop and risk, not leverage.
4. Liquidation price well beyond the stop.
5. Funding rate and expected cost over the holding period.
6. Stop trigger: last price or mark price?
7. Market context: funding, open interest and liquidation clusters.

### A four-week practice plan

1. **Week 1:** learn how funding works and calculate costs for sample positions.
2. **Week 2:** compare last, index and mark prices, and study liquidation price calculations.
3. **Week 3:** track funding, open interest and liquidations alongside price.
4. **Week 4:** write your perpetuals checklist and add funding and open interest to your daily routine.

> **Key idea:** Perpetual swaps are futures without expiry, kept close to spot by funding. Use leverage to free capital, not to enlarge positions; keep liquidation far beyond your stop; count funding as a real cost; and use funding and open interest as windows into market positioning.

> **Practice:** Add your perpetuals checklist to your written trading plan.
