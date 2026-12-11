# The Options Greeks

An option's price changes for several reasons at once: the underlying moves, time passes and implied volatility rises or falls (Book 75). The **Greeks** are measures that break this down, showing how much an option's price should change for each factor. They're named after Greek letters, or letters dressed up to sound Greek: delta, gamma, theta, vega and rho. Professional options traders manage their positions mainly through the Greeks, but they're just as useful to beginners, because they explain why an option gained or lost money and what risks a position carries. This book explains each Greek with worked examples, how the Greeks change with price, time and strike, how they combine across a position, how to use them to read a trade before entering, how market makers use them to hedge, and how their effects show up in crypto markets.

## Why the Greeks Matter

### More than direction

A trader who buys a call usually expects the underlying to rise. But the option's value also depends on time and volatility. Many beginners are puzzled when the price moves their way and the option still loses money. The Greeks explain why.

### A simple breakdown

> **Example:** A trader buys a call for $4,230. A day later it's worth $4,500. The Greeks might explain the $270 gain as roughly $540 from a $1,000 rise in BTC (delta and gamma), minus $72 from a day of time decay (theta), minus $200 from a three-point fall in implied volatility (vega). Without the Greeks, the trader would only see the net result.

### The main Greeks

| Greek | Measures sensitivity to | In plain words |
|---|---|---|
| Delta | The underlying price | How much the option moves when the underlying moves $1 |
| Gamma | Changes in delta | How fast delta changes as the underlying moves |
| Theta | Time | How much value the option loses each day |
| Vega | Implied volatility | How much the option moves for a one-point change in IV |
| Rho | Interest rates | How much the option moves for a one-point change in rates |

### The worked example used in this book

Throughout this book, unless stated otherwise, the examples use a BTC call option with these inputs, priced with a standard model:

| Input | Value |
|---|---|
| BTC price | $60,000 |
| Strike | $60,000 (at the money) |
| Time to expiry | 30 days |
| Implied volatility | 60% |
| Interest rate | 5% |
| Call price | About $4,230 |

Its Greeks are about: delta 0.54, gamma 0.000038 (0.038 per $1,000), theta −$72 a day and vega $68 per volatility point.

### Where to find them

Almost every options platform displays the Greeks next to each option in the chain, calculated from the current price, time and implied volatility. Online calculators let you change the inputs and watch the Greeks respond, which is one of the fastest ways to build intuition.

### Estimates, not guarantees

The Greeks come from pricing models and describe small changes, one at a time. In real markets, several factors change together, and large moves can make simple Greek estimates inaccurate. They're a map, not a forecast.

> **Key idea:** The Greeks break an option's price changes into parts: price (delta and gamma), time (theta) and volatility (vega). Together they explain why options gain or lose value.

> **Practice:** Open an options chain on any platform and find the Greeks for one at-the-money call and one at-the-money put.

## Delta

### What delta measures

**Delta** is the expected change in an option's price for each $1 move in the price of the underlying.

| Option | Delta range |
|---|---|
| Call | 0 to 1 |
| Put | −1 to 0 |

> **Example:** The at-the-money call has a delta of 0.54. If BTC rises from $60,000 to $60,100, the call should rise by about 0.54 × $100 = $54. If BTC falls by $100, the call falls by about $54.

### Delta and moneyness

| Option (30 days, 60% IV) | Strike | Delta |
|---|---|---|
| In-the-money call | $55,000 | About 0.73 |
| At-the-money call | $60,000 | About 0.54 |
| Out-of-the-money call | $65,000 | About 0.36 |
| Out-of-the-money put | $55,000 | About −0.27 |
| At-the-money put | $60,000 | About −0.46 |
| In-the-money put | $65,000 | About −0.64 |

Deep in-the-money options have deltas near 1 or −1 and behave very much like the underlying asset. Far out-of-the-money options have deltas near zero and barely react to small moves.

### Delta in money terms

