# On-Chain Analysis

Public blockchains record every transaction for anyone to see. That transparency creates a kind of market data that doesn't exist in traditional finance: you can watch coins move onto and off exchanges, see how long holders have kept their coins, estimate the average price at which the market bought, and track the activity of miners and large holders. This field is called **on-chain analysis**. Used well, it adds useful context to price charts, showing who is buying and selling and whether the market is in profit or loss. Used badly, it produces confident stories from ambiguous data. This book explains how on-chain data works, the main families of metrics, how to read exchange flows, holder behaviour, profit-and-loss measures, miner data and large-holder activity, what Ethereum and stablecoin data add, and how to use all of it carefully alongside your trading strategy.

## What On-Chain Analysis Is

### Data from the blockchain itself

**On-chain analysis** studies data recorded on a blockchain: transactions, balances, addresses and the age of coins. Because Bitcoin's and Ethereum's records are public, anyone can analyse them, though in practice most traders use specialised data services that process the raw data into charts.

### How it differs from other analysis

| Type | What it studies | Typical question |
|---|---|---|
| Technical analysis | Price and volume on exchanges (Books 3–6) | Where are the key levels and trends? |
| Fundamental analysis | Supply, adoption, economics (Books 57–60) | What is the asset worth? |
| Derivatives data | Funding, open interest, liquidations (Book 57) | How leveraged is the market? |
| On-chain analysis | Movements and holdings on the blockchain | Who is holding, buying or selling, and at what cost? |

### What it can and can't see

On-chain data shows coins moving between addresses. It doesn't directly show trades inside an exchange, which happen on the exchange's own records, and it doesn't show derivatives positions. A large share of daily trading never touches the blockchain at all.

### Privacy

The same transparency that enables on-chain analysis also means your own transactions can be traced. If you ever hold real crypto, remember that anyone who links an address to you can see its history and balance. Be careful about sharing addresses publicly, and never post screenshots that reveal your holdings.

### Who uses it

| User | Purpose |
|---|---|
| Long-term investors | Judging whether the market is cheap or expensive over cycles |
| Swing and position traders | Context for trends and turning points |
| Analysts and researchers | Understanding adoption and behaviour |
| Short-term traders | Occasional alerts about large movements |

On-chain data works best on longer timeframes. Day traders and scalpers rarely find it useful for timing individual trades (Books 31–34).

> **Key idea:** On-chain analysis uses the public record of blockchain activity to understand holder behaviour, flows and cost basis. It complements price charts but sees only part of the market.

> **Practice:** Open a free on-chain data website and list five metrics it offers. For each, note whether you think it would suit short-term or long-term analysis.

## How On-Chain Data Works

### Addresses and entities

A blockchain records **addresses**, not people. One person or organisation can control thousands of addresses, and one address, such as an exchange's, can hold coins for millions of customers. Data services use **clustering**, grouping addresses that appear to belong to the same owner, to estimate **entities**.

| Level | Example | Reliability |
|---|---|---|
| Address | A single string on the blockchain | Exact, but says little alone |
| Entity | A cluster of addresses believed to share an owner | Estimated; can be wrong |
| Label | "Exchange", "miner", "fund" | Depends on the data provider's research |

### Bitcoin's coin structure

Bitcoin tracks coins as **unspent transaction outputs** (UTXOs), chunks of BTC created by transactions and waiting to be spent. Each UTXO has a creation time and the price at that time. This lets analysts measure how old coins are and at what price they last moved, which is the basis of many metrics in this book.

### Ethereum's account structure

Ethereum tracks balances in **accounts**, more like bank balances, and records smart contract activity in detail (Book 58). Its data is richer for applications, such as DeFi and stablecoin flows, but metrics based on coin age are less common.

### Free and paid data

Basic metrics, such as exchange flows, realised price and hash rate, are available free on several websites. More detailed data, faster updates and entity-level breakdowns often require subscriptions. Start with free sources; pay only if your journal shows that a specific metric improves your decisions (Book 56).

### Data providers differ

