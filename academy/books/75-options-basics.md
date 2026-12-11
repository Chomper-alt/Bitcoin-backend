# Options Basics

Futures and perpetuals (Books 73 and 74) give traders straightforward exposure: if the price rises, longs gain and shorts lose, in a straight line. **Options** are different. They give the buyer a right, not an obligation, which creates payoffs that bend: limited losses with open-ended gains, or steady small income with rare large losses. Options let traders express views not only on direction, but on how far and how fast a market will move, and on volatility itself. They're widely used in stocks, indices, currencies, commodities and, increasingly, crypto. They're also easy to misunderstand. This book explains calls and puts, the language of options, payoffs at expiry for buyers and sellers, what determines an option's price, intrinsic and time value, implied volatility, the difference between buying and selling options, how options are traded in crypto, and the most common mistakes beginners make.

## What an Option Is

### A right, not an obligation

An **option** is a contract giving its buyer the right, but not the obligation, to buy or sell an underlying asset at a set price, the **strike price**, on or before a set date, the **expiry**. The buyer pays a **premium** to the seller for this right.

### Why options exist

Options let people transfer specific risks. A farmer can protect against falling crop prices while keeping the benefit of rises; an investor can protect a portfolio against a crash; a company can cap the cost of a currency it needs to buy. On the other side, traders and institutions accept those risks in exchange for premiums.

### Calls and puts

| Option | Buyer's right | Buyer benefits when |
|---|---|---|
| Call | To buy at the strike price | The price rises above the strike |
| Put | To sell at the strike price | The price falls below the strike |

### Buyers and sellers

| Role | Pays or receives | Obligation | Maximum loss |
|---|---|---|---|
| Call buyer | Pays premium | None | The premium |
| Call seller (writer) | Receives premium | Must sell at the strike if exercised | Unlimited without protection |
| Put buyer | Pays premium | None | The premium |
| Put seller (writer) | Receives premium | Must buy at the strike if exercised | The strike minus the premium, if the price goes to zero |

### An everyday comparison

An option is like an insurance policy. A homeowner pays a premium for the right to claim if their house is damaged. If nothing happens, the premium is lost; if disaster strikes, the insurance pays out. A put option works in a similar way for an investor worried about a price fall.

> **Example:** BTC trades at $60,000. A trader buys a call with a strike of $65,000, expiring in 30 days, for a premium of $2,300. If BTC is at $72,000 at expiry, they can buy at $65,000 something worth $72,000, a gain of $7,000, or $4,700 after the premium. If BTC is below $65,000 at expiry, the call expires worthless and they lose the $2,300 premium, but nothing more.

### Exercise at expiry

At expiry, an in-the-money option has value equal to its intrinsic value. Many platforms exercise in-the-money options automatically, and cash-settled options simply pay the difference. Out-of-the-money options expire worthless, and the seller keeps the premium.

### Options compared with futures

| | Futures | Options (buyer) |
|---|---|---|
| Obligation | Both sides bound | Buyer has a right only |
| Upfront cost | Margin (collateral) | Premium (paid away) |
| Maximum loss | Large, beyond the margin | The premium |
| Payoff shape | Straight line | Bent: limited loss, open gain |

> **Key idea:** An option gives the buyer a right, not an obligation, in exchange for a premium. Calls benefit from rises; puts from falls. Buyers' risk is limited to the premium; sellers take on the obligation.

> **Practice:** In your own words, explain the difference between buying a call and buying the underlying asset.

## The Language of Options

### Key terms

| Term | Meaning |
|---|---|
| Underlying | The asset the option is based on |
| Strike price | The price at which the option can be exercised |
| Expiry | The date the option ends |
| Premium | The price of the option |
| Exercise | Using the right to buy or sell at the strike |
| Assignment | A seller being required to fulfil the obligation |
| Contract size | How much of the underlying one option covers |

### Option chains

