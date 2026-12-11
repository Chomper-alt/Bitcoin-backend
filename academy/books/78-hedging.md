# Hedging

**Hedging** means taking a position that offsets some of the risk of another. Farmers hedge crop prices, airlines hedge fuel, exporters hedge currencies and investors hedge portfolios. In trading, a hedge can protect long-term holdings during a risky period, reduce exposure without selling, or isolate the part of a trade you actually want. Hedging is not free and doesn't create profit on its own: every hedge gives up something, whether a premium, upside or simplicity. Used well, it turns uncontrolled risks into chosen ones. Used badly, it adds costs and complexity while giving a false sense of safety. This book explains why and when to hedge, the main tools (selling, futures and perpetuals, options and correlated assets), how to size a hedge, the costs and imperfections of hedging, hedging crypto, stock and currency exposure, and how to decide whether a hedge is worth it.

## What Hedging Is and Isn't

### Offsetting risk

A hedge is a second position designed to gain when the first one loses, offsetting part or all of the damage. If you hold BTC and fear a fall, a position that rises when BTC falls offsets some of the loss.

> **Example:** A trader holds 2 BTC at $60,000, worth $120,000. They short 1 BTC of perpetual swaps as a hedge. If BTC falls to $48,000, their holding loses $24,000, but the short gains $12,000, halving the loss. If BTC rises to $72,000, their holding gains $24,000 and the short loses $12,000, halving the gain.

### What a hedge does

| Hedging does | Hedging doesn't |
|---|---|
| Reduce the size of potential losses | Create profit by itself |
| Make outcomes more predictable | Come without costs |
| Buy time to make decisions | Remove all risk |
| Separate risks you want from those you don't | Fix a bad position |

### Who hedges

| Hedger | Risk hedged |
|---|---|
| Producers and miners | Falling prices of what they produce |
| Airlines and manufacturers | Rising costs of fuel and materials |
| Exporters and importers | Currency moves |
| Fund managers | Market falls, currency moves |
| Long-term holders | Temporary crashes |

### Hedging versus speculating

A speculator takes risk to seek profit. A hedger gives up some potential profit to reduce risk. The same instrument, such as a short futures contract, can be a speculation or a hedge depending on what else you hold.

### A hedge is a position too

A hedge has its own risks, costs and rules. It needs margin, monitoring and a plan for removal, just like any other trade. Many traders add a hedge and then forget about it until it causes a problem.

### Hedging versus simply selling

The simplest hedge of all is simply to sell. If you no longer want the risk, reducing the position removes it completely, with no ongoing cost or complexity. Hedging makes sense when selling isn't possible or desirable: for tax reasons, long-term conviction, lock-ups, or because the risk is temporary.

> **Key idea:** A hedge offsets risk on a position you already hold. It reduces losses and gains alike, always has a cost and is only worth it when simply reducing the position isn't better.

> **Practice:** List your current or typical positions and, for each, write the main risk you'd want to reduce if you hedged.

## Why and When to Hedge

### Reasons to hedge

| Reason | Example |
|---|---|
| Protecting long-term holdings | A long-term BTC holder protects against a crash during a risky period |
| Event risk | Reducing exposure through a major announcement or vote |
| Locking in gains | Protecting a large unrealised profit without selling |
| Business exposure | A miner hedging future production (Book 73) |
| Currency exposure | An investor hedging foreign assets back to their home currency |
| Isolating a view | Holding a token expected to beat BTC, while hedging BTC's general moves |

### When not to hedge

- When selling or reducing the position is simpler and cheaper.
- When the cost of hedging is greater than the risk it removes.
- When you don't understand the hedge as well as the position.
- When the hedge creates new risks, such as liquidation or exchange risk, that are worse than the original.

### Event hedges

Some risks are tied to specific, known dates: a court ruling, a vote, a major network upgrade or a central bank decision. Event hedges are put on shortly before and removed shortly after. Their cost is easy to compare with the risk, because the period is short and clearly defined.

### Hedging and conviction

