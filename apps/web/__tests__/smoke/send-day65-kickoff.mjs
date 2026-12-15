#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-16",
  subject: "Day 65 — the second half in order. Morning ends at 12:00.",
  topic: "Half the morning is Exodus 36:14 to 36:19, in order, with one recording for Dad. 36:16 to 36:19 get their first recording. School is triangle area: half the rectangle. World: the Boston Tea Party, 1773.",
  material: "Today's short triangle sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "The multiplying on triangles was right in November. Only the half was missing. Today is about the half.",
  reminder: "write ÷ 2 next to base × height before you multiply.",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