Platforms show available options in an **option chain**: a table of strikes for each expiry, with calls on one side and puts on the other. Each row shows bid and ask prices, volume, open interest and implied volatility. Learning to read the chain is the first practical step in options trading.

### Moneyness

| Term | Call | Put |
|---|---|---|
| In the money (ITM) | Price above strike | Price below strike |
| At the money (ATM) | Price at or near strike | Price at or near strike |
| Out of the money (OTM) | Price below strike | Price above strike |

> **Example:** With BTC at $60,000, a $55,000 call is in the money, a $60,000 call is at the money, and a $65,000 call is out of the money. For puts, it's the other way round: a $65,000 put is in the money and a $55,000 put is out of the money.

### European and American options

| Style | When it can be exercised | Common in |
|---|---|---|
| European | Only at expiry | Index options, most crypto options |
| American | Any time before expiry | US single-stock options |

The names refer to the style, not where the options trade.

### Cash and physical settlement

Some options deliver the underlying when exercised; others pay the difference in cash. Most crypto options and index options are cash-settled, so no coins or shares change hands.

### Expiry cycles

Options are listed for several expiries at once, from days to more than a year. Short-dated options are cheap in money terms but decay quickly; long-dated options cost more but give a move time to develop. Most volume concentrates in the nearest monthly and quarterly expiries.

### Contract sizes

Stock options in the US usually cover 100 shares, so a premium quoted at $2 costs $200 per contract. Crypto options are often quoted per coin, sometimes in the coin itself. Always check the contract size and the currency of the premium (Book 73).

> **Practice:** With BTC at its current price, choose three call strikes and three put strikes and classify each as in, at or out of the money.

## Payoffs at Expiry

### The long call

| BTC at expiry | Value of $65,000 call | Profit after $2,300 premium |
|---|---|---|
| $55,000 | $0 | −$2,300 |
| $65,000 | $0 | −$2,300 |
| $67,300 | $2,300 | $0 (breakeven) |
| $72,000 | $7,000 | +$4,700 |
| $80,000 | $15,000 | +$12,700 |

**Breakeven for a call = strike + premium.**

### The long put

> **Example:** With BTC at $60,000, a trader buys a $55,000 put expiring in 30 days for $1,860. Their breakeven is $55,000 − $1,860 = $53,140.

| BTC at expiry | Value of $55,000 put | Profit after $1,860 premium |
|---|---|---|
| $65,000 | $0 | −$1,860 |
| $55,000 | $0 | −$1,860 |
| $53,140 | $1,860 | $0 (breakeven) |
| $48,000 | $7,000 | +$5,140 |
| $40,000 | $15,000 | +$13,140 |

**Breakeven for a put = strike − premium.**

### The short call and short put

The seller's payoff is the mirror image of the buyer's. The call seller in the first example keeps $2,300 if BTC stays below $65,000, but loses $4,700 at $72,000 and $12,700 at $80,000, with no upper limit. The put seller keeps $1,860 if BTC stays above $55,000, but loses heavily in a crash.

### Before expiry

These tables show values at expiry. Before expiry, options also carry time value, so their prices follow smoother curves that gradually converge on the expiry payoff. A trader who closes early gets the option's market price at that moment, not its expiry value.

### Shapes, not lines

| Position | Shape |
|---|---|
| Long call | Flat loss below the strike, rising gain above |
| Long put | Flat loss above the strike, rising gain below |
| Short call | Flat gain below the strike, rising loss above |
| Short put | Flat gain above the strike, rising loss below |

Drawing payoff diagrams is the best way to understand any options position.

> **Practice:** Draw payoff diagrams for a long call and a long put using the tables above, marking the strike, the premium and the breakeven.

## What Determines an Option's Price

### The main inputs

| Input | Effect on call price | Effect on put price |
|---|---|---|
| Underlying price rises | Up | Down |
| Higher strike | Down | Up |
| More time to expiry | Up | Up |
| Higher expected volatility | Up | Up |
| Higher interest rates | Slightly up | Slightly down |

### Time