Hedging is often attractive to long-term holders who believe in an asset but fear a short-term fall. It lets them keep their holding through a risky period. But if the fear is strong and lasting, it may be a sign that the position is simply too large for their comfort, and reducing it is the better answer (Book 52).

### Hedging and your trading plan

Short-term trades should be managed with stops and sensible position sizes (Books 41 and 42), not hedges. Hedging is mostly a tool for longer-term holdings, business exposures and portfolios. A trader who hedges every losing trade instead of closing it is usually avoiding a loss, not managing risk.

> **Example:** A day trader is long BTC, and it falls towards their stop. Instead of exiting, they open an equal short "to hedge". Now they have zero exposure, two sets of costs and no plan for when to remove either side. This is a disguised refusal to take a loss, not a hedge.

> **Practice:** For one long-term holding, write down the specific risk, the period you'd hedge it for and why reducing the position isn't better.

## Hedging with Futures and Perpetuals

### Short futures against a holding

The most direct hedge for a holding is a short futures or perpetual position in the same asset (Books 73 and 74). Price moves in the holding and the hedge cancel out.

### A full hedge

> **Example:** A holder of 2 BTC shorts 2 BTC of perpetuals. Whatever BTC does, the holding and the short move in opposite directions by the same amount. Their dollar value is effectively locked, apart from funding and fees. If funding is positive at 0.01% every eight hours, the short receives about $36 a day on a $120,000 position; if funding turns negative, it pays.

### Hedging without leverage

A short hedge doesn't need high leverage. Posting generous margin, well above the minimum, keeps the hedge safe from liquidation during sharp rallies. The aim is to offset risk, not to free up as much capital as possible.

### Partial hedges

Hedging only part of a position, such as 30–50%, reduces risk while keeping some of the upside. Many long-term holders prefer partial hedges during uncertain periods.

| Hedge ratio | Effect of a 20% fall | Effect of a 20% rise |
|---|---|---|
| 0% | −20% | +20% |
| 50% | −10% | +10% |
| 100% | About 0% | About 0% |

### Choosing the instrument

| Instrument | Strengths | Weaknesses |
|---|---|---|
| Perpetuals | No expiry, liquid, easy to adjust | Funding can turn against you |
| Dated futures | Known cost via the basis | Must be rolled at expiry |
| Regulated futures | Lower counterparty risk | Larger contracts, set hours |

### Dated futures and the basis

With dated futures, the hedger locks in the futures price, not the spot price. If futures trade at a premium, shorting them locks in a slightly higher price than spot; if at a discount, slightly lower. The basis converges at expiry (Book 73).

### Funding as a hedging cost or income

When funding is positive, a short perpetual hedge earns funding, which can partly offset fees. When funding turns negative, often during sell-offs, the hedge starts paying, just when it's working hardest. Check funding regularly and include it in the hedge's cost (Book 74).

### Margin and liquidation risk on the hedge

A short hedge on an exchange needs margin. If the price rises sharply, the short loses and may be liquidated, even though the holding has gained just as much, often in a separate wallet or account. Keep enough margin to survive large rises without liquidation (Book 79).

### Exchange risk

Holding a hedge on an exchange adds counterparty risk (Book 74). A hedge on an exchange that fails can leave the holding exposed exactly when protection was needed.

> **Practice:** For a holding of your choice, calculate the size of a 50% hedge in perpetuals, the daily funding at the current rate and the margin needed to survive a 30% rise without liquidation.

## Hedging with Options

### Protective puts

A **protective put** sets a floor under a holding while keeping the upside (Book 77).

> **Example:** With BTC at $60,000, a holder of 1 BTC buys a 30-day $55,000 put for $1,860. Below $55,000, the put gains dollar for dollar with the fall. Their worst-case value at expiry is $53,140, while their upside is unlimited, less the premium.

### Collars

A **collar** sells a call to pay for the put, limiting both downside and upside (Book 77). Collars suit holders willing to give up gains above a level in return for cheap protection.

