#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-07",
  subject: "Day 59 — same bottoms. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:15, the twin of Friday's verse. School is adding fractions when the denominators match.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "add the tops and keep the bottom. 2/8 + 3/8 = 5/8.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
