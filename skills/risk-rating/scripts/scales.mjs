// The shared 0–10 rating scales: the words, the cutoffs and what each rating means. The only copy.
// Decision models are sent these texts, and their cached answers and evaluation assume them word for word:
// change a text only together with a re-run of that evaluation.
import { DANGER } from "./rubric.mjs";

export const RATING_WORDS = { none: 0, low: 2.5, medium: 5, high: 7.5, max: 10 };

/** Where a number starts to count as medium and high: the midpoints between the words. */
export const RATING_CUTOFFS = { medium: 3.75, high: 6.25 };

/** A word or a number from 0 to 10, as a number. `field` names the rating in the error. */
export function toRating(field, input, words = RATING_WORDS) {
  const label = typeof input === "string" ? input.trim().toLowerCase() : input;
  if (typeof label === "string" && Object.hasOwn(words, label)) return words[label];
  const value = typeof input === "string" && input.trim() ? Number(input) : input;
  if (Number.isFinite(value) && value >= 0 && value <= 10) return value;
  throw new Error(`unknown ${field} "${input}"; ${field}: ${Object.keys(words).join(", ")} or a number from 0 to 10`);
}

export const levelOf = (value) => (value >= RATING_CUTOFFS.high ? "high" : value >= RATING_CUTOFFS.medium ? "medium" : "low");

/** The consequence of a subtle mistake, with the two ends around `DANGER`. */
export const DANGER_SCALE = { none: "No plausible adverse consequence", ...DANGER, max: "Catastrophic, widespread and irreversible harm" };

/** How difficult a task is once its scope is clear. */
export const COMPLEXITY_SCALE = {
  none: "No reasoning or implementation required",
  low: "Small or mechanical change",
  medium: "Several interacting parts with ordinary logic",
  high: "Concurrency, state merging, cross-cutting type changes, or subtle rules",
  max: "Multiple coupled high-complexity problems requiring novel solutions",
};

/** How fully specified a task is, from 1 (the goal is unclear) to 10 (every step is dictated). */
export const DEFINEDNESS_LADDER = [
  { level: 1, describes: "open-ended; the goal itself is unclear" },
  { level: 2, fact: "goal", means: "the goal is clear", describes: "a goal but no scope" },
  { level: 3, fact: "rough-scope", means: "the scope is roughly known", describes: "goal and rough scope; most behaviour undecided" },
  { level: 4, fact: "scope", means: "the scope is set", describes: "scope set; several behaviours or the approach undecided" },
  { level: 5, fact: "most-behaviour", means: "most behaviour is stated", describes: "most behaviour stated; some product or technical choices open" },
  { level: 6, fact: "behaviour", means: "all behaviour is stated", describes: "behaviour stated; a few unknowns need investigation or taste" },
  { level: 7, fact: "no-unknowns", means: "nothing needs investigation or taste; only local design choices remain", describes: "fully specified behaviour; local design choices left to the implementer" },
  { level: 8, fact: "acceptance", means: "acceptance criteria are explicit", describes: "behaviour and acceptance criteria explicit; few local choices" },
  { level: 9, fact: "structure", means: "names and structure are given", describes: "behaviour, names and structure all given; nearly mechanical" },
  { level: 10, fact: "steps", means: "every step is dictated", describes: "every step dictated; purely mechanical" },
];
