# Chinese zodiac calendar, 1930–2031

Every year from 1930 to 2031 with the date the Chinese year actually begins, plus the animal, the earthly branch, the heavenly stem and the element that go with it.

The point of the dataset is one correction: **the Chinese year begins at Lunar New Year, not on 1 January.** Anyone born in January or early February belongs to the *previous* year's animal. Most zodiac pages and most apps get this wrong, because they map 1 January to 31 December.

Two examples, both real edge cases:

| Birth date | Naive answer | Correct answer | Why |
| --- | --- | --- | --- |
| 1990-01-20 | Horse (1990) | **Snake (1989)** | Lunar New Year 1990 fell on 27 January. On 20 January it was still 己巳, the Earth Snake year. |
| 1990-02-10 | Horse (1990) | **Horse (1990)** | After 27 January. Same year, correct either way. |

## Files

- `data/zodiac-calendar-1930-2031.json` — 102 records. One object per Gregorian year.
- `data/zodiac-calendar-1930-2031.csv` — the same table, for spreadsheets.
- `query.mjs` — a 40-line lookup: give it a birth date, it gives the animal and tells you whether the boundary mattered.
- `compute.mjs` — regenerates the JSON and CSV from Node's ICU Chinese calendar. No third-party data.

### Fields

| Field | Example | Meaning |
| --- | --- | --- |
| `year` | `2026` | Gregorian year the Chinese year is named for |
| `lunarNewYear` | `2026-02-17` | First day of that Chinese year (ISO date) |
| `animal` | `Horse` | One of the twelve |
| `branch` | `午` | Earthly branch, the character behind the animal |
| `branchPinyin` | `wǔ` | How the branch is read |
| `stem` | `丙` | Heavenly stem |
| `stemPinyin` | `bǐng` | How the stem is read |
| `element` | `Fire` | From the stem, not the animal |
| `fullName` | `Fire Horse` | What people actually say |
| `pair` | `丙午` | Stem + branch, the sexagenary name of the year |

## What the data does and does not claim

- It **does** say when each Chinese year begins and which name it carries, 1930–2031.
- It **does not** say anything about personality, compatibility or fortune. This is a calendar, not a horoscope. The animal is a label on a year, in the same way "Thursday" is a label on a day.

## Use it

```bash
node query.mjs 2026-02-16   # the day before Lunar New Year 2026
node query.mjs 2026-02-17   # Lunar New Year itself
```

```
2026-02-16 → Snake (2025, 乙巳), because Lunar New Year 2026 begins 17 February 2026.
2026-02-17 → Horse (2026, 丙午), from the first day of the year.
```

Regenerate everything:

```bash
node compute.mjs
```

## Licence

Data: CC BY 4.0 — use it, including commercially, with attribution to **Chinamaxxing Guide** and a link to <https://chinamaxxingguide.com/tools/zodiac/>. Code: MIT.

If you publish a correction built on this table, link the calculator, not this README: <https://chinamaxxingguide.com/tools/zodiac/>.

## Why this exists

It is the data behind a free calculator that asks one question — your birth date — and answers with the animal plus the date that decided it: <https://chinamaxxingguide.com/tools/zodiac/>.

The same publisher keeps three free tests (what kind of China person you are, whether you could survive daily life there, and the zodiac calculator) at <https://chinamaxxingguide.com/test/chinamaxxing/> and <https://chinamaxxingguide.com/test/survival/>.

## Where this data is used

This calendar runs the zodiac tool at [chinamaxxingguide.com/tools/zodiac](https://chinamaxxingguide.com/tools/zodiac/) - one page per animal, plus the year-by-year lookup that tells you which animal a given birth date belongs to. The tool's "How to cite" line points back here, so a reader who arrives at either end can find the other.

If you quote it, cite the version (v1.0.0). Corrections are then auditable instead of silent.
