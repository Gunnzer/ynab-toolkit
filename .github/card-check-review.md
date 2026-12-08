# Card Rewards check: review

Another model has just run the daily Card Rewards check (its instructions are in `.github/card-check.md` and `.github/card-check-recipe.md`). It changed `web/data/cards.json`. Its notes are in `card-check-coverage.md` and its commit message in `card-check-message.txt`. Your job is to check its work before anything is published. You do not search for new offers yourself.

1. Run `git diff -- web/data/cards.json` to see exactly what changed. `git show HEAD:web/data/cards.json` is the file as it was before the run.
2. For every offer added or changed, confirm it yourself: read the page the coverage file cites (WebFetch), or find two separate sources. It must be real, Canadian, limited-time, open to everyone who has the card or program (not targeted, not a welcome bonus, not a game of chance, not US-only), and its dates must match the source. Check its wording follows `.github/card-check.md` (title about 6 words; detail 1 to 4 very short sentences; no shops or sources in the detail; named sources, never URLs; an address only in `link`). Check its `link`: an https page about this offer (the issuer's, program's or store's own page preferred), one that appeared in the coverage file or a search result, not guessed; fix it if a better one is confirmed, and remove it if it is wrong. Check any `earn` rule against the worked example in `.github/card-check.md`.
3. For every offer removed, confirm it has ended (its `ends` is before today) or was wrong.
4. For every card figure changed (fees, rates, caps, perks, welcome offers, point values), confirm it against the issuer or two current sources.
5. Fix what you can confirm the right answer for (dates, wording, a figure). Undo anything you cannot confirm by putting it back exactly as it was in HEAD. Do not add anything new.
6. Make sure every offer whose `ends` is before today has been removed.
7. Run `node --test web/tests/*.test.js`; everything must pass. Fix `cards.json`, never code or tests.
8. Rewrite `card-check-message.txt` to describe the final changes only (same first line format). If nothing is left changed, delete it.
9. Write `card-check-review.md`: each change you kept, fixed or undid, and why, with the source.
