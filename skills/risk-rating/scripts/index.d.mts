// Types of everything index.mjs exports.

// Conditions

export type FactValue = string | number | boolean;

/** A number range; either bound may be left out, and "$name" reads another fact. */
export interface Range {
  min?: number | `$${string}`;
  max?: number | `$${string}`;
}

export type Want = FactValue | readonly FactValue[] | Range;

/** Every key must hold; `any` holds when at least one of its conditions does. */
export interface Condition {
  any?: readonly Condition[];
  [fact: string]: Want | readonly Condition[] | undefined;
}

export type Phrasing = { label: string } | { true: string; false: string };

export interface DescribeOptions {
  roles?: (fact: string, value: boolean) => string;
  values?: Readonly<Record<string, unknown>>;
  otherwise?: string;
}

export declare function match(cond: Condition, facts: Readonly<Record<string, unknown>>): boolean;
export declare function factsUsed(cond: Condition): string[];
export declare function describe(cond: Condition, vocab: Readonly<Record<string, Phrasing>>, options?: DescribeOptions): string;

// Rubric

export type Level = "low" | "medium" | "high";

export declare const LEVELS: Level[];
export declare const DANGER: Record<Level, string>;
export declare const ONE_WAY: Record<"true" | "false", string>;
export declare function rubricMarkdown(): string;

// Scales

export type RatingWord = "none" | Level | "max";

export declare const RATING_WORDS: Record<RatingWord, number>;
export declare const RATING_CUTOFFS: Record<"medium" | "high", number>;
export declare function toRating(field: string, input: unknown, words?: Readonly<Record<string, number>>): number;
export declare function levelOf(value: number): Level;
export declare const DANGER_SCALE: Record<RatingWord, string>;
export declare const COMPLEXITY_SCALE: Record<RatingWord, string>;

export interface DefinednessStep {
  level: number;
  /** The fact that reaching this level states, and its words. Level 1 has neither. */
  fact?: string;
  means?: string;
  describes: string;
}

export declare const DEFINEDNESS_LADDER: DefinednessStep[];

// Worst-first

export interface Demand {
  name: string;
  value: number;
}

export interface Pull extends Demand {
  relation: number;
  pull: number;
}

export interface WorstFirst {
  value: number;
  decided: string;
  worst: number;
  tied: string[];
  pulls: Pull[];
}

/** `relations[worst][other]`, 0–1, for every pair that can occur. */
export declare function worstFirst(demands: readonly Demand[], relations: Readonly<Record<string, Readonly<Record<string, number>>>>): WorstFirst;
