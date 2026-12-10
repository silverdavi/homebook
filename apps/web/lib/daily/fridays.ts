import data from "./fridays.json";

/** Fridays are days off from this date on. Earlier Fridays were school days. */
export const FIRST_FRIDAY_OFF = data.firstFriday;

function utcDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function isFridayOff(iso: string): boolean {
  const date = utcDate(iso);
  return date !== null && date.getUTCDay() === 5 && iso >= FIRST_FRIDAY_OFF;
}

/** The one optional idea for a Friday. Same rule as the email (friday-note.mjs). */
export function fridayIdea(iso: string): string {
  const fixed = (data.dates as Record<string, string>)[iso];
  if (fixed) return fixed;
  const date = utcDate(iso);
  const first = utcDate(FIRST_FRIDAY_OFF);
  if (!date || !first) return data.ideas[0];
  const weeks = Math.round((date.getTime() - first.getTime()) / (7 * 86400000));
  const n = data.ideas.length;
  return data.ideas[((weeks % n) + n) % n];
}
