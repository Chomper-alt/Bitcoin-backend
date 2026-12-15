# Building a Trading Plan

You now have the pieces: how markets work, how to read charts, structure, patterns, indicators, risk management and psychology. This book shows you how to assemble them into a written trading plan, test it properly, improve it with evidence, and decide, carefully, if and when you're ready to move from practice to real money.

## What a Trading Plan Is

A trading plan is a written document that describes exactly how you trade. It answers every question you'd otherwise have to answer in the heat of the moment.

### Why it must be written

A plan that exists only in your head changes with your mood. After a loss it becomes stricter; after a win it becomes looser; under pressure it disappears. A written plan stays the same, and it lets you measure whether you followed it.

### What a complete plan covers

| Section | Questions it answers |
|---|---|
| Goals | What am I trying to achieve, and over what period? |
| Markets and times | What do I trade, and when? |
| Timeframes | Which charts do I use for direction, setups and entries? |
| Setups | Exactly which situations do I trade? |
| Entry rules | What precisely triggers an entry? |
| Exit rules | Where are stops and targets? How do I manage open trades? |
| Risk rules | Risk per trade, daily limits, maximum open risk |
| Routine | What do I do before, during and after trading? |
| Review | How and when do I measure results and make changes? |

### Plans should be simple

A good plan fits on one or two pages. If it needs twenty pages, it's probably too complicated to follow consistently. Start simple, with one or two setups, and only add complexity when the evidence shows it helps.

> **Key idea:** If someone else could follow your plan and take the same trades as you, it's specific enough. If they'd have to guess, it isn't.

## Defining Your Edge and Setups

Your edge is the reason your plan should make money over many trades. Your setups are the specific situations where you expect that edge to appear.

### Where edges come from

For most independent traders, edges come from a combination of:

- **Trading with the trend:** markets trend more often than random chance would suggest, so trend-following setups tend to have a slight advantage.
- **Trading at meaningful levels:** support, resistance and retests concentrate buying and selling.
- **Favourable risk-reward:** setups that allow tight logical stops and larger targets.
- **Selectivity:** only trading the clearest examples.
- **Discipline:** consistently doing what most traders can't, such as cutting losses and letting winners reach their targets.

### Choosing your setups

Choose one or two setups to start with, ideally from those you practised in Books 4 and 5:

- Trend pullback to support or a moving average.
- Range-edge reversal.
- Break and retest.
- A pin bar or engulfing pattern at a key level.

Pick the setups that make the most sense to you and fit your schedule. If you can only check the charts twice a day, a 5-minute scalping setup isn't for you.

### Defining the conditions

For each setup, list the conditions that must *all* be true. For example, for a trend pullback:

1. The 1H chart shows higher highs and higher lows.
2. Price is above a rising moving average.
3. Price has pulled back to a support zone or the moving average.
4. A bullish rejection candle (hammer or engulfing) closes at that zone.
5. There's room to the previous high for at least a 1.5:1 reward-to-risk.

If any condition is missing, it isn't the setup.

> **Practice:** Write down your one or two setups with their conditions, as precisely as you can. Then try to find ten historical examples of each on the practice chart. If you struggle to decide whether something qualifies, your conditions aren't specific enough yet.

## Writing Exact Entry and Exit Rules

Vague rules lead to inconsistent trades, and inconsistent trades can't be measured. Every rule should be clear enough to follow without interpretation.

### Entry rules

Specify:

- **Trigger:** "Enter when the rejection candle closes" or "Enter on a break of the rejection candle's high".
- **Order type:** market or limit.
- **Timing restrictions:** "No entries within 30 minutes of major scheduled news".

### Stop-loss rules

- **Placement:** "Below the low of the pullback, plus a buffer of 0.25 ATR".
- **Maximum stop:** "If the stop would be more than 1.5 ATR away, skip the trade".
- **Management:** "Move the stop to break-even when price reaches +1R" (only if testing shows it helps).

### Exit and target rules

- **Target:** "The previous swing high" or "2R, whichever is closer".
- **Partial exits:** for example, "Close half at 1.5R, move the stop to break-even, and let the rest run to the previous high".
- **Time exit:** "If the trade hasn't reached 1R within 12 candles, close it".
- **Holding time:** base your time exit on how long your setup usually takes to play out, from your journal.

### Rules for not trading

These are just as important:

