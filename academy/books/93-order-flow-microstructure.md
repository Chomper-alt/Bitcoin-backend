# Order Flow and Market Microstructure

Charts show where prices have been, but not how they got there. **Market microstructure** is the study of how prices are actually formed: who places orders, how buyers and sellers are matched, why spreads exist and why prices sometimes jump. **Order flow** is the stream of buy and sell orders arriving in the market. Understanding both helps traders choose better order types, reduce trading costs, recognise when liquidity is thin and avoid being the trader who pays the most for every fill. It also helps you read short-term price behaviour, such as why a level holds or breaks, with more insight than a chart alone provides. This book explains the order book, the different types of market participants, the bid–ask spread, market and limit orders and how large orders move prices, reading the tape and volume tools, common order flow patterns, liquidity and how it disappears, crypto-specific microstructure, manipulation and how to protect yourself, and practical ways to use these ideas whatever your timeframe.

## How Prices Form

### Matching buyers and sellers

Most exchanges match orders through a **central limit order book**: a list of all outstanding buy and sell orders at different prices. A trade happens when a buyer and seller agree on a price, which occurs when one side accepts the other's quoted price.

### The two sides

| Term | Meaning |
|---|---|
| Bid | The highest price a buyer is currently offering |
| Ask (offer) | The lowest price a seller is currently offering |
| Spread | The difference between the ask and the bid |
| Mid price | Halfway between the bid and ask |
| Last price | The price of the most recent trade |

### Price discovery

**Price discovery** is the process by which markets find the price that balances buyers and sellers. New information, such as economic data or company news, shifts what traders are willing to pay, and the order book adjusts until a new balance is found (Book 81).

### Prices move when orders are used up

Price changes when one side's orders at the best price are used up. If buyers keep accepting the ask until all the orders at that price are filled, the next ask is higher, and the price rises. The chart you see is the record of these exchanges.

### Tick size

Prices move in minimum steps called **ticks**. A market with a large tick relative to its price, such as a low-priced stock, may have a spread of one tick that's still large in percentage terms. Tick size affects spreads, queue lengths and how finely you can place orders.

### Exchange and over-the-counter markets

Not all markets have a single central order book. Forex is largely traded **over the counter**, between banks and brokers quoting their own prices, so there's no single complete order book (Book 63). Stocks often trade across several exchanges and private venues. Crypto trades on many separate exchanges, each with its own order book.

> **Key idea:** Prices move when the orders at the best price are used up. Every trade is a match between someone accepting a price and someone who offered it.

> **Practice:** Open the order book for a market you trade and identify the bid, ask, spread and mid price. Watch how the best bid and ask change over five minutes.

## Market Participants

### Who is in the market

| Participant | Typical behaviour |
|---|---|
| Market makers | Quote both sides continuously, earning the spread |
| Institutions | Buy and sell large amounts, usually spread over time |
| Hedgers | Trade to offset risks in their business (Book 78) |
| Arbitrageurs | Exploit price differences between related markets |
| High-frequency traders | Trade very quickly on short-term patterns |
| Retail traders | Individuals trading smaller sizes |

### Why it matters who you trade with

If you consistently trade against better-informed or faster participants, you'll tend to buy just before prices fall and sell just before they rise. Individual traders usually can't win on speed or information about order flow, so their edge must come from elsewhere, such as patience, timeframe and discipline.

### Liquidity providers and takers

| Role | Action | Pays or earns |
|---|---|---|
| Maker (provider) | Places limit orders that rest in the book | Often pays lower fees or earns rebates |
| Taker | Accepts existing orders with market or marketable orders | Pays the spread and usually higher fees |

The same trader can be a maker on one trade and a taker on the next. Makers provide liquidity; takers use it.

### Market makers

Market makers continuously quote both buy and sell prices. They earn the spread when they buy at the bid and sell at the ask, but they risk being on the wrong side when prices move sharply. When uncertainty rises, they widen spreads or quote smaller sizes, which is why liquidity often shrinks just when it's most needed.

