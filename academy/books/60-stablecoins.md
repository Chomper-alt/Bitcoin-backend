# Stablecoins

Stablecoins are cryptocurrencies designed to hold a steady value, usually one US dollar. They sound like the least exciting part of crypto, yet they're among the most important. Most crypto trading is priced in stablecoins, traders move into them to step aside from volatility, and they carry money between exchanges and applications around the clock. But a stablecoin is only as stable as the mechanism behind it, and several have failed, some spectacularly. This book explains what stablecoins are and why they matter, the main types and how each keeps its value, how stablecoins lose their peg, the history of notable failures, how to assess a stablecoin's risk, what stablecoin data tells traders about the wider market, and how to use stablecoins sensibly.

## What Stablecoins Are

### A token with a target price

A **stablecoin** is a token designed to keep a stable value against a reference asset, most often the US dollar. The target is called the **peg**: for a dollar stablecoin, one token should be worth $1.

### How a stablecoin differs from a bank deposit

| | Bank deposit | Stablecoin |
|---|---|---|
| Issuer | A regulated bank | A company, protocol or algorithm |
| Protection | Often covered by deposit insurance up to a limit | Usually no insurance |
| Availability | Banking hours for some transfers | 24 hours a day, worldwide |
| Transfer speed | Hours to days across borders | Minutes on a blockchain |
| Reversibility | Payments can sometimes be reversed | Transfers usually can't |

### Why they exist

| Use | Description |
|---|---|
| Trading pairs | Most crypto is priced and traded against stablecoins |
| Stepping aside | Traders sell into stablecoins to avoid volatility without leaving crypto |
| Transfers | Moving dollar value quickly between exchanges, wallets and countries |
| DeFi | Lending, borrowing and providing liquidity (later in this track) |
| Payments and savings | Access to dollar value for people with limited banking options |

### How big they are

Stablecoins have grown from almost nothing into a market worth hundreds of billions of dollars, and their daily trading volume often exceeds that of Bitcoin. A small number of large stablecoins dominate, with a long tail of smaller ones.

### Stable, not risk-free

A stablecoin aims to be stable in price, but it isn't the same as cash in an insured bank account. Every stablecoin carries risks: that its backing is insufficient, that its issuer fails or freezes funds, that its smart contracts are exploited, or that its stabilising mechanism breaks under stress.

### Not only the dollar

Most stablecoins track the US dollar, but some track the euro, other national currencies or even gold. Dollar stablecoins dominate crypto trading, so this book focuses on them, but the same principles apply to the others.

> **Key idea:** Stablecoins are tokens designed to hold a steady value, usually $1. They're the backbone of crypto trading, but their stability depends entirely on what backs them and how well that backing holds under stress.

> **Practice:** On an exchange's market list, count how many of the most traded pairs are quoted in stablecoins rather than in BTC, ETH or traditional currencies.

## Fiat-Backed Stablecoins

### How they work

A **fiat-backed** stablecoin is issued by a company that holds reserves, such as cash, bank deposits and short-term government bonds, intended to equal or exceed the tokens in circulation.

1. A customer sends $1 million to the issuer.
2. The issuer creates 1 million tokens and sends them to the customer.
3. The issuer holds the $1 million in reserves.
4. To redeem, a customer returns tokens, which are destroyed, and receives dollars back.

### What keeps the price at $1

**Arbitrage** keeps the price close to the peg. If the token trades at $0.99, approved customers can buy tokens cheaply and redeem them with the issuer for $1. If it trades at $1.01, they can create tokens for $1 and sell them for $1.01. These trades push the price back towards $1, as long as people trust that redemption works.

> **Example:** A stablecoin dips to $0.995 on exchanges during a busy sell-off. An arbitrage firm buys $10 million worth of tokens for $9.95 million and redeems them with the issuer for $10 million, a profit of $50,000 before costs. Its buying helps push the price back towards $1.

### Reserves

| Reserve asset | Risk |
|---|---|
| Cash at banks | The bank could fail |
| Short-term government bonds | Low risk; small price changes if sold early |
| Commercial paper and other loans | Credit risk; harder to sell quickly |
| Other assets, such as gold or crypto | Price and liquidity risk |

