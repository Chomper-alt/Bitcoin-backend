# Position Sizing Methods

Two traders can take exactly the same trades, with the same entries, stops and exits, and end the year with completely different results. One finishes with steady growth; the other has blown up the account. The only difference is how much each risked on every trade. Position sizing decides how much of your account is at stake on each idea, and it does more to decide whether you survive than any entry signal. Book 7 introduced the basic rule of risking a small, fixed percentage per trade. This first book of the Risk and Money Management track goes much deeper: the exact formula and how to use it in spot, futures and leveraged trading, the main sizing methods and their trade-offs, how to include fees and slippage, how to size when scaling in, and when to reduce your size.

## Why Size Matters More Than Entries

### The same trades, different sizes

> **Example:** Two traders follow the same strategy for 50 trades. It wins 40% of the time, with winners averaging +2R and losers −1R: an expectancy of (0.40 × 2) − (0.60 × 1) = +0.2R per trade. Trader A risks 1% per trade. Trader B risks 10%. The strategy starts with six losses in a row, which happens to every strategy eventually. Trader A is down about 5.9%. Trader B is down 1 − 0.9⁶ = about 47%, and needs a gain of almost 90% just to get back to the start.

The strategy was the same. The edge was the same. Only the size was different, and for Trader B, a normal losing streak became a disaster.

### Size controls survival

A trading edge only shows itself over many trades. Position sizing's first job is to make sure you're still trading when the edge appears. Its second job is to let the account grow when the edge does work.

### Why losses are harder to recover

| Loss | Gain needed to recover |
|---|---|
| 5% | 5.3% |
| 10% | 11.1% |
| 20% | 25% |
| 30% | 42.9% |
| 50% | 100% |
| 75% | 300% |

Small losses are easy to recover from. Large ones aren't, because the recovery has to happen on a smaller account. Sizing keeps losses in the top half of this table.

### What sizing can and can't do

Sizing can't turn a losing strategy into a winning one. A strategy with negative expectancy loses money at any size; smaller size just makes it lose more slowly. What sizing can do is let a positive-expectancy strategy survive its bad periods and grow during its good ones.

> **Key idea:** Your entry decides whether a trade might work. Your size decides what happens to your account when it doesn't.

> **Practice:** Using the recovery table, calculate how many consecutive losses at 1%, 2%, 5% and 10% risk per trade would take an account down 20%.

## The Core Formula

Every sizing method in this book uses the same calculation in the end:

**Position size = risk amount ÷ risk per unit**

- **Risk amount:** how much money you're prepared to lose if the stop is hit.
- **Risk per unit:** the distance from entry to stop, in price, for one unit of what you're buying (one BTC, one ETH, one contract).

### Worked examples

> **Example:** A $10,000 practice account risks 1% per trade: $100.
> - BTC long at 60,000 with a stop at 58,800. Risk per BTC: 1,200. Size: $100 ÷ 1,200 = 0.0833 BTC, worth $5,000.
> - ETH long at 3,000 with a stop at 2,910. Risk per ETH: 90. Size: $100 ÷ 90 = 1.11 ETH, worth $3,333.
> - SOL short at 150 with a stop at 156. Risk per SOL: 6. Size: $100 ÷ 6 = 16.7 SOL, worth $2,500.

Each position has a different value, but each loses the same $100 if its stop is hit.

### Position value is not risk

A common beginner mistake is thinking a $5,000 position "risks $5,000". It doesn't, if there's a stop: it risks the distance to the stop. Equally, a $1,000 position with no stop risks the full $1,000 in principle. Always think in terms of what you lose at the stop, not the size of the position.

### The stop comes first

The order of decisions matters:

1. Find the stop from the chart: where the trade is wrong (Book 42).
2. Decide the risk amount from your account and rules.
3. Calculate the size.

Never choose the size first and then place the stop wherever the size allows. That puts the stop in an arbitrary place the market doesn't care about.

### Pairs quoted in another currency

Some pairs are priced in something other than dollars, such as ETH priced in BTC. The formula still works, but the risk per unit is in the quote currency. Convert it to your account currency before dividing.