### Payment for order flow

In some stock markets, retail brokers route customer orders to wholesale market makers, who pay for the flow. Supporters say this lowers costs for retail traders; critics argue it creates conflicts of interest. Rules differ by country, and some regulators restrict or ban the practice.

### Informed and uninformed flow

Market makers try to tell the difference between orders from traders with information and routine orders. When they suspect informed trading, such as before major news, they quote wider spreads to protect themselves. This is one reason spreads widen before scheduled events (Book 84).

> **Practice:** For one market you trade, list which participants are likely to be most active and how their behaviour might affect prices at different times of day.

## The Bid–Ask Spread

### Why spreads exist

Spreads compensate market makers for the costs and risks of providing liquidity: the risk of prices moving against their inventory, the risk of trading against better-informed traders and their operating costs.

### What affects the spread

| Factor | Effect on spread |
|---|---|
| Trading volume | Higher volume, tighter spread |
| Volatility | Higher volatility, wider spread |
| Time of day | Wider in quiet sessions and around market opens and closes |
| News and events | Wider before and after major announcements |
| Competition between market makers | More competition, tighter spread |
| Price level and tick size | Minimum price steps can force wider spreads |

### Spreads at different times

The spread of the same market can vary greatly. A forex pair might have a tight spread during the overlap of the London and New York sessions and a much wider one late in the US afternoon or around the daily rollover (Book 63). Trading at liquid times is one of the simplest ways to cut costs.

### Measuring the spread

> **Example:** BTC's best bid is $99,990 and best ask is $100,000. The spread is $10, and the mid price is $99,995. As a share of the price, the spread is about 0.01%, or one basis point. A trader who buys at the ask and immediately sells at the bid loses $10 per BTC, before fees.

### Effective spread

The quoted spread is what's shown in the book; the **effective spread** is what you actually pay, based on your fill compared with the mid price at the time. Large orders or fast markets make the effective spread wider than the quoted one.

### Spreads as a cost

For short-term traders who trade often, spreads can be the largest cost. A strategy that makes many small trades can be profitable before spreads and unprofitable after them (Book 64). Comparing the spread with your typical target or average profit per trade shows how much of your edge it consumes.

> **Practice:** Record the spread of three markets you trade at three different times of day. Note when spreads are tightest and widest.

## Orders and Market Impact

### Order types and their effect

| Order | Interaction with the book |
|---|---|
| Market order | Takes liquidity immediately at the best available prices |
| Limit order | Rests in the book unless it can be filled immediately |
| Stop order | Becomes a market order when the trigger price is reached |
| Stop-limit order | Becomes a limit order when triggered; may not fill |
| Post-only order | Rests in the book only; cancelled if it would take liquidity |
| Reduce-only order | Can only reduce an existing position (Book 79) |

### Walking the book

A large market order may use up all the orders at the best price and continue to worse prices. This is called **walking the book**.

> **Example:** The asks in an order book show 1 BTC at $100,000, 0.5 BTC at $100,010, 1 BTC at $100,020 and 2 BTC at $100,050. A trader places a market order to buy 3 BTC. It fills 1 BTC at $100,000, 0.5 at $100,010, 1 at $100,020 and the final 0.5 at $100,050. The total cost is $300,050, an average of about $100,017 per BTC. Compared with the best ask, the trader paid about $17 extra per BTC, or $50 in total. The next best ask is now $100,050.

### Market impact

**Market impact** is the effect of your own order on the price. For small orders in liquid markets, it's negligible. For larger orders, or in thin markets, it can be the largest trading cost. Professional traders split large orders into smaller pieces over time to reduce impact (Book 95).

### Limit order queues

Limit orders at the same price are usually filled in the order they were placed. A new order joins the back of the queue. If price touches your limit level but doesn't trade through it, your order may not fill, because orders ahead of yours were filled first.