### Put spreads as cheaper protection

Buying a put and selling a lower-strike put, a **put spread**, reduces the cost of protection but limits it to a range. For example, protection between $55,000 and $45,000 costs less than protection all the way down. This suits holders who fear a moderate fall more than a total collapse (Book 77).

### Options versus futures hedges

| | Futures or perpetual hedge | Protective put |
|---|---|---|
| Upfront cost | None, but margin needed | Premium paid |
| Upside kept | No (for the hedged amount) | Yes |
| Ongoing cost | Funding or basis | Time decay |
| Liquidation risk | Yes, on the short | None for the buyer |
| Best when | Risk is clear and the view is neutral | Protection is needed but upside matters |

### Timing and cost

Puts are cheapest when implied volatility is low, often after calm periods, and most expensive after crashes, when everyone wants protection. Hedging before you need it is cheaper than hedging in a panic.

### Choosing the expiry

Short-dated puts are cheaper in money terms but decay fastest; longer-dated ones cost more upfront but less per month. For protection over a specific event, match the expiry to just after the event. For protection over a longer uncertain period, longer expiries are usually more efficient (Book 76).

### Rolling protection

Protection that expires must be renewed if it is to continue. Rolling puts every month in crypto can cost several percent a month (Book 77). Most holders protect only during specific periods of risk rather than continuously.

> **Practice:** Price a protective put 10% below the current BTC price for 30 days and 90 days. Calculate the cost of each as a percentage of the holding and per month.

## Sizing a Hedge

### Notional and beta

The simplest hedge matches the dollar value of the position. But if the hedge instrument moves differently from the position, the size must be adjusted for **beta**: how much the position tends to move for each 1% move in the hedge instrument.

> **Example:** A trader holds $50,000 of altcoins that have tended to move about 1.5% for every 1% move in BTC. To hedge their general market exposure with BTC perpetuals, they'd short about $50,000 × 1.5 = $75,000 of BTC, not $50,000.

### Hedging a stock portfolio

> **Example:** An investor holds a $100,000 stock portfolio with a beta of 1.2 to the S&P 500. The Micro E-mini S&P 500 future covers $5 × the index; at 5,000, one contract is worth $25,000. The hedge needs $100,000 × 1.2 = $120,000 of exposure: 4.8 contracts, rounded to 5 (Book 73).

### Beta isn't stable

Betas and correlations change, especially in crises, when assets often move together more than usual (Book 45). A hedge sized on calm-period beta may be too small in a crash, or too large in a recovery. Review hedge sizes regularly.

### Rebalancing the hedge

As prices move, the hedge ratio drifts. A 50% hedge on a holding that has risen sharply may now cover only 40% of its value; one on a holding that has fallen may cover 60%. Decide in advance whether and how often you'll rebalance, for example weekly or when the ratio drifts by more than ten percentage points.

### Delta for options hedges

For options hedges, delta shows how much protection a position gives for small moves (Book 76). A put with a delta of −0.27 offsets only about 27% of a small fall initially, increasing as the price drops towards the strike.

> **Practice:** Calculate the beta of one altcoin to BTC over the past 90 days using daily returns in a spreadsheet, and use it to size a hedge for a $10,000 position.

## Basis Risk and Imperfect Hedges

### What basis risk is

**Basis risk** is the risk that the hedge doesn't move exactly as expected against the position. Every hedge that uses a different instrument, venue or expiry carries some basis risk.

| Source | Example |
|---|---|
| Different asset | Hedging altcoins with BTC |
| Different venue | Spot on one exchange, hedge on another |
| Futures basis | Futures premium changing before expiry |
| Timing | The hedge expires before the risk passes |

### Cross-hedging

Hedging one asset with a closely related one, called **cross-hedging**, is very common when the exact hedge isn't available or is too expensive.

> **Example:** A trader holds a small token and hedges with BTC perpetuals. The market falls 15%, and BTC falls 15%, but the token falls 35% after a large token unlock (Book 59). The BTC hedge offsets only part of the loss, because the token's specific risk wasn't hedged.

