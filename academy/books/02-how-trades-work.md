# How a Trade Works

Book 1 explained what a market is. This book explains the mechanics of taking part: how you make money when prices rise *or* fall, the different kinds of orders, how big a position should be, what trading really costs, how leverage works (and why it destroys so many accounts), and how to calculate profit and loss precisely. By the end you should be able to describe every part of a trade before you place it.

## Going Long and Going Short

There are two directions you can trade.

### Long: profiting when price rises

Going **long** (or "buying") means you open a position that gains value if the price goes up. You buy first and sell later.

> **Example:** You buy 0.1 BTC at 60,000. Later the price is 61,500 and you sell. Your profit is (61,500 − 60,000) × 0.1 = **150 USDT**, before costs.

### Short: profiting when price falls

Going **short** (or "selling") means you open a position that gains value if the price goes down. Conceptually, you sell first and buy back later at a lower price.

> **Example:** You open a short of 0.1 BTC at 60,000. The price falls to 58,800 and you close the position. Your profit is (60,000 − 58,800) × 0.1 = **120 USDT**. Had the price risen to 61,000 instead, you would have lost (61,000 − 60,000) × 0.1 = 100 USDT.

How shorting works behind the scenes depends on the market. On a stock exchange you borrow shares and sell them, then buy them back to return. On derivatives and many crypto platforms you simply take the "sell" side of a contract. For you as a trader, the effect is the same: a short profits from falling prices and loses from rising ones.

### Why being able to short matters

Markets fall as well as rise, and they often fall faster. A trader who can only buy must sit and wait through every downtrend. A trader who understands both directions can take opportunities either way, or simply stay out when the picture is unclear.

That said, many beginners find shorting harder emotionally, because they are betting "against" something. It is worth practising both directions on the demo account until each feels equally natural.

### "Buy" and "Sell" on this platform

On both the demo and the live trading screens:

- **Buy** means you expect the price to be *higher* when the trade closes.
- **Sell** means you expect the price to be *lower* when the trade closes.

Your profit or loss is proportional to how far the price moves in your favour or against you, as you will see in the profit-and-loss chapter.

| Your view | Action | Wins if price... | Loses if price... |
|---|---|---|---|
| Price will rise | Buy (long) | Rises | Falls |
| Price will fall | Sell (short) | Falls | Rises |

> **Practice:** Place one small demo trade in each direction on BTC/USDT with the same amount and duration. Before each one, write one sentence explaining why you chose that direction. Afterwards, check whether your reason was right, and whether you won or lost anyway. They are not always the same thing.

## Order Types in Practice

Book 1 introduced market and limit orders. Real trading uses a few more, and knowing them lets you plan trades in advance instead of reacting.

### Market order

Fills immediately at the best available price. Use it when getting into or out of the trade *now* matters more than the exact price. Expect to pay the spread and occasionally some slippage.

### Limit order

Fills only at your price or better.

- A **buy limit** sits *below* the current price: "buy if it drops to 59,000".
- A **sell limit** sits *above* the current price: "sell if it rises to 62,000".

Limit orders give you a precise price but no guarantee of being filled. If the price never reaches your level, you miss the trade, and that is fine.

### Stop-loss order

A **stop-loss** closes your position automatically if the price moves against you to a chosen level. It is the most important order in trading, because it turns an unknown, potentially unlimited loss into a known, planned one.

> **Example:** You buy BTC at 60,000 and place a stop-loss at 59,100. If the price falls to 59,100, your position is closed automatically, and your loss is limited to the 900-point move times your position size. Without the stop, a falling market could take far more.

A stop-loss becomes a market order when triggered, so in a very fast market you can be filled a little beyond your stop. That is slippage, and it is why you should never place a stop exactly where you can only just afford the loss.

### Take-profit order

A **take-profit** closes your position automatically when price reaches your target. It stops you getting greedy and watching a winning trade turn into a loser.

### Stop entry order

A **stop entry** opens a trade when price moves *through* a level, rather than back to it.

- A **buy stop** sits *above* the current price: "if price breaks above 61,000, buy".
- A **sell stop** sits *below* the current price: "if price breaks below 59,000, sell".

These are used to trade breakouts, which you will study in Book 4.

### Putting them together: a bracket

A well-planned trade often uses three orders at once:

| Order | Purpose | Example (long) |
|---|---|---|
| Entry | Get in | Buy limit at 59,800 |
| Stop-loss | Cap the loss | Sell stop at 59,200 |
| Take-profit | Lock in the gain | Sell limit at 61,000 |

Once all three are placed, the trade runs itself. You don't need to stare at the screen, and you can't panic-click.

### Fixed-duration trades

The trading screens on this platform use a simpler model: you choose an amount, a direction and a **duration** (for example 1, 5 or 15 minutes). The trade opens at the current market price and closes automatically when the time is up, at the market price at that moment. You can also close it early.

Duration acts as a time-based exit rather than a price-based one. The skills are the same: decide in advance why you are entering, how much you are willing to risk, and when you will leave.

> **Key idea:** Decide your exit before your entry. Professionals know where they will get out if wrong, and roughly where they will take profit if right, *before* they press Buy.

