import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-03.json";

const DATE = "2026-12-03";
const HELP = `/daily/${DATE}`;

function mulQ(id: string, n: number, by: number): Question {
  return numericQ(id, `What is ${n} × ${by}?`, n * by, `${n} × ${by} = ${n * by}. Add ${by === 10 ? "one" : "two"} zero${by === 10 ? "" : "s"}.`, HELP);
}
function divQ(id: string, n: number): Question {
  return numericQ(id, `What is ${n} ÷ 10?`, n / 10, `${n} ÷ 10 = ${n / 10}. Take off one zero.`, HELP);
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "Ada Lovelace's 1843 notes are remembered because she…", ["Wrote what is called the first published computer program", "Built the first laptop and sold it in London", "Invented the light bulb's long-lasting filament", "Opened the first public library in England"], 0, "The machine she wrote for was never finished.", HELP),
      choiceQ("a-h2", "history", "Charles Babbage designed a machine that would…", ["Calculate by itself, from a set of instructions", "Send voices across the Atlantic by wire", "Print books faster than a person could set type", "Steer a ship without a crew on deck"], 0, "He called the design the Analytical Engine.", HELP),
      choiceQ("a-k1", "generalKnowledge", "To multiply by 100 you…", ["Add two zeros", "Add one zero", "Take off two zeros", "Double the number"], 0, "By 10 is one zero. By 1,000 is three.", HELP),
      choiceQ("a-k2", "generalKnowledge", "Lovelace saw something Babbage's notes did not spell out:", ["A machine that handles numbers could handle symbols, even music", "A machine should only ever add, never multiply", "Instructions are less important than the metal gears", "Programs only work if they are written in English"], 0, "She was looking past the arithmetic.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "The Analytical Engine, in the 1830s, was…", ["Designed on paper, and never actually built", "Installed in every London bank by 1840", "A steam train that carried the mail", "The first telephone, under another name"], 0, "Lovelace wrote for a machine she could not switch on.", HELP),
    choiceQ("b-h2", "history", "Lovelace published her program as…", ["Notes added to a translation of someone else's article", "A novel about a mathematician in Italy, not quite", "A letter she never meant anyone to read", "A patent she filed under Babbage's name"], 0, "The notes were longer than the article.", HELP),
    choiceQ("b-k1", "generalKnowledge", "4,800 ÷ 10 = ?", ["480", "48", "4,8000", "4,810"], 0, "One zero comes off.", HELP),
    choiceQ("b-k2", "generalKnowledge", "Why do the zeros trick work for 10 and 100?", ["Our numbers are built on tens", "Zero means multiply, in every position", "A hundred is always an even number", "Division and multiplication are the same move"], 0, "Each place is worth ten times the place on its right.", HELP),
  ];
}

const versionA: Question[] = [
  ...generated.a.mul10.map((n: number, i: number) => mulQ(`a-x${i + 1}`, n, 10)),
  ...generated.a.mul100.map((n: number, i: number) => mulQ(`a-z${i + 1}`, n, 100)),
  ...generated.a.div10.map((n: number, i: number) => divQ(`a-d${i + 1}`, n)),
  ...world("a"),
];
const versionB: Question[] = [
  ...generated.b.mul10.map((n: number, i: number) => mulQ(`b-x${i + 1}`, n, 10)),
  ...generated.b.mul100.map((n: number, i: number) => mulQ(`b-z${i + 1}`, n, 100)),
  ...generated.b.div10.map((n: number, i: number) => divQ(`b-d${i + 1}`, n)),
  ...world("b"),
];

export const day20261203: Day = {
  date: DATE,
  title: "Day 57 — Zeros that move a number",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Times 10 and 100", "Ada Lovelace"],
  versionA: applyOrder(versionA, generated.order),
  versionB: applyOrder(versionB, generated.order),
};
