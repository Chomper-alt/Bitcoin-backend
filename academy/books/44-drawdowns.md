# Drawdowns and Recovery

Every trader has drawdowns: periods when the account falls from its high and stays below it for a while. They happen to beginners and to the best professionals, to bad strategies and to excellent ones. What separates traders who last from those who don't is not avoiding drawdowns, but keeping them survivable, understanding what's causing them, and recovering without making things worse. This book explains how drawdowns are measured, why even good strategies have them, how to estimate the drawdowns your own strategy should expect, how to set limits that act as circuit breakers, how to tell a normal drawdown from a broken strategy, how drawdowns affect your thinking, and how to recover step by step.

## What a Drawdown Is

### Peak to trough

A **drawdown** is the fall in your account from its highest point, the **peak**, to a later low point, the **trough**. It's usually measured as a percentage of the peak.

**Drawdown % = (peak − trough) ÷ peak × 100**

> **Example:** A $10,000 practice account grows to a peak of $12,000, then falls to $10,200 before recovering. The drawdown is (12,000 − 10,200) ÷ 12,000 = 15%. Even though the account is still above its starting balance, the trader is in a 15% drawdown, and needs a gain of about 17.6% to reach a new high.

### Three measures

| Measure | Meaning |
|---|---|
| Depth | How far the account fell from the peak |
| Duration | How long from the peak to the trough |
| Recovery time | How long from the trough back to a new peak |

A shallow drawdown that lasts a year can be as hard to live with as a deep one that recovers in a month. Track all three.

### Open and closed drawdown

- **Closed drawdown** counts only completed trades.
- **Open drawdown** also includes the current value of open positions.

A trader holding a large winner that's giving back profit can be in an open drawdown even though no trade has closed at a loss. Both matter; open drawdown shows what's really happening to the account.

### Drawdown in R

Measuring drawdowns in R, the multiple of risk per trade, makes them comparable across different risk levels. A 12R drawdown is a 12% fall at 1% risk per trade, and roughly 6% at 0.5% risk.

### The equity curve

An **equity curve** is a chart of your account balance over time. Drawdowns are the dips below each previous high. Plotting the equity curve, and shading the drawdowns, shows at a glance how often they happen and how long they last.

### The underwater chart

An **underwater chart** plots only the drawdown: zero when the account is at a new high, and a negative percentage the rest of the time. It shows clearly how much of the time the account spends below its peak. For many good strategies, the answer is most of the time. New highs are brief moments between long stretches of being "underwater", and seeing this on your own chart makes it feel less like failure.

> **Key idea:** A drawdown is measured from the highest point the account reached, not from where you started. It's the part of trading that tests whether you can keep following your plan.

> **Practice:** Plot your practice account's equity curve from your trade log. Mark every drawdown, and record its depth, duration and recovery time.

## Why Drawdowns Are Inevitable

### Losing streaks happen to every strategy

Even a strategy with a strong edge loses a large share of its trades. Over hundreds of trades, long losing streaks are almost certain.

> **Example:** A strategy wins 45% of its trades. The chance of losing any particular eight trades in a row is 0.55⁸, under 1%. But over 500 trades, the longest losing streak is typically around ten trades. At 1% risk per trade, ten losses in a row is a drawdown of about 9.6%, before counting any losing trades around the streak.

### Randomness clusters

Wins and losses don't alternate neatly. Random outcomes cluster, producing long runs of losses and long runs of wins that have nothing to do with skill. Many traders mistake a random cluster of losses for proof that their strategy has stopped working, or a cluster of wins for proof that they've mastered the market.

### Market conditions change

Every strategy has conditions it suits and conditions it doesn't. Trend strategies struggle in ranges (Book 26); range strategies struggle in trends (Book 29). A period of unsuitable conditions produces a drawdown even if you trade perfectly.

### Costs and slippage add up

Fees, spreads and slippage are small on each trade but add up over a losing streak. Ten losing trades each costing an extra 0.1R in fees and slippage add a full 1R to the drawdown. Including costs in your test makes your expected drawdowns realistic.

