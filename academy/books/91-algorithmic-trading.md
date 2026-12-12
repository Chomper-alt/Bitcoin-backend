# Algorithmic Trading Concepts

A large share of trading in many of the world's markets is now carried out by computer programs. **Algorithmic trading** uses software to generate signals, size positions, place orders and manage risk according to precise rules. It ranges from a simple alert that tells a trader when a condition is met to fully automated systems running around the clock without human input. For individual traders, automation can enforce discipline, remove emotional decisions and make it possible to trade strategies that would be impractical by hand. It also brings new risks: software bugs, data errors, connection failures and the temptation to run untested systems with real money. This book explains what algorithmic trading is, how rules become code, the components of a trading system, common types of algorithmic strategies, data and infrastructure, testing algorithms, what automation changes, risk controls and kill switches, monitoring and maintenance, and how to avoid the many "trading bot" scams aimed at beginners.

## What Algorithmic Trading Is

### A spectrum of automation

| Level | What the computer does | What the trader does |
|---|---|---|
| Alerts | Notifies when conditions are met | Decides and places every trade |
| Semi-automated | Calculates signals and sizes; may prepare orders | Approves and monitors trades |
| Fully automated | Generates signals, places and manages orders | Designs, monitors and maintains the system |

Many individual traders benefit most from the first two levels, which bring consistency without the full technical burden of complete automation.

### Who uses algorithms

| User | Typical use |
|---|---|
| Institutional investors | Executing large orders without moving prices |
| Market makers | Quoting buy and sell prices continuously |
| Quantitative funds | Systematic strategies across many markets |
| High-frequency firms | Very fast trading on tiny price differences |
| Individual traders | Automating their own strategies and alerts |

### Systematic is not the same as automated

A **systematic** trader follows fixed rules, whether or not a computer places the orders. An automated trader uses software to execute. Many successful systematic traders place orders by hand from rule-based signals; many automated systems are poorly designed. The discipline of precise rules matters more than the technology.

### Why automate

| Benefit | Explanation |
|---|---|
| Consistency | Rules are followed exactly, every time |
| Speed | Orders are placed instantly when conditions are met |
| Coverage | Many markets can be watched at once, around the clock |
| Testing | Coded rules can be backtested precisely (Book 89) |
| Reduced emotion | Fewer impulsive decisions (Book 8) |

### How algorithms changed markets

The spread of algorithmic trading has narrowed spreads and lowered costs in many markets, as automated market makers compete to quote prices. It has also contributed to sudden, very fast moves, such as the US stock market's "flash crash" of 2010, when prices fell sharply and recovered within minutes. Algorithms can withdraw liquidity just when it's most needed.

### What automation doesn't do

Automation doesn't create an edge. A losing strategy run by a computer loses faster and more consistently. The edge must come from the strategy; automation only executes it.

> **Key idea:** Algorithmic trading uses software to apply trading rules precisely and consistently. It can remove emotion and add speed, but it can't turn a strategy without an edge into a profitable one.

> **Practice:** Decide which level of automation, from alerts to full automation, would suit your current strategy and skills, and why.

## From Rules to Code

### Precise rules first

Every algorithm begins with rules precise enough for a computer to follow. Vague ideas, such as "buy when the trend looks strong", must be turned into exact conditions (Book 40).

### Writing pseudocode

Before writing any code, many traders describe the strategy in plain, structured steps called **pseudocode**. For a simple trend-following strategy on daily bars:

1. At the close of each day, calculate the 50-day and 200-day moving averages.
2. If there's no position and the 50-day average crosses above the 200-day, mark a buy signal.
3. Set the stop at the entry price minus three times the 20-day average true range.
4. Size the position so the distance to the stop equals 1% of account equity.
5. Place a buy order at the next day's open.
6. While in a position, move the stop up to the highest close minus three average true ranges, but never down.
7. If the stop is hit, exit and record the trade.

### Bar-based and event-based systems

