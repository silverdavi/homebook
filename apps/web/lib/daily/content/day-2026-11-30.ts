import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-11-30.json";

const DATE = "2026-11-30";
const HELP = `/daily/${DATE}`;

function compQ(id: string, a: number): Question {
  return numericQ(id, `Two angles make a right angle. One is ${a}°. What is the other, in degrees?`, 90 - a, `90 − ${a} = ${90 - a}.`, HELP, { unit: "°" });
}
function suppQ(id: string, a: number): Question {
  return numericQ(id, `Two angles make a straight line. One is ${a}°. What is the other, in degrees?`, 180 - a, `180 − ${a} = ${180 - a}.`, HELP, { unit: "°" });
}

const versionA: Question[] = [
  ...generated.a.comp.map((a: number, i: number) => compQ(`a-c${i + 1}`, a)),
  ...generated.a.supp.map((a: number, i: number) => suppQ(`a-s${i + 1}`, a)),
  choiceQ("a-g1", "geography", "About how many public libraries did Andrew Carnegie help pay for in the United States?", ["About 1,700", "About 17", "About 170,000", "About 70"], 0, "Towns had to promise to keep them free and stocked.", HELP),
  choiceQ("a-h1", "history", "What is the idea behind a public library card?", ["Books and a quiet room, free, for anyone who walks in", "A fee for every book you take home that week", "A club that only members of one school may join", "A shop that sells old books to the highest bidder"], 0, "You don't have to be rich to read.", HELP),
  choiceQ("a-k1", "generalKnowledge", "Two angles that make a right angle add up to…", ["90°", "180°", "45°", "360°"], 0, "A straight line is the other total: 180°.", HELP),
  choiceQ("a-k2", "generalKnowledge", "Carnegie's deal with a town was basically…", ["He paid for the building if the town kept it free", "He owned the books and charged rent to readers", "He chose which people were allowed a card", "He moved the town's school into the library"], 0, "The town paid the staff and bought the books.", HELP),
];

const versionB: Question[] = [
  ...generated.b.comp.map((a: number, i: number) => compQ(`b-c${i + 1}`, a)),
  ...generated.b.supp.map((a: number, i: number) => suppQ(`b-s${i + 1}`, a)),
  choiceQ("b-g1", "geography", "Carnegie's libraries were built mostly in…", ["Towns across the United States", "Only in New York City", "Only in Scotland", "Only on college campuses"], 0, "He was born in Scotland and made his fortune in American steel.", HELP),
  choiceQ("b-h1", "history", "Before free libraries, a lot of books lived in…", ["Subscription libraries that charged a fee to belong", "Every kitchen, next to the cooking pots", "Post offices, lent out with the mail", "Train stations, free with a ticket, not quite"], 0, "A fee kept poorer readers out.", HELP),
  choiceQ("b-k1", "generalKnowledge", "Two angles on a straight line add up to…", ["180°", "90°", "100°", "270°"], 0, "You already used this for triangles.", HELP),
  choiceQ("b-k2", "generalKnowledge", "A library card is a quiet kind of fairness because…", ["The same shelves are open to a kid and to a millionaire", "Only the fastest readers get to borrow books", "You have to pay more for the newer books", "Each family is limited to ten books a year"], 0, "The building is the expensive part. The card is not.", HELP),
];

export const day20261130: Day = {
  date: DATE,
  title: "Day 54 — A calm pair of angles",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Right angles", "Straight angles", "Public libraries"],
  versionA: applyOrder(versionA, generated.order),
  versionB: applyOrder(versionB, generated.order),
};
