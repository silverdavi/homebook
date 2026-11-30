#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-04",
  subject: "Day 58 — a short Friday. Chanukah starts tonight.",
  topic: "Half the morning is Exodus 36:9: geresh, munach, revia, one recording, then stop. School is a lap of this week, nothing new. Candles are this evening. The morning still ends at 12:00.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "90, 180, minutes, and perimeter. You already did these this week.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