Different services use different clustering methods and labels, so the same metric can show different values on different websites. Pick one provider for each metric and stay consistent, rather than comparing numbers across services.

### Revisions

On-chain metrics can be revised as providers relabel addresses or improve their methods. A signal that looked clear in real time may look different after revision. Be cautious about back-tested claims that use today's revised data (Book 40).

> **Practice:** Look up one large exchange's known wallets on a block explorer or data service. Note how many addresses are labelled and the total balance shown.

## Exchange Flows

### Inflows and outflows

| Flow | What it often means |
|---|---|
| Inflows to exchanges | Coins moving where they can be sold; potential selling pressure |
| Outflows from exchanges | Coins moving to private wallets; often long-term holding |
| Net flow | Inflows minus outflows |

> **Example:** Over a day, 12,000 BTC flows into exchanges and 9,000 BTC flows out, a net inflow of 3,000 BTC. At $60,000, that's $180 million of BTC newly available on exchanges. If the price is already weak, traders may read it as a sign of more selling to come; but the coins might equally be used as collateral or moved between an exchange's own wallets.

### Exchange reserves

The total balance held on exchanges is called **exchange reserves**. Over several years, Bitcoin's exchange reserves have generally trended down as more holders moved coins to self-custody and to ETF custodians. A sustained rise in reserves can signal growing intention to sell.

### Large deposits

Single large deposits, from whales, miners or long-dormant wallets, sometimes precede selling. Alert services report them in real time. But a deposit isn't a sale: coins can sit on an exchange for months, or be used for something else.

### Stablecoin flows

Stablecoin inflows to exchanges are often read as buying power arriving, the opposite of BTC inflows (Book 60). Combining the two, BTC inflows rising while stablecoin inflows fall, gives a more bearish picture than either alone, and the reverse is more bullish.

### Exchange flows on different timeframes

Daily flows are noisy. Many analysts smooth them with a 7-day or 30-day average, or look at the change in reserves over weeks. A single large day matters less than a persistent trend in the same direction.

### Pitfalls

| Pitfall | Why it matters |
|---|---|
| Internal transfers | Exchanges move coins between their own wallets, creating false flows |
| Mislabelled wallets | An unlabelled exchange wallet makes flows look like private transfers |
| ETF and custodian flows | Large institutional movements may not involve exchanges |
| Derivatives collateral | Coins sent to exchanges may back futures positions, not be sold |

> **Practice:** Track daily BTC net exchange flows for two weeks alongside the price. Note whether large net inflows were followed by falls within the next few days.

## Holder Behaviour

### Coin age

Because each coin's last movement is permanently recorded, analysts can measure how long coins have been held without moving. Coins that haven't moved for a long time are usually held by investors with strong conviction; coins that move often belong to traders.

### Long-term and short-term holders

A common convention divides holders by how long their coins have stayed still:

| Group | Typical definition | Behaviour |
|---|---|---|
| Short-term holders | Coins moved within about the last 155 days | React quickly to price; sell in fear and greed |
| Long-term holders | Coins unmoved for longer | Accumulate in bear markets; sell into strong rallies |

### The cycle of supply

Historically, long-term holders have tended to accumulate during bear markets, so their share of supply rises, and to distribute into strong rallies, so their share falls as coins move to newer buyers. When long-term holders sell heavily into a rising market, it has sometimes coincided with later stages of a cycle.

### Dormant coins waking up

When very old coins, untouched for five or ten years, suddenly move, it attracts attention. Sometimes these are early holders selling; sometimes they're simply moving coins to new wallets for security. Metrics such as **coin days destroyed**, which weight each coin moved by how long it was held, highlight these events.

> **Example:** A wallet holding 2,000 BTC that hasn't moved in nine years sends its coins to a new address. Alerts spread on social media and the price dips 2%. A week later, the coins still haven't reached an exchange. The movement was a security change, not a sale, and the price recovers.

### Supply held by recent buyers

The share of supply held by recent buyers tends to rise in strong rallies, as new money arrives and older holders sell to them. A very high share of supply held by recent buyers has historically coincided with overheated markets, because recent buyers are more likely to sell in a sharp fall.