### Hidden and conditional orders

Some venues allow hidden orders, which don't appear in the book, and conditional orders that are only placed under certain conditions. The visible book therefore never shows all the interest at a price, which is another reason to treat it with caution.

### Stops and slippage

Stop orders become market orders when triggered. In fast markets, stops can fill far from their trigger price, especially when many stops sit at the same obvious level. Placing stops just beyond obvious levels, or using defined-risk positions, can reduce the damage (Book 42).

> **Practice:** Before your next trade, look at the order book and estimate the average fill price for your order size. Compare it with the actual fill.

## Reading the Tape and Volume

### Time and sales

The **time and sales** feed, sometimes called **the tape**, lists every trade: its time, price, size and, often, whether it was at the bid or ask.

| Tape observation | Possible meaning |
|---|---|
| Many trades at the ask | Aggressive buying |
| Many trades at the bid | Aggressive selling |
| Large trades appearing suddenly | Institutional activity or liquidations |
| Rapid trading with little price change | Large resting orders absorbing flow |

### Large trades

Unusually large trades on the tape draw attention, but their meaning is unclear. A large buy could be a new position, a short being closed or a hedge for an options trade. Context, such as where price is and what happens next, matters more than the trade itself.

### Aggressor side

Each trade has an **aggressor**, or initiator: the side that accepted the other's price. A trade at the ask was initiated by a buyer; a trade at the bid by a seller. Aggressive buying or selling shows urgency.

### Volume delta

**Delta** is the difference between volume traded at the ask (aggressive buying) and at the bid (aggressive selling) over a period. **Cumulative volume delta** adds these up over time.

| Pattern | Possible interpretation |
|---|---|
| Rising price, rising delta | Buying pressure supports the move |
| Rising price, falling delta | Rise may be driven by sellers withdrawing, or weakening |
| Falling price, rising delta | Buyers absorbing selling; possible support |

These are clues, not signals. Delta can be distorted by how exchanges report trades and by trading split across venues.

### Opening and closing auctions

Many stock exchanges open and close with **auctions**, where orders are collected and matched at a single price. Closing auctions often account for a large share of the day's volume, because index funds and institutions trade at the closing price (Book 68).

### Volume profile

A **volume profile** shows how much volume traded at each price over a period, rather than over time. Prices with high volume often act as areas of agreement, where price may pause; prices with low volume are often passed through quickly.

> **Practice:** Watch the time and sales feed of a liquid market for 15 minutes around a key level. Note whether trades occur mainly at the bid or ask as price approaches it.

## Order Flow Patterns

### Absorption

**Absorption** occurs when heavy aggressive selling hits the bid, but price doesn't fall, because large buy orders keep absorbing it. It can signal that a large buyer is accumulating. The reverse occurs at resistance.

### Imbalance

An **imbalance** occurs when aggressive buying greatly exceeds aggressive selling, or the reverse, at particular prices. Some footprint charts, which show volume at the bid and ask for each price within a bar, highlight these imbalances. Clusters of imbalances can mark areas where one side was particularly aggressive.

### Exhaustion

**Exhaustion** occurs when a move continues on decreasing aggressive volume, suggesting that fewer traders are willing to push further. It can precede reversals, though it's easier to see in hindsight than in real time.

### Failed breakouts and trapped traders

When price breaks a level and quickly returns, traders who entered on the breakout are left with losing positions. As they exit, their orders can push price further in the opposite direction. Watching for these failed breakouts can offer useful trade ideas (Book 28).

### Iceberg orders

An **iceberg order** shows only a small part of its size in the order book. As the visible portion fills, more appears at the same price. Repeated refilling at one level can reveal a hidden large order.

### Stop runs

Prices sometimes move quickly through obvious levels where many stops are placed, triggering them, then reverse. These **stop runs** happen because the triggered stops become market orders, briefly adding fuel to the move. Once the stops are used up, the move can fade.

