# Leverage Without Ruin

Leverage lets you control a position larger than your account. Used carefully, it's just a tool: it lets you hold the position your size calculation requires without locking up your whole balance, and it makes short selling and hedging possible. Used carelessly, it's the fastest way to lose an account in crypto. Exchanges advertise 50×, 100× or more, and every year, many traders discover that a normal market wobble can wipe out a highly leveraged position in minutes. This book explains exactly how leverage, margin and liquidation work, the difference between isolated and cross margin, why **effective leverage** is the number that matters, how to size leveraged trades so that leverage never adds risk, what holding costs do to leveraged positions, how leverage destroys accounts, and how to set leverage limits in your trading plan.

## What Leverage Is

### Position size and account size

**Leverage** is the ratio of the size of your position to the money backing it.

**Leverage = position value ÷ money backing it**

> **Example:** A trader with a $10,000 account opens a BTC position worth $30,000. Their leverage on the whole account is $30,000 ÷ $10,000 = 3×. A 1% move in BTC changes the position's value by $300, which is 3% of the account.

### Leverage magnifies both directions

| BTC move | Effect on a 1× position | Effect on a 3× position | Effect on a 10× position |
|---|---|---|---|
| +5% | +5% of account | +15% | +50% |
| −5% | −5% | −15% | −50% |
| −10% | −10% | −30% | −100% |

At 10× leverage across the whole account, a 10% fall in BTC, which happens many times a year, wipes out everything.

### Losses are measured against the account

The percentage that matters is always the change in your whole account, not the change in the position. A position that falls 3% sounds small; if your effective leverage is 5×, that's a 15% loss on the account. Thinking in account terms keeps leverage honest.

### Where leverage comes from

On spot markets, you can only buy with the money you have, so your leverage is at most 1×. Leverage comes from:

- **perpetual futures and other futures contracts**, where you post margin rather than paying the full value (Book 33);
- **margin trading**, where an exchange lends you money or coins;
- **leveraged tokens and other products** that build leverage in.

### Two kinds of leverage

| Kind | Meaning |
|---|---|
| Exchange leverage setting | The number you choose on the platform: how much margin each position needs |
| Effective leverage | Total position value across all positions ÷ total account value |

They're often confused, and the difference is the subject of a later chapter. In short: the exchange setting controls margin and liquidation; your effective leverage controls how much the whole account moves with the market.

> **Key idea:** Leverage doesn't change what a trade can make or lose per unit. It changes how large a position you can hold, and therefore how much each market move affects your whole account.

> **Practice:** For your current or most recent practice positions, calculate the total position value and divide by your account value to find your effective leverage.

## Margin, Maintenance and Liquidation

### Initial margin

The **initial margin** is the money you must post to open a leveraged position. At 10× leverage, the initial margin is 10% of the position's value; at 5×, 20%.

### Maintenance margin

The **maintenance margin** is the minimum amount the position must keep. It's usually a small percentage of the position value, often around 0.5% for large coins on major exchanges, rising for larger positions and smaller coins. If losses reduce the margin below this level, the exchange closes the position.

### Liquidation

**Liquidation** is the forced closing of a position when its margin falls below the maintenance level. The exchange closes it at market, and the margin is usually lost. Some exchanges also charge a liquidation fee.

### An approximate liquidation price

For an isolated position, ignoring fees, a useful approximation is:

**Long liquidation ≈ entry × (1 − 1 ÷ leverage + maintenance margin rate)**

**Short liquidation ≈ entry × (1 + 1 ÷ leverage − maintenance margin rate)**

> **Example:** A BTC long at 60,000 with 10× leverage and a maintenance margin rate of 0.5% has an approximate liquidation price of 60,000 × (1 − 0.1 + 0.005) = 54,300, about 9.5% below entry. A short at the same price and leverage liquidates at about 60,000 × (1 + 0.1 − 0.005) = 65,700.

Exchanges show the exact liquidation price for every position. Always check it, because fees, funding and the exchange's own rules move it.

