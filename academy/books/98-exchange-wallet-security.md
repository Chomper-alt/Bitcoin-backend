# Exchange and Wallet Security

In traditional finance, banks and brokers carry much of the burden of security, and many mistakes can be reversed. In crypto, much of that responsibility shifts to you. Transactions are usually irreversible, accounts are prime targets for criminals, and a single leaked seed phrase can empty a wallet in minutes. The good news is that most losses come from a handful of preventable mistakes: weak or reused passwords, text-message codes, phishing links, careless handling of seed phrases and rushed transfers. This book explains the main threats, how to secure your email and passwords, two-factor authentication, protecting exchange accounts, the difference between custodial and self-custody wallets, how to store seed phrases safely, sending and receiving crypto without errors, protecting your devices, what to do when something goes wrong and how to plan so that your family could access your assets if needed. Security doesn't need to be complicated. A few strong habits, applied consistently, make you a far harder target than most.

## Why Security Matters

### The main threats

| Threat | How it works |
|---|---|
| Phishing | Fake websites and messages steal logins or seed phrases (Book 97) |
| Account takeover | Stolen passwords or codes used to access exchanges |
| SIM swapping | Criminals take over your phone number to receive text codes |
| Malware | Software that steals passwords, changes copied addresses or records keystrokes |
| Malicious approvals | Signing a transaction that lets someone drain a wallet |
| Exchange failure | The platform holding your funds is hacked or collapses |
| Physical theft or loss | Lost devices, backups or hardware wallets |
| User error | Sending to the wrong address or network |

### Why crypto is targeted

Crypto is attractive to criminals because it can be moved quickly across borders, often without the controls that banks apply, and stolen funds can be laundered through many wallets. Large public blockchains make transactions visible, but identifying the people behind addresses is often difficult.

### Irreversibility

Most crypto transactions can't be reversed once they're confirmed on the blockchain. There's no bank to call to cancel a payment. This makes prevention far more important than in traditional finance.

### Social engineering

Many successful attacks don't break any technology at all; they trick people. Callers posing as support staff, messages claiming urgent account problems and fake job offers all aim to make you hand over access. Treat any unexpected request involving your accounts as suspicious until verified through official channels (Book 97).

### You're responsible

With self-custody, you control your funds completely, which also means no one can help if you lose access. With exchange accounts, the exchange holds your funds, but your account security is still largely in your hands.

### Balance security and usability

Security that's too complicated tends to be abandoned or bypassed. Choose measures you'll actually use every day. A simple, consistent routine, such as always using a password manager and an authenticator app, protects better than an elaborate system you follow only occasionally.

### Security in layers

No single security measure is ever enough on its own. Strong security combines several layers: a secure email account, unique passwords, strong two-factor authentication, careful habits, protected devices and safe storage of backups. If one layer fails, the others still protect you.

> **Key idea:** Crypto transactions are usually irreversible, so security must focus on prevention. Several simple layers of protection, applied consistently, stop most attacks.

> **Practice:** List every exchange, wallet and financial account you use, and note how each is currently protected.

## Passwords and Email

### Your email is the master key

Most online accounts can be reset through email alone. If someone controls your email, they may be able to take over your exchange accounts. Your email should be the best-protected account you have.

### Securing your email

| Step | Reason |
|---|---|
| Unique, strong password | Prevents reuse attacks |
| Strong 2FA, ideally a security key | Blocks most takeover attempts |
| Check recovery options | Out-of-date phone numbers or emails can be exploited |
| Review forwarding rules | Attackers sometimes add rules to hide alerts |
| Review connected apps | Remove access you no longer need |

### Strong, unique passwords

| Practice | Reason |
|---|---|
| Use a different password for every account | A leak from one site can't unlock others |
| Use long passwords or passphrases | Harder to guess or crack |
| Use a reputable password manager | Makes unique passwords practical |
| Never share passwords | Genuine support staff never ask for them |

### Password managers

