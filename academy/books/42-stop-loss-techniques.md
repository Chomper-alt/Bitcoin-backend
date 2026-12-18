# Stop-Loss Techniques

A stop-loss is the point at which you accept that a trade was wrong and leave it. It's the most important order you place, because it decides the size of every loss, and with it your position size, your reward-to-risk and your survival. Yet many traders place stops almost at random: a round percentage below entry, a distance that "feels comfortable", or wherever the position size they wanted allows. This book shows how to place stops deliberately. It covers what a stop is for, the order types and how exchanges execute them, stops based on chart structure, on volatility and on time, how to combine them, trailing and breakeven stops, and how to deal with stop hunts, gaps and slippage.

## What a Stop Is For

### A stop marks where you're wrong

Every trade is based on an idea: the trend will continue, the level will hold, the range will break. A stop belongs at the price where that idea is clearly wrong. If price reaches it, the reason for the trade no longer exists, and staying in is just hoping.

### A stop is not your maximum pain

A stop shouldn't be placed at the most you can bear to lose. That puts it at a place that means something to you but nothing to the market. Instead, find where the trade is wrong first, then use position sizing to make the loss at that point an amount you can afford (Book 41).

### What good stops do

| Purpose | How |
|---|---|
| Limit the loss | Each loss is known and sized before entry |
| Remove decisions under pressure | The exit is decided while you're calm |
| Define the reward-to-risk | The distance to the stop is the "R" in every calculation |
| Protect against the unexpected | News, outages and fast moves are capped, though not always exactly |

### Too tight and too wide

| Stop | What happens |
|---|---|
| Too tight | Normal market noise hits it; many small losses on trades that would have worked |
| Too wide | Each loss is larger, or the position must be very small; reward-to-risk suffers |
| Well placed | Beyond normal noise, at the point where the idea is wrong |

### A stop is a cost of doing business

Being stopped out isn't a failure. Every strategy has losing trades, and a stop that's hit at its planned level is a loss of exactly the size you chose. The real failures are the stops that weren't placed, were moved, or were placed without a reason.

### Always have one

A trade without a stop has unlimited risk in principle, and in crypto, where prices can fall 30% in hours, it has very large risk in practice. Even if you manage exits by hand, place a protective stop at the exchange as soon as the position is open, in case you lose your connection, your platform freezes or you fall asleep.

> **Key idea:** Place the stop where the trade idea is wrong, then size the position so that being wrong costs a small, fixed amount.

> **Practice:** For your last ten practice trades, write down where the stop was and why. Classify each reason as "the trade idea was wrong there" or "another reason", such as a round percentage.

## Stop Order Types and How They Execute

Knowing exactly how your stop will be filled matters as much as where you put it.

### Stop-market orders

A **stop-market** order becomes a market order when price reaches the stop level. It's almost certain to be filled, but the fill price can be worse than the stop level in fast markets. This difference is **slippage**.

### Stop-limit orders

A **stop-limit** order becomes a limit order at a chosen price when the stop level is reached. It controls the fill price, but it may not fill at all if price moves past the limit quickly.

> **Example:** A trader holds BTC with a stop-limit: stop at 59,000, limit at 58,950. Bad news hits, and price falls from 59,100 to 58,700 in seconds. The limit order at 58,950 never fills, and price keeps falling to 57,800 before the trader notices and closes manually. A stop-market order would have filled at around 58,800, a loss of 200 more than planned instead of 1,200 more.

For protective stops, most traders use stop-market orders. Slippage is usually small; an unfilled stop can be very large.

### Trigger price: last, mark or index

On futures exchanges, you can often choose what triggers a stop:

| Trigger | Based on | Effect |
|---|---|---|
| Last price | The exchange's own latest trade | Responds to brief spikes on that exchange |
| Mark price | A fair price based on several sources | Less affected by one exchange's spikes |
| Index price | An average of spot prices on several exchanges | Similar to mark price |

