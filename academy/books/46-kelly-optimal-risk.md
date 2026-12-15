# Kelly, Fixed Fractional and Optimal Risk

How much should you risk on each trade? Book 41 gave the practical answer most traders use: a small fixed percentage, usually between 0.5% and 1%. This book looks at the question mathematically. There is, in theory, a "best" amount to risk, the one that makes an account grow fastest over the long run, and it's given by a formula called the **Kelly criterion**. But the theory comes with large warnings: the "best" amount produces drawdowns few people could tolerate, and it depends on knowing your edge precisely, which no trader does. This book explains why growth is geometric, how the Kelly criterion works, why risking too much can turn a winning strategy into a losing one, why full Kelly is too much in practice, how to allow for uncertainty in your edge, and how to choose a sensible risk level from your own numbers and your own tolerance for drawdowns.

## The Question: How Much to Risk

### Too little and too much

Risk too little, and a good strategy grows the account very slowly. Risk too much, and even a good strategy will eventually suffer a drawdown that's impossible to recover from. Somewhere in between is a range that balances growth with survival.

### What this book assumes

The mathematics in this book assumes that you have a tested strategy with a positive expectancy (Book 40). If your strategy doesn't have an edge, there's no risk level that makes it profitable; the best amount to risk on a losing strategy is zero.

### Risk per trade as a fraction

Throughout this book, the **fraction** is the percentage of the account you lose if the stop is hit, the same as your risk per trade. Risking 1% per trade means a fraction of 0.01.

### Three ways of choosing

| Approach | Question it answers |
|---|---|
| Mathematical (Kelly) | What fraction would grow the account fastest, if my edge were known exactly? |
| Drawdown-based | What fraction keeps my worst likely drawdown within what I can tolerate? |
| Practical rules | What do experienced traders usually risk? |

The best answer for most traders comes from combining all three: use Kelly to understand the limits, use drawdown tolerance to choose, and use practical rules as a check.

> **Key idea:** Risk per trade is a choice between growth and survival. The mathematics shows where the limits are; your tolerance for drawdowns decides where to stand within them.

> **Practice:** Write down your current risk per trade, why you chose it, and the largest drawdown you think you could tolerate without changing how you trade.

## Growth Is Geometric

### Averages mislead

Suppose an investment gains 50% one year and loses 50% the next. The average annual return is 0%, but the account isn't back where it started: $10,000 becomes $15,000, then $7,500. A 25% loss, despite an "average" of zero.

This happens because returns **compound**: each gain or loss applies to the balance at the time, not the original amount. Growth over many periods depends on multiplying the results, not adding them.

### Volatility drag

The more results vary, the more compounding drags the real growth below the simple average. This effect, often called **volatility drag**, is why large swings are so damaging, even when the average result is positive.

| Sequence | Simple average | Actual result |
|---|---|---|
| +10%, −10% | 0% | −1% |
| +20%, −20% | 0% | −4% |
| +50%, −50% | 0% | −25% |
| +100%, −50% | +25% | 0% |

### Why it feels wrong

Most people think about gains and losses in simple averages: "I win 2R and lose 1R, so bigger bets mean bigger profits." Compounding doesn't work that way. A large loss shrinks the base on which every later gain is calculated, so each large loss costs more than an equal-sized gain earns back. The bigger the swings, the stronger this effect becomes.

### What this means for trade size

Risking more per trade makes your results swing more widely. Up to a point, the larger expected gain outweighs the drag. Beyond that point, the drag wins, and risking more actually makes the account grow more slowly, or shrink, even though every trade still has a positive expectancy.

> **Example:** A strategy wins 40% of trades at +2R and loses 60% at −1R, an expectancy of +0.2R. Risking 1% per trade, the account is expected to grow by about 21% over 100 trades. Risking 25% per trade, with exactly the same strategy and the same trades, the account is expected to shrink by about 65% over 100 trades. The strategy didn't change. Only the size did.

> **Practice:** Calculate what happens to $10,000 after a gain of 30% followed by a loss of 30%, and after a loss of 30% followed by a gain of 30%. Note that the order doesn't matter, but the size does.