### Partial liquidation

Some exchanges don't close a large position all at once. Instead, they reduce it in steps, closing part of it each time the margin falls below the required level. This can leave you with a smaller position at a worse price than you expected. Check how your platform handles liquidation before you trade with leverage.

### Mark price

Most futures exchanges liquidate based on a **mark price**, a fair price calculated from several sources, rather than the exchange's own last trade (Book 42). This reduces, but doesn't remove, the risk of liquidation from a brief spike on one exchange.

### What happens after liquidation

If a liquidated position can't be closed at a price that covers its losses, the exchange's **insurance fund** usually absorbs the difference. On some exchanges, if the insurance fund isn't enough, profitable traders on the other side may have their positions automatically reduced, called **auto-deleveraging**. These are rare, but they're reminders that leveraged markets have unusual risks.

> **Practice:** Open the Futures side of practice trading and choose BTC. Record the liquidation price the order ticket shows for a long at 2×, 5× and 10× leverage (practice futures stop at 10×), and calculate each as a percentage from entry.

## Isolated and Cross Margin

Futures exchanges usually offer two ways to hold margin.

### Isolated margin

With **isolated margin**, each position has its own margin. If it's liquidated, you lose that margin and nothing more. The rest of your account is untouched.

### Cross margin

With **cross margin**, all positions share the account's available balance as margin. A losing position can draw on the whole balance to avoid liquidation. That pushes the liquidation price much further away, but if it is reached, the whole balance is at risk.

### A comparison

> **Example:** A trader has $10,000 and opens a BTC long worth $30,000 (0.5 BTC) at 60,000.
> - **Isolated, 10×:** margin of $3,000. Liquidation is around 54,300. If reached, the trader loses about $3,000, and the other $7,000 is safe.
> - **Cross:** the whole $10,000 supports the position. With a maintenance margin of about $150, liquidation comes after a loss of about $9,850: a fall of about 19,700, to roughly 40,300. If reached, almost the whole account is gone.

### Which to use

| | Isolated | Cross |
|---|---|---|
| Liquidation distance | Closer | Further away |
| Maximum loss if liquidated | The position's margin | Potentially the whole account |
| Several positions | Each separate | Gains in one support losses in another |
| Main danger | Liquidation by a normal wick at high leverage | One bad position taking the whole account |

Neither replaces a stop. With either, the stop should close the position long before liquidation. Many traders prefer isolated margin with modest leverage, so that a mistake, such as a forgotten stop, can only cost one position's margin. Others prefer cross margin with low overall leverage, so that liquidation is extremely distant. What matters most is that the plan is deliberate and the stop is always in place.

> **Practice:** Practice futures use isolated margin. Note the liquidation price the order ticket shows for a 5× long and how much of your account it puts at risk, then work out by hand how cross margin would change both.

## Effective Leverage: The Number That Matters

### The exchange setting can mislead

A trader using 20× leverage on a small position might have a low effective leverage for the account. A trader using 3× on several large positions might have a high one. The exchange setting tells you about margin and liquidation; it doesn't tell you how exposed your account is.

**Effective leverage = total value of all open positions ÷ account value**

### A worked portfolio

> **Example:** A trader with $10,000 holds:
> - BTC long, $12,000
> - ETH long, $8,000
> - SOL long, $5,000
>
> Total position value: $25,000. Effective leverage: 2.5×. If the crypto market falls 10%, the portfolio loses about $2,500, 25% of the account, before allowing for coins that fall more than BTC (Book 45). The exchange settings for these positions might have been 5× or 10×, but the number that describes the account's exposure is 2.5×.

### Effective leverage and stops

Effective leverage describes what a market move does to the account if positions aren't closed. Stops limit the loss on each trade (Book 42). So why does effective leverage matter if you use stops? Because:

- stops can slip in fast markets and gaps (Book 36);
- correlated positions can all hit their stops together (Book 45);
- a missing or mistaken stop on a large position can cause a large loss.

