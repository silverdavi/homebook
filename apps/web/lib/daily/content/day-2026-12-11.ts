import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-11.json";

const DATE = "2026-12-11";
const HELP = `/daily/${DATE}`;
const names: Record<number, string> = { 4: "fourths", 5: "fifths", 6: "sixths", 8: "eighths", 10: "tenths" };

function addQ(id: string, a: number, b: number, den: number): Question {
  return numericQ(id, `${a}/${den} + ${b}/${den}. How many ${names[den]}?`, a + b, `${a} + ${b} = ${a + b}, over ${den}.`, HELP);
}
function ofQ(id: string, num: number, den: number, whole: number): Question {
  return numericQ(id, `What is ${num}/${den} of ${whole}?`, (whole / den) * num, `Divide by ${den}, then multiply by ${num}.`, HELP);
}
function tempQ(id: string, start: number, delta: number): Question {
  const way = delta < 0 ? `falls ${-delta}` : `rises ${delta}`;
  return numericQ(id, `It is ${start}°. It ${way} degrees. Now?`, start + delta, `${start} + (${delta}) = ${start + delta}.`, HELP, { unit: "°" });
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-k1", "generalKnowledge", "2/8 + 5/8 keeps which denominator?", ["8", "16", "10", "4"], 0, "Same pieces. Add the counts.", HELP),
      choiceQ("a-k2", "generalKnowledge", "1/4 of 20 is…", ["5", "16", "24", "4"], 0, "20 ÷ 4 = 5.", HELP),
      choiceQ("a-h1", "history", "Braille's alphabet is read by…", ["Touch, with a cell of six dots", "Ear, with a different note per letter", "A glow that only works at night", "Foot, with a pattern on the floor"], 0, "He finished the idea as a teenager.", HELP),
      choiceQ("a-h2", "history", "Yellowstone was set aside so that…", ["The land would stay public instead of being sold", "One family could farm all of it, not quite", "The army could use it as a fort", "Visitors would pay a rent to a company"], 0, "1872. A park and a library are the same kind of promise.", HELP),
    ];
  }
  return [
    choiceQ("b-k1", "generalKnowledge", "The temperature is 4°. It falls 7 degrees. Now it is…", ["−3°", "11°", "3°", "−7°"], 0, "4 − 7 crosses zero.", HELP),
    choiceQ("b-k2", "generalKnowledge", "Change is paid minus cost. $5.00 minus $3.50 is…", ["150 cents", "350 cents", "500 cents", "850 cents"], 0, "500 − 350 = 150.", HELP),
    choiceQ("b-h1", "history", "Human Rights Day is December 10 because of…", ["The Universal Declaration, adopted in 1948", "The opening of Yellowstone, not quite", "Braille's fifteenth birthday", "The first night of Chanukah"], 0, "Rights because you are a person, not because a government is feeling kind.", HELP),
    choiceQ("b-h2", "history", "Annie Jump Cannon is the reason astronomers still say…", ["O B A F G K M, hottest star to coolest", "That the sun is the largest star", "That spectra cannot be sorted by hand", "That Harvard declined to study stars"], 0, "She classified hundreds of thousands of them.", HELP),
  ];
}

const build = (key: "a" | "b", data: { add: number[][]; of: number[][]; chg: number[][] }) => [
  ...data.add.map(([a, b, den], i) => addQ(`${key}-f${i + 1}`, a, b, den)),
  ...data.of.map(([num, den, whole], i) => ofQ(`${key}-o${i + 1}`, num, den, whole)),
  ...data.chg.map(([start, delta], i) => tempQ(`${key}-t${i + 1}`, start, delta)),
  ...world(key),
];

export const day20261211: Day = {
  date: DATE,
  title: "Day 63 — A calm lap of the two weeks",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Two-week review"],
  versionA: applyOrder(build("a", generated.a), generated.order),
  versionB: applyOrder(build("b", generated.b), generated.order),
};