## Position Size and Exposure

How *much* you trade matters more than *what* you trade. Most accounts that blow up do so because positions were too large, not because the trader picked the wrong direction.

### Position size

Your **position size** is how much of the asset you control. It can be expressed in units (0.1 BTC) or in money (6,000 USDT worth of BTC at 60,000).

### Exposure

**Exposure** is the total value of your open positions. If you have 2,000 USDT in BTC and 1,000 USDT in ETH, your exposure is 3,000 USDT. If your account is 5,000 USDT, 60% of it is exposed to crypto price moves.

### Why size drives results

The same price move produces very different outcomes depending on size.

| Account | Position | BTC moves −3% | Effect on account |
|---|---|---|---|
| 5,000 | 500 USDT | −15 USDT | −0.3% |
| 5,000 | 2,500 USDT | −75 USDT | −1.5% |
| 5,000 | 5,000 USDT | −150 USDT | −3% |
| 5,000 | 25,000 USDT (5× leverage) | −750 USDT | −15% |

A 3% move in Bitcoin happens on an ordinary day. Notice how the last line turns an ordinary day into a disaster.

### Risk, not amount, is what matters

Beginners often ask "how much should I put in?". The professional question is "how much am I willing to *lose* on this trade?". Size is then worked out from that answer and from where your stop-loss sits. You'll learn the exact formula in Book 7, but the principle is this:

> **Key idea:** Choose the loss first, then the size. A common rule is to risk no more than 1–2% of your account on any single trade.

### Correlation: hidden exposure

Many crypto assets tend to move together. If you buy BTC, ETH and SOL at the same time, you haven't spread your risk; you have tripled your bet on "crypto goes up". When Bitcoin falls sharply, the others usually do too. The same applies in other markets: several tech stocks, or several dollar pairs, often move as one.

> **Practice:** On the demo account, set yourself a pretend balance of 1,000 USDT, even though the demo shows more. Place three trades of 50 USDT each and note how small the profit and loss feel. Then try one trade of 500 USDT and notice how differently you watch it. That feeling is what risk control is designed to manage.

## Fees, Spreads and Hidden Costs

Every trade has costs. They are small individually, but for active traders they add up to a large share of results, often the difference between profit and loss.

### The main costs

1. **Spread:** the gap between bid and ask, paid every time you enter and exit.
2. **Commission or trading fee:** a percentage or fixed amount charged by the exchange. On crypto exchanges this is commonly around 0.02–0.1% per trade, depending on the platform and your volume.
3. **Slippage:** getting a worse price than expected, especially with market orders in fast markets.
4. **Funding or overnight fees:** charged on leveraged positions held over time.
5. **Deposit, withdrawal and conversion fees:** charged when moving money in and out.

### How costs compound

> **Example:** Suppose each round trip (open and close) costs 0.15% in total. A scalper making 10 trades a day pays 1.5% of the traded amount daily. Over 20 trading days that's 30% of the amount traded, before a single trade has been wrong. A swing trader making 10 trades a *month* pays 1.5% in the same period.

This is why shorter-term trading needs a stronger edge. The more often you trade, the more your costs eat into your results.

### Costs set a minimum target

If a round trip costs 0.15%, a trade that gains 0.1% is a *loss*. Before taking a trade, check that the move you expect is comfortably larger than your costs. As a rule of thumb, your expected move should be several times your total costs.

### Spotting dishonest costs

Legitimate platforms publish their fees clearly. Be very cautious of any service that:

- Hides fees until after you deposit.
- Charges a "release fee", "tax" or "unlock fee" before you can withdraw your own money.
- Makes withdrawals slow or conditional while making deposits instant.

These are classic signs of a scam, covered in detail in Book 10.

| Cost | When paid | How to reduce it |
|---|---|---|
| Spread | Every entry and exit | Trade liquid assets at busy times |
| Commission | Every trade | Trade less often; compare fee tiers |
| Slippage | Market orders, fast moves | Use limit orders; avoid trading into news |
| Funding | Holding leveraged positions | Use less leverage; shorter holding times |

## Leverage and Margin

Leverage is one of the most misunderstood ideas in trading, and one of the most dangerous. Understand it fully before you ever use it.

### What leverage is

**Leverage** lets you control a position larger than the money you put up. With 10× leverage, 100 USDT of your own money controls a 1,000 USDT position. The money you put up is called **margin**.

### Leverage magnifies everything

Leverage doesn't change the market. It changes how strongly the market's moves hit your account.

| Leverage | Your margin | Position | Price moves +2% | Price moves −2% |
|---|---|---|---|---|
| 1× | 1,000 | 1,000 | +20 (+2%) | −20 (−2%) |
| 5× | 1,000 | 5,000 | +100 (+10%) | −100 (−10%) |
| 10× | 1,000 | 10,000 | +200 (+20%) | −200 (−20%) |
| 50× | 1,000 | 50,000 | +1,000 (+100%) | −1,000 (−100%) |

At 50×, an ordinary 2% move against you wipes out the entire margin.

### Liquidation