Some systems act only when a bar closes, such as once a day or once an hour. Others react to every price change or order book update. Bar-based systems are simpler to build, test and monitor, and suit most individual traders. Event-based systems are needed for faster strategies but are much harder to get right.

### Events and state

An algorithm needs to know its **state**: whether it has a position, the entry price, the current stop and any pending orders. Many bugs come from the program losing track of state, for example after a restart, and placing duplicate orders or failing to manage an open position.

### Handling the unexpected

Good algorithms specify what to do when things go wrong: missing data, rejected orders, partial fills, sudden gaps, disconnections. Writing these rules in advance is as important as the trading rules themselves.

### Start with alerts

A practical first step is to code only the signal, with an alert sent to your phone or email. You then place trades by hand. This tests whether the coded rules match your intentions and builds trust in the signals before any order is automated.

### Coding options

| Approach | Suits |
|---|---|
| Built-in strategy languages on charting platforms | Simple indicator strategies, alerts and testing |
| General programming languages with trading libraries | Flexible, multi-market systems |
| Visual or no-code builders | Simple rules without programming |

> **Practice:** Write pseudocode for one of your strategies, including what should happen if data is missing or an order is rejected.

## Components of a Trading System

### The building blocks

| Component | Role |
|---|---|
| Data feed | Supplies prices and other inputs |
| Signal engine | Applies the strategy rules to generate signals |
| Risk manager | Sizes positions and enforces limits |
| Execution module | Places, modifies and cancels orders |
| Position and state tracker | Knows what's open and pending |
| Logging | Records every decision and action |
| Monitoring and alerts | Notifies the trader of problems |

### Keep it simple

Each component adds code that can fail. A simple system with a few well-tested parts is usually more reliable than an elaborate one. Add complexity only when it solves a real problem you've observed.

### Separating signals and risk

Keeping signal generation separate from risk management makes systems safer. The signal engine says "buy"; the risk manager decides how much, or whether to allow the trade at all, based on account limits, exposure and recent losses.

### Logging everything

Every signal, order, fill, error and decision should be logged with a timestamp. Logs make it possible to understand what happened when something goes wrong and to compare live behaviour with the backtest.

### Configuration

Keep strategy settings, such as risk per trade, markets and parameters, in a separate configuration file rather than buried in code. This makes changes visible, reduces mistakes and allows the same code to run different settings in testing and live trading.

### Reconciliation

The system's view of positions must match the broker's or exchange's records. Regular **reconciliation**, comparing the two and alerting on differences, catches problems such as missed fills or duplicate orders before they become expensive.

> **Example:** After a brief disconnection, a trader's bot reconnects and, believing its order wasn't placed, sends it again. Both orders fill, doubling the intended position. A reconciliation check that compares the bot's state with the exchange's open positions every minute detects the difference and alerts the trader, who reduces the position before the market moves against it.

> **Practice:** Draw a simple diagram of the components your trading system would need and how information flows between them.

## Types of Algorithmic Strategies

### Common categories

| Category | Idea | Typical speed |
|---|---|---|
| Trend following | Follow sustained moves (Book 26) | Daily to hourly |
| Mean reversion | Bet on moves reversing (Book 30) | Hourly to minutes |
| Breakout | Enter on range expansions (Book 28) | Hours to minutes |
| Statistical arbitrage | Trade relationships between related assets (Book 80) | Minutes to days |
| Market making | Quote both sides, earning the spread | Milliseconds to seconds |
| Execution algorithms | Break large orders into smaller pieces (Book 95) | Minutes to hours |
| High-frequency trading | Exploit tiny, short-lived inefficiencies | Microseconds to milliseconds |

### Portfolio approaches

Many systematic traders run several simple strategies across several markets rather than searching for one perfect system. If the strategies' results aren't closely correlated, the combined equity curve can be smoother than any single strategy (Book 90).

### Where individuals can compete