### Transparency

Issuers publish information about their reserves, often in **attestations**, reports by accounting firms confirming the reserves at a point in time. Attestations are less thorough than full audits. The quality, frequency and detail of reserve reporting is one of the main ways to judge a fiat-backed stablecoin.

### Interest on reserves

Issuers earn interest on the bonds and deposits backing their tokens, while most holders receive nothing. When interest rates are high, issuing stablecoins can be very profitable. That profit is part of why reserve quality matters: an issuer chasing higher returns might be tempted to hold riskier assets.

### Central control

Fiat-backed issuers can usually **freeze** tokens at specific addresses, for example at the request of law enforcement. This protects against some crime, but it means users rely on the issuer's decisions.

> **Practice:** Find the most recent reserve report for one major fiat-backed stablecoin. Note the share of reserves in cash, government bonds and other assets, and the date of the report.

## Crypto-Backed Stablecoins

### How they work

A **crypto-backed** stablecoin is created by users who lock crypto as collateral in a smart contract and borrow stablecoins against it. Because crypto prices are volatile, the collateral must be worth more than the stablecoins created, which is called **overcollateralisation**.

> **Example:** A user deposits $15,000 of ETH and creates 10,000 stablecoins, a collateral ratio of 150%. The system's minimum ratio is 120%. If ETH falls 20%, the collateral is worth $12,000, exactly 120% of the debt. Any further fall triggers **liquidation**: the system sells the collateral to repay the stablecoins, and the user loses part of their ETH as a penalty.

### Liquidations protect the peg

Automatic liquidations aim to ensure there's always more collateral in the system than stablecoins in circulation. In normal markets this works well. In crashes, prices can fall so fast, and blockchains become so congested, that liquidations can't keep up, leaving the system with less collateral than debt.

### Stability tools

Crypto-backed systems use several tools to keep their tokens near $1:

| Tool | Purpose |
|---|---|
| Stability fees | Interest charged on borrowed stablecoins, raised or lowered to adjust supply |
| Savings rates | Interest paid to holders, increasing demand |
| Price stability modules | Direct swaps with other stablecoins at close to $1 |
| Governance | Token holders vote on settings and accepted collateral |

### Dependence on other stablecoins

Some crypto-backed stablecoins hold a large share of fiat-backed stablecoins as collateral, which helps stability but brings in the risks of those issuers. When a fiat-backed stablecoin lost its peg in 2023, crypto-backed stablecoins that depended on it briefly lost theirs too.

### Debt ceilings

Crypto-backed systems usually limit how much stablecoin can be created against each type of collateral, called a **debt ceiling**. Ceilings stop the system from relying too heavily on any one asset, particularly smaller tokens that could crash or be manipulated. Governance votes adjust them as conditions change.

### Advantages and drawbacks

| Advantages | Drawbacks |
|---|---|
| Transparent: collateral visible on-chain | Inefficient: more collateral than value created |
| Less reliance on a single company | Liquidation risk in sharp crashes |
| Open for anyone to create | Smart contract and oracle risks (Book 58) |

> **Practice:** Using the example's numbers, calculate the ETH price fall that would trigger liquidation if the user had created only 8,000 stablecoins instead of 10,000.

## Algorithmic and Synthetic Stablecoins

### Algorithmic stablecoins

**Algorithmic stablecoins** try to hold their peg mainly through rules that expand and contract supply, often using a second, volatile token, rather than through full reserves.

A typical design lets users always swap one stablecoin for $1 worth of the partner token, and the other way round. When the stablecoin trades below $1, traders buy it cheaply and swap it for $1 of the partner token, reducing stablecoin supply. When it trades above $1, they do the reverse.

### Why they're fragile

The mechanism works only while the partner token keeps its value. If confidence falls, holders swap stablecoins for the partner token and sell it, its price falls, more partner tokens must be created for each swap, and its price falls further. This feedback loop is called a **death spiral**.

| Stage | What happens |
|---|---|
| 1. Loss of confidence | Large holders sell the stablecoin; it dips below $1 |
| 2. Redemptions | Holders swap stablecoins for the partner token |
| 3. Partner token falls | Selling and new supply push its price down |
| 4. Spiral | Each swap needs more partner tokens, which fall further |
| 5. Collapse | Both tokens lose almost all their value |

