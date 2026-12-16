import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-16.json";

const DATE = "2026-12-16";
const HELP = `/daily/${DATE}`;

function areaQ(id: string, b: number, h: number): Question {
  const answer = (b * h) / 2;
  return numericQ(
    id,
    `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area in cm²?`,
    answer,
    `${b} × ${h} = ${b * h}, then half: ${answer} cm².`,
    HELP,
    { unit: "cm²" },
  );
}

function rectQ(id: string, b: number, h: number): Question {
  const answer = (b * h) / 2;
  return numericQ(
    id,
    `A ${b} cm × ${h} cm rectangle is cut corner to corner into 2 triangles. What is the area of one triangle in cm²?`,
    answer,
    `The rectangle is ${b * h} cm²; each triangle is half: ${answer} cm².`,
    HELP,
    { unit: "cm²" },
  );
}

function missingQ(id: string, area: number, b: number): Question {
  const answer = (2 * area) / b;
  return numericQ(
    id,
    `A triangle has an area of ${area} cm² and a base of ${b} cm. What is its height in cm?`,
    answer,
    `Double the area: ${2 * area}. Divide by the base: ${2 * area} ÷ ${b} = ${answer} cm.`,
    HELP,
    { unit: "cm" },
  );
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "On December 16, 1773, colonists in Boston dumped tea into the harbor because…", ["Britain taxed them, and they had no vote in Parliament", "The tea had gone bad on the long voyage", "Britain had banned all tea drinking in America", "They wanted to start their own tea company"], 0, "No taxation without representation.", HELP),
      choiceQ("a-h2", "history", "The Boston Tea Party came before…", ["The American Revolution and the Bill of Rights", "The Civil War, but after the Bill of Rights", "Nothing else: it ended the Revolution", "The Universal Declaration, and nothing earlier"], 0, "1773 tea, 1775 war begins, 1776 independence, 1791 Bill of Rights.", HELP),
      choiceQ("a-k1", "generalKnowledge", "A triangle's area is half of…", ["The rectangle with the same base and height", "The sum of its three sides", "Its base plus its height", "The square of its longest side"], 0, "Cut a rectangle corner to corner: two equal triangles.", HELP),
      choiceQ("a-k2", "generalKnowledge", "Base 10 cm, height 6 cm. The triangle's area is…", ["30 cm²", "60 cm²", "16 cm²", "120 cm²"], 0, "10 × 6 = 60, then half.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "\"No taxation without representation\" meant…", ["No tax unless we have a vote where it is decided", "No tax on tea, but other taxes are fine", "Taxes are paid only by people who vote", "Britain should pay the colonists' taxes"], 0, "The colonists had no members in Parliament.", HELP),
    choiceQ("b-h2", "history", "The tea was dumped in which city?", ["Boston", "Philadelphia", "New York", "London"], 0, "Boston Harbor, 342 chests.", HELP),
    choiceQ("b-k1", "generalKnowledge", "A 8 cm × 5 cm rectangle is cut corner to corner. One triangle is…", ["20 cm²", "40 cm²", "13 cm²", "80 cm²"], 0, "40, then half.", HELP),
    choiceQ("b-k2", "generalKnowledge", "The most common slip on triangle area is…", ["Forgetting to take half", "Adding the base and height", "Using a slanted side as the height", "Dividing by three instead of two"], 0, "Base × height is the rectangle. The triangle is half.", HELP),
  ];
}

// Shorter day (Adam asked): 4 triangle questions and 2 World, instead of 6 and 4.
const build = (key: "a" | "b", data: { area: number[][]; rect: number[][]; missing: number[][] }) => {
  const w = world(key);
  return [
    ...data.rect.slice(0, 1).map(([b, h], i) => rectQ(`${key}-r${i + 1}`, b, h)),
    ...data.area.map(([b, h], i) => areaQ(`${key}-t${i + 1}`, b, h)),
    ...data.missing.slice(0, 1).map(([a, b], i) => missingQ(`${key}-m${i + 1}`, a, b)),
    w[0],
    w[2],
  ];
};

export const day20261216: Day = {
  date: DATE,
  title: "Day 65 — A triangle is half a rectangle",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Triangle area", "Boston Tea Party"],
  versionA: applyOrder(build("a", generated.a), generated.order),
  versionB: applyOrder(build("b", generated.b), generated.order),
};
