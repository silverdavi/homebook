#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-16",
  subject: "Day 65 — the shorter day you asked for. Done at 11:15.",
  topic: "You asked for a shorter day, and that is fair. Today runs 9:30 to 11:15. The chant is Exodus 36:14 to 36:19, in order, with one recording for Dad. School is one idea: a triangle is half a rectangle. The exam is 6 questions.",
  material: "Today's short triangle sheet (6 problems), from the printer. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "Thank you for asking instead of just stopping. That is exactly how this should work.",
  reminder: "write ÷ 2 next to base × height before you multiply.",
  endRule:
    "Today is 9:30 to 11:15. At 11:15 the day is done.",
});
