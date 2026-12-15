# Futures Basics

A **futures contract** is an agreement to buy or sell something at a set price on a future date. Futures began as a way for farmers and merchants to fix the price of grain before harvest. Today, they cover almost every financial market: stock indices, bonds, currencies, oil, gold and Bitcoin. They're among the most heavily traded instruments in the world, they shape the price of the assets beneath them, and they're the foundation for understanding the other derivatives in this track. This book explains what futures are, how contracts are specified, how margin and daily settlement work, how contracts settle at expiry, how futures are priced relative to the spot market, how and why positions are rolled, who uses futures and why, how crypto futures fit in, and how to approach trading futures with sound risk management.

## What a Futures Contract Is

### An agreement about the future

A futures contract commits two parties to a transaction at a set price on a set future date. The **buyer** (long) agrees to buy; the **seller** (short) agrees to sell. Both are bound, unlike options, where the buyer has a right but not an obligation (Book 75).

### Derivatives

Futures are **derivatives**: their value is derived entirely from an **underlying** asset, such as an index, a commodity, a currency or Bitcoin. If the underlying rises, the long position gains and the short loses, and the other way round.

### Futures and forwards

| | Futures | Forwards |
|---|---|---|
| Where traded | On exchanges | Privately between two parties |
| Terms | Standardised | Customised |
| Counterparty | The exchange's clearing house | The other party directly |
| Margin | Daily settlement and margin | Agreed privately |
| Liquidity | High for major contracts | Limited |

### Zero-sum before costs

For every long position there's a short position of the same size. Before costs, the gains of one side exactly equal the losses of the other. After commissions and fees, futures trading as a whole is slightly negative-sum, which is one reason a genuine edge and careful risk management are essential.

### The clearing house

Every futures trade on an exchange is guaranteed by a **clearing house**, which becomes the buyer to every seller and the seller to every buyer. Traders don't need to trust each other, only the clearing house, which protects itself through margin requirements and daily settlement.

### A brief history

Organised futures trading grew from agricultural markets, most famously in Chicago in the 19th century, where grain contracts were standardised so they could be traded easily. Financial futures on currencies, interest rates and stock indices followed from the 1970s, and Bitcoin futures launched on regulated US exchanges in 2017.

### Why futures exist

| User | Purpose |
|---|---|
| Producers | Lock in selling prices for future output |
| Consumers | Lock in buying prices for future needs |
| Investors | Gain or reduce exposure quickly and cheaply |
| Speculators | Profit from price moves, often with leverage |
| Arbitrageurs | Profit from price differences between futures and spot |

> **Key idea:** A futures contract is a standardised, exchange-traded agreement to buy or sell an asset at a set price on a future date, guaranteed by a clearing house.

> **Practice:** In your own words, explain the difference between a futures contract and simply buying the asset today.

## Contract Specifications

### What every contract defines

| Specification | Meaning |
|---|---|
| Underlying | What the contract is based on |
| Contract size | How much of the underlying one contract covers |
| Tick size | The smallest price movement allowed |
| Tick value | The money value of one tick per contract |
| Expiry months | Which months contracts are available for |
| Last trading day | When trading in a contract ends |
| Settlement method | Physical delivery or cash settlement |
| Trading hours | When the contract trades |

### Examples of contract sizes

| Contract | Size |
|---|---|
| E-mini S&P 500 | $50 × the index (Book 68) |
| Micro E-mini S&P 500 | $5 × the index |
| Gold | 100 troy ounces (Book 69) |
| WTI crude oil | 1,000 barrels (Book 70) |
| CME Bitcoin | 5 BTC |
| CME Micro Bitcoin | 0.1 BTC |

Specifications can change; always check the exchange's current details.

### Contract value

> **Example:** With BTC at $60,000, one standard CME Bitcoin contract (5 BTC) has a value of $300,000, and a $100 move in BTC changes its value by $500. One Micro contract (0.1 BTC) has a value of $6,000, and a $100 move changes its value by $10. The Micro is a fiftieth of the size, which makes it far more practical for most individual traders.