Platforms often show delta per contract as a number, but it helps to convert it into money. A delta of 0.54 on an option covering 1 BTC at $60,000 is equivalent to about $32,400 of BTC exposure. Thinking in money makes it easier to compare options positions with spot or perpetual positions (Book 74).

### Delta as equivalent exposure

Delta also tells you how much of the underlying a position behaves like.

> **Example:** A trader holds 10 at-the-money BTC calls, each on 1 BTC, with a delta of 0.54. Their position behaves like holding about 5.4 BTC for small moves. If they wanted no directional exposure, they could sell about 5.4 BTC, or its equivalent in futures, against the calls.

### Delta as a rough probability

Traders often use delta as a rough estimate of the chance an option finishes in the money. A 0.36-delta call has very roughly a one-in-three chance. This is an approximation, not an exact probability.

### Delta for position sizing

Delta helps compare options with other positions in your risk plan. If your rules allow exposure equivalent to 0.5 BTC, a single at-the-money call with a delta of 0.54 on 1 BTC is already slightly above that, even though it costs only about $4,230. Remember, though, that delta changes as the price moves.

### Call and put deltas

For options with the same strike and expiry, the call delta minus the put delta is approximately 1. The at-the-money call at 0.54 and put at −0.46 fit this: 0.54 − (−0.46) = 1.

> **Practice:** For three call strikes on BTC, record their deltas. Calculate how much each should change for a $500 move in BTC.

## Gamma

### What gamma measures

**Gamma** is the rate at which delta changes as the underlying moves. It shows how quickly an option's directional exposure grows or shrinks.

> **Example:** The at-the-money call has a gamma of about 0.038 per $1,000. If BTC rises $1,000 to $61,000, its delta rises from about 0.54 to about 0.58. The call's price rises from about $4,230 to about $4,790: a little more than delta alone would predict, because delta increased during the move.

### Why gamma helps buyers

Option buyers have **positive gamma**: as the price moves in their favour, their exposure grows; as it moves against them, their exposure shrinks. Gains accelerate and losses slow down. This is the curved payoff described in Book 75.

### Gamma in money terms

Gamma is much easier to grasp when expressed as the change in delta for a realistic move. With a gamma of 0.038 per $1,000, a $3,000 move, a large but not unusual day for BTC at 60% IV, changes delta by roughly 0.11. Over several days of trending moves, an at-the-money option can become a deep in-the-money one, with delta approaching 1.

### Why gamma hurts sellers

Option sellers have **negative gamma**: as the price moves against them, their exposure grows, accelerating losses. This is why large, fast moves are so dangerous for option sellers.

### Gamma scalping

Some professional traders buy options for their gamma and repeatedly hedge delta by trading the underlying, locking in small gains as the price swings back and forth. This **gamma scalping** profits if realised volatility exceeds the implied volatility paid. It's a specialist technique with high costs, but it shows how gamma and theta trade off.

### Gamma by strike and time

| Situation | Gamma |
|---|---|
| At the money | Highest |
| Far in or out of the money | Low |
| Near expiry, at the money | Very high |
| Long-dated | Lower and more stable |

> **Example:** With 7 days left instead of 30, the at-the-money call's gamma roughly doubles, to about 0.08 per $1,000. A $1,000 move then changes its delta by about 0.08, making its value swing much more sharply. Short-dated at-the-money options are the most sensitive instruments in the options market.

> **Practice:** Compare the gamma of an at-the-money BTC option expiring this week with one expiring in three months. Explain the difference.

## Theta

### What theta measures

**Theta** is the expected change in an option's value from one full day passing, with everything else unchanged. For bought options, it's usually negative: time decay (Book 75).

> **Example:** The at-the-money call has a theta of about −$72 a day. If BTC and implied volatility stay exactly the same, the call loses about $72 of value overnight. Over a week, that's roughly $500, more than a tenth of its price.

### Theta speeds up near expiry

| At-the-money call, $60,000 strike | Theta per day |
|---|---|
| 90 days to expiry | About −$43 |
| 30 days to expiry | About −$72 |
| 7 days to expiry | About −$146 |

