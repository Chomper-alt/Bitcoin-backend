# Momentum Trading

Momentum trading is built on one of the most studied patterns in finance: markets that have risen strongly in the recent past tend, on average, to keep rising for a while, and markets that have fallen tend to keep falling. A momentum trader looks for the strongest markets, joins them while their strength is clear, and gets out before that strength fades. It sounds like trend following (Book 26), and the two are close relatives, but momentum trading focuses more on **which** markets are strongest right now and on **how fast** they're moving, and it usually holds for shorter periods. This book explains why momentum exists, how to measure and rank it, how to enter strong markets without chasing, how to recognise momentum fading, how to manage the sharp reversals momentum strategies suffer, and the special dangers of momentum in crypto.

## What Momentum Is

Momentum is the tendency of recent strength or weakness to continue over the following weeks or months.

### Two kinds of momentum

| Type | Question it asks | Example |
|---|---|---|
| Time-series momentum | Has this market risen over the lookback period? | BTC is up over the past three months, so hold it long |
| Cross-sectional (relative) momentum | Which markets have risen the most compared with the others? | Of twenty large coins, hold the three that rose most this month |

Time-series momentum is close to trend following. Cross-sectional momentum is about ranking and rotating into the strongest markets, and it's what most traders mean by "momentum trading".

### The evidence

Momentum has been studied extensively since the 1990s. Academic research has documented it in stocks, bonds, currencies and commodities, across many countries and long periods of history. That doesn't mean it works every year, or that it will keep working. It has had long periods of poor results and occasional sharp crashes. But few trading patterns have as much public evidence behind them.

### Momentum versus trend following

| | Trend following | Momentum trading |
|---|---|---|
| Main question | Is this market trending? | Which markets are strongest? |
| Typical signal | Breakout or moving average | Return over a lookback period, or ranking |
| Holding period | Weeks to months, until the trend breaks | Days to weeks, until strength fades or the ranking changes |
| Exit | Trailing stop | Trailing stop, a fall in ranking, or signs of fading |
| Universe | Each market on its own | Many markets compared with each other |

> **Key idea:** Momentum trading assumes that strength attracts more strength, for a while. The skill is joining that strength early enough and leaving before it reverses.

> **Practice:** List ten large crypto markets. Calculate each one's percentage return over the past 30 days and rank them from strongest to weakest. Record the ranking and check it again in two weeks.

## Why Momentum Persists

If momentum is well known, why does it still exist?

### Underreaction

New information is often absorbed gradually. Some traders and investors react quickly; others take days or weeks. Prices drift in the direction of the news as the slower participants catch up.

### Herding and attention

Rising prices attract attention, media coverage and new buyers, who push prices higher still (Book 8). In crypto, rising prices often create their own story, a "narrative", that brings in more buyers.

### Flows

Funds that follow trends, index funds that buy assets as they grow, and traders whose leveraged positions grow as prices rise all add buying to strength. Short sellers forced to close their positions add more.

### Why it doesn't disappear

Momentum is uncomfortable to trade. It means buying things that have already risen a lot, which feels like chasing, and it suffers sharp, painful reversals. As with trend following, part of the reward is payment for accepting discomfort and occasional crashes that many traders won't tolerate.

### Momentum crashes

When the mood of a market turns suddenly, the strongest recent winners often fall the hardest, because they're the most crowded trades. Momentum strategies can lose a large part of a year's gains in a few days or weeks. This is the single most important risk in momentum trading, and a later chapter covers how to manage it.

> **Practice:** Find the three strongest crypto markets from six months ago, using 30-day returns at the time. Record what each did over the following three months, and note the largest drop each suffered.

## Measuring Momentum

You need an objective way to measure momentum before you can rank or trade it.

### Rate of change

The simplest measure is the percentage change over a lookback period:

**Rate of change = (price today − price N periods ago) ÷ price N periods ago × 100**

