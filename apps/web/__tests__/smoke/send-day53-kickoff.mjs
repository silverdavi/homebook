#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-11-24",
  subject: "Day 53 — right triangles. School ends 12:30 today.",
  topic: "The Pythagorean theorem: in a right triangle, a² + b² = c². c is the longest side.",
  material: "The Tuesday Day 53 right-triangle sheet and Tuesday World sheet, from the printer",
  note: "The World block is about Darwin's On the Origin of Species, published 167 years ago today. If you finish early, the blue “Finished before 12:30?” box at the end of the schedule has optional extras.",
  reminder: "same signs give +, different signs give − (Day 51).",
  endRule:
    "School ends at 12:30. From 12:30 to 1:30 it's TV only: no phone and no computer. Phone and computer at 1:30.",
});
