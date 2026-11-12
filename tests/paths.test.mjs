// Path checks for the plugin's Markdown. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Every reader of these files is a skill, and every skill folder sits at this depth.
const READER_DIR = path.join(ROOT, "skills", "build");

function walk(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return [];
  if (fs.statSync(abs).isFile()) return [abs];
  const out = [];
  for (const name of fs.readdirSync(abs)) {
    if (name === "node_modules" || name === ".DS_Store") continue;
    out.push(...walk(path.join(rel, name)));
  }
  return out;
}

const markdown = (dirs) => dirs.flatMap(walk).filter((f) => f.endsWith(".md"));
const show = (f) => path.relative(ROOT, f);

test("every relative path resolves", () => {
  const files = markdown(["skills", "shared"]);
  assert.ok(files.length > 0, "found no Markdown files to check");
  const re = /(?:\.\.\/)+[A-Za-z0-9_.\[\]/-]+/g;
  const broken = [];
  let checked = 0;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(re)) {
      const target = match[0].replace(/[.,)`]+$/, "");
      checked++;
      if (!fs.existsSync(path.resolve(READER_DIR, target))) {
        broken.push(`${show(file)}: ${target}`);
      }
    }
  }
  assert.ok(checked > 0, "the path pattern matched nothing, so the test proves nothing");
  assert.deepEqual(broken, []);
});

test("shared files use the ../../shared form", () => {
  const files = markdown(["shared"]);
  assert.ok(files.length > 0, "found no shared Markdown files");
  const bad = [];
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(/`([^`\n]+)`/g)) {
      if (/^(references|tools|templates|shared)\//.test(match[1])) {
        bad.push(`${show(file)}: ${match[1]}`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test("old skill names are gone", () => {
  const files = [
    "skills",
    "shared",
    "README.md",
    "tests/skill-scenarios.md",
    "tests/fixtures",
    ".claude-plugin",
    "docs/backlog.md",
  ].flatMap(walk).filter((f) => !f.endsWith(".png"));
  assert.ok(files.length > 0);
  const hits = [];
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    for (const old of ["building-ai-studio-websites", "auditing-ai-studio-websites"]) {
      if (text.includes(old)) hits.push(`${show(file)}: ${old}`);
    }
  }
  assert.deepEqual(hits, []);
});