Theta for at-the-money options grows sharply in the final weeks. Out-of-the-money options lose most of their remaining value as expiry approaches if the price hasn't moved towards the strike.

### Theta isn't free money for sellers

Collecting $72 a day sounds attractive, but a single $5,000 move against a short at-the-money option can cost about $3,170, more than six weeks of theta. Sellers are paid theta precisely because they carry the risk of these moves.

### Theta and gamma: two sides of a trade

Positive gamma and negative theta always go together. A buyer pays theta every day in exchange for gamma: the chance to benefit from large moves. A seller collects theta in exchange for carrying negative gamma. Every options position involves choosing which side of this trade to be on.

### Theta as a percentage

Theta in dollars can mislead. The at-the-money call loses about $72 a day, about 1.7% of its price. A far out-of-the-money call might lose only $20 a day, but if it's worth $150, that's over 13% a day. Cheap options often decay fastest as a proportion of what you paid.

### Weekends and holidays

Crypto trades every day, so crypto options decay every single day. Some pricing approaches treat weekends differently in traditional markets, but for crypto options, time decay continues over weekends just as on weekdays.

> **Practice:** Record the price and theta of one option at the same time each day for a week. Compare the actual daily change with theta, and note what else changed.

## Vega

### What vega measures

**Vega** is the expected change in an option's price for a one-percentage-point change in implied volatility.

> **Example:** The at-the-money call has a vega of about $68. If implied volatility rises from 60% to 65% with BTC unchanged, the call should gain about 5 × $68 = $340, rising from about $4,230 to about $4,570. If IV falls to 55%, it should lose a similar amount.

### Vega and time

Longer-dated options have considerably more vega, because a change in expected volatility affects them for longer.

| At-the-money call, $60,000 strike | Vega per volatility point |
|---|---|
| 7 days | About $33 |
| 30 days | About $68 |
| 90 days | About $117 |

### Implied volatility moves too

BTC's 30-day implied volatility can move several points in a day and tens of points over weeks. Vega exposure is therefore a real risk, not a footnote, especially for longer-dated options where vega is largest.

### Volatility crush

Before scheduled events, implied volatility often rises, and after them it often falls sharply (Book 75). A buyer with high vega can lose money even when the price moves in the expected direction, if the fall in IV outweighs the gain from delta.

> **Example:** Before a major announcement, a trader buys the at-the-money call with IV at 70%. BTC rises $1,000 after the news, which should add about $560 through delta and gamma. But IV falls to 55%, a 15-point drop that costs about 15 × $68 = $1,020. Despite the favourable move, the call loses value.

### Implied volatility levels

Vega tells you sensitivity; you also need to know whether IV is high or low. Compare current IV with its range over the past year. Buying options when IV is near its yearly high means paying a lot for volatility that may not arrive; selling when it's near its low means collecting little for the risk.

### Vega and strategy

| Position | Vega | Benefits when IV |
|---|---|---|
| Long options | Positive | Rises |
| Short options | Negative | Falls |

Traders who expect volatility to rise often buy options; those who expect it to fall often sell them, with defined risk (Book 77).

> **Practice:** Find an upcoming scheduled event, such as a central bank decision. Track BTC implied volatility the day before and the day after.

## Rho and Other Greeks

### Rho

**Rho** measures an option's sensitivity to changes in interest rates. Higher rates slightly increase call prices and reduce put prices. For short-dated options, rho is small and usually ignored; for long-dated options, especially in periods of rapid rate changes, it matters more (Book 71).

### Rho in crypto

In crypto options, interest-rate effects also appear through the basis between futures and spot (Book 73). Options are often priced against futures rather than spot, which builds the cost of carry into the price. For most short-dated trades, this is a minor effect.

### Second-order Greeks

Professional traders also use more advanced measures:

| Greek | Measures |
|---|---|
| Vanna | How delta changes with volatility, or vega with price |
| Charm | How delta changes as time passes |
| Vomma | How vega changes with volatility |

