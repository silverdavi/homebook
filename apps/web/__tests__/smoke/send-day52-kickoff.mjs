#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-11-23",
  subject: "Day 52 — angles. School ends 12:30 today.",
  topic: "Angles add up: 180° in a triangle, 180° on a straight line, 360° in a four-sided shape.",
  material: "The Monday Day 52 angles sheet and Monday World sheet, from the printer",
  note: "The World block is about Flint, Michigan, and what happened when the city changed its water. If you finish early, the blue “Finished before 12:30?” box at the end of the schedule has optional extras.",
  reminder: "a triangle's area is base × height ÷ 2 (Day 49).",
  endRule:
    "School ends at 12:30. From 12:30 to 1:30 it's TV only: no phone and no computer. Phone and computer at 1:30.",
});