More time gives the price more opportunity to move past the strike, so longer-dated options cost more. But the extra cost isn't proportional: an option with four times as long to expiry typically costs only about twice as much, other things equal.

### Volatility

Volatility is the single most important input after the price of the underlying itself. The more an asset is expected to move, the more valuable the right to benefit from a move. This is why crypto options are expensive compared with options on stock indices or currencies.

### Put–call parity

Calls, puts and the underlying are linked. For European options with the same strike and expiry, owning a call and selling a put behaves almost exactly like owning the underlying, apart from interest. This relationship, **put–call parity**, keeps call and put prices consistent; when it breaks, arbitrageurs step in.

### Pricing models

Traders use mathematical models, the best known being the **Black–Scholes model**, to estimate fair option prices from these inputs. You don't need to calculate the model by hand; every options platform does it. You do need to understand what moves prices.

> **Example:** With BTC at $60,000, 30 days to expiry and expected volatility of 60% a year, a model gives an at-the-money call a value of about $4,200. If expected volatility rose to 80%, the same call would be worth much more, even if BTC didn't move at all.

> **Practice:** On an options platform or calculator, price an at-the-money BTC call with 30 days to expiry. Then change the volatility input and the time to expiry, and note how the price changes.

## Intrinsic Value and Time Value

### Two parts of every premium

**Premium = intrinsic value + time value**

| Part | Meaning |
|---|---|
| Intrinsic value | What the option would be worth if exercised now; zero if out of the money |
| Time value | The extra amount paid for the chance of further favourable moves |

> **Example:** BTC is at $60,000. A $55,000 call costs $7,080. Its intrinsic value is $60,000 − $55,000 = $5,000, so its time value is $2,080. A $65,000 call costing $2,300 has no intrinsic value; its whole premium is time value.

### Time decay

Time value shrinks as expiry approaches and is zero at expiry. This **time decay** works against option buyers and in favour of sellers. It speeds up in the final weeks, especially for at-the-money options.

| Days to expiry | Typical time decay |
|---|---|
| 90 or more | Slow |
| 30 to 60 | Moderate |
| Under 30 | Fast |
| Final days | Very fast |

### Deep in-the-money options

Options deep in the money have mostly intrinsic value and little time value. They behave much like the underlying itself, moving almost dollar for dollar, but cost far less than buying it outright. Options far out of the money are the opposite: all time value and very sensitive to time decay.

### What decay means in practice

An option buyer needs the price to move far enough, and soon enough, to overcome decay. Being right about direction but wrong about timing can still lose money.

> **Example:** A trader buys the $65,000 call for $2,300. Three weeks later, BTC is at $63,000, up 5%, but with one week left, the call has fallen to about $1,300, assuming implied volatility is unchanged. The trader was right about the direction but has lost over 40% of the premium, because the move wasn't large or fast enough.

> **Practice:** For an option you're watching, calculate its intrinsic and time value each day for a week, and note how the time value changes.

## Implied Volatility

### The market's forecast

**Implied volatility (IV)** is the volatility that, when put into a pricing model, produces the option's market price. It's the market's estimate of future volatility, expressed as an annual percentage.

### Realised and implied

| Measure | Meaning |
|---|---|
| Realised (historical) volatility | How much the price actually moved in the past |
| Implied volatility | How much the options market expects it to move |

When implied volatility is well above realised, options are expensive relative to recent movement; when below, they're cheap.

### Converting IV to expected moves

A rough rule: divide annual IV by about 19 to estimate a typical one-day move, as there are about 365 days in crypto's year and the square root of 365 is about 19. For markets that trade around 252 days a year, divide by about 16 (Book 68).

> **Example:** BTC options show IV of 57%. A typical daily move is about 57 ÷ 19 = 3%. Over 30 days, the expected range is roughly 57% × √(30 ÷ 365), about 16%, up or down. These are rough, one-standard-deviation estimates; larger moves happen.

### Volatility around events