Common lookbacks for crypto are 7, 30 and 90 days. Shorter lookbacks react faster but change constantly; longer ones are steadier but slower.

### Combining lookbacks

Some momentum traders average several lookbacks, for example the 30-day and 90-day returns, to avoid relying on one number. A market that's strong over both periods has more persistent momentum than one that has jumped in the past week alone.

### Volatility-adjusted momentum

A highly volatile market can show a large return simply because it moves a lot. Dividing the return by volatility, such as the ATR as a percentage of price (Book 19), shows how strong the move was compared with the market's normal movement. Steady, smooth strength is usually more reliable than a single explosive jump.

> **Example:** Over 30 days, coin A has risen 40% with a daily ATR of 8% of its price. Coin B has risen 25% with a daily ATR of 3%. Dividing return by ATR gives A a score of 5 and B a score of about 8.3. Coin B's rise was smaller, but much steadier compared with its usual movement.

### Other measures

| Measure | Momentum signal |
|---|---|
| New highs | A close at a new 20-day or 50-day high |
| RSI (14) | Staying mostly above 50, often reaching 70, in a strong market (Book 17) |
| Moving average slope | A steeply rising EMA 20 or EMA 50 (Book 16) |
| Relative strength against BTC | The coin's chart priced in BTC making new highs (Book 33) |
| Volume | Rising volume on up days (Book 18) |

### Keep the measure simple

A ranking based on one or two clear measures is easier to test and follow than a complex score built from many indicators. Complexity often adds the illusion of precision without adding real information.

> **Practice:** For the ten markets you listed earlier, calculate the 30-day return, the 90-day return and the 30-day return divided by the ATR percentage. Compare how the three rankings differ.

## Ranking Markets

Cross-sectional momentum compares markets with each other. The ranking process matters as much as the measure.

### Choose a universe

The **universe** is the list of markets you rank. It should be:

- **Liquid:** only markets with enough daily volume to enter and exit without large slippage.
- **Consistent:** the same rules for which markets are included each time.
- **Not too small:** ten to thirty markets gives a meaningful ranking.

Exclude very small, thinly traded tokens. Their momentum is often driven by manipulation, and they can become impossible to sell at a fair price.

### Rank on a schedule

Rank the universe at fixed intervals, such as once a week, at the same time. Constantly re-ranking leads to frequent switching, higher costs and decisions driven by the latest move.

### A worked ranking

Each Sunday, a trader ranks twenty large, liquid coins by their 30-day return. Part of one week's ranking:

| Rank | Coin | 30-day return | Above its EMA 50? |
|---|---|---|---|
| 1 | Coin C | +38% | Yes |
| 2 | SOL | +24% | Yes |
| 3 | Coin F | +21% | Yes |
| 4 | ETH | +12% | Yes |
| 5 | BTC | +9% | Yes |
| 20 | Coin T | −18% | No |

> **Example:** In this ranking, the top three, Coin C, SOL and Coin F, are all above their EMA 50, so they're the momentum candidates for the week. Coin T, at the bottom and below its EMA 50, would be a candidate only for a trader who also takes short positions in weak markets.

### Ties and near misses

Rankings change slowly near the top. A market that moves from third to fourth place for one week isn't a reason to sell it and buy the new third-placed market, which would mean paying fees for a tiny difference. That's why exit rules usually allow a buffer, such as selling only when a market falls below sixth place, while new entries come only from the top three. The gap between the entry rank and the exit rank reduces unnecessary trading.

### Add a market filter

Momentum strategies often perform poorly when the whole market is falling. A simple filter: only hold momentum longs when BTC is above its 50-day moving average. When it isn't, hold fewer positions, smaller ones, or none.

> **Practice:** Rank your universe every Sunday for four weeks. Record the top three each week and how they performed over the following week.

## Entries: Joining Strength

Momentum means buying markets that have already risen. The aim is to join them at sensible points, not to chase vertical moves.

### Entry methods

