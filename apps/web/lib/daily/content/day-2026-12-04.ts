import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-04.json";

const DATE = "2026-12-04";
const HELP = `/daily/${DATE}`;
const clock = (h: number, m: number) => `${h}:${String(m).padStart(2, "0")}`;

function compQ(id: string, a: number): Question {
  return numericQ(id, `A right angle is split into ${a}° and what else?`, 90 - a, `90 − ${a} = ${90 - a}.`, HELP, { unit: "°" });
}
function spanQ(id: string, h1: number, m1: number, h2: number, m2: number): Question {
  const answer = h2 * 60 + m2 - (h1 * 60 + m1);
  return numericQ(id, `Minutes from ${clock(h1, m1)} to ${clock(h2, m2)}?`, answer, `${answer} minutes.`, HELP, { unit: "min" });
}
function rectQ(id: string, a: number, b: number): Question {
  return numericQ(id, `Perimeter of a ${a} cm by ${b} cm rectangle?`, 2 * (a + b), `2 × (${a} + ${b}) = ${2 * (a + b)}.`, HELP, { unit: "cm" });
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "The story that one day's oil lasted eight days is told…", ["Later, in the Talmud, not in the earliest accounts", "In a letter Antiochus wrote to the Temple", "By the Roman senate, the same year", "In the US Constitution, as a footnote"], 0, "The earlier books tell the rededication. The oil is a later telling.", HELP),
      choiceQ("a-h2", "history", "What had Antiochus IV banned in Judea?", ["Jewish practice: Torah, Shabbat, and worship at the Temple", "All farming north of Jerusalem, not quite, not quite", "Greek language in the marketplace, not quite", "Travel by sea during the winter, not quite"], 0, "The revolt was a response to that ban.", HELP),
      choiceQ("a-k1", "generalKnowledge", "Chanukah lasts eight nights because…", ["The oil story, and the rededication, are remembered that long", "There are eight books in the Torah, not quite", "The Temple had eight gates, not quite, not quite", "Winter has eight short weeks, not quite, not quite"], 0, "One more candle each night.", HELP),
      choiceQ("a-k2", "generalKnowledge", "A fair way to tell this story is…", ["The community kept its learning, and the later rulers were not all gentle", "One side was entirely right for the next hundred years", "The oil is a lab report from the Temple, not quite, not quite", "Candles matter more than the reason for them, not quite"], 0, "The lights lasted. So did the habit of studying.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "Hanukkah marks the rededication of…", ["The Temple in Jerusalem", "The library in Alexandria", "The walls of Rome", "The first synagogue in Spain"], 0, "After it had been used for a different worship.", HELP),
    choiceQ("b-h2", "history", "The Maccabees were…", ["A Jewish family who fought the ban on their practice", "Roman governors sent to collect a tax", "Priests who sided with Antiochus, not quite", "Merchants who sold oil to the Temple"], 0, "Their name is attached to the revolt.", HELP),
    choiceQ("b-k1", "generalKnowledge", "This week's three math moves were…", ["90 or 180, minutes on a clock, and around the outside", "Volume, speed, and the Pythagorean theorem", "Pi, negatives, and order of operations, not quite", "Percents, maps, and averages, not quite"], 0, "You already did the harder list. This week was the calm one.", HELP),
    choiceQ("b-k2", "generalKnowledge", "Tonight is the first night. The morning still…", ["Ends at 12:00, the same as every day this week", "Runs until the candles are lit, not quite", "Is cancelled because of the holiday", "Moves to the evening, after dinner"], 0, "Candles are later. School is the morning.", HELP),
  ];
}

const build = (key: "a" | "b", data: { comp: number[]; spans: number[][]; rect: number[][] }) => [
  ...data.comp.map((a, i) => compQ(`${key}-c${i + 1}`, a)),
  ...data.spans.map(([h1, m1, h2, m2], i) => spanQ(`${key}-t${i + 1}`, h1, m1, h2, m2)),
  ...data.rect.map(([a, b], i) => rectQ(`${key}-r${i + 1}`, a, b)),
  ...world(key),
];

export const day20261204: Day = {
  date: DATE,
  title: "Day 58 — A short lap, then lights",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["This week's review", "Chanukah"],
  versionA: applyOrder(build("a", generated.a), generated.order),
  versionB: applyOrder(build("b", generated.b), generated.order),
};
