# Scalping

Scalping is the shortest-term form of trading: positions held for seconds to minutes, targeting small moves, repeated many times a day. It's often marketed as the fastest way to make money from trading. In reality, it's the most demanding style there is. Costs that barely matter to a swing trader can consume most of a scalper's profit, decisions must be made in seconds, and the mental strain of hundreds of decisions a day is real. Some professionals scalp successfully, usually with low costs, fast execution and years of screen time. Most beginners who try it lose money. This book explains how scalping works, the maths of its costs, the markets and conditions it needs, three basic setups, the strict risk rules it requires, and how to find out honestly, on the practice account, whether it suits you.

## What Scalping Is

A scalper aims to capture small price movements, entering and exiting quickly and doing so many times.

### How it compares

| Style | Typical holding time | Typical chart | Trades per day | Target per trade |
|---|---|---|---|---|
| Position trading | Weeks to months | Daily, weekly | Rarely | Large |
| Swing trading | Days to weeks | 4H, daily | 0–1 | Medium |
| Day trading | Minutes to hours | 5m–1H | 1–5 | Small to medium |
| Scalping | Seconds to minutes | 1m–5m, order book | 5–50+ | Very small |

### What scalpers rely on

- **Short-term imbalances** between buyers and sellers, visible on the lowest timeframes and the order book.
- **Liquidity:** the ability to get in and out instantly at close to the expected price.
- **Low costs:** fees and spreads small enough that small moves are still profitable.
- **Repetition:** a small edge per trade, repeated many times.

### What scalping isn't

Scalping isn't the same as trading a small account, and it isn't a shortcut. A small edge repeated many times only works if the edge is real **after costs**. Without that, more trades simply mean faster losses.

> **Key idea:** Scalping replaces a few larger decisions with many small ones. Every one of them pays costs, so the edge per trade has to be larger than those costs, every time.

> **Practice:** Open a 1m BTC practice chart for 30 minutes. Without trading, count how many moves of at least 0.1% happened in each direction, and how long each took.

## The Cost Problem

Costs are the single biggest obstacle in scalping. They're small per trade, but they're paid on every entry and exit, and the targets are small too.

### The three costs

- **Fees:** exchanges charge a percentage of the trade value. **Taker** fees apply when your order fills immediately against existing orders, such as a market order. **Maker** fees, usually lower, apply when your order rests on the order book and is filled by someone else, such as a limit order.
- **Spread:** the gap between the best price to buy (the ask) and the best price to sell (the bid). Crossing it costs you on every round trip.
- **Slippage:** the difference between the price you expect and the price you get, especially with market orders in fast moves.

Fee levels vary between exchanges, account tiers and products. The figures below are only examples; check the actual fees on the platform you use.

### A worked cost calculation

> **Example:** BTC is at 60,000. A scalper targets 0.15% (90 points) with a stop of 0.1% (60 points). They pay an example taker fee of 0.05% on entry and exit: 0.1% in total, or 60 points per round trip.
> - **Before costs:** a win makes 90 and a loss costs 60. The break-even win rate is 60 ÷ (90 + 60) = **40%**.
> - **After costs:** a win makes 90 − 60 = 30, and a loss costs 60 + 60 = 120. The break-even win rate is 120 ÷ (30 + 120) = **80%**.
>
> The same trade idea goes from needing to win 4 times in 10 to needing to win 8 times in 10, just because of fees.

### Maker orders change the maths

> **Example:** The same trade using limit orders with an example maker fee of 0.02% each side, 0.04% in total, or 24 points per round trip:
> - A win makes 90 − 24 = 66, and a loss costs 60 + 24 = 84.
> - The break-even win rate is 84 ÷ (66 + 84) = **56%**.
>
> Still far higher than 40%, but achievable for a skilled trader. This is why serious scalpers care so much about order types.

### Costs compared with other styles

