import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-02.json";

const DATE = "2026-12-02";
const HELP = `/daily/${DATE}`;

function rectQ(id: string, a: number, b: number): Question {
  return numericQ(id, `A rectangle is ${a} cm by ${b} cm. What is its perimeter, in cm?`, 2 * (a + b), `Add the two sides: ${a + b}. Double it: ${2 * (a + b)}.`, HELP, { unit: "cm" });
}
function triQ(id: string, a: number, b: number, c: number): Question {
  return numericQ(id, `A triangle has sides ${a} cm, ${b} cm, and ${c} cm. What is its perimeter, in cm?`, a + b + c, `Add the sides: ${a} + ${b} + ${c} = ${a + b + c}.`, HELP, { unit: "cm" });
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "Lewis Latimer's improvement to the light bulb was…", ["A filament that lasted longer than the early ones", "A switch that turned the bulb off by itself", "A glass that changed color with the weather", "A battery small enough to hide in a pocket"], 0, "The bulb was not one person's idea from nothing.", HELP),
      choiceQ("a-h2", "history", "Thomas Edison's real advantage was…", ["A lab full of people trying things, and the money to keep going", "That he was the only person who understood light", "A law that banned other inventors for ten years", "A filament he carved from a single diamond, not quite"], 0, "Credit for a big invention is usually shared.", HELP),
      choiceQ("a-k1", "generalKnowledge", "Perimeter means…", ["The distance around the outside", "The space inside the shape", "The height times the base", "The longest side only"], 0, "Area is the inside. You already learned that.", HELP),
      choiceQ("a-k2", "generalKnowledge", "Why does a rectangle's perimeter double the sum of two sides?", ["The opposite sides match, so each pair is counted twice", "A rectangle has only two sides, not quite", "The corners are always 45 degrees, not quite", "You multiply the sides instead of adding"], 0, "Length, width, length, width.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "The light bulb is a better story when we say…", ["Many people improved it, over many years", "One person woke up and built the modern world", "It was illegal to improve someone else's idea", "Candles were banned the year it appeared"], 0, "Latimer, Edison, and others each held a piece.", HELP),
    choiceQ("b-h2", "history", "Latimer was also one of the drafters for…", ["Alexander Graham Bell's telephone patent", "The US Constitution, not quite", "The first map of the moon", "The rules of baseball, not quite"], 0, "He was a draftsman as well as an inventor.", HELP),
    choiceQ("b-k1", "generalKnowledge", "A 5 cm by 3 cm rectangle has a perimeter of…", ["16 cm, because 2 × (5 + 3) = 16", "15 cm, because 5 × 3 = 15", "8 cm, because 5 + 3 = 8", "2 cm, because 5 − 3 = 2"], 0, "15 would be the area, not the walk around.", HELP),
    choiceQ("b-k2", "generalKnowledge", "Sharing credit for an invention matters because…", ["The person left out of the story often did the lasting part", "Inventions only count if a crowd agrees, not quite", "A patent is the same thing as a storybook", "Labs work better with one name on the door"], 0, "Latimer's filament is the part that made bulbs practical.", HELP),
  ];
}

const versionA: Question[] = [
  ...generated.a.rect.map(([a, b]: number[], i: number) => rectQ(`a-r${i + 1}`, a, b)),
  ...generated.a.tri.map(([a, b, c]: number[], i: number) => triQ(`a-t${i + 1}`, a, b, c)),
  ...world("a"),
];
const versionB: Question[] = [
  ...generated.b.rect.map(([a, b]: number[], i: number) => rectQ(`b-r${i + 1}`, a, b)),
  ...generated.b.tri.map(([a, b, c]: number[], i: number) => triQ(`b-t${i + 1}`, a, b, c)),
  ...world("b"),
];

export const day20261202: Day = {
  date: DATE,
  title: "Day 56 — Around the outside",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Perimeter", "Who gets credit"],
  versionA: applyOrder(versionA, generated.order),
  versionB: applyOrder(versionB, generated.order),
};
