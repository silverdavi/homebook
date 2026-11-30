import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-07.json";

const DATE = "2026-12-07";
const HELP = `/daily/${DATE}`;
const names: Record<number, string> = { 4: "fourths", 5: "fifths", 6: "sixths", 8: "eighths", 10: "tenths" };

function addQ(id: string, a: number, b: number, den: number): Question {
  return numericQ(
    id,
    `${a}/${den} + ${b}/${den}. How many ${names[den]} is that? The denominator does not change.`,
    a + b,
    `${a} + ${b} = ${a + b}. The answer is ${a + b}/${den}.`,
    HELP,
  );
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "Louis Braille finished his alphabet when he was about…", ["15", "40", "6", "65"], 0, "He was a student at the school for the blind in Paris.", HELP),
      choiceQ("a-h2", "history", "Braille's alphabet is read by…", ["Touch: raised dots, in a cell of six", "A special ink that glows in the dark", "Listening to a recording of each letter", "A code of long and short flashes"], 0, "Six dots are enough for letters, numbers, and punctuation.", HELP),
      choiceQ("a-k1", "generalKnowledge", "When the denominators match, you…", ["Add the numerators and keep the denominator", "Add the denominators and keep the numerator", "Multiply across and flip the second fraction", "Turn both fractions into mixed numbers first"], 0, "The bottom is the size of the piece. It stays.", HELP),
      choiceQ("a-k2", "generalKnowledge", "Braille matters for the same reason a library card does:", ["Reading should not depend on one kind of eyes, or one kind of wallet", "Only one alphabet should exist in a country, not quite", "Dots are faster than letters for everyone, not quite", "Books are better when they are short, not quite, not quite"], 0, "The words are the same. The way in is different.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "The school Braille attended had been founded to teach blind students to read…", ["Raised letters they could feel", "Only by listening to a teacher", "In the dark, with ordinary ink", "From carved pictures, with no words"], 0, "His dots were simpler than the raised print.", HELP),
    choiceQ("b-h2", "history", "Braille's system was based on a military code for…", ["Reading messages by touch, at night, without a light", "Signaling ships with colored flags, not quite", "Marking crates in a warehouse, not quite", "Writing music for a full orchestra"], 0, "Captain Charles Barbier had built a night-writing code. Braille, a teenager, made it usable as an alphabet.", HELP),
    choiceQ("b-k1", "generalKnowledge", "2/8 + 3/8 = ?", ["5/8", "5/16", "6/8", "1/8"], 0, "Add the tops. The bottom stays 8.", HELP),
    choiceQ("b-k2", "generalKnowledge", "A raised-dot alphabet is a kind of fairness because…", ["The same book can be read by someone who does not see the print", "It replaces spoken language entirely, not quite", "It is secret unless you were taught in Paris, not quite", "It only works for numbers, not words, not quite"], 0, "He was 15. The alphabet is still the one in use.", HELP),
  ];
}

const build = (key: "a" | "b", rows: number[][]) => [
  ...rows.map(([a, b, den], i) => addQ(`${key}-f${i + 1}`, a, b, den)),
  ...world(key),
];

export const day20261207: Day = {
  date: DATE,
  title: "Day 59 — Fractions with the same bottom",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Adding fractions", "Braille"],
  versionA: applyOrder(build("a", generated.a.add), generated.order),
  versionB: applyOrder(build("b", generated.b.add), generated.order),
};