A **password manager** stores your passwords securely and fills them in only on the genuine website, which also helps protect against phishing: if the manager doesn't offer to fill in a password, the site may be fake. Protect the password manager itself with a strong master password and two-factor authentication.

### A separate email for finance

Some careful traders use a separate email address only for exchanges and financial accounts, not shared publicly or used for newsletters. This reduces phishing exposure and makes suspicious emails easier to spot.

### Security questions

Some services still use security questions, such as your mother's maiden name or first school. These answers can often be found online. Use random answers stored in your password manager instead of real information.

### Data breaches

Websites are regularly breached, exposing email addresses and passwords. Services exist that let you check whether your email appears in known breaches. If it does, change any affected passwords immediately.

> **Practice:** Check whether you reuse any passwords across financial accounts. Replace reused passwords with unique ones stored in a password manager.

## Two-Factor Authentication

### What it is

**Two-factor authentication (2FA)** requires something you know, such as a password, plus something you have, such as a code from your phone or a physical key. A stolen password alone is then not enough to access the account.

### Types of 2FA

| Method | Security | Notes |
|---|---|---|
| Text message (SMS) codes | Weakest | Vulnerable to SIM swapping and interception |
| Email codes | Weak | Only as secure as your email |
| Authenticator apps | Strong | Codes generated on your device |
| Hardware security keys | Strongest | Physical device; resistant to phishing |
| Passkeys | Strong | Device-based login that resists phishing |

### Passkeys

**Passkeys** replace passwords with a cryptographic key stored on your device, unlocked by your fingerprint, face or device PIN. They only work on the genuine website, which makes them resistant to phishing. Where exchanges and email providers support them, they're a strong option.

### SIM swapping

In a **SIM swap**, criminals persuade or bribe a mobile provider to move your phone number to their SIM card. They then receive your text codes and reset your accounts. Using authenticator apps or security keys instead of text messages protects against this. Ask your mobile provider whether it offers extra account protection, such as a port-out PIN.

### Authenticator app backups

Some authenticator apps can back up codes to the cloud, which helps if you lose your phone but adds risk if that cloud account is compromised. Others store codes only on the device. Whichever you choose, make sure you can recover access, either through backups or saved recovery codes, before relying on it.

### Backup codes

When setting up 2FA, services usually provide backup codes for when your device is lost. Store them securely offline, separately from your devices. Without them, losing your phone can mean losing access to your accounts.

> **Example:** A trader uses text-message codes for their exchange account. Criminals carry out a SIM swap, reset the trader's email password using a text code, then use the email to reset the exchange password. Within an hour, the account is emptied. Had the trader used an authenticator app and a security key, the stolen phone number would have been useless to the attackers.

> **Practice:** Switch every financial account that supports it from text-message codes to an authenticator app or security key. Store backup codes offline.

## Securing Exchange Accounts

### Exchange security settings

| Setting | Purpose |
|---|---|
| Strong 2FA | Prevents account takeover |
| Withdrawal address whitelist | Allows withdrawals only to approved addresses |
| Anti-phishing code | A personal code shown in genuine emails from the exchange |
| Login and withdrawal alerts | Notifies you of activity |
| Device management | Shows and removes logged-in devices |
| Withdrawal delays for new addresses | Time to react if an address is added by someone else |

### Recognising genuine communications

Exchanges send many different emails and notifications, and scammers copy them closely. Check the anti-phishing code, look at the sender's full address and never act on links in messages. If in doubt, log in through your bookmark and check for any notices directly in your account.

### Withdrawal whitelists

A **withdrawal whitelist** restricts withdrawals to addresses you've approved, often with a waiting period for new additions. Even if someone gains access to your account, they can't easily send funds to their own address.

### Sub-accounts and separation

Some exchanges allow sub-accounts. Keeping trading bots, manual trading and longer-term holdings in separate sub-accounts, each with its own limits and API keys, reduces the damage if one is compromised (Book 91).

### API keys

API keys let software connect to your account (Book 91). Disable withdrawal permissions, restrict keys to specific IP addresses where possible, delete keys you no longer use and never paste keys into tools you don't fully trust.

