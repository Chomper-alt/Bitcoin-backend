# Options Strategies

Single options are only the beginning. By combining options with each other, or with the underlying asset, traders can build positions that fit almost any view: modestly bullish, sharply bearish, expecting a big move in either direction, or expecting the market to stay quiet. Combinations can cap losses, reduce costs, generate income or protect holdings. They also add complexity, more costs and new ways to make mistakes. This book builds on Options Basics (Book 75) and The Options Greeks (Book 76). It explains the most widely used strategies with worked examples: covered calls and cash-secured puts, protective puts and collars, vertical spreads, straddles and strangles, iron condors and butterflies, and calendar spreads. It ends with how to choose a strategy, manage it and avoid the classic mistakes.

## Building Blocks and Conventions

### The four building blocks

Every options strategy is built from just four basic positions (Book 75):

| Position | View | Maximum loss | Maximum gain |
|---|---|---|---|
| Long call | Up | Premium | Unlimited |
| Long put | Down | Premium | Strike minus premium |
| Short call | Not up | Unlimited | Premium |
| Short put | Not down | Strike minus premium | Premium |

Add the underlying, long or short, and you can build everything in this book.

### Prices used in this book

Unless stated otherwise, the examples use BTC at $60,000, options expiring in 30 days and implied volatility of 60%. Rounded model prices are:

| Strike | Call price | Put price |
|---|---|---|
| $50,000 | $10,870 | $660 |
| $55,000 | $7,080 | $1,860 |
| $60,000 | $4,230 | $3,980 |
| $65,000 | $2,320 | $7,050 |
| $70,000 | $1,170 | $10,890 |
| $75,000 | $550 | $15,250 |

Real markets have bid–ask spreads, so actual costs are slightly worse than these mid-prices. All examples are per 1 BTC and ignore fees.

### Same strategy, any underlying

The strategies in this book work the same way on stocks, indices, currencies and commodities. Only the volatility, contract sizes, settlement style and costs change. A strategy that suits calm index options may need wider strikes and smaller sizes for BTC.

### Debit and credit

| Type | Meaning | Typical character |
|---|---|---|
| Debit strategy | You pay more than you receive | Limited loss; profits from movement |
| Credit strategy | You receive more than you pay | Limited gain; profits from time and stability |

### Payoff at expiry and before

The payoffs in this book are values at expiry. Before expiry, every strategy's value also depends on time and implied volatility, so a position can show a loss mid-trade even when it's heading for a profit at expiry, or the reverse. Scenario tools on options platforms show both (Book 76).

### Legs

Each option in a strategy is a **leg**. Many platforms let you enter multi-leg orders as one, so all legs fill together at a net price. Entering legs one at a time risks the price moving between them.

> **Key idea:** Strategies combine calls, puts and the underlying to fit a specific view. Each has a known maximum gain, maximum loss and breakeven, which you should calculate before entering.

> **Practice:** For each of the four building blocks, sketch the payoff diagram at expiry from memory.

## Covered Calls and Cash-Secured Puts

### The covered call

A **covered call** means owning the underlying and selling a call against it. The seller collects a premium in exchange for capping their upside.

> **Example:** A trader holds 1 BTC at $60,000 and sells a $65,000 call for $2,320. At expiry:
> - BTC below $65,000: the call expires worthless and they keep $2,320, about 3.9% of the coin's value, on top of whatever BTC did.
> - BTC above $65,000: their gain is capped at $5,000 from the coin plus $2,320 premium, $7,320 in total, however high BTC goes.
> - Downside: the premium cushions losses by $2,320; their breakeven falls to $57,680.

### Choosing the call strike

Selling a call closer to the current price collects more premium but caps gains sooner and is more likely to be exercised. Selling further away collects less but leaves more room for gains. Many holders sell calls 10–20% above the price, balancing income against upside.

### When covered calls suit

| Suits | Doesn't suit |
|---|---|
| Holders expecting steady or modestly rising prices | Holders expecting a sharp rally |
| Those willing to sell at the strike | Those who never want to sell |
| Steady income goals | Protection against large falls |