| Style | Target | Round-trip cost (example 0.1%) | Cost as a share of the target |
|---|---|---|---|
| Swing trade | 5% | 0.1% | 2% |
| Day trade | 1% | 0.1% | 10% |
| Scalp | 0.15% | 0.1% | 67% |

The same fee that's a rounding error for a swing trader takes two-thirds of a scalper's target.

> **Practice:** Look up the maker and taker fees on your practice terminal. Calculate the break-even win rate for a scalp with a 0.15% target and a 0.1% stop using market orders, and again using limit orders.

## Is Scalping Right for You?

Before you spend time on scalping, consider honestly whether it suits your situation and temperament.

### What scalping demands

| Requirement | Why |
|---|---|
| Uninterrupted screen time | Trades develop and end in minutes; you can't step away |
| Fast, reliable execution | Delays of seconds change results |
| Low costs | The cost problem decides whether an edge survives |
| Intense focus | Many decisions in a short time |
| Emotional control | Losses come quickly and often; revenge trading is a constant risk |
| Detailed record-keeping | Small differences in results only show up over hundreds of trades |

### Who tends to struggle

- Traders with a full-time job who can only trade in short, interrupted windows.
- Traders paying high fees or using slow platforms or connections.
- Traders who find losses emotionally hard; scalpers take many of them every day.
- Beginners who haven't yet built a profitable approach on higher timeframes.

### A sensible order of learning

Most traders are better served by learning swing trading and day trading first. Higher timeframes give you time to think, costs matter less, and the skills of reading structure, levels and risk transfer to scalping later. Scalping on the practice account can be an interesting exercise, but treat it as a test of whether you have an edge, not as a way to make money quickly.

> **Practice:** Write down how many uninterrupted hours you could realistically trade each day, and when. Compare that with the session times in Book 25. Decide whether scalping is practical for you before practising it.

## Markets and Timing

Scalping only works in the right market at the right time. Conditions matter more than in any other style.

### Choosing a market

| Feature | Why it matters |
|---|---|
| High liquidity | Orders fill quickly at the expected price |
| Tight spread | Less cost per round trip |
| Steady activity | Enough movement to reach small targets |
| Low fees | The cost problem |
| No sudden gaps | Stops fill near their level |

For crypto, this usually means the largest markets, such as BTC and ETH, on major exchanges. Small altcoins often have wider spreads, thinner order books and violent spikes that make scalping much harder.

### Choosing a time

- **Active sessions:** the London and New York sessions, and especially their overlap, have the most volume and the tightest spreads (Book 25).
- **Quiet hours:** price can drift without enough movement to reach targets, and the moves that do happen are often random.
- **News releases:** spreads widen and price jumps in the minutes around major economic data. Most scalpers stop trading a few minutes before scheduled releases and wait until the first reaction has settled.
- **Weekends:** thinner markets, more erratic moves. Many scalpers don't trade them.

### The volatility sweet spot

Scalpers need enough movement to reach their targets, but not so much that stops are hit by noise. Use the 1m or 5m ATR (Book 19) to judge it: when the ATR is very low, targets take too long; when it's very high, stops become unpredictable. Many scalpers only trade when the short-term ATR is within a range they've found to work.

### A pre-session routine

Scalpers who do well usually prepare before the session as carefully as swing traders prepare before the week. A short routine:

1. Check the economic calendar for releases during your session, and mark the times you won't trade.
2. Mark the day's reference levels: VWAP, the previous day's high and low, the session highs and lows and the daily pivot (Book 25).
3. Note the higher-timeframe trend on the 15m and 1H charts.
4. Check the current spread and short-term ATR against your normal range.
5. Write down your daily loss limit, losing-streak limit and session end time.

If any of these checks shows unusual conditions, such as a very wide spread or a major release in the middle of your window, consider not trading that session at all.

> **Practice:** For one week, record the 5m ATR and spread for BTC at the start of each hour of your trading window. Identify the hours with the best balance of movement and cost.

## Reading Short-Term Order Flow

