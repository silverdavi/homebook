import "server-only";
import type { Day, Question } from "../types";
import { loadMarkdown } from "./loader";
import { numericQ } from "./banks/numeric";
import { applyOrder, choiceQ } from "./banks/choice";
import generated from "./generated/2026-12-01.json";

const DATE = "2026-12-01";
const HELP = `/daily/${DATE}`;
const clock = (h: number, m: number) => `${h}:${String(m).padStart(2, "0")}`;

function spanQ(id: string, h1: number, m1: number, h2: number, m2: number): Question {
  const answer = h2 * 60 + m2 - (h1 * 60 + m1);
  return numericQ(
    id,
    `How many minutes is it from ${clock(h1, m1)} to ${clock(h2, m2)}?`,
    answer,
    `From ${clock(h1, m1)} to ${clock(h2, m2)} is ${answer} minutes.`,
    HELP,
    { unit: "min" },
  );
}

const version = (key: "a" | "b", rows: number[][]) =>
  rows.map(([h1, m1, h2, m2], i) => spanQ(`${key}-t${i + 1}`, h1, m1, h2, m2));

const choices = (key: "a" | "b"): Question[] =>
  key === "a"
    ? [
        choiceQ("a-h1", "history", "The old workers' slogan split the day into three eights. They were…", ["Work, rest, and whatever you will", "Work, work, and more work", "School, school, and homework", "Sleep, meals, and chores"], 0, "8 hours for each.", HELP),
        choiceQ("a-h2", "history", "Before a weekend was normal, many jobs ran…", ["Six long days, with no Saturday off", "Two days a week, by choice", "Only on Sunday mornings", "One month on and one month off"], 0, "Saturday off was something people won.", HELP),
        choiceQ("a-k1", "generalKnowledge", "How many minutes are in one hour?", ["60", "100", "30", "24"], 0, "So 1 hour 15 minutes is 75 minutes.", HELP),
        choiceQ("a-k2", "generalKnowledge", "A weekend is two days because…", ["Workers organized until Saturday joined Sunday off", "The sun only rises on five days", "Schools invented it for sports, not quite", "Clocks cannot count past Friday"], 0, "It was not always this way.", HELP),
      ]
    : [
        choiceQ("b-h1", "history", "“Eight hours for work, eight hours for rest, eight hours for what we will” was a demand for…", ["A day with room to live, not only to work", "Three jobs at the same time", "Eight days of work and then a holiday", "Pay that doubled every eight years"], 0, "Rest and free time were the point.", HELP),
        choiceQ("b-h2", "history", "In the 1800s a usual factory day in the US could run…", ["Ten to twelve hours, six days a week", "Four hours, three days a week", "Only in the morning", "Twenty hours, then a week off"], 0, "Shorter days were argued for, then won.", HELP),
        choiceQ("b-k1", "generalKnowledge", "From 2:15 to 3:00 is…", ["45 minutes", "85 minutes", "15 minutes", "2 minutes"], 0, "45 minutes finishes the hour.", HELP),
        choiceQ("b-k2", "generalKnowledge", "Rest is part of the day, not a prize, because…", ["People fought for it to be ordinary", "Clocks stop if you work too long", "Weekends only exist in the summer", "Sleep replaces food"], 0, "Your bar mitzvah morning and your school morning both fit because the day has edges.", HELP),
      ];

export const day20261201: Day = {
  date: DATE,
  title: "Day 55 — How long between two times",
  brief: loadMarkdown(`day-${DATE}.md`),
  topics: ["Elapsed time", "The weekend"],
  versionA: applyOrder([...version("a", generated.a.spans), ...choices("a")], generated.order),
  versionB: applyOrder([...version("b", generated.b.spans), ...choices("b")], generated.order),
};
