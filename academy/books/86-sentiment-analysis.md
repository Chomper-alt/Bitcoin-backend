# Sentiment Analysis

Prices are set by people, and people are driven by emotions as much as by information. When most investors are confident and fully invested, few buyers are left to push prices higher; when most are fearful and have already sold, few sellers remain. **Sentiment analysis** measures the mood and positioning of market participants to judge when a market may be overextended. It's one of the oldest ideas in trading: be cautious when others are greedy, and look for opportunity when others are fearful. But it's easily misused. Sentiment can stay extreme for long periods, and a crowd that's bullish in a strong trend is often right. This book explains what sentiment is, survey-based measures, market-based measures such as volatility and options data, positioning data, crypto-specific sentiment, media and social sentiment, how to use sentiment as a contrarian signal, how sentiment interacts with trends, and how to build a sentiment dashboard.

## What Sentiment Is

### Mood and positioning

**Sentiment** describes how optimistic or pessimistic market participants are. It has two parts:

| Part | What it measures | Examples |
|---|---|---|
| Opinion | What people say they think | Surveys, media tone, social posts |
| Positioning | What people have actually done | Fund flows, futures positioning, leverage |

Positioning usually matters more: what people do with their money is a stronger signal than what they say.

### The contrarian idea

Sentiment is mostly used as a **contrarian** indicator by traders and investors. When nearly everyone is bullish, most buyers have already bought, leaving the market vulnerable to disappointment. When nearly everyone is bearish, most sellers have already sold, and even modest good news can push prices up.

### Why the contrarian idea works, sometimes

Markets need new buyers to keep rising and new sellers to keep falling. At extremes of sentiment, the supply of new participants on the crowded side runs low. It's not that the crowd is foolish; it's that once everyone has acted, there's nobody left to push the move further, and positions become vulnerable to any surprise.

### Why crowds go to extremes

| Cause | Effect |
|---|---|
| Recent performance | Rising prices attract buyers; falling prices drive selling |
| Herding | People follow others to avoid missing out or standing alone |
| Media amplification | Headlines reinforce the prevailing mood |
| Leverage | Gains encourage more borrowing; losses force selling |
| Fear of missing out | Late buyers chase rallies (Book 49) |

### Sentiment versus fundamentals

Fundamentals tell you what an asset may be worth over time; sentiment tells you how people currently feel about it. Prices can move far from fundamentals when sentiment is extreme, in both directions. Sentiment analysis doesn't replace fundamental or technical analysis; it adds a view of how crowded a trade has become.

### Sentiment and psychology

Market sentiment reflects the same biases that affect individual traders: overconfidence after gains, fear after losses and the urge to follow the crowd (Book 8). Recognising these in the market helps you resist them in yourself.

> **Key idea:** Sentiment measures how optimistic or pessimistic participants are and how they're positioned. Extremes can signal that a move is overextended, because the crowd has already acted.

> **Practice:** Write down your own current feeling about your main market on a scale from very bearish to very bullish, and the reasons. Compare it with the sentiment measures in this book as you read.

## Surveys

### Investor surveys

| Survey type | What it asks |
|---|---|
| Individual investor surveys | Whether respondents expect the market to rise, fall or stay flat |
| Newsletter and adviser surveys | The stance of professional writers and advisers |
| Fund manager surveys | Positioning, cash levels and the "most crowded trade" |
| Consumer confidence | How households feel about the economy (Book 81) |

### Survey frequency

Some surveys are published weekly, others monthly. Weekly surveys react quickly but are noisy; monthly ones are steadier but may miss fast changes. Smoothing weekly readings with a four-week average can make extremes easier to spot.

### Reading surveys

Survey readings are most useful at extremes, compared with their own long history.

> **Example:** After a long rally, a weekly investor survey shows bullish respondents at their highest level in two years, and bearish respondents at their lowest. On its own, this doesn't mean the market will fall. But a trader notes it as a warning, combines it with other measures and avoids adding large new long positions.

### Different groups, different signals

Surveys of individual investors and of professionals don't always agree. Individuals often follow recent price moves closely, while professionals may be more measured or constrained by their mandates. A divergence, such as professionals turning cautious while individuals stay euphoric, can be worth noting.