Individual traders can't compete with professional firms on speed. High-frequency trading and pure arbitrage require expensive infrastructure and direct market access. Individuals have more realistic opportunities in slower strategies, such as trend following, swing trading and longer-term systematic approaches, where speed matters less and patience matters more.

### Execution algorithms

Even discretionary traders use simple execution algorithms, such as splitting a large order into smaller ones over time, to reduce market impact. Common types include time-weighted and volume-weighted orders, which spread trades over a period or in line with market volume.

### Machine learning

Some traders use **machine learning**, algorithms that find patterns in data automatically. These methods are powerful but especially prone to overfitting, because they can find complex patterns in noise (Book 89). They need large amounts of data, careful out-of-sample testing and a healthy suspicion of results that look too good.

### Crypto bots

Many crypto exchanges offer built-in bots, such as grid bots that buy and sell within a range, or dollar-cost averaging bots that buy at regular intervals. These are tools, not strategies with guaranteed returns. A grid bot, for example, profits in a range but can accumulate large losing positions in a strong trend (Book 29).

> **Practice:** For each strategy category, decide whether it's realistic for an individual trader with your resources, and why.

## Data, APIs and Infrastructure

### Application programming interfaces

Algorithms connect to brokers and exchanges through **application programming interfaces (APIs)**, which allow software to receive data and place orders.

| API feature | Why it matters |
|---|---|
| Market data endpoints | Prices, order books, trades |
| Order endpoints | Placing, modifying and cancelling orders |
| Account endpoints | Balances, positions, fills |
| Rate limits | Maximum requests per period; exceeding them can block access |
| Testing environments | Some venues offer test environments with simulated funds |

### API key security

API keys give software access to your account. Protect them like passwords.

| Practice | Reason |
|---|---|
| Disable withdrawal permissions | A stolen key can't move funds out |
| Restrict keys to specific IP addresses | Only your server can use them |
| Never share keys or paste them into unknown tools | Many scams steal keys |
| Store keys securely, never in shared code or public repositories | Leaked keys are found and abused quickly |
| Use separate keys for separate systems | Limits damage if one is exposed |
| Rotate keys periodically | Reduces risk from undetected leaks |

### Data quality in live trading

Live data feeds can contain errors, gaps and delayed prices, just like historical data (Book 89). Add checks that reject obviously wrong prices, such as a sudden 50% move in a major asset, and pause trading if data stops arriving.

### Where the system runs

| Option | Pros | Cons |
|---|---|---|
| Personal computer | Simple, cheap | Power cuts, sleep, internet outages |
| Cloud server | Reliable, always on | Monthly cost; needs setup and security |
| Platform-hosted bots | Easy | Limited control; platform risk |

For anything that holds positions unattended, a reliable, always-on environment and monitoring are essential.

### Time synchronisation

Systems should use accurate clocks, synchronised with internet time servers. Incorrect clocks can cause orders to be rejected, signals to be calculated on the wrong bar or logs that are impossible to compare with exchange records.

### Latency

**Latency** is the delay between an event and the system's response. For slower strategies, a delay of a second rarely matters. For fast strategies, every millisecond counts, which is why professional firms place servers near exchanges.

> **Practice:** Review the API documentation of one exchange or broker you use. Note its rate limits, available order types and how API key permissions can be restricted.

## Testing an Algorithm

### Stages of testing

| Stage | Purpose |
|---|---|
| Backtest | Check the strategy logic on historical data (Book 89) |
| Code review and unit tests | Check that each part of the code does what it should |
| Paper trading or test environment | Check live data handling and order logic without real money |
| Small live trading | Check real fills, costs and behaviour with minimal risk |
| Gradual scaling | Increase size only as live results match expectations |

### Backtest and live parity

A common problem is that the backtest code and the live trading code differ, so the live system doesn't actually trade the strategy that was tested. Using the same signal logic for both, and comparing live signals with what the backtest would have done on the same data, catches these differences.

### Version control

Keep every version of your code and configuration in a version control system, with notes on what changed and why. If live performance changes after an update, you can compare versions and roll back quickly. Never edit live code directly without testing the change.

