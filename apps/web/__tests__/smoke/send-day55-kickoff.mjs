#!/usr/bin/env node
import { runKickoff } from "./kickoff-helper.mjs";

await runKickoff({
  date: "2026-12-01",
  subject: "Day 55 — bar mitzvah only. You pick the verse.",
  topic: "The whole morning is chanting. Start wherever you want. A good order is Exodus 36:8 first, then one take you want Dad to hear.",
  material: "No school sheet unless you want one. The bar mitzvah page is thesilvers.app/bar-mitzvah",
  note: "You asked for a day that is only bar mitzvah, and this is that day. The school lesson is on the page if you change your mind. You don't have to. When you have a take you like, press Send to Dad.",
  reminder: "36:8 is the first verse of the aliyah. One take is enough.",
  endRule:
    "This morning is bar mitzvah only, 9:30 to 12:00. At 12:00 the day is done.",
});