### Correlation in a crisis

Correlations between crypto assets usually rise in sharp sell-offs, which can make BTC hedges work better than expected for altcoins in a crash. But in token-specific crises, such as a hack or collapse, the asset can fall alone while BTC barely moves (Book 62).

### Specific and market risk

A cross-hedge removes **market risk**, the part of a move shared with the wider market, but not **specific risk**, the part unique to the asset. Hedging with BTC protects against a general crypto sell-off, not against problems with a particular project.

### Venue mismatch

A holding in a cold wallet and a hedge on an exchange are linked only in your accounts. If the exchange has an outage during a crash, the hedge may be unavailable to adjust or close. Spreading hedges across reliable venues or using regulated markets can reduce this risk.

### Over-hedging and under-hedging

| Problem | Result |
|---|---|
| Over-hedged | A net short position: losing if the market rises |
| Under-hedged | Larger losses than expected in a fall |

Track the net exposure of the combined position, not just the size of each part.

> **Practice:** Compare the daily returns of ETH and BTC over the past 30 days. Find the largest difference on a single day, and consider what it would mean for a BTC hedge of an ETH holding.

## Hedging Across Markets

### Currency hedging

Investors holding foreign assets face currency risk: the asset can rise while its value in their home currency falls (Book 63).

> **Example:** A UK investor holds $50,000 of US stocks. If the stocks rise 5% but the dollar falls 8% against the pound, their value in pounds falls. Hedging the dollar with currency futures or forwards removes most of this risk, at a cost linked to the interest-rate difference between the two currencies (Book 65).

### Stablecoins and dollar exposure

Traders outside the US who hold stablecoins have dollar exposure. A fall in the dollar against their home currency reduces the value of their stablecoin balances, even if nothing happens in crypto (Book 60).

### Hedging stock exposure

Investors with stock portfolios usually hedge with index futures or index options, which are liquid and cheap to trade (Book 68). Single-stock hedges are more precise but more expensive, and are mostly used for large concentrated holdings.

### Hedging with gold, bonds and the dollar

Some investors use assets that have tended to rise in crises, such as gold, government bonds or the dollar, as partial portfolio hedges (Books 69 and 71). These relationships are unreliable: in some crises, such as the 2022 rate shock, stocks and bonds fell together.

### Hedging business and income

Some traders and businesses earn income in one currency and spend in another, or receive payments in crypto. Converting part of that income promptly, or hedging it, reduces the risk that a currency or crypto move erodes its value before it's used.

### Tail hedges

**Tail hedges** are cheap, far out-of-the-money puts that pay off only in severe crashes. They lose money most of the time, like an insurance premium, but can protect portfolios in rare disasters. Most individual traders find the steady cost hard to sustain.

> **Practice:** If you hold any assets denominated in a currency other than your own, calculate how a 10% move in that currency would affect their value to you.

## The Costs of Hedging

### Every hedge costs something

| Hedge | Main costs |
|---|---|
| Selling | Taxes, giving up future gains |
| Futures | Fees, basis, roll costs, margin tied up |
| Perpetuals | Fees, funding (paid or received), liquidation risk |
| Protective puts | Premium, time decay |
| Collars | Capped upside |
| Cross-hedges | Basis risk |

### Fees add up

Opening, adjusting and closing hedges all incur trading fees and spreads. A hedge that's adjusted frequently can cost more in fees than it saves in protection. Keep adjustments to those your plan requires.

### The opportunity cost

A fully hedged position can't gain, whatever the market does. If the feared fall doesn't happen, the hedger has paid costs and missed gains. This is the price of insurance, not a mistake, but it should be weighed in advance.

### Comparing costs

> **Example:** A holder of 1 BTC wants protection for a month. Option A: buy a $55,000 put for $1,860, about 3.1% of the holding. Option B: short 0.5 BTC of perpetuals, costing nothing upfront, with funding that might be roughly neutral, but giving up half the upside. Option C: sell 0.3 BTC, with taxes and fees but no ongoing costs. Which is cheapest depends on what the holder expects and values.