### Accumulation and distribution

Some metrics track whether addresses of a given size are growing their balances (**accumulation**) or reducing them (**distribution**). Rising balances among large holders during price weakness can suggest strong hands buying; falling balances during rallies can suggest them selling. As with all entity data, check what the provider counts as a single holder.

> **Practice:** Find a chart of long-term holder supply. Mark the periods over the last few years when it rose and fell, and compare them with BTC's price.

## Profit and Loss Metrics

These metrics estimate what holders paid for their coins and whether they're sitting on gains or losses, which affects how likely they are to sell.

### Realised price

**Realised price** is the average price at which all coins last moved, a rough estimate of the market's average cost.

> **Example:** Imagine a market with three coins. One last moved at $20,000, one at $40,000 and one at $60,000. The realised price is (20,000 + 40,000 + 60,000) ÷ 3 = $40,000. If the market price is $50,000, the average holder is 25% in profit.

Historically, Bitcoin's price has spent relatively little time below its realised price, mainly near the bottoms of deep bear markets.

### MVRV

**MVRV = market value ÷ realised value**, or equivalently, price ÷ realised price.

In the example, 50,000 ÷ 40,000 = 1.25.

| MVRV | Typical interpretation |
|---|---|
| Below 1 | Average holder in loss; historically near deep lows |
| 1–2 | Moderate profit |
| Above about 3 | Large unrealised profits; historically near some cycle highs |

These thresholds come from past cycles and have shifted over time. They're context, not rules.

### NUPL

**Net unrealised profit and loss (NUPL)** expresses the same idea as a share of market value:

**NUPL = (market value − realised value) ÷ market value**

In the example, market value is 3 × $50,000 = $150,000 and realised value is $120,000, so NUPL = 30,000 ÷ 150,000 = 0.2. Analysts often label ranges of NUPL with names such as "fear", "optimism" and "euphoria".

### SOPR

The **spent output profit ratio (SOPR)** looks at coins actually moved each day: the price when sold divided by the price when last moved.

| SOPR | Meaning |
|---|---|
| Above 1 | Coins moved today are, on average, sold at a profit |
| Below 1 | Coins moved today are, on average, sold at a loss |
| Bouncing off 1 | In uptrends, holders often refuse to sell at a loss, so 1 can act as support |

### Why cost basis matters

People behave differently depending on whether they're in profit or loss. Holders at a loss often wait to sell at break-even, creating supply as the price approaches their cost. Holders sitting on large gains may take profits as rallies extend. Cost-basis metrics try to measure where these pressures might sit.

### Short-term holder cost basis

The realised price of short-term holders alone, their average cost, is closely watched. In uptrends, the price often finds support near it, because recent buyers defend their break-even. In downtrends, it can act as resistance, as recent buyers sell to get out at break-even.

> **Practice:** Find today's realised price, MVRV and short-term holder cost basis for BTC. Write one sentence on what each suggests about the market's current position.

## Miner Data

### Why miners matter

Miners receive all newly created BTC and must cover large running costs (Book 57). Their selling is a steady source of supply, and changes in it can matter, especially around halvings.

### Key miner metrics

| Metric | What it shows |
|---|---|
| Hash rate | Total mining power; long-term health of the network |
| Miner revenue | Subsidy plus fees, in BTC and dollars |
| Miner balances | Whether miners are holding or selling their coins |
| Miner flows to exchanges | Coins sent for potential sale |
| Hash price | Revenue per unit of mining power; profitability |

### Miner stress

When price falls or the subsidy halves, less efficient miners may struggle. They may sell reserves, switch off machines or go out of business. Periods of **miner capitulation**, falling hash rate and heavy miner selling, have historically appeared near some market lows, as the weakest sellers are forced out.

### Hash ribbons

One popular indicator compares short- and long-term moving averages of hash rate. When the short-term average falls below the long-term one, it suggests miner stress; when it crosses back above, some analysts read it as the end of capitulation. Like any indicator, it has produced both good and poor signals.