### Fund manager cash levels

Some surveys ask professional fund managers how much cash they hold. Very low cash levels suggest managers are fully invested, with little money left to buy; very high cash levels suggest money waiting on the sidelines.

### The "most crowded trade"

Surveys sometimes identify the trade that most managers consider crowded. Crowded trades can keep working for a while, but they're vulnerable to sharp reversals when everyone tries to exit at once (Book 80).

### Changes matter as well as levels

A rapid swing in survey readings, such as bullish responses jumping 20 points in two weeks, can be as informative as the level itself. It shows how quickly mood is changing, often in response to sharp price moves.

### Limitations of surveys

| Limitation | Why it matters |
|---|---|
| Opinion isn't action | People may say they're bearish but stay invested |
| Small or self-selected samples | Results can be noisy |
| Lagging | Surveys often reflect recent price moves rather than predict them |

> **Practice:** Find one investor sentiment survey and chart its readings over the past two years alongside a major stock index. Mark the extremes.

## Market-Based Measures

### Volatility indices

Volatility indices such as the **VIX** measure the price of options protection on a market (Book 68). They rise when investors pay up for protection and fall when they're complacent.

| VIX level | Typical market mood |
|---|---|
| Low, compared with history | Complacency; calm markets |
| Moderate | Normal uncertainty |
| High | Fear; often near short-term lows |
| Extreme spikes | Panic; often near capitulation |

Spikes in volatility have often occurred near market lows, as fear peaks. Very low volatility can last a long time, but it means protection is cheap and the market may be unprepared for shocks.

### Put/call ratios

The **put/call ratio** compares trading in put options with call options (Book 75). A high ratio suggests investors are buying protection; a low ratio suggests they're buying calls for upside.

### Volatility in crypto

Crypto has its own volatility indices, based on BTC and ETH options (Book 75). Because crypto volatility is usually higher than stock volatility, compare crypto readings with their own history, not with the VIX.

### Skew

**Skew** compares the price of downside puts with upside calls. High skew means strong demand for crash protection; low or reversed skew, sometimes seen in crypto rallies, means traders are chasing upside.

### Safe-haven demand

Strong buying of government bonds, gold, the yen or the Swiss franc, alongside falling stocks, signals rising fear (Book 85).

### Term structure of volatility

Volatility for near-term options is usually lower than for longer-term options. When near-term volatility rises above longer-term volatility, the curve **inverts**, signalling acute fear about the immediate future. Such inversions have often occurred during sharp sell-offs and faded as markets stabilised.

### Composite indices

Some data providers combine several measures, such as momentum, volatility, put/call ratios and safe-haven demand, into a single **fear and greed** index. These are convenient summaries, but understand their components before relying on them.

> **Practice:** Record the VIX, a put/call ratio and one fear and greed index each day for two weeks. Note how they move together.

## Positioning Data

### Futures positioning

US regulators publish weekly data on futures positions held by different groups, such as commercial hedgers, asset managers and leveraged funds (Book 73). Extreme speculative positioning in a market has sometimes preceded reversals.

> **Example:** Speculative traders hold their largest net short position in a currency future for several years. The currency has fallen for months. A small piece of positive news triggers a rapid rally, as shorts rush to cover. The extreme positioning didn't predict the timing, but it showed how one-sided the market had become.

### Fund flows

| Flow | What it can show |
|---|---|
| Inflows to equity funds | Rising optimism |
| Outflows from equity funds | Rising pessimism |
| Inflows to money market funds | Caution; cash building |
| Flows into crypto exchange-traded funds | Institutional and retail demand for crypto exposure (Book 57) |

Strong flows often follow performance: money tends to pour in after rallies and leave after falls.

### Flows follow performance

Flows usually confirm what's already happened rather than predict what's next. Record inflows after a long rally often reflect late enthusiasm, while heavy outflows after a long decline often reflect exhaustion. Extremes in flows, like other sentiment measures, are most useful as contrarian warnings.

### Margin debt and leverage