These matter mainly to market makers and large options desks. For most traders, delta, gamma, theta and vega are enough.

### Do you need the advanced Greeks?

Most individual traders can safely ignore second-order Greeks. If you hold large or complex positions, or trade options close to expiry, scenario analysis on your platform captures their effects without needing to calculate them separately.

### Charm near expiry

Charm explains a common surprise: an out-of-the-money option's delta drifts towards zero as expiry approaches, even if the price doesn't move, while an in-the-money option's delta drifts towards 1. Close to expiry, options become increasingly all-or-nothing.

> **Practice:** Write one sentence for each of delta, gamma, theta and vega describing what it means for a bought at-the-money call.

## How the Greeks Change Together

### The full picture

| Change | Delta (call) | Gamma | Theta | Vega |
|---|---|---|---|---|
| Underlying rises | Rises | Peaks near the strike | Largest near the strike | Largest near the strike |
| Time passes | Moves towards 0 or 1 | Rises near the strike | Grows at the money | Falls |
| IV rises | Moves towards 0.5 | Falls near the strike | Grows | Changes little at the money |

### Reading an option's profile

| Option type | Typical profile |
|---|---|
| Short-dated, at the money | High gamma, high theta, low vega |
| Long-dated, at the money | Lower gamma, lower theta, high vega |
| Far out of the money | Low delta, low gamma, low theta in money terms, but high as a percentage of price |
| Deep in the money | Delta near 1, low gamma, low vega |

### Why the profile matters

Two options on the same asset can behave completely differently. A short-dated at-the-money call is mostly a bet on a fast move; a long-dated one is partly a bet on volatility. Knowing the profile before you buy prevents the common surprise of a trade that was right in direction but wrong in structure.

### Choosing an option to match a view

| Your view | Option features that fit |
|---|---|
| A sharp move soon | Short-dated, near the money: high gamma |
| A gradual move over months | Longer-dated: lower theta |
| Volatility will rise | Longer-dated: high vega |
| Exposure like the underlying, with defined risk | In the money: high delta |

> **Example:** A trader expects BTC to rise steadily over three months. A 7-day at-the-money call would lose about $146 a day to theta and might expire before the move. A 90-day call costs more but decays at about $43 a day, giving the trade time to work.

> **Practice:** For your own market view, choose an expiry and strike that match it, and explain your choice using the Greeks.

## Greeks Across a Position

### Adding them up

The Greeks of a position are the sum of the Greeks of each option, multiplied by the number of contracts and adjusted for whether each is bought or sold.

> **Example:** A trader buys 2 at-the-money calls (delta 0.54, theta −$72, vega $68 each) and sells 2 calls with a $65,000 strike (delta 0.36, theta −$67, vega $64 each). Position delta: 2 × (0.54 − 0.36) = 0.36. Position theta: 2 × (−72 + 67) = −$10 a day. Position vega: 2 × (68 − 64) = $8. The spread has much less exposure to time and volatility than the calls alone, at the cost of capped upside.

### Long and short legs

Selling an option flips the sign of each of its Greeks. A sold call has negative delta, negative gamma, positive theta and negative vega. Keeping track of signs is the most common source of mistakes when adding up Greeks.

### Portfolio Greeks

Most options platforms show the total Greeks for a whole account. Checking them answers key questions:

| Portfolio Greek | Question it answers |
|---|---|
| Delta | How much do I gain or lose if the market moves $1? |
| Gamma | How quickly will that change? |
| Theta | How much do I gain or lose each day if nothing happens? |
| Vega | How much do I gain or lose if IV moves a point? |

### Managing position Greeks

| If the position has | Ways to adjust |
|---|---|
| Too much delta | Trade the underlying or futures against it; close some contracts |
| Too much negative theta | Shorten exposure, or sell options against it |
| Too much vega | Use spreads; shorten expiry |
| Too much negative gamma | Buy options to offset; reduce size |