### Hedging can be a habit

Some traders hedge so often that their positions never really carry risk, and never really earn returns. If you find yourself hedging most of the time, reconsider whether your position sizes match your risk tolerance (Book 41).

### Hedges and taxes

In some countries, certain hedges can have tax consequences, such as affecting holding periods or creating taxable gains on the hedge itself. Check local rules or seek professional advice before hedging large holdings (Book 56).

> **Practice:** For a holding of your choice, compare the cost of a one-month protective put, a 50% perpetual hedge and selling 30% of the position.

## Managing and Removing a Hedge

### Plan the end before the start

A hedge without an exit plan tends to stay in place long after the risk has passed, quietly costing money and capping gains. Decide in advance what will end it.

| Exit trigger | Example |
|---|---|
| Date | Remove the hedge after a scheduled event or at a set date |
| Price | Remove it if the price falls to a level where you'd buy more |
| Condition | Remove it when the risk that prompted it has passed |
| Expiry | Let protective puts expire rather than renewing automatically |

### Hedge for a reason, remove for a reason

A good rule: a hedge should be removed for the same kind of reason it was added. If it was added for an event, remove it after the event; if for a price level, remove it at a price level. Removing a hedge because the market has just moved in your favour is often an emotional decision rather than a planned one.

### Monitoring a hedge

| Check | Why |
|---|---|
| Net exposure | Make sure the combined position is what you intend |
| Margin on short hedges | Avoid liquidation if the market rises |
| Funding and basis | Track the ongoing cost |
| Beta and correlation | Resize if relationships change |
| Expiry dates | Avoid accidental lapses in protection |

### Removing a hedge in stages

Removing a hedge all at once is a large trading decision in itself: it instantly restores full exposure. Many hedgers remove hedges in stages, for example a third at a time, to avoid regret if the market turns immediately afterwards.

> **Example:** A holder of 2 BTC hedged 1 BTC with perpetuals before a major regulatory decision. After the decision, BTC falls 6% and then stabilises. Their plan was to remove the hedge once the decision passed, so they close half the short that day and the rest a week later, recording the costs and the result of the hedge in their journal.

### Reviewing hedges

After each hedge, record:

- The risk hedged and the reason.
- The tool, size and cost.
- What the market did.
- Whether the hedge did its job.
- Whether reducing the position would have been better.

Over time, this record shows whether hedging improves your results or just adds costs (Book 54).

> **Practice:** For a hypothetical hedge on your largest holding, write the exit triggers, the monitoring checks and how you'd remove it.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Hedging losing trades instead of closing them | Use stops for trading positions |
| Hedging when selling would be simpler | Consider reducing first |
| Ignoring beta when sizing | Adjust for how the position moves |
| Assuming a cross-hedge removes all risk | Remember specific risk |
| Letting hedge margin run thin | Keep enough to avoid liquidation |
| Hedging in a panic | Plan protection before it's needed |
| Forgetting to remove hedges | Set an end date or condition |
| Ignoring costs | Compare hedges before choosing |

### Your hedging checklist

1. What risk am I hedging, and for how long?
2. Is reducing the position simpler?
3. Which tool fits: futures, perpetuals, options or a related asset?
4. What size, adjusted for beta or delta?
5. What will it cost, including opportunity cost?
6. What new risks does it create?
7. When and how will I remove it?

### A four-week practice plan

1. **Week 1:** identify the main risks in your holdings.
2. **Week 2:** calculate hedge sizes using notional value and beta.
3. **Week 3:** compare the costs of futures, perpetual and options hedges.
4. **Week 4:** write a hedging policy for your long-term holdings.

> **Key idea:** Hedge deliberately: know the risk, the period and the cost, size by beta or delta, watch basis risk and margin, and plan the exit. If reducing the position is simpler, do that instead.

> **Practice:** Add a hedging policy, including your checklist, to your written trading plan.
