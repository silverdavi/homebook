import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-11-23.json";

const DATE = "2026-11-23";
const HELP = `/daily/${DATE}`;

function triQ(id: string, a: number, b: number): Question {
  const answer = 180 - a - b;
  return numericQ(
    id,
    `A triangle has angles of ${a}° and ${b}°. What is the third angle, in degrees?`,
    answer,
    `Angles in a triangle add to 180. 180 − ${a} − ${b} = ${answer}.`,
    HELP,
    { unit: "°" },
  );
}

function lineQ(id: string, a: number): Question {
  const answer = 180 - a;
  return numericQ(
    id,
    `A straight line is split into two angles. One is ${a}°. What is the other, in degrees?`,
    answer,
    `A straight line is 180°. 180 − ${a} = ${answer}.`,
    HELP,
    { unit: "°" },
  );
}

function quadQ(id: string, a: number, b: number, c: number): Question {
  const answer = 360 - a - b - c;
  return numericQ(
    id,
    `Three angles of a quadrilateral are ${a}°, ${b}°, and ${c}°. What is the fourth, in degrees?`,
    answer,
    `Angles in a quadrilateral add to 360. 360 − ${a} − ${b} − ${c} = ${answer}.`,
    HELP,
    { unit: "°" },
  );
}

const versionA: Question[] = [
  ...generated.a.tri.map(([a, b], i) => triQ(`a-t${i + 1}`, a, b)),
  ...generated.a.line.map((a, i) => lineQ(`a-l${i + 1}`, a)),
  ...generated.a.quad.map(([a, b, c], i) => quadQ(`a-q${i + 1}`, a, b, c)),
  choiceQ("a-g1", "geography", "Flint, where the water crisis happened, is in which state?", ["Michigan", "Minnesota", "Montana", "Missouri"], 0, "A city of about 100,000 people, north of Detroit.", HELP),
  choiceQ("a-g2", "geography", "The Flint River flows through which city?", ["Flint", "Dallas", "Denver", "Duluth"], 0, "The city switched its drinking water to that river in 2014.", HELP),
  choiceQ("a-h1", "history", "Why did Flint switch its water source in 2014?", ["To save money while a new pipeline was built", "Because the river was cleaner than the old supply", "Because residents voted to change the water", "Because the lake supply had run completely dry"], 0, "An emergency manager, not the voters, made the call.", HELP),
  choiceQ("a-h2", "history", "Who first proved with data that Flint's children had more lead in their blood?", ["Dr. Mona Hanna-Attisha, a local pediatrician", "A reporter visiting from another country", "The company that sold the city its pipes", "A state office that had warned them early"], 0, "Officials had dismissed residents for months before her study.", HELP),
  choiceQ("a-k1", "generalKnowledge", "Why is lead in drinking water especially harmful to children?", ["It damages growing brains, even at low levels", "It only stains the water a darker color", "It makes the water taste sweet and salty", "It is dangerous only to adults over 65"], 0, "There is no safe amount of lead for a child.", HELP),
  choiceQ("a-k2", "generalKnowledge", "The angles inside a triangle add up to…", ["180°", "90°", "360°", "100°"], 0, "A straight line is also 180°. A quadrilateral is 360°.", HELP),
];

const versionB: Question[] = [
  ...generated.b.tri.map(([a, b], i) => triQ(`b-t${i + 1}`, a, b)),
  ...generated.b.line.map((a, i) => lineQ(`b-l${i + 1}`, a)),
  ...generated.b.quad.map(([a, b, c], i) => quadQ(`b-q${i + 1}`, a, b, c)),
  choiceQ("b-g1", "geography", "Detroit, the big city near Flint, is also in…", ["Michigan", "Wisconsin", "Kentucky", "Maryland"], 0, "Flint had been buying treated water from Detroit.", HELP),
  choiceQ("b-g2", "geography", "About how many people were drinking Flint's contaminated water?", ["About 100,000", "About 1,000", "About 100", "About 10 million"], 0, "The whole city, including its children.", HELP),
  choiceQ("b-h1", "history", "What went wrong after the switch to river water?", ["The river water ate into old pipes and released lead", "The river froze solid and the pipes all burst", "A factory dumped dye that turned the water blue", "The new pipes were built from solid lead on purpose"], 0, "The city did not add the chemical that would have protected the pipes.", HELP),
  choiceQ("b-h2", "history", "When did Flint's water crisis become a state of emergency?", ["2016", "1996", "2006", "2026"], 0, "Residents had been complaining since 2014.", HELP),
  choiceQ("b-k1", "generalKnowledge", "What does “environmental justice” mean here?", ["Pollution and bad services hit poor communities first", "Only rich cities get to vote on their water", "Rivers should be used instead of lakes", "Lead is safe if you boil the water first"], 0, "Flint is a poorer city, and most of its residents are Black.", HELP),
  choiceQ("b-k2", "generalKnowledge", "The angles inside a quadrilateral (a 4-sided shape) add up to…", ["360°", "180°", "90°", "270°"], 0, "Two triangles make a quadrilateral: 180 + 180 = 360.", HELP),
];

export const day20261123: Day = {
  date: DATE,
  title: "Day 52 — Angles that add up",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Triangle angles", "Straight angles", "Flint water"],
  versionA: applyOrder(versionA, generated.order),
  versionB: applyOrder(versionB, generated.order),
};
