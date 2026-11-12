---
name: recheck
description: Use when the owner asks to re-check or check again after the audit's repairs are live, to verify the audit's findings are fixed, or for before and after numbers.
---

# Re-checking After Repairs

## Overview

Runs the audit's checks again on the live site, so the owner sees what the repairs changed.

**Core principle:** nothing is "fixed" without evidence from the live site.

## First

1. Read the builder's settings (`.claude/ai-studio-setup.md`, then `~/.claude/ai-studio-setup.md`) and `docs/STATUS.md`.
2. Find the newest audit report in `docs/audit/` or `.audit/`: a `*-audit.md`, not a legal review. Unsure: ask. None: say in one line there's no audit report, offer `/ai-studio-websites:audit`, change nothing, stop.
3. Follow `../../shared/sessions.md` for the dial and endings.
4. **Published yet?** Live checks count only after the owner has published the merged repairs. If the owner says they've published since, believe them and note `docs/STATUS.md` may be stale. Otherwise, if it says some aren't, or you can't tell, say live checks wait for the publish, name what's waiting, note it in `docs/STATUS.md`, give the line to come back with, and stop. Mark nothing.

## Re-check (read-only)

1. Run the checks in `../../shared/references/audit-checklist.md` again, for the report's areas or only the one the owner names: same tools on the live site, plus `curl -sI` for headers and generated files. If findings came from an outside checker, ask the owner to re-run it.
2. The dial is the audit's: thorough, or lighter if the owner or settings say so (note it in the report). Live form and payment checks are never dialed down.
3. **Forms:** never submit one yourself. Warn that a real contact will be created and workflows will run, then have the owner run the audit's live form test. No yes: "not re-tested", finding stays open.
4. Fill the "After repairs" column in "Today's numbers" (`../../shared/references/report-template.md`). Mark each result Measured, Estimated or Unverified, with the number of test runs.
5. Mark each finding:
   - **Fixed:** only with live evidence, in plain words.
   - **Still open:** what the check showed.
   - **New:** not in the report, with a severity.

   A check that couldn't run leaves the finding open and Unverified. Code that looks right, or a merged branch, is not evidence.
6. Record the marks in a short "Re-check" section at the report's end. Update `docs/STATUS.md` with areas, not weaknesses. End as `sessions.md` says. For anything open or new, give `Start a new session and say: "Continue the AI Studio audit: repair phase N, <area>."`

Writes only the report's "After repairs" column and "Re-check" section, and `docs/STATUS.md`. No code edits, commits, form submissions, purchases or database writes. Never claim compliance.

## Common mistakes

| Thought | Reality |
|---|---|
| "No report, so audit now" | One line, an offer, stop. |
| "A fresh audit is quicker" | The report is the baseline. |
| "Merged means fixed" | Merged isn't published. |
| "Fix the open one while here" | Repairs are their own session. |
