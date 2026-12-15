import "server-only";
import type { Day, ExamVersion, Question } from "./types";
import { day20260512 } from "./content/day-2026-05-12";
import { day20260513 } from "./content/day-2026-05-13";
import { day20260514 } from "./content/day-2026-05-14";
import { day20260515 } from "./content/day-2026-05-15";
import { day20260518 } from "./content/day-2026-05-18";
import { day20260519 } from "./content/day-2026-05-19";
import { day20260520 } from "./content/day-2026-05-20";
import { day20260521 } from "./content/day-2026-05-21";
import { day20260526 } from "./content/day-2026-05-26";
import { day20260527 } from "./content/day-2026-05-27";
import { day20260528 } from "./content/day-2026-05-28";
import { day20260529 } from "./content/day-2026-05-29";
import { day20260601 } from "./content/day-2026-06-01";
import { day20260603 } from "./content/day-2026-06-03";
import { day20260604 } from "./content/day-2026-06-04";
import { day20260605 } from "./content/day-2026-06-05";
import { day20260609 } from "./content/day-2026-06-09";
import { day20260610 } from "./content/day-2026-06-10";
import { day20260611 } from "./content/day-2026-06-11";
import { day20260612 } from "./content/day-2026-06-12";
import { day20260924 } from "./content/day-2026-09-24";
import { day20260925 } from "./content/day-2026-09-25";
import { day20260929 } from "./content/day-2026-09-29";
import { day20260930 } from "./content/day-2026-09-30";
import { day20261001 } from "./content/day-2026-10-01";
import { day20261006 } from "./content/day-2026-10-06";
import { day20261007 } from "./content/day-2026-10-07";
import { day20261008 } from "./content/day-2026-10-08";
import { day20261009 } from "./content/day-2026-10-09";
import { day20261015 } from "./content/day-2026-10-15";
import { day20261016 } from "./content/day-2026-10-16";
import { day20261019 } from "./content/day-2026-10-19";
import { day20261020 } from "./content/day-2026-10-20";
import { day20261021 } from "./content/day-2026-10-21";
import { day20261022 } from "./content/day-2026-10-22";
import { day20261026 } from "./content/day-2026-10-26";
import { day20261028 } from "./content/day-2026-10-28";
import { day20261029 } from "./content/day-2026-10-29";
import { day20261030 } from "./content/day-2026-10-30";
import { day20261102 } from "./content/day-2026-11-02";
import { day20261104 } from "./content/day-2026-11-04";
import { day20261105 } from "./content/day-2026-11-05";
import { day20261106 } from "./content/day-2026-11-06";
import { day20261109 } from "./content/day-2026-11-09";
import { day20261110 } from "./content/day-2026-11-10";
import { day20261112 } from "./content/day-2026-11-12";
import { day20261116 } from "./content/day-2026-11-16";
import { day20261117 } from "./content/day-2026-11-17";
import { day20261118 } from "./content/day-2026-11-18";
import { day20261119 } from "./content/day-2026-11-19";
import { day20261120 } from "./content/day-2026-11-20";
import { day20261123 } from "./content/day-2026-11-23";
import { day20261124 } from "./content/day-2026-11-24";
import { day20261130 } from "./content/day-2026-11-30";
import { day20261201 } from "./content/day-2026-12-01";
import { day20261202 } from "./content/day-2026-12-02";
import { day20261203 } from "./content/day-2026-12-03";
import { day20261204 } from "./content/day-2026-12-04";
import { day20261207 } from "./content/day-2026-12-07";
import { day20261208 } from "./content/day-2026-12-08";
import { day20261209 } from "./content/day-2026-12-09";
import { day20261210 } from "./content/day-2026-12-10";
import { day20261214 } from "./content/day-2026-12-14";
import { day20261215 } from "./content/day-2026-12-15";
import { day20261216 } from "./content/day-2026-12-16";
import { day20261217 } from "./content/day-2026-12-17";

export const WEEK1: Day[] = [
  day20260512,
  day20260513,
  day20260514,
  day20260515,
];
export const WEEK2: Day[] = [
  day20260518,
  day20260519,
  day20260520,
  day20260521,
];
export const WEEK3: Day[] = [
  day20260526,
  day20260527,
  day20260528,
  day20260529,
];
export const WEEK4: Day[] = [
  day20260601,
  day20260603,
  day20260604,
  day20260605,
];
export const WEEK5: Day[] = [
  day20260609,
  day20260610,
  day20260611,
  day20260612,
];
export const WEEK6: Day[] = [day20260924, day20260925];
export const WEEK7: Day[] = [day20260929, day20260930, day20261001];
export const WEEK8: Day[] = [
  day20261006,
  day20261007,
  day20261008,
  day20261009,
];
export const WEEK9: Day[] = [day20261015, day20261016];
export const WEEK10: Day[] = [
  day20261019,
  day20261020,
  day20261021,
  day20261022,
];
export const WEEK11: Day[] = [
  day20261026,
  day20261028,
  day20261029,
  day20261030,
  day20261102,
];
export const WEEK12: Day[] = [day20261104, day20261105, day20261106];
export const WEEK13: Day[] = [
  day20261109,
  day20261110,
  day20261112,
  day20261116,
  day20261117,
  day20261118,
  day20261119,
  day20261120,
];
export const WEEK14: Day[] = [day20261123, day20261124];
export const WEEK15: Day[] = [
  day20261130,
  day20261201,
  day20261202,
  day20261203,
  day20261204,
];
export const WEEK16: Day[] = [
  day20261207,
  day20261208,
  day20261209,
  day20261210,
  day20261214,
];
export const WEEK17: Day[] = [day20261215, day20261216, day20261217];