Every adjustment has costs and trade-offs. For most individual traders, the simplest adjustment is a smaller position.

### Scenario analysis

Because Greeks describe small moves, many platforms offer **scenario analysis**, showing a position's value across a range of prices, dates and volatility levels. For large or complex positions, scenarios give a far better picture of risk than the Greeks alone.

> **Practice:** Using an options calculator, build a position with one bought and one sold option, and calculate its total delta, theta and vega.

## Market Makers and Hedging Flows

### How market makers hedge

Options market makers aim to profit mainly from bid–ask spreads, not from market direction. They hedge their delta by trading the underlying or futures, adjusting as the price moves. This is **delta hedging**.

### Gamma and market behaviour

When market makers are net **long gamma**, they hedge by selling into rallies and buying into dips, which tends to dampen price moves. When they're net **short gamma**, they must buy into rallies and sell into falls, which can accelerate moves.

| Dealer positioning | Hedging behaviour | Market effect |
|---|---|---|
| Long gamma | Sell rises, buy falls | Calmer markets |
| Short gamma | Buy rises, sell falls | Sharper moves |

### Vanna and charm flows

As implied volatility changes or time passes, market makers' deltas shift even if the price doesn't move, and they must re-hedge. These flows, linked to vanna and charm, can push prices in steady, predictable directions around large expiries. They're studied closely by professional desks but are hard for individual traders to measure.

### Gamma and expiry

Large open interest at particular strikes can create hedging flows around those prices as expiry approaches. Some traders believe this can pin prices near big strikes before expiry, and that removal of these positions after expiry can release volatility. Evidence varies, and these effects are best used as context, not as trading signals (Book 75).

### Why this matters to non-options traders

Hedging by options market makers can affect spot and futures prices, especially around large expiries and when positioning is extreme. Even traders who never use options can benefit from knowing when a big expiry is approaching and where large open interest sits.

### Crypto options markets

In crypto, options open interest is concentrated in BTC and ETH on a few major venues. Some data services estimate dealer gamma positioning and publish it. The estimates rely on assumptions about who bought and sold each option, so treat them with caution.

> **Practice:** Find an estimate of dealer gamma positioning for BTC from a data service, and note whether recent price action matched the expected effect.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Watching only direction | Check delta, theta and vega before entering |
| Buying short-dated options for slow moves | Match expiry to your expected timing |
| Ignoring volatility crush | Check IV before events |
| Underestimating gamma risk when selling | Size for large moves; use defined risk |
| Treating Greeks as precise forecasts | Use scenario analysis for large moves |
| Ignoring position-level Greeks | Add them up across the account |
| Over-reading dealer gamma estimates | Treat as context only |

### Your pre-trade options checklist

1. What is my view on direction, timing and volatility?
2. What is the position's delta, in coin and in money?
3. How much theta will I pay or collect each day?
4. How much would a five-point change in IV gain or cost?
5. What happens in a large move against me?
6. Where is my breakeven, and when will I exit?

### What to remember

1. Delta measures directional exposure and changes with price.
2. Gamma measures how quickly delta changes; it's highest near the money and near expiry.
3. Theta measures daily time decay; it accelerates near expiry.
4. Vega measures sensitivity to implied volatility; it's highest for long-dated options.
5. Buyers pay theta for gamma; sellers collect theta and carry gamma risk.
6. Position and portfolio Greeks show total risk.

### A four-week practice plan

1. **Week 1:** record delta and gamma for a range of strikes and expiries.
2. **Week 2:** track theta and vega daily for one option and compare with actual price changes.
3. **Week 3:** build two-option positions in a calculator and add up their Greeks.
4. **Week 4:** write a pre-trade options checklist covering delta, theta, vega, breakeven and scenarios.

> **Key idea:** The Greeks explain how options gain and lose value. Before every options trade, know your delta, how much theta costs, how exposed you are to IV and what happens in a large move.

> **Practice:** Add your pre-trade options checklist to your written trading plan.
