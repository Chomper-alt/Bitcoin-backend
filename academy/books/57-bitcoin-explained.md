# Bitcoin Explained

Bitcoin is the largest and best-known cryptocurrency, and for most crypto traders it's the market that everything else follows. When Bitcoin rises sharply, most other coins tend to rise; when it falls, they usually fall further. Understanding what Bitcoin is, how it works, how new coins are created, who holds it and what tends to move its price gives you a foundation for trading it and every market linked to it. This book explains Bitcoin from the ground up: its origins, the blockchain, mining, the fixed supply and the halving, wallets and custody, the main groups of market participants, the forces that move its price, its cycles and volatility, and the practical points that matter when you trade it.

## What Bitcoin Is

### A digital money without a central issuer

**Bitcoin** is a digital currency that runs on a network of computers around the world. No company, bank or government issues it or controls it. Instead, rules written into its software decide how new coins are created and how transactions are confirmed, and thousands of independent computers enforce those rules.

### Bitcoin and bitcoin

By convention, **Bitcoin** with a capital B refers to the network and system, while **bitcoin** or **BTC** refers to the currency unit. One bitcoin can be divided into 100 million smaller units called **satoshis**, or "sats", so you can own and trade tiny fractions.

### Origins

| Date | Event |
|---|---|
| October 2008 | A paper describing Bitcoin is published under the name Satoshi Nakamoto |
| January 2009 | The network starts with the first block, the "genesis block" |
| 2010 | The first widely reported purchase with bitcoin: two pizzas for 10,000 BTC |
| 2010s | Exchanges appear, and the price rises through several boom-and-bust cycles |
| January 2024 | Spot bitcoin exchange-traded funds (ETFs) begin trading in the United States |

The identity of Satoshi Nakamoto has never been confirmed. Satoshi stopped communicating publicly in 2011, and coins believed to belong to Satoshi have never been moved.

### The problem it set out to solve

Before Bitcoin, digital payments always relied on a trusted middleman, such as a bank or payment company, to keep the records and prevent the same money from being spent twice. Bitcoin's design showed a way for a network of strangers to agree on a shared record of who owns what, without any central party.

### What people use it for

| Use | Description |
|---|---|
| Store of value | Holding BTC as a long-term asset, sometimes compared with gold |
| Speculation and trading | Buying and selling to profit from price changes |
| Payments and transfers | Sending value across borders without a bank |
| Portfolio diversification | A small allocation alongside other assets |

> **Key idea:** Bitcoin is a digital currency with fixed rules and no central issuer. Its supply, transactions and security are enforced by a global network rather than by any single organisation.

> **Practice:** In your own words, write two sentences explaining what Bitcoin is to someone who has never heard of it.

## The Blockchain

### A shared record

Bitcoin's record of ownership is called the **blockchain**: a list of every transaction ever made, grouped into **blocks** that are linked together in order. Every full participant in the network, called a **node**, keeps a complete copy and checks every new block against the rules.

### How blocks are linked

Each block contains a reference, called a **hash**, calculated from the previous block. Changing any old transaction would change that block's hash, breaking the link to every block after it. To rewrite history, an attacker would have to redo all the work behind those blocks faster than the rest of the network, which is designed to be prohibitively expensive.

### A transaction step by step

1. You create a transaction sending BTC from your address to another, signed with your private key.
2. The transaction is broadcast to the network and waits in a pool of unconfirmed transactions.
3. A miner includes it in a new block, usually prioritising transactions that pay higher fees.
4. Once the block is added to the chain, the transaction has one **confirmation**.
5. Each new block added afterwards adds another confirmation, making the transaction harder to reverse.

### Confirmations and finality

A new block is added roughly every ten minutes on average. Many services treat a transaction as final after one to six confirmations, depending on the amount. This is why moving BTC directly on the blockchain takes minutes to an hour, while trades inside an exchange happen instantly: exchange trades only change the exchange's internal records.

### Fees and congestion

