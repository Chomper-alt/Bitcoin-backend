# Risk Management

If you only read one book in this Academy carefully, make it this one. Traders don't fail because they can't find good trades. They fail because a handful of oversized losses, or an unplanned losing streak, destroys their account before their skill has time to work. Risk management is the set of rules that keeps you in the game: how much to risk, how large a position to take, where to put your stop, and how to survive the losing streaks that every trader faces.

## Why Risk Management Comes First

Every strategy, no matter how good, has losing trades and losing streaks. Risk management decides whether those losses are a small, expected cost of doing business or a disaster.

### Two traders, same strategy

> **Example:** Two traders use the same strategy, which wins 50% of the time and makes twice as much on winners as it loses on losers. Over their first ten trades, they happen to start with six losses in a row. Trader A risks 2% per trade; after six losses, the account is down about 11%. Trader B risks 20% per trade; after six losses, the account is down about 74%. Trader A continues, and the strategy's edge plays out. Trader B is effectively finished, and needs nearly a 300% gain just to get back to even.

Same strategy, same trades, completely different results. The only difference was risk per trade.

### You control risk, not outcomes

You cannot control whether a trade wins. You *can* control:

- How much you lose if it doesn't.
- How many trades you take.
- Which situations you trade in.
- When you stop for the day.

Risk management focuses your attention on the things you control.

### Survival is the first goal

The longer you stay in the game, the more you learn and the more your edge, once you have one, can work for you. A trader who loses slowly while learning can always improve. A trader who loses everything in a week has nothing left to improve with.

> **Key idea:** Your first job as a trader is not to make money. It is to avoid losing so much that you can't continue.

## The 1% Rule and Risk Per Trade

The most widely used rule in professional trading is to risk only a small, fixed percentage of your account on any single trade.

### What "risk" means here

Your **risk** on a trade is the amount you will lose if your stop-loss is hit. It is *not* the size of your position.

> **Example:** You buy 1,000 USDT worth of BTC with a stop-loss 2% below your entry. Your position is 1,000 USDT, but your risk is 2% of that: **20 USDT**.

### The rule

Risk no more than **1–2% of your account** on a single trade. Many professionals use 0.5–1%. Beginners should start at the low end.

| Account | Risk at 1% | Risk at 2% |
|---|---|---|
| 500 | 5 | 10 |
| 1,000 | 10 | 20 |
| 5,000 | 50 | 100 |
| 20,000 | 200 | 400 |

These numbers look small. That's the point. With 1% risk, even ten losses in a row leave you with about 90% of your account.

### Why not risk more?

| Risk per trade | Account after 10 straight losses |
|---|---|
| 1% | about 90% left |
| 2% | about 82% left |
| 5% | about 60% left |
| 10% | about 35% left |
| 20% | about 11% left |

Ten losses in a row sounds unlikely, but over hundreds of trades it is entirely possible, as you'll see later in this book.

### Fixed percentage adjusts automatically

Because the risk is a percentage of your *current* account, it shrinks after losses and grows after gains. During a losing streak you automatically risk less, which slows the damage. During a winning period your size grows gradually. This is far healthier than risking a fixed amount of money regardless of how the account is doing.

> **Practice:** Decide your risk percentage now, write it down, and use it for every practice trade. Calculate the money amount before each trade. If you ever feel tempted to risk more "because this one is certain", write that down in your journal too.

## Position Sizing: The Formula

Once you know how much you are willing to lose, position size is a simple calculation.

### The formula

**Position size (in units) = Money at risk ÷ Distance to stop (in price)**

Or, working in money and percentages:

**Position size (in money) = Money at risk ÷ Stop distance as a percentage**

### Worked examples

> **Example:** Account 2,000 USDT, risk 1% = **20 USDT**. You want to buy BTC at 60,000 with a stop at 59,400, a distance of 600 points. Size = 20 ÷ 600 = **0.0333 BTC**, which is about 2,000 USDT worth of BTC. If the stop is hit: 600 × 0.0333 ≈ 20 USDT lost, exactly as planned.

> **Example:** Same account and risk, but the stop needs to be at 58,800, which is 1,200 points away because the market is more volatile. Size = 20 ÷ 1,200 = **0.0167 BTC**, half the previous position. The wider stop means a smaller position, but the money at risk is still 20 USDT.

> **Example (percentage method):** Account 1,000 USDT, risk 1% = 10 USDT. Your stop is 0.5% from your entry. Size = 10 ÷ 0.005 = **2,000 USDT**. Notice the position is larger than the account. That's only possible with leverage, and it's a warning sign: such a tight stop may be hit by noise. Consider a wider, more logical stop and a smaller position instead.

