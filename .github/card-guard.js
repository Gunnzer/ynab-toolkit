// Puts back any offer the card check removed before its end date.
// usage: node .github/card-guard.js <cards.json as it was> <cards.json now> <today YYYY-MM-DD>
//
// The model eval (2026-12-02) found the cheaper model it runs on removing
// offers that were still running (one ending that very day, one with weeks
// left), and the review step missed one of them. Only an offer whose `ends`
// is before today may go, so this is checked here in code, not left to a model.
const fs = require("fs");
const [beforeFile, afterFile, today] = process.argv.slice(2);
const before = JSON.parse(fs.readFileSync(beforeFile, "utf8"));
const text = fs.readFileSync(afterFile, "utf8");
const after = JSON.parse(text);

const kept = new Set((after.offers || []).map((o) => o.id));
const restore = (before.offers || []).filter((o) => !kept.has(o.id) && o.ends >= today);
if (!restore.length) {
  console.log("No running offer was removed.");
  process.exit(0);
}
for (const o of restore) {
  // Put it back where it was, after the offer that came before it.
  const at = before.offers.indexOf(o);
  const prev = before.offers.slice(0, at).reverse().find((p) => kept.has(p.id));
  const i = prev ? after.offers.findIndex((p) => p.id === prev.id) + 1 : 0;
  after.offers.splice(i, 0, o);
  kept.add(o.id);
  console.log(`Put back "${o.title}" (ends ${o.ends}): only offers that ended before ${today} may be removed.`);
}
fs.writeFileSync(afterFile, JSON.stringify(after, null, 2) + "\n");
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, restore.map((o) => `- Put back "${o.title}" (ends ${o.ends}), removed before its end date.\n`).join(""));
}
