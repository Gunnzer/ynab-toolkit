# Changelog

What's actually shipped to `main` (and from there, GitHub Pages), grouped by
feature and dated by when it landed - not a line-by-line commit log. Each
entry names the files it touched. Work that never made it past a local
session doesn't appear here; an entry is only added once it's pushed.

Maintained going forward: add a new dated entry for each push, in this same
style (feature/fix name and files, then bullets on what changed and why),
before or as part of the push itself.

## 2026-12-07

**Card offers: a link to each offer's page** (`web/js/pages/mycards.js`, `web/js/tools/card_rewards.js`, `web/js/tools/card_catalogue.js`, `web/js/ui.js`, `web/css/app.css`, `web/data/cards.json`, `web/tests/privacy.test.js`, `web/tests/card_rewards.test.js`, `.github/card-check.md`, `.github/card-check-review.md`, `CLAUDE.md`)
* Each offer in Wallet's Offers and events has an icon on its heading that opens the offer's own page in a new tab, folded or not, without telling the page where you came from.
* Offers carry an optional `link`, accepted only as a plain https address; the privacy test lets through that exact field and nothing else, so an address anywhere else still stops the deploy.
* Links added for 8 of the current offers. The daily check and its review now fill in and check a link for every offer, from a page they actually saw.

## 2026-12-02

**Card Rewards check: Haiku with a recipe, reviewed by Opus** (`.github/workflows/card-check.yml`, `.github/card-guard.js`, `.github/card-check.md`, `CLAUDE.md`)
* The daily check now runs on Haiku with the fixed search recipe; when it changes anything, Opus checks just those changes and undoes what it cannot confirm. In a blind-judged eval this scored the same as Opus alone (64 vs 61), at much lower cost on days with nothing new.
* A small script puts back any offer removed before its end date, the cheaper model's typical mistake.
* Quick and careful passes now check every card's figures even when its checked date is recent; in the eval no model caught a planted wrong fee because of that.

**Card offers: three running offers the daily check had missed** (`web/data/cards.json`)
* 30% bonus moving Amex points to Accor (to Dec 13), 15% off Air Canada flight rewards for Aeroplan cardholders (to Jan 11), 1,000 Bonvoy points per stay with code S2449 (to Dec 21). All found by eval runs and confirmed by the judge.