### Account recovery and identity checks

If you're locked out of an exchange account, recovery usually involves identity verification. Keep your registered details up to date, so recovery is possible. Be wary of anyone offering to "unlock" accounts for a fee; only the exchange itself can do this.

### Exchange risk

Even with perfect account security, funds held on an exchange depend on the exchange itself. Exchanges have been hacked, frozen withdrawals and collapsed, sometimes with customer funds missing. The phrase "not your keys, not your coins" reflects this risk (Book 100).

| Approach | Balance |
|---|---|
| Keep trading funds on the exchange | Convenient for active trading |
| Move long-term holdings to self-custody | Reduces exposure to exchange failure |
| Spread funds across reputable venues | Limits damage from any one failure |

> **Practice:** Turn on withdrawal whitelisting, an anti-phishing code and login alerts on every exchange account you use.

## Custodial and Self-Custody Wallets

### Who holds the keys

| Wallet type | Who controls the keys | Trade-off |
|---|---|---|
| Custodial (exchange accounts) | The exchange | Convenient; depends on the exchange |
| Self-custody software wallet (hot wallet) | You, on an internet-connected device | Convenient; exposed to device threats |
| Hardware wallet | You, on a dedicated offline device | Strong security; requires care |
| Multi-signature wallet | Several keys required to sign | Very strong; more complex |

Choosing a wallet type is about balancing convenience against the size of the funds involved.

### Hot wallets

Software wallets on phones or computers are convenient for small amounts and frequent use, such as interacting with DeFi (Book 62). Because the keys are on a connected device, they're exposed to malware and phishing. Keep only what you're comfortable risking in a hot wallet.

### Setting up a hardware wallet

Set up a new hardware wallet yourself, generating a fresh seed phrase on the device. Update its firmware only through the manufacturer's official software. Test recovery with a small amount before storing significant funds, so you know your backup works.

### Hardware wallets

A **hardware wallet** stores keys on a dedicated device and signs transactions internally, so the keys never touch your computer. Buy only directly from the manufacturer or authorised sellers; tampered devices bought second-hand or from unofficial sellers have been used to steal funds. Never use a device that arrives with a seed phrase already written down.

### Wallet software

Always use well-established, widely used wallet software with a long track record, an active development team and a good security history. Avoid wallets recommended by strangers or promoted through ads. Keep wallet apps updated, since updates often fix security problems.

### Multi-signature setups

A **multi-signature** wallet requires several keys, for example two of three, to approve a transaction. Losing one key doesn't lose the funds, and stealing one key isn't enough to steal them. Multi-signature setups are more complex and suit larger holdings.

> **Practice:** Decide how much of your crypto you'll keep on exchanges, in hot wallets and in hardware wallets, and why.

## Seed Phrases and Backups

### What a seed phrase is

A **seed phrase**, also called a recovery phrase, is a list of simple words, usually 12 or 24, that can recreate all the keys in a wallet. Anyone with your seed phrase can take your funds, from anywhere in the world.

### Golden rules

These rules have no exceptions, however convincing a request seems.

| Rule | Reason |
|---|---|
| Never type it into a website or app, except when restoring your own wallet | Phishing sites ask for seed phrases |
| Never photograph it or store it in cloud storage, email or notes apps | Digital copies can be stolen |
| Never share it with anyone, including "support" | No genuine support will ever ask |
| Write it down accurately and check it | Errors can make it useless |
| Store it securely and privately | Physical theft or loss |

### Splitting seed phrases

Splitting a seed phrase into parts stored in different places can seem safer, but simple splits can weaken security and increase the risk of loss. If you need protection against a single backup being found or lost, multi-signature wallets or well-designed backup schemes offered by reputable wallets are usually better choices.

### Storage options

| Option | Notes |
|---|---|
| Paper in a secure place | Simple; vulnerable to fire, water and loss |
| Metal backup plates | Resistant to fire and water |
| Multiple copies in separate locations | Protects against loss of one copy |
| A safe or safe deposit box | Protects against theft; consider access |

