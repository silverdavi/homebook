#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-08",
  subject: "Day 60 — a fraction of a number. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:11: new tunes, then hum. School is divide by the bottom, then multiply by the top.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "same-bottom fractions: add the tops only (yesterday).",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