### Contract codes

Each futures contract has a code combining the product, the month and the year. Month letters are standard: H for March, M for June, U for September and Z for December, among others. A code such as ESZ5 means the E-mini S&P 500 expiring in December of a year ending in 5. Knowing the codes helps avoid trading the wrong contract.

### Why specifications matter

A trader who doesn't know a contract's size can take on many times the intended risk. Before trading any futures contract, write down its size, tick value and the value of a typical daily move.

> **Practice:** For one futures contract you're interested in, find its contract size, tick size and tick value, and calculate the value of a 1% move.

## Margin and Daily Settlement

### Margin is a deposit, not a payment

To open a futures position, you deposit **initial margin**, a fraction of the contract's value, as a performance bond. It's not a cost; it's collateral that's returned when the position closes, adjusted for gains and losses.

| Margin type | Meaning |
|---|---|
| Initial margin | The deposit required to open a position |
| Maintenance margin | The minimum that must be kept while the position is open |
| Variation margin | Daily gains or losses credited or debited |

### Margin in practice

| Contract | What margin implies |
|---|---|
| Major index futures | Often modest margins relative to value; high leverage available |
| Currency and bond futures | Low margins; small daily moves |
| Commodity futures | Margins rise with volatility |
| Bitcoin futures | Much higher margins, reflecting large moves |

### Leverage

Because margin is a fraction of the contract's value, futures are leveraged. A margin of 10% means roughly 10 times leverage; a margin of 30%, a little over 3 times. Crypto futures on regulated exchanges usually require much higher margins than index or currency futures, reflecting crypto's volatility.

### Marking to market

At the end of each trading day, every futures position is valued at the exchange's **settlement price**, and the day's gain or loss is paid or collected in cash. This is called **marking to market**.

> **Example:** A trader buys one Micro Bitcoin contract (0.1 BTC) at $60,000. Day 1 settles at $61,000: they're credited 0.1 × $1,000 = $100. Day 2 settles at $59,500: they're debited 0.1 × $1,500 = $150. Their cumulative result is −$50, and their account has been adjusted each day rather than only when they close.

### Margins change

Exchanges and brokers can raise margin requirements at short notice, especially when volatility rises. A trader using most of their account as margin can suddenly face a call even without a loss. Keeping plenty of spare funds above the required margin protects against this.

### Margin calls

If losses reduce the account below the maintenance margin, the broker issues a **margin call**, requiring more funds to bring it back to the initial margin. If the trader doesn't pay, the broker closes the position.

> **Example:** A trader's account holds $2,000, exactly the initial margin for their position. The maintenance margin is $1,800. A loss of $250 reduces the account to $1,750, below maintenance. They must deposit $250 to restore $2,000, or the position will be closed, often at an unfavourable price.

### Margin isn't your risk limit

The margin required has nothing to do with how much you should risk. Your stop distance and risk per trade decide your position size (Book 41). Many traders who lose heavily in futures simply used the margin to decide their size.

> **Practice:** For a contract you're interested in, find its initial and maintenance margin. Calculate the effective leverage and how far the price could move against one contract before a margin call.

## Settlement and Expiry

### Physical and cash settlement

| Method | What happens at expiry | Examples |
|---|---|---|
| Physical delivery | The seller delivers the underlying; the buyer pays | Many commodity contracts, some bond futures |
| Cash settlement | The difference between the contract price and a final settlement price is paid in cash | Stock index futures, CME Bitcoin futures |

### Avoiding delivery

Most speculators never intend to make or take delivery of anything. They close or roll positions before the last trading day. Brokers often require retail traders to close physically settled contracts well before expiry, and may close positions automatically if they don't.

### Final settlement prices

Cash-settled contracts use a published **final settlement price**, often based on an average of prices around a specific time. For example, CME Bitcoin futures settle against a reference rate calculated from prices on several major exchanges, which reduces the influence of any single venue.

### Settlement prices and daily marks

