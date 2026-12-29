# @tiagojacinto/risk-rating

Shared logic for rating the risk of a task or change. No dependencies; Node 22 or later.

It holds:

- the rubric: `DANGER`, `ONE_WAY`, `LEVELS`, `rubricMarkdown`
- the rating scales: `RATING_WORDS`, `RATING_CUTOFFS`, `toRating`, `levelOf`, `DANGER_SCALE`, `COMPLEXITY_SCALE`, `DEFINEDNESS_LADDER`
- worst-first scoring: `worstFirst`
- rules as data: `match`, `describe`, `factsUsed`

```js
import { levelOf, toRating } from "@tiagojacinto/risk-rating";

levelOf(toRating("danger", "high")); // "high"
```

## Scale

Ratings run from 0 to 10, given as a number or a word: `none` 0, `low` 2.5, `medium` 5, `high` 7.5, `max` 10. A number counts as medium from 3.75 and as high from 6.25; below 3.75 it is low.

Ratings are policy, not calibrated predictions: they say how carefully to treat something, not how likely it is to fail.