### The hidden risk

A covered call doesn't protect against large falls: the holder still bears almost the full downside of the asset. Covered calls also give up the biggest rallies, which in crypto can be a large share of long-term returns.

### The cash-secured put

A **cash-secured put** means selling a put while holding enough cash to buy the underlying at the strike if assigned.

> **Example:** A trader with $55,000 in stablecoins sells a $55,000 put for $1,860. If BTC stays above $55,000, they keep $1,860. If BTC is below $55,000 at expiry, they effectively buy 1 BTC at $55,000, with an effective price of $53,140 after the premium. If BTC has fallen to $45,000, they're $8,140 down on paper.

### Covered calls and the Greeks

A covered call has less delta than holding the coin alone, because the short call has negative delta. It collects theta each day and has negative vega, so it benefits if implied volatility falls. When the coin rallies through the strike, the position's delta falls towards zero: further gains stop.

### The wheel

Some traders alternate the two: sell cash-secured puts until assigned, then sell covered calls on the coins until called away, and repeat. It generates regular premium but carries the full downside of owning the asset in a falling market.

> **Practice:** Calculate the outcome of the covered call example if BTC finishes at $50,000, $62,000 and $80,000.

## Protective Puts and Collars

### The protective put

A **protective put** means owning the underlying and buying a put, like insurance (Book 78).

> **Example:** A trader holds 1 BTC at $60,000 and buys a $55,000 put for $1,860. Their worst-case value at expiry is $55,000 − $1,860 = $53,140, however far BTC falls. If BTC rises, they keep all the upside, minus the $1,860 cost.

### The cost of insurance

Protection isn't cheap, especially in crypto. Buying a 30-day put like this every month would cost about 3% a month, a heavy drag over a year. Protective puts are best used selectively: around specific risks, or when implied volatility is low.

### Choosing the put strike

| Put strike | Cost | Protection |
|---|---|---|
| At the money | Highest | Protects from the first dollar of loss |
| 5–10% below | Moderate | Accepts a small loss, protects against large ones |
| 20% or more below | Cheap | Protects only against a crash |

Many holders choose puts 10–20% below the price, accepting moderate falls but protecting against disasters.

### The collar

A **collar** combines a protective put with a covered call. The premium from the call pays for some or all of the put.

> **Example:** The trader holding 1 BTC buys the $55,000 put for $1,860 and sells the $65,000 call for $2,320, receiving a net credit of $460. At expiry, the value of their position is locked between about $55,460 and $65,460 including the credit. They're protected below $55,000 but give up gains above $65,000.

### Collar trade-offs

| Choice | Effect |
|---|---|
| Put strike closer to the price | More protection, higher cost |
| Call strike closer to the price | More premium, less upside |
| Zero-cost collar | Strikes chosen so the call pays for the put |

Collars are common among long-term holders who want to protect gains for a period without selling, for example because of tax or other reasons.

> **Practice:** Using the price table, design a collar with a $50,000 put and a $70,000 call. Calculate the net cost and the protected range.

## Vertical Spreads

### What a vertical spread is

A **vertical spread** uses two options of the same type and expiry but different strikes: one bought and one sold. It limits both the maximum gain and the maximum loss.

### The bull call spread

> **Example:** A trader expects BTC to rise moderately. They buy the $60,000 call for $4,230 and sell the $65,000 call for $2,320, a net debit of $1,910.
> - Maximum gain: $5,000 − $1,910 = $3,090, if BTC is above $65,000 at expiry.
> - Maximum loss: $1,910, if BTC is below $60,000.
> - Breakeven: $60,000 + $1,910 = $61,910.

Compared with buying the $60,000 call alone, the spread costs 55% less and has a lower breakeven, but its gain is capped.

### The bear put spread

> **Example:** A trader expects a moderate fall. They buy the $60,000 put for $3,980 and sell the $55,000 put for $1,860, a net debit of $2,120. Maximum gain is $5,000 − $2,120 = $2,880 if BTC is below $55,000; maximum loss is $2,120; breakeven is $57,880.

### Credit spreads