Each block has limited space, so when many people want to transact at once, users compete by paying higher fees. During busy periods, fees can rise sharply and low-fee transactions can wait hours. Payment layers built on top of Bitcoin, such as the **Lightning Network**, allow small, fast payments with tiny fees by settling only occasionally on the main blockchain.

### Transparency

Anyone can view every Bitcoin transaction on public websites called block explorers. Addresses aren't directly linked to names, but large movements, such as coins moving to or from exchanges, can be observed. This public data is the basis of on-chain analysis (covered later in this track).

> **Example:** A trader moves 0.5 BTC from an exchange to their own wallet. The transaction pays a fee and is included in a block eleven minutes later. Over the next hour, five more blocks are added, and the transaction has six confirmations. During that time, the trader can see its progress on a block explorer.

> **Practice:** Look up the latest block on a public block explorer. Note the block number, the time since the previous block and the number of transactions it contains.

## Mining and Security

### What miners do

**Miners** are participants who use specialised computers to compete to add the next block. To win, a miner must find a number that, combined with the block's contents, produces a hash meeting a difficult target. There's no shortcut: the only way is to try enormous numbers of guesses. This process is called **proof of work**.

### The reward

The miner who finds a valid block receives:

- the **block subsidy**: newly created bitcoin, which is how all new BTC enters circulation;
- the **transaction fees** paid by every transaction in the block.

### Difficulty adjustment

Every 2,016 blocks, roughly every two weeks, the network adjusts the difficulty of the target so that blocks keep arriving about every ten minutes on average. If more computing power joins, blocks would come faster, so difficulty rises; if miners leave, difficulty falls. This keeps the issuance schedule steady however much mining power there is.

### Hash rate

The total computing power devoted to mining is the **hash rate**. A higher hash rate makes the network more expensive to attack. Hash rate has grown enormously over Bitcoin's history, though it can drop temporarily, for example when mining is banned in a large region or when the price falls sharply and older machines become unprofitable.

### Mining economics

Miners have real costs: machines and electricity. They often sell some of their newly mined BTC to pay them. When the price falls or the block subsidy is cut, less efficient miners may be forced to sell more or switch off, which some traders watch as a source of selling pressure.

### Changing the rules

Bitcoin's software can be upgraded, but changes need broad agreement among the people running nodes, miners and users. Major upgrades are rare and slow, sometimes taking years of debate. This conservatism is deliberate: it makes the core rules, including the supply limit, very difficult to change.

### Energy use

Bitcoin mining uses a large amount of electricity, and its environmental impact is widely debated. Supporters point to the growing share of mining that uses renewable or otherwise wasted energy; critics argue the energy use is excessive whatever the source. For traders, the debate matters mainly through regulation and through how large investors view Bitcoin.

> **Practice:** Find the current hash rate and the date of the next difficulty adjustment on a public mining statistics website. Note whether difficulty is expected to rise or fall.

## Supply and the Halving

### A fixed maximum

Bitcoin's rules limit the total supply to **21 million BTC**. No more can ever be created without changing the rules, which would require the agreement of the people running the network, something that's extremely unlikely for such a fundamental feature. By 2026, about 20 million had already been mined.

### The halving

The block subsidy halves every 210,000 blocks, roughly every four years. This event is called the **halving**.

| Year (approx.) | Block subsidy |
|---|---|
| 2009 | 50 BTC |
| 2012 | 25 BTC |
| 2016 | 12.5 BTC |
| 2020 | 6.25 BTC |
| 2024 | 3.125 BTC |
| 2028 (expected) | 1.5625 BTC |

The subsidy will keep halving until around 2140, when it becomes too small to divide further. After that, miners will be paid only by transaction fees.

### New supply per day

With about 144 blocks a day, the 3.125 BTC subsidy creates around **450 BTC a day**, or about 164,000 BTC a year. Before the 2024 halving, it was around 900 BTC a day.

> **Example:** At a hypothetical price of $60,000, 450 BTC a day is $27 million of new supply that miners receive. If miners sell most of it, the market must absorb that amount every day. After the next halving, the figure would fall to around 225 BTC a day at the same price, about $13.5 million.

