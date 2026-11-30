#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-02",
  subject: "Day 56 — around the outside. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:19 again: one solo recording is enough. School is perimeter, the walk around the outside.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "area is the inside. Perimeter is the outside (Day 34).",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