Low effective leverage is a second layer of protection beneath your stops.

### Effective leverage drifts

Effective leverage changes as prices move. If your longs rise 20% while your account rises less, because of losses elsewhere or costs, your effective leverage increases without you opening anything new. In a falling market, the opposite happens to the account but not always to the positions. Recalculate it regularly, not just when you open a trade.

### Long and short together

For a portfolio with long and short positions, effective leverage can be measured two ways:

| Measure | Calculation | Shows |
|---|---|---|
| Gross | Longs + shorts | Total exposure to things going wrong |
| Net | Longs − shorts | Exposure to the market's general direction |

A portfolio with $20,000 of longs and $15,000 of shorts on a $10,000 account has a gross leverage of 3.5× and a net leverage of 0.5×. It's not very exposed to a general market move, but it's still exposed to the longs and shorts behaving differently from what's expected.

> **Practice:** Calculate the gross and net effective leverage of your current or recent practice positions. Then calculate the loss on the whole account if the crypto market fell 15% and every position fell with it.

## Sizing Leveraged Trades

The safest way to use leverage is to make it an afterthought: size the trade from the stop, then choose the lowest leverage that lets you hold it.

### The steps

1. **Stop:** find where the trade is wrong (Book 42).
2. **Size:** calculate the position from the risk amount and the stop distance (Book 41).
3. **Leverage:** choose the lowest setting that gives enough margin for the position.
4. **Check:** confirm the liquidation price is well beyond the stop.

### A worked example

> **Example:** A trader with $10,000 risks 1% ($100) on a BTC long at 60,000 with a stop at 59,100. Risk per BTC: 900. Size: $100 ÷ 900 = 0.111 BTC, worth $6,667.
> - At 2× leverage, margin is $3,333. Liquidation is far below the stop, around 30,300.
> - At 10× leverage, margin is $667. Liquidation is around 54,300, still well beyond the stop at 59,100.
> - At 50× leverage, margin is $133. Liquidation is around 59,100, at the stop. A slightly worse fill, or a wick, would liquidate the position before the stop could close it.
>
> The risk at the stop is $100 in every case. The only thing leverage changed was how much margin was locked, and how close liquidation came.

### The liquidation buffer rule

A practical rule: the liquidation price should be at least twice as far from entry as the stop. For a stop 1.5% from entry, liquidation should be at least 3% away, which limits leverage to about 28× at most, and much less is wiser. For a stop 5% away, liquidation should be at least 10% away, which limits leverage to about 9×.

### Shorts work the same way

For a short, the stop sits above entry and liquidation sits further above. The same steps and the same buffer rule apply. Remember that crypto rallies can be very fast, especially in short squeezes, so short positions often deserve a larger buffer than longs (Book 38).

### Leverage as a tool, not a target

With sizing from the stop, higher leverage never makes a trade more profitable. It only frees margin. Freed margin is useful if you have several positions or want to keep funds elsewhere; it's dangerous if it tempts you to open larger or more positions than your risk limits allow.

> **Practice:** For three planned trades, calculate the size from the stop, then the leverage at which liquidation would be exactly twice the stop distance from entry. Use a lower setting than that.

## Funding, Fees and the Cost of Holding

Leverage makes holding costs larger compared with your account, because costs are charged on the full position value, not on the margin.

### Funding on perpetual futures

**Funding** is paid between longs and shorts on perpetual futures, typically every eight hours, to keep the futures price close to the spot price (Book 33). It's charged on the position value.

> **Example:** A trader holds a $30,000 BTC long on a $10,000 account. Funding is 0.01% every eight hours, a common baseline: 0.03% a day, which is $9 a day, or about $270 a month, 2.7% of the account. In a strongly bullish period, funding might rise to 0.05% every eight hours: $45 a day, or about $1,350 a month, 13.5% of the account. The position has to rise just to cover the cost of holding it.

### Funding can pay you