Each day's settlement price, used for marking to market, is set by the exchange using trades near the close. It may differ slightly from the last traded price. Your daily gains and losses, and any margin calls, are based on it.

### Expiry dynamics

As expiry approaches, the futures price converges towards the spot price, because on the final day they must match. Volume shifts to the next contract, and the expiring one can become thin and erratic, as the oil market's negative price in 2020 showed (Book 70).

### Exchange for physical and other mechanisms

Large participants sometimes swap futures positions for physical holdings, or the reverse, through arrangements called **exchange for physical**. These rarely affect individual traders directly, but they're part of how futures and physical markets stay linked.

### Quarterly expiries

Many financial futures expire quarterly, in March, June, September and December. Index futures and options often expire together on the same day, sometimes causing unusual volume and volatility as positions are closed or rolled.

> **Practice:** Find the next expiry date for your chosen contract and whether it's cash or physically settled. Note when your broker would require you to close.

## Pricing: Basis, Carry and the Curve

### Futures and spot prices

A futures price is usually close to, but rarely exactly equal to, the current spot price of the underlying. The difference is the **basis**.

**Basis = futures price − spot price**

### Cost of carry

For many assets, the futures price reflects the cost of buying the asset today and holding it until expiry: interest on the money tied up, plus storage, minus any income the asset pays. This is the **cost of carry**.

> **Example:** BTC trades at $60,000 spot, and interest rates are 5% a year. A simple fair value for a futures contract expiring in 90 days is $60,000 × (1 + 0.05 × 90 ÷ 365), about $60,740. If the futures trade at $61,200, they're above fair value, reflecting strong demand to be long with leverage.

### Annualised basis

Traders often express the basis as an annual rate, to compare contracts with different expiries.

> **Example:** Futures at $61,200 and spot at $60,000, with 90 days to expiry, give a basis of 2%. Annualised, that's about 2% × 365 ÷ 90 = 8.1% a year. A high annualised basis signals heavy demand for leveraged long exposure; a negative one signals heavy demand to be short.

### Arbitrage keeps prices in line

If futures trade far above fair value, arbitrageurs can buy the underlying, sell futures and lock in the difference at expiry. If futures trade far below, they do the reverse where possible. This activity pulls futures back towards fair value, though in crypto, limits on capital and borrowing allow larger gaps to persist.

### Contango and backwardation

| Shape | Futures versus spot | Common causes |
|---|---|---|
| Contango | Futures above spot; later contracts higher | Carry costs; bullish leveraged demand |
| Backwardation | Futures below spot; later contracts lower | Tight current supply; bearish positioning |

Both were introduced for oil in Book 70; the same ideas apply to every futures market.

### The basis as a sentiment gauge

In crypto, the futures basis is a widely watched sentiment indicator. A very high basis has often appeared in overheated markets, and a negative basis in panics. Trading the basis itself is covered in Book 80.

> **Practice:** Find the spot price and the price of the nearest quarterly futures contract for BTC. Calculate the basis and its annualised rate.

## Rolling and Continuous Charts

### Rolling a position

Because every contract eventually expires, traders who want to keep their exposure must **roll**: close the expiring contract and open the next one. The difference between the two contracts' prices affects the cost of staying in the position.

### The roll period

Most volume moves from one contract to the next in the days before expiry. Many traders roll when the next contract's volume overtakes the current one's. Rolling too late can mean trading an increasingly illiquid contract.

### Roll costs and gains

| Curve | Rolling a long position |
|---|---|
| Contango | Sells cheaper, buys dearer: a cost over time |
| Backwardation | Sells dearer, buys cheaper: a gain over time |

This is why futures-based funds can perform differently from the spot price over long periods (Book 70).

### Continuous charts

Each contract has its own price history, so long-term charts join contracts together. **Continuous charts** can be unadjusted, which show jumps at each roll, or **back-adjusted**, which remove the jumps by shifting older prices. Back-adjusted charts are better for analysing trends and levels across rolls, but their older price levels don't match what actually traded.

### Calendar spreads

