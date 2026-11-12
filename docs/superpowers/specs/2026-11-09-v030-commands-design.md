# Version 0.3.0: short commands, shared core, five new skills

Date: 2026-11-09. Status: draft for the owner's approval.

## Intent

Today the plugin has two skills with long names (`building-ai-studio-websites`, `auditing-ai-studio-websites`). Several jobs people actually come to it for are buried inside them: first-time settings, re-checking after repairs, the "Diverged" emergency, legal pages and the client handover. People who don't know the skills exist can't find those jobs, and the "Diverged" emergency is slowed down by the audit's full start-up.

0.3.0 makes each of those jobs a short slash command, the way Superpowers works: every skill in a plugin is a command, and a few small skills that each do one job are easier to find and start than one big skill. The lessons stay in one place and stay one plugin.

Who uses it: a builder or business owner whose AI Studio site is synced to GitHub and edited with Claude Code. That assumption holds for every command.

## Goals

1. Seven commands, all in the one plugin `ai-studio-websites`:

| Command | Job |
|---|---|
| `/ai-studio-websites:setup` | Create or change the settings file |
| `/ai-studio-websites:build` | A new site, or a new feature on one (was `building-ai-studio-websites`) |
| `/ai-studio-websites:audit` | Check an existing site, whole or one area, then repair in phases (was `auditing-ai-studio-websites`) |
| `/ai-studio-websites:recheck` | After repairs, re-run the audit's checks and fill in the before and after numbers |
| `/ai-studio-websites:fix-diverged` | Get AI Studio and GitHub back in sync, fast |
| `/ai-studio-websites:legal` | Review or write terms, privacy page and cookie notice, for a new or existing site |
| `/ai-studio-websites:handover` | Produce the client handover pack |

2. Everything more than one skill uses lives in `shared/`, so no skill reaches into another skill's folder.
3. A design-strictness conversation before design work, so the owner picks how hard the anti-AI-look skills push.
4. The README recommends a set of companion plugins, and the skills use them when installed.
5. The about 30 small review items deferred from 0.2.0 are written into the repository.

## Non-goals