### Why the halving is watched

Each halving cuts new supply. Past halvings have been followed, sometimes many months later, by large price rises, and many traders expect the pattern to continue. But there are only a handful of examples, other factors were also at work, and as more BTC already exists, each halving cuts a smaller share of the total supply. Treat halving narratives with caution: an event that everyone knows is coming may already be reflected in the price.

### Lost coins

A significant number of bitcoins are believed to be permanently lost and unusable: coins whose private keys have been forgotten or destroyed. Estimates vary widely, often in the range of a few million BTC. Lost coins effectively reduce the available supply further.

> **Practice:** Calculate the yearly new supply of BTC after the 2028 halving, and express it as a percentage of about 20 million BTC already in existence.

## Wallets, Keys and Custody

### Keys, not coins

A Bitcoin **wallet** doesn't actually hold coins. It holds **private keys**, secret numbers that prove ownership of BTC recorded on the blockchain and allow it to be spent. Whoever controls the private keys controls the bitcoin.

### Types of wallet

| Type | Description | Main risk |
|---|---|---|
| Exchange account | The exchange holds keys for you | Exchange failure, hacks or freezes |
| Software wallet | An app on your phone or computer | Malware, lost devices |
| Hardware wallet | A dedicated device that keeps keys offline | Loss or damage without a backup |
| Paper or metal backup | The recovery phrase written down | Physical theft, fire, loss |

### The recovery phrase

Most wallets create a **recovery phrase** (also called a seed phrase) of 12 or 24 words that can restore all the keys. Anyone who sees it can take the coins. Never type it into a website, never share it with anyone, including people claiming to be from support, and never store it in a photo, email or cloud document (Book 10).

### Custody and counterparty risk

Leaving BTC on an exchange means trusting that exchange. Several large exchanges have collapsed over the years, and customers lost funds. Many long-term holders keep most of their coins in their own wallets, and only move what they need to an exchange to trade. The phrase "not your keys, not your coins" summarises this view.

### Scams to recognise

| Scam | Warning sign |
|---|---|
| Fake support | Someone contacts you offering help and asks for your phrase or to "verify" your wallet |
| Giveaway | "Send 1 BTC and get 2 back" |
| Fake apps and sites | Look-alike wallets or exchanges with slightly different names |
| Investment schemes | Guaranteed daily returns or pressure to recruit others |

Bitcoin transactions can't be reversed. Once coins are sent to a scammer, they're almost always gone.

> **Practice:** List where any crypto you own is held, and identify the main risk for each. If you only use the practice account, write down the custody approach you'd choose if you ever held real BTC, and why.

## Who Holds and Trades Bitcoin

### The main participants

| Group | Behaviour |
|---|---|
| Long-term holders | Buy and hold for years; sell mainly into strong rallies |
| Retail traders | Trade frequently; often buy after rises and sell after falls |
| Miners | Receive new coins; sell to cover costs |
| Funds and ETFs | Buy and sell based on investor flows into and out of their products |
| Companies with BTC treasuries | Hold BTC on their balance sheets as a reserve asset |
| Market makers | Provide liquidity on exchanges, profiting from spreads |
| Leveraged derivatives traders | Trade futures and perpetuals, often with high leverage (Book 47) |

### Exchange-traded funds

Since 2024, spot bitcoin ETFs in the United States, and similar products elsewhere, let investors gain exposure through ordinary brokerage accounts. Daily ETF flows, money coming in or going out, have become a closely watched indicator of large-investor demand.

### Long-term holders and short-term holders

On-chain data can estimate how long coins have been held. Coins that haven't moved for months or years are often treated as held by long-term investors; recently moved coins by short-term traders. Long-term holders selling heavily into a rally has historically appeared near some cycle tops, though it's one signal among many.

### Derivatives dominate daily volume