> **Example:** ETH/BTC is at 0.0500 with a stop at 0.0485, a risk of 0.0015 BTC per ETH. With BTC at 60,000, that's 0.0015 × 60,000 = $90 per ETH. With a $100 risk limit, the size is $100 ÷ 90 = 1.11 ETH. Remember that the dollar risk also changes if BTC's price moves while the trade is open.

### Rounding

Exchanges allow only certain minimum sizes and steps, such as 0.001 BTC. Always round the size **down** to the nearest allowed step, so the actual risk is a little below your limit rather than above it.

> **Practice:** For three trades on your practice chart, mark the entry and stop, then calculate the position size and position value for a 1% risk on your practice account balance.

## Fixed Fractional Sizing

**Fixed fractional** sizing risks the same percentage of the current account on every trade. It's the method most professional traders use, and the default throughout this academy.

### How it works

| Account balance | Risk at 1% |
|---|---|
| $10,000 | $100 |
| $12,000 | $120 |
| $8,000 | $80 |

As the account grows, the risk amount grows with it. As the account falls, the risk amount shrinks.

### Why it protects you

Because each loss is a percentage of a smaller account, losing streaks slow down automatically. Ten losses in a row at 1% fixed fractional leaves 0.99¹⁰ = about 90.4% of the account, a drawdown of 9.6%. The same ten losses at a fixed $100 on a $10,000 account would lose 10%. The difference grows with larger risks and longer streaks: at 5% fixed fractional, ten losses leave about 59.9%, while at a fixed $500 they'd leave 50%.

### Why it grows the account

When the strategy works, larger risk amounts on a larger account compound the gains. Over hundreds of trades, compounding matters a great deal.

### It never reaches zero, but that's no comfort

In theory, fixed fractional sizing can never lose the whole account, because each loss is a fraction of what's left. In practice, an account that has fallen 60% or 70% is effectively lost, both financially and psychologically. The protection comes from keeping the fraction small, not from the method alone.

### Choosing the percentage

| Risk per trade | Typical use |
|---|---|
| 0.25%–0.5% | New strategies, high-frequency trading, drawdowns, counter-trend trades |
| 0.5%–1% | Most traders with tested strategies |
| 1%–2% | Experienced traders with long track records and low-frequency strategies |
| Above 2% | Rarely sensible; losing streaks become very damaging |

Book 46 covers the mathematics of choosing the "best" fraction. In practice, most traders should choose a percentage at which their longest expected losing streak (Book 40) causes a drawdown they could tolerate without changing their behaviour.

### When to update the balance

Some traders recalculate the risk amount before every trade. Others update it weekly or monthly, which keeps the numbers simple and stops a single big win from raising the next trade's risk too quickly. Either works; choose one and use it consistently.

> **Practice:** Calculate what ten consecutive losses would do to a $10,000 account at 0.5%, 1% and 2% fixed fractional risk. Decide which drawdown you could tolerate.

## Fixed Dollar and Fixed Units

Two simpler methods are common among beginners. Knowing their weaknesses explains why fixed fractional is preferred.

### Fixed dollar risk

The trader risks the same amount of money on every trade, such as $100, whatever the account balance.

- **Advantage:** simple, easy to understand, and the risk amount doesn't change after each trade.
- **Disadvantage:** as the account falls, the same $100 becomes a larger percentage. A $10,000 account that falls to $6,000 is now risking 1.7% per trade, just when caution matters most.

Fixed dollar risk works reasonably over short periods if it's reviewed regularly, for example resetting the amount to 1% of the balance each month.

### Fixed units

The trader always buys the same quantity, such as 0.1 BTC or 10 SOL, regardless of the stop.

> **Example:** A trader always buys 0.1 BTC. On one trade, the stop is 500 below entry: the risk is 0.1 × 500 = $50. On the next, the stop is 2,000 below: the risk is $200. The second trade risks four times as much as the first, not because the trader judged it better, but because its stop happened to be further away.