export interface WeekSpec {
  id: number;
  label: string;
  introFile: string;
  days: Day[];
  /** First day-of-trial number for this week (1-indexed). */
  startDayNumber: number;
}

export const WEEKS: WeekSpec[] = [
  {
    id: 1,
    label: "Week 1 — May 12-15",
    introFile: "WEEK-2026-05-12.md",
    days: WEEK1,
    startDayNumber: 1,
  },
  {
    id: 2,
    label: "Week 2 — May 18-21",
    introFile: "WEEK-2026-05-18.md",
    days: WEEK2,
    startDayNumber: WEEK1.length + 1,
  },
  {
    id: 3,
    label: "Week 3 — May 26-29",
    introFile: "WEEK-2026-05-26.md",
    days: WEEK3,
    startDayNumber: WEEK1.length + WEEK2.length + 1,
  },
  {
    id: 4,
    label: "Week 4 — Jun 1-5 (review)",
    introFile: "WEEK-2026-06-01.md",
    days: WEEK4,
    startDayNumber: WEEK1.length + WEEK2.length + WEEK3.length + 1,
  },
  {
    id: 5,
    label: "Week 5 — Jun 9-12 (final week)",
    introFile: "WEEK-2026-06-09.md",
    days: WEEK5,
    startDayNumber:
      WEEK1.length + WEEK2.length + WEEK3.length + WEEK4.length + 1,
  },
  {
    id: 6,
    label: "Week 6 — Sep 24-25 (back from summer)",
    introFile: "WEEK-2026-09-24.md",
    days: WEEK6,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      1,
  },
  {
    id: 7,
    label: "Week 7 — Sep 29–Oct 1 (no treaties)",
    introFile: "WEEK-2026-09-29.md",
    days: WEEK7,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      1,
  },
  {
    id: 8,
    label: "Week 8 — Oct 6–9",
    introFile: "WEEK-2026-10-06.md",
    days: WEEK8,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      1,
  },
  {
    id: 9,
    label: "Week 9 — Oct 15–16",
    introFile: "WEEK-2026-10-15.md",
    days: WEEK9,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      1,
  },
  {
    id: 10,
    label: "Week 10 — Oct 19–22",
    introFile: "WEEK-2026-10-19.md",
    days: WEEK10,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      1,
  },
  {
    id: 11,
    label: "Week 11 — Oct 26–Nov 2",
    introFile: "WEEK-2026-10-26.md",
    days: WEEK11,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      1,
  },
  {
    id: 12,
    label: "Week 12 — Nov 4–6",
    introFile: "WEEK-2026-11-04.md",
    days: WEEK12,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      WEEK11.length +
      1,
  },
  {
    id: 13,
    label: "Week 13 — Nov 9–20",
    introFile: "WEEK-2026-11-09.md",
    days: WEEK13,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      WEEK11.length +
      WEEK12.length +
      1,
  },
  {
    id: 14,
    label: "Week 14 — Nov 23–24",
    introFile: "WEEK-2026-11-23.md",
    days: WEEK14,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      WEEK11.length +
      WEEK12.length +
      WEEK13.length +
      1,
  },
  {
    id: 15,
    label: "Week 15 — Nov 30–Dec 4",
    introFile: "WEEK-2026-11-30.md",
    days: WEEK15,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      WEEK11.length +
      WEEK12.length +
      WEEK13.length +
      WEEK14.length +
      1,
  },
  {
    id: 16,
    label: "Week 16 — Dec 7–14",
    introFile: "WEEK-2026-12-07.md",
    days: WEEK16,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      WEEK11.length +
      WEEK12.length +
      WEEK13.length +
      WEEK14.length +
      WEEK15.length +
      1,
  },
  {
    id: 17,
    label: "Week 17 — Dec 15–17",
    introFile: "WEEK-2026-12-15.md",
    days: WEEK17,
    startDayNumber:
      WEEK1.length +
      WEEK2.length +
      WEEK3.length +
      WEEK4.length +
      WEEK5.length +
      WEEK6.length +
      WEEK7.length +
      WEEK8.length +
      WEEK9.length +
      WEEK10.length +
      WEEK11.length +
      WEEK12.length +
      WEEK13.length +
      WEEK14.length +
      WEEK15.length +
      WEEK16.length +
      1,
  },
];

/** Backward-compat: the full flat list of days across all weeks. */
export const WEEK: Day[] = [
  ...WEEK1,
  ...WEEK2,
  ...WEEK3,
  ...WEEK4,
  ...WEEK5,
  ...WEEK6,
  ...WEEK7,
  ...WEEK8,
  ...WEEK9,
  ...WEEK10,
  ...WEEK11,
  ...WEEK12,
  ...WEEK13,
  ...WEEK14,
  ...WEEK15,
  ...WEEK16,
  ...WEEK17,
];

export const WEEK_RANGE = {
  start: WEEK[0].date,
  end: WEEK[WEEK.length - 1].date,
};

export function getDay(date: string): Day | null {
  return WEEK.find((d) => d.date === date) ?? null;
}

export function getQuestions(
  date: string,
  version: ExamVersion,
): Question[] | null {
  const day = getDay(date);
  if (!day) return null;
  return version === "a" ? day.versionA : day.versionB;
}

/** Today's date in 'YYYY-MM-DD' in New York, where Adam is (the server clock is UTC). */
export function todayIso(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}