### The cost of an edge

Drawdowns are part of the price of trading an edge. A strategy with no drawdowns at all would be extraordinary, and most claims of one are false. Be very sceptical of anyone advertising steady profits with no losing months.

| Cause | Normal? | Response |
|---|---|---|
| Random losing streak | Yes | Keep following the plan, at the planned size |
| Unsuitable market conditions | Yes, within limits | Reduce size or pause by rule |
| Execution mistakes | No | Fix the behaviour |
| The edge has disappeared | No | Stop and review the strategy |

> **Practice:** From your trade log, find your longest losing streak so far. Compare it with the typical longest streak for your win rate over the number of trades you've taken.

## Knowing Your Expected Drawdown

You can't avoid drawdowns, but you can know roughly how large they're likely to be before they happen.

### From your test

Your strategy test (Book 40) shows the largest drawdown in your sample. That's a starting point, not a limit: future drawdowns are often larger than the largest one in a test, because the test is only one possible sequence of trades.

### Shuffling the trades

A simple way to see the range of possible drawdowns is to shuffle the order of your test trades and recalculate the drawdown several times. The trades are the same; only the order changes.

> **Example:** A trader's test of 100 trades shows a maximum drawdown of 8R. They copy the results into a spreadsheet, shuffle the order five times, and recalculate. The maximum drawdowns are 6R, 9R, 14R, 8R and 11R. The original 8R was just one possibility; with the same trades in a different order, a drawdown of 14R was entirely possible. At 1% risk, the trader should be prepared for a drawdown of around 14% or more.

Many spreadsheets can shuffle rows with a random-number column. Repeating the shuffle many times, a technique often called a **Monte Carlo simulation**, gives a better picture of the range.

### A rule of thumb

Many traders plan for a future drawdown of 1.5 to 2 times the largest drawdown in their test. If that number at your planned risk would be too much to tolerate, reduce your risk per trade (Books 41 and 46).

### The longer you trade, the larger the worst drawdown

Your worst drawdown so far isn't your worst drawdown ever. The more trades you take, the more chances there are for an unusually long losing streak. A strategy that has never fallen more than 8% in 100 trades will very probably see a deeper drawdown at some point in its next 500. Plan for that from the start, rather than treating it as a shock when it comes.

### Duration matters too

Shuffled tests also show how long drawdowns can last. A strategy that trades twice a week might spend several months below a previous peak. Knowing this in advance makes a long, flat period less alarming.

> **Practice:** Shuffle your test trades at least five times and record the maximum drawdown in R for each. Multiply the largest by your risk per trade to find the drawdown you should be prepared for.

## Drawdown Limits and Circuit Breakers

Drawdown limits are rules that reduce or stop trading when losses reach set levels. They work like circuit breakers in an electrical system: they cut the power before the damage spreads.

### Limits by time period

| Limit | Example | Purpose |
|---|---|---|
| Daily loss limit | Stop trading after −2% or two losses | Prevents one bad day from becoming a disaster (Book 32) |
| Weekly loss limit | Stop until next week after −4% | Prevents a bad week from becoming a bad month |
| Monthly loss limit | Reduce size or pause after −8% | Forces a review |

### Limits by depth from the peak

| Drawdown from peak | Action |
|---|---|
| Less than 5% | Normal trading at normal risk |
| 5%–10% | Halve risk per trade |
| 10%–15% | Quarter risk; trade only the best setups |
| More than 15% | Stop live or practice trading; full review |

Your levels should come from your expected drawdown. If your shuffled tests show drawdowns of 12% are normal for your strategy, a pause at 10% will trigger on normal variance and stop you from benefiting from the recovery. Set the levels beyond what's normal, but well before what's dangerous.

### Restoring risk

Decide in advance how risk returns to normal, for example:

- restore half the reduction when the account recovers half the drawdown;
- restore full risk at a new equity high.

