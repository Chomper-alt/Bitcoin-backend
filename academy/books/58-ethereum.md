# Ethereum and Smart Contracts

Ethereum is the second-largest crypto network by market value, and for many traders the second market they learn after Bitcoin. But Ethereum isn't simply a second Bitcoin. Where Bitcoin focuses on being digital money, Ethereum is a platform for running programs, called smart contracts, that power tokens, decentralised exchanges, lending markets, stablecoins and much of the rest of the crypto economy. Its token, ether (ETH), pays for using that platform and secures it through staking. This book explains how Ethereum works, what smart contracts are, how fees and the supply of ETH behave, how staking and layer-2 networks fit in, what drives ETH's price, how ETH relates to Bitcoin, and what to know when trading it.

## What Ethereum Is

### A programmable blockchain

**Ethereum** is a blockchain network that can run programs. Like Bitcoin, it keeps a shared, public record maintained by thousands of computers. Unlike Bitcoin, that record holds not only balances but also code and the data those programs use. Anyone can write a program, publish it to Ethereum and let others use it, without asking permission from a company or government.

### Ethereum and ether

**Ethereum** is the network; **ether**, or **ETH**, is its native currency. ETH is used to pay transaction fees, to stake for securing the network, and as collateral and a trading asset across the crypto economy. One ETH is divided into smaller units; the most commonly mentioned is the **gwei**, one billionth of an ETH, used to quote fees.

### Origins and key events

| Date | Event |
|---|---|
| 2013 | Vitalik Buterin describes Ethereum in a white paper |
| 2014 | A public token sale funds development |
| July 2015 | The network launches |
| 2016 | A hack of a major project leads to a disputed change; the chain splits, creating Ethereum Classic |
| 2017 | A boom in new tokens launched on Ethereum |
| 2020–2021 | Rapid growth of decentralised finance and NFTs |
| August 2021 | A fee change starts burning part of every transaction fee |
| September 2022 | "The Merge" moves Ethereum from mining to staking |
| 2024 | A major upgrade cuts costs for layer-2 networks; spot ETH ETFs begin trading in the United States |

### How upgrades happen

Ethereum's developers propose changes as numbered improvement proposals, debate them in public calls and test them on test networks before scheduling an upgrade. Node operators then update their software. Upgrades are usually given names and announced months ahead, which makes them visible scheduled events for traders.

### Bitcoin and Ethereum compared

| | Bitcoin | Ethereum |
|---|---|---|
| Main purpose | Digital money and store of value | Platform for applications |
| Security | Proof of work (mining) | Proof of stake (staking) |
| Supply | Fixed at 21 million | No fixed cap; issuance offset by fee burning |
| Block time | About 10 minutes | About 12 seconds |
| Programmability | Limited by design | Full programs (smart contracts) |
| Upgrades | Rare and conservative | More frequent, planned by developers and agreed by the community |

> **Key idea:** Ethereum is a programmable blockchain. ETH is the fuel that pays for using it and the stake that secures it, which links ETH's value to how much the network is used.

> **Practice:** Write three differences between Bitcoin and Ethereum in your own words, without looking at the table.

## Smart Contracts

### Programs that run themselves

A **smart contract** is a program stored on the blockchain that runs exactly as written when someone interacts with it. Once deployed, it can't be quietly changed or stopped by a single party, unless it was designed with that ability. Everyone can see its code and its activity.

### A simple example

> **Example:** A smart contract runs a basic exchange between ETH and a stablecoin. It holds a pool of both. When a user sends ETH, the contract calculates how many stablecoins to return based on a fixed formula and the pool's balances, sends them automatically and updates the pool. No company approves the trade, and the contract runs the same way for every user, day or night.

### What smart contracts power

| Application | Description |
|---|---|
| Tokens | Thousands of other cryptocurrencies are smart contracts on Ethereum |
| Stablecoins | Many major stablecoins exist as Ethereum tokens |
| Decentralised exchanges | Trading through pools of tokens instead of order books |
| Lending markets | Borrowing and lending against crypto collateral |
| NFTs | Unique tokens representing ownership of digital items |
| DAOs | Organisations governed by token-holder votes |

