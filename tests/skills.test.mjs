// Contract for every skill. Each later skill adds one entry to SKILLS.
// maxWords counts the whole file, frontmatter included, the way `wc -w` does.
// Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const SKILLS = {
  build: { maxWords: 1600, mustContain: ["../../shared/rules.md", "/ai-studio-websites:setup", "Design strictness"] },
  audit: {
    maxWords: 800,
    mustContain: ["../../shared/rules.md", "../../shared/references/audit-checklist.md", "/ai-studio-websites:setup", "/ai-studio-websites:recheck"],
  },
  recheck: {
    maxWords: 500,
    exclusiveMax: true,
    mustContain: ["After repairs", "../../shared/references/audit-checklist.md", "../../shared/references/report-template.md"],
  },
  setup: {
    maxWords: 500,
    exclusiveMax: true,
    mustContain: ["~/.claude/ai-studio-setup.md", "../../shared/setup-template.md", "Design strictness"],
  },
  legal: {
    maxWords: 650,
    exclusiveMax: true,
    mustContain: [
      "I'm not a lawyer, and this isn't legal advice. Have a lawyer review these pages before you rely on them, especially if you sell, collect personal details or serve other countries.",
      "../../shared/references/09-legal.md",
      "../../shared/sessions.md",
      "Canada",
      "United States",
    ],
  },
  handover: {
    maxWords: 500,
    exclusiveMax: true,
    mustContain: ["docs/handover/", ".handover/", "gh repo view --json visibility", "../../shared/references/08-launch.md"],
  },
  "fix-diverged": { maxWords: 300, exclusiveMax: true, mustContain: ["New branch", "Force push", "../../shared/references/02-platform.md"] },
};

// Strings that would show a private project or person. None may appear in a SKILL.md.
// Each is written in two halves so this file does not contain the strings itself.
const PRIVATE_TRACES = [["tyler", "hoffarth"], ["g", "mail"], ["Lu", "mex"], ["Lin", "niko"], ["/Us", "ers/"]].map((p) => p.join(""));

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillFile = (name) => path.join(ROOT, "skills", name, "SKILL.md");

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(m, "missing frontmatter");
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2];
  }
  return out;
}

const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

for (const [name, spec] of Object.entries(SKILLS)) {
  test(`skill ${name}: contract`, () => {
    const file = skillFile(name);
    assert.ok(fs.existsSync(file), `missing skills/${name}/SKILL.md`);
    const text = fs.readFileSync(file, "utf8");
    const fm = frontmatter(text);
    assert.equal(fm.name, name, "frontmatter name must equal the folder name");
    assert.ok(fm.description?.startsWith("Use when"), "description must start with 'Use when'");
    const words = wordCount(text);
    if (spec.exclusiveMax) {
      assert.ok(words < spec.maxWords, `${words} words, must be under ${spec.maxWords}`);
    } else {
      assert.ok(words <= spec.maxWords, `${words} words, must be ${spec.maxWords} or fewer`);
    }
    for (const needle of spec.mustContain) {
      assert.ok(text.includes(needle), `must contain ${needle}`);
    }
    for (const trace of PRIVATE_TRACES) {
      assert.ok(!text.includes(trace), `must not contain private trace ${trace}`);
    }
  });
}

test("every folder in skills/ has an entry in SKILLS", () => {
  const dir = path.join(ROOT, "skills");
  const folders = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  const missing = folders.filter((f) => !(f in SKILLS));
  assert.deepEqual(missing, [], "skills without a contract");
});

test("both manifests are at version 0.3.0", () => {
  const plugin = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude-plugin", "plugin.json"), "utf8"));
  const market = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude-plugin", "marketplace.json"), "utf8"));
  assert.equal(plugin.version, "0.3.0");
  assert.ok(market.plugins.length > 0);
  for (const p of market.plugins) assert.equal(p.version, "0.3.0");
});

test("no git-tracked text file contains a private trace (any case)", () => {
  const listed = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" });
  const files = listed.split("\0").filter((f) => f && !f.startsWith(".superpowers/"));
  const traces = PRIVATE_TRACES.map((t) => t.toLowerCase());
  const hits = [];
  for (const rel of files) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) continue;
    const buf = fs.readFileSync(full);
    if (buf.includes(0)) continue; // binary file
    const text = buf.toString("utf8").toLowerCase();
    for (const trace of traces) if (text.includes(trace)) hits.push(`${rel}: ${trace}`);
  }
  assert.deepEqual(hits, [], "private traces in tracked files");
});

test("README has no repeated headings and no leftover 'Optional design skills'", () => {
  const text = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  const seen = new Map();
  let inFence = false;
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    if (inFence || !/^#{2,3} /.test(line)) continue;
    seen.set(line, (seen.get(line) || 0) + 1);
  }
  const repeated = [...seen].filter(([, n]) => n > 1).map(([h]) => h);
  assert.deepEqual(repeated, []);
  assert.ok(!text.includes("Optional design skills"), "old companions heading is still there");
});