- No trades after hitting the daily loss limit.
- No trades in the first and last few minutes of your session, if you tend to rush them.
- No trades when you're tired, upset or distracted.
- No trades just because you haven't traded for a while.

| Rule type | Vague | Exact |
|---|---|---|
| Entry | "Buy when it looks like bouncing" | "Buy on close of a hammer at the marked support zone" |
| Stop | "Not too far away" | "Below the hammer's low minus 0.25 ATR" |
| Target | "When it's gone up enough" | "Previous swing high, minimum 1.5R" |
| Filter | "When the trend is up" | "1H higher high and higher low, price above rising EMA" |

## Backtesting

Backtesting means applying your rules to historical charts to see how they would have performed. It's the fastest way to learn whether an idea has any promise, before you spend weeks trading it.

### Manual backtesting

1. Scroll back on the chart to a point well in the past.
2. Move forward one candle at a time, covering the future with your hand or a piece of paper if necessary.
3. Whenever your setup appears, record entry, stop and target exactly as your rules state.
4. Move forward to see whether the stop or target was hit first.
5. Record the result in R.
6. Repeat until you have at least 50 trades, ideally 100.

### What to record

| Field | Example |
|---|---|
| Date / time | 12 Feb, 14:00 |
| Setup | Trend pullback |
| Entry / stop / target | 59,800 / 59,350 / 60,700 |
| Result | +2R |
| Notes | Strong volume on the rejection candle |

### Avoiding self-deception

Backtesting is easy to fool yourself with:

- **Hindsight:** it's easy to "see" a setup once you know what happened next. Cover the future candles.
- **Cherry-picking:** you must record *every* example that meets your rules, not just the clean ones.
- **Changing rules mid-test:** if you change a rule, restart the test from the beginning.
- **Too few trades:** ten trades prove nothing. Aim for 50–100.
- **Ignoring costs:** subtract spreads and fees from every result.
- **Over-fitting:** adjusting rules until the past looks perfect. Simple rules that perform reasonably are more trustworthy than complex rules that perform brilliantly on one period.

### Test different conditions

Make sure your sample includes trending periods, ranging periods, calm periods and volatile ones. A strategy that only works in one kind of market needs a rule to recognise that market, or it will fail when conditions change.

> **Key idea:** Backtesting can't prove a strategy will work in future. It can quickly prove that an idea *doesn't* work, which saves you a great deal of time and money.

> **Practice:** Backtest your main setup over at least 50 historical examples on the practice chart. Calculate win rate, average win and loss in R, and expectancy (Book 7). If expectancy is negative, adjust one rule at a time and retest, but keep your rules simple.

## Measuring a Strategy: The Key Statistics

A backtest or a forward test produces a list of trades. Turning that list into a few clear statistics tells you whether the strategy has an edge, how painful it is to trade, and how much confidence to place in the results.

### The essential statistics

| Statistic | How to calculate | What it tells you |
|---|---|---|
| Number of trades | Count them | How much evidence you have |
| Win rate | Winning trades ÷ all trades | How often the setup works |
| Average win (R) | Sum of winning R ÷ number of wins | Size of a typical winner |
| Average loss (R) | Sum of losing R ÷ number of losses | Size of a typical loser (ideally close to 1R) |
| Expectancy (R) | Win rate × avg win − loss rate × avg loss | Average result per trade |
| Total result (R) | Sum of all trades | Overall outcome |
| Profit factor | Gross winning R ÷ gross losing R | R won for every 1R lost; above 1 is profitable |
| Maximum drawdown (R) | Largest fall from a peak in cumulative R | The worst stretch you'd have lived through |
| Longest losing streak | Most consecutive losses | What your patience must survive |

### Reading the numbers together

No single number tells the whole story.

- **High win rate, low expectancy:** probably taking profits too early or letting losses run.
- **Low win rate, high expectancy:** a trend-following style that needs patience through long losing streaks.
- **Profit factor near 1:** the strategy barely breaks even; costs could easily turn it negative.
- **Good expectancy, huge drawdown:** profitable on paper, but you may not be able to stick with it in practice.

Rough guides many traders use for a promising strategy are an expectancy above about +0.2R after costs and a profit factor above about 1.3. Treat these as starting points, not laws.

### How many trades is enough?

Small samples are dominated by luck. As a rough guide:

