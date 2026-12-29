import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import * as runtime from "../scripts/index.mjs";

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const read = (relative) => readFileSync(path(relative), "utf8");

// Written out, not read from the folder: a new file is published only once it is added here.
const PUBLISHED = [
  "LICENSE",
  "README.md",
  "package.json",
  "scripts/cli.mjs",
  "scripts/conditions.mjs",
  "scripts/index.d.mts",
  "scripts/index.mjs",
  "scripts/rubric.mjs",
  "scripts/scales.mjs",
  "scripts/worst-first.mjs",
];

test("the npm package holds exactly the listed files", () => {
  const out = execFileSync("npm", ["pack", "--dry-run", "--json"], { cwd: path(".."), encoding: "utf8", shell: process.platform === "win32" });
  // npm 12 prints an object keyed by package name; earlier versions print an array.
  const [packed] = Object.values(JSON.parse(out));

  assert.deepEqual(packed.files.map((f) => f.path).sort(), PUBLISHED);
});

test("the npm package runs nothing on install and depends on nothing", () => {
  const manifest = JSON.parse(read("../package.json"));

  assert.deepEqual(Object.keys(manifest).filter((k) => /scripts|dependencies|bin/i.test(k)), []);
});

test("the package's licence is the repository's", () => {
  assert.equal(read("../LICENSE"), read("../../../LICENSE"));
});

test("every runtime export is declared, and every declared value is exported", () => {
  const declared = [...read("../scripts/index.d.mts").matchAll(/^export declare (?:const|function) (\w+)/gm)].map((m) => m[1]);

  assert.deepEqual(declared.sort(), Object.keys(runtime).sort());
});
