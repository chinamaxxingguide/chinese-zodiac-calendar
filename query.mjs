/**
 * Which animal is a birth date?
 *
 *   node query.mjs 1990-01-20
 *   node query.mjs 2026-02-17
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(
  fs.readFileSync(path.join(HERE, "data", "zodiac-calendar-1930-2031.json"), "utf8")
);
const years = data.years;

const arg = process.argv[2];
if (!arg || !/^\d{4}-\d{2}-\d{2}$/.test(arg)) {
  console.error("usage: node query.mjs YYYY-MM-DD   (1930–2031)");
  process.exit(1);
}

const y = parseInt(arg.slice(0, 4), 10);
const thisYear = years.find((r) => r.year === y);
if (!thisYear) {
  console.error(`no data for ${arg}: this table covers ${data.range}`);
  process.exit(1);
}

const correct = arg >= thisYear.lunarNewYear ? thisYear : years.find((r) => r.year === y - 1);
if (!correct) {
  console.error(`cannot resolve the year before ${y}`);
  process.exit(1);
}

const naive = thisYear;
const shifted = correct.year !== y;

console.log(
  `${arg} → ${correct.fullName} (${correct.year}, ${correct.pair})` +
    (shifted
      ? `, because Lunar New Year ${y} begins ${thisYear.lunarNewYear}. Before that date it was still the ${y - 1} year, ${years.find((r) => r.year === y - 1).pair}.`
      : `, from the first day of the year, ${correct.lunarNewYear}.`)
);
console.log(
  `${correct.stem}${correct.branch} · ${correct.stemPinyin} ${correct.branchPinyin} · element from the stem, not the animal.`
);