Platforms that offer leverage will automatically close your position if losses use up most of your margin. This is **liquidation**. With high leverage the liquidation point is very close to your entry, so normal market noise can liquidate you even if your idea was ultimately right.

> **Example:** At 20× leverage, a move of roughly 5% against you can wipe out your margin. Bitcoin can move 5% in an hour. Your view that "BTC will rise this week" might be correct, but you would be liquidated on the way.

### Why leverage hurts beginners most

- It turns small mistakes into large losses.
- It makes position size feel abstract, because the margin looks small while the exposure is huge.
- It encourages over-trading and revenge trading after losses.
- Losses on leveraged positions can grow faster than you can react.

### Using leverage responsibly

Professional traders often use little or no leverage, and when they do, they size positions so that the *risk* (distance to the stop-loss) stays within their 1–2% rule. Leverage then becomes a way to free up capital, not a way to bet bigger.

> **Warning:** If you are still learning, don't use leverage. Master position sizing and risk on unleveraged trades first. No strategy is good enough to survive oversized positions for long.

## Calculating Profit and Loss

You should always be able to work out your profit or loss by hand. It removes surprises and helps you size positions correctly.

### Using units

**Long:** profit = (exit price − entry price) × quantity

**Short:** profit = (entry price − exit price) × quantity

> **Example:** Long 0.05 BTC from 60,000 to 60,900: (60,900 − 60,000) × 0.05 = **45 USDT**.

> **Example:** Short 2 ETH from 1,700 to 1,734: (1,700 − 1,734) × 2 = **−68 USDT** (a loss).

### Using money and percentages

If you think in terms of the amount you put into a trade:

profit = amount × (percentage price change in your favour)

> **Example:** You buy with 1,000 USDT, and the price rises from 60,000 to 60,600, which is +1%. Profit = 1,000 × 1% = **10 USDT**. If it had fallen 1%, you would lose 10 USDT.

This is exactly how trades on this platform settle: your result is your amount multiplied by the percentage move between the open and close price, in your favour for a gain or against you for a loss. A small move gives a small result. That's normal, honest trading.

### Thinking in "R"

Professional traders often measure results in **R**, where 1R is the amount they risked on the trade.

- If you risk 20 USDT and make 40 USDT, that's a **+2R** trade.
- If you risk 20 USDT and lose the full 20, that's **−1R**.
- If you risk 20 USDT and make 10, that's **+0.5R**.

Thinking in R lets you compare trades of different sizes and makes your results easy to analyse. You'll use it throughout Books 7 and 9.

### Percentage gains and losses are not symmetrical

This is one of the most important facts in trading:

| Loss | Gain needed to get back to even |
|---|---|
| −10% | +11.1% |
| −20% | +25% |
| −30% | +42.9% |
| −50% | +100% |
| −75% | +300% |

Losses are much harder to recover than they are to suffer. This single table explains why risk control matters more than finding winners.

> **Practice:** Take your last five demo trades and calculate each one's result by hand using the percentage method. Check your answers against the platform's history. Then express each one in R, using whatever you *meant* to risk as 1R.

## The Life Cycle of a Trade

Let's bring everything together by following one well-managed trade from idea to review.

### 1. The idea

Something on the chart catches your attention: perhaps price is returning to a level that has held several times before. At this point you only have an *idea*, not a trade.

### 2. The plan

Before acting, you write down:

- **Direction:** long or short, and why.
- **Entry:** the price or condition that gets you in.
- **Stop-loss:** where you will admit you were wrong.
- **Target:** where you will take profit, or what will make you exit.
- **Size:** calculated from your stop distance and your risk per trade.
- **What would cancel the idea:** for example, a major news release coming up.

If you can't fill in every line, there is no trade.

### 3. The entry

You place the order exactly as planned. Not earlier because you're excited, and not bigger because you "feel sure".

### 4. Managing the position

Once in, you mostly do nothing. You don't move the stop further away to "give it room". You don't close early because of a small wiggle. If your plan includes rules for moving the stop to break-even or taking partial profit, you follow those rules, and only those.

### 5. The exit

The trade ends at your stop, your target, or your time limit. You accept the result either way.

### 6. The review

Afterwards, you record:

- Did I follow the plan exactly?
- Was the setup what I thought it was?
- What did price do after I left?
- How did I feel during the trade, and did my feelings change my actions?

> **Key idea:** A trade is "good" if you followed a sound plan, whatever the outcome. Over many trades, good process produces good results; lucky trades teach bad habits.

### A completed trade card

| Field | Entry |
|---|---|
| Date / market | 3 March · BTC/USDT · 1H chart |
| Direction | Long |
| Reason | Pullback to a level that held twice; trend up on the 4H chart |
| Entry | 59,800 |
| Stop-loss | 59,200 (risk 600 points) |
| Target | 61,000 (reward 1,200 points, 2:1) |
| Risk | 1% of account |
| Result | Target hit, +2R |
| Followed plan? | Yes, but I nearly closed early during a dip. Note for next time. |

> **Practice:** For your next five demo trades, fill in a trade card like the one above *before* entering and complete the review afterwards. Keep these cards: they are the beginning of your trading journal.
