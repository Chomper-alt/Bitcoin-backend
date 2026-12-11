# Margin and Liquidation

Leverage lets traders control positions larger than their account, using **margin** as collateral (Book 47). When losses eat through that margin, the position is closed by force: a **liquidation** in crypto, a **stop-out** with forex and CFD brokers, or the outcome of an unmet **margin call** with stock and futures brokers. Liquidations are among the most expensive and avoidable losses in trading. They happen at the worst moments, often carry extra fees and, in fast markets, can wipe out an account in minutes. Many traders who blow up their accounts do so not through one bad idea but through margin they didn't understand. This book explains how margin works across markets, how to calculate liquidation prices, the difference between isolated and cross margin, what happens during a liquidation, insurance funds and auto-deleveraging, how liquidations cascade through markets, negative balances, and, most importantly, how to make sure you're never liquidated.

## What Margin Is

### Collateral, not a cost

**Margin** is money set aside as collateral to cover potential losses on a leveraged position. It isn't spent; it's held while the position is open and released, adjusted for profit or loss, when the position closes (Book 73).

### Why margin exists

Margin protects the other side of every trade. When you trade with leverage, a broker, exchange or clearing house is effectively guaranteeing your obligations. Margin ensures that if your position loses, there's collateral to cover it before the loss spills over to anyone else.

### Key terms

| Term | Meaning |
|---|---|
| Initial margin | The amount needed to open a position |
| Maintenance margin | The minimum that must remain to keep it open |
| Equity | Account balance plus or minus unrealised profit and loss |
| Free (available) margin | Equity not currently used as margin |
| Margin level or ratio | A measure comparing equity with margin used |
| Leverage | Position value divided by margin |

### Margin in your own words

Think of margin as a security deposit. When you rent equipment, the deposit covers any damage. If damage exceeds the deposit, the owner takes it all and may ask for more. With trading, the "damage" is losses, and the owner is the broker or exchange.

### Leverage and margin

| Leverage | Margin as % of position |
|---|---|
| 2× | 50% |
| 5× | 20% |
| 10× | 10% |
| 20× | 5% |
| 50× | 2% |
| 100× | 1% |

### Unrealised profit and margin

On many platforms, unrealised profits on open positions count towards equity and can support further positions. This is convenient, but it means a sudden reversal can remove both the profit and the margin it was supporting at the same time.

### Margin doesn't decide risk

A position's risk is set by its size and the distance to its stop, not by its margin (Book 41). Leverage only decides how much collateral the position ties up. Two traders with identical positions and stops have identical risk, whatever leverage each chooses. What leverage changes is how close the liquidation price is, and how much of the account is exposed if the stop fails.

> **Example:** Two traders each buy 0.5 BTC at $60,000 with a stop at $58,800, risking $600. One posts $15,000 as margin (2×), the other $3,000 (10×). If the stop works, both lose $600. If the market gaps through the stop, the first trader has far more room before liquidation; the second may be liquidated, losing up to $3,000 plus fees.

> **Key idea:** Margin is collateral that keeps leveraged positions open. It doesn't set your risk, but it does decide how close you are to forced liquidation.

> **Practice:** For your account and a typical trade, calculate the margin required at 2×, 5× and 10× leverage, and what percentage of your account each would tie up.

## Margin Across Markets

### Different markets, different rules

| Market | How margin works | What happens when it runs out |
|---|---|---|
| Crypto perpetuals and futures | Initial and maintenance margin per position | Automatic liquidation, usually without warning |
| Forex and CFDs | Margin level as a percentage | Margin call warning, then stop-out at a set level |
| Futures on regulated exchanges | Initial and maintenance margin, marked to market daily | Margin call; broker closes if unpaid |
| Stocks on margin | Loan against shares, with maintenance requirements | Margin call; broker sells shares if unpaid |

### Forex and CFD margin levels

Forex and CFD brokers usually express the state of an account as a **margin level**, calculated like this:

**Margin level = equity ÷ used margin × 100%**

