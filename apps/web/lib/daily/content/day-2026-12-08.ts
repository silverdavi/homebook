import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-08.json";

const DATE = "2026-12-08";
const HELP = `/daily/${DATE}`;

function ofQ(id: string, num: number, den: number, whole: number): Question {
  const answer = (whole / den) * num;
  return numericQ(
    id,
    `What is ${num}/${den} of ${whole}?`,
    answer,
    `${whole} ÷ ${den} = ${whole / den}, then × ${num} = ${answer}.`,
    HELP,
  );
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-g1", "geography", "Yellowstone, the first national park, is mostly in…", ["Wyoming", "Florida", "Maine", "Hawaii"], 0, "It also reaches into Montana and Idaho.", HELP),
      choiceQ("a-h1", "history", "Yellowstone became a national park in…", ["1872", "1776", "1972", "1492"], 0, "The idea was that some land is kept for everyone, not sold off.", HELP),
      choiceQ("a-k1", "generalKnowledge", "To find 3/4 of a number you…", ["Divide by 4, then multiply by 3", "Multiply by 4, then divide by 3", "Add 3 and 4, then stop", "Subtract 4 from the number"], 0, "The bottom tells you how many equal pieces.", HELP),
      choiceQ("a-k2", "generalKnowledge", "A national park is public in the same way a library is:", ["You don't have to be rich to walk into it", "Only scientists are allowed past the gate", "The land is rented to the highest bidder each year", "Each state keeps its parks closed in the winter"], 0, "The care of it is the public part. The visit is the easy part.", HELP),
    ];
  }
  return [
    choiceQ("b-g1", "geography", "The National Park Service looks after places that belong to…", ["The public, including people who will never live nearby", "The family that arrived there first", "Whichever company builds the roads, not quite", "Only the people born in that state"], 0, "A park in Wyoming is also yours.", HELP),
    choiceQ("b-h1", "history", "Setting Yellowstone aside in 1872 was new because…", ["A government kept land out of private sale for the public", "It was the first farm owned by the army", "It banned all visitors for fifty years, not quite", "It was bought from France in that same year"], 0, "Other countries copied the idea later.", HELP),
    choiceQ("b-k1", "generalKnowledge", "1/2 of 18 is…", ["9", "36", "16", "2"], 0, "18 ÷ 2 = 9.", HELP),
    choiceQ("b-k2", "generalKnowledge", "“Of” in “3/4 of 20” means…", ["Multiply, after you have split 20 into 4", "Add 3, 4, and 20, not quite", "Subtract 4 from 20, not quite", "Divide 3 by 20, not quite, not quite"], 0, "20 ÷ 4 = 5, and 5 × 3 = 15.", HELP),
  ];
}

const build = (key: "a" | "b", rows: number[][]) => [
  ...rows.map(([num, den, whole], i) => ofQ(`${key}-f${i + 1}`, num, den, whole)),
  ...world(key),
];

export const day20261208: Day = {
  date: DATE,
  title: "Day 60 — A fraction of a number",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Fractions of amounts", "National parks"],
  versionA: applyOrder(build("a", generated.a.of), generated.order),
  versionB: applyOrder(build("b", generated.b.of), generated.order),
};