### Partial designs

Some stablecoins combine approaches: part reserves, part algorithm. These can be more stable than purely algorithmic designs, but the algorithmic part still depends on confidence. When stress arrives, the question is whether the reserve part alone is enough to honour redemptions.

### Synthetic dollars

Some newer tokens aim for a stable dollar value by combining crypto holdings with offsetting short positions in futures, so that gains and losses cancel out. They often earn a yield from funding payments (Book 47). Their risks include funding turning negative for long periods, exchange failures and the difficulty of unwinding large positions in a crisis. They're sometimes marketed as stablecoins, but their risks are different from fully reserved tokens.

### High yields as a warning

Many algorithmic designs attracted users by paying very high yields on deposits. If a stablecoin pays far more than safe dollar assets such as government bonds, ask where the yield comes from. Often, it's funded by new deposits or by the project's own token, which can't last.

> **Practice:** Explain the death spiral in your own words in five sentences, using the stages in the table.

## How Stablecoins Lose Their Peg

### What a depeg is

A **depeg** is when a stablecoin trades meaningfully away from its target, in either direction, though falls below the peg are far more common and more dangerous. Small moves of a fraction of a cent are normal. Moves of several cents or more signal stress.

### Causes

| Cause | Example |
|---|---|
| Doubts about reserves | Concerns that reserves are insufficient or inaccessible |
| Bank or custodian problems | Reserves held at a bank that fails |
| Mechanism failure | An algorithmic design entering a death spiral |
| Collateral crash | Crypto collateral falling faster than liquidations can work |
| Regulatory action | Authorities restricting issuance or redemption |
| Liquidity shortage | Too few buyers on exchanges during panic selling |

### Temporary and permanent depegs

Some depegs are brief and quickly forgotten: the token dips, arbitrage and redemptions work, and the price returns to $1 within hours or days. Others are permanent: the backing is gone, and the token never recovers. The question in any depeg is whether redemption at $1 still works.

### Redemption access matters

Ordinary users usually can't redeem directly with fiat-backed issuers; only approved customers with large balances can. When markets are calm, that doesn't matter. In a crisis, ordinary holders depend on exchange prices, which may trade well below the value of the reserves until arbitrage catches up.

### Watching for stress

Signs that a stablecoin is under pressure include its price slipping more than a few tenths of a cent, large redemptions or supply falling quickly, lending rates for it spiking in DeFi, and its balance growing sharply in decentralised exchange pools as holders swap out of it. Several of these together deserve attention.

### Contagion

Stablecoins are linked to each other and to DeFi. A depeg in one can trigger liquidations in lending markets, pull other stablecoins off their pegs and cause sharp moves across crypto as traders rush for safety.

> **Example:** A trader holds $20,000 in a stablecoin that dips to $0.90 during a banking scare. If they sell in panic, they lock in a $2,000 loss. If the reserves are confirmed safe and the peg returns, holders who didn't sell recover fully. If the reserves are lost, holding is worse. The right decision depends on evidence about the backing, not on the price alone.

> **Practice:** Write a short plan for what you'd do if a stablecoin you held fell to $0.97: what information you'd check, and the conditions under which you'd sell or hold.

## Notable Failures and Stress Events

### Lessons from history

| Event | What happened | Lesson |
|---|---|---|
| Collapse of a large algorithmic stablecoin (2022) | A death spiral wiped out tens of billions of dollars within days | Algorithmic designs can fail completely, however large |
| Fiat-backed depeg in a banking crisis (2023) | A major stablecoin briefly fell well below $1 when part of its reserves sat at a failed US bank, then recovered after depositors were protected | Even well-reserved coins carry bank risk |
| Crypto-backed stress in crashes | Sharp falls and congested networks have left some systems short of collateral | Liquidations can fail when they're needed most |
| Smaller stablecoins abandoned | Many small stablecoins have lost their pegs permanently | Size, liquidity and backing matter |
| Questions over reserves | Issuers have faced regulatory action over how their reserves were described | Transparency is essential |

### The 2022 collapse