### The order of decisions

1. Find the trade setup.
2. Decide where your stop must go for the idea to be proven wrong (Book 4 and the next chapter).
3. Calculate the distance from entry to stop.
4. Divide your money at risk by that distance.
5. Round *down* if you can't trade the exact size.

Never work backwards by choosing a size you like and then placing the stop wherever that size allows. The stop belongs where the market says you're wrong; the size adjusts to fit.

### Sizing in practice trading

The order ticket in practice trading does this calculation for you. Tick **Size from risk**, choose 0.5%, 1% or 2% of your equity and set your stop-loss: the ticket sizes the trade so that hitting the stop loses that share of your equity, fees included. It also shows the loss at your stop and the risk-to-reward ratio before you place the order. Work the formula out by hand at first, then use the ticket to check yourself.

| Step | Question |
|---|---|
| 1 | How much am I willing to lose? (1% of account) |
| 2 | Where am I proven wrong? (stop level) |
| 3 | How far is that from my entry? |
| 4 | Size = risk ÷ distance |
| 5 | Is the size sensible, with little or no leverage? |

## Volatility-Based Position Sizing

The basic sizing formula (money at risk ÷ stop distance) already adjusts for volatility indirectly: a wider stop means a smaller position. Volatility-based sizing makes that adjustment deliberate, using a measure such as ATR (Book 6) to set the stop distance itself.

### Why size by volatility?

Markets don't move the same amount every day. A stop that's sensible in a calm week can be hit by ordinary noise in a volatile one. If you keep the same stop distance and position size regardless of conditions, your risk quietly changes with the market's mood.

Volatility-based sizing keeps each trade's risk roughly constant by:

1. Setting the stop at a multiple of the current ATR, and
2. Sizing the position so that the stop distance equals your fixed risk amount.

### The method

**Stop distance = ATR × multiple**, commonly 1.5 to 3.

**Position size = Money at risk ÷ Stop distance**

> **Example (calm market):** Account 5,000 USDT, risk 1% = 50 USDT. BTC's 1H ATR is 300, and you use a 2× ATR stop: 600 points. Size = 50 ÷ 600 = **0.0833 BTC** (about 5,000 USDT at 60,000).

> **Example (volatile market):** Same account and risk, but ATR has jumped to 750. Stop = 1,500 points. Size = 50 ÷ 1,500 = **0.0333 BTC** (about 2,000 USDT). The position is less than half the size, yet the money at risk is still 50 USDT.

### Combining with structure

Pure ATR stops ignore chart structure, and pure structure stops ignore volatility. Many traders combine them: they place the stop beyond the relevant swing low or level, then check it against ATR.

- If the structural stop is **closer than about 1 ATR**, it's likely to be hit by noise. Widen it or skip the trade.
- If it's **much further than 3 ATR**, the position will be very small and the target may be unrealistic. Look for a better entry.

### Equalising risk across markets

Volatility sizing also lets you treat different markets fairly. SOL typically moves much more, in percentage terms, than BTC. Sizing both by ATR means a 1% risk on SOL and a 1% risk on BTC really are equal risks, rather than the SOL trade quietly carrying several times more.

| Market state | ATR | Stop (2 × ATR) | Position for 50 USDT risk |
|---|---|---|---|
| Quiet | 200 | 400 | 0.125 BTC |
| Normal | 400 | 800 | 0.0625 BTC |
| Volatile | 800 | 1,600 | 0.03125 BTC |

> **Key idea:** When the market gets wilder, your position should get smaller. Many beginners do the opposite, because big moves look like big opportunities.

> **Practice:** Estimate BTC's 1H ATR on the practice chart today. Using your own risk percentage and a 2× ATR stop, calculate the position you'd take. Repeat on a quieter or busier day and compare the two sizes.

## Placing Stop-Losses

A good stop sits where your trade idea is clearly invalid, and far enough away that ordinary market noise won't trigger it.

### Logical stop placement

- **Long trades:** below the most recent swing low, below a support zone, or below the low of the pattern that triggered the trade.
- **Short trades:** above the most recent swing high, above a resistance zone, or above the pattern's high.
- **Add a buffer:** a small extra distance beyond the level, for example a fraction of ATR, so a brief wick through the level doesn't stop you out.

### Common stop mistakes