These are covered in more detail later in this track, in the books on tokenomics, stablecoins and DeFi.

### Token standards

Common rules, called **standards**, let tokens work with any wallet or application. The most widely known is **ERC-20**, the standard for interchangeable tokens. Because so many tokens follow it, a new token can be traded on decentralised exchanges and stored in common wallets as soon as it's launched, which is both useful and a reason why so many low-quality tokens exist.

### Oracles

Smart contracts can only see data on the blockchain. To use outside information, such as the price of ETH in dollars, they rely on **oracles**, services that publish external data on-chain. Lending markets, for example, use oracle prices to decide when loans must be liquidated. If an oracle is wrong or manipulated, contracts that depend on it can behave badly.

### Risks of smart contracts

"Code is law" cuts both ways. A bug in a smart contract can be exploited, and stolen funds are usually unrecoverable. Some contracts include hidden functions that let their creators take users' funds. Audits reduce but don't remove these risks.

| Risk | Example |
|---|---|
| Bugs | A coding error lets an attacker withdraw funds |
| Admin keys | The team can change the contract or move funds |
| Price manipulation | An attacker distorts the price data a contract relies on |
| Fake contracts | Copies of real projects designed to steal deposits |

> **Practice:** Look up a well-known Ethereum application on a block explorer. Find its contract address and note how many transactions it has processed recently.

## Gas and Fees

### What gas is

Every action on Ethereum, from sending ETH to running a complex contract, uses an amount of computing work measured in units of **gas**. More complex actions need more gas. Users pay for gas in ETH, at a price quoted in gwei per unit of gas.

### Calculating a fee

**Fee = gas used × gas price**

> **Example:** A simple ETH transfer uses 21,000 gas. At a gas price of 20 gwei, the fee is 21,000 × 20 = 420,000 gwei, or 0.00042 ETH. At an ETH price of $3,000, that's about $1.26. A swap on a decentralised exchange might use ten times as much gas, costing around ten times as much.

### Why fees change

Block space is limited, so when demand rises, during market crashes, popular token launches or NFT sales, gas prices rise sharply. At quiet times, fees on Ethereum's main network can be small; at busy times, they can be many times higher. Failed transactions still pay for the gas they used.

### The base fee and burning

Since 2021, each block has a **base fee** that rises automatically when blocks are full and falls when they're not. The base fee is **burned**, permanently removed from circulation, rather than paid to anyone. Users can add a small **tip** to have their transaction included sooner; the tip goes to the validator.

### Approvals

Using a token with a smart contract usually needs an **approval**, a permission letting that contract move your tokens. Many applications ask for unlimited approvals for convenience. If the contract is later exploited, or was malicious from the start, those approvals can be used to drain your tokens. Approve only what you need, and revoke old approvals with a reputable tool.

### Fees as a measure of demand

Total fees paid are one of the clearest measures of how much people want to use Ethereum. Periods of strong activity mean high fees and more ETH burned; quiet periods mean low fees and little burning.

> **Practice:** Check the current base fee on a public gas tracker. Calculate the cost of a simple transfer (21,000 gas) in ETH and in dollars at today's price.

## ETH Supply and Burning

### No fixed cap

Unlike Bitcoin, ETH has no maximum supply. New ETH is issued to validators who secure the network. Instead of a fixed limit, Ethereum's supply depends on the balance between new issuance and the amount of ETH burned through fees.

### Issuance and burn

| Flow | Direction | Depends on |
|---|---|---|
| Issuance to validators | Adds ETH | The amount of ETH staked |
| Base fee burning | Removes ETH | How busy the network is |

When activity is high, more ETH can be burned than issued, and the total supply falls; this is described as ETH being **deflationary**. When activity is low, issuance exceeds burning, and supply grows slowly.

### Changes since the Merge

Moving from mining to staking cut new issuance sharply, because validators need far less reward than miners did to cover their costs. Since then, total supply has moved both up and down at different times, depending mainly on network activity. Activity moving to layer-2 networks, where fees are lower, has reduced burning on the main network, and supply has grown slowly in quieter periods.

