import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-11-24.json";

const DATE = "2026-11-24";
const HELP = `/daily/${DATE}`;

const TRIPLES: [number, number, number][] = [
  [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29],
  [6, 8, 10], [9, 12, 15], [9, 40, 41], [12, 35, 37], [12, 16, 20],
  [15, 20, 25], [15, 36, 39], [18, 24, 30], [16, 30, 34], [21, 28, 35], [10, 24, 26],
];

function hypOf(a: number, b: number): number {
  const hit = TRIPLES.find(([x, y]) => (x === a && y === b) || (x === b && y === a));
  if (!hit) throw new Error(`no triple for ${a}, ${b}`);
  return hit[2];
}

function legOf(c: number, a: number): number {
  const hit = TRIPLES.find(([x, y, z]) => z === c && (x === a || y === a));
  if (!hit) throw new Error(`no triple for ${c}, ${a}`);
  return hit[0] === a ? hit[1] : hit[0];
}

function hypQ(id: string, a: number, b: number): Question {
  const c = hypOf(a, b);
  return numericQ(
    id,
    `A right triangle has legs of ${a} and ${b}. How long is the hypotenuse?`,
    c,
    `${a}² + ${b}² = ${a * a + b * b} = ${c}², so the hypotenuse is ${c}.`,
    HELP,
  );
}

function legQ(id: string, c: number, a: number): Question {
  const b = legOf(c, a);
  return numericQ(
    id,
    `A right triangle has a hypotenuse of ${c} and one leg of ${a}. How long is the other leg?`,
    b,
    `${c}² − ${a}² = ${c * c - a * a} = ${b}², so the other leg is ${b}.`,
    HELP,
  );
}

const versionA: Question[] = [
  ...generated.a.hyp.map(([a, b], i) => hypQ(`a-p${i + 1}`, a, b)),
  ...generated.a.leg.map(([c, a], i) => legQ(`a-l${i + 1}`, c, a)),
  choiceQ("a-g1", "geography", "The Galápagos Islands, which Darwin visited, belong to which country?", ["Ecuador", "Ethiopia", "Egypt", "Estonia"], 0, "They sit in the Pacific, about 600 miles off South America.", HELP),
  choiceQ("a-g2", "geography", "Darwin's ship, the Beagle, sailed mostly to study the coasts of…", ["South America", "Antarctica", "New Zealand", "Scandinavia"], 0, "The voyage lasted five years, from 1831 to 1836.", HELP),
  choiceQ("a-h1", "history", "On the Origin of Species was published on…", ["November 24, 1859", "July 4, 1776", "November 9, 1989", "January 1, 1900"], 0, "167 years ago today.", HELP),
  choiceQ("a-h2", "history", "What is natural selection?", ["Helpful traits get passed on because those living things survive", "Animals choose the traits they want and then grow them", "Every species was made once and never changed again", "Stronger countries are meant to rule weaker ones"], 0, "The last idea is a misuse called social Darwinism, not science.", HELP),
  choiceQ("a-k1", "generalKnowledge", "Which of these is real evidence for evolution?", ["Fossils, shared DNA, and changes we can watch happen", "A ladder with humans standing on the top rung", "Old drawings that rank human races by skull shape", "The idea that whatever survives is morally right"], 0, "Evolution describes how life changes. It does not rank people.", HELP),
  choiceQ("a-k2", "generalKnowledge", "In a right triangle, a² + b² = ?", ["c², where c is the hypotenuse", "c, where c is the shortest side", "a + b, the two legs added", "2 × a × b"], 0, "The hypotenuse is the longest side, opposite the right angle.", HELP),
];

const versionB: Question[] = [
  ...generated.b.hyp.map(([a, b], i) => hypQ(`b-p${i + 1}`, a, b)),
  ...generated.b.leg.map(([c, a], i) => legQ(`b-l${i + 1}`, c, a)),
  choiceQ("b-g1", "geography", "Where did Darwin do most of his famous watching of finches and tortoises?", ["The Galápagos Islands", "The Hawaiian Islands", "The Canary Islands", "The British Isles"], 0, "Different islands had different beaks and shells.", HELP),
  choiceQ("b-g2", "geography", "Darwin was from which country?", ["England", "Ireland", "Iceland", "Italy"], 0, "He was born in Shrewsbury in 1809.", HELP),
  choiceQ("b-h1", "history", "How long was Darwin's voyage on the Beagle?", ["5 years, 1831 to 1836", "5 weeks in 1859", "1 year, 1901 to 1902", "20 years, 1800 to 1820"], 0, "He was 22 when the ship left England.", HELP),
  choiceQ("b-h2", "history", "What was “social Darwinism”?", ["A misuse of evolution to justify racism and empire", "Darwin's own name for his theory of natural selection", "A law passed in 1859 to protect endangered species", "A school subject added to English classes in 1859"], 0, "Scientists reject it. Evolution is not a moral ranking of people.", HELP),
  choiceQ("b-k1", "generalKnowledge", "Darwin's main idea was that species…", ["Change over time from shared ancestors", "Appear suddenly and then stay frozen", "Are arranged in a ladder up to humans", "Were all created in one week in 1859"], 0, "Humans are one branch, not the goal of evolution.", HELP),
  choiceQ("b-k2", "generalKnowledge", "A right triangle has legs 3 and 4. The hypotenuse is…", ["5, because 9 + 16 = 25", "7, because 3 + 4 = 7", "12, because 3 × 4 = 12", "1, because 4 − 3 = 1"], 0, "3-4-5 is the smallest whole-number right triangle.", HELP),
];

export const day20261124: Day = {
  date: DATE,
  title: "Day 53 — The Pythagorean theorem",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Right triangles", "Pythagorean theorem", "Darwin and evolution"],
  versionA: applyOrder(versionA, generated.order),
  versionB: applyOrder(versionB, generated.order),
};