> **Example:** A trader has $5,000 of equity and uses $2,000 of margin. Their margin level is 250%. Their broker issues a margin call at 100% and closes positions at a stop-out level of 50%. If losses reduce equity to $1,000, the margin level falls to 50%, and the broker starts closing positions, often beginning with the largest loser.

Margin call and stop-out levels vary by broker and region.

### Margin calls are warnings, not instructions

A margin call tells you that your account is close to forced closure. Meeting it by depositing more money keeps positions open, but it also commits more capital to trades that are already losing. Often the better response is to reduce positions until the margin level is comfortable, in line with your plan (Book 44).

### Stock margin

> **Example:** An investor buys $20,000 of shares with $10,000 of their own money and $10,000 borrowed. The maintenance requirement is 25% of the shares' value. If the shares fall to about $13,333, the investor's equity, $3,333, is exactly 25% of the value. Any further fall triggers a margin call. A fall of one-third has reduced their own money by two-thirds.

### Leverage limits by market

Regulators in many regions cap retail leverage: for example, around 30:1 on major currency pairs and lower on stocks and crypto, in parts of Europe and elsewhere (Book 72). Offshore platforms offering far higher leverage do so without those protections.

### Regulated futures

Futures positions are marked to market at the end of every trading day (Book 73). If equity falls below maintenance margin, the broker issues a margin call to restore initial margin, typically by the next session. If it isn't met, positions are closed.

> **Practice:** For one market you trade, find your broker's or exchange's margin call and stop-out or liquidation rules, and write them down.

## Calculating Liquidation Prices

### The basic idea

A position is liquidated when its losses reduce the margin to the maintenance level or below. For an isolated position, an approximate formula is:

**Long liquidation price ≈ entry × (1 − initial margin % + maintenance margin %)**

**Short liquidation price ≈ entry × (1 + initial margin % − maintenance margin %)**

Exchanges use more precise formulas that also include fees and tiered maintenance margins, and they show the liquidation price when you open a position.

### A long example

> **Example:** A trader buys 1 BTC at $60,000 with 10× leverage and isolated margin, posting $6,000. The maintenance margin is 0.5%. The approximate liquidation price is about $54,270, a fall of about 9.5%. Including fees, it would be slightly higher.

### A short example

> **Example:** The same trader instead shorts 1 BTC at $60,000 with 10× leverage. The approximate liquidation price is about $65,670, a rise of about 9.5%.

### Distance in volatility terms

Express liquidation distance in terms of normal volatility. A liquidation 9.5% away sounds comfortable, but BTC can move that far in a day several times a year. A useful check is how many typical daily moves away the liquidation price sits: fewer than three is dangerously close for anything but very short trades (Book 42).

### Why maintenance margin rises with size

Exchanges use **tiered** maintenance margins: larger positions require higher maintenance percentages, because they're harder to close without moving the market. A large position at the same leverage can therefore have a liquidation price closer to entry than a small one.

### Check the platform's figure

Always use the liquidation price your platform shows, rather than relying on your own estimate. Formulas differ between exchanges, and fees, funding and tiers all shift it. Your own calculation is useful for planning before you open the trade; the platform's figure is what counts once it's open.

### Things that move your liquidation price

| Factor | Effect |
|---|---|
| Adding margin | Moves it further away |
| Higher leverage | Moves it closer |
| Funding payments | Paying funding moves it closer over time (Book 74) |
| Fees | Move it slightly closer |
| Adding to the position | Usually moves it closer |

> **Practice:** Calculate approximate liquidation prices for a long and a short BTC position at 3×, 5× and 20× leverage with a 0.5% maintenance margin. Check your answers against an exchange's calculator.

## Isolated and Cross Margin

### Two modes

| Mode | How it works | Risk |
|---|---|---|
| Isolated | Each position has its own margin | Only that margin is lost if liquidated |
| Cross | All positions share the account's equity | The whole account can be lost |

### How cross margin changes liquidation

