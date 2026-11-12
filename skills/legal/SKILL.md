---
name: legal
description: Use when the owner wants terms of sale, a privacy page, a cookie notice or checkout wording checked, written or fixed on a GoHighLevel (GHL, HighLevel, LeadConnector) AI Studio website, new or existing, such as "check my privacy page" or "write terms of sale for my shop".
---

# Legal Pages for AI Studio Websites

Handles terms, privacy page, cookie notice and checkout wording.

**Core principle:** pages must match what the site does; a lawyer decides if they hold up.

## The disclaimer

Before anything else in every session, say to the owner, word for word:

> I'm not a lawyer, and this isn't legal advice. Have a lawyer review these pages before you rely on them, especially if you sell, collect personal details or serve other countries.

Repeat it in full, word for word and never shortened, atop every report and draft, before they publish and as a closing line. Never put it on the site's public pages. Never call anything "compliant" or "legally sound". Mark each legal point best practice or judgment call.

## First

1. Read the builder's settings (`.claude/ai-studio-setup.md`, then `~/.claude/ai-studio-setup.md`) and `docs/STATUS.md`. No settings file: offer `/ai-studio-websites:setup`.
2. Follow `../../shared/sessions.md` and `../../shared/rules.md`.
3. Ask which countries it sells to or collects from, if unknown.
4. Choose the mode: check or review is Review; write, add or fix is Write or fix. Unclear: ask. A session started from an audit works from that report's legal findings, with no fresh review.

## Countries

Always read `../../shared/references/09-legal.md`. Add `../../shared/references/legal-canada.md` (Canada) or `../../shared/references/legal-us.md` (United States). For any other country, say these notes cover only Canada and the United States, use the general chapter alone, invent no foreign law or penalty, list what is unchecked, and urge a review by a lawyer who knows that country, more strongly.

## Review mode (read-only)

1. Run "Gap review first" in the chapter: trace personal data, then compare each page with what the site does. Run `node ../../shared/tools/cookie-check.mjs https://SITE <scratchpad>/cookies /` on the live site, once per banner button with `--press "<label>"`. Paths start from this skill's folder. Use "Legal and privacy" in `../../shared/references/audit-checklist.md`.
2. Write the report in the single-area shape of `../../shared/references/report-template.md`, disclaimer atop, to `docs/audit/YYYY-MM-DD-legal.md`; in a public project (unknown counts as public), save it in `.audit/` and git-ignore that, as the audit does.
3. The owner's decisions go under "Only you can do these". Never answer them.

Writes only the report, `docs/STATUS.md` and that ignore line. Then offer Write or fix.

## Write or fix mode

Changes run through the repair flow in `../../shared/sessions.md`.

1. Ask for the decisions only the owner can make ("Decisions the client must make" in the chapter): seller, refund rule, contact details, shipping, whether a lawyer will read it. Never invent them; write "to confirm".
2. Before a visible change (cookie notice, terms step), offer concept mockups and advise yes, as `sessions.md` says.
3. Draft from the chapter and the samples in `../../shared/templates/`. Wording stays in code, not `/admin` (best practice: a stray save must never change what a buyer agreed to). Disclaimer atop each draft shown, never in the page.
4. Before they publish, say the disclaimer and that publishing without a lawyer's review is their decision. Nothing marked "to confirm" goes live; list any that remain.
5. After they publish, run the live check: `cookie-check`, and search the live pages for "to confirm". Test orders are theirs.

End as `sessions.md` says, with the full disclaimer, word for word, as one line just before the next session's line.

## Common mistakes

| Thought | Reality |
|---|---|
| "Say it once" | Also atop reports and drafts, before publishing, at the end. |
| "Looks fine, so it's compliant" | Never say it. |
| "Other country, same rules" | Name no law. |
| "Draft the refund rule for them" | Only the owner decides it. |