On the lowest timeframes, charts show only part of the picture. Many scalpers also watch **order flow**: the orders waiting to trade and the trades actually happening.

### The order book

The order book shows resting limit orders: bids (buy orders) below the current price and asks (sell orders) above it.

- **Depth:** how many orders sit at each price. Deep levels can slow price down.
- **Imbalance:** much more size on the bid than the ask can suggest short-term buying pressure, and vice versa.
- **Large orders:** unusually large resting orders sometimes act as short-term support or resistance.

### A warning about the order book

Orders can be cancelled at any moment. Some large orders are placed to create an impression and pulled before price reaches them, a practice called **spoofing**, which is prohibited in many regulated markets but harder to police in crypto. Treat the order book as information that can change instantly, never as a guarantee.

### Time and sales

The **time and sales** list, or tape, shows each trade as it happens: price, size and whether it was a buy at the ask or a sell at the bid. A burst of large buys hitting the ask shows aggressive buying; a burst of sells hitting the bid shows aggressive selling.

### Volume delta

**Delta** is the difference between buying volume at the ask and selling volume at the bid over a period. Rising price with strongly positive delta suggests aggressive buyers are driving the move. Rising price with negative or flat delta suggests the move is weaker than it looks, similar to the volume divergence in Book 18.

| Tool | Shows | Use |
|---|---|---|
| Order book | Resting orders | Possible short-term levels; imbalance |
| Time and sales | Actual trades | Aggression and urgency |
| Delta | Net aggressive buying or selling | Confirms or questions a move |

### Keep it in proportion

Order flow tools are complex and take a long time to learn. They're optional. Many scalpers trade successfully with price, VWAP and session levels alone. If you use order flow, add one tool at a time, and record whether it actually improves your results.

> **Practice:** Watch the BTC order book and time and sales on any major exchange's public market page for 20 minutes during an active session. Note three moments when aggressive buying or selling appeared just before a short-term move.

## Three Scalping Setups

The setups below are simple, built from tools covered earlier in the Academy. Each must be tested net of costs before you rely on it.

### Setup 1: Trend pullback on the 1m chart

1. **Context:** the 15m chart is trending, and price is on the trend's side of VWAP.
2. **Pullback:** on the 1m chart, price pulls back to VWAP or the EMA 20.
3. **Entry:** a limit order at the pullback level, or a market order on a 1m bullish candle.
4. **Stop:** just beyond the pullback low.
5. **Target:** the recent high, or 1.5 to 2 times the risk.

> **Example:** ETH's 15m chart is trending up and price is above VWAP. On the 1m chart, price pulls back to VWAP at 3,212. A limit order fills at 3,213 (a maker fill).
> - Stop: 3,205. Risk: 8 points.
> - Target: 3,229, the recent high. Reward: 16 points, or 2R before costs.
> - Example costs: a 0.02% maker fee each side is about 0.64 points per side, or about 1.3 points per round trip, if the exit is also a limit order.
> - Net: a win makes about 14.7 points, and a loss costs about 9.3. The break-even win rate is about 9.3 ÷ 24 = **39%**.

### Setup 2: Session level fade

1. **Context:** a range day, with price rotating around VWAP.
2. **Level:** price reaches a session level, such as the Asia high or the previous day's high (Book 25).
3. **Trigger:** a 1m rejection candle, ideally with aggressive selling on the tape.
4. **Stop:** just beyond the level and the rejection high.
5. **Target:** the midpoint between the level and VWAP, or VWAP.

> **Example:** BTC rallies to the Asia high at 61,300 on a range day. A 1m bearish engulfing candle closes at 61,260 with a high of 61,320.
> - Entry (short): 61,260
> - Stop: 61,340. Risk: 80.
> - Target: 61,100, halfway back to VWAP. Reward: 160, or 2R before costs.

### Setup 3: Opening range micro-breakout