Much more BTC is traded through futures and perpetual swaps than through spot markets. As a result, leverage and liquidations often drive the sharpest short-term moves. When many traders are leveraged in the same direction, a modest move can trigger a cascade of forced closures (Book 47).

> **Practice:** For one week, note the daily ETF flow figures and the price change. Write down whether large inflow or outflow days coincided with large price moves.

## What Moves Bitcoin's Price

### Supply and demand

Like any market, Bitcoin's price is set by buyers and sellers meeting on exchanges around the world. Because new supply is fixed by the protocol, changes in demand usually drive the price.

### The main drivers

| Driver | How it affects price |
|---|---|
| Liquidity and interest rates | Easier money and lower rates have tended to support risk assets, including BTC |
| The US dollar | A weaker dollar has often coincided with stronger BTC |
| Institutional flows | ETF and fund flows add or remove large demand |
| Regulation | Clearer or friendlier rules support prices; bans and crackdowns hurt them |
| Leverage | Crowded positions cause sharp liquidation moves |
| Major events | Exchange failures, hacks and large sales by governments or bankrupt firms |
| Sentiment and narrative | Halving stories, adoption headlines and fear or greed |

### Correlation with other markets

At times, Bitcoin has moved closely with technology stocks and other risk assets, falling when stock markets sell off. At other times it has moved independently. The relationship changes, so check it rather than assuming it (Book 45).

### News and events

Economic releases such as inflation data and central bank decisions can move Bitcoin sharply, particularly when they change expectations about interest rates (Book 35). Crypto-specific news, such as regulatory decisions or exchange problems, can move it even more.

### Funding rates and open interest

Two derivatives statistics are widely watched. **Funding rates** on perpetual futures show whether longs are paying shorts or the other way round; very high positive funding suggests crowded long positions. **Open interest**, the total value of open futures contracts, shows how much leverage is in the market. Rising open interest with a stalling price can warn of a liquidation-driven move in either direction.

### Weekend trading

Bitcoin trades 24 hours a day, every day of the year, including holidays. Weekend liquidity is usually thinner, so moves can be erratic, and gaps can appear in related markets, such as CME bitcoin futures, which close at weekends (Book 36).

> **Example:** On the day a higher-than-expected US inflation figure is released, BTC falls 4% within an hour as traders expect interest rates to stay higher for longer. Leveraged long positions are liquidated, adding to the fall. Over the following days, the price recovers as attention moves on, showing how quickly a macro shock and leverage can combine.

> **Practice:** Choose three large daily BTC moves from the past year. For each, find the main news or event on that day and classify it using the drivers table.

## Cycles and Volatility

### Boom and bust

Bitcoin's short history already includes several large and dramatic market cycles: long rises to new highs, followed by falls of 70% or more, and long recoveries. Some traders link these cycles to the halving; others to global liquidity and investor behaviour. With only a few complete cycles, no one can be sure the pattern will repeat.

### How volatile is it?

Bitcoin is far more volatile than major currencies or large stock indices, though usually less so than most smaller cryptocurrencies and newer tokens.

| Measure | Typical range for BTC |
|---|---|
| Daily moves | 2–4% is common; 10%+ happens in stressed markets |
| Yearly volatility | Often in the range of about 40–80% a year |
| Deep drawdowns | Falls of 50% or more have occurred in several cycles |

These ranges vary over time; volatility has generally fallen as the market has grown, but sharp spikes still occur.

### Bear markets

During long falls, volume and interest fade, many short-term traders leave, and prices can drift sideways for months. These periods test patience and discipline more than skill. Strategies built for trending markets often struggle, and smaller position sizes or fewer trades may be the right response (Book 44).

### Volatility and position size

High volatility means stops need to be wider, so position sizes must be smaller for the same risk (Books 41 and 42). A position that would be modest in a currency pair can be very large in BTC terms.

> **Example:** A trader risks $200 on a BTC trade with a stop $1,600 below entry. Their position size is 200 ÷ 1,600 = 0.125 BTC. If they instead placed the stop just $400 away to trade a larger size, normal volatility would likely stop them out before the trade had a chance to work.

