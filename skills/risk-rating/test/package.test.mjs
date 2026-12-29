import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import * as runtime from "../scripts/index.mjs";

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const read = (relative) => readFileSync(path(relative), "utf8");

test("the npm package holds the licence, readme, manifest and scripts, nothing else", () => {
  const out = execFileSync("npm", ["pack", "--dry-run", "--json"], { cwd: path(".."), encoding: "utf8", shell: process.platform === "win32" });
  const packed = JSON.parse(out)[0].files.map((f) => f.path);
  const scripts = readdirSync(path("../scripts")).map((name) => `scripts/${name}`);

  assert.deepEqual(packed.sort(), ["LICENSE", "README.md", "package.json", ...scripts].sort());
});

test("the package's licence is the repository's", () => {
  assert.equal(read("../LICENSE"), read("../../../LICENSE"));
});

test("every runtime export is declared, and every declared value is exported", () => {
  const declared = [...read("../scripts/index.d.mts").matchAll(/^export declare (?:const|function) (\w+)/gm)].map((m) => m[1]);

  assert.deepEqual(declared.sort(), Object.keys(runtime).sort());
});