When funding is positive, longs pay shorts; when it's negative, shorts pay longs. Holding a position on the receiving side earns funding. That can help a trade, but it shouldn't be the reason for one: funding rates change quickly, and the price move against an unhedged position can be far larger than any funding received.

### Fees

Trading fees are also charged on the full position value. A 0.05% fee on a $30,000 position is $15 to open and $15 to close. For short-term trades, fees are a significant part of the risk (Book 41).

### Borrowing costs

Margin trading on spot markets charges interest on the borrowed money or coins. Rates vary and can rise sharply when many traders want to borrow the same coin.

### Costs and effective leverage

| Effective leverage | Monthly funding at 0.01% per 8 hours, as % of account |
|---|---|
| 1× | About 0.9% |
| 3× | About 2.7% |
| 5× | About 4.5% |
| 10× | About 9% |

High leverage held for long periods can be expensive even when the price doesn't move.

> **Practice:** Check the current funding rate for BTC and ETH on your practice terminal. Calculate the monthly cost of holding your typical position size as a percentage of your account.

## How Leverage Destroys Accounts

### Normal moves become fatal

Crypto markets regularly move 5% to 10% in a day, and sometimes much more. At 10× leverage, a 10% move against a position wipes out its margin. At 20×, a 5% move does. Moves of that size aren't rare events; they're ordinary volatility (Book 19).

### Wicks and cascades

When many leveraged traders are positioned the same way, a fall triggers liquidations, which are market sells, which push the price lower, which trigger more liquidations. These **liquidation cascades** produce long wicks that can reach far below normal levels for a few minutes before recovering.

> **Example:** A trader with $10,000 opens a $100,000 BTC long at 60,000, using $5,000 of isolated margin at 20×. Liquidation is around 57,300, about 4.5% below entry. A liquidation cascade drives BTC down to 57,000 for a few minutes. The position is liquidated and the $5,000 margin is lost: half the account. Within the hour, BTC is back at 61,000, where the position would have been in profit.

### The psychology of easy size

High leverage makes enormous positions feel cheap. A trader who would never buy $100,000 of BTC with their own money can open that position with $5,000 of margin in seconds. The small margin hides the size of the exposure.

### Winning streaks and overconfidence

Leverage is most dangerous after a run of wins, when confidence is high and position sizes creep up. A few successful trades at 10× can lead to 20×, and then to a single trade that wipes out months of gains.

### Common patterns of ruin

| Pattern | What happens |
|---|---|
| No stop, high leverage | Liquidation does the job a stop should have done, at a much larger loss |
| Adding margin to avoid liquidation | A losing position grows; the loss grows with it |
| Cross margin, one large loser | The whole account supports one bad trade |
| Holding leveraged positions through events | A sharp move hits stops and liquidations at once (Book 35) |
| Increasing leverage to recover losses | A losing streak becomes a wipeout (Book 44) |

> **Practice:** Look at a recent day when BTC fell more than 5% in a few hours. Calculate which leverage levels would have been liquidated by the low of that move, for a long opened at the start of the day.

## Leverage Limits for Your Plan

### Set limits in writing

| Limit | Example |
|---|---|
| Maximum exchange leverage setting | 5× for large coins, 3× for others |
| Maximum effective leverage, gross | 3× |
| Maximum effective leverage, net | 2× |
| Liquidation buffer | At least twice the stop distance |
| Margin mode | Isolated by default |
| Adding margin to avoid liquidation | Never |

These are examples. The right limits depend on your strategy, but they should be written, specific and conservative.

### Different strategies, different needs

| Strategy | Typical leverage need |
|---|---|
| Position and swing trading | Little or none; stops are wide, so positions are small |
| Day trading | Modest; tighter stops produce larger positions (Book 32) |
| Scalping | Higher exchange settings for margin, but still low effective leverage across the day (Book 31) |
| Hedging | Enough to hold the hedge alongside the main positions (Book 45) |

### Beginners