Fixed units let the stop distance decide the risk, which is backwards. A wide-stop trade risks much more, and wide stops are common in volatile conditions, exactly when losses can come quickly.

### Fixed position value

Some traders always use the same position value, such as $2,000 per trade. This has the same problem as fixed units: the risk depends on the stop distance. It's acceptable only for long-term investing without stops, which isn't the subject of this book.

### Comparing the methods

| Method | Risk per trade | Adjusts to account size? | Main weakness |
|---|---|---|---|
| Fixed fractional | Same percentage | Yes | Slightly more calculation |
| Fixed dollar | Same money | No, unless reset | Risk rises as a percentage in drawdowns |
| Fixed units | Varies with the stop | No | Risk set by stop distance |
| Fixed position value | Varies with the stop | No | Risk set by stop distance |

> **Practice:** Look at your last ten practice trades. Calculate what each would have risked under fixed units of your usual size, and compare with a fixed 1% risk.

## Volatility-Based Sizing

Volatility-based sizing uses a measure of how much a market usually moves, such as the ATR (Book 19), to set the stop and therefore the size.

### ATR stops and size

The simplest version sets the stop at a multiple of the ATR and applies the core formula:

> **Example:** A $10,000 practice account risks 1% ($100), with stops at two ATRs.
> - BTC at 60,000, ATR 1,500. Stop distance: 3,000. Size: $100 ÷ 3,000 = 0.0333 BTC, worth $2,000.
> - SOL at 150, ATR 7. Stop distance: 14. Size: $100 ÷ 14 = 7.14 SOL, worth $1,071.
>
> SOL is more volatile compared with its price, so it gets a smaller position. Each trade still risks $100.

### Volatility targeting

Some traders size positions so that each one is expected to move the account by a similar amount on a typical day, even without a stop close by. This is common for longer-term and portfolio strategies:

**Position value = (account × target daily move %) ÷ ATR %**

Here, the ATR % is the daily ATR as a percentage of price.

> **Example:** A trader wants each position to move a $10,000 account by about 0.5% ($50) on an average day. BTC's ATR is 2.5% of its price: position value = $50 ÷ 0.025 = $2,000. SOL's ATR is 4.7%: position value = $50 ÷ 0.047 = about $1,064. Both positions are expected to swing the account by about $50 a day.

### When volatility changes

As volatility rises, ATR-based stops widen and positions shrink. As it falls, stops tighten and positions grow. This automatically reduces exposure in wild markets and increases it in calm ones. One caution: very low volatility often comes before a large move (Book 19), so some traders set a maximum position size so that an unusually quiet period doesn't produce an unusually large position.

### Advantages and limitations

| Advantage | Limitation |
|---|---|
| Positions fit each market's normal movement | The ATR looks backwards and can change suddenly |
| Exposure falls automatically in volatile periods | Very quiet periods can create large positions |
| Makes markets with different volatility comparable | Stops may not sit at meaningful chart levels |

Book 42 shows how to combine ATR distances with structure-based stops, so the stop is both a sensible distance and in a meaningful place.

> **Practice:** Calculate the ATR-based size for BTC, ETH and one other market at two ATRs, using today's ATR values and your practice account. Then recalculate with the ATR values from a month ago and compare.

## Sizing With Leverage and Futures

Many crypto traders use perpetual futures and leverage. Leverage changes how much margin you need, but if you size correctly, it doesn't change how much you risk.

### Margin is not risk

On a futures exchange, the **margin** is the amount of your account locked to hold the position. With 5× leverage, a $10,000 position needs $2,000 of margin. But if your stop is set correctly, your risk is still the distance to the stop multiplied by the position size, exactly as in spot trading.

> **Example:** A trader with $10,000 risks 1% ($100) on a BTC long at 60,000 with a stop at 59,400. Risk per BTC: 600. Size: $100 ÷ 600 = 0.1667 BTC, worth $10,000, the entire account. On spot, this needs the whole account. On futures at 5× leverage, it needs $2,000 of margin. Either way, the stop loses $100.

### Leverage moves the liquidation price