1. **Context:** the first 15 minutes of the London or New York session form a tight range.
2. **Trigger:** a 1m close beyond the range, with a burst of volume and positive delta.
3. **Entry:** on the close, or on an immediate retest of the range edge.
4. **Stop:** back inside the range.
5. **Target:** 1.5 to 2 times the range height, or the next session level.

> **Example:** BTC's first 15 New York minutes range between 61,000 and 61,150. A 1m candle closes at 61,180 on high volume.
> - Entry: 61,180
> - Stop: 61,090, back inside the range. Risk: 90.
> - Target: 61,330, one range height above the breakout level. Reward: 150, about 1.7R before costs.

### Comparing the setups

| Setup | Best conditions | Main risk |
|---|---|---|
| 1m trend pullback | Clear 15m trend | The 15m trend ends |
| Session level fade | Range days | A trend day breaks the level |
| Opening range micro-breakout | Active session opens | Fakeouts in the first minutes |

> **Practice:** Choose one setup. Take 50 trades on the practice account and record each result in points, both before and after the fees your platform charges.

## Execution: Orders and Platforms

In scalping, how you enter and exit matters almost as much as when.

### Order types

| Order | Fills | Cost | Use |
|---|---|---|---|
| Market | Immediately, at the best available price | Taker fee; spread; slippage | Urgent exits and stop-outs |
| Limit | Only at your price or better | Maker fee if it rests on the book | Planned entries and targets |
| Post-only limit | Cancelled if it would fill immediately | Always maker | Guaranteeing maker fees |
| Stop-market | Becomes a market order at the stop price | Taker fee; slippage | Reliable stops |
| Stop-limit | Becomes a limit order at the stop price | May not fill in a fast move | Rarely suitable for stops |

### Stops must be reliable

A stop-limit order can fail to fill if price jumps past the limit, leaving you in a losing trade with no protection. For stops, most scalpers use stop-market orders and accept a little slippage in exchange for certainty.

### Platform and connection

- Know your platform's order entry well enough to act without thinking. Mistakes in order size or direction are expensive and surprisingly common under pressure.
- Use the platform's position-size settings or templates so each trade uses the correct size automatically.
- A slow or unstable internet connection can cost more than the fees. Know how you'd close a position if your connection dropped.

> **Practice:** On the practice account, practise placing, moving and cancelling each order type until you can do it quickly and without errors. Then practise closing a position as fast as possible.

## Risk Rules

Scalping concentrates risk in time. Many decisions happen in a short period, so mistakes compound quickly. Strict rules are essential.

### Risk rules for scalpers

| Rule | Example |
|---|---|
| Small risk per trade | 0.25% to 0.5% of the account |
| Daily loss limit | Stop trading after losing 1.5% to 2% in a day |
| Losing streak limit | Stop after three consecutive losses and take a break |
| Maximum trades per session | For example 15, to prevent overtrading |
| Fixed session length | 60 to 90 minutes of active trading, then stop |
| No moving stops further away | Ever |

### Leverage

Small targets tempt scalpers to use high leverage. Leverage doesn't change the percentage of the account you risk if your position size is set correctly from your stop (Book 7). It does make mistakes, slippage and errors in position size far more damaging, and it brings liquidation closer. Use only what your position size actually needs.

### A worked sizing example

> **Example:** A practice account holds $5,000 and the scalper risks 0.25% per trade: $12.50. Using Setup 2, the stop on the BTC short is 80 points. The position size is $12.50 ÷ 80 = about 0.156 BTC, worth about $9,570 at 61,260. That's nearly twice the account, so it needs some leverage, but the planned loss at the stop is still only $12.50 plus costs. Example taker fees of 0.05% each side on that position add about $9.60 per round trip, which is more than three-quarters of the planned risk. The cost problem is visible even at this size.

### Costs belong in the risk

Because costs are so large relative to scalping stops, include them in your planned risk. If a stop-out costs $12.50 at the stop plus $9.60 in fees, the real loss is about $22, nearly double the plan. Either reduce the position size so the total is within your risk, or accept that your real risk per trade is higher than the stop alone suggests.