Implied volatility often rises before major scheduled events, such as central bank decisions, earnings or major network upgrades, and falls sharply afterwards, the **volatility crush** (Book 67). Option buyers can lose money even when the price moves, if the move is smaller than the market expected.

### Skew and the smile

Implied volatility usually differs from strike to strike. When plotted, it often forms a **smile** or a **skew**. In stock indices, downside puts usually carry higher IV, reflecting demand for crash protection. In crypto, the skew shifts with sentiment: calls sometimes command higher IV in strong rallies, puts in fearful periods.

### Crypto volatility indices

Crypto options markets publish volatility indices for BTC and ETH, similar to the VIX for stocks. They measure the implied volatility of 30-day options and are useful gauges of expected turbulence.

> **Practice:** Find the current 30-day implied volatility for BTC. Convert it into an expected daily and monthly move, and compare with BTC's actual moves over the past month.

## Buying Versus Selling Options

### The trade-off

| | Buying options | Selling options |
|---|---|---|
| Maximum loss | The premium | Large or unlimited |
| Probability of profit | Usually lower | Usually higher |
| Time decay | Works against you | Works for you |
| Volatility rising | Helps | Hurts |
| Typical results | Many small losses, occasional large gains | Many small gains, occasional large losses |

### The volatility risk premium

Over long periods, implied volatility has tended to be slightly higher than the volatility that actually followed, in many markets. This gap, the **volatility risk premium**, is the main reason option sellers earn steady income on average. It's compensation for bearing the risk of rare, violent moves.

### Neither is free money

Options are priced so that, on average, neither buyers nor sellers have an easy edge. Sellers win more often but suffer rare, large losses; buyers lose more often but occasionally win big. Over time, results depend on whether options were cheap or expensive when traded, and on risk management.

### The danger of selling

Selling options, especially uncovered calls or large puts, can produce steady income for months, followed by a single loss that wipes out years of gains. Many traders and funds have failed this way. Selling options without defined risk is not suitable for beginners.

### Liquidity and spreads

Options are often much less liquid than the underlying asset, with wider bid–ask spreads, especially for distant expiries and strikes far from the current price. Wide spreads are a real cost; use limit orders and favour liquid strikes and expiries.

### Defined-risk positions

Combining options, such as buying one option and selling another, can limit maximum losses for sellers and reduce costs for buyers. These **spreads** and other strategies are covered in Book 77.

> **Example:** Instead of buying the $65,000 call for $2,300, a trader buys it and sells a $75,000 call for $550. Their net cost falls to $1,750, but their maximum gain is capped at $10,000 − $1,750 = $8,250 if BTC is above $75,000 at expiry.

> **Practice:** List one situation where buying an option makes sense to you, and one where selling might, and the main risk of each.

## Options in Crypto

### Where crypto options trade

Crypto options are offered on several crypto-native exchanges, the largest of which handle most BTC and ETH options volume, and on regulated exchanges such as CME, where options on Bitcoin and Ether futures trade. Access depends on where you live (Book 72).

### Common features

| Feature | Typical crypto options |
|---|---|
| Style | European |
| Settlement | Cash |
| Premium | Often quoted in the coin, such as BTC |
| Expiries | Daily, weekly, monthly and quarterly |
| Underlyings | Mainly BTC and ETH |

### Premium in coin

When premiums are quoted in BTC, a call costing 0.04 BTC costs $2,400 with BTC at $60,000. Profits and losses are also in BTC, so their dollar value changes with BTC's price. Check whether your platform quotes in coin or dollars.

### Expiry timing

Crypto options on the largest venues commonly expire at a fixed time of day, often 08:00 UTC, against an index price. Know the exact expiry time and settlement index for your platform, especially for short-dated options.

### Large expiries

Monthly and quarterly expiries can involve billions of dollars of open options. Some traders watch the **max pain** price, the strike where option buyers would lose most, believing prices drift towards it before expiry. The evidence for this is mixed; treat it as a curiosity rather than a strategy.