> **Example:** BTC has formed a clear low at $95,000, with many traders' stops just below. Price dips to $94,700, triggering a burst of selling as stops convert to market orders. Large buyers absorb the selling, and within an hour price is back above $95,500. Traders whose stops sat at the obvious level were filled near the low of the move.

### Reading the order book over time

Watching how the book changes is more useful than a single snapshot. Orders that repeatedly appear and disappear as price approaches are less reliable than orders that remain and fill. Tools that display the book's history as a heat map can help, though they're still affected by cancellations.

### Caution with patterns

Order flow patterns are easy to over-interpret. Visible orders can be cancelled, trading is spread across venues and fast participants react quicker than any human. Treat order flow as context for decisions, combined with structure and risk management, not as a precise signal.

> **Practice:** Find three examples on your charts where price briefly broke an obvious level and reversed. Note what volume and delta did during each.

## Liquidity and How It Disappears

### Depth

**Market depth** is the volume of orders available near the current price. Deep markets absorb large orders with little impact; thin markets move sharply on small orders.

### Market depth and volatility

Depth and volatility are closely linked. When depth is thin, smaller orders move prices more, increasing volatility; higher volatility in turn makes market makers quote less depth. This feedback loop helps explain why calm markets can turn violent quickly.

### When liquidity vanishes

| Situation | Why liquidity falls |
|---|---|
| Major news releases | Market makers pull orders to avoid being picked off |
| Weekends and holidays | Fewer participants |
| Market opens and closes | Order imbalances; changing participants |
| Crises | Uncertainty causes market makers to withdraw |
| Small-cap stocks and small tokens | Few participants at any time |

### Flash crashes

When liquidity disappears and large orders arrive, prices can move very far very quickly, then recover. These **flash crashes** have occurred in stocks, currencies and crypto. Stop orders placed in thin markets can be filled at extreme prices during such events.

### Liquidity and position size

As accounts grow, liquidity becomes more important. A position that's easy to enter may be hard to exit quickly in a crisis. Before taking a large position, consider how long it would take to exit without moving the price significantly (Book 95).

### Visible orders can be withdrawn

Orders shown in the book aren't commitments. They can be cancelled in milliseconds. Large visible orders that seem to support a price may disappear as price approaches, so don't assume visible depth will be there when needed.

### Protecting yourself

| Practice | Reason |
|---|---|
| Trade liquid markets at liquid times | Lower costs and fewer extreme fills |
| Avoid market orders in thin conditions | Limit the price you accept |
| Reduce size around news | Spreads widen and liquidity thins (Book 35) |
| Avoid placing stops exactly at obvious levels | Reduce exposure to stop runs |
| Use defined-risk positions when gaps are likely | Losses are capped (Book 77) |

> **Practice:** Compare the order book depth of a major market and a small one. Calculate how much a $10,000 market order would move each.

## Crypto Microstructure

### Fragmented markets

Crypto trades on many exchanges, each with its own order book and prices. Arbitrageurs keep prices close, but in volatile periods differences can widen. Your fills depend on the exchange you use, not an average price.

### Perpetual swaps and liquidations

On perpetual swap markets, leveraged positions are automatically closed when margin runs out (Book 79). Large price moves can trigger waves of **liquidations**, which act like forced market orders, pushing price further and triggering more liquidations. These **liquidation cascades** produce some of crypto's sharpest moves.

| Signal | Possible meaning |
|---|---|
| Rapid rise in open interest with high funding | Crowded leveraged longs; vulnerable to a long squeeze (Book 74) |
| Large liquidation volumes | Forced selling or buying driving price |
| Funding turning sharply negative | Crowded shorts; vulnerable to a squeeze |

### Maker and taker fees

Crypto exchanges usually charge lower fees to makers than takers. The difference adds up for active traders.

> **Example:** A trader makes 100 round-trip trades a month, each $10,000 in size. At an example taker fee of 0.05% on each side, fees total $1,000 a month. At an example maker fee of 0.02%, fees would be $400. The $600 difference is significant for a strategy that targets small moves. Check the actual fee schedule of the exchange you use.

