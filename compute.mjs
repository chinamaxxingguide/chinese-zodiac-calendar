/**
 * Regenerates data/zodiac-calendar-1930-2031.json and .csv
 * from Node's built-in ICU Chinese calendar. No third-party data.
 *
 *   node compute.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(HERE, "data");
fs.mkdirSync(DATA, { recursive: true });

const fmt = new Intl.DateTimeFormat("en-u-ca-chinese", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});

/** The Chinese year a date belongs to. */
const lunarYearOf = (d) => {
  const p = fmt.formatToParts(d).find((x) => x.type === "relatedYear");
  return p ? parseInt(p.value, 10) : NaN;
};

const iso = (d) => d.toISOString().slice(0, 10);

const ANIMALS = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"];
const BRANCH = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const BRANCH_PY = ["zǐ", "chǒu", "yín", "mǎo", "chén", "sì", "wǔ", "wèi", "shēn", "yǒu", "xū", "hài"];
const STEM = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const STEM_PY = ["jiǎ", "yǐ", "bǐng", "dīng", "wù", "jǐ", "gēng", "xīn", "rén", "guǐ"];
const ELEMENT = ["Wood", "Wood", "Fire", "Fire", "Earth", "Earth", "Metal", "Metal", "Water", "Water"];

/** Find the first day of the Chinese year y, scanning January 1 – February 20. */
function lunarNewYear(y) {
  for (let t = Date.UTC(y, 0, 1); t <= Date.UTC(y, 1, 20); t += 86400000) {
    const d = new Date(t);
    if (lunarYearOf(d) === y) return d;
  }
  return null;
}

const rows = [];
for (let y = 1930; y <= 2031; y++) {
  const start = lunarNewYear(y);
  const s = (((y - 4) % 10) + 10) % 10;
  const b = (((y - 4) % 12) + 12) % 12;
  rows.push({
    year: y,
    lunarNewYear: start ? iso(start) : null,
    animal: ANIMALS[b],
    branch: BRANCH[b],
    branchPinyin: BRANCH_PY[b],
    stem: STEM[s],
    stemPinyin: STEM_PY[s],
    element: ELEMENT[s],
    fullName: `${ELEMENT[s]} ${ANIMALS[b]}`,
    pair: `${STEM[s]}${BRANCH[b]}`,
  });
}

const out = {
  source: "Chinamaxxing Guide — https://chinamaxxingguide.com/tools/zodiac/",
  rule:
    "The Chinese year begins at Lunar New Year, not on 1 January. Anyone born in January or early February " +
    "belongs to the previous year's animal. The element comes from the ten-year stem cycle, not from the animal.",
  range: "1930–2031",
  licence: "CC BY 4.0 — attribution to Chinamaxxing Guide with a link to https://chinamaxxingguide.com/tools/zodiac/",
  generated: new Date().toISOString().slice(0, 10),
  years: rows,
};

fs.writeFileSync(path.join(DATA, "zodiac-calendar-1930-2031.json"), JSON.stringify(out, null, 2), "utf8");

const cols = ["year", "lunarNewYear", "animal", "branch", "branchPinyin", "stem", "stemPinyin", "element", "fullName", "pair"];
const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => r[c]).join(","))].join("\n") + "\n";
fs.writeFileSync(path.join(DATA, "zodiac-calendar-1930-2031.csv"), csv, "utf8");

console.log(`wrote ${rows.length} years · ${rows[0].year} (${rows[0].lunarNewYear}) → ${rows.at(-1).year} (${rows.at(-1).lunarNewYear})`);