### Why rules, not judgement

In a drawdown, judgement is at its least reliable. Fear, frustration and the urge to win back losses all distort decisions (Book 8). Rules written in calm conditions protect you from decisions made in emotional ones.

> **Example:** A trader's account peaks at $11,000. After a run of losses, it falls to $10,340, a 6% drawdown, and their rule halves risk from 1% to 0.5%. The losses continue, and the account reaches $9,790, an 11% drawdown; risk drops to 0.25%. The strategy then recovers. Because of the reductions, the second half of the losing run cost far less than it would have at full size, and the trader was still calm enough to keep following the rules when the good trades came.

> **Practice:** Write your daily, weekly and monthly loss limits, your depth-based reduction table and your rules for restoring risk. Add them to your trading plan.

## Diagnosing a Drawdown

When a drawdown reaches your review level, find out what's causing it. There are four common causes, and each needs a different response.

### The four causes

| Cause | Signs | Response |
|---|---|---|
| Normal variance | Rules followed; results within the range of your shuffled tests | Keep trading at the planned reduced size |
| Unsuitable conditions | Market has changed character, e.g. trending to ranging | Reduce or pause the strategy until conditions return |
| Execution problems | Rules broken: early exits, missed stops, unplanned trades | Fix the behaviour before trading normally again |
| Lost edge | Rules followed, conditions normal, results far outside tested range | Stop the strategy and review it |

### A diagnostic checklist

1. **Did I follow my rules on every trade?** Check each trade in the drawdown against your plan.
2. **Is the drawdown within the range of my shuffled tests?** Compare its depth and length.
3. **Has the market changed?** Look at volatility, trend strength and range behaviour compared with your test period (Book 19).
4. **Are my costs higher than in testing?** Check fees, slippage and funding.
5. **Has anything changed in my life or routine?** Sleep, stress, time available (Book 8).

### Execution is the most common cause

When traders review their drawdowns honestly, the cause is very often their own execution: trades taken outside the rules, stops moved, early exits, revenge trades. These are the most fixable causes, but only if you record them.

> **Example:** A trader's drawdown reaches 9%. Their review finds 22 trades in the period. Sixteen followed the rules and lost a total of 3.2R, well within the normal range. Six broke the rules, including two revenge trades and two moved stops, and lost a total of 5.9R. The strategy was in a normal drawdown; the rule-breaking almost tripled it.

### What counts as "outside the range"?

Use your shuffled tests as the benchmark. If a drawdown is deeper than all but the worst few per cent of your shuffled results, or longer than any of them, it's unusual enough to suggest that something has changed. If it falls well inside the range, it's very likely normal variance, however painful it feels.

### Comparing conditions

If the rules were followed and the drawdown is unusual, compare the current market with your test period. If volatility has halved or the market has been in a range for months, a trend strategy's drawdown may reflect conditions rather than a broken edge. The response is to reduce or pause, not to rewrite the rules immediately.

> **Practice:** Run the diagnostic checklist on your largest practice drawdown so far. Classify the cause and write down the response your plan would require.

## The Psychology of Drawdowns

Drawdowns hurt more than the numbers suggest. Understanding their emotional effects helps you recognise them in yourself.

### Common reactions

| Reaction | What it looks like | Effect |
|---|---|---|
| Revenge trading | Larger or extra trades to "win it back" | Deepens the drawdown fast |
| Freezing | Skipping valid setups from fear | Misses the trades that would recover it |
| Strategy hopping | Abandoning the strategy for a new one | Resets learning; often starts a new drawdown |
| Rule loosening | Taking marginal setups to "get going again" | Lowers the quality of trades |
| Avoidance | Not looking at the account or journal | Problems go undiagnosed |

### Why the pain is out of proportion

People feel losses more strongly than equal gains (Book 8). A drawdown also threatens a trader's sense of competence and their plans for the money. These feelings are normal, but acting on them is what turns a normal drawdown into a damaging one.

### Freezing after losses