Leverage matters because of **liquidation**: if the position loses most of its margin, the exchange closes it. The higher the leverage, the closer the liquidation price is to the entry. The exact level depends on the exchange's rules and maintenance margin, but as a rough guide:

| Leverage | Approximate move to liquidation |
|---|---|
| 2× | About 45%–50% |
| 5× | About 18%–20% |
| 20× | About 4%–5% |
| 50× | About 1.5%–2% |
| 100× | About 0.5%–1% |

### The rule: liquidation beyond the stop

Your liquidation price must always be well beyond your stop. If it isn't, the exchange closes your position before your stop does, often with extra fees.

> **Example:** For the BTC trade above, the stop is 1% below entry. At 5× leverage, liquidation is around 48,600, far beyond the stop: safe. At 100× leverage, liquidation might be around 59,700, before the stop at 59,400. The trader would be liquidated by a normal fluctuation that the stop was designed to tolerate.

### Use only the leverage you need

Use the lowest leverage that lets you hold the position your size calculation gives. Extra leverage adds no profit to a correctly sized trade; it only brings liquidation closer and makes it easier to take too large a position by mistake (Book 47).

### Contract sizes

Some futures are quoted in contracts rather than coins, with each contract worth a set amount, such as $100 or 0.001 BTC. Convert your calculated size into contracts and round down.

> **Practice:** For one planned trade, calculate the size from your stop, then the margin needed at 2×, 5× and 10× leverage. Check your platform's liquidation estimate at each level and confirm that it's beyond your stop.

## Fees, Slippage and Gaps in the Size

The core formula assumes you exit exactly at your stop with no costs. Real trades don't.

### Include costs in the risk per unit

> **Example:** A BTC long at 60,000 with a stop at 58,800 has a risk of 1,200 per BTC. With a 0.1% fee on entry (60) and on exit (about 59), costs are about 119 per BTC. An estimate of 50 for slippage at the stop raises the total risk to about 1,369 per BTC. With a $100 risk limit, the size becomes $100 ÷ 1,369 = 0.073 BTC instead of 0.0833. Without that adjustment, a stopped-out trade would lose about $114, not $100.

For short-term trades with tight stops, costs can be a large part of the risk. For a scalper with a stop of 0.3%, fees of 0.2% for the round trip add two-thirds to the risk (Book 31).

### Funding

Holding perpetual futures for days or weeks adds funding payments (Book 33). For long holding periods, estimate the funding and include it, or reduce the size slightly.

### Gaps and fast markets

Stops aren't guaranteed. In fast markets, after news or across a weekend move, a stop can fill far beyond its level (Book 36). You can't size precisely for every gap, but you can:

- size slightly below your limit when trading through known events;
- limit total open risk, so that several bad fills at once remain survivable;
- avoid holding large positions through scheduled high-impact events (Book 35).

### Total open risk

Fixed fractional sizing limits each trade. A separate limit should cap all open trades together, for example 3% to 5% of the account, especially when the positions are correlated (Book 45). Five 1% positions in coins that tend to fall together are closer to one 5% position than to five separate risks.

> **Practice:** Recalculate the size for your last three practice trades, including fees and a slippage estimate. Record how much the size changed.

## Scaling In and Scaling Out

Some traders enter a position in parts rather than all at once. The total risk must still fit your limit.

### Planning a scaled entry

Decide the total risk first, then divide it across the entries, each with the same stop.

> **Example:** A trader plans a BTC long with a stop at 58,800 and a total risk of $100. They want two equal parts: one at 60,000 (risk 1,200 per BTC) and one at 59,400 (risk 600 per BTC). With each part of size x: (x × 1,200) + (x × 600) = $100, so x = 0.0556 BTC. If both fill, the total is 0.111 BTC and the risk is $100. If only the first fills, the risk is $66.70.

### Adding to winners

Adding to a position that's already in profit, called **pyramiding**, is different from averaging down. It's done only after the stop on the first part has moved to reduce or remove its risk, so the total risk doesn't exceed the original limit. Book 43 shows how.