### Bitcoin dominance

**Bitcoin dominance** is BTC's share of the total crypto market value. Rising dominance often means money is moving towards BTC and away from smaller coins, which typically happens in uncertain markets. Falling dominance can signal a period when altcoins outperform. Many traders watch it to decide whether to focus on BTC or other coins.

> **Practice:** Measure BTC's average daily range over the last 30 days using the ATR indicator (Book 6). Calculate the position size for a $100 risk with a stop of 1.5 × ATR.

## Trading Bitcoin in Practice

### Ways to trade it

| Method | Description | Main considerations |
|---|---|---|
| Spot | Buying and selling actual BTC | No liquidation; full price paid |
| Perpetual futures | Contracts with no expiry and funding payments | Leverage, liquidations, funding costs |
| Dated futures | Contracts that expire on a set date | Basis between futures and spot |
| ETFs | Funds traded on stock exchanges | Trading hours, fund fees |
| Options | Rights to buy or sell at set prices | Complex pricing and risks |

On this platform, you trade a practice account, which lets you practise all of the techniques in this academy on BTC without risking money.

### When it's most active

Bitcoin's volume is usually highest when the European and US sessions overlap, and around major economic releases. Asian hours often have their own patterns (Book 39). Quiet periods can produce false breakouts, while busy periods produce cleaner trends but also larger news-driven moves.

### Key levels traders watch

- round numbers, such as each $5,000 or $10,000 level;
- previous all-time highs and major cycle lows;
- the weekly and monthly opens;
- levels with large open interest in options or futures;
- the 200-day moving average, widely followed as a long-term trend line.

### Costs of trading BTC

Spreads on BTC are usually the tightest in crypto, but fees and funding still add up. Holding a leveraged perpetual position for weeks can cost more in funding than the trade makes, especially when funding is high. Include these costs in your journal (Book 54).

### BTC as the market's leader

Because most crypto markets follow Bitcoin, check BTC's trend before trading any other coin. A strong long setup in a smaller coin is riskier if BTC is breaking down, and many altcoin traders use a BTC filter in their rules (Book 45).

> **Practice:** Mark the key levels from the list on a daily BTC chart. Write a bullish and a bearish scenario for the next week using them (Book 53).

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Believing the price "must" rise because of the halving or fixed supply | Treat narratives with caution; trade your plan |
| Trading with too much leverage | Size for BTC's volatility (Book 47) |
| Using stops too tight for normal volatility | Base stops on ATR and structure |
| Ignoring macro news | Check the economic calendar daily |
| Sharing a recovery phrase or trusting "support" contacts | Never share it with anyone |
| Keeping everything on one exchange | Understand custody and counterparty risk |
| Assuming correlation with stocks never changes | Check it regularly |
| Chasing moves after big headlines | Wait for your setups |

### What to remember

1. Bitcoin is a digital currency with fixed rules, a 21 million supply limit and no central issuer.
2. The blockchain is a shared, public record secured by proof-of-work mining.
3. The halving cuts new supply roughly every four years.
4. Whoever controls the private keys controls the coins.
5. Liquidity, flows, regulation, leverage and sentiment drive the price.
6. BTC is volatile: size positions and set stops accordingly.

### A four-week practice plan

1. **Week 1:** explore a block explorer and a mining statistics site, and calculate current new supply.
2. **Week 2:** track ETF flows, funding rates and news alongside the price.
3. **Week 3:** mark key levels on BTC's daily and weekly charts and measure its volatility.
4. **Week 4:** practice trade BTC with your strategy, using volatility-based sizing and a daily check of the calendar.

> **Key idea:** Understanding how Bitcoin works, who trades it and what moves its price gives context to every chart. Respect its volatility, its sensitivity to leverage and news, and its role as the leader of the crypto market.

> **Practice:** Add a "Bitcoin context" section to your trading plan: the drivers you'll check, the key levels you'll mark and how BTC's trend affects your other trades.
