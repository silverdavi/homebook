/**
 * Checks on multiple-choice options, so the wrong answers are real answers and
 * the right one cannot be spotted by its shape. The rules are written out in
 * content/daily/OPS.md, "Writing the answer choices". __tests__/daily/all-days.test.ts
 * runs these on every day from CHOICE_RULES_FROM on.
 */

/** Days before this were written before the rules existed and were already taken. */
export const CHOICE_RULES_FROM = "2026-12-10";

/** Filler a writer bolts on to stretch a wrong answer. Never acceptable. */
const FILLER = [
  /not quite/i,
  /\bnope\b/i,
  /\bwrong\b/i,
  /\bincorrect\b/i,
  /\b(trick|joke) answer\b/i,
  /\(false\)|\(wrong\)/i,
  /\bnone of (these|the above)\b/i,
  /\ball of (these|the above)\b/i,
];

/** A number, a number with a unit, or a short symbol answer: length is not a tell there. */
function isShortValue(option: string): boolean {
  return option.length <= 14 || /^[−\-+]?[\d.,/ ]+\s*\S{0,6}$/.test(option.trim());
}

function repeatsItself(option: string): boolean {
  // "..., not quite, not quite" or any 2–4 word phrase said twice in a row.
  return /\b(\w+(?:\W+\w+){0,3})\W+\1\b/i.test(option);
}

export interface ChoiceItem {
  id: string;
  options: string[];
  answerIndex: number;
}

/** Problems in one question. Empty means it passes. */
export function lintChoice(q: ChoiceItem): string[] {
  const problems: string[] = [];
  for (const option of q.options) {
    for (const pattern of FILLER) {
      if (pattern.test(option)) problems.push(`${q.id}: filler "${option}"`);
    }
    if (repeatsItself(option)) problems.push(`${q.id}: repeats a phrase "${option}"`);
  }
  if (q.options.every(isShortValue)) return problems;

  const lengths = q.options.map((o) => o.length);
  const right = lengths[q.answerIndex];
  const wrong = lengths.filter((_, i) => i !== q.answerIndex);
  const longestWrong = Math.max(...wrong);
  const shortestWrong = Math.min(...wrong);
  if (right > longestWrong * 1.4 + 4) {
    problems.push(`${q.id}: the right answer (${right} chars) is much longer than every wrong one (≤ ${longestWrong})`);
  }
  if (right * 1.4 + 4 < shortestWrong) {
    problems.push(`${q.id}: the right answer (${right} chars) is much shorter than every wrong one (≥ ${shortestWrong})`);
  }
  return problems;
}

/**
 * Problems across one exam version: the right answer must not be the longest
 * option most of the time, or "pick the longest" becomes a strategy.
 */
export function lintVersion(questions: ChoiceItem[]): string[] {
  const problems = questions.flatMap(lintChoice);
  const text = questions.filter((q) => !q.options.every(isShortValue));
  const longest = text.filter((q) => {
    const right = q.options[q.answerIndex].length;
    return q.options.every((o, i) => i === q.answerIndex || o.length < right);
  });
  if (text.length >= 3 && longest.length > Math.ceil(text.length / 2)) {
    problems.push(
      `the right answer is the longest option in ${longest.length} of ${text.length} worded questions (${longest.map((q) => q.id).join(", ")}); at most half`,
    );
  }
  return problems;
}
