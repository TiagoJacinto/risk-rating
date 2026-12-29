import assert from "node:assert/strict";
import { test } from "node:test";
import {
  COMPLEXITY_SCALE,
  DANGER_SCALE,
  DEFINEDNESS_LADDER,
  levelOf,
  RATING_CUTOFFS,
  RATING_WORDS,
  toRating,
} from "../scripts/index.mjs";

test("the words and cutoffs", () => {
  assert.deepEqual(Object.entries(RATING_WORDS), [["none", 0], ["low", 2.5], ["medium", 5], ["high", 7.5], ["max", 10]]);
  assert.deepEqual(RATING_CUTOFFS, { medium: 3.75, high: 6.25 });
});

test("a word converts, whatever its case and surrounding space", () => {
  assert.deepEqual(Object.keys(RATING_WORDS).map((w) => toRating("danger", w)), [0, 2.5, 5, 7.5, 10]);
  assert.equal(toRating("danger", "  HiGh "), 7.5);
});

test("a number or numeric string from 0 to 10 is kept", () => {
  assert.deepEqual([0, 3.2, 10, "0", " 6.5 ", "10"].map((n) => toRating("danger", n)), [0, 3.2, 10, 0, 6.5, 10]);
});

test("anything else is rejected, naming the field and the words", () => {
  [11, -1, "11", "-1", "", "  ", "unknown", "toString", NaN, Infinity, null, undefined, true].forEach((input) =>
    assert.throws(() => toRating("danger", input), {
      message: `unknown danger "${input}"; danger: none, low, medium, high, max or a number from 0 to 10`,
    }),
  );
});

test("other words replace the default ones", () => {
  const words = { small: 1, big: 9 };

  assert.equal(toRating("size", " BIG ", words), 9);
  assert.throws(() => toRating("size", "high", words), { message: 'unknown size "high"; size: small, big or a number from 0 to 10' });
});

test("a level starts at its cutoff", () => {
  assert.deepEqual([0, 3.749, 3.75, 6.249, 6.25, 10].map(levelOf), ["low", "low", "medium", "medium", "high", "high"]);
});

test("the danger scale's exact text", () => {
  assert.deepEqual(Object.entries(DANGER_SCALE), [
    ["none", "No plausible adverse consequence"],
    ["low", "Cosmetic or easily noticed; no data, security or public-interface impact"],
    ["medium", "Wrong results users rely on, privacy or permission slips, or a broken internal contract"],
    ["high", "Data loss, unrecoverable data, unauthorized access, spend or production outage, or a broken public interface"],
    ["max", "Catastrophic, widespread and irreversible harm"],
  ]);
});

test("the complexity scale's exact text", () => {
  assert.deepEqual(Object.entries(COMPLEXITY_SCALE), [
    ["none", "No reasoning or implementation required"],
    ["low", "Small or mechanical change"],
    ["medium", "Several interacting parts with ordinary logic"],
    ["high", "Concurrency, state merging, cross-cutting type changes, or subtle rules"],
    ["max", "Multiple coupled high-complexity problems requiring novel solutions"],
  ]);
});

test("the definedness ladder's exact text and keys", () => {
  const rows = [
    [1, "open-ended; the goal itself is unclear"],
    [2, "a goal but no scope", "goal", "the goal is clear"],
    [3, "goal and rough scope; most behaviour undecided", "rough-scope", "the scope is roughly known"],
    [4, "scope set; several behaviours or the approach undecided", "scope", "the scope is set"],
    [5, "most behaviour stated; some product or technical choices open", "most-behaviour", "most behaviour is stated"],
    [6, "behaviour stated; a few unknowns need investigation or taste", "behaviour", "all behaviour is stated"],
    [7, "fully specified behaviour; local design choices left to the implementer", "no-unknowns", "nothing needs investigation or taste; only local design choices remain"],
    [8, "behaviour and acceptance criteria explicit; few local choices", "acceptance", "acceptance criteria are explicit"],
    [9, "behaviour, names and structure all given; nearly mechanical", "structure", "names and structure are given"],
    [10, "every step dictated; purely mechanical", "steps", "every step is dictated"],
  ];
  const expected = rows.map(([level, describes, fact, means]) => (fact ? { level, fact, means, describes } : { level, describes }));

  assert.equal(JSON.stringify(DEFINEDNESS_LADDER), JSON.stringify(expected));
});