Mark price triggers reduce the chance of being stopped by a short spike on one exchange, but may fill a little later in a genuine move. Check your platform's settings and choose deliberately.

### Reduce-only

On futures exchanges, mark protective stops as **reduce-only**, so they can only close your position, never open a new position in the opposite direction if your position has already been closed some other way.

### Orphan orders

If you close a position by hand, check that its stop and target orders were cancelled too. On some platforms they stay open as **orphan orders**, and can later open an unwanted position when price reaches them. Reduce-only settings prevent most of this, but checking your open orders after every exit is a good habit.

### Where your stop lives

Most stops sit on the exchange's servers and trigger even if you're offline. Some platforms offer "mental" stops or stops held by the trading app; these don't protect you if the app or your connection fails. Use exchange-held stops for protection.

> **Practice:** Practice trading's stop-loss works like a stop-market order: when the price reaches it, the position closes at the next available price, which can be worse than your level in a fast market. Look up the stop order types a major exchange offers, such as stop-market, stop-limit, the trigger price types and reduce-only. Write down which you'll use and why.

## Structure Stops

A **structure stop** is placed beyond a point on the chart that would invalidate the trade: a swing low or high, a support or resistance level, or the edge of a pattern.

### Common structure points

| Trade | Stop beyond |
|---|---|
| Long pullback in an uptrend | The pullback's swing low (Book 27) |
| Breakout long | The breakout level, or the low of the breakout's base (Book 28) |
| Range long at support | The bottom of the support zone (Book 29) |
| Reversal short | The reversal's high (Book 38) |
| Chart pattern | The point that invalidates the pattern (Book 12) |

### Why structure works

If price falls below the low of a pullback in an uptrend, the sequence of higher lows that defined the uptrend has broken (Book 4). The trade's reason is gone. That's a meaningful place for a stop, rather than an arbitrary one.

### Add a buffer

Swing points and levels attract orders and wicks. A stop exactly at the swing low often gets hit by a brief poke below it. Place the stop a small distance beyond, for example a quarter of the ATR.

> **Example:** ETH is in a daily uptrend. A 4H pullback ends with a swing low at 3,050, and a long trigger comes at 3,120. The 4H ATR is 60. The stop goes a quarter of the ATR (15) below the low, at 3,035. Risk: 85 per ETH.

### Stops for short trades

Everything here works in reverse for shorts: the stop goes above the swing high or resistance level that would invalidate the idea, with a buffer above it. Remember that rallies in crypto can be very fast, especially when many traders are short and are forced to buy back (Book 38). Short stops beyond obvious highs are particularly likely to be swept.

### Choosing which structure

There's often more than one structure point: the most recent small swing low, or a larger one further away. The closer stop allows a larger position but is hit more often; the further one is hit less often but needs a smaller position. Choose the structure that genuinely invalidates your idea, and keep the choice consistent so your results are comparable.

### When structure is too far away

Sometimes the meaningful structure point is so far from entry that the reward-to-risk is poor, for example a 1:1 trade when your rules need 2:1. Don't move the stop closer to an arbitrary point to fix the numbers. Either skip the trade or wait for a better entry nearer the structure.

> **Practice:** For five trade setups on your practice chart, mark the structure that invalidates each idea and place a stop a quarter of the ATR beyond it. Calculate the reward-to-risk to the first target.

## Volatility Stops

A **volatility stop** sets the distance from entry using a measure of how much the market normally moves, usually the ATR (Book 19).

### ATR multiples

| Multiple | Typical use |
|---|---|
| 1–1.5 ATR | Short-term trades, tight setups |
| 2 ATR | Swing trades, a common default |
| 3 ATR or more | Trend following and position trades |

> **Example:** BTC is bought at 62,000 on the daily chart. The daily ATR is 1,400. A 2 ATR stop is 2,800 below the entry, at 59,200.

### Why it works

A stop closer than normal daily movement is likely to be hit by noise. A stop set at a multiple of the ATR adapts automatically: wider in volatile markets, tighter in calm ones. Combined with position sizing, it keeps the money at risk constant while the distance adjusts (Book 41).