### Edge cases

Test unusual situations deliberately: market gaps, missing data, exchange maintenance, partial fills, rejected orders, sudden spikes and restarts. Many systems work well in normal conditions and fail badly in unusual ones.

### Paper trading limitations

Paper trading shows whether signals and orders work, but it doesn't show real fills, queue position or market impact. Some simulated environments fill orders more generously than real markets. Treat paper results as a test of the machinery rather than of profitability.

### Expect a gap between test and live

Live results usually fall short of backtests because of costs, slippage and differences in data and timing. Set expectations accordingly, and define in advance how far live results can deviate before you pause the system for review.

> **Example:** A trader's backtest shows an expectancy of 0.25R per trade. After 40 live trades at small size, live expectancy is 0.15R, with slippage on stops explaining most of the difference. This is within the range they'd planned for, so they continue at small size while collecting more trades, rather than either scaling up quickly or abandoning the system.

> **Practice:** List five edge cases your algorithm should handle and describe how it will respond to each.

## What Automation Changes

### What gets easier

| Area | Change |
|---|---|
| Discipline | Rules are applied consistently |
| Fatigue | No need to watch screens constantly |
| Scale | More markets and timeframes can be covered |
| Record keeping | Every trade and decision is logged |

### What gets harder

| Area | New challenge |
|---|---|
| Technology | Bugs, outages and data errors |
| Overconfidence | Trusting the system blindly |
| Overriding | The temptation to switch the system off after losses |
| Over-optimisation | Easy to keep tweaking code to fit recent results (Book 89) |
| Speed of losses | Errors can cause large losses in seconds |

### Discretion within systems

Some traders combine automation and judgement: the system generates signals and manages exits, while the trader decides which signals to take based on context. This can work, but the discretionary filter must be tested too, by recording which signals were skipped and how they would have performed (Book 54).

### The override problem

Many traders automate to remove emotion, then override the system during drawdowns, switching it off just before it recovers or intervening in trades. Decide in advance the conditions under which you'll intervene, such as technical faults or a drawdown beyond the planned limit, and stick to them (Book 52).

### Accountability

Automation can make it easy to stop paying attention. Schedule regular reviews of the system's trades, just as you'd review manual trades in your journal (Book 50). Ask whether each trade followed the rules and whether the rules still make sense.

### Psychology doesn't disappear

Watching an automated system lose money can be as stressful as losing money by hand. The emotional work moves from individual trades to trusting the process over many trades (Book 55).

> **Practice:** Write your override policy: the specific situations in which you'll stop or adjust an automated system, and those in which you won't.

## Risk Controls and Kill Switches

### Why controls matter

Automated systems can make mistakes much faster than people. A bug that sends orders in a loop can build a huge position in seconds.

> **Example:** In 2012, a US trading firm deployed faulty software that sent millions of unintended orders in about 45 minutes, causing a loss of around $440 million and nearly destroying the firm. The episode is widely cited as a lesson in the importance of testing, deployment controls and the ability to stop systems instantly.

### Essential controls

| Control | Purpose |
|---|---|
| Maximum position size | Caps exposure in any one market |
| Maximum total exposure | Caps risk across all positions |
| Maximum daily loss | Stops trading after a set loss |
| Order rate limits | Prevents runaway order loops |
| Price checks | Rejects orders far from the current price |
| Size checks | Rejects orders far larger than normal |
| Duplicate order checks | Prevents repeated orders |

### Fail safe, not fail open

When something unexpected happens, such as missing data or an unknown error, the system should stop opening new positions and alert you, rather than carry on trading. Protecting existing positions with exchange-side stops ensures that a system failure doesn't leave risk unmanaged.

### Kill switches

A **kill switch** immediately stops the system from trading and, if needed, cancels open orders or closes positions. It should be quick to reach and work even if the main program is malfunctioning, for example by revoking API keys or using the exchange's own interface.

### Testing the controls