Freezing is less dramatic than revenge trading but can be just as costly. After a run of losses, many traders start skipping trades, and the trades they skip are often the ones that would have recovered the account. A strategy's results depend on taking every valid setup; skipping some at random changes the results in unpredictable ways.

### Protecting your thinking

- **Reduce size by rule.** Smaller trades produce smaller emotions.
- **Focus on the process.** Judge each day by whether you followed the rules, not by the result.
- **Take breaks.** After hitting a daily or weekly limit, step away completely.
- **Talk it through.** Explaining your drawdown to someone else, or writing it out, often makes it clearer and less overwhelming.
- **Remember the expected range.** Your shuffled tests showed drawdowns like this were possible.

> **Practice:** Write down how you've reacted to your past losing streaks, using the reactions table. Choose one protective habit to use in your next drawdown.

## The Recovery Plan

Recovery isn't about winning back the losses as quickly as possible. It's about getting back to normal trading safely, with your process intact.

### Step 1: Stop the bleeding

When a drawdown limit triggers, follow it. Reduce size or pause as the plan says. Don't make exceptions for "one more good setup".

### Step 2: Diagnose

Run the checklist from the diagnosing chapter. Identify the cause before changing anything.

### Step 3: Fix what's fixable

If the problem was execution, work on that first: smaller size, fewer trades, a stricter checklist, perhaps a few days back in practice trading only. If the problem was conditions, wait for them to change or trade a different strategy that suits them. If the edge seems lost, review the strategy as described in Book 40.

### Step 4: Return at reduced size

Come back at reduced risk, trading only setups that meet every rule. Set process goals rather than profit goals, such as "follow every rule for 20 trades".

### Step 5: Rebuild gradually

Restore risk in steps as the account recovers, following the rules you set in advance.

### Keep a drawdown log

During each drawdown, keep a short daily note: the trades taken, whether each followed the rules, your current risk level and how you're feeling. After the recovery, read it back. Over time, these logs show your personal patterns: the point at which you usually start breaking rules, the reactions that cost the most, and the habits that helped. That knowledge makes your next drawdown easier to manage.

### Recovery takes time

Reduced risk means slower recovery, and that's acceptable.

> **Example:** A strategy has an expectancy of +0.25R per trade. To recover from a 10% drawdown at 1% risk takes about 42 trades on average. At 0.5% risk, it takes about 84. The slower route feels frustrating, but if something really is wrong, the smaller size limits the damage while you find out.

### Recovery maths

| Drawdown | Gain needed | At +0.25% per trade (1% risk, +0.25R) |
|---|---|---|
| 5% | 5.3% | About 21 trades |
| 10% | 11.1% | About 42 trades |
| 20% | 25% | About 90 trades |
| 30% | 42.9% | About 143 trades |

The deeper the drawdown, the longer the recovery, which is why limits that stop drawdowns early matter so much.

> **Practice:** Write a five-step recovery plan for your trading, based on this chapter, with specific risk levels and process goals for each step.

## Common Recovery Mistakes

### Doubling up

Increasing size to recover faster is the most dangerous recovery mistake. If the drawdown was caused by something real, such as a lost edge or poor execution, larger size accelerates the damage. Even if it was normal variance, the next losing streak at double size can turn a 10% drawdown into a 25% one.

### Switching strategies in the middle

Abandoning a tested strategy during a normal drawdown, and starting an untested one, almost guarantees that you leave just before the recovery and start the new strategy without knowing its drawdowns. Change strategies only after a full review, not in the middle of a bad week.

### Overtrading

Taking more trades, in more markets, on lower timeframes, to "get some wins on the board" increases costs and lowers the quality of trades. A recovery needs fewer, better trades.

### Changing rules after every loss

Tweaking a setting after each losing trade fits the strategy to the latest few trades, not to the market (Book 40). Make changes only at scheduled reviews, one at a time, with testing.

### Measuring recovery by the balance alone