The amount investors borrow to buy stocks, **margin debt**, tends to rise in bull markets and fall in bear markets. Rapid increases show growing speculation; forced reductions can accelerate falls (Book 79).

### Options positioning

Large open interest in options at particular strikes, and whether investors are mainly buying or selling options, shows how they're positioned for future moves (Book 76). Heavy call buying by individuals has sometimes accompanied speculative peaks in particular stocks and markets.

### Short interest

**Short interest** measures how many of a company's shares are currently sold short. High short interest can signal pessimism, but also creates fuel for **short squeezes** if prices rise (Book 66).

### Insider activity

Company executives and directors must report their purchases and sales of their own company's shares in many markets. Clusters of insider buying after falls have sometimes signalled undervaluation, though insiders sell for many personal reasons, so sales are less informative than purchases (Book 66).

### Positioning versus opinion

| Situation | Implication |
|---|---|
| Bearish opinion, bullish positioning | Investors say they're worried but remain invested; more room to fall |
| Bearish opinion, bearish positioning | Genuine pessimism; potential for a rebound |
| Bullish opinion, bullish positioning | Crowded optimism; vulnerable |

> **Practice:** Find the latest futures positioning data for one market you follow. Note whether speculators are net long or short and how that compares with the past three years.

## Crypto Sentiment

### Crypto-specific measures

Crypto offers some of the most transparent and timely sentiment and positioning data of any market.

| Measure | What it shows | Book |
|---|---|---|
| Funding rates | Demand for leveraged longs or shorts | 74 |
| Open interest | Total leverage in the market | 74 |
| Liquidation data | Forced selling or buying | 79 |
| Futures basis | Demand for leveraged long exposure | 73 |
| Options skew and put/call ratio | Demand for protection or upside | 75 |
| Stablecoin supply and exchange flows | Money ready to buy | 60 |
| Exchange inflows and outflows of coins | Selling or holding intentions | 61 |
| Crypto fear and greed indices | Composite mood | — |

### Funding in context

Funding rates must be compared with their recent range. In a strong bull market, funding may stay elevated for weeks without a reversal. What matters is unusual readings: sharp spikes well above the recent average, or negative funding during a rising market, which suggests shorts are fighting the trend (Book 74).

### Reading crypto extremes

> **Example:** BTC has risen 40% in a month. Funding is at its highest level in a year, open interest is at a record, a crypto fear and greed index reads "extreme greed", and social media mentions have tripled. A trader doesn't short, because strong trends can continue, but they stop adding to longs, tighten their stops and reduce leverage. A week later, a sharp drop liquidates many leveraged longs; the trader's losses are limited.

### Stablecoins as dry powder

A growing supply of stablecoins, especially when held on exchanges, suggests money ready to buy crypto. A shrinking supply suggests money leaving the ecosystem. Like other measures, it's most useful alongside price and other sentiment data (Book 60).

### Retail interest

Search interest, app download rankings and social media activity tend to surge near the peaks of crypto cycles, when new retail buyers arrive. Very low interest has often coincided with periods near bear market lows.

### Crypto sentiment cycles

Crypto's sentiment swings are larger and faster than in most markets. Fear and greed indices can move from extreme fear to extreme greed within weeks. This makes extremes more frequent and individually less reliable, so combining measures matters even more in crypto.

### Long-term holder behaviour

On-chain data shows whether long-term holders are selling into strength or accumulating (Book 61). Long-term holders selling heavily while new buyers rush in has historically been a feature of late bull markets.

> **Practice:** Build a crypto sentiment table with funding, open interest, a fear and greed index and stablecoin supply. Update it daily for a week.

## Media and Social Sentiment

### Headlines as a signal

Media coverage tends to follow prices rather than lead them, especially at extremes. After large rallies, headlines turn euphoric; after crashes, they turn gloomy. Some traders treat extreme coverage, such as a market featuring on the front of general-interest magazines, as a sign that a move is mature.

### Mainstream attention

When a market that's usually covered only by specialist media starts appearing in general news, prime-time television and everyday conversation, it often signals that the move has reached people who rarely invest. This has historically been a feature of late-stage rallies in crypto and other speculative markets.