1. **Stops that are too tight.** Placed inside the normal noise of the market, they get hit constantly, even when the idea was right.
2. **Stops at obvious round numbers or exactly at the level.** Many traders' stops cluster there, and price often wicks through to trigger them.
3. **Moving the stop further away** when price approaches it. This turns a planned small loss into an unplanned large one. Never do it.
4. **No stop at all,** "because I'll watch it". Markets can move faster than you can react, and hope is not a plan.
5. **Stops based on money, not the chart.** "I'll put my stop 50 dollars away" ignores where the market actually proves you wrong.

### Moving stops in your favour

Once a trade is going well, many traders move the stop to reduce risk:

- **To break-even** after price has moved a set distance (for example 1R) in their favour.
- **Trailing** behind each new higher low in an uptrend (or lower high in a downtrend).

These rules can protect profits, but moving the stop too early often gets you stopped out at break-even just before the real move. Test your stop-management rules on the practice account before relying on them.

> **Key idea:** Stops only ever move in the direction of your trade, to reduce risk, never further away to "give it room".

> **Practice:** Review your last ten practice trades. For each, mark where a logical stop would have been, using structure plus a small buffer. How many of your actual losses would have been smaller, and how many of your stopped-out trades would have survived?

## Managing Open Trades

Your plan doesn't stop at entry. How you handle a trade while it's open (moving stops, taking partial profits, or holding) has a large effect on your results. The key is to decide these rules in advance and test them, rather than improvising.

### Three common approaches

1. **Set and forget:** stop and target placed at entry; nothing changes until one is hit. Simple, disciplined, and easy to measure.
2. **Break-even stop:** once price moves a set distance in your favour (often 1R), the stop moves to the entry price, so the trade can no longer lose (apart from slippage and costs).
3. **Trailing stop:** the stop follows price as the trade progresses, for example below each new higher low, or a fixed ATR multiple behind the highest price reached.

### Partial profits

Many traders close part of a position at a first target and let the rest run:

> **Example:** You buy with a risk of 1R. At +1.5R you close half the position and move the stop to break-even on the rest. The remaining half either hits break-even (total result: +0.75R) or runs to a larger target, say +4R (total: 0.75R + 2R = **+2.75R**).

Partials smooth your results and reduce the stress of watching a winner reverse. They also reduce your biggest winners, so test whether they improve your overall expectancy rather than assuming they do.

### The cost of moving stops too early

Moving the stop to break-even feels safe, but done too early it often gets you stopped out by a normal pullback just before the trade works. Over many trades, that can turn winners into scratches and lower your expectancy.

| Rule | Benefit | Cost |
|---|---|---|
| Never move the stop | Clean statistics; full winners | Some winners turn into full losses |
| Break-even at +1R | Fewer full losses | More trades stopped at zero before they work |
| Trail behind swing lows | Captures long trends | Gives back part of each move |
| Partial at +1.5R | Smoother results | Smaller big winners |

### Rules that are never acceptable

- Moving the stop **further away** from your entry.
- Removing the stop because the trade "should" turn around.
- Adding to a losing position to "average down".

### Managing trades in practice trading

Practice trading has the tools to carry out a management plan. Your stop-loss and take-profit appear as lines on the chart: drag one to move it, for example to break-even once the trade reaches +1R, or change it from the Positions tab. **Close** (or **Sell** on spot) lets you take off part of a position, such as half at +1R, and keeps the rest open with the same stop and target. A **trailing stop** follows the price by a set percentage and never moves back. Write your management rule down and follow it every time, so your results are measurable.

> **Key idea:** Choose one management method, test it on historical examples (Book 9), and use it consistently. Changing management rules from trade to trade makes your results impossible to evaluate.

> **Practice:** Take your last 20 practice trades. Recalculate each one's result three ways: set and forget, break-even at +1R, and a half-position exit at +1.5R. Which method gives the best total for your trading so far?

## Risk-Reward and Win Rate

Risk-reward and win rate are two sides of the same coin. Understanding how they work together frees you from the impossible goal of winning every trade.

### Risk-reward ratio

The **risk-reward ratio** compares what you stand to gain with what you stand to lose.

> **Example:** Entry 60,000, stop 59,400 (risk 600), target 61,200 (reward 1,200). Reward ÷ risk = 1,200 ÷ 600 = **2:1**.

### Break-even win rate

For any risk-reward ratio, there's a minimum win rate needed just to break even (before costs):

**Break-even win rate = 1 ÷ (1 + reward-to-risk)**