Credit spreads reverse the idea: sell the option closer to the money and buy one further away for protection.

> **Example:** A trader thinks BTC will stay above $55,000. They sell the $55,000 put for $1,860 and buy the $50,000 put for $660, a net credit of $1,200. If BTC stays above $55,000, they keep $1,200. Their maximum loss, below $50,000, is $5,000 − $1,200 = $3,800. Breakeven is $53,800.

### Comparing the four verticals

| Spread | View | Paid or received | Profits from |
|---|---|---|---|
| Bull call spread | Up | Debit | A rise |
| Bear put spread | Down | Debit | A fall |
| Bull put spread | Not down | Credit | Price holding up, time passing |
| Bear call spread | Not up | Credit | Price staying down, time passing |

### Choosing the width

The distance between strikes, the **width**, controls the trade-off. Wider spreads cost more (for debits) or risk more (for credits) but offer larger maximum gains. Narrow spreads are cheaper but need the price to move only a short way to reach maximum profit or loss.

### Why spreads are popular

Spreads cost less than single options, reduce the effect of time decay and implied volatility (Book 76) and define risk on both sides. The trade-off is capped profit.

> **Practice:** Design a bear call spread using the $65,000 and $70,000 calls. Calculate the credit, maximum loss and breakeven.

## Straddles and Strangles

### Trading the size of the move

Some strategies profit from how far the price moves, regardless of which direction it moves in.

### The long straddle

A **long straddle** buys a call and a put at the same strike.

> **Example:** A trader expects a big move but doesn't know which way. They buy the $60,000 call for $4,230 and the $60,000 put for $3,980, a total of $8,210. They profit at expiry if BTC is above $68,210 or below $51,790, a move of about 13.7% either way. If BTC finishes at $60,000, they lose the full $8,210.

### The long strangle

A **long strangle** buys an out-of-the-money call and put, which is cheaper but needs a larger move.

> **Example:** Buying the $65,000 call for $2,320 and the $55,000 put for $1,860 costs $4,180. Breakevens at expiry are $69,180 and $50,820, about 15% away. The maximum loss, $4,180, occurs anywhere between $55,000 and $65,000.

### The challenge of buying volatility

The straddle's price already reflects the market's expected move. To profit, the actual move must be larger than implied volatility predicted (Book 75). Before events, implied volatility usually rises, making straddles expensive, and after the event, volatility crush hits both legs.

### When long volatility makes sense

Buying straddles or strangles makes most sense when implied volatility is low compared with its history and a catalyst could produce a large move, for example after a long, tight consolidation (Book 28). Buying them when implied volatility is already high, just before a well-known event, usually means overpaying.

### Short straddles and strangles

Selling straddles or strangles profits if the market stays calm, collecting time decay from both sides. But losses are unlimited on the upside and large on the downside. These are among the riskiest positions in options trading and unsuitable for most individual traders without strict risk controls.

| Position | Wins when | Risk |
|---|---|---|
| Long straddle or strangle | Large move either way | The premium paid |
| Short straddle or strangle | Little movement | Unlimited |

> **Practice:** Using the current BTC implied volatility, calculate the expected 30-day move (Book 75). Compare it with the move needed to break even on an at-the-money straddle.

## Iron Condors and Butterflies

### The iron condor

An **iron condor** combines a bull put spread and a bear call spread. It profits if the price stays within a range, with limited risk on both sides.

> **Example:** A trader expects BTC to stay between $55,000 and $65,000 for a month.
> - Sell the $55,000 put for $1,860 and buy the $50,000 put for $660: credit $1,200.
> - Sell the $65,000 call for $2,320 and buy the $70,000 call for $1,170: credit $1,150.
> - Total credit: $2,350, kept in full if BTC finishes between $55,000 and $65,000.
> - Maximum loss: $5,000 − $2,350 = $2,650, below $50,000 or above $70,000.
> - Breakevens: $52,650 and $67,350.

### Range strategies in crypto

Iron condors suit range-bound markets (Book 29). In crypto, ranges often end with sharp breakouts, so condors should use wide wings, small sizes and clear exit rules. The maximum loss is defined, but it's usually larger than the maximum gain, so the strategy relies on winning often.