In May 2022, TerraUSD, then one of the largest stablecoins, lost its peg. Its partner token collapsed from a value of tens of billions of dollars to almost nothing within days, following the death-spiral pattern. The failure spread across crypto: lenders and funds exposed to it failed in the following months, and the wider market fell sharply. It remains the clearest example of why algorithmic designs deserve extreme caution.

### The 2023 banking scare

In March 2023, USD Coin (USDC) fell well below $1 over a weekend after its issuer disclosed that part of its reserves was held at Silicon Valley Bank, which had failed. When US authorities announced that the bank's depositors would be protected, the coin returned to its peg within days. The episode showed that well-reserved stablecoins can still depeg if their banks fail, and that recoveries depend on events outside crypto.

### Common threads

The failures share a few features: confidence that disappeared faster than expected, backing that was weaker or less accessible than holders believed, and yields or growth that made the risks easy to overlook. In almost every case, the warning signs were visible beforehand to those who looked at the backing rather than the price.

### What the market learned

After these events, many traders spread stablecoin holdings across issuers, followed reserve reports more closely, and treated high yields with more suspicion. Regulators in several regions also moved to set rules for stablecoin reserves and redemption.

> **Practice:** Read a short account of one stablecoin failure or depeg. Write down the cause, how fast it happened, and what warning signs were visible beforehand.

## Assessing a Stablecoin's Risk

### A risk checklist

| Question | Lower risk | Higher risk |
|---|---|---|
| What backs it? | Cash and short-term government bonds | Algorithms, volatile crypto, unclear assets |
| How transparent is it? | Frequent, detailed reports | Rare, vague or missing reports |
| Who can redeem, and how quickly? | Clear redemption at $1 | Unclear or restricted redemption |
| How liquid is it? | High volume on many exchanges | Thin volume on few venues |
| How has it behaved under stress? | Held its peg or recovered quickly | Repeated or lasting depegs |
| What's its regulatory position? | Operates under clear rules | Under investigation or unregulated |
| How does it pay yields? | No yield, or yield from safe assets | High yields from unclear sources |

### Read the terms

Each issuer publishes terms describing who may redeem, minimum amounts, fees and the circumstances in which redemption can be delayed or refused. Few holders read them, but they define what you can actually rely on in a crisis.

### Size and track record

Larger, older stablecoins with deep liquidity have usually survived more real stress tests, but size alone isn't proof of safety. The 2022 collapse involved a stablecoin that was among the largest at the time.

### Regulation

Several regions have introduced rules for stablecoin issuers, covering what reserves they must hold, how often they must report and how redemption must work. Stablecoins that meet these rules may be more trustworthy, but regulation also means issuers can be ordered to freeze funds or stop serving certain users. Rules continue to change, so check the current position for the stablecoins you use.

### Diversification

Many careful traders avoid holding all their stablecoins in a single token. Spreading across two or three well-established stablecoins with different issuers and backing reduces the damage from any one failing.

### Where you hold them matters too

A stablecoin is only ever as safe as the place where it's held. Stablecoins left on an exchange carry the exchange's risk as well as the issuer's (Book 57). Stablecoins deposited in DeFi protocols carry those protocols' smart contract risks.

> **Practice:** Rate two stablecoins against the checklist, scoring each question as lower or higher risk. Compare the results.

## Stablecoins as Market Signals

### Stablecoin supply

The total supply of stablecoins is often treated as a rough measure of the money available to buy crypto, sometimes described as "dry powder". When supply grows, new money is usually entering the crypto economy; when it shrinks, money is leaving.

| Signal | Possible meaning |
|---|---|
| Stablecoin supply rising | New capital arriving; supportive for prices over time |
| Stablecoin supply falling | Capital leaving; often seen in bear markets |
| Large new issuance | Large buyers may be preparing to enter |

### Exchange balances

Large stablecoin inflows to exchanges can signal buying power waiting to be used. Large outflows may indicate traders moving funds to DeFi or leaving. These are covered further in on-chain analysis (Book 61).

### Stablecoin dominance

**Stablecoin dominance**, stablecoins' share of total crypto market value, tends to rise in falling markets, as prices of other coins fall and traders move into stablecoins. A sharp rise can mark fear; a steady fall can mark growing risk appetite.