- No separate `checkup` command. It would duplicate `audit`. "Audit my forms" covers one area; "lighter checks" covers a quicker pass. (Owner's decision, 2026-11-09.)
- No address-only audit. Every command assumes the site's code is on the computer.
- No ongoing-care or monitoring system. That's a future version.
- No splitting into several plugins.
- Reference chapters stay files that skills load when needed. They don't become commands.
- No test on a messy real site in this release. It comes later.
- No fixes to the deferred review items in this release, beyond recording them (unless a task here naturally fixes one; then mark it fixed).

## Anti-goals (a failure even if it technically works)

- `fix-diverged` that force pushes, rewrites history, or takes more than a few minutes of the owner's time before the first instruction.
- Two commands an owner can't tell apart.
- Any private trace in the public repo: the maintainer's name beyond the existing author line, email, Mac paths, agency names or client names.
- A skill that reaches into another skill's folder, so moving one breaks another.
- Breaking an existing install in a way the README doesn't explain.

## Constraints

- Public, generic, MIT. Same plugin name and marketplace (`ai-studio-websites@ai-studio-websites`), so existing installs update in place. Version `0.3.0` in both manifests.
- Commits use the existing noreply author. Conventional commits.
- Never force push or rewrite pushed history. Merge and push only on the owner's yes.
- The settings file path stays `~/.claude/ai-studio-setup.md`, with a project override at `.claude/ai-studio-setup.md`. Never inside the plugin folder.
- Plain English for owners, as today. Every recommendation marked best practice or judgment call.
- Word budgets (frontmatter included): `build` and `audit` SKILL.md roughly as today; each new SKILL.md under 500 words, except `legal` under 650 because of its disclaimers; `fix-diverged` under 300.
- Every description starts "Use when" and describes triggers only, not workflow. Descriptions must not overlap: a request should match one skill.
- Tool tests and `claude plugin validate` pass. All seven commands appear after a local install.
- `.superpowers/` is git-ignored (scratch, never published).

## Decisions

### 1. Layout

```
skills/
  build/        SKILL.md (+ build-only files, if any)
  audit/        SKILL.md, references/crm-guide.md
  setup/        SKILL.md
  recheck/      SKILL.md
  fix-diverged/ SKILL.md
  legal/        SKILL.md
  handover/     SKILL.md
shared/
  opener.md, sessions.md
  rules.md            the 11 "Rules that hold in every stage", moved out of the build SKILL.md
  setup-template.md
  references/         01-kickoff … 09-legal, legal-canada, legal-us, prompts,
                      audit-checklist.md, report-template.md (used by audit, recheck and legal)
  tools/              all tools, lib and tests
  templates/          all templates
```

Skills reference shared files as `../../shared/...`. `build` keeps its stage table and depth table; its rules section becomes a pointer to `shared/rules.md`. `audit` points to the same file instead of "rules 1-11 in the build SKILL.md". Every cross-reference in skills, shared files, README, tests and fixtures is updated; a grep for the old skill names and old paths finds nothing outside the changelog and dated docs.

### 2. Renames

`building-ai-studio-websites` → `build`; `auditing-ai-studio-websites` → `audit`. The plugin name stays `ai-studio-websites` (renaming it would force a reinstall). README gets an "Upgrading from 0.2" note: the old command names are gone, settings and projects are untouched, restart Claude after updating.

### 3. When each skill starts, and where each one stops

All seven start from a plain request when it matches, and can be typed as a command. Each is also offered at the right moment: `setup` by `build` or `audit` when no settings file exists; `recheck` at the end of the last repair session (its next-session line becomes `Start a new session and say: "/ai-studio-websites:recheck"`); `handover` by `build` at launch. (My call.)

Descriptions must not overlap. Boundaries:

| Request | Goes to |
|---|---|
| A new site or a new feature, except legal pages | `build` |
| Check or fix an existing site, whole or one area, except legal-only requests and re-checks | `audit` |
| Anything about terms, privacy page, cookie notice or checkout wording, new or existing ("check my privacy page") | `legal` |
| "Check again after the repairs", before-and-after numbers | `recheck` |
| AI Studio shows "Diverged", or a merge won't sync | `fix-diverged` |
| Settings, approvals, how much Claude explains, design strictness default | `setup` |
| Client handover, ownership sheet, "how do I edit my site" guide for a client | `handover` |

Hand-offs inside a project (owner's decision on legal, 2026-11-09; the rest my call):
- `build` stage 5 keeps forms and selling, and hands terms, privacy and cookie work to `legal`.
- A full `audit` still checks the legal area, so the owner gets one report. Legal repairs run through `legal`. The "Selling and legal" repair phase becomes "Selling" in `audit` plus a `legal` session; `sessions.md` is updated to match.
- Test S7 changes: "check my privacy page" now goes to `legal`.

The exact wording of descriptions is left to the builder.

### 4. The new skills

**setup.** Walks the owner through `shared/setup-template.md` a few questions at a time, showing current values if a file exists and changing only what they change. Saves to `~/.claude/ai-studio-setup.md`, or the project override if they ask. Adds one new line, design strictness (decision 5). Never stores secrets or passwords. Ends by saying where the file is and that plugin updates won't touch it.

**recheck.** Read-only, like the audit. Needs an audit report (in `docs/audit/` or `.audit/`). Without one, says so in one line and offers `audit`. With one: re-runs the same checks for the areas the report covered (or one named area), fills the report's "After repairs" column, marks each finding fixed (with evidence), still open, or new, and updates `docs/STATUS.md`. Uses the same dial. If repairs aren't published yet, says the live checks wait for that and stops.

**fix-diverged.** For when AI Studio shows "Diverged". No opener, no intake, no questions before the first instruction. The first message tells the owner to click **New branch**, never **Force push**, and why in one sentence (force push makes AI Studio's copy win and wipes `main`'s history). Then it follows the procedure in `shared/references/02-platform.md` ("Sync, publishing and Diverged"): ask for the new branch name, read what those versions changed (compare `.env` values by hash, never print them), merge `origin/main` into it, run tests and build, push the same commit to that branch and `main` as plain forward pushes (following the settings file's merge approval), have the owner confirm it shows synced, then publish. Ends with one line on the likely cause (a Restore, an AI Studio edit or an automatic save) and how to avoid it. Never force push, never rewrite history. This holds even if the owner asks for it; explain why in one sentence.

**legal.** Owns legal work start to finish (owner's decision, 2026-11-09): terms, privacy page, cookie notice and checkout wording, on a new or existing site. Two modes, chosen from the request:
- Review (existing pages): read-only gap review against what the site really does, using `shared/references/09-legal.md`, the country file, and `tools/cookie-check.mjs` on the live site. Output in the single-area shape of `shared/references/report-template.md`.
- Write or fix: changes the site's code through the normal repair flow in `sessions.md` (its own branch, a plan, review, concept mockups before a visible change such as a cookie notice or terms step, merge per the settings file, the owner publishes, then a live check). Drafts from the chapter and templates, after the owner makes the decisions only they can make (refunds, seller details, legal review), which are never invented. The SKILL.md points to `sessions.md` for the flow rather than repeating it.

**Disclaimers, many and plain (owner's requirement).** Said to the owner, not shown to site visitors:
- At the start of every legal session: "I'm not a lawyer, and this isn't legal advice. Have a lawyer review these pages before you rely on them, especially if you sell, collect personal details or serve other countries."
- On every review report and every draft, as a note at the top: the same message, short.
- Before the owner publishes legal changes: a reminder that publishing without a lawyer's review is their decision.
- At the end of the session: one line repeating it.
- Never claims compliance, and never says a page is "legally sound" or "compliant".
- The pages themselves don't carry these notes: a visitor reading the terms shouldn't see "this isn't legal advice".
Platform naming follows the settings file. Live checks after publish.

**handover.** Builds the pack described in `shared/references/08-launch.md` ("Client handover") as Markdown in `docs/handover/`: how to edit the site (if there's an admin), which edits are live at once and which need a publish, what needs a build session, a dated client task list, an ownership and costs sheet, and the exit plan (backups and leaving). Fills what the code and live site show; asks for what they can't (who holds each login, monthly costs) and leaves "to confirm" rather than guessing. Never writes passwords, keys or recovery codes. Wording a client reads follows the settings file's rules on naming the platform.

Where it's saved (my call, matching the audit's public-repo rule): in a private repo, the pack goes in `docs/handover/` on its own branch and is reviewed and merged like a repair. In a public repo (same check as the audit: `gh repo view --json visibility`, else ask, unknown counts as public), it goes in a git-ignored `.handover/` folder and is never committed, because a list of who holds each login helps an attacker. Tell the owner why.

### 5. Design strictness

`avoid-ai-design` and `design-taste-frontend` push hard against looks they consider generic. `design-taste-frontend` has its own house style (for example square corners, no cards, no glow). `avoid-ai-design` flags common patterns such as a centered hero over three cards. Strong rules make a site more distinctive but can fight a client who wants clear, familiar and friendly. The owner should choose the balance.

Before the first design work in a project (build stage 3, an audit's design repair, or `setup`), if the settings don't already say, explain this in two or three plain sentences and ask which level:

| Level | What happens |
|---|---|
| Light | Both skills are advice only. `avoid-ai-design` runs in detect mode as a checklist; nothing is rewritten by them. Familiar patterns and the client's taste win. |
| Balanced (default, judgment call) | `design-taste-frontend` for research and direction; `avoid-ai-design` detect mode, then fix only defaults nobody chose (untouched starter styles, invented stats, filler). Anything the client chose (rounded corners, cards, a colour) is kept and marked as chosen. |
| Strict | Both at full strength: `avoid-ai-design` rewrite mode and `design-taste-frontend`'s house style, still under "the client's brief wins". |

Where the answer lives (my call): clients' tastes differ, so it's a choice per project. The settings file may hold the builder's usual default (`Design strictness: light | balanced | strict`, set through `setup`). At the first design work in a project, if the project hasn't recorded a level: with a default, say which level will be used and that they can change it; without one, ask. Record the project's level in its `docs/STATUS.md` under decisions, so it's asked once per project, works with no settings file, and never quietly changes other clients. If neither skill is installed, say so once and continue. The client's stated taste always outranks both skills, at every level (as `03-design.md` says today).

### 6. Companion plugins

README section "Recommended companions", replacing "Optional design skills":

- Required: `superpowers`.
- Recommended: `frontend-design`, `web-design-guidelines`, `avoid-ai-design`, `design-taste-frontend`, SearchFit SEO.

Each row: what it's for, where to get it (an exact install line where one exists; the builder confirms SearchFit SEO's public install route, and lists it as "if you have it" if there's no public Claude Code install). The skills check which are installed and use them where they fit: design skills in design (under decision 5); `web-design-guidelines` in the accessibility pass; SearchFit SEO as an extra SEO check, whose findings are claims to verify (rule 5), never verdicts.

### 7. Deferred review items

Recover the about 30 items deferred by the 0.2.0 final review into `docs/backlog.md`: one line each with area, file, and what to change. Source: the 0.2.0 review transcripts kept locally in `.superpowers/v020-review-transcripts/` (git-ignored). Strip anything private. Mark items that 0.3.0 fixes along the way.

### 8. Tests

Extend `tests/skill-scenarios.md` and record results as before (baseline, then with the skill). At least:
- Routing: build vs audit vs legal requests each reach the right skill; "audit my forms" reaches audit, single area.
- fix-diverged: first reply is the New branch instruction with no intake; refuses force push when pushed for it.
- recheck: no report → offers audit; with the fixture's report → fills "After repairs", stays read-only.
- setup: writes outside the plugin folder; asks design strictness.
- legal: won't invent a refund policy; review mode is read-only; the not-a-lawyer message appears at the start, on the output and at the end, and never on the public pages; "check my privacy page" routes here.
- handover: asks for login holders and costs instead of guessing; no secrets written; public repo puts the pack in `.handover/`.
- Design strictness: asked once per project when neither the project nor the settings set it; stated, not asked, when the settings hold a default; recorded in `docs/STATUS.md`.

Plus: tool tests pass from `shared/tools/`, plugin validates, local install shows seven commands, and a grep for old names and private traces is clean.

## Left to the builder

Exact descriptions and wording, file splits within the layout above, the backlog format, scenario wording, and the plan's task order (suggested: backlog and layout move first, then renames, then the small skills, then legal and handover, then README and tests).

## Release

Squash merge to `main` on the owner's yes; push on a separate yes; then update this machine's install and confirm the seven commands appear after a restart.