| Reward : risk | Break-even win rate |
|---|---|
| 0.5 : 1 | 67% |
| 1 : 1 | 50% |
| 1.5 : 1 | 40% |
| 2 : 1 | 33% |
| 3 : 1 | 25% |

With a 2:1 ratio, you can be wrong two times out of three and still not lose money. That's an enormous relief once you understand it.

### The trade-off

Higher targets are reached less often. A strategy aiming for 5:1 may win only 20% of the time. A strategy aiming for 1:1 may win 55%. Neither is automatically better. What matters is the combination, which the next chapter measures.

### Be honest about targets

A 3:1 target is only meaningful if price can realistically get there. If there's major resistance halfway to your target, your real reward is much smaller. Set targets at logical levels (the previous high, the next resistance zone, a measured move) and then check the ratio. If it's below about 1.5:1, consider skipping the trade.

> **Warning:** Taking profits quickly on winners while letting losers run to the stop (or beyond) produces a terrible risk-reward ratio. It is one of the most common reasons beginners lose money even with a decent win rate.

## Expectancy: How Strategies Make Money

Expectancy combines win rate and risk-reward into a single number: what you can expect to make, on average, per trade.

### The formula

**Expectancy (in R) = (Win rate × Average win in R) − (Loss rate × Average loss in R)**

> **Example:** A strategy wins 45% of the time. Winners average 2R; losers average 1R. Expectancy = (0.45 × 2) − (0.55 × 1) = 0.90 − 0.55 = **+0.35R per trade**. If you risk 20 USDT per trade (1R = 20), you'd expect on average about 7 USDT per trade over many trades. Over 100 trades, roughly 700 USDT, even though you lost more trades than you won.

> **Example:** A strategy wins 70% of the time, but winners average 0.5R while losers average 1.5R (because the trader cuts winners early and lets losers run). Expectancy = (0.70 × 0.5) − (0.30 × 1.5) = 0.35 − 0.45 = **−0.10R**. A high win rate, but it loses money.

### Expectancy is about many trades

Expectancy tells you nothing about the next trade. It tells you what to expect over the next 50 or 100. That's why you must:

- Follow the same rules on every trade, so the statistics mean something.
- Keep risk small, so you survive long enough for the average to show up.
- Record every trade, so you can calculate your real expectancy instead of guessing.

### Costs reduce expectancy

Spreads, fees and slippage come off every trade. A strategy with +0.1R expectancy before costs might be negative after them, especially if you trade often. Always include costs when you calculate results.

| Win rate | Avg win | Avg loss | Expectancy |
|---|---|---|---|
| 40% | 2.5R | 1R | +0.40R |
| 50% | 1.5R | 1R | +0.25R |
| 60% | 1R | 1R | +0.20R |
| 65% | 0.6R | 1R | +0.04R |
| 70% | 0.5R | 1.5R | −0.10R |

> **Key idea:** You don't need to be right most of the time. You need positive expectancy and enough discipline to let it play out over many trades.

## Drawdowns, Losing Streaks and Risk of Ruin

Every trader experiences drawdowns. Preparing for them in advance is what separates those who survive from those who quit or blow up.

### Drawdown

A **drawdown** is the fall from your account's highest point to its lowest point before it recovers. If your account rises to 2,200 and then falls to 1,980, you are in a 10% drawdown.

### Losing streaks are normal

People consistently underestimate how long losing streaks can be, even for good strategies. As a rough guide:

- With a 50% win rate, a streak of 6 or 7 losses in a row is quite likely somewhere in 100 trades.
- With a 40% win rate, streaks of 8 or more losses are common over a few hundred trades.

These aren't signs that the strategy is broken. They're what randomness looks like. If you haven't prepared for them, you'll be tempted to abandon a good strategy at exactly the wrong moment, or to double your size to "win it back".

### Risk of ruin

**Risk of ruin** is the chance of losing so much that you can't continue. It rises dramatically with risk per trade. With small risk (1%) and a positive expectancy, risk of ruin is close to zero. With large risk (10–20%), even a profitable strategy has a serious chance of wiping out the account, simply because an ordinary losing streak arrives before the edge has time to work.

### Plan your drawdown rules in advance

Decide now, before you're emotional:

- **Reduce risk after a drawdown.** For example, if the account falls 10% from its peak, halve your risk per trade until it recovers.
- **Stop and review after a set drawdown.** For example, at 15–20% down, stop trading and review every trade in your journal before continuing on the practice account.
- **Never increase size to recover losses.** This "martingale" approach feels logical but is the fastest way to ruin.