### Premiums and discounts

In some countries, stablecoins trade above $1 against the local currency, because demand for dollar access is high. Changes in these premiums can reflect local demand or capital controls.

### Stablecoin lending rates

On lending platforms, the interest rate for borrowing stablecoins rises when traders want leverage to buy crypto, and falls when demand fades. Very high stablecoin borrowing rates have often accompanied overheated markets, much like high funding rates on perpetual futures (Book 57).

### Limits of these signals

Stablecoin data moves slowly and is influenced by many factors, including how exchanges and funds manage their own balances. Use it as background context, not as a timing signal for trades.

> **Practice:** Track total stablecoin supply and stablecoin dominance weekly for a month, alongside BTC's price. Note any periods where they moved together.

## Using Stablecoins Sensibly

### For trading

- Understand which stablecoin your trading pairs use, and how it's backed.
- When stepping aside from the market, choose well-established stablecoins.
- Watch for unusual price moves in the stablecoin itself during market stress.

### Prices are relative

A BTC/USDT chart shows BTC priced in a stablecoin, not in dollars. Normally the difference is tiny. During a stablecoin depeg, though, the chart can show BTC rising or falling partly because the stablecoin itself moved. In stressed markets, compare pairs quoted in different stablecoins.

### Fees and spreads

Swapping between stablecoins usually costs very little in normal markets, but not nothing. Spreads widen during stress, exactly when traders most want to switch. Decide in calm times which stablecoins you'll hold, so you're not forced to swap at a poor price in a panic.

### Moving stablecoins

The same stablecoin can exist on several blockchains. Check that the sending and receiving sides use the same network, and send a small test amount before large transfers (Book 58). Mistakes are often irreversible.

### Yields on stablecoins

Yields on stablecoins come from lending them out, from providing liquidity, or from the issuer's own reserves. Any yield involves risk: the borrower, the platform or the smart contract can fail. Yields far above those on government bonds deserve deep suspicion.

### Stepping aside is a position too

Moving into stablecoins is a decision, not a neutral resting place. It removes exposure to crypto price swings, but it keeps exposure to the stablecoin, its issuer and the platform holding it. For short periods between trades, that's usually a sensible trade-off. For large balances held for long periods, it deserves the same thought as any other position.

> **Practice:** Write down the stablecoins your trading pairs use, how each is backed, and what you would do if one began to lose its peg.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Treating stablecoins as risk-free cash | Understand each one's backing and risks |
| Chasing high stablecoin yields | Ask where the yield comes from |
| Holding all stablecoins in one token | Spread across well-established issuers |
| Ignoring algorithmic fragility | Treat algorithmic designs with extreme caution |
| Panic-selling every small depeg | Check whether redemption still works |
| Ignoring where stablecoins are held | Count exchange and protocol risk too |
| Sending on the wrong network | Check networks and test with small amounts |
| Using supply data for timing trades | Use it as background context only |

### What to remember

1. Stablecoins aim to hold a peg, usually $1, through reserves, collateral or algorithms.
2. Fiat-backed coins rely on reserves and the issuer; crypto-backed coins on overcollateralisation and liquidations; algorithmic coins on confidence.
3. Depegs come from doubts about backing, mechanism failures, bank problems or panic.
4. History shows both temporary depegs and total collapses.
5. Assess backing, transparency, redemption, liquidity and track record.
6. Stablecoin supply and dominance give context about money flowing into and out of crypto.

### A four-week practice plan

1. **Week 1:** list the stablecoins you use and read their reserve or collateral information.
2. **Week 2:** study one historical depeg or collapse and write a short case study.
3. **Week 3:** rate two stablecoins against the risk checklist and write your depeg plan.
4. **Week 4:** track stablecoin supply and dominance alongside BTC, and add notes to your journal.

> **Key idea:** Stablecoins power crypto trading, but stability depends on backing, redemption and confidence. Know what backs the stablecoins you use, be wary of high yields and algorithmic designs, and have a plan for a depeg before it happens.

> **Practice:** Add a stablecoin section to your trading plan: which stablecoins you'll use, why, and your depeg plan.
