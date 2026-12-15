# DeFi Fundamentals

Decentralised finance, or **DeFi**, is a collection of financial services built from smart contracts on public blockchains. It lets people trade, lend, borrow and earn yields without a bank or broker in the middle. Anyone with a wallet can use it, at any hour, and every transaction is visible on the blockchain. DeFi has produced genuine innovations, such as automated market makers and instant collateralised loans, and it has also produced some of crypto's largest hacks and collapses. Even if you never use DeFi yourself, it affects crypto prices: liquidations, yields and flows in DeFi spill over into the markets you trade. This book explains how DeFi works, decentralised exchanges and automated market makers, providing liquidity and impermanent loss, lending and borrowing, where yields come from, derivatives on-chain, the main risks, how DeFi affects the wider market, and how to approach it cautiously.

## What DeFi Is

### Finance built from smart contracts

In traditional finance, banks, brokers and exchanges hold your money and run the services. In DeFi, those roles are performed by smart contracts on a blockchain (Book 58). You keep control of your assets in your own wallet and interact directly with the contracts.

### Traditional finance and DeFi

| | Traditional finance | DeFi |
|---|---|---|
| Who runs it | Companies and institutions | Smart contracts, often governed by token holders |
| Access | Accounts, identity checks, opening hours | Anyone with a wallet, any time |
| Custody | The institution holds your funds | You hold them until you deposit into a contract |
| Transparency | Limited, reported periodically | Every transaction public |
| Protection | Regulation, deposit insurance, courts | Mostly none; code decides |
| Errors and fraud | Can sometimes be reversed | Usually irreversible |

### The building blocks

| Service | DeFi version |
|---|---|
| Exchange | Decentralised exchanges (DEXs) |
| Savings and loans | Lending protocols |
| Stable money | Stablecoins (Book 60) |
| Derivatives | Perpetuals, options and synthetic assets on-chain |
| Asset management | Vaults and automated strategies |

### Wallets as accounts

In DeFi, your wallet is your account. Connecting it to a protocol's website lets the site request transactions, which you approve one by one. There's no password reset and no customer service to reverse mistakes. That puts all the responsibility, and all the risk of error, on the user.

### Composability

DeFi services are often called **money Lego**, because they can be combined. A token received from one protocol can be deposited in another, borrowed against in a third and used as liquidity in a fourth. This makes DeFi flexible and innovative, but it also means a failure in one piece can spread through everything built on top of it.

### Decentralised in name, varied in practice

"Decentralised" covers a wide range. Some protocols are controlled entirely by immutable code; others can be upgraded or paused by a small team or a handful of key holders. Front-end websites are usually run by companies and can block users even when the contracts remain open. Check who can actually change or stop a protocol before trusting it.

### Where it runs

Most DeFi activity, measured by value deposited, takes place on Ethereum and its layer-2 networks, with significant activity on several other blockchains (Books 58 and 59). Fees, speed and the available protocols differ between networks.

> **Key idea:** DeFi replaces financial intermediaries with smart contracts. It offers open, transparent and always-available services, but with few of the protections of traditional finance, and with risks that can spread quickly between connected protocols.

> **Practice:** Using a public DeFi data website, list the five largest DeFi protocols by total value locked, and note which category each belongs to.

## Decentralised Exchanges

### Two ways to match trades

| Model | How it works |
|---|---|
| Order book | Buyers and sellers post orders; trades happen when prices match (Book 2) |
| Automated market maker (AMM) | Traders swap against a pool of tokens; a formula sets the price |

Centralised exchanges use order books. Most DEXs use AMMs, because maintaining an order book on a blockchain is slow and expensive, though some newer DEXs run order books on fast chains.

### How an AMM works

An AMM holds a **liquidity pool** of two tokens. The most common formula keeps the product of the two token balances constant:

**Token A balance × Token B balance = constant**

When a trader adds one token to the pool and removes the other, the balances change, and so does the price.

> **Example:** A pool holds 100 ETH and 300,000 USDC, so the price is $3,000 per ETH. The constant is 100 × 300,000 = 30,000,000. A trader buys ETH with 30,000 USDC. The pool now has 330,000 USDC, so it must hold 30,000,000 ÷ 330,000 = 90.91 ETH. The trader receives 100 − 90.91 = 9.09 ETH, an average price of about $3,300, 10% above the starting price, before fees. The pool's new price is 330,000 ÷ 90.91, about $3,630.

