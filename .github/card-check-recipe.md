## Recipe for step 5 (events and offers): do every item, in order

This replaces "Where to look" with a fixed list. Do every item below, every day, whatever the pass. In each search, replace MONTH YEAR with the current month and year (for example "December 2026"), and on the last 7 days of a month run it a second time with the next month too. Do not skip items because earlier ones found nothing: short events are found by the item you would have skipped.

### A. The offers already in the file
1. For every offer in `offers`, search its title plus MONTH YEAR and confirm it is still running with the same dates. Remove one whose `ends` is before today.

### B. Pages to read (WebFetch each one; if a page will not load, say so in the coverage file and search for it instead)
2. Rewards Canada daily update for today and for yesterday: https://blog.rewardscanada.ca/daily-update/<month>-<day>-<year> (for example december-2-2026).
3. Rewards Canada weekly shopping bonuses: https://blog.rewardscanada.ca/bonus-offers/weekly-shopping-bonuses/
4. Milesopedia Aeroplan promotions: https://milesopedia.com/en/rewards/special-offers/aeroplan-promotions/
5. Milesopedia Marriott Bonvoy promotions: https://milesopedia.com/en/rewards/special-offers/promotion-marriott-bonvoy/
6. Shoppers Drug Mart promotions: https://www.shoppersdrugmart.ca/promotions
7. Loblaws Collect and Save terms: https://www.loblaws.ca/en/collection/collect-and-save-terms-conditions
8. No Frills Collect and Save terms: https://www.nofrills.ca/en/collection/collect-and-save-terms-conditions
9. Milled, Shoppers Drug Mart emails: https://milled.com/shoppersdrugmart

### C. RedFlagDeals (search each)
10. RedFlagDeals Hot Deals Shoppers Drug Mart PC Optimum points MONTH YEAR
11. RedFlagDeals "20x the points" OR "bonus points" this weekend MONTH YEAR
12. RedFlagDeals credit cards forum limited time offer cardholders MONTH YEAR
13. RedFlagDeals PC Optimum Loblaws No Frills bonus points MONTH YEAR
14. RedFlagDeals Scene+ Sobeys Safeway IGA FreshCo bonus points MONTH YEAR
15. RedFlagDeals gas Esso Petro-Canada Shell Ultramar cents off litre MONTH YEAR

### D. Big Canadian stores (search each; only promotions that involve points or cash back from a program or card in the file count)
16. Shoppers Drug Mart PC Optimum points event MONTH YEAR, and the Shoppers flyer for this week and next
17. Loblaws No Frills Real Canadian Superstore PC Optimum bonus points or stamps MONTH YEAR
18. Sobeys Safeway IGA FreshCo Foodland Scene+ bonus points MONTH YEAR
19. Metro Food Basics points promotion MONTH YEAR
20. Walmart Canada credit card promotion cash back MONTH YEAR
21. Costco Canada event CIBC Costco Mastercard MONTH YEAR
22. Canadian Tire Triangle bonus credit card promotion MONTH YEAR
23. Home Depot Canada, Best Buy Canada, Amazon.ca credit card or points promotion MONTH YEAR
24. Rexall Be Well, London Drugs points event MONTH YEAR
25. Esso Mobil PC Optimum fuel bonus points MONTH YEAR; Petro-Canada; Shell Scene+ MONTH YEAR

### E. Every point program and card issuer in the file (search each)
26. Amex Canada Membership Rewards transfer bonus MONTH YEAR
27. Aeroplan promotion bonus points eStore MONTH YEAR
28. Scene+ points promotion MONTH YEAR
29. RBC Avion transfer bonus MONTH YEAR
30. TD Rewards and BMO Rewards promotion MONTH YEAR
31. Marriott Bonvoy Canada points promotion MONTH YEAR (check it is the Canadian program, not the US one)
32. MBNA Rewards promotion MONTH YEAR
33. Scotiabank cardholder limited time offer MONTH YEAR (Gold Amex, Passport, Momentum, Platinum Amex)
34. CIBC Dividend, CIBC Aeroplan, CIBC Costco cardholder offer MONTH YEAR
35. TD Cash Back, TD Aeroplan, TD First Class cardholder offer MONTH YEAR
36. BMO CashBack, BMO eclipse cardholder offer MONTH YEAR
37. Rogers Red Mastercard promotion MONTH YEAR; Tangerine Money-Back promotion MONTH YEAR
38. Amex SimplyCash cardholder promotion MONTH YEAR; PC Financial Mastercard bonus points MONTH YEAR
39. Any card in the file not named above: its issuer and name plus "promotion" MONTH YEAR

### F. News round-ups (search each)
40. Prince of Travel deals MONTH YEAR; FlyTrippers deals MONTH YEAR
41. SmartCanucks, Canadian Freebies, MobileSyrup points or cash back deals MONTH YEAR

## Evidence rule (no exceptions)

- Add or change an offer only when you have read a page that states it (WebFetch), or two separate search results that both state it, from sources other than a forum post's own guess. The dates in the file must be the dates on that page.
- Never add an offer from memory or from a single search snippet. If you think something is running but cannot confirm it this way, leave it out and list it under "Unconfirmed" in the coverage file.
- If the terms are unclear (who can get it, whether it is targeted, Canadian or US, the dates), keep searching until it is clear or leave it out.

## Coverage file (required)

Write `card-check-coverage.md` at the repository root with a table of every item above (1 to 41): item number, what you searched or fetched, and what it turned up ("nothing new", "page would not load", or what you found). Then a section "Changes" with each offer added, changed or removed and the URL(s) that confirm it, and a section "Unconfirmed". This file is for review only; it is not published.