### Managing condors

Many traders close condors early, at around half the maximum credit, rather than waiting for expiry, because the last part of the profit comes with the highest gamma risk (Book 76). If the price approaches one of the short strikes, they close or adjust that side rather than hoping it reverses.

### The butterfly

A **butterfly** profits most if the price finishes exactly at a middle strike. A call butterfly buys one lower-strike call, sells two middle-strike calls and buys one higher-strike call.

> **Example:** Buy one $55,000 call for $7,080, sell two $60,000 calls for $8,460 and buy one $65,000 call for $2,320. The net cost is $940. If BTC finishes at exactly $60,000, the position is worth $5,000, a gain of $4,060. If BTC finishes below $55,000 or above $65,000, the loss is the $940 paid. Breakevens are $55,940 and $64,060.

### Low cost, low probability

Butterflies are cheap and have attractive maximum payoffs, but the chance of the price finishing near the middle strike is low. They're best used when you have a specific price target for a specific date, such as around a large options expiry.

> **Practice:** Calculate the value of the butterfly in the example if BTC finishes at $58,000 and at $63,000.

## Calendar and Diagonal Spreads

### Trading time

A **calendar spread** sells a short-dated option and buys a longer-dated option at the same strike. It profits from the faster time decay of the short-dated option (Book 76).

### How it works

| Leg | Role |
|---|---|
| Short near-term option | Decays quickly; collects theta |
| Long longer-term option | Decays slowly; retains value |

The position profits most if the price is near the strike when the short option expires. It also benefits if implied volatility rises, as the longer option has more vega.

### Risks

- A large move in either direction reduces the value of the spread.
- A fall in implied volatility hurts the longer-dated leg.
- Implied volatility often differs between expiries, which can work for or against the position.

### Rolling the short leg

When the short-dated option expires, the trader can sell another short-dated option against the longer one, repeating the process. Each cycle collects more premium, as long as the price stays near the strike and the long option retains its value.

### Diagonal spreads

A **diagonal spread** uses different strikes and different expiries, for example buying a longer-dated in-the-money call and selling a near-term out-of-the-money call against it. This works like a covered call using an option instead of the underlying, with less capital tied up.

### Complexity warning

Calendar and diagonal spreads can't be described by a simple expiry payoff, because the longer option still has time value when the short option expires. Use your platform's scenario analysis to understand them before trading (Book 76).

> **Practice:** On an options calculator, price a calendar spread at the $60,000 strike using 7-day and 37-day options. Note how its value changes as you move the BTC price.

## Assignment, Expiry and Costs

### What happens at expiry

Most crypto options are European and cash-settled (Book 75): at expiry, in-the-money options pay their intrinsic value in cash, and out-of-the-money options expire worthless. For a spread, each leg settles separately, and the net result matches the payoff tables in this book.

### Early assignment

American-style options, such as US single-stock options, can be exercised at any time. Sellers can be **assigned** early, especially when an option is deep in the money or just before a dividend. Early assignment on one leg of a spread can leave a trader temporarily holding shares or a short position they didn't expect. Know the style of the options you trade.

### Pin risk

When the price finishes very close to a short option's strike at expiry, it may be unclear whether the option will be exercised. This **pin risk** matters most for physically settled options. Closing short options before expiry avoids it.

### The real cost of multi-leg strategies

> **Example:** An iron condor has four legs. If each leg's bid–ask spread costs $40 to cross, opening and closing the condor costs about 4 × 2 × $40 = $320, plus fees. Against a maximum credit of $2,350, that's nearly 14% of the best possible profit, before anything goes wrong.

| Strategy | Legs | Cost impact |
|---|---|---|
| Single option | 1 | Lowest |
| Vertical spread | 2 | Moderate |
| Iron condor or butterfly | 4 | Highest |

### Reducing costs

- Trade liquid strikes and expiries, where spreads are tight.
- Use limit orders at or near the mid-price for multi-leg orders.
- Avoid opening and closing complex positions frequently.
- Include all costs in your journal, so your statistics reflect reality (Book 54).

