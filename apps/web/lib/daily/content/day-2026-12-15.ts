import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-15.json";

const DATE = "2026-12-15";
const HELP = `/daily/${DATE}`;

const show = (n: number) => (n < 0 ? `(−${-n})` : `${n}`);

function fallQ(id: string, start: number, change: number): Question {
  const answer = start + change;
  return numericQ(
    id,
    `It is ${start}°. It falls ${-change} degrees. What is it now?`,
    answer,
    `Down ${start} to reach 0, then ${-change - start} more below 0: ${answer}°.`,
    HELP,
    { unit: "°" },
  );
}

function negFallQ(id: string, start: number, change: number): Question {
  const answer = start + change;
  return numericQ(
    id,
    `${show(start)} + ${show(change)} = ?`,
    answer,
    `Both go down. ${-start} + ${-change} = ${-answer}, below zero: ${answer}.`,
    HELP,
  );
}

function minusNegQ(id: string, a: number, b: number): Question {
  const answer = a + b;
  return numericQ(
    id,
    `${show(a)} − (−${b}) = ?`,
    answer,
    `Taking away a minus is adding: ${show(a)} + ${b} = ${answer}.`,
    HELP,
  );
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "December 15 is Bill of Rights Day because, on that day in 1791…", ["The first ten amendments to the US Constitution took effect", "The United Nations adopted the Universal Declaration", "Slavery was ended in every state by the 13th Amendment", "The Constitution itself was signed in Philadelphia"], 0, "1791. Freedom of speech and religion are in the First Amendment.", HELP),
      choiceQ("a-h2", "history", "The Universal Declaration of Human Rights (1948) was written by…", ["The United Nations, for people in every country", "The US Congress, as a new amendment", "The British Parliament, after the war", "The Supreme Court, in a famous ruling"], 0, "It is for everyone, everywhere. It is a declaration, not a law.", HELP),
      choiceQ("a-k1", "generalKnowledge", "It is 3°. It falls 8 degrees. The first step is…", ["Go down 3 to reach 0", "Add 3 and 8 to get 11", "Go up 8 from 3", "Write 8 − 3 = 5"], 0, "Down to zero, then the rest below.", HELP),
      choiceQ("a-k2", "generalKnowledge", "−4 + (−3) is…", ["−7", "−1", "1", "7"], 0, "Both go down: 7 below zero.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "Which one is from 1791?", ["The Bill of Rights", "The Universal Declaration of Human Rights", "The 13th Amendment", "The Gettysburg Address"], 0, "1791 Bill of Rights, 1863 Gettysburg, 1865 13th Amendment, 1948 Declaration.", HELP),
    choiceQ("b-h2", "history", "The Bill of Rights protects people from…", ["Their own government going too far", "Other countries invading the United States", "Companies that charge too much", "Neighbors who break the law"], 0, "It limits what the government may do to you.", HELP),
    choiceQ("b-k1", "generalKnowledge", "5 − (−2) is…", ["7", "3", "−3", "−7"], 0, "Minus a minus is plus: 5 + 2.", HELP),
    choiceQ("b-k2", "generalKnowledge", "It is −2°. It falls 6 more degrees. Now it is…", ["−8°", "4°", "−4°", "8°"], 0, "Already below zero, go further down.", HELP),
  ];
}

const build = (key: "a" | "b", data: { fall: number[][]; negfall: number[][]; minusneg: number[][] }) => [
  ...data.fall.map(([s, c], i) => fallQ(`${key}-f${i + 1}`, s, c)),
  ...data.negfall.map(([s, c], i) => negFallQ(`${key}-n${i + 1}`, s, c)),
  ...data.minusneg.map(([a, b], i) => minusNegQ(`${key}-m${i + 1}`, a, b)),
  ...world(key),
];

export const day20261215: Day = {
  date: DATE,
  title: "Day 64 — Signs, slowly",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Adding and subtracting negatives", "Bill of Rights Day"],
  versionA: applyOrder(build("a", generated.a), generated.order),
  versionB: applyOrder(build("b", generated.b), generated.order),
};