Risk controls must be tested like any other code. Deliberately trigger each limit in a test environment: send an oversized order, simulate a daily loss beyond the limit, generate rapid repeated signals. A control that has never been tested may not work when it's needed.

### Exchange-side protections

Where available, use exchange-side protections such as stop orders held on the exchange, reduce-only orders and account-level loss limits. These continue to work even if your system goes offline (Book 79).

> **Practice:** Define the maximum position size, maximum daily loss and order rate limit for your system, and describe how you'd activate a kill switch within a minute.

## Monitoring, Maintenance and Scams

### Monitoring

| Check | Frequency |
|---|---|
| System running and connected | Continuous, with alerts |
| Positions match the exchange | Every few minutes |
| Errors and warnings in logs | Daily |
| Performance against expectations | Weekly and monthly |
| Costs and slippage | Monthly |

### Alerts that matter

Too many alerts lead to all of them being ignored. Reserve urgent alerts, such as phone notifications, for problems that need immediate action: disconnections, position mismatches and risk limits being hit. Send routine information to a daily summary instead.

### Strategy decay

Edges can weaken as markets change or as more traders exploit them. Track rolling performance and compare it with backtest expectations using statistical judgement, not short-term emotion (Book 90). Decide in advance what level of underperformance, over what sample, will trigger a review.

### Incident reviews

When something goes wrong, such as a missed exit, a duplicate order or an outage, write a short review: what happened, why, what it cost and what will prevent it next time. Professional trading firms treat these reviews as essential, and they work just as well for individuals.

### Maintenance

Exchanges update their APIs, change fees and add or remove markets. Software libraries change. Systems need regular maintenance, and every change should be tested before going live.

### Know when to retire a system

No system works forever. Set clear conditions for retiring a strategy, such as a drawdown well beyond anything seen in testing or a lasting change in the market it trades. Retiring a system by plan is far better than abandoning it in frustration (Book 44).

### Trading bot scams

Many offers target beginners with promises of automated profits.

| Warning sign | Reality |
|---|---|
| Guaranteed or very high fixed returns | No legitimate strategy guarantees returns (Book 10) |
| Requests for your API keys with withdrawal access | A way to steal funds |
| Requests to deposit funds with the bot operator | Often a scam or unregistered investment scheme |
| Performance shown only as screenshots | Easily faked |
| Pressure to recruit others | A sign of a pyramid scheme |
| No clear explanation of the strategy | Usually means there isn't one |

Legitimate tools let you control your own account, explain what they do and never promise returns.

> **Practice:** Find an advertisement for a trading bot and evaluate it against the warning signs in the table.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Automating a strategy without an edge | Test the strategy first |
| Different backtest and live code | Share logic and compare signals |
| Ignoring edge cases | Test failures deliberately |
| No risk limits or kill switch | Build controls before going live |
| Weak API key security | Disable withdrawals; restrict access |
| Overriding the system emotionally | Follow a written override policy |
| Endless tweaking | Change rules only with evidence |
| Trusting bot promises | Apply scam warning signs |

### Algorithm launch checklist

1. Rules written precisely, with pseudocode.
2. Backtested honestly with realistic costs.
3. Edge cases and failures handled.
4. Risk limits and kill switch in place.
5. API keys secured, without withdrawal permission.
6. Paper or test environment trading completed.
7. Small live trading with monitoring and reconciliation.
8. Override and review policy written.

### A four-week practice plan

1. **Week 1:** write pseudocode for one strategy, including failure handling.
2. **Week 2:** set up alerts or a semi-automated version.
3. **Week 3:** define risk controls, kill switch and monitoring.
4. **Week 4:** run the system in a test environment and compare its signals with a manual backtest.

> **Key idea:** Automation executes a strategy precisely, but it adds technical and operational risks. Start with alerts or semi-automation, build risk controls before going live, secure your API keys, test thoroughly and monitor constantly.

> **Practice:** Add your algorithm launch checklist and override policy to your trading plan.