### Social media

Social media can amplify sentiment very rapidly. Measures of social volume and tone, such as the number of posts about a coin and whether they're positive or negative, are tracked by some data services.

| Social signal | Common reading |
|---|---|
| Sudden surge in mentions | Attention peaking; often near short-term highs |
| Extremely negative tone after a fall | Capitulation; possible bottoming |
| Coordinated hype | Possible manipulation; caution (Book 10) |

### Social data is noisy

Social media measures can be distorted by bots, coordinated campaigns and a small number of very active accounts. Use them as a rough guide to attention, not as precise measures of opinion.

### Influencers and promotion

Some accounts are paid to promote tokens or trading products, often without disclosure. Promotion is not analysis. Treat unverified tips and calls as noise or, worse, as attempts to find buyers for someone else's holdings (Book 59).

### Narratives

Markets often rally around a **narrative**, a simple story that explains why prices should rise, such as a new technology or a policy change. Narratives attract attention and money, and they're useful for understanding sentiment. When a narrative is everywhere and no longer questioned, it may already be fully priced in (Book 59).

### Your own sentiment

Your own excitement or fear is also a sentiment indicator. If you feel an urgent need to buy because "everyone is making money", or to sell everything in panic, you may be reacting to the crowd rather than to your plan (Book 52).

> **Practice:** For one week, note the tone of the top headlines about your main market each day, and compare it with the market's moves.

## Using Sentiment as a Contrarian

### Define extremes in advance

Decide what counts as an extreme for each measure before you need it, for example the highest or lowest 10% of readings over the past three years. This prevents reinterpreting the data to fit your view in the moment.

### Extremes, not levels

Sentiment is most useful at extremes, compared with its own history over several years. Moderate readings say little.

### Wait for price confirmation

The biggest mistake in contrarian trading is acting too early. Extreme optimism can become more extreme; extreme fear can deepen. Many traders use sentiment extremes to prepare, then wait for price to confirm a turn, such as a break of a trendline or a failed new high (Book 38).

### Time frames

Sentiment extremes tend to matter over weeks and months rather than minutes. A swing or position trader can use them directly; a day trader can use them mainly as background, for example by being quicker to take profits on longs when greed is extreme.

### Contrarian rules

| Situation | Possible action |
|---|---|
| Extreme optimism, trend still rising | Stop adding; tighten stops; reduce leverage |
| Extreme optimism, price breaks down | Consider exiting longs or short setups |
| Extreme fear, trend still falling | Avoid new shorts; prepare a buy plan |
| Extreme fear, price stabilises and turns | Consider long setups with defined risk |

### Sentiment and position size

Rather than switching between all-in and all-out, many traders adjust position size with sentiment. At neutral readings, they trade normal size; at extreme greed, they take smaller long positions; at extreme fear, they're ready to buy with defined risk once price confirms (Book 41).

### Combining measures

A single sentiment measure on its own gives many false signals. When surveys, volatility, positioning and flows all point to an extreme together, the signal is stronger.

> **Example:** After a 25% fall in a stock index, a survey shows bearish readings at multi-year highs, the VIX spikes above 40, fund flows show heavy selling and put/call ratios reach record levels. A trader waits for the index to close above its previous day's high for two days, then buys with a stop below the recent low. The trade doesn't call the exact bottom but catches much of the rebound.

> **Practice:** Write a contrarian rule that combines at least two sentiment measures with a price confirmation.

## Sentiment and Trends

### The crowd is often right in the middle

This is the most important limitation of sentiment analysis, and the reason it should be used with care rather than mechanically.

During strong trends, the crowd is usually positioned in the direction of the trend, and it's right. Sentiment is generally wrong only at turning points. Trading against the crowd throughout a trend is a recipe for repeated losses (Book 26).

### Sentiment stages in a trend

| Stage | Sentiment | Typical behaviour |
|---|---|---|
| Early trend | Scepticism | Few believe the move |
| Middle | Growing acceptance | More participants join |
| Late | Euphoria (or despair in downtrends) | Everyone agrees; leverage peaks |
| Turning point | Denial | The crowd defends its position as price reverses |