| Trades | What you can say |
|---|---|
| Under 30 | Almost nothing; keep testing |
| 30 – 50 | Early indication only |
| 50 – 100 | Reasonable evidence, if results are consistent |
| 100+ | Much more reliable, especially across different market conditions |

A useful check is to split your trades into halves or quarters and calculate the statistics separately. If one block was spectacular and the others were flat or negative, the strategy may depend on one lucky period.

### Include costs

Subtract realistic spreads, fees and slippage from every trade. A strategy with many small winners can look excellent before costs and lose money after them.

> **Key idea:** Expectancy says whether a strategy makes money. Drawdown and losing streaks say whether you'll be able to keep trading it. You need both to be acceptable.

> **Practice:** Take your practice journal and calculate every statistic in the first table for your last 30 or more trades. Write down which number surprised you most.

## A Worked Backtest, Step by Step

Here's a complete small backtest, so you can see exactly how the statistics from the last chapter come together. The numbers are illustrative, but the process is the one you should follow.

### The rules being tested

- **Market and timeframe:** BTC/USDT, 1H chart.
- **Setup:** uptrend on 4H (higher highs and higher lows); price pulls back to a marked 1H support zone; a bullish engulfing candle closes there.
- **Entry:** at the close of the engulfing candle.
- **Stop:** below the engulfing candle's low, plus 0.25 × ATR.
- **Target:** the previous 1H swing high, if it's at least 1.5R away; otherwise, no trade.
- **Costs:** 0.1R deducted from every trade (already included in the results below).

### The recorded trades

| # | Result (R) | Running total (R) | # | Result (R) | Running total (R) |
|---|---|---|---|---|---|
| 1 | −1 | −1 | 11 | −1 | −1.5 |
| 2 | −1 | −2 | 12 | +1.5 | 0 |
| 3 | +2 | 0 | 13 | +2 | +2 |
| 4 | −1 | −1 | 14 | −1 | +1 |
| 5 | −1 | −2 | 15 | −1 | 0 |
| 6 | −1 | −3 | 16 | +3 | +3 |
| 7 | +2 | −1 | 17 | −1 | +2 |
| 8 | −1 | −2 | 18 | +2 | +4 |
| 9 | +2.5 | +0.5 | 19 | −1 | +3 |
| 10 | −1 | −0.5 | 20 | +1.8 | +4.8 |

### Calculating the statistics

- **Trades:** 20.
- **Wins:** 8, so the **win rate** is 8 ÷ 20 = **40%**.
- **Average win:** (2 + 2 + 2.5 + 1.5 + 2 + 3 + 2 + 1.8) ÷ 8 = 16.8 ÷ 8 = **2.1R**.
- **Average loss:** **1R** (all 12 losses were full stops).
- **Expectancy:** 0.40 × 2.1 − 0.60 × 1 = 0.84 − 0.60 = **+0.24R per trade**.
- **Total:** **+4.8R**.
- **Profit factor:** 16.8 ÷ 12 = **1.4**.
- **Maximum drawdown:** the running total fell from 0 at the start to −3 after trade 6, a **3R** drawdown.
- **Longest losing streak:** trades 4 to 6, **3 losses** in a row.

### Interpreting the result

The rules look promising: positive expectancy after costs, a profit factor of 1.4, and a manageable drawdown. But **20 trades is far too few** to be confident. Notice that the strategy was 3R down after six trades. A trader who gave up at that point would never have seen the profitable stretch that followed.

The right next step is to extend the backtest to at least 50 to 100 trades, across both trending and choppy periods, without changing the rules. If expectancy stays positive, move on to forward testing on the practice account.

### Common mistakes in this process

- Skipping trades that "didn't look right" after seeing how they ended.
- Changing the stop or target rule halfway through the test.
- Forgetting costs.
- Testing only on a period when the market was trending nicely.

> **Practice:** Using your own setup, record 20 historical trades in a table like the one above, including running totals. Calculate every statistic by hand. Then continue the same test to 50 trades and see how much the numbers change.

## Forward Testing in Practice Trading

A strategy that looks good in backtesting must then be tested in real time. Forward testing on the practice account reveals what backtesting hides: hesitation, emotions, and the practical difficulty of executing in a live market.

### Why forward testing matters

In backtesting you can see each setup clearly and act instantly. In real time:

- Setups are messier and less obvious while they're forming.
- You must be at the screen when they happen.
- You feel uncertainty, boredom and impatience.
- You find out whether you can actually follow your own rules.