If you're new to leveraged products, start on the practice account with 1× to 2× effective leverage, use isolated margin, and keep every stop in place. Move higher only after months of consistent results, and only if your strategy genuinely needs it.

### Treat practice leverage as real

On a practice account, high leverage can feel harmless because the money isn't real. That's exactly why it's worth practising your real limits there. Habits formed with oversized, highly leveraged practice positions carry over to real trading, and they're very expensive habits to break later. Use the same leverage limits on the practice account as you would with real money.

### A regular check

Once a day, or whenever you open a position, check:

1. Effective leverage, gross and net.
2. The liquidation price of every position, compared with its stop.
3. The funding cost of everything held.

> **Practice:** Write your leverage limits using the table above as a template, and check every open practice position against them today.

## Leveraged Tokens, Options and Other Products

Some products build leverage in. They have risks that ordinary futures don't.

### Leveraged tokens

**Leveraged tokens** aim to deliver a multiple, such as 3×, of a coin's **daily** move. To do this, they rebalance every day. Over several days, this produces results that can differ a lot from three times the coin's overall move.

> **Example:** BTC rises 10% one day, then falls about 9.1% the next, ending back where it started. A 3× leveraged token rises 30%, then falls about 27.3%: 1.30 × 0.727 = about 0.945, a loss of about 5.5%, even though BTC is unchanged. In choppy markets, these losses repeat and accumulate.

Leveraged tokens can work in strong, steady trends, but they lose value in sideways, volatile markets, and they usually carry management fees. They're not suitable for holding over long periods.

### Options

**Options** give the right, but not the obligation, to buy or sell at a set price by a set date. Buying an option has a maximum loss equal to the price paid, which makes the risk clearly defined. Selling options, by contrast, can carry very large risks. Options are a specialised subject with their own pricing and risks, and are beyond the scope of this book.

### Margin lending

Some platforms let you borrow against your holdings. If the value of the holdings falls, you may face a forced sale, much like liquidation. The same rules apply: know the liquidation level, keep it far away and borrow far less than the maximum.

| Product | Main hidden risk |
|---|---|
| Perpetual futures | Funding costs; liquidation at high leverage |
| Leveraged tokens | Daily rebalancing decay in choppy markets |
| Bought options | Losing the whole premium if the move doesn't come in time |
| Sold options | Large losses from big moves |
| Margin loans | Forced selling when collateral falls |

> **Practice:** If your platform offers leveraged tokens, compare a 3× token's performance with three times the underlying coin's move over the past month. Explain the difference.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Choosing leverage first | Size from the stop, then the lowest leverage that holds it |
| Ignoring effective leverage | Track total position value ÷ account |
| Liquidation close to the stop | Keep liquidation at least twice the stop distance |
| No stop because "liquidation is the stop" | Always place a stop |
| Adding margin to avoid liquidation | Close the trade at its stop instead |
| Ignoring funding | Calculate holding costs before entry |
| Raising leverage after wins or losses | Fixed written limits |
| Holding leveraged tokens long term | Understand daily rebalancing decay |

### Your leverage checklist

1. Is the position sized from its stop and risk limit?
2. Is the leverage setting the lowest that works?
3. Is the liquidation price at least twice the stop distance away?
4. Is total effective leverage within my limit?
5. What will funding cost over my expected holding period?
6. Is the stop placed at the exchange?

### A four-week practice plan

1. **Week 1:** record liquidation prices at different leverage settings for your main markets, and compare them with typical daily moves.
2. **Week 2:** write your leverage limits and apply them to every practice trade.
3. **Week 3:** track daily effective leverage, gross and net, and holding costs.
4. **Week 4:** review whether leverage changed any of your decisions, and whether any position came close to liquidation.

> **Key idea:** Size every trade from its stop and use the lowest leverage that holds it. Keep liquidation far beyond the stop and effective leverage low. Then leverage is just a way to post less margin, not a way to lose an account.

> **Practice:** Add your leverage limits, margin mode and leverage checklist to your written trading plan.