With cross margin, a losing position can draw on all of the free equity in the whole account, which moves its liquidation price much further away, but puts the whole balance at risk.

> **Example:** A trader with $20,000 in a cross-margin account buys 1 BTC at $60,000. Their liquidation price is roughly $40,200, a fall of about 33%, much further than with isolated 10× margin. But if it's reached, they lose almost the entire $20,000, not just $6,000.

### Collateral in different assets

Some exchanges accept several assets as margin, such as BTC, ETH and stablecoins, often counting volatile assets at a discount. If the collateral itself falls in value, the margin shrinks at the same time as positions may be losing, which can bring liquidation much closer than expected (Book 74).

### Cross margin and multiple positions

With several positions in cross margin, a loss on one reduces the margin available to all. Profits on one can support another, but a large loss on one position can liquidate everything.

### Sub-accounts

Some platforms offer sub-accounts, letting traders separate strategies or long-term holdings from active trading. This works like a firewall: a liquidation in one sub-account can't draw on funds in another. It's a simple way to contain risk.

### Which to use

| Situation | Often better |
|---|---|
| Individual trades with stops | Isolated |
| Hedged positions in the same account | Cross, so gains on one side support the other |
| Beginners | Isolated, to contain mistakes |

Whatever the mode, the stop should be reached long before liquidation.

> **Practice:** Check which margin mode your platform uses by default. Calculate how much of your account would be at risk from one position in each mode.

## What Happens During a Liquidation

### The process

1. The mark price reaches the liquidation price (Book 74).
2. The exchange's liquidation engine takes over the position.
3. It closes the position, often with market orders, sometimes in stages.
4. A **liquidation fee** may be charged, often taken from remaining margin.
5. Any margin left after closing may go to the trader or to the exchange's insurance fund, depending on the platform's rules.

### Liquidation and the mark price

Liquidations are triggered by the mark price, not the last traded price, which protects traders from brief spikes on a single exchange (Book 74). A chart showing a wick through your liquidation price doesn't necessarily mean you were liquidated.

### Liquidation is not a strategy

Some traders treat the liquidation price as their stop, reasoning that the most they can lose is their margin. This turns every losing trade into a total loss of that margin, plus fees, and leaves no room for the strategy to work. A real stop, much closer, keeps losses small and planned.

### Partial liquidation

Some exchanges liquidate large positions in several steps, closing part to bring the margin back above maintenance. This can leave a smaller position open, but still near its liquidation price.

### After a liquidation

Liquidations often provoke the urge to win the money back immediately with another leveraged trade. This is one of the fastest routes from a bad loss to a ruined account (Book 48). After a liquidation, stop trading for the day, review what happened and reduce leverage before returning.

### Why liquidation is the worst exit

| Planned stop | Liquidation |
|---|---|
| Set by your strategy | Set by your margin |
| Small, planned loss | Loses most or all of the margin |
| Normal trading fees | Extra liquidation fees |
| Chosen by you | Forced, often at the worst prices |

### Liquidation in fast markets

During sharp moves, many liquidations happen at once, liquidity thins and prices can jump past liquidation levels. The exchange may close positions at prices well beyond their liquidation price, using the insurance fund to absorb the shortfall.

> **Practice:** Read your exchange's liquidation rules and fees. Write down what happens to remaining margin after a liquidation.

## Insurance Funds and Auto-Deleveraging

### The insurance fund

When a liquidated position is closed at a price worse than its bankruptcy price, the point where its margin is exhausted, the shortfall is covered by the exchange's **insurance fund**. The fund grows from the leftover margin of positions liquidated at better prices.

### Auto-deleveraging

If the insurance fund can't cover losses, some exchanges use **auto-deleveraging (ADL)**: they close profitable positions on the opposite side, usually starting with the most profitable and highly leveraged traders, at the bankruptcy price of the liquidated positions.

> **Example:** During a sudden crash, many long positions are liquidated at prices far below their bankruptcy prices, draining the insurance fund. The exchange auto-deleverages some of the most profitable short positions. A trader holding a winning short finds part of it closed automatically, locking in their profit but ending their trade earlier than planned.