### Fees as a share of revenue

As the subsidy keeps halving, transaction fees will need to make up more of miners' income to keep the network secure. The share of revenue from fees is watched as a long-term health measure. Bursts of high fees, during congestion or popular new uses of block space, can temporarily boost miner income.

### Miners are a shrinking influence

Each halving reduces new supply, so miners' selling becomes a smaller share of daily trading over time. ETF flows and large holders now usually matter more for price.

> **Example:** After a halving, a miner's revenue in BTC halves overnight. With unchanged costs of $40,000 per BTC mined and a price of $55,000, they still profit; but if the price falls to $38,000, they lose money on every coin and may sell reserves to stay in business. Several miners doing the same can add selling pressure during an already weak market.

> **Practice:** Find the current hash rate trend and miner balance trend. Write down whether miners appear to be under stress or comfortable.

## Large Holders and Entity Tracking

### Whales

**Whales** are holders with very large balances, often thousands of BTC or more. Their trades can move the market, and many traders follow alerts about their transactions.

### Following known entities

Some entities are publicly identified and widely tracked: exchanges, ETF custodians, companies holding BTC, governments holding seized coins, and failed firms whose assets are being distributed. Large movements by these entities can be meaningful.

| Entity movement | Possible meaning |
|---|---|
| Government-seized coins moving to an exchange | Potential sale; often attracts attention |
| Failed exchange or lender distributing coins to creditors | Creditors may sell what they receive |
| Company treasury buying | Demand; often announced publicly too |
| ETF custodian balances changing | Investor flows into or out of ETFs |

### The limits of whale watching

Most whale alerts are noise: exchanges rebalancing, custodians reorganising, or holders moving coins between their own wallets. Even genuine whale selling may be absorbed without much effect in a deep market. Reacting to every alert leads to overtrading (Book 49).

### Large sales are often announced

Some of the largest planned sales, such as creditor distributions from failed firms or government auctions of seized coins, are announced in court documents or official statements well in advance. Markets often move on the announcement rather than on the eventual on-chain transfer, so by the time coins move, much of the effect may already be priced in.

### Smart money?

Some services label wallets as "smart money" based on past success. Treat these labels with caution: past performance in a few trades may be luck, wallets may be mislabelled, and copying someone else's trades without their plan, size or exit rarely works.

> **Practice:** Follow a whale-alert feed for a week. For each large movement, note whether the price moved significantly in the following 24 hours. Count how many alerts were followed by meaningful moves.

## Ethereum, Stablecoin and DeFi Data

### Ethereum activity

| Metric | What it shows |
|---|---|
| Active addresses | Rough measure of network use |
| Gas used and fees | Demand for block space (Book 58) |
| ETH burned | Fee activity removing supply |
| Staking deposits and withdrawals | Changes in staked ETH |
| Layer-2 activity | Where use is growing |

### Stablecoin data

Stablecoin supply, issuance, redemptions and exchange balances indicate money entering or leaving crypto (Book 60). Large new issuance by a major stablecoin is often watched as a sign of incoming demand, though it can also reflect institutional settlement.

### DeFi data

| Metric | What it shows |
|---|---|
| Total value locked (TVL) | The value of assets deposited in DeFi protocols |
| Borrowing rates | Demand for leverage on-chain |
| Liquidation levels | Prices at which large on-chain loans would be liquidated |
| Decentralised exchange volume | Trading activity outside centralised exchanges |

### On-chain liquidation levels

Large DeFi loans backed by ETH or BTC have visible liquidation prices. When many cluster at one level, a move to that level can trigger forced selling that pushes the price further, similar to clusters of stops (Book 42). Traders sometimes mark these levels alongside their chart levels.

### Other blockchains

Many other blockchains publish data too, but coverage by analytics services is thinner, labels are less reliable and history is shorter. For smaller networks, on-chain data is mainly useful for checking holder concentration and large token movements, such as unlocks reaching exchanges (Book 59).

### Activity can be inflated