**Card Rewards check: a search recipe and a review step, for cheaper models** (`.github/card-check-recipe.md`, `.github/card-check-review.md`, `.github/workflows/card-check-eval.yml`, `.github/evals/plant.js`)
* A fixed list of 41 searches and pages for the offers step, built from what Opus actually searched, with RedFlagDeals and the big Canadian stores (Loblaw banners, Shoppers, Sobeys, Metro, Walmart, Costco, Canadian Tire, Home Depot, Best Buy, Amazon, Rexall, London Drugs, the gas brands) named, a coverage table to show nothing was skipped, and an evidence rule: no offer without a page that states it.
* An Opus review step that checks only what a cheaper model changed, and undoes anything it cannot confirm.
* The eval now hides its planted answers from git (the first round's runs found them with `git diff`) and uses planted figures that appear nowhere else in the file.

**Card Rewards check: model comparison eval** (`.github/workflows/card-check-eval.yml`, `.github/evals/plant.js`)
* A hand-started workflow runs the daily check for several models on a copy of the card data with known answers planted (running offers taken out, an ended one put in, three wrong card figures) and keeps the results for grading. It never publishes.

**Card Rewards check: thorough again** (`.github/workflows/card-check.yml`, `.github/card-check.md`)
* The check runs on Opus, and its list of sources and card programs is now a checklist it must go through every day. The first working run did only 3 searches before saying there was nothing new.

**Card Rewards check: keep Claude's log** (`.github/workflows/card-check.yml`)
* Each run saves Claude's own messages as a downloadable file (kept 7 days), since the job log hides them. The first runs with the new key stopped early and there was no way to see why.

## 2026-12-01

**Card Rewards check runs on GitHub Actions** (`.github/workflows/card-check.yml`, `.github/card-check.md`, `tests/card_feed.test.js`, `CLAUDE.md`)
* The daily card check now runs as a GitHub workflow at about 6am Toronto time, instead of inside one Claude chat. Claude does the searching with read-only access; only `cards.json` is carried over, tested and committed to main, and the site deploys after it.
* The instructions it follows are in `.github/card-check.md`. It can also be started by hand from the Actions tab.
* The card feed test no longer has a fixed date in it, so the check can move card dates forward again.

## 2026-11-27

**Deploy: no more missing-upload failures** (`.github/workflows/pages.yml`, `CLAUDE.md`)
* Half the deploys since Nov 23 failed with "No artifacts named github-pages", a GitHub timing problem: the deploy looked for the site 0.3 seconds after it was uploaded. The tests passed every time and the previous version stayed live.
* The site is now uploaded by the test job, from the files the tests ran on, and deployed by a separate job, which tries once more after 30 seconds if needed. The GitHub actions are on their current versions.

## 2026-11-23

**Bank Import: EQ Bank dates and clearer warnings** (`tools/bank_convert.js`, `pages/bank.js`, `css/app.css`, `tests/tools.test.js`, `CLAUDE.md`)
* Dates with a two-digit year, such as EQ Bank's "26-11-18", are read again; the reading nearest today is used, since the order cannot be told from the text.
* Dates with a time after them ("2026-11-19 09:15", "11/18/2026 2:32 PM") and "18-Nov-2026" are read too.
* A date or amount that still cannot be read names its row in the log and is highlighted in the preview, and blank lines are no longer counted as rows.

## 2026-11-21

**Best card: ties share a place** (`pages/cardrewards.js`, `CLAUDE.md`)
* Cards that give back the same now share a number and medal with a small "Tie" label, instead of reading as 1st and 2nd, and the next amount takes the next place (1, 1, 2, 2).
* Within a tie the card sure to be accepted is still listed first, and the other says how likely it is not to be accepted.

## 2026-11-17

**Bonuses: clearer cost wording** (`pages/welcomebonuses.js`, `CLAUDE.md`)
* Offers now say "Worth about $533 after giving up $217 of rewards from your other cards" instead of "after $217 your other cards would have earned on it", and tracked bonuses match.

**Bonuses: track a card you already have** (`pages/welcomebonuses.js`, `CLAUDE.md`)
* An offer for a card in your Wallet keeps its Track it button, which becomes "Tracking" once it is tracked.
* Track a bonus starts with a "From your Wallet" list that fills in the card's minimum spend, months and linked YNAB account.

**Bonuses: whether each offer is reachable, with and without Chexy** (`pages/welcomebonuses.js`, `tools/card_spending.js`, `tests/card_spending.test.js`, `css/app.css`, `CLAUDE.md`)
* A "Through Chexy a month" box, filled in from your Chexy charges in YNAB, or type any amount.
* Each offer says whether your usual card spending reaches its minimum in time ("Without Chexy"), and if not, or if it is cheaper, how many Chexy payments it takes ("With Chexy").
* Each shows what the bonus is still worth after the rewards your other cards would have earned on that spending, such as the Momentum's 4% on what goes through Chexy.
* A bonus you are working towards says how many Chexy payments the rest is, and what it gives up.

**Wallet: Fee waived lined up, and no jump when linking an account** (`pages/mycards.js`, `css/app.css`, `CLAUDE.md`)
* Fee waived is a plain row with the card's other facts, its box where the values line up.
* Picking a card's YNAB account on a phone no longer throws you back up the page.

## 2026-11-16

**Wallet: offers that are easier to read** (`pages/mycards.js`, `css/app.css`, `data/cards.json`, `CLAUDE.md`)
* An open offer shows one short bullet per point, then where it runs as one short line ("At Loblaws, No Frills and 8 more") and the source in small print, instead of a paragraph.
* The Zwilling "2 knives for 20 stamps" window (until Nov 25) is its own offer, separate from collecting stamps (until Jan 13, redeem by Jan 27).
* The daily check writes offers the same way and keeps a promotion inside a longer program as its own offer.

**Card Rewards: a Points tab, and shorter tab names** (new `pages/cardpoints.js`, `pages/point_values.js`, `tools/points_calc.js`, `tests/points_calc.test.js`, `pages/mycards.js`, `main.js`, `store.js`, the card pages' wording, `css/app.css`, `CLAUDE.md`)
* New Points tab: your balances and what they are worth; "Is this a good use of points?" for a flight, hotel night or anything with a cash price (cents per point after taxes and fees, against your point value, and fairly counting what paying cash would earn); where Amex points are best sent (Aeroplan, Marriott Bonvoy or a statement credit); and PC Optimum bonus redemption tiers against your balance.
* Wallet keeps a one-line total with a link to Points.
* The card tabs are now Wallet, Best card, Spending, Points, Bonuses and Rankings.

**Card Rewards: points valued at a standard redemption** (`data/cards.json`, `pages/mycards.js`, `pages/cardrewards.js`, `pages/welcomebonuses.js`, `tools/welcome_bonuses.js`, tests, `CLAUDE.md`)
* Each kind of points now starts at what a normal redemption gives instead of the low end of estimates: Aeroplan 1.5 cents (a typical economy booking), Amex Membership Rewards 1 cent (1,000 points for $10), PC Optimum 0.1 cent (10,000 points for $10), Marriott Bonvoy 0.8 cent; Scene+, Avion, MBNA, TD and BMO are unchanged.
* Type your own under Point values on My cards if you do better (Shoppers bonus events, business-class flights) or worse.

**My cards: when the card list last changed, and a quieter update button** (`pages/mycards.js`, `tools/card_catalogue.js`, `tools/card_rewards.js`, `ui.js`, `css/app.css`, `data/cards.json`, `tests/card_feed.test.js`, `CLAUDE.md`)
* The line next to the update button now says when anything in the card list last changed ("Updated Nov 16"), not only the last full check of every card, which moves to its tooltip. Offers are checked daily, so the old date looked stale.
* Check for updates is a small refresh icon that spins while it checks and shows a green tick when done, instead of a text button that changed its words.

**Card Rewards: your real spending** (new `tools/card_spending.js`, new `pages/cardspending.js`, `pages/mycards.js`, `pages/cardrewards.js`, `pages/home_widgets.js`, `tools/card_rewards.js`, `main.js`, `store.js`, `css/app.css`, `tests/card_spending.test.js`, `CLAUDE.md`)
* Is each card worth its fee? Link a card on My cards to its YNAB account to see the last 12 months: what you spent on it, about how much it gave back, and whether that beats its annual fee.
* New For your spending tab: your yearly card spending by category, what your cards earn on it if each purchase goes on the best one, and which other cards would add the most a year after their fee.
* Which card to use no longer asks whether a linked card's cap is used up: it adds up this month's or year's spending from YNAB and shows it ("Cobalt: $625 of $2,500 this month").
* My cards works out what your points are worth: type in each balance and see its value at your point values, and in your preferred points.
* Past spending counts as charged in Canadian dollars (travel and hotels aside), so a card's CAD-only rate is no longer shaved for possible foreign charges (Cobalt's 5x showed as about 5.2%).
* "Where it earned" lists the biggest payees in "Everything else", to spot anything that belongs in a bonus category.
* A card's fee can be marked as waived for you (for example through a TD All-Inclusive bank account): it then counts as $0 in the yearly fees total, "worth it" and For your spending.
* Fixed: a card's own annual fee, interest and cash back payouts no longer count as spending. A yearly cash back payout had been read as a refund, which pushed a Scotia Momentum to 4.14% back, above its top rate. "Where it earned" now also says how much refunds took off.
* Fixed: rent paid through Chexy counts as a recurring bill payment (4% on a Scotia Momentum), not "everything else" at 1%.
* Two new Home widgets: Card offers (offers and events running or starting soon) and Best card (your top card for each kind of purchase you pick). Add them from Customize.

**Card Rewards: the latest card details on every open** (`tools/card_feed.js`, `pages/mycards.js`, `pages/cardrewards.js`, `pages/welcomebonuses.js`, `pages/cardtiers.js`, `tests/card_feed.test.js`, `CLAUDE.md`)
* Every card tab shows the copy saved on your device straight away, then checks for newer card details in the background and redraws if anything changed. Sign-up bonuses and Card rankings used to keep whatever was loaded first.
* A check is skipped if one ran in the last 5 minutes, so moving between the card tabs costs nothing.
* My cards no longer blinks while checking: the "Checked" line stays put, and Check for updates says "Updated" or "Up to date" for a moment instead.

## 2026-11-15

**Card Rewards: limited-time offers count in the ranking** (`tools/card_rewards.js`, `tools/card_catalogue.js`, `pages/cardrewards.js`, `data/cards.json`, `tests/card_rewards.test.js`, `CLAUDE.md`)
* An offer can now raise what a card earns while it runs, like this weekend's Shoppers event (20x the points for everyone, 25x with a PC Financial card). Between its dates the ranking uses the boosted rate where it beats the card's usual one, and the row says "Limited-time offer: ..., until ...". It drops off by itself when the offer ends.
* The Card Rewards check now runs every day at 6am Toronto time and searches more sites for events (RedFlagDeals, retailer email archives, Milesopedia, Rewards Canada and others), adding boosted rates when they can be confirmed.

**Every tab can be switched off, and a category can have its own split** (`main.js`, `store.js`, `pages/setup.js`, `pages/home_widgets.js`, `pages/shared.js`, `pages/categorize.js`, `tools/shared_expenses.js`, `css/app.css`, tests, `CLAUDE.md`)
* Settings lists every tab under its space, each with its own switch, plus a switch on each space for all of its tabs. Home and each of Reports' five tabs can now be switched off on their own.
* A space with every tab switched off disappears from the menu (sidebar, bottom bar and More). With Home off, the app opens on the first space still on.
* A Shared Expenses mapping can have its own split: type person 1's share in the new box (blank keeps the usual split from Settings). Shared Expenses and the shared split on To review both use it, and the mapping table shows each category's split.

**Import: PDF statements** (`pages/bank.js`, new `tools/pdf_text.js` and `tools/pdf_statement.js`, `tests/pdf_statement.test.js`, `CLAUDE.md`)
* Drop a PDF statement (credit card, chequing or savings) on Import and its transactions are read out, converted and shown in the preview, ready to save for YNAB. Everything happens in the page; nothing is uploaded.
* A small PDF reader written for the app (no outside code) pulls the text and its position on the page, so columns can be told apart.
* Card statements: purchases are money out; payments, refunds and anything marked CR or with a minus are money in. Foreign currency notes, reference numbers and totals are left out.
* Bank statements: the Withdrawals and Deposits columns decide the sign, a date printed once per day carries down, and every row is checked against the running balance.
* Years come from the statement period, so December purchases on a January statement land in the right year.
* Fixed on a real Scotiabank chequing statement: column headings that wrap over two lines are read properly (the balances had come out as the amounts), and a transaction's second line is kept, so the shop becomes the payee and "Point of sale purchase" goes in the memo.
* Fixed: reading a PDF no longer changes the columns saved for your CSV files. It had saved a "Memo" column, so CSVs without one (EQ Bank) failed with "Not found: Memo". A saved column the file does not have is now simply not used.
* The log gives the totals in and out to compare with the statement. A locked PDF asks you to Print > Save as PDF first; a scanned one cannot be read.

**Import: setup folded away** (`pages/bank.js`, `css/app.css`, `CLAUDE.md`)
* Convert and Save sit at the top of the card, always in view; the column mapping and payee rules fold away under "Columns and payee rules".
* The folded heading shows the mapping in one line ("Date: Date · Payee: Description · Amount: Amount · 2 payee rules"), so you can check it without opening it.
* It opens by itself when a file's columns could not be matched, and Convert says which column still needs picking.

**To review: easier to read** (`pages/categorize.js`, `css/app.css`, `CLAUDE.md`)
* Each transaction is now one clean row: payee and amount, then the date and card in small grey text, then the category with one short line saying why ("Your usual for restaurants (A&W) · 3 of 3").
* Rows you have ticked are highlighted, so you can see at a glance what Approve will save.
* No more status pills on every row, stat boxes or long hints: one summary line ("4 waiting · 4 need a category · 3 suggested") with a select-all box.
* The note box only shows when a transaction has a note or you press "Add note".
* Dates are short ("Nov 10"), and on a phone the category sits under the payee.

**To review: new shops, notes and splits** (`pages/categorize.js`, `tools/categorize.js`, `tools/merchants.js`, `css/app.css`, tests, `CLAUDE.md`)
* A shop you have never categorized now gets a category from what you use for that kind of shop: a new restaurant gets your usual restaurant category, a new gas station your gas one. It is ticked when you use that category for 80% of those shops (at least 3 times). Your history with the payee itself still comes first.
* Every row has a note box; a note is saved with the rest and undone with it.
* Split any transaction from the list: pick categories and amounts (with two parts, typing one fills the other), or use "Like last time" (Costco split 70/30 last time), "Half and half", or the shared split. A split can't be undone here; change it in YNAB if needed.
* The shared split comes straight from Settings (your two people and their share), with a "Shared split 65/35" link on every row: each person's part goes to their own version of the category (the same name in their group, or your Shared Expenses mapping when there is one).

**Less space under the title and tabs** (`css/app.css`, `CLAUDE.md`)
* Pages start about 60px higher on a computer: the title row is shorter when a row of tabs sits under it, the tabs are tighter, and the 30px gap left under the old page description (now behind Help) is gone.

**Card Rewards: offers and events moved to My cards** (`pages/mycards.js`, `pages/cardrewards.js`, `tools/my_cards.js`, `css/app.css`, `data/cards.json`, `CLAUDE.md`)
* Offers and events now sit near the top of My cards, under Add a card, one short line each with its dates; tap one for the details.
* Which card to use no longer lists them at the bottom; its "Offer" tag on a card now opens that offer on My cards.
* The Avion to Avios offer's text is shorter.

**Card Rewards: Loblaw stamps event** (`data/cards.json`)
* Added the Zwilling knife Collect and Save stamps promo (Nov 12 to 25, PC Optimum app) as an event anyone can join, tagged "Offer here" at Loblaw grocery stores. The twice-weekly check now also looks for PC Optimum app promotions at Loblaw stores.

## 2026-11-11

**Sign-up bonuses: deadlines on every offer** (`pages/welcomebonuses.js`, `tools/welcome_bonuses.js`, `ui.js`, `css/app.css`, `data/cards.json`, tests, `CLAUDE.md`)
* Every offer now says when it ends: "Apply by Nov 25, 2026 (14 days left)", with a red "Ends in n days" tag in the last two weeks, or "No end date announced, so it can change at any time" when the bank gives none.
* The same line says how long you then have to spend: "Then spend $5,000 within 6 months of opening."
* Card names in the list are shown in full instead of being cut off.
* BMO eclipse Visa Infinite Privilege's offer is removed: the old one ended October 31, and the new one (up to 200,000 points, to October 31, 2027) has not published its spending steps.

**Card Rewards: every card re-checked in detail** (`data/cards.json`)
* All 28 cards were checked one by one against current Canadian sources, including which categories each rate covers and every cap. A figure was changed only where the bank says so or two current sources agree.
* TD Cash Back Visa Infinite also earns 3% on public transit (TD's own welcome guide); recurring bills share one $15,000 bucket with streaming and digital media.
* TD First Class Travel: the 6x categories (groceries, restaurants, public transit) share one $25,000 yearly cap, and the 4x categories (bills, streaming, digital gaming and media) share another.
* CIBC Dividend Visa Infinite: 4% stops at $20,000 a year of gas, EV and grocery purchases.
* PC World Elite: at Shoppers only the card's own 30 points per $1 are counted; the advertised 45 includes the 15 every PC Optimum member earns with any card.
* TD Aeroplan Visa Infinite's $80,000 cap is now confirmed by TD's terms, and CIBC's by its own calculator.
* New 2027 perks: 15% fewer points on Air Canada reward flights for every Aeroplan card, and Air Canada Wallet credits (up to $50 a year on the Amex Aeroplan and TD Aeroplan Visa Infinite, up to $100 on the Reserve and TD Privilege).
* Card rankings lines updated to match (PC World Elite, TD Cash Back, CIBC Dividend, MBNA).

**Card Rewards: every bonus category** (`tools/card_catalogue.js`, `tools/card_rewards.js`, `tools/merchants.js`, `pages/cardrewards.js`, `pages/mycards.js`, `data/cards.json`, tests, `CLAUDE.md`)
* New categories: Parking, Apps games and digital media, Gyms spas and wellness, Hotels (travel is now Flights and other travel), Home improvement, and Furniture. Recurring bills now mention utilities.
* Fixed: BMO eclipse Visa Infinite Privilege's 5x health and wellness is spas, massage, gyms, golf and recreation, and no longer drugstores, since BMO's November 2 refresh. Go Place and other spas now earn 5x on it.
* MBNA Rewards World Elite's 5x and TD Cash Back's 3% now count apps, games and digital media.
* Tangerine now offers all 13 of its choices, including hotels, home improvement, furniture, fitness, e-games and foreign currency, and its transit choice covers parking.
* New shops to search: hotel brands, Home Depot, Rona, IKEA and other furniture stores, parking operators, gyms, Nordic spas (Go Place, Scandinave, Nordik, Thermea and more) and game and app stores.
* Hotels never ask about Air Canada.

**Which card to use: the best cards you don't have** (`pages/cardrewards.js`, `tools/card_rewards.js`, `store.js`, `css/app.css`, tests, `CLAUDE.md`)
* A "Show the best cards you don't have" switch under the results lists the top 5 cards from the card list that you don't hold, for the same shop or category, with their % back, network and annual fee, and "Beats yours" when one earns more than your best card there.
* It uses the answers you already gave (a Loblaw store still leaves out Amex), and counts caps as unused, since a new card starts fresh. Annual fees are not taken off. The switch is remembered.

## 2026-11-09

**My cards: every card's perks** (`data/cards.json`, `tools/card_rewards.js`, `tools/card_catalogue.js`, `tools/my_cards.js`, `pages/mycards.js`, `css/app.css`, tests, `CLAUDE.md`)
* Each card on My cards has a folded-away Perks list, grouped into Travel (free checked bags, lounges, travel credits, points transfers), Insurance and Everyday (roadside help, gas savings, concierge and the like), with a reminder that insurance has conditions.
* Filled in for all 28 cards from current Canadian sources. Where sources disagreed on an amount, the perk is listed without the number rather than guessed.

## 2026-11-08

**Card Rewards: card types spelled out** (`tools/card_rewards.js`, `data/cards.json`, tests, `CLAUDE.md`)
* Card names no longer shorten "Visa Infinite" to "VI", "Visa Infinite Privilege" to "VIP" or "World Elite" to "WE", everywhere cards are named. On My cards the longer names wrap to a second line instead of being cut off.

**My cards: a more compact Add a card** (`pages/mycards.js`, `css/app.css`)
* The card picker and Add sit on one line, with Add one by hand, the date the details were checked and Check for updates as small links under it. The help line about missing cards is gone.

**Card Rewards: more compact inputs** (`pages/mycards.js`, `pages/cardrewards.js`, `pages/welcomebonuses.js`, `css/app.css`)
* My cards: Preferred points and Point values are one row, with the explanation only once you pick points.
* Which card to use: less space between Shop, Category and Amount.
* Sign-up bonuses: the four filters lose their labels (each already says "Any network" and so on), and Track a bonus and Track it are normal-sized buttons instead of full width on a phone.

**My cards: Add a card stays at the top** (`pages/mycards.js`)
* Adding a card no longer jumps to the bottom of the page once you have cards.

**Card Rewards: a My cards page, and clearer tab names** (`pages/mycards.js`, `tools/my_cards.js`, `pages/cardrewards.js`, `pages/welcomebonuses.js`, `pages/cardtiers.js`, `tools/card_rewards.js`, `tools/card_catalogue.js`, `data/cards.json`, `main.js`, `store.js`, `css/app.css`, tests, `CLAUDE.md`)
* New first tab, My cards, where you add, set up and remove your cards. Each card shows a drawn picture of the card, its annual fee, any announced fee increase, the foreign currency fee, what its points are worth, and what it earns on each kind of purchase as a % back. A summary at the top adds up your yearly fees, now and after the coming increases.
* Opening Cards always lands on My cards.
* Adding cards, Preferred points and Point values moved here from the old Best card page, which now just points to My cards. Every other tab uses the same list of cards.
* Cards added by hand can now have an annual fee and a colour.
* The tabs are renamed My cards, Which card to use, Sign-up bonuses and Card rankings.
* Card details can now carry an announced fee change, filled in for the Amex, TD and CIBC Aeroplan cards whose fees rise in January 2027.

**Card Rewards: every card re-checked, and the no-fee SimplyCash added** (`data/cards.json`)
* Every card was checked against current Canadian sources. Fixed: SimplyCash Preferred's 4% on groceries stops at $30,000 a year (gas has no cap); BMO eclipse Visa Infinite caps are per category ($6,000 for dining and for groceries, $20,000 for gas and for transit), not $50,000 together; BMO eclipse Privilege now has its per-category caps; TD First Class also earns 6x on transit and 4x on streaming, with $25,000 caps per category; TD Cash Back also earns 3% on EV charging and streaming.
* Added the no-fee SimplyCash Card from American Express (2% on gas and groceries, groceries up to $15,000 a year, 1.25% on everything else). The app only had the SimplyCash Preferred.
* Upcoming fee rises are noted: Amex Aeroplan $120 to $150 and Aeroplan Reserve $599 to $799 (from January 12, 2027), CIBC Aeroplan Visa Infinite $139 to $159, and the TD and CIBC Aeroplan Privilege cards $599 to $699.
* Tier list lines corrected to match: Shoppers and Esso do take Amex, so the PC World Elite line no longer says otherwise.

**Card Rewards: the Tier list shows each card's network** (`pages/cardtiers.js`, `CLAUDE.md`)
* Each card's line now starts with Visa, Mastercard or Amex, before its fee and points, since that decides where it is taken.

**Card Rewards: one check twice a week, tier list included** (`tools/card_catalogue.js`, `tools/card_tiers.js`, `pages/cardtiers.js`, `CLAUDE.md`)
* The two scheduled checks are now one, running Wednesdays and Saturdays. Each run covers card details, welcome offers, events (so a Shoppers event announced late in the week is still caught) and the Tier list.
* The Tier list is reviewed on each run and a card only moves for a clear reason, like changed rates or fees or a clear shift in what Reddit recommends. Your own moves in the app stay on your device.

**Card Rewards: a Tier list tab** (`pages/cardtiers.js`, `tools/card_tiers.js`, `tools/card_catalogue.js`, `tools/card_rewards.js`, `data/cards.json`, `main.js`, `store.js`, `css/app.css`, tests, `CLAUDE.md`)
* A third tab under Card Rewards ranks every card in the list from S (top picks: Amex Cobalt, Rogers Red World Elite, PC World Elite) down to D (usually skip), with one line on what each is good for, its fee and its points. Cards you have are marked.
* The ranking is based on long-running Reddit advice from r/PersonalFinanceCanada and r/churningcanada, checked against Canadian review sites.
* Edit lets you move any card to another tier or off the list on your own device; moved cards are marked, and Reset puts everything back.

**Card Rewards: the card list uses short names** (`pages/cardrewards.js`)
* "Choose a card to add" now lists cards by the same short names as the results ("Amex Gold Rewards", "Amex Platinum"), in order within each bank. The full name put "The Platinum Card from American Express" at the bottom of the Amex group, where it was easy to miss.

## 2026-11-06

**Card Rewards: Shoppers events for everyone, and a mid-week event check** (`tools/card_rewards.js`, `tools/card_catalogue.js`, tests, `CLAUDE.md`)
* An event anyone can join without one of the cards, like a Shoppers PC Optimum event, now shows in Offers and events whatever cards you hold, and still tags a PC card if you have one.
* A second check runs every Saturday, looking only for new events in the next two weeks, so short Shoppers events announced late in the week are not missed between the Wednesday updates. It only publishes and notifies when it finds something.

**Card Rewards: eight more cards, and filters for welcome offers** (`data/cards.json`, `tools/card_rewards.js`, `tools/merchants.js`, `tools/welcome_bonuses.js`, `pages/welcomebonuses.js`, `css/app.css`, tests, `CLAUDE.md`)
* New cards: Amex Platinum, Amex Aeroplan Reserve, TD Aeroplan Visa Infinite Privilege, CIBC Aeroplan Visa Infinite Privilege, Scotiabank Platinum Amex, Marriott Bonvoy Amex, MBNA Rewards World Elite and BMO eclipse Visa Infinite Privilege. They show up in Best card's card list and, where they have a confirmed offer, in Welcome bonuses. Marriott Bonvoy and MBNA points are new point types, valued cautiously.
* Welcome offers added for Amex Gold Rewards (60,000 points), Amex Platinum, Amex Aeroplan Reserve, Marriott Bonvoy Amex and BMO eclipse Visa Infinite Privilege.
* Booking a Marriott hotel directly is now an answer, so the Marriott Bonvoy card's 5x is counted there.
* Welcome bonuses can be narrowed by points, network, issuer and fee (no fee, free first year, under $200, $200 or more), remembered between visits.

## 2026-11-05

**Welcome Bonuses: three more offers** (`data/cards.json`)
* Added the current welcome offers for the SimplyCash Preferred ($250 cash back), TD Cash Back Visa Infinite ($350 cash back, first year free) and American Express Aeroplan Card (45,000 points), each confirmed by at least two sources. The rest of the cards' offers have ended (Scotia Passport and Momentum on November 1, Tangerine in September), have none (CIBC Costco), or the sources disagree (Amex Gold Rewards, CIBC Aeroplan and Dividend, BMO eclipse, TD First Class, Rogers Red).

**Card Rewards: new card details show up straight after a deploy** (`tools/card_feed.js`, `sw.js`, `CLAUDE.md`)
* GitHub's servers kept serving the old card details for up to 10 minutes after an update, so the page still said "checked Oct 31". The download now gets past that copy, so Check for updates always gets the latest file.

**Card Rewards: welcome offers filled in, answers folded, fewer questions** (`data/cards.json`, `pages/cardrewards.js`, `pages/welcomebonuses.js`, `store.js`, `css/app.css`, `CLAUDE.md`)
* Card details checked today, with current welcome offers for the Amex Cobalt, TD Aeroplan Visa Infinite, Scotiabank Gold Amex, RBC Avion Visa Infinite, BMO CashBack World Elite and PC World Elite (only where at least two sources agree). Other cards' offers could not be confirmed, so they are left out for now.
* Your answers fold into one "Answers (n)" line under the questions, opened with a tap.
* With no shop picked, Card Rewards no longer asks whether the place takes Amex; picking the shop settles it.
* Welcome bonuses: dismiss an offer you are not interested in with its x, and bring it back from "Show dismissed offers".

**Welcome Bonuses: a new tool under Card Rewards** (`pages/welcomebonuses.js`, `tools/welcome_bonuses.js`, `tools/card_catalogue.js`, `tools/card_rewards.js`, `main.js`, `store.js`, `css/app.css`, tests, `CLAUDE.md`)
* Card Rewards now has two tabs: Best card and Welcome bonuses.
* Offers lists each card's current sign-up bonus, best first-year value first: the bonus at the same cautious point values as Card Rewards, less the first year's fee, with how much you have to spend and how fast, when the offer ends and where it came from. Cards you already have are hidden unless you untick "Hide cards you have".
* Working towards tracks a bonus you are chasing: how much is spent, how much is left, the deadline, about how much a day that is, whether you are on track, and what putting the rest through Chexy for rent would cost (1.75%). Pick the card's account from YNAB and the spending is added up for you, or type it in.
* The weekly card update now looks up current welcome offers too.

**Card Rewards: "Not sure" on a cap question is remembered too** (`tools/card_rewards.js`, `pages/cardrewards.js`, tests, `CLAUDE.md`)
* Answering "Not sure" to a spending-cap question ("This year, have you already put $80,000...?") is now kept until the end of that month or year, like a yes or no, so it stops coming back every visit. Its chip's x asks it again.

**Card Rewards: medals, short labels, no category until you pick one** (`pages/cardrewards.js`, `css/app.css`, `store.js`, `CLAUDE.md`)
* The top three are medals now: a gold, silver or bronze disc with ribbon tails, with the row edged and tinted to match. The medal, the percent and the card name now share one centre line in every row (measured, on phone and desktop), and every row's content starts at the same place.
* Fields have short names: Shop, Category and Amount (and Name, Category and Amex when adding a shop).
* Category starts empty ("Choose one...") each time instead of on Groceries, so nothing is ranked until you pick a shop or a category. Clearing the shop clears its category too. A phone that puts back the last choice on refresh is now overruled, so it stays empty.

**Card Rewards: one numbered list, questions with the shop** (`pages/cardrewards.js`, `css/app.css`, `CLAUDE.md`)
* The questions ("Which grocery store?", "Does it take Amex?"), how sure it is and your answers now sit in the same box as "Where are you shopping?", where the shop is chosen.
* The separate "Best card" box is gone, since it repeated the top of the list. The list is numbered best first, with the top three tinted gold, silver and bronze, and headed "Your cards at Loblaws" (or "for groceries"). A card that is not accepted there gets no number.
* A shop with an offer shows "Offer here" next to the list's heading.

**Card Rewards: offers and events** (`data/cards.json`, `tools/card_catalogue.js`, `tools/card_rewards.js`, `pages/cardrewards.js`, `css/app.css`, tests, `CLAUDE.md`)
* A new "Offers and events" section below your cards lists special events and limited-time offers for the cards and points you hold, such as a Shoppers bonus redemption event or an Amex transfer bonus, each with its dates ("Until Nov 9" or "Starts Nov 27") and where it came from. Events starting within 30 days show too.
* A card with an offer gets a small "Offer" tag in the list, and a shop with one gets "Offer at <shop>" next to the best card. Tapping the tag scrolls down to the offer and highlights it.
* The card update now runs every week instead of every month, so short events (Shoppers announces them only days ahead) are not missed, and it looks for these too, keeps only ones with confirmed dates from the bank or a named Canadian source, and drops them once they end. Welcome bonuses and personal Amex Offers are left out.

**Card Rewards: every answer at a shop is saved for that shop** (`pages/cardrewards.js`, `store.js`, `CLAUDE.md`)
* Anything you answer at a shop (whether it takes Amex, the currency, which store) is now saved for that shop and filled in the next time you pick it, not only the Amex answer. "Not sure" is never saved. Answers already saved for Amex carry over.
* Each saved answer's chip says "saved for <shop>"; its x forgets that one. Start over forgets everything saved for that shop and goes back to what the shop itself settles.

**Card Rewards: shops say what they already settle** (`tools/merchants.js`, `pages/cardrewards.js`, `css/app.css`, tests, `CLAUDE.md`)
* Esso, Mobil, Petro-Canada, Shell, Husky, Ultramar and Irving are now marked as taking Amex (Canadian sources agree the big chains do), so Esso no longer says "92% sure" and asks about it.
* What a shop fills in is shown under the answer as "Known for Esso: Charged in CAD, Takes Amex", greyed out since you did not answer it. It used to be hidden, so it looked as if the page did not know.

**Card Rewards: cash back reads the same way as points** (`pages/cardrewards.js`, `CLAUDE.md`)
* A cash back card's lines now follow the points cards' order: first what it earns per $1 ("1.5% cash back = 1.5¢ per $1"), then what the amount earns ("$2.25 cash back"). It used to say just "Cash back", then "$2.25 back on $150.00", which read backwards next to "225 points, worth $2.48".

**Card Rewards: PC Optimum valued at 0.14 cents** (`data/cards.json`, tests, `CLAUDE.md`)
* PC Optimum points are now worth 0.14 cents each (about $14 per 10,000 points), assuming they are saved for a Shoppers bonus redemption event, instead of the flat $10. The PC World Elite now shows about 4.2% back at Loblaw stores and 6.3% at Shoppers. You can still set your own value under Point values.

**Card Rewards remembers which shops take Amex** (`pages/cardrewards.js`, `tools/merchants.js`, `store.js`, tests, `CLAUDE.md`)
* Answering "Does this place take American Express?" at a shop saves the answer for that shop, so it is filled in (and not asked) the next time you pick it. The chip reads "No Amex, saved for Swiss Chalet"; its x forgets it.
* A shop that is not in the list can be added with an "Add" button under the search (name, what you buy there, and whether it takes Amex). Nothing is added just by typing, so nothing gets added by accident. Added shops show up in the search like any other, and "Remove it" takes one out.

**Card Rewards: cautious point values** (`data/cards.json`, `pages/cardrewards.js`, `tools/card_catalogue.js`, tests, `CLAUDE.md`)
* Aeroplan and Amex Membership Rewards points are now valued at 1.1 cents, the low end of published estimates for an economy flight, instead of 2 cents. The Cobalt on groceries and restaurants now shows 5.5% back, not 10%; the TD Aeroplan about 1.65%. Scene+, Avion, BMO, TD and PC Optimum were already at the low end.
* The page says these are cautious values, and Point values explains that business-class flights can be worth about twice as much, and gift cards less. You can still set your own.
* Card details now refresh each time you open Card Rewards (at most every 5 minutes), instead of once a day, so a correction like this one shows up straight away. Offline, the last copy is still used.

**Enter on a phone no longer jumps down the page** (`main.js`, `pages/cardrewards.js`, `CLAUDE.md`)
* On a phone, Enter (or Go/Send) in a field outside a form acted as "Next" and moved to the next field, which on Card Rewards was the "Choose a card to add" list at the bottom, scrolling the page there. Now Enter in a field that is not part of a form just closes the keyboard, everywhere in the app.
* In Card Rewards' shop search, Enter picks the top match (or closes the keyboard if nothing matches), and the Amount keyboard shows "Done".

## 2026-11-01

**Card Rewards: Loblaw stores don't take Amex** (`tools/card_rewards.js`, `tools/merchants.js`, tests, `CLAUDE.md`)
* Superstore, No Frills, Loblaws, Zehrs, Fortinos, Provigo, Maxi, Valu-mart, Your Independent Grocer and T&T now count Amex cards as not accepted, so they no longer show the Cobalt's 5x there. Shoppers Drug Mart still takes Amex.

**Reports by person, matching Home** (`tools/ownership.js`, `pages/report_recurring.js`, `pages/report_cash_flow.js`, `pages/report_kit.js`, `pages/home.js`, `pages/home_widgets.js`, `app.css`, `tests/ownership.test.js`, `CLAUDE.md`)
* The Recurring and Cash flow reports now have a Whose choice, shared with Budget vs actual and Trends. Home and Reports use the same rules, so their numbers agree.
* A split charge is shared out between people on the Recurring report ("50% of $200.00"). One person's Cash flow shows spending only, since income is not split by person.
* Opening a report from a Home widget or alert takes Home's Whose with it, so you land on the same figure the widget showed.
* Fixed: Home's Cash flow widget counted money moved to investments as Shared spending. It now counts as saved, as it does for Everyone.

**Leave recurring charges out** (`tools/recurring.js`, `pages/recurring_exclude.js`, `pages/report_recurring.js`, `pages/home_widgets.js`, `pages/home.js`, `store.js`, `app.css`, `tests/recurring.test.js`, `CLAUDE.md`)
* Leave whole categories (like Investing) or single charges out of the Recurring report, Home's Subscriptions and its price and new-charge alerts. Set it from the Recurring report or the Subscriptions widget's settings; both share one list. A charge stays left out if its price changes, and can be brought back.
* Upcoming bills and the cash forecast still count everything, since the money still leaves the account.

**Removed** (`pref.png`)
* A stray screenshot committed by accident is no longer published with the site.

**Fewer places to go: tools grouped into spaces** (`main.js`, `index.html`, `ui.js`, `app.css`, `pages/report_tabs.js`, `pages/setup.js`, every page's "Setup" wording, `CLAUDE.md`)
* The 14 tools now live in six spaces: Home, Budget, Transactions, Reports, Together and Card Rewards. Each space shows its tools as a row of tabs under the title (Budget: This month, My plan, Auto Assign, Ready to Assign; Reports: its five reports plus Upcoming bills and Export).
* On a phone or tablet the menu is a bar along the bottom with Home, Budget, Activity, Cards and More; More opens a sheet with Reports, Together and Settings. The old menu that filled the top of the screen is gone.
* A space opens on the tab you last used there. Old links and bookmarks still go to the right place.
* Setup is now called Settings.

**Card Rewards: remembers your cap answers** (`pages/cardrewards.js`, `tools/card_rewards.js`, `store.js`, tests, `CLAUDE.md`)
* Answering "have you already put $25,000 on your Momentum this year?" is now remembered until Dec 31 (a monthly cap until the end of the month), on every shop, instead of being asked again each visit.
* It shows as "Scotia Momentum VI past cap, until Dec 31"; tap its x to change it. "Not sure" is not remembered, and Start over keeps these.

**Card Rewards: one simple ranking** (`pages/cardrewards.js`, `tools/card_rewards.js`, `store.js`, `app.css`, tests, `CLAUDE.md`)
* Every card is now ranked the same way: by what you get back, as a percent, best first, in one list. The Rank by Points switch and the group-by-type option are gone: ranking by raw points could put a card worth 1% above one worth 3%.
* Each card still shows its points underneath, with the working ("1.5x Aeroplan × 2¢ = 3¢ per $1").
* A card past a spending cap you said is used up now says so ("Past its $25,000 yearly cap, so 1% instead of 4%"), and one card's cap no longer makes another card look unsure.
* Point values moved down next to Preferred points, so the top of the page is just the shop, what you are buying and the amount.

**Refresh always shows the latest version** (`sw.js`, `CLAUDE.md`)
* After a push, a refresh could keep showing the old site for up to 10 minutes, because the browser reused its saved copy. The site now checks for a newer copy on every load (cheap when nothing changed) and still opens offline.

**Card Rewards: says what it is still unsure about** (`pages/cardrewards.js`, `tools/card_rewards.js`, `tools/merchants.js`, `app.css`, tests, `CLAUDE.md`)
* Once it is sure enough it now says what is left ("Still open: have you already put $80,000 on your TD Aeroplan VI this year?") with an "Answer it" button to get closer to 100%, instead of a bare "90% sure".
* No more vague "Could be 1% to 4%" when the only doubt is a spending cap; the cap already has its own line.
* A shop picked from the search counts as Canadian dollars, and the answers it fills in no longer show as chips.

**Card Rewards: search by shop** (`pages/cardrewards.js`, `tools/merchants.js`, `app.css`, `tests/merchants.test.js`, `CLAUDE.md`)
* A "Where are you shopping?" search at the top: type a few letters ("dolla", "costco", "timmies", "sdm") and tap the shop, or press Enter for the top match. About 120 common Canadian shops, nicknames included.
* Picking a shop sets what you are buying and answers what the shop already settles (which grocery chain, which gas station, Air Canada or not, Costco only taking Mastercard), so those questions are skipped. Dollar stores and Walmart count as everything else, the way card networks code them.

**Card Rewards: preferred points** (`pages/cardrewards.js`, `tools/card_rewards.js`, `tools/card_catalogue.js`, `data/cards.json`, `store.js`, `app.css`, tests, `CLAUDE.md`)
* A Preferred points picker at the bottom of the page. Pick the points you collect (say Aeroplan) and any card whose points can be moved into them counts as them, at the transfer rate and their value: Amex Membership Rewards moves to Aeroplan 1 to 1, so the Cobalt shows as 5x Aeroplan.
* Preferred cards are listed first; the answer at the top is still the best card overall, so it never hides a better deal elsewhere.
* Transfer rates live in the card data, so the monthly check keeps them current.

**Card Rewards: value % explained** (`pages/cardrewards.js`, `app.css`, `CLAUDE.md`)
* Ranking by value, each card's percentage now says "back" under it and shows the working on its own line: "5x Amex Membership Rewards × 2¢ = 10¢ per $1", with what the amount earns on the line below ("600 points, worth $12.00").

**Card Rewards: dollar values, one list or grouped, phone layout** (`pages/cardrewards.js`, `tools/card_rewards.js`, `tools/card_catalogue.js`, `data/cards.json`, `store.js`, `app.css`, tests, `README.md`, `CLAUDE.md`)
* Points now have a dollar value: rank by Value (the default) or Points. Each kind of point has a typical value in cents (Aeroplan and Membership Rewards 2c, Scene+ and Avion 1c, BMO 0.67c, TD 0.5c, PC Optimum 0.1c) that you can change under Point values. Each card shows what it is worth as a percent of the purchase and, with an amount, in dollars, next to its points.
* "Group by type of points" can be switched off for one list of every card, best first. How sure, and the questions asked, follow whichever view is on.
* Phone: text boxes and dropdowns are 16px across the whole app, so iPhones no longer zoom in when you tap one. On Card Rewards the amount sits beside what you are buying, the Rank by switch fills the row, and small buttons and chips are bigger to tap.

**Card Rewards: layout and wording pass** (`pages/cardrewards.js`, `tools/card_rewards.js`, `app.css`, `tests/card_rewards.test.js`, `CLAUDE.md`)
* Card names are shortened ("American Express Aeroplan Card" reads "Amex Aeroplan") and cut off on one line everywhere, so a long name no longer pushes Details and remove onto a line of their own. The full name is on hover and in Details; a card you typed in keeps your own name.
* The answer comes first: one card at the top shows the card earning the most points, how sure it is, and the next question, instead of the question pushing the answer below the fold on a phone. It now says "Most points" rather than "Best card", since points are compared raw across programs.
* Your answers show as short chips that make sense on their own ("Takes Amex", "Loblaw store", "Amex Cobalt under cap") instead of a bare "Yes".
* Smaller fixes: with no cards yet, Your cards comes first; the card list starts on "Choose a card to add..." so Add cannot add one by accident; "Best" only shows in a group with more than one card; "Not sure" and "Check for updates" are quiet text buttons; each card's detail line is one short line ("Visa · Aeroplan · $139/yr"); the sure meter is announced to screen readers.

## 2026-10-31

**Card Rewards** (`pages/cardrewards.js`, `tools/card_rewards.js`, `tools/card_catalogue.js`, `main.js`, `store.js`, `app.css`, `tools/card_feed.js`, `data/cards.json`, `tests/card_rewards.test.js`, `tests/card_feed.test.js`, `tests/privacy.test.js`, `.github/workflows/pages.yml`, `README.md`, `web/README.md`, `CLAUDE.md`)
* New tool under Tools: add the credit cards you carry, pick what you are buying (groceries, gas, dining, travel and more) and an optional amount, and see your cards ranked by points earned, grouped by point type (Membership Rewards, Aeroplan, Scene+, cash back...). Points are compared as they are, not converted to dollars.
* Asks follow-up questions until it is at least 90% sure: which store (Costco only takes Mastercard, Walmart does not count as groceries), which gas station, how you are booking travel, the currency, whether the place takes Amex, and whether a card's bonus cap is already used up. "Not sure" is always an answer, and any answer can be taken back.
* 19 Canadian cards built in, with earn rates, caps, fees and where the figures came from. Cards with choices (Tangerine's 2% categories, Rogers customers) are set up once on the card. Any other card can be added by hand.
* Card details are data (`data/cards.json`, `tools/card_feed.js`), pulled like an exchange rate feed: the app downloads them from the site at most once a day, keeps the last good copy on the device, uses it offline, and never uses a download that fails validation. "Check for updates" forces it.
* A scheduled Claude task re-checks every card once a month and commits only the data file to a separate `card-data` branch, never `main`. The deploy (`.github/workflows/pages.yml`) now also runs daily, pulls that file in, tests it, and publishes it. No API key, nothing sent anywhere but YNAB, and nothing read from your budget.

## 2026-10-16

**Home: a dashboard of widgets you choose** (`pages/home.js`, `pages/home_widgets.js`, `pages/home_charts.js`, `tools/home_layout.js`, `tools/chart_data.js`, `tools/dashboard.js`, `tools/forecast.js`, `pages/categorize.js`, `main.js`, `store.js`, `ui.js`, `app.css`, tests, `CLAUDE.md`)
* Home is now widgets. Press Customize to add, remove, resize (small, medium, large), drag or move them, and open each one's settings (its own title, plus options like which accounts, how far ahead, or which categories). Changes save as you go, and a phone keeps a layout of its own.
* A bigger widget shows more, not the same thing stretched: small is one number (tap it to open its page), medium adds a short list or chart, large the full detail.
* Widgets: Ready to Assign, Overspent, To review, Subscriptions, Spending chart, Needs attention, Upcoming bills, Cash forecast, Spending this month, Cash flow, Accounts, Settle up and Tool links.
* Spending chart: month by month for the categories or groups you pick, one colour each or combined. Add as many as you like. "All spending" and each group are select-all boxes.
* Cash forecast is a line chart of each account's balance over the next 30 days, and Cash flow a chart of income against spending.
* Tool links replaces the old tool cards: pick which tools to link, and add more than one to group them.
* Whose: one choice (Everyone, either person, Shared) changes every widget. Ready to Assign shows the whole budget and says so, Cash flow shows that person's spending only, and Settle up is always both people. Split transactions are shared out between people.

**Upcoming Bills** (`pages/upcoming.js`, `tools/forecast.js`, `tools/recurring.js`, `state.js`, `api.js`, tests)
* What is due in the next 2 weeks to 60 days, from YNAB's scheduled transactions plus regular bills and pay spotted in your history, and whether each chequing, savings or cash account covers it.

**Categorize** (`pages/categorize.js`, `tools/categorize.js`, `api.js`, tests)
* Transactions with no category or not approved yet, with a category suggested from how you have categorized that payee before. Approve in bulk, with undo.
* Leaves out off-budget accounts, and never fills in a category it cannot show you (like Ready to Assign).

**Phone app and moving settings** (`manifest.webmanifest`, `sw.js`, `assets/`, `index.html`, `serve.js`, `pages/setup.js`, `tools/settings_code.js`, tests)
* Add the site to your phone's home screen and it opens like an app. The last copy opens offline. No budget data is stored for this.
* Setup: Send to / Receive from another device moves your settings with a code you paste, no file needed. Never includes your token.

**Smaller changes** (`ui.js`, `pages/splitsheet.js`, `pages/rtatracker.js`, `main.js`, `tools/sort.js`, `tools/recurring.js`, `tools/split_sheet.js`, `pages/setup.js`, tests)
* Click a column heading to sort Bill Splitting's Preview and RTA Tracker's month view, either way.
* Bank Import, Categorize and Duplicates sit together under "Tools" in the sidebar.
* Recurring detection finds income too, including twice-a-month pay, and no longer flags a bill that creeps up slowly as a price increase.

**Fixes** (`ui.js`, `pages/splitsheet.js`, `tools/split_sheet.js`, `pages/setup.js`, tests)
* Bill Splitting's column filter lists scroll again.
* Category dropdowns on Categorize and Shared Expenses are no longer hidden inside the table, and stay open on a phone when the keyboard comes up.
* Bill Splitting: a person whose tag is S or C no longer gets every shared expense billed to them - their code shows as P1 or P2 instead.
* Setup's explanation of how the account tag decides whose expense it is now matches what the app does.

## 2026-10-12 (night)

**Reports: four new tabs** (`pages/reports.js`, `pages/report_tabs.js`, `pages/report_budget_actual.js`, `pages/report_trends.js`, `pages/report_recurring.js`, `pages/report_cash_flow.js`, `pages/report_kit.js`, `tools/budget_actual.js`, `tools/trends.js`, `tools/recurring.js`, `tools/cash_flow.js`, `main.js`, `app.css`, tests, `CLAUDE.md`)
* The original report is now the first tab, "Spending & saving", unchanged. Four more sit beside it.
* Budget vs actual: which categories usually need more than they get (with a suggested amount), which usually get more than they need, which are saving up on purpose, over the last 3, 6 or 12 months. Plus "this month so far": anything on pace to run out, compared with what you had usually spent by the same day of the month.
* Trends: every category's last 12 months as a small bar chart, and the biggest changes - the last 3 months against the 9 before them.
* Recurring: subscriptions and bills found from your history, with how often, yearly cost, next expected date, and flags for a price increase, a new one, or one that seems to have stopped.
* Cash flow: income against spending each month, what was left over, and the savings rate. Money moved to investments counts as saved, not spent.

**YNAB Budget: a category's full history** (`pages/budget.js`, `pages/category_history_dialog.js`, `tools/category_history.js`, `app.css`, tests, `CLAUDE.md`)
* Click any category name (in the table or "Needs attention") to see every transaction in it, grouped by month, newest first: each month's total with a bar against your biggest month, this month's figure, a 12-month average, your biggest month, and a search on payee or memo. Split transactions count only their part in that category. The same view opens from Budget vs actual and Trends.

## 2026-10-12 (evening)

**Bill Splitting: see whether each settle up was paid** (`pages/splitsheet.js`, `tools/split_sheet.js`, `store.js`, `app.css`, `tests/splitsheet.test.js`, `CLAUDE.md`)
* Each cycle's settle up now shows its status. "Paid" (green) when there is a payment between the two of you for exactly the settle up amount, within 45 days after the cycle closes - a transfer from the payer's own account to the other person's, or an e-transfer naming them. "Check $X" (amber) when there is a payment between you for a different amount. "Cycle open" or "Match payment" otherwise.
* Click any status to pick the payment yourself, mark it paid outside YNAB with an amount, mark it not paid yet (overrules a wrong automatic match), or go back to automatic. A payment that differs from the settle up shows "$X short" or "$X over".
* The total row shows what is still owed once payments are taken off, or "All settled up".
* The To month always opens on the current month.

**RTA Tracker: fixes** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* Rebuild from history stops at the current month instead of also rebuilding and auditing months that have not happened yet. Money already assigned to future months still counts against this month's Ready to Assign, as YNAB counts it.
* Assignment dates in the line-by-line view were a day ahead for anything assigned in the evening - they were read in UTC. Now local time, which also fixes their order against income.

**RTA Tracker: additions** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* Income that is still unapproved and dated 3 or more days back is flagged "Likely backdated", in "What moved it" and on its line. It stays on its own date - YNAB does not say when a transaction actually arrived.
* Money moved back out of a category reads "Moved back to Ready to Assign from <category>" instead of just the category name.
* The Audit card only lists months where Ready to Assign went negative, and is hidden if it never did.

**RTA Tracker: snapshots and "By person" removed** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `state.js`, `api.js`, `main.js`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* Gone: "Snapshot now", the latest-snapshot card, the History table, the automatic snapshot on every Refresh, and the By person card added earlier today. The page is now the month-by-month rebuild and its line-by-line view.
* Old snapshot data is removed from saved settings the next time the app loads.

## 2026-10-12 (later)

**RTA Tracker: "By person" compares each person's accounts with their categories** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* For each person: what is in their own accounts against what is sitting in their categories right now. If someone has $1,000 in their accounts but $1,200 in their categories, it says $200 of that is the other person's money.
* Credit cards and credit card payment categories are left out, since credit is shared. Each person's card spending that has not been paid off yet is counted back in, though - buying on the card lowers the category right away but the account only drops when the card is paid, so without it a fresh card purchase looked like spare money. Money one person sends the other counts as paying them back for the card, so "B pays the card, A sends B their share" leaves both differences where they were. Anything that belongs to neither person is ignored, so there is no Shared row.
* When one person is short and the other has spare, it says so by name: "A is using $200.00 of B's money". Anything beyond what the other person has spare is called out as money in neither person's accounts.
* Click a person to see exactly which accounts and categories were counted.

## 2026-10-12

**RTA Tracker: who assigned what, and exactly when** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `api.js`, `app.css`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* Uses YNAB's new assignment history (money movements, added to its API in April 2026): the line-by-line ledger now runs in the order things actually happened - income by date, each assignment at its exact time and tagged with who made it - so "Went negative here" is a real moment, e.g. "14 Aug at 7:12 PM, when Sam assigned $130.00 to Electric".
* "What moved it" gains a "Who" line: how much each person assigned that month.
* YNAB only gives a user id, never a name, so it shows "You" and "Other member" until you match them to your two people once ("Who's who", remembered).
* Months from before YNAB kept this history still work, listing assignments in budget order as before, and say so.

**RTA Tracker: accounts vs categories, by person** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* New "By person" section: for each person (and Shared), the money in their budget accounts, credit owed, what is sitting in their categories, and what they assigned this month.
* The gap between accounts and categories is that person's share of Ready to Assign - a negative gap says whose categories are holding money their own accounts do not have, which is exactly whose side to look at when Ready to Assign goes negative.
* Uses the same person setup as every other tool (group prefixes, account tags, names); credit card payment categories follow their card's owner. Click a person to see exactly which accounts and categories were counted for them.

**RTA Tracker: month-by-month ledger, line by line** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `app.css`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* Click any month in the reconstruction (or "See it line by line" on the causes card) to see it as a running ledger: left over, overspending, each income transaction by date, then each category's assigned amount, with Ready to Assign after every line and the exact line where it went negative highlighted.
* YNAB does not record when money was assigned, so assignments are listed after the month's income in budget order - the highlighted line is the assignment that no longer fit. The ledger always ends on YNAB's own figure, with a labelled line for anything that does not otherwise add up.

**RTA Tracker: what made Ready to Assign go negative** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `app.css`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* The reconstruction only said *that* Ready to Assign went negative. A new "Why it went negative" card now names the causes for each month it happened (the three most recent automatically, any month from its Details dialog), compared with the month before:
  * which categories were assigned more,
  * which income was lower or stopped coming in, by payee,
  * which categories were overspent the month before (the usual source of money taken out that is neither income nor assigned),
  * whether it was already negative going in,
  * and any uncategorized money that month that would have covered the gap.

**RTA Tracker: Ready to Assign reconstruction and audit** (`pages/rtatracker.js`, `tools/rta_tracker.js`, `api.js`, `app.css`, `tests/rta_tracker.test.js`, `CLAUDE.md`)
* New "Reconstruction" section: rebuilds Ready to Assign month by month from income and assigned amounts using YNAB's own month figures (one API request for the whole history), and shows when it first went negative, the lowest point, and every negative stretch.
* An audit list flags the month it went negative (with what moved it), months where YNAB's income figure does not match the transactions categorized to Ready to Assign, money that moved RTA but is not income or an assigned amount (usually cash overspending), and uncategorized transactions that never reached RTA at all.
* Each month has a Details breakdown (left over, income, assigned, other, the income transactions themselves and anything uncategorized), an "only months with something to check" filter, and a CSV export for an outside audit trail.
* Whether a month's figure also deducts amounts already assigned in later months is worked out from the budget's own numbers rather than assumed.

## 2026-09-12

**Fixed: Shared Expenses' Undo dialog defaulted to "restore everything"** (`pages/shared.js`, `CLAUDE.md`)
* Real bug, reported live: every backed-up split showed up already ticked in the Undo dialog, contradicting its own "tick the ones to restore" hint. Opening it meaning to undo one transaction silently restored every other pending one too - which, for backdated transactions, is exactly what can shift the current month's Ready to Assign.
* Rows now start unticked. A "select all" checkbox in the header still restores everything in one click, but only when you actually click it.
* The list is also newest-first and grouped under a date heading, instead of whatever order the splits happened to be applied in - a growing list was hard to scan for the one or two you actually meant to undo.

**Fixed: a scroll table's scrollbar visually overlapped its own header row** (`app.css`, `CLAUDE.md`)
* Reported live on Bank Import's Preview table, but the fix applies to every table using the shared `.scroll-table` class (Reports, Bill Splitting, Budget, Duplicates, Shared Expenses, and now Bank Import) - the vertical scrollbar spans the whole scrolling box, header included, so at the top of the list the thumb sat right alongside the header instead of only alongside the data rows.
* Chromium/WebKit browsers now reserve the header's own height out of the scrollbar track, so the thumb stays confined to the row area. No effect in Firefox, which has no equivalent styling hook - it keeps its previous, unaffected scrollbar there.

## 2026-08-31

**New tool: Spending Export** (`pages/spendingexport.js`, `tools/spending_export.js`, `main.js`, `ui.js`, `CLAUDE.md`, `spending_export.test.js`)
* Added "Spending Export": one person's spending laid out as a horizontal spreadsheet - one row per month, one column per category they own, over a chosen date range.
* Every category that person currently owns becomes a column automatically (no manual list to maintain), amounts are actual spending activity, and a category with no activity that month shows blank rather than "$0.00" - the column still always appears, so every row lines up the same way.
* Save CSV and Copy (for pasting straight into a spreadsheet) both clean up a category's exported column header: after any emoji, the name is cut at its first special character, so an account tag in parens, a goal amount in brackets, a due-date suffix, or any combination of those all come off in one pass down to a plain name. The on-screen table still shows a category's real, undecorated YNAB name.
* Also replaced every em dash in `CLAUDE.md` and this changelog with a plain hyphen, matching the app source's own no-em-dash rule.
* Fixed a real bug: some emoji are a plain character plus an invisible "render as emoji" marker riding along next to it, and only stripping the character left the marker behind as a stray box/circle glyph in the exported header (e.g. a gym/dumbbell-style emoji before "Dining out"). Now stripped along with the emoji itself.

## 2026-08-29

**Mobile-responsive layout** (`app.css`, `pages/bank.js`, `CLAUDE.md`)
* Added a phone breakpoint (under 560px wide) on top of the existing tablet one: tighter spacing and padding throughout, smaller nav items so the full tool list wraps to two rows instead of three or four, denser table cells, tighter dialogs, and full-width buttons in any row that wraps.
* Wide tables (Reports, Bill Splitting, Budget) still scroll horizontally rather than reflowing into cards - the existing scrollable-table behavior already covers it.
* Fixed Bank Import's column-mapping grid, which used to force 3 columns via an inline style that no breakpoint could ever override - it now collapses to one column per row on a phone.

## 2026-08-28

**Reports: a Saving mode that reads Assigned, not spending activity** (`reports.js`, `tools/reports.js`, `CLAUDE.md`, `reports.test.js`)
* Added a "Report" toggle (Spending/Saving) to Reports. Two earlier designs for what "saving" means were tried and replaced: transfers into a savings-typed account, then category-level spending activity - both wrong, since the second one still read backwards the moment you moved the money (transferring out of an "Investing" category to a real brokerage showed up as *spending* in that category).
* Saving mode now reads YNAB's own Assigned figure (`category.budgeted`) per category per month instead - what you assigned into a category is not affected by what you do with it afterward, only activity/balance are. Fetches one `state.month()` per month in the report's date range, cached per range.
* "Choose categories" lets you pick which categories count (e.g. an "Investing" category under a "Goals" group) - Spending and Saving each remember their own separate category selection, so choosing one never touches the other.
* "Choose category groups" became "Choose categories" (individual categories, not whole groups), with a group's own checkbox as a "select everything in this group" shortcut. The separate "Exclude categories" dialog was removed entirely - not choosing a category already excludes it, so one control covers both cases.

## 2026-08-23

**Sidebar icons: RTA Tracker gets its own icon, Classic Budget no longer shares one with YNAB Budget** (`ui.js`, `main.js`)
* RTA Tracker's icon went through two tries: a dollar sign (too messy as a thin line-icon at nav size) then a coin/circle-dollar, before landing on a pulse/EKG line - a better fit anyway, since the tool's job is watching a number move over time, not money in general.
* Classic Budget switched to the spreadsheet/grid icon (already used by Bill Splitting, but nowhere else in its own sidebar section) instead of the bar-chart icon it was sharing with YNAB Budget.

**RTA Tracker: snapshot automatically on every budget refresh** (`state.js`, `rtatracker.js`, `CLAUDE.md`)
* A snapshot used to only happen when you pressed "Snapshot now" on the RTA Tracker page itself. `AppState.reloadAll()` - the one place both the topbar Refresh button and Setup's Connect flow go through - now takes a snapshot on its own, wrapped in try/catch so a snapshot failure never fails the refresh that already succeeded. Respects the tool's enable/disable toggle. The page's own button now calls this same shared method instead of duplicating the fetch.

**New tool: RTA Tracker** (`rtatracker.js`, `rta_tracker.js`, `api.js`, `main.js`, `CLAUDE.md`, `rta_tracker.test.js`)
* Ready to Assign is not scoped to the current month - it's a running total carried forward since the budget started, so a backdated paycheque can shift it without showing up in this month's own activity. Added a tool that snapshots Ready to Assign each time you run it and tries to explain a shift by finding backdated/uncategorized transactions.
* Uses a new `client.transactionsDelta()` (delta sync via `last_knowledge_of_server`, not a date filter) so an edit or delete is caught even if it doesn't change the transaction's own date.
* Flags a transaction as a likely cause only if it's dated before the current month, has no real category, isn't a split's parent record (which also reads `category_id: null`), and isn't a transfer. Sums the flagged amounts and checks that against the actual RTA delta, saying plainly when they don't fully agree rather than presenting a partial explanation as complete.

**Sidebar reorganized into top-level sections, matching YNAB's own** (`main.js`, `setup.js`, `app.css`, `CLAUDE.md`)
* The sidebar's eight tools are now grouped under three (now four, with RTA Tracker's own "Tracking" group) plain section labels - YNAB Info & Reporting, Tracking, YNAB Together, Cleanup - with every page listed directly underneath as its own clickable item. A hover/click flyout menu was tried first and replaced, since it hid a page behind an extra step. Setup's "Tools" enable/disable list mirrors the same grouping.

**Bank Import: friendlier payee rules, column examples, clearer date format picker** (`bank.js`, `CLAUDE.md`)
* Add/Edit rule now offers "Contains this text" as the default, alongside the original "Regular expression (advanced)" mode - no regex knowledge needed for the common case of renaming any payee containing some text. Both modes share a live "Try it" preview that updates as you type, instead of needing to save and separately open Test a name.
* Each column dropdown (Date/Payee/Amount/Memo/Outflow/Inflow) now shows an `e.g. "..."` example value underneath it, pulled from the file's third row (or its last row, for a shorter file), updating live as the mapping changes.
* The "Date format to write" dropdown's three examples all used day 5 - indistinguishable between MM/dd and dd/MM at a glance. Changed to day 23 so all three formats actually look different from each other; the separate "Read 03/05/2025 as" ambiguity-resolver was left alone, since a genuinely ambiguous date is the whole point of that one.

**Bank Import: page reorganized into one "Conversion setup" card** (`bank.js`, `CLAUDE.md`)
* Payee rules used to sit fully expanded on the page at all times; now a "Rules (N)" button opens the full list (add/edit/remove/reorder) in a dialog instead, with Add rule and Test a name staying on the page since those are used often. Caught and fixed a real bug during this change: this app's dialogs all share one `<dialog>` element with no stacking support, so opening Edit or Remove's dialog from inside the Rules dialog corrupted both - fixed by closing the Rules dialog first.
* The old separate "Bank" preset card (save/select/delete a column mapping per bank) was removed outright - the mapping is only a handful of fields and auto-guessing from the file's header row already covers most cases.
* Payee rules and the column mapping (previously two separate cards, one with a floating title once its content moved into a dialog) are now one "Conversion setup" card, with Payee rules first and Columns below it - each a proper subsection heading, not the too-small/muted style tried first. The Convert/Save row moved to the bottom of the same card instead of floating in its own sticky bar underneath.
* The three optional column fields (Memo/Outflow/Inflow) now sit on their own fixed 3-column row, separate from the three required fields (Date/Payee/Amount) on theirs.
* The save button offers QFX or CSV (QFX now default), with the format dropdown moved to the right of the save button; TSV, tried briefly, was removed as unwanted.
* "Push to YNAB" (direct API push, undo) is hidden for now via a `SHOW_PUSH_TO_YNAB` flag - the code underneath is untouched, just not mounted to the page.

**Bank Import: QFX/OFX support, both ways** (`bank_convert.js`, `bank.js`, `CLAUDE.md`, `tools.test.js`)
* Bank Import only read delimited (CSV/TSV/semicolon) exports. Added `parseOfx()`, a line-by-line reader for QFX/OFX's SGML-style tags (most banks write `<DTPOSTED>...` with no closing tag, so it can't go through an XML/DOM parser), pulling date/payee/memo/amount out of each `<STMTTRN>` block.
* A QFX/OFX file is detected by extension or by sniffing for `OFXHEADER`/`<OFX>` in the file's own content, and its output feeds straight into the same column-mapping/convert/payee-rules pipeline a delimited file already uses - the mapping is just pre-filled to the format's own fixed field names instead of guessed from a header row.
* The save button ("Save file...", renamed from "Save YNAB CSV..." to avoid colliding with the unrelated "Save as..." preset button already on the page) now offers a QFX option alongside CSV, via `toOfx()` - QFX is the default. It writes a QFX/OFX file that round-trips cleanly back through `parseOfx()`.

## 2026-08-16

**YNAB Budget: "Whose" filter moved to the top bar, now also narrows Accounts and the headline stats** (`budget.js`, `CLAUDE.md`)
* The "Whose" filter used to sit down in the Categories section and only narrow the category table. Moved it up to the top action bar next to Month, so it reads as a whole-page filter instead of a Categories-only one.
* "Assigned this month" and "Activity" on the headline stat cards now recompute to just the selected person's categories. "Ready to Assign", "Income" and "Age of Money" can't be split per-person (they aren't category-scoped in YNAB's data model), so they keep showing the whole-budget figure with an explicit "(whole budget)" note once a filter is active, rather than a misleading per-person number.
* The Accounts table is now filterable by the same dropdown too, using `payerOf()` (the account-ownership logic Bill Splitting's settle-up math already used) rather than the category-group logic `ownerOf()` uses - an account is either someone's own or unattributed, never literally "shared" the way a category can be, so the filter's "shared" option maps to `payerOf()`'s "joint".

**Shared Expenses: names and Preview/Apply buttons on one line** (`shared.js`)
* The split-ratio line ("Julian 65% · Ara 35%") used to sit on its own line above the Preview/Apply action row. Moved it into the same `card-row` so both sit on one horizontal line, with the buttons still pushed to the right via the spacer.

## 2026-08-15

**Shared Expenses - already-split transactions get their own visible table** (`shared_expenses.js`, `shared.js`, `tools.test.js`)
* Splitting just the shared leg of an already-split transaction (delete + recreate, since YNAB refuses to patch subtransactions on a transaction that's already split) was built, then removed entirely - it caused a real production issue where a category's YNAB budget-page activity total got stuck showing stale figures after the write, persisting across browser, incognito and the mobile app. Already-split transactions are unconditionally skipped again, with no setting or path to convert them.
* Added a dedicated, always-visible "Already split - needs manual review" table on the page, so a multi-split the tool can't touch is still clearly surfaced rather than needing a click into a dialog. The "Skipped" dialog now only covers transfers.

**YNAB Budget: Target as a number, group totals, and a "Whose" filter** (`budget.js`, `app.css`)
* The Target column showed only a thin progress bar with no number anywhere - it now shows the goal's dollar figure and a plain `%` funded instead of a bar.
* Group header rows now total all four numeric columns (Target/Assigned/Activity/Available), not just Available.
* Added the same "Whose" filter (Everyone/Person 1/Person 2/Shared) that Reports and Classic Budget already have, applied to both the category table and the "Needs attention" list.

**Consistency pass - sticky headers rolled out app-wide, two stale patterns fixed** (`app.css`, `budget.js`, `classicbudget.js`, `reports.js`, `autoassign.js`, `duplicates.js`, `shared.js`, `bank.js`, `splitsheet.js`)
* Bill Splitting's Preview table was the only one with a bounded, sticky-header scroll panel; every other main table in the app just grew with the page. Renamed its `.preview-table` CSS class to the generic `.scroll-table` and rolled it out to every other table that can realistically grow long: YNAB Budget's and Classic Budget's category tables, Reports' four breakdown tables, Auto Assign's plan table, Duplicates' results, Shared Expenses' preview and applied tables, and Bank Import's preview.
* Auto Assign's month picker used a native `<input type="month">` (a different widget than every other month picker in the app) plus its own duplicate `thisMonth()` function - switched to the same shared `select(monthOptions(...))` dropdown and `thisMonth()` import every other page already uses.
* Bank Import's preview table was still capped at 50 rows with a "... and N more, all saved" footer - the same pattern Bill Splitting had and removed earlier; removed here too, since expected volume is small enough to just show everything.

**Shared Expenses - splitting a leg of an already-split transaction** (`shared_expenses.js`, `shared.js`, `tools.test.js`)
* A transaction already split into "what came back from friends" + "the genuinely shared portion" (e.g. one person pays a full restaurant bill, two friends transfer back their share) no longer gets skipped outright with "Skip transactions that are already split" unchecked - the leg sitting in a mapped shared category is found and split between the two people, while every other leg is carried through untouched.
* `scan()` matches individual subtransaction legs against shared-category rules, computing each leg's own amount rather than the whole transaction's total.
* `applySplits()` groups planned items by transaction; a group with a matched leg deletes and recreates the transaction (YNAB will not let an update patch subtransactions on one that's already split), preserving every other leg exactly as it was.
* `backupRecord()`/`restoreCreatePayload()` extended to round-trip a full original split, not just a single category, so Undo restores the exact original - friends' leg included.
* Fixed a real bug caught during live testing: the backup now records the transaction's new id after delete+recreate, not the deleted original, so a later Undo doesn't try to delete something that no longer exists.
* `driftCheck()` fixed to key by transaction+leg instead of transaction id alone, since several legs can now share one transaction.
* Preview and the "Last applied" table show the leg's own amount and "(one leg)" instead of the whole transaction's total, and an info tooltip next to the "Skip already split" checkbox explains what unchecking it does.

**Repo cleanup - desktop version removed** (`.gitignore`, `CLAUDE.md`, `web/README.md`)
* Deleted `desktop-archive/` (the old PySide6 desktop app), which was already gitignored and untracked, so this was a local-only removal with no git history impact.
* Removed the now-unused `desktop-archive/` and `ynab_toolkit_config.json` entries from `.gitignore`.
* Updated `CLAUDE.md`'s codebase overview and fixed a stale `web/README.md` line claiming Bill Splitting "stays in the desktop app for now" - it's been in `web/` for a while.

## 2026-08-14

**Bill Splitting - refund/income handling** (`splitsheet.js`, `split_sheet.js`, `splitsheet.test.js`, `tools.test.js`)
* Every inflow (income or refund) is kept as a normal negative row instead of being auto-guessed/dropped.
* Fixed `classifySplit()`: `total <= 0` → `total === 0`, so a genuinely negative (refund) split total no longer gets zeroed out.

**Bill Splitting - Monthly Summary total row** (`splitsheet.js`)
* Appends a bold total row summing every cycle's figures when there's more than one cycle.

**Bill Splitting - sticky Preview header** (`app.css`, `splitsheet.js`)
* The Preview table is now its own bounded, internally-scrolling panel (`.preview-table`) with a frozen header, instead of the header scrolling away with the page.

**Bill Splitting - Owner column pills** (`splitsheet.js`, `app.css`)
* Owner cell renders as a colored pill badge instead of small grey mono text.
* Recolored per explicit feedback: Person 1 = blue, Person 2 = purple, Custom = orange, Shared = grey.
* A Shared row whose actual split has drifted more than 0.05% from the configured ratio (but is still within the classification tolerance) tints yellow instead of plain grey, so a bigger-than-rounding variance is noticeable at a glance.

**Bill Splitting - header index / column-filter bugs** (`splitsheet.js`, `app.css`)
* Fixed the Person-1/Person-2 header repaint using a hardcoded column index, which could silently overwrite the wrong header once the column layout shifted.
* Fixed column filter popups (`position: sticky`'s `display: flex` gotcha) losing their sticky positioning and scrolling away with the table body.
* Fixed filter popups being clipped inside the Preview table's own scroll panel instead of floating on top of it - they now portal to `document.body` with `position: fixed`.

**Shared Expenses - already-split transaction bug fix** (`shared_expenses.js`, `tools.test.js`)
* `scan()` now also matches a rule against a split transaction's subtransaction categories, not just the parent's own `category_id` (which YNAB leaves `null` on any split). An already-split transaction with a leg in a shared category used to be completely invisible to the tool; it's now found and correctly reported as skipped.

**Bill Splitting - Inflows moved to a dialog** (`splitsheet.js`, `ui.js`, `app.css`)
* Income/refunds review moved out of the main Preview table (first as inline checkboxes, then as a second always-visible table - both tried and replaced per feedback) into a dedicated wide popup dialog, opened via an "Inflows (N)" button.
* Ticking an inflow in the dialog moves it into the Preview table and updates the totals live; unticking pulls it back out. Both stay live while the dialog is open.
* Added a general-purpose `wide` option to `customDialog()`/`.dialog.is-wide` for any future dialog that manages a table rather than a form.

**Bill Splitting - removed skip-owned feature** (`splitsheet.js`, `split_sheet.js`, `splitsheet.test.js`)
* Removed the "skip person's own transactions" checkboxes, their settings, and the `buildRows()` filtering logic entirely, per explicit request. Widened the Filters popup (300px → 420px) since it felt cramped.

**Bill Splitting - show all rows, totals, and split % tooltip** (`splitsheet.js`, `app.css`)
* Removed the 60-row cap and "Show all"/"Show first 60" toggle - the Preview table always renders every row now (expected volume is at most a few hundred).
* Added a totals row to the bottom of Preview (Amount/Person 1/Person 2 sums) that reflects whatever column filters are currently active.
* Hovering the Owner pill shows each person's actual split % for that specific row (not the ratio preset), to 2 decimal places, with an explicit message instead of a divide-by-zero when a row's Amount is exactly $0.

**Bill Splitting - split tolerance and the "!" overshoot flag** (`split_sheet.js`, `splitsheet.js`, `app.css`, `splitsheet.test.js`)
* `classifySplit()` now allows a 0.50 percentage point tolerance either side of the configured ratio (64.50%-65.50% for a 65% split) instead of requiring an exact cent-for-cent match, so a real, human-entered split that misses the ratio by a cent or two still reads as "Shared" instead of "Custom".
* Added a small red "!" tag next to the Owner pill (its own separate tag, not folded into the pill) when a row's two displayed percentages - each independently rounded to 2 decimals - add up to over 100%, a display-rounding artifact rather than a data problem.
* The legend below the Preview heading now explains what "!" means.

**Bank Import - "Push to" default** (`bank.js`, `store.js`)
* The account dropdown always defaults to "(choose an account)" now. It used to remember and pre-select whatever account was last pushed to, which risked a real write going to the wrong account without a deliberate choice each time. Removed the now-dead `bankImport.accountId` persistence entirely.

## 2026-08-12

**Move page descriptions into Help** (`ui.js`, `main.js`, `app.css`)
* Every page's intro paragraph (under the heading) was noise once you already knew the tool. `pageHeading()` no longer prints it on the page; it's handed to a new `getPageIntro()`, which the Help dialog reads to show the current page's title and description first.

## 2026-08-11

**Bill Splitting - newest-first sorting** (`split_sheet.js`, `splitsheet.test.js`)
* Both the Preview table and Monthly Summary now sort newest-first, matching each other and how most people scan a transaction list.

**Bill Splitting - settings moved to Setup, account-tag owner codes** (`setup.js`, `splitsheet.js`, `split_sheet.js`, `app.css`)
* Moved Bill Splitting's rarely-touched file-reading settings (date order, split memo pattern, Excel serial) to the Setup page, leaving only a small popup-button payee filter on Bill Splitting itself.
* Owner-column P1/P2 codes now prefer each person's account tag (already set on Setup) over a literal "P1"/"P2", and the legend shows their actual name.
* Added an app-styled instant tooltip (`.tooltip`/`data-tooltip`), replacing the browser's native `title` tooltip, which was also getting clipped by the filter popup.

**Bill Splitting - simplified owner codes, exact shared-ratio matching, real income-handling fix** (`splitsheet.js`, `split_sheet.js`, `state.js`, `store.js`, `home.js`, `setup.js`)
* Owner codes collapsed to four fixed letters (P1/P2/S/C) shown as a legend instead of editable fields, with the shared split reusing Setup's own ratio.
* Replaced tolerance-percentage matching with comparing amounts rounded to the cent, so a cent-rounding artifact still matches the shared split while a genuine difference doesn't.
* Fixed a real bug: an API split transaction with a credited-back leg (e.g. a refund recorded as a split) slipped past the income filter and produced negative preview rows.
* Preview rows get an X, with confirmation, to filter out a payee entirely.
* Removed the redundant read-only "two people" section and the unused "strip account tag" toggle. Fixed a sticky-header `border-collapse` rendering glitch.

## 2026-08-10

**Shared Expenses redesign, Excel-style column filters, picker viewport fix** (`shared.js`, `splitsheet.js`, `ui.js`, `app.css`, `CLAUDE.md`)
* Reworked Shared Expenses around a quiet split line, a grouped preview/apply action bar, and an always-visible undo-history section instead of a same-weight Undo button next to Apply.
* Replaced Bill Splitting's single free-text filter with per-column Excel/LibreOffice-style AutoFilter dropdowns, built on the shared category-picker popup component.
* Fixed that same popup pushing off the right edge of the viewport for fields positioned late in a row.
* Added the first `CLAUDE.md` codebase map.

## 2026-08-09

**Collapsible sidebar toggle placement, per-person expense share, independent budget-tool toggles** (`main.js`, `setup.js`, `shared.js`, `store.js`, `app.css`)
* Moved the sidebar collapse button beside Setup and flipped its icon when collapsed, matching YNAB's own convention.
* Replaced Shared Expenses' editable split percentages with a single Setup-managed share field, used by every tool.
* Split YNAB Budget and Classic Budget into independently toggleable tools instead of sharing one on/off flag.

**Shared Expenses - collapsible mapping, no date range, fixed undo** (`shared.js`, `state.js`, `store.js`, `shared_expenses.js`)
* The category mapping card moved behind a closed-by-default disclosure, since it's set up once and rarely touched.
* Removed the From/To date range entirely - Preview now always scans full transaction history for anything sitting in a mapped shared category.
* Apply no longer clears the preview to blank; a "Last applied" table shows exactly what was just converted.
* Fixed two real bugs found against a live budget: a write followed immediately by a reload could show stale pre-write data (only connect ever persisted the session snapshot; Apply and Undo now do too); and Undo silently failed to actually remove a split, since YNAB's API doesn't support clearing subtransactions or changing category on an already-split transaction via update - Undo now deletes the split and recreates the transaction with its original category.

**Bill Splitting income handling, collapsible sidebar, page-actions bar** (`splitsheet.js`, `split_sheet.js`, `bank_convert.js`, `main.js`, `bank.js`, `budget.js`, `classicbudget.js`, `ui.js`, `store.js`, `api.js`)
* A bare inflow (paycheque, interest, refund - money in with nothing out) was excluded outright instead of becoming a negative "expense" row, whichever category or account it landed in (later revisited and changed again - see 2026-08-14 and 2026-08-11 entries above).
* Fixed a split transaction's shared-category leg being credited entirely to person 1 instead of divided by the usual shared ratio, and let the account tag decide ownership when a category group names neither person.
* Added a "Filter by" control on the preview table (Description/Card/Owner/Memo), view-only.
* Sidebar collapses to an icon-only rail via a toggle next to the logo, remembered across sessions.
* Added `pageActions()`: a sticky bar for a page's primary buttons that stays reachable below the topbar while a long table scrolls under it, applied to Classic Budget, Budget and Bank Import.

## 2026-08-07

**Classic Budget: Overbudget section, tweaks, reusable test fixture** (`classicbudget.js`, `app.css`, `tests/fixtures.test.js`, `tests/fixtures/test_budget.js`, `tools.test.js`)
* Replaced the $/% Difference columns with a Budgeted/Activity table (colored red/green/grey by over/under/exact) plus a new Overbudget section at the top, in table order rather than sorted by amount.
* Added a fake three-month YNAB-shaped test budget fixture (accounts, credit cards, category groups, months, transactions - including a split, transfer pairs, an e-transfer pair, a near-duplicate, a flagged and a deleted transaction), replacing one-off inline fixtures across tests.

**Classic Budget polish, auto-loading months, Bank Import presets/push** (`classicbudget.js`, `budget.js`, `bank.js`, `bank_convert.js`, `api.js`, `store.js`, `app.css`)
* Closed the nav flyout's dead hover zone; dropped the Budgeted column's own coloring so only Difference stays colored (overspending now reads + and red); added a Hide unbudgeted toggle; selected month persists across refreshes.
* Both Budget pages now load automatically on picking a month instead of needing a separate Load button.
* Bank Import: named column-mapping presets per bank (save/apply/delete), and a Push to YNAB action writing converted rows straight to a chosen account over the API with dedupe-safe import IDs.

## 2026-08-05

**Add Classic Budget** (`classicbudget.js`, `main.js`, `reports.js`, `splitsheet.js`, `store.js`, `ui.js`, `app.css`)
* New tool: set a planned amount per category (not a YNAB field, just your own plan) and see it next to that category's activity for the selected month, with $ and % difference columns.
* Centralized month-dropdown logic (`thisMonth`/`monthsAgo`/`monthLabel`/`monthOptions`) into `ui.js`, replacing three near-duplicate local copies in Reports and Bill Splitting.

**Reports and Bill Splitting: faster, clearer, no double-counted cycles** (`reports.js`, `splitsheet.js`, `state.js`, `store.js`, `setup.js`, `main.js`, `app.css`)
* Auto Assign and Duplicates now start switched off by default.
* Reports' category pickers now show hidden categories, which they silently left out before.
* Saved filters became a real editable list (rename in place, Update to save changes) instead of a row of tags.
* The four report tables share one column layout, so Items and Spent line up across all of them.
* Categories, accounts, and full transaction history are fetched once at connect and shared by every page (instead of each tool re-fetching), and that fetch now survives a plain reload via tab-scoped `sessionStorage`.
* Refresh moved from the footer to the header and now means "re-read everything for this budget."
* Bill Splitting's settle-up figure gained an info button showing the arithmetic step by step.
* From/To became month pickers naming the start and end of one statement cycle - picking Feb-March on a 6th-to-5th cycle used to fetch two separate cycles and show two settle-ups instead of one.

**Write the README for people using the app, not building it** (`README.md`, `web/README.md`, `splitsheet.test.js`)
* Rewritten to lead with what the seven tools do, then where data lives, that clearing browsing data erases it, and that the exported backup file is the only durable copy - instead of leading with dev-server setup.
* States plainly what the YNAB access token can do and when not to save it.
* Test fixtures switched to invented card names rather than real banking products.

**Share fetched data between pages, explain the settle up** (`state.js`, `main.js`, `splitsheet.js`, `split_sheet.js`, `ui.js`, `tests/privacy.test.js`)
* `AppState` gained one shared transaction cache and one month cache used by every page, so opening several tools in a row costs one fetch instead of one each; a cache fetched from an earlier date satisfies a later, narrower request for free.
* Anything that writes to YNAB invalidates the cache; Shared Expenses still forces a fresh read before applying.
* The footer shows data age and a Refresh action.
* Bill Splitting's settle-up gained a step-by-step explanation (what each person paid, on which cards, the subtraction that produces the result) and now names joint/unrecognised accounts left out of the total.
* Privacy test coverage widened to the README and the deploy workflow, not just `web/`.

**YNAB Toolkit web app - initial release** (whole repo)
* First release: a static, dependency-free web app for the YNAB chores that need doing by hand - Budget, Reports, Shared Expenses, Bill Splitting, Auto Assign, Duplicates, and Bank Import. Runs entirely in the browser against `api.ynab.com` with the user's own token; no server, nothing leaves the device.
* Only Shared Expenses and Auto Assign write to YNAB, and both back up first so a run can be undone.
* Settings live in `localStorage`, exportable to a JSON backup file (the durable copy); the token is kept under a separate key so an export never contains it.
* `tests/privacy.test.js` fails the build if a token, budget id, email address, or third-party host appears in the source, gating the deploy workflow.