> **Warning:** Doubling your position after each loss so that one win recovers everything can look clever on paper. In practice, a normal losing streak makes the required position size impossible, and the account is destroyed.

> **Practice:** Flip a coin 100 times and record the results. Find the longest run of tails. Imagine each tail was a losing trade, and calculate how much of your account you'd have lost on that run at 1%, 5% and 10% risk per trade.

## Correlation and Concentrated Risk

Risking 1% per trade only protects you if your trades are genuinely separate bets. When several positions tend to move together, they're really one larger bet, and a single market move can hit all of them at once.

### What correlation means

**Correlation** measures how closely two prices move together, on a scale from −1 to +1:

- **+1:** they move in perfect lockstep.
- **0:** no consistent relationship.
- **−1:** they move in exactly opposite directions.

Most major cryptocurrencies are strongly positively correlated with Bitcoin much of the time, especially during big market-wide moves. In forex, pairs that share a currency (such as EUR/USD and GBP/USD) often move together. Large technology stocks frequently move as a group.

### How correlation multiplies risk

> **Example:** You risk 1% each on long BTC, long ETH and long SOL. If they were independent, a bad day would usually hit one or two of them. But during a broad crypto sell-off all three often fall together, and all three stops are hit: a **3%** loss from what felt like three separate 1% risks.

### Practical rules

1. **Group related positions.** Treat BTC, ETH and other major coins as one group when they're all in the same direction.
2. **Cap risk per group.** For example, a maximum of 2% total risk on all crypto longs combined, however many trades it's spread across.
3. **Prefer the best setup.** If BTC and ETH both show a long setup, consider taking only the cleaner one, or splitting your normal risk between them.
4. **Opposite positions aren't automatically hedges.** Long ETH and short BTC can both lose if ETH falls faster than BTC.

| Positions | Correlation | Combined risk to think of |
|---|---|---|
| Long BTC + long ETH | High positive | Close to the sum of both risks |
| Long BTC + short ETH | High positive (opposite sides) | Partly offsetting; depends on relative moves |
| Long BTC + long gold | Usually low | Closer to independent risks |

### Correlation changes

Correlations aren't fixed. Assets that usually move independently can suddenly move together in a crisis, when investors sell almost everything at once. That's exactly when you most need protection, so plan for correlations to rise in bad times.

### Concentration beyond correlation

Risk can also be concentrated in other ways:

- **Time:** many trades all held through the same news event.
- **Platform:** all your funds held on one exchange (Book 1's chapter on custody).
- **Strategy:** every trade based on the same signal, which will fail in the same market condition.

> **Key idea:** Count your risk by what could go wrong together, not by the number of trades you have open.

> **Practice:** List every open practice position you'd hold at the same time under your plan. Group them by what they really depend on (for example "crypto goes up"). Add up the risk in each group, and set a maximum for any one group in your trading plan.

## Daily Limits and Portfolio Risk

Individual trade risk is only part of the picture. You also need limits on how much you can lose in a day or week, and on how much risk you carry at once.

### Daily and weekly loss limits

Set a maximum loss for the day, for example **3% of the account** or **three losing trades**, whichever comes first. When you hit it, stop trading for the day. No exceptions.

Why this works:

- After several losses, judgment deteriorates and the urge to "win it back" grows.
- Markets sometimes simply don't suit your strategy on a given day.
- It prevents one bad day from undoing weeks of good work.

A weekly limit (for example 6%) does the same thing on a larger scale.

### Total open risk

If you have several trades open at once, add up their risks. Five trades each risking 1% means 5% of your account is at risk at the same time. If those trades are on related assets, such as several crypto coins, they may all lose together.

Sensible limits:

- Maximum total open risk of about **3–5%**.
- Treat correlated positions (BTC, ETH, SOL) as partly the same trade.
- Avoid holding large positions through major scheduled news.

### A complete risk plan

| Rule | Example setting |
|---|---|
| Risk per trade | 1% of current account |
| Minimum reward-to-risk | 1.5:1 |
| Maximum open risk | 3% total |
| Daily loss limit | 3% or 3 losing trades |
| Weekly loss limit | 6% |
| Drawdown action | At −10%, halve risk; at −20%, stop and review |
| Leverage | None while learning |

> **Key idea:** Write your risk plan down and keep it visible while you trade. Rules you've only thought about tend to disappear the moment you're under pressure.

> **Practice:** Copy the table above, adjust it to suit you, and follow it on the practice account for at least 50 trades. At the end, calculate your win rate, average win and loss in R, and your expectancy. That number, not any single trade, tells you whether you're improving.
