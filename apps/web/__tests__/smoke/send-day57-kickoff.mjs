#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-03",
  subject: "Day 57 — zeros. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:14. Two pashta marks are sung once. School is ×10, ×100, and ÷10.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "each place is worth ten times the place on its right.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