### The chandelier stop

The **chandelier stop** hangs a set number of ATRs below the highest high since entry, for long trades:

**Chandelier stop = highest high since entry − (multiple × ATR)**

> **Example:** BTC rises from the entry at 62,000 to a high of 68,500. With a 3 ATR multiple and an ATR of 1,400, the chandelier stop is 68,500 − 4,200 = 64,300, now above the entry. As new highs form, the stop rises; it never moves down.

### Which ATR?

Use the ATR from the timeframe you're trading, usually with the standard 14-period setting. A daily trade uses the daily ATR; a 1H trade uses the 1H ATR. Some traders also check the ATR's recent trend: if it has doubled in the past week, a stop based on the 14-period average may still be too tight for current conditions, and a slightly larger multiple, with a smaller position, may be wiser.

### Limitations

Volatility stops don't know where the chart's important levels are. A 2 ATR stop might sit just above a major support level, where a brief dip is likely, or just inside a level that, if broken, would clearly end the trade. That's why many traders combine volatility with structure.

> **Practice:** For three markets, calculate 1, 2 and 3 ATR stop distances from today's price. Mark them on the chart and note which ones sit near meaningful structure.

## Combining Structure and Volatility

The most robust stops usually use both: structure decides **where**, and volatility decides **how much room**.

### Methods

| Method | Rule |
|---|---|
| Structure plus ATR buffer | Beyond the swing point by a fraction of the ATR |
| Minimum distance | At the structure point, but never closer than 1 ATR from entry |
| Maximum distance | At the structure point, but skip the trade if it's more than 3 ATR away |
| Volatility, adjusted to structure | At the ATR multiple, moved just beyond any nearby level |

### A worked combination

> **Example:** SOL is bought at 152 after a pullback in an uptrend. The pullback low is 149.50, and the daily ATR is 6.
> - Structure alone puts the stop at about 149, just 3 below entry, half an ATR. Normal daily noise could easily hit it.
> - The trader's minimum distance rule is 1 ATR, so the stop goes to 146, which also sits below the previous day's low at 147.
> - Risk: 6 per SOL. On a $10,000 practice account at 1% risk, the size is $100 ÷ 6 = 16.7 SOL.

### Matching the stop to the timeframe

Your stop should come from the same timeframe as your trade idea. A daily trend trade with a stop based on a 5-minute swing low will be stopped out by normal daily movement. A 5-minute scalp with a stop based on the daily ATR will have a far larger risk than the trade justifies.

### Stops and targets together

The stop and the target should come from the same analysis. A long trade with its stop below a pullback low should have its target at a logical resistance level, not at an arbitrary multiple of the risk. If the structure gives a stop 6 below entry and the next resistance is only 8 above, the trade offers 1.3R. Either accept that, if your strategy's numbers allow it, or skip the trade. Don't stretch the target to an unrealistic level to make the numbers look better.

### Write the method down

Whatever combination you choose, write it as a rule in your trading plan, and use it consistently. Different stop methods produce different win rates and average wins, so your test results only apply to the method you tested (Book 40).

> **Practice:** Write a stop rule that combines structure and volatility, including a minimum and maximum distance. Apply it to your next ten practice trade setups.

## Time Stops

A **time stop** closes a trade if it hasn't worked within a set period, whatever the price.

### Why time matters

A good setup usually works fairly quickly. A breakout that goes nowhere for days, or a reversal that drifts sideways, is telling you something: the expected move isn't happening. Meanwhile, the position ties up risk and attention that could go to better trades.

### Examples of time stops

| Strategy | Time stop |
|---|---|
| Scalping | Exit after 10–15 minutes if the target isn't near (Book 31) |
| Day trading | Exit by the end of the session (Book 32) |
| Breakout | Exit if price hasn't moved 1R in your favour within five candles |
| Swing trade | Exit after ten days if the trade hasn't reached 1R |
| Counter-trend | Exit after five candles if it hasn't reached 0.5R (Book 38) |

