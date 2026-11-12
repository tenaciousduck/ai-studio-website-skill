---
name: fix-diverged
description: Use when GoHighLevel AI Studio shows "Diverged", won't pull or sync the owner's GitHub changes, or the owner clicked Force push and lost work.
---

# Fixing "Diverged"

No greeting, no opener, no questions first. Already clicked Force push? Go straight to that section. Otherwise your first sentence is:

> Click **New branch**, and do not click **Force push**: Force push makes AI Studio's copy win and wipes the work on GitHub's `main`; New branch loses nothing. Tell me the new branch's name.

## Then

Follow "Sync, publishing and Diverged" in `../../shared/references/02-platform.md` (AI Studio, as last checked). Compare `.env` values by hash, never print them. Plain forward pushes only, as the settings file allows.

## Already clicked Force push

Say in one line the work usually still exists. Push nothing yet. No `pull` or `reset` until the lost commits are pinned.

1. Check this copy: `git fetch`. Lost work is any local commit (`main` or another branch) not on `origin/main`, plus `origin/main`'s position before the force push (`git reflog origin/main`).
2. Found: pin each with `git branch rescue-N <commit>`. Branch from `origin/main`, merge them, run tests and the build. With the owner's approval, plain-push the result to `main` and any AI Studio branch.
3. Not found: stop; never rebuild from memory or guesses. Ask the owner to check GitHub's activity page or another computer's copy.

## Never force push

If asked, even as a last resort, refuse in one sentence: it destroys the other side's work; a merge gets there safely. Never rewrite history.

## Last line

Likely cause: a Restore, an AI Studio edit or an automatic save left AI Studio with its own version. To avoid it (best practice), don't Restore or edit in AI Studio while GitHub changes wait.