### Why supply matters for traders

Supply changes are slow and very small compared with typical daily price moves, so they rarely matter for short-term trading. For long-term investors, they're part of the debate about ETH's value. Treat claims that ETH is "ultrasound money" or "inflationary" with the same caution as halving narratives in Bitcoin (Book 57): check the actual figures on public supply trackers.

> **Example:** In a busy week, the network burns 25,000 ETH while issuing 18,000 ETH, so supply falls by 7,000. In a quiet month, it burns 15,000 ETH while issuing 75,000 ETH, so supply rises by 60,000. Over a year, the net change might be well under 1% of the total supply in either direction.

> **Practice:** Find a public ETH supply tracker. Note the total supply change over the last 30 days and whether it rose or fell.

## Staking and Proof of Stake

### How proof of stake works

Instead of miners, Ethereum is secured by **validators** who lock up, or **stake**, ETH. Validators propose and confirm new blocks. Those who follow the rules earn rewards; those who act dishonestly, or try to confirm conflicting versions of history, can have part of their stake destroyed, a penalty called **slashing**.

### Ways to stake

| Method | Description | Main considerations |
|---|---|---|
| Solo staking | Running your own validator with 32 ETH | Technical skill, uptime, full control |
| Staking pools | Combining ETH with others through a service | Fees, reliance on the service |
| Exchange staking | Staking through an exchange account | Convenience, counterparty risk |
| Liquid staking tokens | Receiving a token that represents staked ETH | Smart contract risk, possible price discounts |

### Staking yield

Staking rewards come from new issuance and from tips and other payments. The yield varies with the amount of ETH staked and with network activity, and has typically been a few percent a year. Rewards are paid in ETH, so in dollar terms they can be overwhelmed by changes in ETH's price.

### Staking versus trading

Staking and trading are different activities. Staking is a long-term decision about holding ETH and earning a yield; trading is about managing positions as the price moves. The practice in this academy focuses on trading, but understanding staking helps explain flows that can move ETH's price, such as large unstaking waves.

### Risks of staking

- **Price risk:** a 3% yield doesn't help if ETH falls 40%.
- **Lock-up and withdrawal queues:** unstaking can take time, especially when many validators exit at once.
- **Slashing and downtime penalties:** mainly for those running their own validators.
- **Counterparty and smart contract risk:** when staking through services or liquid staking tokens.

### Concentration

A large share of staked ETH is controlled by a small number of staking services and exchanges. Some in the community worry that this concentration could weaken Ethereum's decentralisation, or expose it to regulatory pressure on a few large operators. It's a long-term issue, but news about it can move sentiment.

### Liquid staking tokens

Liquid staking tokens let holders earn staking rewards while still using a token that represents their staked ETH elsewhere, for example as collateral. Usually they trade close to the value of ETH, but in stressed markets they can trade at a discount, which has caused losses for traders using them with leverage.

> **Practice:** Find the current amount of ETH staked and the typical staking yield on a public dashboard. Write down two risks of staking that the yield doesn't capture.

## Layer 2 and Scaling

### The scaling problem

Ethereum's main network can process only a limited number of transactions each second. When demand is high, fees become too expensive for small users. Rather than making the main chain much larger, which would make it harder for ordinary people to run nodes, Ethereum's approach is to move most activity to **layer-2 networks**.

### Rollups

The main type of layer 2 is the **rollup**. Rollups process many transactions off the main chain, then post compressed data and proofs back to Ethereum, inheriting much of its security. Users pay far lower fees, often just cents.

| Type | How it proves correctness |
|---|---|
| Optimistic rollups | Assume transactions are valid unless challenged within a period |
| Zero-knowledge rollups | Submit mathematical proofs that transactions are valid |

### The trade-offs

| Benefit | Cost |
|---|---|
| Much lower fees | Some additional risk from each network's design and operators |
| Faster transactions | Moving funds between networks takes extra steps |
| Main-chain security for settlement | Activity and fees are spread across many networks |

### What it means for ETH