### A worked time stop

> **Example:** A trader buys an ETH breakout at 3,300 with a stop at 3,240 (risk 60). Their rule: exit if the trade hasn't reached +1R (3,360) within five 4H candles. After five candles, ETH is at 3,310, having drifted between 3,280 and 3,335. The trader exits at 3,310 for a small gain of about 0.17R. Two days later, ETH falls back to 3,200, below where the stop was.

### Event-based time stops

Some time stops are linked to events rather than candle counts: closing day trades before a high-impact release, closing short-term positions before the weekend, or exiting before a token unlock (Book 35). These protect against known risks that a price-based stop can't control.

### Testing time stops

Time stops can cut good trades that simply start slowly, so test the period you choose. Look at your past winners: how many candles did they usually take to reach +1R? Set the time stop somewhat beyond that.

> **Practice:** For your last 20 winning trades, record how many candles each took to reach +1R. Use the results to choose a time stop for your strategy.

## Trailing Stops

A **trailing stop** moves in the trade's favour as price moves, locking in more of the profit. It never moves back.

### Trailing methods

| Method | How it moves |
|---|---|
| Swing trailing | Below each new higher low in an uptrend (Book 4) |
| Moving average | Exit on a close below the EMA 20 or EMA 50 (Book 16) |
| Chandelier | A multiple of ATR below the highest high |
| Channel | Below the lowest low of the last N candles, such as 10 or 20 (Book 26) |
| Percentage | A fixed percentage below the highest price; simple but ignores volatility |

### When to start trailing

Trailing too early, before the trade has room, often stops it out during normal pullbacks. Common rules:

- start trailing once the trade has reached +1R or +1.5R;
- start after the first partial profit (Book 43);
- start once a new swing low has formed above the entry.

### Tight or loose?

A tight trail keeps more of each move's profit but exits more often during pullbacks, missing the larger moves. A loose trail gives more back but holds the big trends that pay for many losses (Book 26). Match the trail to the strategy: short-term strategies trail tightly, trend-following strategies trail loosely.

> **Example:** A trader holds BTC from 62,000, trailing below each 4H higher low once the trade reaches +1R. The trade's swing lows form at 63,100, 64,800 and 66,200. Price then falls through 66,200, and the trader exits at 66,100, about 1.5R on the original 2,800 risk. A chandelier stop at 3 ATR on the daily chart would have stayed in longer, exiting later at 64,300 after the pullback deepened, for about 0.8R, but would have held through if the trend had resumed. Neither is "right"; each suits a different strategy.

Practice trading's trailing stop uses the percentage method: you choose a distance such as 2%, and the stop follows the best price by that much and never moves back. To practise the other methods, move the stop line on the chart by hand to each new swing low, moving average or chandelier level, and only ever in the trade's favour.

> **Practice:** Apply two trailing methods to the same five historical trades. Record the exit and result of each, and note which suited the strategy better. Then trail your next five practice trades with one of them, and record the results in your journal.

## Breakeven Stops

Moving the stop to the entry price, called **breakeven**, removes the risk of a loss. It's popular, but it isn't always helpful.

### When breakeven helps

- After a partial profit, so the rest of the trade can't turn a winner into a loser.
- Before an event, such as a scheduled release, when a large adverse move is possible (Book 35).
- When the trade has moved well beyond your first target and new structure has formed above the entry.

### When breakeven hurts

Moving to breakeven too early, for example at +0.5R, puts the stop where normal pullbacks often reach. Many trades that would have gone on to hit their targets are stopped at zero instead.

> **Example:** A trader reviews 100 past trades. Moving the stop to breakeven at +0.5R would have turned 18 trades that went on to reach their 2R target into breakeven exits, and saved 6 trades that turned into full losses. The net effect: (−18 × 2R) + (6 × 1R) = −30R. Moving to breakeven at +1.5R instead changed only 4 winners and saved 3 losers: (−4 × 2R) + (3 × 1R) = −5R, a much smaller cost for the same peace of mind.