## The Kelly Criterion

The **Kelly criterion** is a formula, developed in the 1950s for problems in information theory and later applied to betting and investing, that gives the fraction of capital to risk for the fastest long-run growth.

### The formula

For a strategy where each trade either wins a fixed multiple of the risk or loses the full risk:

**Kelly fraction = W − (1 − W) ÷ R**

- **W** is the win rate, as a decimal.
- **R** is the average win divided by the average loss.

### A note on R

In this formula, R is the **ratio** of the average win to the average loss, not a single trade's result. If your winners average +2.4R and your losers average −0.8R, the ratio is 2.4 ÷ 0.8 = 3. Use the ratio, not the average win alone, because many strategies' average losses are smaller than a full 1R once early exits and breakeven stops are counted.

### Worked examples

> **Example:** A strategy wins 40% of trades, with an average win of 2R and an average loss of 1R. Kelly fraction = 0.40 − (0.60 ÷ 2) = 0.40 − 0.30 = **0.10**, or 10% of the account per trade.

| Win rate | Average win ÷ average loss | Kelly fraction |
|---|---|---|
| 30% | 2 | −5% (no edge: don't trade) |
| 35% | 2 | 2.5% |
| 40% | 2 | 10% |
| 45% | 2 | 17.5% |
| 50% | 2 | 25% |
| 60% | 1 | 20% |
| 55% | 1 | 10% |

### What the numbers tell you

- A negative Kelly fraction means the strategy has no edge, and the formula says to risk nothing.
- Small changes in win rate make large changes in the Kelly fraction. Moving from 35% to 45% wins, at the same reward ratio, multiplies the fraction by seven.
- The Kelly fractions for real trading strategies are usually much larger than the 0.5% to 1% that experienced traders actually risk. The following chapters explain why traders deliberately risk far less.

### A version using all your results

Real trades don't all win or lose exactly the same amounts. A useful approximation uses the mean and variance of your results in R:

**Kelly fraction ≈ average R per trade ÷ variance of R per trade**

For the 40% strategy above, the average is +0.2R and the variance is 2.16, giving about 0.093, close to the 10% from the simple formula. Most spreadsheets can calculate both figures from a column of results.

> **Practice:** Calculate the Kelly fraction for your strategy, using both the simple formula and the mean-and-variance version from your trade log.

## The Growth Curve: Too Little, Just Right, Too Much

### Growth at different fractions

For the strategy that wins 40% at +2R, here's the expected growth over 100 trades at different risk levels:

| Risk per trade | Fraction of Kelly | Expected account multiple after 100 trades |
|---|---|---|
| 1% | One-tenth | About 1.21 |
| 2.5% | One-quarter | About 1.54 |
| 5% | One-half | About 2.09 |
| 10% | Full Kelly | About 2.64 |
| 15% | One and a half | About 2.10 |
| 20% | Double | About 1.07 |
| 25% | Two and a half | About 0.35 |

These figures are the typical result, assuming the win rate and reward ratio are exactly as stated.

### The shape of the curve

- Growth rises as risk increases, up to the Kelly fraction.
- Beyond Kelly, growth falls, even though risk keeps rising.
- At double Kelly, growth is roughly zero: all that extra risk produces nothing.
- Beyond double Kelly, the account is expected to shrink, despite a winning strategy.

### The key asymmetry

Risking **half** of Kelly gives about three-quarters of the maximum growth rate in this example, with far lower swings. Risking **one and a half** times Kelly gives a similar growth rate, with far higher swings. If you're going to be wrong about the right amount, it's much better to be wrong on the small side.

> **Key idea:** Above the Kelly fraction, extra risk only adds pain. Below it, cutting risk sacrifices some growth but removes far more danger.

> **Practice:** Using the growth table, find the two risk levels that give similar growth on either side of Kelly. Write down why the lower one is the better choice.

## Why Full Kelly Is Too Much

Even if you knew your edge perfectly, full Kelly would be uncomfortable to trade. In practice, you don't know your edge perfectly, which makes it dangerous.

### Drawdowns at Kelly

Under ideal mathematical conditions, there's a simple approximation for the chance that an account ever falls to a given fraction of its peak. At full Kelly, the chance of the account at some point halving from its peak is about 50%. At half Kelly, it's about 12.5%.

| Fraction of Kelly | Chance of a 20% drawdown at some point | Chance of a 50% drawdown at some point |
|---|---|---|
| Full | About 80% | About 50% |
| Half | About 51% | About 12.5% |
| Quarter | About 21% | Under 1% |
| One-tenth | About 1.4% | Practically zero |

These are theoretical figures for an edge known exactly. Real trading, with uncertain edges, costs and changing markets, is worse.

### Long recoveries

Large drawdowns also take a long time to recover from. An account that halves needs to double to get back to its peak, and even at the fastest possible growth rate, that can take hundreds of trades. During that time, the trader is underwater, uncertain whether the strategy still works.

### Few people can sit through it

A strategy that halves the account half the time would test anyone's discipline. Most traders who experience a 50% drawdown stop following their rules long before it ends, often at the worst moment (Book 44).

### Losses aren't always 1R

Kelly assumes each loss is exactly the planned amount. Real trades include slippage, gaps and occasional losses of 2R or 3R (Book 36). These larger losses hit hardest at large fractions.

### Correlated trades

Kelly assumes each trade is independent. Several correlated positions open at once behave more like one larger bet (Book 45), which pushes the real fraction far above the one you planned.

### The practical conclusion

Professional traders and investors who use Kelly almost always use a fraction of it: half, a quarter or less. Most discretionary traders, without the precise data that some systematic funds have, end up around one-tenth or less.

> **Practice:** Using the drawdown table, find the fraction of Kelly at which the chance of a 20% drawdown would be acceptable to you. Calculate what that means as a percentage risk per trade for your strategy.

## Estimating Your Edge Honestly

Kelly's biggest practical problem is that it needs your true win rate and reward ratio, and you only ever have estimates from a limited number of trades.

### Estimates are uncertain

> **Example:** A strategy's test shows 24 wins in 60 trades: a win rate of 40%. But with only 60 trades, the true long-run win rate could easily be anywhere from about 27% to 53%. At 2R winners, that range covers Kelly fractions from about −5%, meaning no edge at all, to over 25%.

Small samples make every estimate uncertain. The fewer trades, the wider the range.

### How many trades?

For a strategy with a 40% win rate, the likely range of the true win rate narrows as the sample grows:

| Trades in the sample | Likely range of the true win rate |
|---|---|
| 30 | About 22% to 58% |
| 100 | About 30% to 50% |
| 300 | About 34% to 46% |
| 1,000 | About 37% to 43% |

Even 100 trades leaves a wide range. That's why Kelly calculated from a typical trader's sample should be treated as a rough ceiling, not a target.

### The cost of overestimating

> **Example:** A trader estimates a 40% win rate and risks the full Kelly fraction of 10%. The true win rate is actually 30%: the strategy has no edge. Over 100 trades, the account typically falls by about 85%. Another trader with the same mistaken estimate risks 1% per trade. Over the same 100 trades, their account typically falls by about 10%: a painful lesson, but a survivable one.

Underestimating your edge costs some growth. Overestimating it, at large fractions, can destroy the account.

### Allowing for uncertainty

- **Use more trades.** 100 or more gives a far more reliable estimate than 30.
- **Use conservative figures.** Calculate Kelly using a win rate a few percentage points below your test result, and an average win a little smaller.
- **Use out-of-sample and practice results.** They're usually weaker than in-sample tests and closer to reality (Book 40).
- **Include all costs.** Fees, slippage and funding reduce the edge (Book 41).
- **Assume the edge will shrink.** Markets change, and edges often weaken over time.

### Edges change over time

Your win rate and reward ratio aren't fixed. A strategy that performed well last year might perform less well this year. Recalculating from recent results helps, but recent results come from even smaller samples. This is another reason to stay well below Kelly.

> **Practice:** Recalculate your strategy's Kelly fraction using a win rate five percentage points below your test result and an average win 10% smaller. Compare it with your original Kelly figure.

## Fractional Kelly and Fixed Fractional

### They're the same method

Fixed fractional sizing (Book 41), risking a set percentage of the current account on each trade, is exactly how Kelly is applied in practice. The only question is which percentage. "Fractional Kelly" just means choosing that percentage as a fraction of the Kelly figure.

### Risk per trade stays fixed, the amount doesn't

With fixed fractional sizing, the percentage stays the same, but the amount risked rises as the account grows and falls as it shrinks. That automatic adjustment is what makes the Kelly approach work over time.

### Where common risk levels sit

For a strategy with a Kelly fraction of 10%:

| Risk per trade | Fraction of Kelly | Character |
|---|---|---|
| 0.5% | One-twentieth | Very conservative; slow growth, small drawdowns |
| 1% | One-tenth | Conservative; the common professional choice |
| 2% | One-fifth | Moderate; noticeable drawdowns |
| 5% | Half | Aggressive; large drawdowns are likely |
| 10% | Full | Theoretical maximum growth; severe drawdowns |

### Why one-tenth isn't as slow as it sounds

At one-tenth Kelly, growth is roughly a fifth of the maximum in the example strategy. That sounds like a large sacrifice. But it buys an account that's very unlikely to halve, a trader who can keep following the rules, and a buffer against the edge being smaller than estimated. Over years, surviving matters more than the theoretical maximum.

### When to use a higher fraction

A higher fraction of Kelly can be reasonable only when:

- the edge is measured from hundreds of trades, including out-of-sample and live practice results;
- losses are well controlled, with little slippage or gap risk;
- positions are not correlated with each other;
- you've already lived through drawdowns at a lower fraction without breaking your rules.

> **Practice:** Calculate what fraction of Kelly your current risk per trade represents. Decide whether that fraction is appropriate given the size of your test and your experience of drawdowns.

## Other Approaches to Choosing Risk

### Drawdown-based sizing

This is the most practical method for most traders: choose the risk per trade from the largest drawdown you can tolerate.

1. Decide the largest drawdown you could tolerate without changing your behaviour, for example 15%.
2. Find the longest losing streak to plan for, from your shuffled tests (Book 44), for example 12 losses.
3. Multiply that streak by a safety factor, such as 1.5, to allow for worse future streaks: 18 losses.
4. Divide: 15% ÷ 18 = about 0.83%. Round down to 0.75%.

> **Example:** A trader can tolerate a 15% drawdown. Their shuffled tests show losing streaks of up to 12 trades. With a safety factor of 1.5, they plan for 18 losses, giving a risk of about 0.83% per trade, which they round down to 0.75%. Their strategy's Kelly fraction is 9%, so 0.75% is about one-twelfth of Kelly, comfortably on the cautious side.

### Optimal f

**Optimal f** is a related method that finds the fraction which would have produced the most growth in your actual historical trades, using your largest loss as a reference. It suffers from the same problems as Kelly, and more: it's fitted to one particular history, and its results are very sensitive to that history's largest loss. Like Kelly, if it's used at all, it should be used at a small fraction.

### Fixed ratio and similar methods

Some methods increase position size in steps as profits build up, rather than as a percentage of the account. They're mainly used by futures traders with fixed contract sizes. For crypto trading, where positions can be sized in small fractions, fixed fractional sizing is simpler and does the same job.

### Combining the methods

A sensible routine uses each method for what it does best. Calculate Kelly with conservative estimates to find the ceiling. Calculate the drawdown-based risk to find what you can tolerate. Take the lower of the two, and check it against the practical rule of no more than 1% per trade. For most traders with a tested strategy, the result lands between 0.5% and 1%.

### Practical rules

Many experienced traders use simple rules: never more than 1% per trade, never more than 5% total open risk, and halve size in drawdowns. These rules aren't optimal for any particular strategy, but they're rarely disastrous for any strategy, which is exactly their value.

| Method | Strength | Weakness |
|---|---|---|
| Kelly | Shows the theoretical limit | Needs an exact edge; severe drawdowns |
| Fractional Kelly | Balances growth and safety | Still depends on edge estimates |
| Drawdown-based | Based on what you can tolerate | Depends on good streak estimates |
| Optimal f | Fits your history | Overfitted; very sensitive |
| Practical rules | Simple, robust | Not tailored to your strategy |

> **Practice:** Calculate your risk per trade using the drawdown-based method. Compare it with one-tenth and one-quarter of your Kelly fraction, and with a practical 1% rule.

## Several Positions and Strategies

Kelly's formula is for one bet at a time. Most traders have several positions open, sometimes in several strategies.

### Simultaneous positions

When several positions are open at once, their combined risk matters. If each were sized at the full Kelly fraction for that trade alone, the total could be several times Kelly, especially if the positions are correlated. The practical answer:

- size each trade at a small fraction of Kelly;
- cap total open risk (Book 41);
- treat correlated positions as one bet, and keep each bucket within its limit (Book 45).

### Several strategies

If you trade two strategies with different edges, each can have its own risk level, based on its own numbers. A well-tested trend strategy might risk 1% per trade, while a newer range strategy risks 0.5% until it has more results. Strategies whose results are not correlated can, together, support slightly more total risk than either alone, because their drawdowns rarely coincide.

### Changing the fraction over time

As your account grows, fixed fractional sizing automatically increases the amount risked. The **fraction** itself should change only when the evidence changes: a larger sample, a new out-of-sample test or a change in the strategy's performance. Raising the fraction after a few good weeks, or because you feel confident, is how traders end up above Kelly without realising it.

> **Example:** A trader runs a trend strategy at 1% per trade and adds a mean-reversion strategy at 0.5% per trade. Their total open risk limit is 4%, and their crypto long bucket is limited to 2.5%. On a day when the trend strategy holds two crypto longs at 1% each and the mean-reversion strategy signals a third long at 0.5%, the new trade just fits: 1% + 1% + 0.5% = 2.5%, exactly the bucket limit. Any further long signal that day has to wait until one of the positions closes or its stop moves to breakeven.

> **Practice:** List the strategies and markets you trade, the risk per trade for each, and the total and bucket limits that apply across them.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Thinking more risk always means more growth | Growth falls beyond Kelly |
| Using full Kelly | Use a small fraction, often one-tenth or less |
| Calculating Kelly from a small sample | Use 100+ trades and conservative estimates |
| Ignoring costs and slippage | Include them in the edge |
| Sizing each position at Kelly when several are open | Cap total and correlated risk |
| Raising the fraction after good results | Change it only on new evidence |
| Trusting optimal f from one history | Treat it as fitted to the past |
| Ignoring drawdown tolerance | Choose risk from the drawdown you can bear |

### Your risk-choice worksheet

| Step | Your number |
|---|---|
| Win rate and average win ÷ average loss (conservative) | |
| Kelly fraction | |
| Largest tolerable drawdown | |
| Longest planned losing streak, with safety factor | |
| Drawdown-based risk per trade | |
| Chosen risk per trade, and its fraction of Kelly | |

### A four-week practice plan

1. **Week 1:** calculate your Kelly fraction from your trade log, using both methods, and with conservative estimates.
2. **Week 2:** shuffle your trades to estimate losing streaks, and calculate your drawdown-based risk.
3. **Week 3:** choose your risk per trade, write down its fraction of Kelly and its expected worst drawdown, and trade the practice account at that level.
4. **Week 4:** review whether the drawdowns you experienced fit what you expected, and whether you followed your rules through them.

> **Key idea:** The Kelly criterion shows how much risk is too much: beyond it, more risk only hurts. Because your edge is uncertain and drawdowns are hard to live with, trade a small fraction of it, chosen from the drawdown you can genuinely tolerate.

> **Practice:** Add your chosen risk per trade, the reasoning behind it and its fraction of Kelly to your written trading plan.