### Testing backups

A backup you've never tested may not work. After writing down a seed phrase, restore it on a second device or with a small test wallet to confirm it's correct. Many people discover errors only when they need the backup most, which is too late.

### Passphrases

Some wallets also support an optional **passphrase**, an extra word added to the seed phrase. It adds protection if the seed phrase is found, but if the passphrase is forgotten, the funds can't be recovered. Use one only if you can store it reliably.

> **Example:** A trader keeps their seed phrase in a notes app on their phone for convenience. The phone's cloud backup account is compromised through a phishing email, and the attacker finds the note. The wallet is emptied within minutes. A seed phrase written on paper or metal and stored securely would not have been exposed.

> **Practice:** Check where every seed phrase you hold is stored. Move any digital copies to secure offline storage, and delete the digital versions.

## Sending and Receiving Safely

### Checking addresses

Crypto addresses are long, random-looking and easy to mistake. Malware can replace a copied address with an attacker's, and **address poisoning** fills your history with look-alike addresses (Book 97).

| Habit | Reason |
|---|---|
| Check the full address, not just the start and end | Look-alike addresses match the start and end |
| Use saved, verified addresses | Reduces copying errors |
| Confirm the address on your hardware wallet's screen | The computer may be compromised |
| Never copy addresses from transaction history | Poisoned addresses may appear there |

### Receiving crypto

When giving someone your address, generate it from your own wallet or exchange account each time rather than reusing an old copy. Check that the network matches what the sender will use, and confirm the address through a second channel for large payments.

### Choosing the right network

Many tokens exist on several blockchains. Sending a token on the wrong network can mean the funds are lost or costly to recover. Check that the sending and receiving platforms both support the network you choose.

### Test transactions

For large or first-time transfers, send a small test amount first and confirm it arrives before sending the rest. The small extra fee is worth the protection.

> **Example:** A trader moving $20,000 of stablecoins to a new wallet sends $20 first. When it arrives safely, they send the rest. The test costs one extra network fee, a tiny fraction of the amount at risk from a wrong address or network.

### Blind signing

Some transactions appear as unreadable data rather than a clear description. Signing these, called **blind signing**, means approving something you can't check. Avoid it where possible, use wallets that show readable transaction details and be especially careful on unfamiliar websites.

### Token approvals

Interacting with DeFi often involves granting a contract permission to spend your tokens. Unlimited approvals remain active until revoked. Approve only what's needed, read what you're signing and revoke approvals you no longer use with reputable tools (Book 62).

> **Practice:** Save verified addresses for the wallets and exchanges you use most, and adopt a rule of sending a test transaction for any new address.

## Devices and Everyday Habits

### Protecting devices

| Practice | Reason |
|---|---|
| Keep operating systems and apps updated | Fixes security weaknesses |
| Install apps only from official sources | Avoids fake and malicious apps |
| Use device encryption and a strong screen lock | Protects lost or stolen devices |
| Avoid pirated software and unknown downloads | Common source of malware |
| Use reputable security software where appropriate | Detects some threats |

### Browser extensions

Browser extensions can read and change the pages you visit. A malicious extension can alter addresses or steal logins. Install only extensions you need, from trusted developers, and review them regularly. Consider using a separate browser profile for financial accounts with no unnecessary extensions.

### Phishing habits

- Use bookmarks to reach exchanges and wallets.
- Don't click links in unexpected emails, texts or direct messages.
- Check the anti-phishing code in exchange emails.
- Be wary of search ads for financial sites.
- Treat any request for a seed phrase as an attack.

### Clipboard and screen safety

Malware can watch what you copy and paste. After pasting an address, always compare it with the original. Be careful when sharing your screen in video calls, as seed phrases, balances or account details may be visible.

### Public networks and travel

Avoid accessing financial accounts on shared or public computers. On public Wi-Fi, use mobile data or a trusted connection where possible. When travelling, carry only the devices you need and don't take seed phrase backups with you.