### Price impact

The larger a trade relative to the pool, the worse the average price. This **price impact** is why deep pools matter. In the example, the trade was 10% of the pool's USDC; in a pool ten times larger, the same trade would move the price far less.

### Slippage tolerance

When you swap on a DEX, you set a **slippage tolerance**, the worst price you'll accept. If the price moves beyond it before your transaction is confirmed, the swap fails. Setting it too high exposes you to bad fills; setting it too low means frequent failed transactions that still cost gas.

### Arbitrage keeps prices aligned

AMM prices change only when people trade against them. When ETH's price moves on centralised exchanges, arbitrage traders buy or sell in the pool until its price matches. This keeps DEX prices close to the wider market.

### Front-running and MEV

Because pending transactions are visible before they're confirmed, specialised bots can see a large swap and trade ahead of it, buying first and selling to the user at a worse price. This and related practices are called **maximal extractable value** (MEV). Tight slippage settings, smaller trades and services that send transactions privately reduce the risk.

### Aggregators

**DEX aggregators** search many pools and DEXs to find the best price, sometimes splitting a single trade across several of them at once. They're widely used for larger swaps.

> **Practice:** Using the AMM formula and the example's pool, calculate how much ETH a trader would receive for 3,000 USDC, and the average price paid.

## Providing Liquidity and Impermanent Loss

### Liquidity providers

The tokens in AMM pools come from **liquidity providers** (LPs), who deposit pairs of tokens and earn a share of the trading fees in return. LPs receive tokens representing their share of the pool.

### Impermanent loss

When prices change, the AMM's formula means the pool automatically sells the token that's rising and buys the one that's falling. As a result, LPs end up with less value than if they'd simply held the two tokens. This difference is called **impermanent loss**.

> **Example:** An LP deposits 1 ETH and 3,000 USDC when ETH is $3,000, a total of $6,000. ETH doubles to $6,000. If they'd just held, they'd have $6,000 + $3,000 = $9,000. In the pool, after arbitrage, their share is worth about $8,485. The impermanent loss is about $515, or 5.7% compared with holding, before fees earned.

### How large it gets

| Price change of one token against the other | Impermanent loss compared with holding |
|---|---|
| ±25% (×1.25) | About 0.6% |
| ×1.5 | About 2.0% |
| ×2 or ÷2 | About 5.7% |
| ×4 or ÷4 | About 20% |

The loss depends only on the size of the price change, not its direction. It's called "impermanent" because it disappears if prices return to where they started, but it becomes permanent when the LP withdraws at different prices.

### Fees versus impermanent loss

LPs profit only if the fees they earn exceed impermanent loss. Pools of two stablecoins have little impermanent loss but earn small fees. Pools with volatile tokens earn more fees but can suffer large losses when prices move sharply.

### Fee tiers

Many AMMs offer pools with different fee levels for the same pair, such as 0.05%, 0.3% and 1%. Stable pairs usually use low fees, because prices barely move; volatile or less liquid pairs use higher fees to compensate LPs for impermanent loss. Traders' swaps usually route to whichever pool gives the best overall price.

### Concentrated liquidity

Some AMMs let LPs provide liquidity only within a chosen price range. This earns more fees when the price stays in range, but if the price leaves it, the LP holds only one token and earns nothing. It's effectively a more active, more complex strategy with larger potential impermanent loss.

> **Practice:** Using the table, estimate the impermanent loss for an ETH/USDC LP if ETH rose 50%. Then work out what fee yield they would need to break even over the period.

## Lending and Borrowing

### How lending protocols work

**Lending protocols** pool deposits from lenders and lend them to borrowers. Lenders earn interest; borrowers pay it. Interest rates adjust automatically based on how much of the pool is borrowed, called **utilisation**: higher utilisation means higher rates.

### Overcollateralised loans

Because borrowers are anonymous, loans must be backed by collateral worth more than the loan. Each collateral type has two key settings:

| Setting | Meaning |
|---|---|
| Maximum loan-to-value (LTV) | The most you can borrow against the collateral |
| Liquidation threshold | The level at which the loan can be liquidated |

> **Example:** A user deposits $10,000 of ETH. The maximum LTV is 75% and the liquidation threshold is 80%. They borrow $5,000 of stablecoins, a 50% LTV. Liquidation happens when the debt reaches 80% of the collateral's value: when the ETH is worth $5,000 ÷ 0.8 = $6,250. That's a 37.5% fall in ETH. If liquidated, part of their ETH is sold to repay the loan, with a penalty.

### Why people borrow

| Reason | Example |
|---|---|
| Leverage | Borrowing stablecoins against ETH to buy more ETH |
| Liquidity without selling | Accessing cash without selling an asset they want to keep |
| Shorting | Borrowing a token to sell it, hoping to buy back cheaper |
| Yield strategies | Borrowing at one rate to earn a higher one elsewhere |

### Health factor

Many lending protocols display a **health factor**, the ratio of the liquidation threshold value of collateral to the debt. Above 1 is safe; at 1, liquidation can begin. Keeping it well above 1, for example above 1.5 or 2, gives a buffer against sudden price falls.

### Liquidations

**Liquidators** are traders or bots who repay part of an unhealthy loan and receive the collateral at a discount. This keeps the protocol solvent, but in sharp crashes, many liquidations can happen at once, adding selling pressure to an already falling market.

### Variable and stable rates

Most DeFi borrowing rates are **variable**, changing block by block as utilisation changes. In a rush for leverage, borrowing rates can jump from a few percent to well over 20% a year within hours. Borrowers who don't monitor their loans can find costs rising sharply, and lenders can find their funds temporarily unavailable when utilisation nears 100%.

### Flash loans

**Flash loans** are uncollateralised loans that must be borrowed and repaid within a single transaction. They're used for arbitrage and refinancing, but also in attacks, where they give an attacker temporary access to huge sums to manipulate prices.

> **Practice:** Using the example's settings, calculate the ETH price fall that would trigger liquidation if the user had borrowed $7,000 instead of $5,000.

## Where Yields Come From

### Sources of yield

Every yield is paid by someone, somewhere. Understanding who pays tells you how sustainable it is.

| Source | Who pays | Sustainability |
|---|---|---|
| Lending interest | Borrowers | Depends on demand for leverage |
| Trading fees | Traders using a pool | Depends on volume |
| Staking rewards | New issuance and fees (Book 58) | Depends on the network |
| Token incentives | The protocol, in its own token | Lasts only while incentives continue |
| Funding payments | Leveraged traders (Book 47) | Varies; can turn negative |
| New deposits | Later users | Not sustainable; a warning sign |

### APR and APY

**APR** is a simple yearly rate. **APY** includes the effect of compounding.

> **Example:** A 10% APR compounded daily gives an APY of about 10.5%. Advertised APYs are usually based on current rates, which can change at any moment, and often include token incentives whose value can fall.

### Real yield and incentive yield

Many protocols attract deposits by paying rewards in their own tokens. If the token's price falls as recipients sell, the yield shrinks. **Real yield** describes returns paid from actual revenue, such as fees, rather than from newly issued tokens.

### Yield and risk

| Yield on dollars | What it suggests |
|---|---|
| Close to government bond rates | Possibly sustainable, with protocol risk |
| Several times higher | Significant extra risk: leverage, incentives or weak protocols |
| Extremely high | Very likely unsustainable or a scam |

### Leverage loops

A common strategy deposits a token, borrows against it, buys more of the same token and deposits that too, repeating several times. This multiplies both the yield and the exposure. A modest fall in the token's price, or a rise in borrowing rates, can quickly turn the strategy into heavy losses or a liquidation.

### Yield farming

**Yield farming** means moving funds between protocols to capture the highest yields, often combining borrowing, liquidity provision and incentives. Each additional step adds fees, complexity and another protocol that could fail.

> **Practice:** Find three advertised DeFi yields. For each, identify the source using the table and rate how sustainable it looks.

## On-Chain Derivatives and Other Services

### Perpetuals on-chain

