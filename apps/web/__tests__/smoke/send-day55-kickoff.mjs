#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-01",
  subject: "Day 55 — minutes on a clock. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:19: learn mahapach, pashta, and zakef katan, then hum the verse and record once. School is minutes between two times.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "an hour is 60 minutes, not 100.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