### Options data as sentiment

| Data | What it suggests |
|---|---|
| Put/call ratio | More puts than calls suggests hedging or bearishness |
| Skew | Puts priced higher than calls suggests demand for downside protection |
| Implied volatility | Expected turbulence |
| Open interest by strike | Where large positions sit |

These are useful context for any crypto trader, even one who never trades options (Book 76).

> **Practice:** Find the next large BTC options expiry, its total open interest and the strikes with the most open interest.

## Practical Uses of Options

### Directional trades with limited risk

Buying calls or puts lets traders take directional positions where the maximum loss is known in advance, with no liquidation risk. The cost is the premium and the effect of time decay.

### Protection

Buying puts can protect a portfolio against large falls, like insurance (Book 78).

> **Example:** A trader holds 1 BTC at $60,000 and is worried about a crash over the next month. They buy a $55,000 put for $1,860. If BTC falls to $45,000, the put is worth $10,000, offsetting much of the $15,000 fall in their holding. Their worst-case value at expiry is about $55,000 − $1,860 = $53,140. If BTC rises, they lose only the premium.

### Volatility trades

Options also let traders take positions on volatility itself. Buying both a call and a put at the same strike, a **straddle**, profits from a large move in either direction. Selling one profits if the market stays quiet. These are covered in Book 77.

### Income

Selling covered calls, calls against coins or shares already owned, generates income in exchange for capping upside. It's a common strategy, but the holder still bears the full downside of the asset (Book 77).

### Know what you're paying for

Before buying any option, write down three things: the move you expect, the time you expect it to take and the breakeven price. If the breakeven is unlikely to be reached before expiry, the trade doesn't make sense.

### Sizing options positions

Because an option buyer's maximum loss is the premium, size by premium at risk. If you risk 1% per trade, spend no more than 1% on the premium, unless you plan to exit early at a defined loss. Don't size by the number of contracts or the notional value.

### Options and leverage

A small premium can control exposure to a large amount of the underlying, so options are leveraged. Unlike perpetuals, a bought option can't be liquidated, but it can lose its entire value. Size by the premium you can afford to lose.

### Exiting before expiry

Most options traders close positions before expiry rather than holding to the end. Selling an option recovers its remaining time value, which is lost if it's held to expiry and finishes out of the money.

> **Practice:** For a $10,000 account risking 1% per trade, calculate how many $65,000 BTC calls at $2,300 per coin you could buy, and what fraction of a coin that represents.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Buying cheap, far out-of-the-money options as lottery tickets | Understand the low probability of payoff |
| Ignoring time decay | Allow enough time for the move |
| Buying before events without considering IV | Expect volatility crush |
| Selling options without defined risk | Use spreads, and size for worst cases |
| Sizing by contracts instead of premium at risk | Size by maximum loss |
| Confusing premium in coin and in dollars | Check the quote currency |
| Holding everything to expiry | Plan exits in advance |
| Trading options before understanding payoffs | Draw the diagram first |

### What to remember

1. Calls give the right to buy; puts the right to sell.
2. Buyers risk the premium; sellers take on obligations.
3. Premium is intrinsic value plus time value.
4. Time decay hurts buyers and helps sellers.
5. Implied volatility measures how expensive options are.
6. Options data is useful sentiment context for every trader.

### A four-week practice plan

1. **Week 1:** learn the terms and draw payoff diagrams for the four basic positions.
2. **Week 2:** use an options calculator to see how price, time and volatility affect premiums.
3. **Week 3:** track BTC implied volatility, put/call ratio and skew daily.
4. **Week 4:** paper trade three long call or put positions with defined risk and review the results.

> **Key idea:** Options let you trade direction, timing and volatility with payoffs that bend. Know your breakeven, respect time decay and implied volatility, size by maximum loss, and avoid undefined-risk selling until you're experienced.

> **Practice:** Add an options section to your trading plan covering when you'd use them, how you'd size them and which positions you'll avoid.