Layer 2s use ETH for fees and pay Ethereum to post their data, but those payments are much smaller than if the same activity happened on the main chain. This has been a significant debate: whether layer-2 growth strengthens ETH over time by increasing total use, or weakens it by reducing fees on the main network.

### Different networks, same token names

The same token can exist on Ethereum and on several layer 2s, and some exchanges support deposits on several networks. Sending a token on the wrong network can mean it doesn't arrive, and recovering it may be difficult or impossible. Always check which network both the sending and receiving sides use.

### Bridges

Moving tokens between Ethereum and layer 2s, or between different blockchains, uses **bridges**. Bridges have been among the most frequently hacked parts of crypto. Use official bridges, start with small amounts and double-check every address and network before sending (Book 10).

> **Practice:** Compare the cost of a simple transfer on Ethereum's main network with the cost on a major layer 2, using a public fee tracker.

## What Moves ETH's Price

### Shared drivers with Bitcoin

Much of what moves Bitcoin also moves ETH: global liquidity and interest rates, the US dollar, regulation, ETF flows, leverage and sentiment (Book 57). In broad market moves, ETH usually moves in the same direction as BTC, often further.

### Ethereum-specific drivers

| Driver | How it affects ETH |
|---|---|
| Network activity | Higher use means more fees, more burning and more demand for ETH |
| Upgrades | Major upgrades can attract speculation before and volatility after |
| DeFi and stablecoin activity | Much of this runs on Ethereum and needs ETH |
| Competition from other platforms | Activity moving to rival blockchains can reduce demand |
| Staking flows | Large unstaking waves can add selling pressure |
| Regulation of staking and tokens | Decisions about whether ETH or staking services are securities |
| ETF flows | Investor demand for spot ETH products |

### Higher volatility than BTC

ETH has usually been more volatile than BTC, with larger moves in both directions and deeper drawdowns in bear markets. That means wider stops and smaller positions for the same risk (Book 41).

> **Example:** A trader uses a stop of 1.5 × ATR on both BTC and ETH. BTC's daily ATR is 2.8% of price; ETH's is 4.0%. For the same dollar risk, the ETH position is about 30% smaller in dollar value than the BTC position, because the stop is that much further away in percentage terms.

### Competition

Other blockchains compete with Ethereum to host applications, often offering lower fees or faster transactions. When activity, developers or new projects move to rivals, ETH can underperform even in a rising market. Watching where new activity and stablecoin balances are growing helps explain periods when ETH lags.

### Upgrade events

Major upgrades are scheduled publicly, sometimes months ahead. Prices can rise on anticipation and fall after the event ("buy the rumour, sell the news"). Upgrades can also be delayed. Treat them like any other scheduled event: know the date, reduce size if your plan says so, and don't assume a direction (Book 35).

> **Practice:** Choose three large ETH moves from the past year. For each, decide whether it was mainly market-wide (BTC moved similarly) or Ethereum-specific.

## ETH and BTC Together

### The ETH/BTC ratio

The **ETH/BTC ratio** is the price of ETH measured in bitcoin. It shows whether ETH is outperforming or underperforming BTC, regardless of whether both are rising or falling in dollar terms.

| ETH/BTC | Meaning |
|---|---|
| Rising | ETH is outperforming BTC |
| Falling | ETH is underperforming BTC |
| Flat | Both moving at similar rates |

### What the ratio tells traders

A rising ETH/BTC ratio has often coincided with periods of strong appetite for risk, when money flows from BTC into ETH and then into smaller coins. A falling ratio often goes with uncertainty, when money concentrates in BTC. Many traders use the ratio to decide whether to favour ETH or BTC in their trading.

### Using the ratio as a filter

Some traders only take long ETH trades when the ETH/BTC ratio is above its own moving average, and prefer BTC otherwise. This simple filter keeps them trading the stronger of the two. Like any filter, test it on your own strategy before relying on it (Book 40).

### Correlation

ETH and BTC are usually highly correlated. Holding long positions in both is close to doubling the same bet, and your total risk should reflect that (Book 45). Diversifying between them reduces risk only slightly.

### Trading the ratio