### Bear market rallies

In downtrends, sentiment can swing from extreme fear to cautious optimism during sharp rebounds, before the decline resumes. These **bear market rallies** can be large and fast. A shift from fear to optimism doesn't by itself mean a new bull market has begun.

### "Climbing a wall of worry"

Markets often rise while many participants remain sceptical. This scepticism means there are still buyers waiting to join. Rallies that happen amid widespread doubt can be more durable than those accompanied by euphoria.

### Capitulation

**Capitulation** is the point at which holders give up and sell regardless of price, often on very high volume, with extreme fear readings and dramatic headlines. Capitulation has frequently marked important lows, but it's only clear in hindsight; several apparent capitulations can occur before the final bottom.

### Using sentiment with trend strategies

Trend followers can use sentiment to manage risk rather than to trade against the trend: staying with the trend, but reducing leverage and tightening exits when sentiment becomes extreme.

> **Practice:** For a major past rally in a market you follow, identify roughly when each sentiment stage occurred, using price charts and any sentiment data available.

## Building a Sentiment Dashboard

### A balanced dashboard

| Category | Example measures |
|---|---|
| Surveys | An investor survey; a fund manager survey |
| Volatility | VIX; a crypto volatility index |
| Options | Put/call ratio; skew |
| Positioning | Futures positioning; open interest |
| Flows | Fund flows; stablecoin supply |
| Crypto | Funding; fear and greed index |
| Media | Your weekly headline note |

### Choosing measures for your market

| Market | Most useful sentiment measures |
|---|---|
| Stocks and indices | Surveys, VIX, put/call ratio, fund flows |
| Forex | Futures positioning, risk reversals in options |
| Commodities | Futures positioning, inventory-driven narratives |
| Crypto | Funding, open interest, fear and greed, stablecoin flows |

### Scoring

Some traders give each measure in the dashboard a simple numerical score, such as −2 (extreme fear) to +2 (extreme greed), and add them up. A total near the extremes highlights periods to be cautious or to prepare for opportunity. Keep the method simple and consistent.

### Avoid confirmation bias

It's easy to notice sentiment readings that support your existing view and ignore the rest. Record every measure each week, whether it agrees with you or not, and pay particular attention to readings that challenge your position (Book 8).

### Weekly review

1. Update each measure.
2. Note which are at extremes compared with their history.
3. Compare sentiment with price: is the trend still intact?
4. Decide any changes to risk: adding, holding, reducing or preparing.

### Updating less often is fine

Sentiment measures change daily, but acting on every small change leads to overtrading. A weekly review is enough for most traders, with a quick check when markets move sharply.

### Journal it

Record your sentiment reading with your trades (Book 50). Over time, you'll see whether extremes helped you avoid losses or find good entries.

> **Practice:** Build your sentiment dashboard and score it each week for a month.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Trading against every crowd | Act only at extremes |
| Acting on sentiment alone | Wait for price confirmation |
| Relying on one measure | Combine several |
| Confusing opinion with positioning | Give more weight to positioning |
| Following influencers | Treat promotion as noise |
| Ignoring your own emotions | Use them as a warning sign |
| Fighting strong trends because sentiment is high | Use sentiment to manage risk instead |

### What to remember

1. Sentiment combines opinion and positioning.
2. Extremes are useful; moderate readings aren't.
3. Positioning usually matters more than opinion.
4. Crypto offers rich sentiment data: funding, open interest, flows.
5. The crowd is often right in the middle of trends and wrong at turns.
6. Use sentiment to adjust risk and prepare, with price confirmation.

### A four-week practice plan

1. **Week 1:** track surveys and volatility indices.
2. **Week 2:** study positioning and flow data.
3. **Week 3:** build a crypto sentiment table.
4. **Week 4:** combine everything into a scored dashboard and add it to your weekly routine.

> **Key idea:** Sentiment shows how crowded a market has become. Watch for extremes across several measures, give positioning more weight than opinion, wait for price to confirm and use sentiment mainly to manage risk.

> **Practice:** Add your sentiment dashboard and contrarian rules to your written trading plan.