### Breakeven plus costs

A true breakeven exit includes fees. Many traders place the "breakeven" stop slightly beyond the entry, by the amount of the round-trip fees, so that an exit there really costs nothing.

### Test your rule

Whether breakeven helps depends on your strategy. Test it on your own trades, as in the example, before adding it to your plan.

> **Practice:** Using your trade log, calculate the effect of moving to breakeven at +0.5R, +1R and +1.5R. Choose the rule with the smallest cost, or decide not to use breakeven at all.

## Stop Hunts, Gaps and Slippage

### Stop hunts

Price often trades briefly beyond obvious levels where many stops sit, then reverses (Book 21). It isn't usually a conspiracy against you personally. Large clusters of stops provide the orders that larger traders need to fill their positions, so price is drawn towards them.

### Reducing stop-hunt losses

| Problem | Better habit |
|---|---|
| Stop exactly at a swing low | Add a buffer of a fraction of the ATR |
| Stop at a round number | Place it beyond the round number, not on it |
| Stop at the obvious level everyone sees | Place it beyond the larger structure |
| Stop triggered by a single wick | Use a mark price trigger, or a candle-close exit with a wider protective stop |

### Closing-basis stops

Some traders exit only if a candle **closes** beyond the stop level, ignoring wicks. This avoids being stopped by brief spikes, but the loss can be larger than planned if the candle closes far beyond the level. If you use closing-basis exits, also place a wider "disaster" stop at the exchange, and size the position from that wider stop.

### Gaps and fast markets

A stop can't protect you from a price that jumps straight past it (Book 36). In crypto, this happens during news, liquidation cascades and thin weekend trading. Defences include smaller size through known events, total open risk limits (Book 41) and avoiding high leverage.

### Re-entering after a stop-out

Sometimes price hits your stop and then immediately moves in your original direction. It's frustrating, and it tempts traders to jump straight back in, often at a worse price and without a proper setup. Decide in advance whether your strategy allows re-entry. A sensible rule is: re-enter only if a new, complete setup forms, with its own trigger, stop and size, and only once per idea. If the stop was hit by a sweep that then reverses (Book 21), the reversal may itself be a valid setup, but it's a new trade, not a continuation of the old one.

### Measuring your slippage

Record the planned stop and the actual fill for every stopped-out trade. After 20 or 30 stops, you'll know your typical slippage, and you can include it in your position sizing.

> **Practice:** For your last ten stopped-out trades, record the stop level, the fill price and the slippage in R. Calculate the average.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Stops at arbitrary percentages | Place stops where the idea is wrong |
| Sizing first, stop second | Stop from the chart, then size |
| Stops exactly at swing points | Add a buffer |
| Stop-limit orders for protection | Use stop-market orders |
| Moving stops further away | Never; exit if the reason is gone |
| Breakeven too early | Test the trigger level |
| Trailing too tightly for the strategy | Match the trail to the timeframe |
| No exchange-held stop | Place one as soon as the position opens |

### Your stop checklist

1. Where is the trade idea wrong?
2. Is the stop beyond that point, with a buffer?
3. Is it at least the minimum distance from entry, given volatility?
4. Is it from the same timeframe as the trade idea?
5. What order type and trigger will I use?
6. When, if ever, will I move it: breakeven, trailing or time?

### A four-week practice plan

1. **Week 1:** write a stop rule combining structure and volatility, and apply it to 20 historical setups.
2. **Week 2:** use it on every practice trade, with exchange-held stop-market orders.
3. **Week 3:** test a time stop and a breakeven rule on your trade log.
4. **Week 4:** test two trailing methods, record your slippage, and update your trading plan.

> **Key idea:** A well-placed stop sits where the trade idea is wrong, with enough room for normal noise, and is set before you enter. Everything else, from position size to reward-to-risk, is calculated from it.

> **Practice:** Add your stop rule, order types, time stop, breakeven rule and trailing method to your written trading plan.