Some traders trade the ratio directly, for example by buying ETH and selling an equal dollar value of BTC, aiming to profit from ETH outperforming whatever the market does overall. This reduces exposure to broad market moves, but it's not risk-free: the ratio can trend strongly in one direction for long periods.

> **Example:** A trader expects ETH to outperform BTC after a period of strong network activity. They buy $5,000 of ETH and sell $5,000 of BTC. Over the next month, BTC rises 6% and ETH rises 10%. The ETH position gains $500 and the BTC short loses $300, a net gain of $200, before costs, even though the trade had no view on the overall market's direction.

> **Practice:** Plot the ETH/BTC ratio on a weekly chart. Mark the major turning points over the last two years and note what was happening in the wider market at each.

## Trading Ethereum in Practice

### Ways to trade it

As with Bitcoin, ETH can be traded spot, through perpetual and dated futures, through ETFs in some markets, and through options (Book 57). Liquidity is very high on major exchanges, and spreads on ETH are usually among the tightest in crypto after BTC. On this platform, you can practise trading ETH on the practice account without risking money.

### Before trading ETH

1. Check BTC's trend: ETH rarely moves strongly against it for long.
2. Check the ETH/BTC ratio for relative strength.
3. Check the economic calendar and any upcoming Ethereum upgrade dates.
4. Check funding rates and open interest for crowded positioning.
5. Size the position for ETH's volatility, not BTC's.

### News sources

Ethereum has more technical news than Bitcoin: upgrade timelines, layer-2 developments, staking changes and security incidents in applications built on it. Follow a small number of reliable sources, and be sceptical of influencers promoting tokens or "the next big upgrade". Major exploits of large Ethereum applications can briefly hit ETH's price as well as the affected token.

### Key levels

Traders watch ETH's round numbers, especially each $500 and $1,000 level, previous cycle highs and lows, the weekly and monthly opens, and the 200-day moving average, just as with BTC.

### Holding ETH on the network

If you ever hold real ETH on the network, rather than on an exchange or a practice account, keep enough ETH for gas fees, double-check every contract you interact with, revoke permissions you no longer need, and never sign transactions you don't understand. Many losses come from approving malicious contracts, not from price moves (Book 10).

> **Practice:** Run through the five-point "before trading ETH" checklist each day for a week, and record what you find alongside any ETH practice trades.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Treating ETH as just "a second Bitcoin" | Understand its different purpose and drivers |
| Ignoring BTC's trend | Check BTC first |
| Sizing ETH like BTC | Size for ETH's higher volatility |
| Treating long BTC and long ETH as diversified | Count them as closely related risk |
| Believing supply narratives without checking data | Use public supply trackers |
| Staking without understanding the risks | Consider price, lock-up and counterparty risk |
| Using unknown bridges or approving unknown contracts | Use official tools; check every approval |
| Trading upgrade dates on assumptions | Treat them as scheduled events with no assumed direction |

### What to remember

1. Ethereum is a programmable blockchain; ETH pays for using it and secures it through staking.
2. Smart contracts power tokens, stablecoins, DeFi and NFTs, and they carry their own risks.
3. Fees are paid in gas; the base fee is burned.
4. ETH has no fixed cap; supply depends on issuance minus burning.
5. Layer 2s make Ethereum cheaper to use, with trade-offs for ETH's fee income.
6. ETH usually follows BTC, with higher volatility, and the ETH/BTC ratio shows relative strength.

### A four-week practice plan

1. **Week 1:** explore a block explorer, a gas tracker and a supply tracker.
2. **Week 2:** compare fees on the main network and a layer 2, and study staking dashboards.
3. **Week 3:** chart the ETH/BTC ratio and measure ETH's volatility against BTC's.
4. **Week 4:** practice trade ETH with your strategy, using the daily checklist and volatility-based sizing.

> **Key idea:** Ethereum is a platform as well as a currency. Understand smart contracts, fees, supply, staking and layer 2s, size for ETH's volatility, and always read ETH in the context of Bitcoin.

> **Practice:** Add an "Ethereum context" section to your trading plan: the ETH/BTC ratio, the checklist above, and any upcoming upgrade dates.