Judging each day by whether the account went up makes every loss feel like a setback. Judge recovery by process: rules followed, mistakes avoided, setups taken. The balance follows the process, not the other way round.

| Mistake | Better habit |
|---|---|
| Doubling up | Reduce size by rule |
| Switching strategies mid-drawdown | Change only after a full review |
| Overtrading | Fewer, better trades |
| Changing rules after every loss | Scheduled reviews, one change at a time |
| Judging by the balance | Judge by the process |

> **Example:** After a 12% drawdown, a trader doubles their risk to 2% to "get back to the high in a few weeks". Four more losses at 2% take the account down almost 8% further, to a drawdown of about 19% from the peak, which now needs a gain of about 23% to recover. Had they reduced risk to 0.5% instead, the same four losses would have cost 2%.

> **Practice:** Review your journal for any of the mistakes in the table during past losing periods. Write one rule that would have prevented the most costly one.

## Preventing Deep Drawdowns

You can't prevent drawdowns, but you can make deep ones much less likely.

### Keep risk per trade small

The single biggest factor in drawdown depth is risk per trade. The same losing streak is half as deep at 0.5% risk as at 1%.

### Limit total and correlated risk

Several positions that tend to move together can all lose at once, turning a single bad day into a large drawdown (Book 45). Cap your total open risk and the risk in groups of correlated positions.

### Use leverage carefully

Leverage itself doesn't increase risk if sizing is correct, but it makes oversizing easy and puts liquidation closer (Book 47).

### Reduce exposure to known events

Large drawdowns often start with one event: a surprise release, an exchange failure, a weekend crash. Smaller positions through known events, and a limit on positions held over weekends, reduce these shocks (Books 35 and 36).

### Diversify strategies

A trend strategy and a range strategy often have drawdowns at different times. Trading both, each with its own risk budget, can make the combined equity curve smoother (Book 40).

### Protect gains after a strong run

Drawdowns often start right after a period of unusually good results, when confidence is high and traders loosen their rules or raise their size. After a strong run, check that your risk per trade, total open risk and setup standards haven't quietly drifted upwards. Fixed fractional sizing increases risk amounts as the account grows, which is intended; increasing the percentage as well is not.

### Follow the rules

The deepest drawdowns usually involve broken rules: a stop removed, a loser averaged down, a revenge trade at double size. Most catastrophic losses in trading come from one or two decisions that broke the plan.

> **Practice:** Look at your three largest losing days. For each, identify which of the prevention measures in this chapter would have reduced the loss most.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Expecting no drawdowns | Estimate them in advance with shuffled tests |
| Measuring only from the starting balance | Measure from the peak |
| No drawdown limits | Daily, weekly, monthly and depth-based limits |
| Limits set inside normal variance | Set limits beyond what's normal for your strategy |
| Assuming the strategy is broken | Diagnose before changing anything |
| Revenge trading or doubling up | Reduce size by rule |
| Freezing and skipping setups | Take every valid setup at reduced size |
| Judging recovery by the balance | Judge by the process |

### Your drawdown plan

| Part | Your rule |
|---|---|
| Expected drawdown | From shuffled tests, times 1.5–2 |
| Daily, weekly and monthly limits | Written levels |
| Depth-based risk reductions | Written levels |
| Review trigger | The level that starts the diagnostic checklist |
| Recovery steps | Reduced size, process goals, gradual restoration |

### A four-week practice plan

1. **Week 1:** plot your equity curve, measure every drawdown and shuffle your test trades.
2. **Week 2:** write your limits, reduction table and recovery plan.
3. **Week 3:** follow them on the practice account, recording every time a limit triggers.
4. **Week 4:** run the diagnostic checklist on your largest drawdown and review your emotional reactions.

> **Key idea:** Drawdowns are certain; deep ones are optional. Know what to expect, set limits that cut size before damage spreads, diagnose before changing anything, and recover through process, not through bigger bets.

> **Practice:** Add your complete drawdown plan to your written trading plan.
