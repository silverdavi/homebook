#!/usr/bin/env node
// Friday is a day off. scripts/daily-morning.sh sends this every Friday instead of a school kickoff.
// Usage (from apps/web): node __tests__/smoke/friday-note.mjs [YYYY-MM-DD] [--send]
// No date means today in New York. Dry run unless --send.
import fs from "node:fs";
import path from "node:path";
import { runNote } from "./kickoff-helper.mjs";

const data = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "lib/daily/fridays.json"), "utf8"),
);

const nyToday = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York",
}).format(new Date());
const date = process.argv.slice(2).find((a) => /^\d{4}-\d{2}-\d{2}$/.test(a)) ?? nyToday;

// Same rule as lib/daily/fridays.ts: a fixed date wins, otherwise rotate one idea per week.
function ideaFor(iso) {
  if (data.dates?.[iso]) return data.dates[iso];
  const ms = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
  const weeks = Math.round((ms(iso) - ms(data.firstFriday)) / (7 * 86400000));
  const n = data.ideas.length;
  return data.ideas[((weeks % n) + n) % n];
}

await runNote({
  date,
  subject: "Day off",
  paragraphs: [
    "No school today. No exam, no sheets, no schedule.",
    `If you want something to do, and only if you want: ${ideaFor(date)}`,
    "See you Monday at 9:30.",
  ],
});