Some traders trade the difference between two contracts of the same market, such as buying one month and selling another. These **calendar spreads** profit from changes in the shape of the curve rather than the overall price direction, and often require lower margin. They're covered in Book 80.

### Which chart to use

Many traders analyse the spot or cash index chart, or a back-adjusted continuous chart, and execute in the active contract. Know which you're using, because key levels can differ between them.

> **Practice:** Compare an unadjusted and a back-adjusted continuous chart for one futures market over the past year. Note the size of the gaps at each roll.

## Who Uses Futures

### Hedgers

**Hedgers** use futures to reduce risk from price changes in their business or portfolio (Book 78).

> **Example:** A Bitcoin miner expects to produce 10 BTC over the next three months. To lock in a price, they sell two standard CME contracts (10 BTC) at $61,000. If BTC falls to $50,000 by expiry, their mined coins are worth $110,000 less, but the futures gain 10 × $11,000 = $110,000. If BTC rises, the futures lose, but the coins are worth more. Either way, the price is effectively fixed.

### Hedging isn't free

A hedge removes the downside but also the upside. In the example, if BTC had risen to $70,000, the miner's futures would have lost $90,000, offsetting the higher value of their coins. Hedgers accept this trade-off in exchange for certainty.

### Speculators

**Speculators** take positions purely to profit from price moves. They provide liquidity and take on the risk hedgers want to offload. Most individual futures traders are speculators.

### Arbitrageurs

**Arbitrageurs** profit from small price differences, such as buying spot and selling futures when the basis is high. Their activity keeps futures close to fair value.

### Open interest

**Open interest** is the total number of contracts currently held open. Rising open interest with rising prices suggests new money entering long positions; rising open interest with falling prices suggests new shorts. Falling open interest suggests positions closing.

| Price | Open interest | Common reading |
|---|---|---|
| Rising | Rising | New longs; trend supported |
| Rising | Falling | Short covering; may be weaker |
| Falling | Rising | New shorts; downtrend supported |
| Falling | Falling | Long liquidation; may be nearing exhaustion |

### Volume

**Volume** counts how many contracts traded in a period, while open interest counts how many remain open. High volume with little change in open interest suggests short-term trading back and forth; rising volume with rising open interest suggests new positions building.

### Positioning reports

US regulators publish weekly reports showing the positions of different groups, such as commercial hedgers, asset managers and leveraged funds. Extreme positioning by speculators has sometimes preceded reversals (Book 69).

> **Practice:** Find the open interest trend for one futures market over the past month alongside its price. Classify the pattern using the table.

## Crypto Futures

### Regulated and offshore markets

| Venue type | Characteristics |
|---|---|
| Regulated exchanges such as CME | Institutional participants, cash settlement, set trading hours, higher margins |
| Crypto-native exchanges | 24/7 trading, often higher leverage, wide range of coins, varying regulation |

### Dated futures and perpetuals

Crypto markets offer both **dated futures**, which expire like traditional contracts, and **perpetual swaps**, which never expire and use funding payments to stay close to spot. Perpetuals now dominate crypto trading volume and are covered in Book 74.

### CME gaps

CME Bitcoin futures trade nearly 24 hours on weekdays but close at weekends, while spot BTC keeps trading. When the weekend move is large, the CME chart shows a gap at the Sunday open. Many traders watch these gaps, and some believe they tend to fill, but this isn't reliable enough to trade on its own (Book 36).

### Trading hours differ

Regulated crypto futures follow exchange hours, with a daily break and weekend closure, while crypto-native venues trade around the clock. Prices on the two can differ slightly, especially around the weekend reopening.

### Institutional signals

Open interest and the basis on regulated exchanges are often watched as signs of institutional activity. Rising CME open interest during a rally can suggest institutional participation; a falling basis can suggest cooling demand.

### Options on futures

Regulated exchanges also offer options on Bitcoin and Ether futures, letting traders take positions on volatility and direction with defined risk for buyers. Options are introduced in Book 75.

### Liquidation risk