> **Practice:** Write your scalping risk rules on a card before your next practice session. Calculate the real cost of one stop-out, including fees, at your normal position size.

## Psychology and Fatigue

Scalping puts more pressure on your decision-making than any other style. The habits from Book 8 matter here more than anywhere.

### Overtrading and revenge

With constant opportunities on the screen, it's easy to take trades that don't meet your rules, especially after a loss. Revenge trading, trying to win back a loss immediately, is particularly dangerous in scalping, because the next trade is always only seconds away (Book 8).

### Decision fatigue

The quality of decisions falls after a long period of intense focus. Many scalpers find their results get worse after the first hour or so. Track your results by time into the session, and stop when they decline.

### Review every session

After each session, record the number of trades, the win rate, the result before and after costs, rule breaks and your emotional state. Over a few weeks, the data will show whether you have an edge, and when and how you lose it.

> **Example:** A trader's practice journal over four weeks shows 400 scalps with a 54% win rate. Before costs, the result is +38R. After fees, it's −6R. Most of the losses came after the first 75 minutes of each session and after two or more consecutive losses. Two changes, stopping after 75 minutes and after three losses, would have removed 120 trades and turned the result positive after costs. Without detailed records, the trader would only have known they were losing.

### The pull of the screen

Fast charts are designed to hold attention. Every tick looks like an opportunity, and sitting out feels like missing out. A practical defence is a written checklist for each setup: if a trade doesn't meet every item, it isn't taken. Another is to trade only from a set of levels and conditions written down before the session starts, so you're reacting to a plan rather than to the screen.

### Comparing scalping fairly

When you assess your scalping, compare it with what the same time and effort would produce with a slower style. If two hours of scalping a day produce a small after-cost profit on the practice account, while one swing trade a week following Books 27 and 28 produces a similar result with far less stress, the slower style is the better use of your time.

> **Practice:** After your next three practice scalping sessions, record whether you broke any of your rules, how you felt in the last fifteen minutes compared with the first, and your result after costs.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Ignoring costs | Measure every result after fees and slippage |
| Using market orders for everything | Use limit orders for entries and targets where possible |
| Scalping illiquid markets | Stick to the most liquid markets on major exchanges |
| Trading through news releases | Stop before scheduled events |
| No daily loss limit | Fix the limit before the session starts |
| Revenge trading after losses | Stop after three consecutive losses |
| Trading for hours without breaks | Use fixed, short sessions |
| Scalping before learning higher timeframes | Build a foundation with swing and day trading first |

### Scalping in your toolkit

| Question | The scalper's answer |
|---|---|
| Is there an edge after costs? | Only the after-cost record in your journal can say |
| When do I trade? | Active sessions, outside news windows |
| What do I trade? | The most liquid markets with tight spreads |
| How much do I risk? | Very little per trade, with daily limits |
| When do I stop? | At the daily limit, the losing-streak limit or the end of the session |

### A four-week practice plan

1. **Week 1:** calculate your break-even win rate with your platform's real fees. Watch the 1m charts and order book during active sessions without trading.
2. **Week 2:** practise order entry and exit on the practice account until it's fast and error-free.
3. **Week 3:** trade one setup on the practice account for short, fixed sessions with strict risk rules. Record every trade before and after costs.
4. **Week 4:** review at least 100 trades. If the result after costs isn't clearly positive, return to higher timeframes. If it is, keep testing for several more months before drawing conclusions.

> **Key idea:** Scalping is a high-cost, high-intensity style. A small edge per trade can only survive if costs are low, execution is precise and risk rules are strict. Your after-cost results on the practice account, over hundreds of trades, are the only honest test of whether it works for you.

> **Practice:** At the end of the four weeks, write down your break-even win rate, your actual after-cost win rate and expectancy, and your decision about whether to continue practising scalping or focus on longer timeframes.