Several DEXs offer perpetual futures with leverage, similar to those on centralised exchanges (Book 47). Some use order books on fast chains; others trade against pools of liquidity. Their volumes have grown significantly, and their open interest and liquidations are visible on-chain.

### Options and structured products

On-chain options and **vaults**, which run automated options strategies, offer yield in exchange for giving up some upside or taking on downside risk. The yields can look attractive in calm markets and turn into large losses in sharp moves.

### Liquid staking and restaking

Liquid staking tokens represent staked ETH and can be used elsewhere in DeFi (Book 58). **Restaking** lets staked ETH secure additional services for extra rewards, adding further layers of risk on top of the original stake.

### Real-world assets

**Tokenised real-world assets**, such as government bonds and other securities represented on a blockchain, have grown as a way to bring traditional yields on-chain. They rely on legal structures and custodians off-chain, combining traditional and DeFi risks.

### Prediction markets

Some DeFi platforms let users trade on the outcomes of events, with token prices reflecting the crowd's estimated probability. They've attracted attention as sources of real-time forecasts, but they're subject to the same smart contract risks as other protocols, and to legal restrictions in many places.

### Bridges and cross-chain services

Bridges move assets between blockchains (Book 58). They hold large amounts of value and have been frequent targets for hackers, with some of DeFi's largest losses coming from bridge exploits.

> **Practice:** Choose one category from this chapter and write three sentences on what it offers and its main risk.

## The Risks of DeFi

### The main risks

| Risk | Description |
|---|---|
| Smart contract bugs | Code errors exploited to drain funds |
| Oracle manipulation | Distorted price feeds triggering false liquidations or exploits (Book 58) |
| Governance attacks | Someone gaining enough tokens to pass harmful proposals |
| Admin key risk | Teams able to change contracts or move funds |
| Economic design failure | Mechanisms that fail under stress, such as algorithmic stablecoins (Book 60) |
| Liquidity risk | Being unable to withdraw when many others try at once |
| Composability risk | A failure in one protocol spreading to others |
| User error | Wrong addresses, malicious approvals, phishing sites |
| Regulatory risk | Rules affecting access to protocols or tokens |

### Risks stack up

Each layer of a strategy brings its own risks. A liquid staking token deposited as collateral to borrow a stablecoin placed in a liquidity pool carries the risks of the staking service, the lending protocol, the stablecoin, the pool and the blockchain, all at once.

### Hacks and exploits

DeFi hacks and exploits have caused combined losses of billions of dollars over the years. Funds stolen are rarely recovered. Audits, bug bounties and long track records reduce the risk but never remove it; audited protocols have been exploited too.

### Phishing and approvals

Many individual losses come not from protocol failures at all, but from users approving malicious contracts or entering their recovery phrase on fake sites. Check every website address, use bookmarks for protocols you trust, and review and revoke token approvals regularly (Book 58).

### Insurance

Some DeFi insurance protocols offer cover against specific risks, such as smart contract failures, in return for a premium. Cover is limited, claims can be disputed, and the insurer itself is another protocol with its own risks. Treat it as partial protection at best.

### Assessing a protocol

| Question | Lower risk | Higher risk |
|---|---|---|
| How long has it operated? | Years, through market stress | Weeks or months |
| Has it been audited? | Multiple reputable audits | None or unknown auditors |
| How much value is deposited? | Large and stable | Small or rapidly changing |
| Who controls upgrades? | Time-locked, transparent governance | Anonymous team with admin keys |
| Where does the yield come from? | Fees and interest | Incentives or unclear |

> **Practice:** Assess one DeFi protocol against the table. Write a short summary of its strengths and risks.

## How DeFi Affects the Markets You Trade

### Liquidation cascades

Large loans backed by ETH or BTC in lending protocols have visible liquidation prices. When the market falls towards levels where many loans would be liquidated, forced selling can accelerate the fall (Book 61). Traders sometimes watch these levels as potential points of sharp moves.

### Leverage indicators

Borrowing rates for stablecoins in DeFi rise when traders want leverage to buy crypto. Very high rates, like high funding rates on perpetual futures, often accompany overheated markets (Books 57 and 60).

### Total value locked

