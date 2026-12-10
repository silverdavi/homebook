import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-10.json";

const DATE = "2026-12-10";
const HELP = `/daily/${DATE}`;

function tempQ(id: string, start: number, delta: number): Question {
  const answer = start + delta;
  const way = delta < 0 ? `falls ${-delta}` : `rises ${delta}`;
  return numericQ(
    id,
    `The temperature is ${start}°. It ${way} degrees. What is it now?`,
    answer,
    `${start} + (${delta}) = ${answer}.`,
    HELP,
    { unit: "°" },
  );
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "The 13th Amendment, ratified in 1865, did what?", ["Ended slavery in the whole United States", "Gave women the vote in federal elections", "Created the first national park", "Set the workday at eight hours"], 0, "You met it beside the Gettysburg Address.", HELP),
      choiceQ("a-h2", "history", "A temperature scale that crosses zero is useful because…", ["Zero is a mark you pass, not the bottom of the world", "Nothing can be colder than 0° on any scale", "Negative numbers were invented for winter", "Celsius and Fahrenheit are the same numbers"], 0, "You already walked a number line through zero.", HELP),
      choiceQ("a-k1", "generalKnowledge", "The temperature is 3°. It falls 5 degrees. Now it is…", ["−2°", "8°", "2°", "−8°"], 0, "3 − 5 crosses zero.", HELP),
      choiceQ("a-k2", "generalKnowledge", "A rise of 4 degrees from −1° lands on…", ["3°", "−5°", "4°", "−3°"], 0, "−1 + 4 = 3.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "December 10 is Human Rights Day because…", ["The UN adopted the Universal Declaration that day in 1948", "The 13th Amendment, ending slavery in the US, was ratified that day", "The United Nations was founded that day, right after World War II", "Nelson Mandela walked out of prison that day and thanked the world"], 0, "1948, at the United Nations.", HELP),
    choiceQ("b-h2", "history", "The Declaration says, in plain words, that…", ["People have rights simply because they are people", "Rights come from your country, and each country decides who gets them", "Adults have rights, and children get them when they turn eighteen", "Every country must obey it, or the UN sends soldiers to enforce it"], 0, "It is not a law by itself. It is the list countries said out loud.", HELP),
    choiceQ("b-k1", "generalKnowledge", "A fall in temperature is a…", ["Negative change: you subtract", "Positive change: you always add the size", "Perimeter problem in disguise", "Fraction with a new denominator"], 0, "Down the number line.", HELP),
    choiceQ("b-k2", "generalKnowledge", "Passing through zero is allowed. 2° falling by 6 lands on…", ["−4°", "8°", "4°", "−8°"], 0, "2 − 6 = −4.", HELP),
  ];
}

const build = (key: "a" | "b", rows: number[][]) => [
  ...rows.map(([start, delta], i) => tempQ(`${key}-t${i + 1}`, start, delta)),
  ...world(key),
];

export const day20261210: Day = {
  date: DATE,
  title: "Day 62 — Up and down through zero",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Temperature", "Human Rights Day"],
  versionA: applyOrder(build("a", generated.a.chg), generated.order),
  versionB: applyOrder(build("b", generated.b.chg), generated.order),
};