> **Practice:** On an options chain, find the bid–ask spread for each leg of an iron condor and calculate the total cost of opening and closing it.

## Choosing and Managing a Strategy

### Matching strategy to view

| Your view | Possible strategies |
|---|---|
| Strongly bullish | Long call, bull call spread |
| Moderately bullish | Bull call spread, bull put spread, covered call |
| Strongly bearish | Long put, bear put spread |
| Moderately bearish | Bear put spread, bear call spread |
| Big move, direction unknown | Long straddle or strangle |
| Quiet market | Iron condor, butterfly, calendar spread |
| Protect a holding | Protective put, collar |

### Considering volatility

| Implied volatility | Tilt towards |
|---|---|
| Low compared with its history | Debit strategies: buying options and spreads |
| High compared with its history | Credit strategies with defined risk |

### Keep a small menu

Most successful options traders use only a handful of strategies they understand thoroughly, rather than trying every structure. Two or three well-understood strategies, used in the conditions that suit them, are better than ten half-understood ones.

### Sizing

Size every strategy by its maximum loss, not by the number of contracts or the premium received (Book 41). For credit strategies, the maximum loss is usually much larger than the credit; that's the number that matters.

> **Example:** With a $20,000 account risking 2% per trade, $400 is the limit. The bull put spread in this book risks $3,800 per BTC, so a position of about 0.1 BTC, risking about $380, would fit. Many platforms allow options on fractions of a coin; check minimum sizes.

### Management rules

| Rule | Example |
|---|---|
| Profit target | Close credit spreads at 50% of maximum profit |
| Loss limit | Close if the loss reaches a set fraction of maximum loss |
| Time rule | Close or roll a set number of days before expiry |
| Event rule | Avoid holding short options through major events unless planned |

### Keep a log of adjustments

Record every roll or adjustment as part of the original trade, so the total result is visible. Treating each roll as a new trade hides losses and makes a strategy look better than it is (Book 54).

### Rolling

**Rolling** means closing a position and opening a similar one with a different strike or expiry. It can extend a trade or adjust it, but rolling losing positions repeatedly to avoid taking a loss is a common way to turn small losses into large ones.

> **Practice:** For one strategy from this book, write down the entry conditions, maximum loss, sizing, profit target, loss limit and time rule.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Choosing a strategy before forming a view | Start with your view on direction, size and timing |
| Ignoring implied volatility | Check whether options are cheap or expensive |
| Sizing credit strategies by the credit | Size by maximum loss |
| Selling naked options | Use defined-risk spreads |
| Legging in one option at a time | Use multi-leg orders |
| Ignoring costs on four-leg strategies | Count spreads on every leg |
| Rolling losers indefinitely | Set a loss limit and respect it |
| Holding complex positions without scenario analysis | Model them before and during the trade |

### Strategy summary

| Strategy | Maximum loss | Maximum gain | Best when |
|---|---|---|---|
| Covered call | Large (owns the asset) | Capped | Steady or modestly rising |
| Protective put | Limited | Unlimited | Holding through risk |
| Collar | Limited | Capped | Protecting a holding cheaply |
| Debit spread | Debit paid | Capped | Directional view, lower cost |
| Credit spread | Width minus credit | Credit | Price stays on one side |
| Long straddle | Premium | Large | Big move, unknown direction |
| Iron condor | Width minus credit | Credit | Range-bound market |
| Butterfly | Debit paid | Capped | Precise price target |

### A four-week practice plan

1. **Week 1:** draw payoff diagrams for every strategy in this book.
2. **Week 2:** calculate maximum gain, loss and breakevens for each using current prices.
3. **Week 3:** paper trade two defined-risk strategies with written management rules.
4. **Week 4:** review the results and choose one strategy to study in depth.

> **Key idea:** Choose a strategy to fit your view on direction, size, timing and volatility. Know the maximum loss, size by it, manage with written rules and prefer defined-risk positions.

> **Practice:** Add a strategy table to your trading plan listing the options strategies you'll use, when, and with what management rules.
