#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-11",
  subject: "Day 63 — two calm weeks, done.",
  topic: "Half the morning is Exodus 36:12: zinor, munach, segol, one recording. School is a lap of both short weeks. You have been doing great.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "tops stay, bottoms stay; of means divide then multiply; change is subtraction.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