Active addresses and transaction counts can be inflated by bots, airdrop farming and spam. A sudden jump in "users" may not represent real demand. Fees paid, a measure that costs money to fake, are often a more honest signal.

> **Practice:** Find the total value locked in DeFi and the total stablecoin supply. Compare their trends over the last year with ETH's price.

## Using On-Chain Data in Trading

### Context, not triggers

On-chain metrics work best as background context: whether the market is broadly cheap or expensive, whether holders are accumulating or distributing, whether supply is moving towards or away from exchanges. They rarely provide precise entry signals.

| Timeframe | On-chain role |
|---|---|
| Scalping and day trading | Little use, apart from awareness of major events |
| Swing trading | Context for bias and risk; cost-basis levels |
| Position trading | Cycle context; accumulation and distribution |
| Long-term investing | Valuation ranges; holder behaviour |

### Combining with your strategy

> **Example:** A swing trader's strategy takes long pullback entries in uptrends (Book 27). They add one on-chain filter: when MVRV is above 3, they halve their position size, because past cycles suggest higher risk of a large reversal. They test the filter on past data before using it (Book 40), and record it in their trading plan.

### Keep a record

Note your on-chain reading in your journal at each weekly review, before you know what the price will do next. Over months, this record shows whether the metrics actually helped your decisions, rather than relying on memory of the times they seemed right.

### Several signals together

No single metric is reliable alone. A more convincing picture comes from several pointing the same way: for example, MVRV high, long-term holders selling heavily, exchange inflows rising and funding rates elevated (Book 57).

### Beware of hindsight

On-chain charts often look powerful because their famous signals are shown in hindsight, at past tops and bottoms. In real time, metrics can stay at "extreme" levels for months, and thresholds shift from cycle to cycle. With only a few complete cycles, it's easy to see patterns that won't repeat (Book 51).

### When on-chain and price disagree

Sometimes on-chain data looks strong while the price falls, or weak while the price rises. When that happens, follow your strategy and your risk rules, which are based on price. On-chain context can adjust size or confidence, but it shouldn't override stops or invalidation levels (Book 42).

### Testing on-chain ideas

If you use an on-chain metric in your rules, test it like any other filter: define the rule precisely, test it over as long a period as possible, check whether it improves expectancy or reduces drawdowns, and be cautious about the small number of cycles available.

> **Practice:** Choose one on-chain metric and write a precise rule for using it as a filter in your strategy. Describe how you'd test it.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Treating every exchange inflow as selling | Check for internal transfers and labels |
| Reacting to every whale alert | Treat alerts as noise unless confirmed |
| Using thresholds as fixed rules | Treat historical levels as context |
| Comparing numbers across data providers | Use one provider per metric |
| Using on-chain data to time short-term trades | Use it for longer-term context |
| Trusting hindsight charts | Test ideas with real-time conditions in mind |
| Relying on one metric | Look for several signals agreeing |
| Believing "smart money" labels | Follow your own tested plan |

### Your on-chain dashboard

| Area | Metrics |
|---|---|
| Valuation | Realised price, MVRV, short-term holder cost basis |
| Holders | Long-term holder supply, accumulation and distribution |
| Flows | Exchange net flows, exchange reserves, stablecoin flows |
| Miners | Hash rate trend, miner balances |
| Network | Fees, active addresses, stablecoin supply |

Update it weekly, as part of your weekly routine (Book 53), and write one sentence summarising what it suggests.

### A four-week practice plan

1. **Week 1:** learn how addresses, entities and labels work, and choose your data provider.
2. **Week 2:** track exchange flows and holder metrics alongside price.
3. **Week 3:** calculate and interpret realised price, MVRV and short-term holder cost basis.
4. **Week 4:** build your on-chain dashboard and write one tested filter idea for your strategy.

> **Key idea:** On-chain analysis reveals flows, holder behaviour and cost basis that price charts can't show. Use it as context over longer timeframes, combine several metrics, remember the limits of labels and hindsight, and test any rule before relying on it.

> **Practice:** Add your on-chain dashboard and its weekly review to your trading plan.
