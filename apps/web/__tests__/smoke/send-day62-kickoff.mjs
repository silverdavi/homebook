#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-10",
  subject: "Day 62 — through zero. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:17, the twin plus yetiv. School is temperature up and down through zero. Today is also Human Rights Day.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.",
  reminder: "a fall is a minus. Zero is a mark you may cross (Day 37).",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
