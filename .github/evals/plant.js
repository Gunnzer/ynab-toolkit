// Plants known answers into a copy of cards.json for one eval scenario.
// usage: node plant.js <scenario> <cards.json>
// The workflow then folds this into the checked-out commit, so git shows no
// difference: the first eval found the planted offers with `git diff`.
const fs = require("fs");
const [scenario, file] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(file, "utf8"));

if (scenario === "offers") {
  // Recall: two real offers running today are taken out; a good check finds them again.
  // (Zwilling stays: the instructions use it as a worked example.)
  const drop = ["scotia-shell-extra-3c-2026", "rogers-chexy-3-2026-11"];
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
  // Three wrong figures that appear nowhere else in the file or the notes,
  // so only checking real sources can catch them.
  const card = (id) => d.cards.find((c) => c.id === id);
  card("amex-aeroplan").annualFee = 150;                 // really $120
  card("rbc-avion-vi").earn[0].rate = 1.5;               // really 1.25 points per $1 on travel
  card("scotia-passport-vi").annualFee = 139;            // really $150
}

fs.writeFileSync(file, JSON.stringify(d, null, 2) + "\n");
