// Everything a skill imports from risk-rating.
export { describe, factsUsed, match } from "./conditions.mjs";
export { DANGER, LEVELS, ONE_WAY, rubricMarkdown } from "./rubric.mjs";
export {
  COMPLEXITY_SCALE,
  DANGER_SCALE,
  DEFINEDNESS_LADDER,
  levelOf,
  RATING_CUTOFFS,
  RATING_WORDS,
  toRating,
} from "./scales.mjs";
export { worstFirst } from "./worst-first.mjs";