### Decentralised exchanges

On decentralised exchanges, many trades happen through **automated market makers**: pools of tokens that set prices by formula rather than an order book (Book 62). Larger trades move the price more, and transactions visible before confirmation can be exploited by other traders. Set slippage limits carefully.

### 24/7 trading

Crypto trades continuously, but liquidity varies. Weekends and the hours when both Asian and US markets are quiet usually see thinner books and occasionally sharper moves (Book 57).

> **Practice:** Compare the spread and depth of BTC on two exchanges at the same moment. Note any differences in price and liquidity.

## Manipulation and Protection

### Common forms of manipulation

| Practice | Description | Status |
|---|---|---|
| Spoofing | Placing large orders with no intention of filling them, to mislead others | Illegal in major regulated markets |
| Wash trading | Trading with oneself to create false volume | Illegal in regulated markets; reported in parts of crypto |
| Pump and dump | Promoting an asset to raise its price, then selling (Book 10) | Illegal in regulated markets |
| Layering | Placing several orders at different prices to create a false impression of depth | Illegal in major regulated markets |

### Front-running

**Front-running** means trading ahead of a known large order to profit from its impact. It's illegal for brokers handling client orders in regulated markets. On public blockchains, pending transactions are visible, and automated traders sometimes trade ahead of them; using reasonable slippage limits reduces the damage.

### Fake volume

Some smaller crypto exchanges have reported volume that independent research suggested was inflated. Rely on reputable exchanges and on data from multiple sources rather than a single venue's reported volume.

### Reporting suspected manipulation

If you suspect manipulation on a regulated market, regulators accept reports from the public. On crypto exchanges, report concerns to the exchange and, where one exists, the relevant regulator. Avoid trading assets where manipulation seems likely rather than trying to profit from it.

### Small markets are easier to manipulate

Thinly traded assets, such as small tokens and penny stocks, are much easier to move with modest amounts of money. The smaller the market, the more caution is needed with apparent breakouts and volume spikes (Book 59).

### Protecting yourself

- Trade liquid assets on reputable, regulated venues where possible.
- Be sceptical of sudden volume spikes in small assets.
- Don't rely on large visible orders as support or resistance.
- Avoid assets promoted heavily on social media.

> **Practice:** Choose a small token or stock and examine its order book depth and volume history. Note how easily its price could be moved.

## Common Mistakes and a Practice Plan

### Using microstructure on any timeframe

| Timeframe | Practical uses |
|---|---|
| Scalping and day trading | Reading the tape, order book and delta for timing |
| Swing trading | Choosing order types and times to reduce costs |
| Position trading | Avoiding thin periods for entries and exits |
| All traders | Understanding slippage, spreads and liquidity risks |

### Common mistakes

| Mistake | Better habit |
|---|---|
| Ignoring the spread | Measure it against your average profit |
| Market orders in thin markets | Use limit orders and check depth |
| Trusting visible orders | Remember orders can be cancelled |
| Stops at obvious levels | Place them where the idea is wrong, with a buffer |
| Over-interpreting order flow | Use it as context, not a signal |
| Ignoring fees | Compare maker and taker costs |
| Trading small, manipulable assets heavily | Prefer liquid markets |

### A four-week practice plan

1. **Week 1:** observe the order book, spread and depth in your markets at different times.
2. **Week 2:** record expected and actual fills for every trade.
3. **Week 3:** watch the tape and delta around key levels.
4. **Week 4:** review your order types, timing and fees, and change one habit to reduce costs.

> **Key idea:** Prices form through orders meeting in the book. Understanding spreads, depth, order types and liquidity helps you pay less for every trade and avoid the moments when markets are most dangerous.

> **Practice:** Add a "fill quality" column to your journal, recording the difference between your expected and actual price on every trade (Book 50).
