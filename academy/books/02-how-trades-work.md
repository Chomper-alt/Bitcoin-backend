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

That said, many beginners find shorting harder emotionally, because they are betting "against" something. It is worth practising both directions on the Futures side of practice trading, which lets you go long or short, until each feels equally natural.

### Long and short in practice trading

Practice trading has the same two sides as a real exchange:

- **Spot:** you **buy** a coin with your practice balance and **sell** it later. You can only sell what you own, so a spot trade profits only when the price rises.
- **Futures:** **long** means you expect the price to be *higher* when you close; **short** means you expect it to be *lower*.

Your profit or loss is proportional to how far the price moves in your favour or against you, as you will see in the profit-and-loss chapter.

| Your view | Action | Wins if price... | Loses if price... |
|---|---|---|---|
| Price will rise | Buy (long) | Rises | Falls |
| Price will fall | Sell (short) | Falls | Rises |

> **Practice:** On the Futures side of practice trading, place one small trade in each direction on BTC/USDT, a long and a short, with the same margin and 1× leverage, and close each after the same amount of time. Before each one, write one sentence explaining why you chose that direction. Afterwards, check whether your reason was right, and whether you won or lost anyway. They are not always the same thing.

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

### Orders in practice trading

Practice trading works the same way. You choose a **market** order (fills now) or a **limit** order (waits for your price), and you can add a **stop-loss**, a **take-profit** and a **trailing stop** (Book 42). The server watches them every few seconds, even with the page closed, and closes the position when one is reached. Your entry, stop and target are drawn on the chart, and you can drag the stop and target lines to move them. Before you place the order, the ticket shows your buy price, the fee, your break-even price after fees, the loss at your stop, the profit at your target and the risk-to-reward ratio.

> **Key idea:** Decide your exit before your entry. Professionals know where they will get out if wrong, and roughly where they will take profit if right, *before* they press Buy.

## Inside an Order: From Click to Fill

When you press Buy, a lot happens in a fraction of a second. Knowing what goes on between your click and your fill helps you choose the right order, understand why you sometimes get a worse price than you expected, and avoid a few expensive surprises.

### The journey of an order

1. **You submit the order.** It contains the market, the side (buy or sell), the quantity, the order type, and any price limits.
2. **The platform checks it.** Do you have enough balance or margin? Is the size within limits? Is the market open?
3. **The order reaches the matching engine.** This is the system at the exchange that keeps the order book and pairs buyers with sellers.
4. **It's matched or it waits.** A market order is matched immediately against resting orders; a limit order that can't be matched yet joins the order book and waits.
5. **You receive a fill.** The platform reports the price and quantity filled, and your position and balance update.

### Matching priority

Most exchanges match orders by **price, then time**. The best price is filled first; among orders at the same price, the one that arrived first is filled first. That's why a limit order placed early at a popular price can be filled while a later order at the same price isn't.

### Walking the book

A market order takes liquidity from the other side of the book, level by level, until it's complete.

> **Example:** You place a market buy for 2 BTC. The asks are 0.5 BTC at 60,005, 0.8 BTC at 60,010 and 3 BTC at 60,020. You're filled 0.5 at 60,005, 0.8 at 60,010 and 0.7 at 60,020. Your **average fill price** is (0.5 × 60,005 + 0.8 × 60,010 + 0.7 × 60,020) ÷ 2 = **60,012.25**. The bigger your order relative to the liquidity on the book, the further it walks and the worse your average price.

### Partial fills

A limit order may be filled only partly: some of your quantity trades, and the rest keeps waiting. This is normal. Your plan should say what to do if only part of an entry fills. For example, keep the stop and target on the filled part and cancel the rest after a set time.

### Time in force

Many platforms let you choose how long an order stays active:

| Setting | Meaning | Typical use |
|---|---|---|
| GTC (good 'til cancelled) | Stays on the book until filled or cancelled | Planned limit entries and targets |
| Day | Cancelled at the end of the trading day | Stock and futures day trading |
| IOC (immediate or cancel) | Fill whatever is possible now, cancel the rest | Avoiding stale partial orders |
| FOK (fill or kill) | Fill the whole order now or nothing | When a partial position is useless |
| Post-only | Only rests on the book; cancelled if it would match immediately | Paying lower "maker" fees |

### Maker and taker fees

Many exchanges charge different fees depending on whether your order **adds** liquidity (a resting limit order, the **maker**) or **removes** it (a market order or an aggressive limit, the **taker**). Taker fees are usually higher. Over hundreds of trades, using limit orders where sensible can make a real difference to your costs.

### Stop orders in fast markets

A stop-loss is usually a **stop-market** order: when price touches your stop, it becomes a market order. In a fast or thin market, that market order may be filled well beyond your stop price. Some platforms offer **stop-limit** orders, which become limit orders instead. They protect your price but may not fill at all if the market gaps past them, leaving you in a losing trade. For most traders, a stop-market order with a sensible position size is the safer choice: occasional slippage is better than an open-ended loss.

> **Key idea:** The price on your screen is not a promise. It's the last trade. What you actually get depends on the order book at the moment your order arrives.

> **Practice:** Find a quiet period and a busy period on the practice chart. Imagine placing a large market order in each. Which would you expect to fill closer to the screen price, and why? Write down your answer in terms of liquidity and the order book.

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

> **Practice:** On the practice account, set yourself a pretend balance of 1,000 USDT, even though your practice balance is larger. Place three trades of 50 USDT each and note how small the profit and loss feel. Then try one trade of 500 USDT and notice how differently you watch it. That feeling is what risk control is designed to manage.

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

## Holding Positions: Time, Funding and Overnight Costs

Opening and closing a trade has costs, and so does keeping it open. These holding costs are easy to forget because they arrive slowly, but for trades held for days or weeks they can turn a winner into a loser.

### Why holding a position can cost money

When you trade with borrowed money or through a derivative, someone is effectively lending you money or an asset. That lender charges for it, just as a bank charges interest on a loan.

### Common holding costs

| Product | Holding cost | How it works |
|---|---|---|
| Margin (spot with borrowing) | Interest on borrowed funds | Charged daily or hourly on the amount borrowed |
| Short selling stocks | Borrow fee | Paid to whoever lends you the shares; very high for hard-to-borrow stocks |
| Forex CFDs or spot FX via a broker | Overnight "swap" or rollover | Based on the interest-rate difference between the two currencies; can be a cost or a small credit |
| Crypto perpetual futures | Funding payments | Paid between longs and shorts, usually every 8 hours, to keep the contract near the spot price |
| Dated futures | Built into the price | The difference from the spot price reflects interest and storage costs |

### Funding rates in crypto

Perpetual futures have no expiry date, so exchanges use **funding** to keep their price close to the underlying asset. When most traders are long and the perpetual trades above the spot price, longs pay shorts. When most are short, shorts pay longs.

> **Example:** You hold a 5,000 USDT long perpetual position. The funding rate is +0.01% every 8 hours. You pay 5,000 × 0.0001 = **0.50 USDT** three times a day, about **1.50 USDT** daily, or roughly **45 USDT** over 30 days. That's 0.9% of the position, before any price movement. In heated markets funding can be several times higher.

### Time works against some trades

- The longer you hold, the more holding costs add up.
- The longer you hold, the more likely you are to experience large news events or weekend moves.
- For options (covered in a later book), the passage of time directly reduces the value of a bought option.

### Costs in practice trading

Practice trading charges what a real exchange does, so your results include costs. Every spot fill pays 0.1% of its value and every futures fill pays 0.05% of the position size, and each crosses a small spread. On futures, longs pay shorts funding of 0.01% of the position value every 8 hours, so the example above works the same way there. A position has no time limit: it stays open until you close it, or until it reaches your stop-loss, your take-profit or, on futures, its liquidation price. Check the break-even price on the order ticket before you enter: the price has to clear both fees before the trade is in profit.

### Including holding costs in your plan

Before holding any position beyond a short period, ask:

1. What does this position cost per day to hold?
2. How many days do I expect to hold it?
3. Is my expected profit comfortably larger than the total holding cost plus trading costs?

> **Key idea:** A trade that needs weeks to work should be held with little or no leverage. Leverage and long holding periods together are expensive and dangerous.

> **Practice:** Look up the current funding rate for BTC perpetual futures on any major exchange's public market page. Calculate what holding a 1,000 USDT position for one week would cost at that rate. Then compare it with what you'd hope to make on a typical swing trade.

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

This is how practice trades settle too, before costs: your result is your amount multiplied by the percentage move between your entry and exit, in your favour for a gain or against you for a loss, and then the fees come off. A small move gives a small result, and a very small one can be wiped out by fees. That's normal, honest trading.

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

> **Practice:** Take your last five practice trades and calculate each one's result by hand using the percentage method. Check your answers against the platform's history. Then express each one in R, using whatever you *meant* to risk as 1R.

## Common Mistakes When Placing Trades

Many trading losses have nothing to do with analysis. They come from simple mistakes in placing and handling orders. The good news is that these mistakes are entirely avoidable with a little care and a consistent routine.

### Execution mistakes

- **Wrong direction.** Clicking Sell when you meant Buy happens more often than anyone admits, especially when rushed. Read the confirmation before submitting.
- **Wrong size.** Mixing up units (0.1 BTC vs 0.01 BTC, or a position size in coins vs in dollars) can make a trade ten times larger than intended. Always check the money value of the position before you submit.
- **Wrong market.** BTC/USDT and BTC/USD, or a spot market and a perpetual futures market, can look similar on a crowded screen.
- **Market orders in thin markets.** In a quiet market or a small coin, a market order can walk far through the order book, giving a much worse price than you expected.

### Risk mistakes

- **No stop-loss**, or a mental stop you don't actually act on.
- **Moving the stop further away** as price approaches it.
- **Averaging down:** adding to a losing position to "lower the average price". This turns a small planned loss into a large unplanned one.
- **Trading too large after a win** or to recover a loss.

### Planning mistakes

- **Entering without an exit plan.** If you don't know where you'd take profit or admit you're wrong, you'll make that decision emotionally later.
- **Ignoring costs,** especially on small, frequent trades where fees and spreads take a big share of each gain.
- **Trading into scheduled news** without realising it was due.
- **Over-trading:** taking trades because you're bored or want action, rather than because your setup appeared.

### A pre-submit checklist

Before you press the button, take five seconds to check:

| Check | Question |
|---|---|
| Market | Is this the exact market I intended? |
| Direction | Buy or sell: is it what my plan says? |
| Size | What is the money value of this position, and does it match my risk rule? |
| Order type | Market or limit? Does it suit current liquidity? |
| Exit | Do I know where my stop and target are, or how long I'll hold? |
| News | Is a major announcement due during this trade? |

> **Warning:** Many platforms let you skip order confirmations for speed. Don't, especially while you're learning. A one-second confirmation screen prevents some of the most expensive mistakes in trading.

> **Example:** A trader intends to buy 500 USDT of SOL. In a hurry, they type 500 into the quantity field, which is measured in SOL, not USDT. At 73 USDT per SOL, the order is for about 36,500 USDT. Their account doesn't allow it, so the order is rejected and nothing happens. On a platform with leverage enabled, the same mistake could have opened a position more than 70 times the intended size.

> **Practice:** Write your own version of the pre-submit checklist and keep it next to your screen. Use it for every practice trade for two weeks, until checking each line becomes automatic.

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

> **Practice:** For your next five practice trades, fill in a trade card like the one above *before* entering and complete the review afterwards. Keep these cards: they are the beginning of your trading journal.
