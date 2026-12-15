#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-17",
  subject: "Day 66 — the whole aliyah. Friday is off.",
  topic: "Half the morning is the whole aliyah, Exodus 36:8 to 36:19, start to finish, with one take for Dad. School is percent, which is a fraction you already know. World: the first airplane flight, 1903.",
  material: "Today's short percent sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You know all twelve verses. Today they become one reading. If a verse slips, keep going.",
  reminder: "25% is 1/4, 75% is 3/4. Divide by the bottom, then times the top, the way you already do.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done. Tomorrow is off.",
});
