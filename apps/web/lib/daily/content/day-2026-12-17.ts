import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-17.json";

const DATE = "2026-12-17";
const HELP = `/daily/${DATE}`;

const FRACTION: Record<number, [number, number]> = { 10: [1, 10], 20: [1, 5], 25: [1, 4], 50: [1, 2], 75: [3, 4] };

function percentQ(id: string, p: number, n: number): Question {
  const [num, den] = FRACTION[p];
  const answer = (n / den) * num;
  const how = num === 1 ? `${p}% is 1/${den}: ${n} ÷ ${den} = ${answer}.` : `${p}% is ${num}/${den}: ${n} ÷ ${den} = ${n / den}, × ${num} = ${answer}.`;
  return numericQ(id, `What is ${p}% of ${n}?`, answer, how, HELP);
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "On December 17, 1903, the Wright brothers…", ["Flew the first powered airplane, for 12 seconds", "Crossed the Atlantic in a hot-air balloon", "Built the first car sold in America", "Launched the first rocket into space"], 0, "Kitty Hawk, North Carolina. About 120 feet.", HELP),
      choiceQ("a-h2", "history", "Before they built airplanes, the Wright brothers ran a…", ["Bicycle shop in Dayton, Ohio", "Railroad company in Chicago", "Newspaper in New York City", "Shipyard in Boston Harbor"], 0, "Bicycles taught them balance and light frames.", HELP),
      choiceQ("a-k1", "generalKnowledge", "25% is the same as…", ["1/4", "1/25", "2/5", "1/2"], 0, "25 out of 100 is one quarter.", HELP),
      choiceQ("a-k2", "generalKnowledge", "To find 10% of a number…", ["Divide it by 10", "Multiply it by 10", "Subtract 10 from it", "Divide it by 100"], 0, "10% is 1/10.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "The first powered flight lasted about…", ["12 seconds", "12 minutes", "2 hours", "1 full day"], 0, "Short, but it was the start.", HELP),
    choiceQ("b-h2", "history", "Which came first?", ["The Wright brothers' flight", "The first person on the Moon", "The Universal Declaration", "The first commercial jet airliner"], 0, "1903 flight, 1948 Declaration, 1952 jet airliner, 1969 Moon.", HELP),
    choiceQ("b-k1", "generalKnowledge", "75% of 40 is…", ["30", "10", "34", "75"], 0, "40 ÷ 4 = 10, × 3 = 30.", HELP),
    choiceQ("b-k2", "generalKnowledge", "20% is the same as…", ["1/5", "1/20", "2/5", "1/2"], 0, "20 out of 100 is one fifth.", HELP),
  ];
}

const build = (key: "a" | "b", data: { of: number[][] }) => [
  ...data.of.map(([p, n], i) => percentQ(`${key}-p${i + 1}`, p, n)),
  ...world(key),
];

export const day20261217: Day = {
  date: DATE,
  title: "Day 66 — Percent is a fraction you know",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Percent of a number", "First powered flight"],
  versionA: applyOrder(build("a", generated.a), generated.order),
  versionB: applyOrder(build("b", generated.b), generated.order),
};