| Entry | How | Trade-off |
|---|---|---|
| Buy on ranking | Enter the top-ranked markets at the weekly ranking | Simple; may enter after a large move |
| Breakout to a new high | Enter when a strong market closes at a new 20-day or 50-day high | Confirms strength; stops can be wide |
| First pullback after a burst | Wait for the first pullback after a strong move, then enter on a trigger | Better price; may miss the strongest markets |
| Tight consolidation | Enter on a breakout from a tight pause after a strong rise | Clear stop; fewer signals |

### The tight consolidation

One of the most reliable momentum patterns is a strong rise, followed by a short, tight pause near the highs, often called a **flag** (Book 12). It shows buyers holding their gains without much selling, and the breakout from the pause often starts the next leg.

### A worked momentum entry

> **Example:** SOL is ranked second in the trader's universe. After rising from 120 to 150 in two weeks, it pauses for six days in a tight range between 143 and 151. A daily candle then closes at 152, a new three-month high, on volume twice the average. The daily ATR is 6.
> - Entry: 152
> - Stop: 140, two ATRs below the entry and below the consolidation. Risk: 12.
> - Exit plan: trail the stop below the 20-day low, and exit early if SOL falls out of the top six in the ranking.

### Don't chase the vertical

A market that has risen 30% in three days, far above its moving averages, has momentum, but entering there means a very wide stop or a stop that normal pullbacks will hit. Wait for a pause, a pullback or a tight consolidation. Missing some moves is the price of not buying the top of many others.

> **Practice:** For the top-ranked markets in your weekly rankings, record which entry method would have triggered and when. Compare the results of entering at the ranking with waiting for a pullback or consolidation breakout.

## Exits: Before Momentum Fades

Momentum trades are often held for days or weeks. Exiting at the right time is what keeps momentum gains from turning into momentum crashes.

### Exit rules

| Exit | Rule | Character |
|---|---|---|
| Trailing stop | A close below the 10-day or 20-day low, or 2–3 ATR below the highest close | Mechanical; gives back some profit |
| Ranking exit | Sell when the market drops out of the top group, for example below sixth place | Keeps the portfolio in the strongest markets |
| Moving average exit | A close below the EMA 20 | Responsive in steep trends |
| Time exit | Sell after a set period if the trade hasn't progressed | Frees capital for stronger markets |

### Signs momentum is fading

- **Divergence:** price makes a new high, but RSI or MACD makes a lower high (Book 22).
- **Climactic volume:** a huge spike in volume after a long rise, often with a long upper wick.
- **Parabolic acceleration:** the rise becomes steeper and steeper, far above the moving averages. Parabolic moves often end with sharp reversals.
- **Failure to make new highs:** a strong market that stops making new highs while others in the universe keep rising.
- **Falling ranking:** the market slips down the weekly ranking.

### Partial exits into strength

Some momentum traders sell part of a position when price rises far above its EMA 20, for example more than three ATRs above it. They're not predicting a top. They're locking in part of the gain from an unusually stretched move, and keeping the rest for the trailing exit.

### A worked exit

> **Example:** The SOL trade from the previous chapter (entry 152, stop 140) rises to 186 over four weeks. At 182, SOL is more than three ATRs above its EMA 20, and the trader sells a third of the position: 30 points, 2.5R on that third. SOL then makes a new high at 186 while RSI makes a lower high, and at the next weekly ranking it has dropped to seventh place. The trader sells the rest at 181: 29 points, about 2.4R. The trade made about 2.4R overall.

> **Practice:** For the momentum trades you recorded, compare three exits: a 20-day low trailing stop, the ranking exit and the EMA 20 exit. Record which kept the most profit and which gave back the most.

## Momentum Crashes and Risk

Momentum's biggest danger is the sudden reversal of the strongest markets. Risk management has to be built around it.

### Why crashes happen