**Total value locked** (TVL) measures assets deposited in DeFi. It rises with prices and with new deposits, so it's partly a reflection of the market rather than a cause. A falling TVL while prices hold steady can indicate money leaving DeFi.

### DEX volume and new tokens

Most new tokens first trade on DEXs, often long before any centralised exchange lists them. Surges in DEX volume for a narrative or blockchain often signal speculative waves in smaller tokens (Book 59). For traders who stick to major coins, these are mainly a sign of the market's risk appetite.

### Contagion events

When a major protocol or stablecoin fails, the shock can spread quickly across the whole of crypto. Tokens of affected protocols crash, collateral is liquidated and traders rush to safety. Even traders who never use DeFi feel the effects in prices.

> **Example:** A large lending protocol has $400 million of loans backed by ETH that would be liquidated between $2,500 and $2,600. ETH falls from $2,900 to $2,650 on bad news. Traders who know about the cluster tighten stops on longs and avoid buying until the level is tested, aware that a move into it could trigger a fast drop. The price falls through $2,550 within an hour, then recovers once the liquidations are absorbed.

> **Practice:** Find a dashboard showing DeFi liquidation levels for ETH. Mark the largest clusters on your chart as potential areas of volatility.

## Approaching DeFi Carefully

### Learning before using

DeFi is unforgiving of mistakes, and most of them can't be undone. Before using any protocol with real money, read its documentation, understand where yields come from, and practise on a test network if one is available. The concepts in this book apply whether or not you ever use DeFi directly.

### If you ever use DeFi

- Start with very small amounts you can afford to lose completely.
- Use well-established protocols with long track records.
- Keep loan health factors well above liquidation levels.
- Spread funds across protocols rather than concentrating them.
- Check every website address and every approval.
- Never share your recovery phrase, and never sign transactions you don't understand (Book 10).

### Test networks

Many protocols run copies on **test networks**, where tokens have no value. Practising swaps, deposits and loans there teaches the mechanics, including approvals, slippage and health factors, without any financial risk. It's the DeFi equivalent of a practice account.

### Records and costs

Every DeFi interaction costs gas, however small, and many generate records that may matter for tax purposes where you live. Keep a record of deposits, withdrawals, swaps and rewards (Book 56).

### DeFi isn't a shortcut

High yields and leverage can make DeFi feel like a faster route to profit. In practice, it requires the same discipline as any trading: position sizing, risk limits and an understanding of what can go wrong.

> **Practice:** Write a personal DeFi policy: what you'd consider using, the maximum share of your crypto you'd ever put into DeFi, and the checks you'd make first.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Chasing the highest advertised yields | Identify who pays and how long it can last |
| Ignoring impermanent loss | Compare fees with likely losses |
| Borrowing close to liquidation | Keep health factors well above 1 |
| Using new, unaudited protocols | Prefer long track records |
| Approving unlimited spending | Approve only what's needed and revoke old approvals |
| Ignoring slippage settings | Set sensible tolerances |
| Assuming DeFi doesn't affect your trading | Watch liquidation levels and borrowing rates |
| Putting large sums in at once | Start small and spread risk |

### What to remember

1. DeFi replaces intermediaries with smart contracts, without traditional protections.
2. AMMs price trades with formulas; large trades suffer price impact.
3. Liquidity providers face impermanent loss that fees must outweigh.
4. Lending is overcollateralised and enforced by liquidations.
5. Every yield has a source; unsustainable yields eventually end.
6. DeFi liquidations and leverage affect the prices of the markets you trade.

### A four-week practice plan

1. **Week 1:** explore DeFi data dashboards and classify the largest protocols.
2. **Week 2:** work through AMM pricing and impermanent loss calculations.
3. **Week 3:** study lending protocols, health factors and liquidation levels.
4. **Week 4:** write your DeFi policy and add DeFi liquidation levels and borrowing rates to your weekly market review.

> **Key idea:** DeFi is powerful, open and risky. Understand how AMMs, lending and yields work, respect smart contract and liquidation risks, and use DeFi data as context for the markets you trade.

> **Practice:** Add a DeFi section to your trading plan: the DeFi indicators you'll watch and your personal DeFi policy.
