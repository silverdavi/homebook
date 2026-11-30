#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-11-30",
  subject: "Day 54 — a calm morning. You've been doing great.",
  topic: "Half the morning is Exodus 36:13: warm up, the tunes you know, one recording, one easy pass. Then one school idea: angles that make 90° or 180°.",
  material: "Today's short sheet, from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is gentler on purpose.\n\nThis week and next week, every morning:\n9:30–10:45 bar mitzvah, same four steps as always (warm up, new tune, the verse, one easy pass): thesilvers.app/bar-mitzvah\n10:45–10:55 break\n10:55–11:40 one school idea and a short sheet\n11:40–12:00 a short exam\nDone at 12:00.\n\nMon 11-30  Exodus 36:13, a solo. School: 90° and 180°.\nTue 12-01  Exodus 36:19, learn the tune. School: minutes on a clock.\nWed 12-02  Exodus 36:19, one recording. School: perimeter.\nThu 12-03  Exodus 36:14. School: ×10, ×100, ÷10.\nFri 12-04  Exodus 36:9. A short lap of the week. Chanukah starts that evening.\nMon 12-07  Exodus 36:15. School: fractions with the same bottom.\nTue 12-08  Exodus 36:11, new tunes. School: a fraction of a number.\nWed 12-09  Exodus 36:11, one recording. School: making change.\nThu 12-10  Exodus 36:17. School: temperature through zero.\nFri 12-11  Exodus 36:12. A lap of both weeks.",
  reminder: "a triangle's angles add to 180. Today the other totals are 90 and 180 (Day 52).",
  endRule:
    "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is done.",
});