### How to forward test

1. Trade your plan on the practice account exactly as written.
2. Use realistic position sizes, as if the account were the size you'd really trade.
3. Record every trade in your journal (Book 8).
4. Don't change rules during the test. Note ideas for changes, then evaluate them afterwards.
5. Continue for at least 50 trades, or two to three months, whichever is longer.

### Comparing backtest and forward test

| Result | What it probably means |
|---|---|
| Forward results similar to backtest | The strategy and your execution are both sound |
| Forward results much worse, plan followed | Backtest may have been too optimistic, or conditions changed |
| Forward results much worse, plan not followed | The problem is discipline, not the strategy |
| Forward results better | Promising, but continue testing; the sample may be lucky |

### Plan adherence comes first

During forward testing, your most important statistic is how often you followed your plan exactly. Aim for at least 90%. Until you can reliably follow your own rules, profit figures don't tell you much about the strategy.

> **Practice:** Commit to a forward-testing period on the practice account: a fixed number of trades, with no rule changes. Track plan adherence on every trade.

## Reviewing and Improving

A trading plan is a living document, but it should change slowly and only on evidence.

### Review cycles

- **After each trade:** complete the journal entry (5 minutes).
- **Weekly:** review all trades, plan adherence and emotions (30 minutes).
- **Monthly:** calculate statistics, compare setups, and decide whether any rule should change (1–2 hours).

### Making changes properly

1. Identify a specific problem from your journal. For example, "Trades taken in the last hour of my session lose much more often."
2. Propose one specific change: "No new trades in the last hour."
3. Test it: check the change against your past trades, then forward test it.
4. Keep it only if the evidence supports it.

Change **one thing at a time**. If you change three rules at once, you'll never know which one made the difference.

### What not to change

Don't change your plan:

- After a single loss or a short losing streak.
- Because of something you read on social media.
- Because a different strategy is "working" for someone else this week.

Losing streaks are normal (Book 7). Constantly switching strategies means you never gather enough data to know whether any of them works.

### Signs your plan is improving

- Plan adherence rising toward 100%.
- Fewer "mistake" losses, and more "normal" losses.
- Stable or improving expectancy over 50-trade blocks.
- Smaller and shorter drawdowns.
- Trading feels calmer and more routine.

## Adapting to Market Conditions

No strategy works equally well all the time. Trend strategies struggle in choppy ranges; range strategies get run over by strong trends; most strategies behave differently when volatility doubles. Adapting doesn't mean constantly changing your rules. It means recognising the conditions your strategy needs and adjusting how much you trade.

### Market regimes

A simple way to classify conditions is along two dimensions:

| | Low volatility | High volatility |
|---|---|---|
| **Trending** | Steady, orderly trends; pullback strategies shine | Fast, powerful trends; wider stops needed |
| **Ranging** | Quiet ranges; range-edge strategies work | Wild, choppy swings; many strategies struggle |

### Simple filters

You can add objective filters to your plan so the strategy only trades in suitable conditions:

- **Trend filter:** trade long setups only when price is above a rising 200-period moving average on the higher timeframe (or below a falling one for shorts).
- **Structure filter:** only trade with the trend when the higher timeframe shows clear higher highs and higher lows.
- **Volatility filter:** skip trades when ATR is far above or below its recent average, if testing shows your strategy performs poorly then.
- **Calendar filter:** no new trades shortly before major scheduled news.

Every filter must be tested. A filter that improves results in a backtest but removes most of the trades may simply be over-fitting.

### Separating results by condition

Record the market condition for each trade in your journal (for example "trend, normal volatility"). After enough trades, calculate your statistics separately for each condition. You may find your strategy is strongly profitable in trends and slightly negative in ranges. That's valuable: it tells you exactly when to trade it and when to sit out.

### Adjusting size, not rules

When conditions are unclear or unfavourable:

- **Reduce position size** (for example to half your normal risk).
- **Trade fewer setups:** only the highest-quality ones.
- **Or stop trading that strategy** until conditions improve.

Avoid rewriting your rules every time the market changes. Constant rule changes mean you never collect enough data to know what works.

### When a strategy stops working

Sometimes a strategy's edge fades permanently as markets change. Signs:

- Results far worse than your tested expectations over 50 or more trades, while you're following the plan.
- Drawdown much deeper than anything in your tests.
- The conditions it relies on haven't appeared for a long time.

If you see these, stop trading it with real money, return to the practice account, and re-test, rather than pushing on and hoping.

> **Key idea:** A good trader doesn't have one strategy that works everywhere. They know where their strategy works, and they step aside when conditions don't suit it.

> **Practice:** Go back through your last 30 practice trades and label each one with the market regime at the time. Calculate your expectancy for each regime separately. Add a rule to your plan based on what you find.

## A Complete Example Plan

Here's an example of a complete, simple trading plan. It's here to show the level of detail a plan needs, not as a recommendation to trade it. Build and test your own.

> **Example:** **Trading plan: Trend pullback, BTC/USDT and ETH/USDT**

### Goals

Follow this plan with at least 90% adherence for 100 practice trades, and measure expectancy. No real-money trading until this is achieved.

### Markets and times

BTC/USDT and ETH/USDT only. Trading sessions between 14:00 and 18:00 local time, on weekdays.

### Timeframes

- **4H:** overall direction.
- **1H:** setups.
- **15m:** entry timing.

### Setup conditions (long; shorts are the mirror image)

1. 4H and 1H both show higher highs and higher lows.
2. Price is above a rising 20 EMA on 1H.
3. Price pulls back to a marked 1H support zone or the 20 EMA.
4. On 15m, a bullish engulfing or hammer closes at that zone.
5. RSI on 1H stayed above 40 during the pullback.
6. Room to the previous 1H high of at least 1.5R.

### Entry and exit

- **Entry:** market order on the close of the 15m trigger candle.
- **Stop:** below the trigger candle's low or the zone, whichever is lower, minus 0.25 × 1H ATR.
- **Target:** the previous 1H swing high, or 2R, whichever is closer.
- **Management:** at +1R, move the stop to break-even. No other changes.
- **Time exit:** close if neither stop nor target is hit within 24 hours.

### Risk rules

- Risk 1% per trade; 0.5% after a 10% drawdown.
- Maximum two open trades (BTC and ETH count as related).
- Stop for the day after two losses or −2%.
- No trading 30 minutes before or after major scheduled news.

### Routine

- **Before:** check the news calendar, mark 4H and 1H levels, note potential setups.
- **During:** use the pre-trade checklist (Book 8) for every trade.
- **After:** complete journal entries and close the trading screen.

### Review

Weekly adherence review; monthly statistics; rule changes only after the monthly review, one at a time.

## From Practice to Real Money

Moving from practice trading to real money is a big step, and there's no rush. Many people never need to take it at all. For those who do, a careful, gradual transition protects both your money and your confidence.

### Are you ready? An honest checklist

| Question | Ready when... |
|---|---|
| Do you have a written plan? | Yes, specific enough for someone else to follow |
| Have you tested it? | 50–100 backtested trades and 50+ forward-tested practice trades |
| Is expectancy positive? | Yes, after costs, over the forward test |
| Do you follow it? | 90%+ plan adherence |
| Can you handle losing streaks? | You've experienced at least one in practice trading without breaking rules |
| Is the money truly spare? | Losing all of it would not affect your bills, savings or wellbeing |

If any answer is "no", stay on the practice account. There's no penalty for practising longer, and there's a heavy one for starting too early.

### Starting small

When you start with real money:

- Use a **much smaller** amount than you think you need. The first goal is to learn how real money changes your emotions, not to earn an income.
- Keep the **same risk percentage** and the **same rules** as on the practice account.
- Expect your results to be **worse at first**. Real money makes everyone more hesitant and more emotional.
- Continue **journaling** every trade.

### Scaling up gradually

Increase your account size or risk only after a long period of consistent results with real money, for example three months of plan adherence above 90% and positive expectancy. Increase in small steps, and step back down if your discipline slips.

### Choosing where to trade

Before depositing real money anywhere:

- Check that the platform is **regulated** in your country, where regulation exists.
- Read reviews from independent sources, not the platform's own website.
- Make a small test deposit and a test **withdrawal** before committing more. A legitimate platform lets you withdraw your money without extra fees, "taxes" or conditions.

Book 10 covers how to recognise unsafe platforms in detail.

> **Key idea:** The practice account is where you prove you can follow a plan. Real money is where you prove you can still follow it when it hurts. Earn the right to the second by mastering the first.
