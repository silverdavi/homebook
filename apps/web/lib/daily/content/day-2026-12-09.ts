import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-09.json";

const DATE = "2026-12-09";
const HELP = `/daily/${DATE}`;
const money = (cents: number) => `$${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;

function backQ(id: string, paid: number, price: number): Question {
  return numericQ(
    id,
    `You hand over ${money(paid)} for something that costs ${money(price)}. How many cents do you get back?`,
    paid - price,
    `${money(paid)} minus ${money(price)} is ${paid - price} cents.`,
    HELP,
    { unit: "cents" },
  );
}

function world(key: "a" | "b"): Question[] {
  if (key === "a") {
    return [
      choiceQ("a-h1", "history", "Annie Jump Cannon's work at Harvard was…", ["Sorting hundreds of thousands of stars by their spectra", "Building the first telescope used in America", "Writing the first published computer program", "Mapping the coast of Massachusetts by boat"], 0, "The women who did this computing were paid very little.", HELP),
      choiceQ("a-k1", "generalKnowledge", "The star classes O B A F G K M are in order of…", ["Temperature, from hottest to coolest", "Distance from Earth, near to far", "Size, from largest to smallest", "The alphabet, with the vowels removed"], 0, "The sun is a G star.", HELP),
      choiceQ("a-k2", "generalKnowledge", "Making change is which operation?", ["Subtraction", "Perimeter", "Squaring both sides", "Adding the denominators"], 0, "What you paid, minus what it cost.", HELP),
      choiceQ("a-h2", "history", "The Harvard “computers” were…", ["Women hired to do the calculations and the sorting by hand", "A room of mechanical engines Babbage had finally built", "Students who visited for one afternoon", "Astronomers who refused to be paid"], 0, "The nickname meant the person, not a machine.", HELP),
    ];
  }
  return [
    choiceQ("b-h1", "history", "Cannon could classify a star's spectrum in about…", ["A few seconds, after years of practice", "A full week of measuring one plate", "An hour of long division per star", "A month, because each star was visited"], 0, "She classified about 350,000 stars.", HELP),
    choiceQ("b-k1", "generalKnowledge", "You pay with a $10 bill for something that costs $7.25. The change is…", ["275 cents", "725 cents", "1,000 cents", "75 cents"], 0, "$10.00 is 1,000 cents. 1,000 − 725 = 275.", HELP),
    choiceQ("b-k2", "generalKnowledge", "Work the change in cents when…", ["The prices use dollars and cents and you want one unit", "The two amounts are already whole dollars", "You are finding a perimeter, not quite, not quite", "The bill is exactly the price, not quite"], 0, "One unit means you cannot lose a decimal.", HELP),
    choiceQ("b-h2", "history", "Cannon's salary, for years, was closer to a…", ["Assistant's pay than to the men whose names went on the papers", "University president's pay, not quite, not quite", "Share of the observatory's land, not quite, not quite", "Wage set by the stars she classified, not quite"], 0, "The classification system is still the one astronomers use. The pay was not equal.", HELP),
  ];
}

const build = (key: "a" | "b", rows: number[][]) => [
  ...rows.map(([paid, price], i) => backQ(`${key}-m${i + 1}`, paid, price)),
  ...world(key),
];

export const day20261209: Day = {
  date: DATE,
  title: "Day 61 — Making change",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Change in cents", "Annie Jump Cannon"],
  versionA: applyOrder(build("a", generated.a.back), generated.order),
  versionB: applyOrder(build("b", generated.b.back), generated.order),
};