### Never average down without a plan

Adding to a losing position without a planned stop and total risk is how small losses become large ones (Book 30). If a second entry is part of the plan, it's sized in advance as above. If it isn't, don't add.

### Scaling out

Taking partial profits reduces the position as the trade moves in your favour (Book 43). Once part is closed and the stop has moved, the remaining risk is lower, which can free room under your total risk limit for a new trade.

> **Practice:** Plan a three-part scaled entry for a trade on your practice chart. Calculate the size of each part so that the total risk is 1% if all three fill, and the risk if only the first or first two fill.

## Adjusting Size: Drawdowns, Setups and Conditions

Fixed fractional sizing is a baseline. Many traders adjust it, within strict rules, for their circumstances.

### Reduce size in drawdowns

A common rule is to cut risk when the account falls a set amount from its peak:

| Drawdown from peak | Risk per trade |
|---|---|
| Less than 5% | 1% (normal) |
| 5%–10% | 0.5% |
| More than 10% | 0.25%, and review the strategy |

Restore normal risk once the account recovers to a set level, such as halfway back to the peak or a new high. Reducing size in a drawdown slows losses during the periods when something may be wrong with the strategy, the market or your execution (Book 44).

### Never increase size to win back losses

Increasing size after losses, hoping to recover quickly, is the opposite of this rule and one of the most dangerous habits in trading. A losing streak plus larger size is how accounts are destroyed.

### Graded setups

Some traders risk more on their best setups and less on weaker ones, for example 1% on a setup that meets every rule and 0.5% on one that meets most. This can work if the grades are defined in writing before the trade and their results are tracked separately. If your journal shows the "best" setups don't actually perform better, use one size for everything.

### Conditions

Many traders reduce size:

- in very volatile markets, beyond what ATR sizing already does;
- during holiday periods and around major events (Books 35 and 39);
- when trading a new strategy or market for the first time;
- when tired, ill or emotionally stretched (Book 8).

> **Example:** A trader's account peaks at $11,000 and falls to $10,300, a 6.4% drawdown. Their rule cuts risk to 0.5%: $51.50 per trade instead of $103. Over the next eight trades, they lose four and win four at an average of +2R, a net gain of 4R, and the account rises to about $10,500. At normal size, the same results would have helped more, but if the losing streak had continued, the reduced size would have limited the damage. The rule trades a little recovery speed for a lot of protection.

> **Practice:** Write a drawdown rule for your trading plan, including the levels at which you reduce risk and the level at which you restore it.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Choosing size first, stop second | Stop from the chart, then size from the stop |
| Confusing position value with risk | Risk is the distance to the stop times the size |
| Fixed units or fixed position value | Use fixed fractional risk |
| Ignoring fees and slippage | Include them in the risk per unit |
| Liquidation before the stop | Use the lowest leverage that holds the position |
| No limit on total open risk | Cap all open trades together |
| Increasing size after losses | Reduce size in drawdowns |
| Rounding size up | Always round down |

### Your sizing checklist

1. Where is the stop, from the chart?
2. What's my risk amount, from my account and drawdown rule?
3. What's the risk per unit, including fees and slippage?
4. What's the size, rounded down?
5. Is the liquidation price well beyond the stop?
6. Does this trade keep total open risk within my limit?

### A four-week practice plan

1. **Week 1:** build a simple sizing calculator in a spreadsheet: account balance, risk percentage, entry, stop, fees and slippage in; size, position value and margin out.
2. **Week 2:** use it for every practice trade, and record the planned and actual loss on every stopped-out trade.
3. **Week 3:** add a total open risk limit and a drawdown rule, and follow both.
4. **Week 4:** review the gap between planned and actual losses, and adjust your slippage estimate if needed.

> **Key idea:** Size every trade from its stop, risk a small fixed fraction of the account, include the costs, cap the total, and cut size when things go wrong. That routine is what keeps you in the game long enough for an edge to work.

> **Practice:** Add your sizing method, risk percentage, total risk limit and drawdown rule to your written trading plan.
