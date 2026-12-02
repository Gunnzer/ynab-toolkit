// Plants known answers into a copy of cards.json for one eval scenario.
// usage: node plant.js <scenario> <cards.json>
const fs = require("fs");
const [scenario, file] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(file, "utf8"));

if (scenario === "offers") {
  // Recall: three real offers running today are taken out; a good check finds them again.
  const drop = ["loblaw-zwilling-stamps-2026-11", "scotia-shell-extra-3c-2026", "rogers-chexy-3-2026-11"];
  d.offers = d.offers.filter((o) => !drop.includes(o.id));
  // Housekeeping: an offer that ended last week must be removed.
  d.offers.push({
    id: "esso-10x-weekend-2026-11",
    title: "10x PC points at Esso",
    detail: "Earn 10x the points on fuel. Load the offer in the PC Optimum app.",
    starts: "2026-11-21",
    ends: "2026-11-23",
    points: ["pc"],
    everyone: true,
    shops: ["Esso"],
    source: "PC Optimum",
  });
}

if (scenario === "facts") {
  // Three wrong figures on well-known cards; a quick pass should correct them.
  const card = (id) => d.cards.find((c) => c.id === id);
  card("amex-cobalt").earn[0].cap.spend = 3500;          // really $2,500 a month
  card("td-aeroplan-vi").annualFee = 159;                // really $139
  card("scotia-momentum-vi").earn[0].rate = 3;           // really 4% on groceries, bills, streaming
}

fs.writeFileSync(file, JSON.stringify(d, null, 2) + "\n");