### Why it matters to winners

Auto-deleveraging is one of the few situations where a winning trade can be closed without the trader's choice. It doesn't cause a loss, but it can remove a hedge or a carefully planned position at an inconvenient moment, leaving the rest of a portfolio unbalanced.

### ADL indicators

Many exchanges show an indicator of roughly where each trader sits in the ADL queue. Highly leveraged, highly profitable positions are first in line.

### Decentralised platforms

On-chain lending and perpetual platforms liquidate positions automatically through smart contracts, often with liquidators who earn a bonus for closing undercollateralised positions. Oracle errors, network congestion and thin liquidity can make these liquidations harsher than on major centralised exchanges (Book 62).

### Socialised losses

Some platforms have historically shared losses across all profitable traders when insurance funds ran short. This is rare on major exchanges today, but it's part of the counterparty risk of trading with any exchange (Book 74).

> **Practice:** Find the current insurance fund balance and ADL policy for one exchange you use or are considering.

## Liquidation Cascades

### How cascades happen

1. Price falls, reaching a cluster of long liquidation prices.
2. Liquidation engines sell, pushing price lower.
3. Lower prices reach more liquidation levels.
4. More forced selling follows, until leverage is flushed out.

The same happens in reverse with short squeezes (Books 47 and 74).

### Why cascades go further than expected

Liquidation engines sell regardless of price, and market makers often widen spreads or step back during the fastest moves. With fewer buyers and many forced sellers, prices can fall far beyond what news or fundamentals would justify, before recovering when the forced selling ends.

### Signs of cascade risk

| Signal | Why it matters |
|---|---|
| Record or rapidly rising open interest | Lots of leverage in the market |
| Very high or very negative funding | Crowded positioning |
| Thin weekend or holiday liquidity | Smaller orders move prices more |
| Price near large liquidation clusters | Fuel for forced orders |

### What cascades look like

> **Example:** BTC drifts down 3% over a day while open interest is near a record and funding is high. Then, within 20 minutes, it falls a further 9%, as hundreds of millions of dollars of longs are liquidated. Within hours, it recovers half of the drop once forced selling stops. Traders with stops lost their planned amounts; highly leveraged traders without them lost their margin.

### Cascades in other markets

Forced selling isn't unique to crypto. Margin calls on stocks, futures and leveraged funds have amplified many historic crashes, as investors were forced to sell whatever they could to meet calls. Leverage everywhere turns falling prices into forced selling.

### Trading around cascades

Some traders deliberately wait for cascades to finish before buying, using liquidation data to judge when forced selling is exhausted (Book 74). Others reduce leverage when cascade risk is high. Trying to catch the exact bottom of a cascade is risky; waiting for stabilisation is usually safer.

> **Practice:** Find the largest single-day liquidation event in crypto over the past year. Note what happened to price, open interest and funding before and after.

## Negative Balances and Gaps

### Losing more than your margin

In some markets, losses can exceed the money in your account, leaving a **negative balance** that you owe. This can happen when prices gap past stops and liquidation levels, for example over a weekend in forex or stocks, or during an extreme crash (Book 36).

### Negative balance protection

In some regions, regulators require retail forex and CFD brokers to provide **negative balance protection**, so traders can't lose more than their deposit. Crypto exchanges generally limit losses to margin through liquidation and insurance funds. Futures and stock margin accounts may not offer such protection, and traders can owe money after extreme moves. Check the rules that apply to your account (Book 72).

### Gaps and stop orders

A stop order becomes a market order when triggered and fills at the next available price. In a gap, that can be far beyond the stop. Guaranteed stops, offered by some brokers for a fee, fill exactly at the stop level and are worth considering for positions held through known gap risks.

### Famous examples

Extreme moves have left traders with negative balances in the past: the sudden jump in the Swiss franc in 2015, when the central bank removed its currency cap, and the negative oil price in 2020 (Books 65 and 70). Many traders and some brokers were badly hurt.

