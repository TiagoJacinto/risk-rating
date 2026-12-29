---
name: risk-rating
description: The shared risk rubric and scoring that choose-model, pr-risk and other skills import (danger levels, one-way steps, worst-first scoring, rules as data). Use when rating how dangerous or reversible a task or change is, or when writing a skill that scores risk.
---

# Risk rating

The single home of risk-rating logic. Skills import it; none restates or copies it.

| Module (`scripts/`) | Holds |
| --- | --- |
| `rubric.mjs` | `DANGER` (low, medium, high: the consequence of a subtle mistake) and `ONE_WAY` (whether a step can be undone) |
| `scales.mjs` | The 0–10 scales: `RATING_WORDS`, `RATING_CUTOFFS`, `toRating`, `levelOf`, `DANGER_SCALE`, `COMPLEXITY_SCALE`, `DEFINEDNESS_LADDER`. Decision models are sent the scale texts word for word |
| `worst-first.mjs` | `worstFirst(demands, relations)`: the worst demand sets the value, the others pull it down only by their relation, so one bad demand is never averaged away |
| `conditions.mjs` | `match`, `describe`, `factsUsed`: rules as data that both decide and word themselves |

**Print the rubric** instead of restating it: `node ~/.agents/skills/risk-rating/scripts/cli.mjs rubric`.

**Import it from another skill** installed beside this one: from `<skill>/<dir>/x.mjs`, load `../../risk-rating/scripts/index.mjs`. Import it directly from each file that needs it, with no wrapper module, as choose-model and pr-risk do.

**Change it here only**, in [TiagoJacinto/risk-rating](https://github.com/TiagoJacinto/risk-rating), then run every consumer's tests: choose-model sends `ONE_WAY` and the scale texts word for word to its decision models.

Used by: choose-model (task need, eligibility rules, decision-model questions) and pr-risk (merge risk).