### Separate devices

Some traders use a dedicated device, such as a laptop or phone used only for financial accounts, with no games, unknown apps or casual browsing. This greatly reduces exposure to malware. It's not essential for everyone, but it's worth considering for larger holdings.

### Privacy

Discussing your holdings publicly, even casually, can make you a target for phishing, extortion and even physical threats. Be cautious about sharing balances, screenshots and personal details online.

> **Practice:** Update every device you use for trading, remove unused apps and browser extensions, and replace saved links with bookmarks.

## When Something Goes Wrong

### If an account is compromised

1. Change the password from a clean device.
2. Revoke all sessions and API keys.
3. Reset 2FA and check that withdrawal whitelists haven't changed.
4. Contact the exchange's official support immediately.
5. Check your email account for forwarding rules or changes.
6. Report the incident to the police and relevant authorities.

### Speed matters

Attackers often act within minutes of gaining access. Knowing in advance exactly how to lock accounts and move funds means you can respond quickly instead of searching for instructions in a panic. Keep a short written incident plan with links to official support pages.

### If a wallet is compromised

If you suspect a seed phrase or key has been exposed, move remaining funds immediately to a new wallet with a new seed phrase created on a clean device. Revoke token approvals. Assume the old wallet is permanently unsafe.

### Learning from incidents

After any security incident, even a near miss, ask how it happened and what would have stopped it. Update your habits and checklist accordingly. Most people who suffer one security problem and change nothing are at risk of another.

### Inheritance planning

If something happened to you, could your family access your assets? Without planning, self-custody funds can be lost forever.

| Step | Purpose |
|---|---|
| Keep an inventory of accounts and wallets | Family know what exists |
| Write instructions for access | Explain how to use backups |
| Store instructions securely and separately from seed phrases | Protects against theft |
| Consider professional advice on wills | Legal recognition of digital assets varies by country |

### Lost devices

If a phone or laptop used for trading is lost or stolen, log out of all sessions remotely, change passwords for important accounts and check for unusual activity. Device encryption and a strong lock screen make it much harder for anyone to access the data in the meantime.

### Regular reviews

Review your whole security setup every few months: check devices, update passwords, test backups and revoke unused permissions.

> **Practice:** Write an inventory of your accounts and wallets, and a plan for how a trusted person could access them if needed, without revealing seed phrases in the document itself.

## Common Mistakes and a Practice Plan

### Common mistakes

| Mistake | Better habit |
|---|---|
| Reusing passwords | Unique passwords in a password manager |
| Text-message codes | Authenticator apps or security keys |
| Digital copies of seed phrases | Offline paper or metal backups |
| Clicking links in messages | Use bookmarks |
| Holding everything on one exchange | Self-custody for long-term holdings; spread risk |
| Skipping address checks | Check the full address; send test transactions |
| Unlimited token approvals | Approve only what's needed; revoke regularly |
| No inheritance plan | Write an inventory and access plan |

### Security checklist

1. Email protected with a unique password and strong 2FA.
2. Unique passwords for every account, in a password manager.
3. Authenticator apps or security keys, not text messages.
4. Withdrawal whitelists, anti-phishing codes and alerts on exchanges.
5. Long-term holdings in self-custody, ideally a hardware wallet.
6. Seed phrases stored offline in secure locations.
7. Test transactions and full address checks.
8. Devices updated and free of unnecessary apps.
9. An inventory and access plan for your family.

### A four-week practice plan

1. **Week 1:** secure your email and passwords.
2. **Week 2:** upgrade 2FA and exchange security settings.
3. **Week 3:** review wallets, seed phrase storage and token approvals.
4. **Week 4:** write your inventory and access plan, and schedule regular reviews.

> **Key idea:** Most crypto losses come from preventable mistakes. Protect your email, use unique passwords and strong 2FA, keep seed phrases offline, check every address, limit what you hold on exchanges and plan for the unexpected.

> **Practice:** Work through the security checklist and fix the weakest item today.