### Know what you could owe

Before trading any leveraged product, know whether your maximum loss is your margin, your account balance or potentially more. If it could be more, size positions so that even an extreme gap would leave you able to pay.

### Weekend and event risk

Leveraged positions held over weekends or through major events carry the risk of gaps through both stops and liquidation levels. Reducing leverage before such periods limits the damage (Book 35).

> **Practice:** Check whether your account has negative balance protection, and write down what would happen if a gap took your position past its liquidation price.

## Never Being Liquidated

### The rule

**Your stop should always be hit long before your liquidation price is ever reached.** If a normal stop would sit beyond liquidation, your leverage is too high.

### A practical method

1. Decide your stop from your strategy (Book 42).
2. Calculate position size from your risk per trade (Book 41).
3. Choose leverage so the liquidation price is at least two to three times as far from entry as the stop.
4. Use isolated margin for individual trades.
5. Place the stop on the exchange, not just in your plan.
6. Keep spare funds in the account or ready to add, without using them to avoid taking a planned loss.

> **Example:** A trader plans a long BTC position at $60,000 with a stop at $57,600, 4% away. To keep liquidation at least 12% away, three times the stop distance, they choose no more than about 7× leverage, leaving room for fees and funding. At 20×, liquidation would be under 5% away, barely beyond the stop and well within a single day's normal range.

### Lower leverage, same risk

Reducing leverage doesn't reduce the risk you take per trade, if your stop and position size are unchanged. It simply moves liquidation further away and leaves more of your account free. There's rarely a good reason to use more leverage than you need to hold the position.

### Margin warning signs

| Sign | Action |
|---|---|
| Liquidation price closer than twice your stop distance | Reduce leverage or size |
| Margin level falling towards the call level | Reduce positions, don't add funds to losers |
| Several correlated positions using most of your margin | Cut overall exposure (Book 45) |
| Tempted to add margin to avoid a stop | Take the planned loss |

### Review your margin use

Include margin and leverage in your journal: for every trade, record the leverage used, the liquidation distance and the ratio to the stop. Over time, this shows whether you're drifting towards higher leverage, a common sign of overconfidence or chasing losses (Book 55).

### Adding margin to save a trade

Adding margin to a losing position moves the liquidation price further away, but it also increases the amount you can lose. It turns a planned loss into an unplanned one. If the stop has been hit, close the trade (Book 44).

> **Practice:** For your next three planned trades, write down the stop distance, the liquidation distance at your chosen leverage and the ratio between them. Adjust leverage until the ratio is at least 2.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Choosing leverage before the stop | Stop first, then size, then leverage |
| Using cross margin carelessly | Use isolated margin for individual trades |
| Treating liquidation as a stop | Always use a real stop, far inside liquidation |
| Adding margin to losing positions | Take the planned loss |
| Ignoring funding and fees | Remember they move liquidation closer |
| Holding high leverage through weekends and events | Reduce leverage before known risks |
| Ignoring tiered maintenance margin | Check how size affects liquidation |
| Not knowing the broker's margin rules | Read them before trading |

### Your margin checklist

1. Stop level and position size set from risk.
2. Margin mode: isolated or cross?
3. Liquidation price at least two to three times the stop distance.
4. Funding and fees included.
5. Stop placed on the platform.
6. Upcoming weekends and events considered.
7. Total margin used across positions checked.

### A four-week practice plan

1. **Week 1:** learn the margin rules for your market and broker.
2. **Week 2:** calculate liquidation prices for sample trades in both margin modes.
3. **Week 3:** track open interest, funding and liquidations for signs of cascade risk.
4. **Week 4:** add the margin checklist to your pre-trade routine and use it on every leveraged trade.

> **Key idea:** Margin keeps leveraged positions alive; liquidation ends them by force. Decide risk with stops and sizing, keep liquidation far beyond your stop and never let the exchange choose your exit.

> **Practice:** Add your margin checklist to your written trading plan.