On crypto-native exchanges, positions are liquidated automatically when margin runs out, often without a margin call. In sharp moves, many liquidations together can drive prices further, the cascades discussed in Book 47. Margin and liquidation mechanics are covered fully in Book 79.

> **Practice:** Compare the price of the nearest CME Bitcoin futures contract with spot BTC and with a perpetual swap price on the same day. Note the differences.

## Trading Futures in Practice

### Sizing with contracts

Futures come only in whole contracts, which limits how precisely you can size positions.

> **Example:** A trader risks $200 on a BTC trade with a stop $1,500 away. They'd ideally hold 200 ÷ 1,500 = 0.133 BTC. One Micro contract is 0.1 BTC, risking $150; two would risk $300, over their limit. They trade one contract and accept slightly less risk, rather than rounding up (Book 64).

### Diversifying across contract sizes

When a micro contract is still too large, consider a wider timeframe with a different stop, a different market, or not trading that setup at all. Forcing a position because the contract size is inconvenient is a common way to break risk rules.

### Know your tick value

Before every trade, know how much one tick, one point and one typical daily move are worth for one contract. Calculate your stop in ticks and in money.

### Trading hours and sessions

Many futures trade nearly 24 hours on weekdays, but liquidity varies by session. Index futures are most active during their home market's cash hours; commodities around key data and reports. Weekend gaps affect all traditional futures (Book 36).

### Costs

| Cost | Description |
|---|---|
| Commissions | Per contract, per side |
| Exchange and regulatory fees | Small per-contract charges |
| Spread | Usually tight in liquid contracts |
| Data fees | Real-time data may require a subscription |
| Roll costs | When holding through expiries |

### Stops and order types

Futures platforms support the usual order types: market, limit and stop orders (Book 2). In fast markets, stop orders become market orders when triggered and can fill well beyond the stop level. Some traders use stop-limit orders to cap slippage, accepting the risk that the order may not fill at all (Book 42).

### Limit moves and halts

Some futures have **price limits**, maximum daily moves after which trading pauses or stops. These protect against panic but can trap traders in positions during extreme moves.

### Keep records per contract

Record each futures trade with the contract code, number of contracts, tick value, fees and any roll, so your journal statistics reflect true costs (Book 54).

### Start small

Micro contracts let traders learn futures mechanics, margin and daily settlement with much smaller amounts at risk. Practise with them, or on the Futures side of practice trading, before considering larger contracts.

> **Practice:** For your chosen contract, write a trading sheet: contract size, tick value, margin, trading hours, expiry, roll date and the position size your risk rules allow.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Not knowing the contract size | Check specifications before trading |
| Using margin to decide position size | Size from stop distance and risk |
| Holding into expiry by accident | Mark expiry and roll dates |
| Ignoring daily settlement | Keep spare funds for variation margin |
| Using unadjusted charts for long-term levels | Use back-adjusted or spot charts |
| Assuming CME gaps always fill | Treat them as context only |
| Ignoring roll costs | Check the curve before holding long term |
| Starting with standard contracts | Learn with micro contracts |

### What to remember

1. Futures are standardised agreements to trade an asset at a set price on a future date.
2. Every contract has a size, tick value, expiry and settlement method.
3. Margin is collateral; positions are marked to market daily.
4. Futures prices differ from spot by the basis, reflecting carry and sentiment.
5. Positions must be rolled to stay open beyond expiry.
6. Hedgers, speculators and arbitrageurs all use futures for different reasons.

### A four-week practice plan

1. **Week 1:** learn the specifications of two futures contracts.
2. **Week 2:** practise margin, mark-to-market and sizing calculations.
3. **Week 3:** track the basis and open interest for BTC futures.
4. **Week 4:** build a futures trading sheet and add expiry and roll dates to your calendar.

> **Key idea:** Futures are powerful, standardised and leveraged. Know every contract's specifications, size positions from risk rather than margin, respect daily settlement and expiry, and use the basis and open interest as context.

> **Practice:** Add a futures section to your trading plan, with your contract trading sheet and roll rules.