- **Crowding:** many traders hold the same strong markets, so when sentiment turns, they all try to sell at once.
- **Leverage:** strong crypto markets attract leveraged buyers, and falling prices trigger their liquidations, which push prices down further.
- **Rotation:** when the market's mood changes, money moves from recent winners into recent losers, and the strongest markets fall the hardest.

### Defences

| Defence | How it helps |
|---|---|
| Market filter | Fewer or no positions when the broad market is falling |
| Volatility-based sizing | Smaller positions in more volatile markets |
| Fixed risk per trade | Each position risks a set fraction of the account (Book 7) |
| Total risk limit | A maximum for all open momentum positions together |
| Correlation awareness | Several crypto momentum positions often fall together |
| Hard stops | Every position has a stop from the start |

### Volatility-based sizing

Momentum markets often have very different volatilities. Sizing each position from its own stop distance, set as a multiple of its ATR, gives each position the same risk in money terms. A volatile coin gets a smaller position; a steadier one gets a larger position.

> **Example:** With a $10,000 practice account, a trader risks 0.75% ($75) per momentum position, with stops two ATRs below the entry. SOL at 152 with an ATR of 6 has a stop distance of 12, so the position is $75 ÷ 12 = 6.25 SOL, worth $950. Coin C at 4.00 with an ATR of 0.40 has a stop distance of 0.80, so the position is $75 ÷ 0.80 = about 94 coins, worth $375. The positions are very different in size, but each risks the same $75.

### A worked crash

> **Example:** A trader holds the top three momentum coins at 0.75% risk each, 2.25% in total. Over a weekend, a major exchange suffers a security incident and the whole market falls sharply. All three coins drop through their stops on Sunday, two with slippage. The combined loss is 2.9% of the account, more than the planned 2.25%, but survivable. A trader holding the same three coins at 3% risk each would have lost over 11%.

> **Practice:** Calculate the volatility-based position size for each of your top three momentum candidates this week. Then calculate the total loss if all three hit their stops at once with 25% extra slippage.

## A Complete Momentum Rotation Approach

Here's a complete, simple momentum approach for crypto, combining the chapters so far. It's a template to test on historical data and the practice account, not a recommendation to trade with real money.

### The rules

| Element | Rule |
|---|---|
| Universe | The 20 most liquid crypto markets on your platform, excluding stablecoins |
| Ranking | Every Sunday, by 30-day return |
| Market filter | Hold positions only when BTC closes above its 50-day moving average |
| Holdings | The top three, if each is also above its own EMA 50 |
| Entry | At the Sunday ranking, or on a breakout from a tight consolidation during the week |
| Stop | Two ATRs below the entry |
| Size | 0.75% risk per position; 2.25% maximum total |
| Exit | A close below the 20-day low, or falling below sixth place at a Sunday ranking |

### A worked month

> **Example:** Week 1: BTC is above its 50-day average. The top three are Coin C, SOL and Coin F; all three are bought. Week 2: Coin F falls to ninth place and is sold for −0.4R; ETH has risen to third and is bought. Week 3: Coin C hits its 20-day low exit for −0.8R. SOL is still ranked second and stays. Week 4: BTC closes below its 50-day average; no new positions are opened. SOL and ETH are held until their exits: SOL exits at +2.4R and ETH at +0.6R. The month's result: −0.4 − 0.8 + 2.4 + 0.6 = **+1.8R**, with one strong winner paying for two small losses.

### Testing it

- Test on at least two to three years of data, including a bear market.
- Include trading fees and realistic slippage, because the strategy rotates regularly.
- Use the list of markets that was actually available at each point in the past. Testing only on coins that exist today ignores the many that collapsed or were delisted, which makes results look better than they would have been.
- Measure the largest drawdown and the longest losing period, and decide whether you could have followed the rules through them.

> **Practice:** Apply the rules by hand to eight weeks of past data. Record every trade, the result in R and the total, including an estimate of fees.

## Momentum in Crypto: Special Dangers

Crypto markets amplify both the opportunity and the danger of momentum.

### Narratives and rotations

Crypto momentum often moves in waves between sectors and themes: one month a particular type of token leads, the next month another. Momentum ranking captures these rotations automatically, but they can end abruptly when the story loses attention.

### Thin markets and manipulation

Small tokens can rise hundreds of percent on very little real buying, sometimes through deliberate manipulation. **Pump-and-dump schemes** coordinate buying to push a small token's price up, attract momentum buyers, and then sell to them (Book 10). A strong momentum score on a small, illiquid token is a warning sign, not an opportunity. A liquidity filter on your universe is your main protection.

### Supply events

Token unlocks can add large amounts of selling into a strongly trending market (Book 35). Check the unlock schedule of any momentum candidate before buying it.

### Leverage

Leveraged momentum trading in crypto is especially dangerous. Strong markets attract crowded leveraged positions, and their reversals are often violent liquidation cascades. If you use leverage at all, size from the stop and keep total exposure modest (Book 7).

### Social media hype

Coins being promoted heavily on social media, especially with promises of guaranteed gains, are classic momentum traps. By the time a coin is everywhere, the early buyers are often the ones selling.

> **Example:** A small token with a daily volume of only $2 million rises 300% in a week and tops a ranking of all coins on an exchange. A trader with a liquidity filter of $100 million daily volume never sees it. A trader without one buys near the top. Two days later, the token falls 70% in an hour as early holders sell, and the thin order book means the trader's stop fills far below its level.

> **Practice:** Set a minimum daily volume for your momentum universe. Check how many of the strongest performers in the past month would have been excluded by it, and what happened to them afterwards.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Chasing vertical moves | Wait for a pause, pullback or tight consolidation |
| Trading illiquid tokens | Apply a strict liquidity filter |
| Ranking constantly | Rank on a fixed schedule |
| Equal position sizes | Size by volatility so each position risks the same |
| Ignoring the broad market | Use a market filter |
| Holding after momentum fades | Use trailing, ranking and fading-sign exits |
| Too many correlated positions | Limit total momentum risk |
| Testing only on today's coins | Include coins that collapsed or were delisted |

### Combining momentum with other approaches

Momentum doesn't have to be a separate strategy. Its ranking can improve the other approaches in this casebook:

- **Pullback trading (Book 27):** look for pullback setups only in the top third of your momentum ranking. Pullbacks in strong markets resume more often than pullbacks in weak ones.
- **Breakout trading (Book 28):** a breakout in a top-ranked market has more buyers behind it than one in a market that has lagged.
- **Swing trading (Book 33):** use the weekly ranking to build the watchlist, then trade the setups on the daily chart.
- **Mean reversion (Book 30):** avoid fading the strongest-ranked markets; their stretches are more often the start of further moves.

Used this way, momentum works as a filter that tells you where to look, while your usual setups decide when to act.

### Momentum in your toolkit

| Question | The momentum trader's answer |
|---|---|
| What's strong? | A simple measure, applied to a liquid universe on a schedule |
| Is the whole market supportive? | A market filter on BTC |
| When do I enter? | At the ranking, or on breakouts from tight pauses |
| How much do I risk? | Volatility-based size, with a total limit |
| When do I exit? | Trailing stops, ranking drops or signs of fading |

### A four-week practice plan

1. **Week 1:** define your universe and liquidity filter, and calculate rankings for the past eight weeks.
2. **Week 2:** apply the rotation rules by hand to that history, including fees.
3. **Week 3:** run the ranking live each Sunday and place practice trades with volatility-based sizing.
4. **Week 4:** review the results, the largest drawdown and every exit, and compare momentum trades with your other strategies.

> **Key idea:** Momentum trading joins the strongest markets and leaves before they fade. It rewards a simple, scheduled process and punishes chasing, illiquid markets and oversized positions, especially when crowded winners suddenly reverse.

> **Practice:** At the end of the four weeks, write down your universe, ranking measure, market filter, entry and exit rules, and the results of your testing.
