---
name: build
description: Use when planning, starting, building or launching a new website in GoHighLevel (GHL, HighLevel, LeadConnector) AI Studio, for any type of business, or when adding a new feature to one, such as an admin editor, checkout or CRM form. Also use when a repo has .vibe/project.json, @leadconnector/vite-tanstack-config or src/integrations/payments and the work is a new build or a new feature. Not for checking, fixing or improving an existing site, including speed, search, sitemap or forms not reaching GHL; that is the audit skill. Not for terms, privacy page, cookie notice or checkout wording, new or existing; that is the legal skill.
---

# Building AI Studio Websites

## Overview

AI Studio makes a working site quickly, then Claude does the real build from the GitHub repo. This skill holds what one full build taught: what the platform can't do, what only looks finished, and what must be proven on the live site.

**Core principle:** a site is done when the live site proves it, not when the code looks right.

"AI Studio" here means HighLevel's builder, not Google AI Studio. Platform facts come from one project, last checked October to November 2026, so re-check anything that decides a design. "The first site" means that project, an author's site selling one personalized product. Apply the idea, not its details. This works for any business. The "builder" is the person using this skill, and the "client" is whoever owns the site, who may be the same person.

## First, in every project

0. **Show the opener.** Read `../../shared/opener.md` (from this skill's folder) and show its **build version** once per session, before any questions or work. To choose the full or short form it needs the builder's settings, so do step 1 first, then show the opener. The six phases it lists are explained in `../../shared/sessions.md`, under `## Build phases`.
1. **Read the builder's settings.** Look for `.claude/ai-studio-setup.md` in the project, then `~/.claude/ai-studio-setup.md`. If neither exists, offer `/ai-studio-websites:setup` (a short form; it saves to the second path, outside this plugin's folder). It holds their name, approvals, wording for the platform, how much explanation they want, how thorough the checking is, whether the opener is full or short and the design strictness default. If they decline, continue with the defaults.
2. **Check the required skills.** This skill needs superpowers: `superpowers:brainstorming`, `superpowers:writing-plans` and `superpowers:subagent-driven-development`. If it's missing, tell the builder to run `/plugin install superpowers@claude-plugins-official`. If they decline, follow the same steps by hand: discovery, spec, plan, review.
3. **Choose the depth,** and say which and why.

| Depth | Use when | Process |
|---|---|---|
| Light | No payments or accounts, content rarely changes, and at most a simple contact form | One concept round, short spec, mockup of the home page and one inner page, reviews inline |
| Standard | Owner-edited content, repeating items, or CRM workflows beyond a simple contact form | Two concept rounds, a mockup per template, spec and plan, a separate reviewer on risky tasks, one whole-branch review |
| Full | Takes money, holds sensitive details, or serves a regulated audience | A mockup of every page, a builder and reviewer per task, accessibility pass, whole-branch review, terms of sale, hosted test list |

The highest row that matches wins. Every depth keeps the quality work: images, fonts, SEO, a truthful privacy page, a cookie check and live checks. These are judgment calls, and the setup file or the builder can override them.

Depth picks the process. A separate setting, the quality dial, picks how thorough the checking is: thorough by default, or lighter if the builder says "lighter checks" or the setup file has `Checking level: lighter`. The dial only turns checking down from what the depth sets, and never below the items that can't be dialed down. Read `../../shared/sessions.md`, sections `## Quality dial` and `## Build phases`, for what each level means and how the seven stages group into six phases. Sessions, waiting points and branching are in the same file.

## Stages

Read the chapter for the stage you're in. Don't load them all at once.

| Stage | Read | Done when |
|---|---|---|
| 1. Start a project | `../../shared/references/01-kickoff.md` | Repo runs locally, sealed files listed, capability answers recorded, `docs/STATUS.md` exists |
| 2. Discovery and sitemap | `../../shared/references/01-kickoff.md`; if selling, the limits table in `../../shared/references/07-commerce.md` | Ranked site jobs, admin decision, any checkout route, sitemap table and spec approved |
| 3. Design | `../../shared/references/03-design.md`; Design strictness first, once per project, as that chapter's "Design strictness" says: use the `Design strictness: light | balanced | strict` line in `docs/STATUS.md`; else the settings file's default (say which level, allow a change); else explain the three levels and ask once. Record the line there | Mockups approved at the chosen depth, with real assets |
| 4. Build | `../../shared/references/02-platform.md`, `../../shared/references/04-admin.md` | Each task reviewed; everything the client needs to change is editable or has a stated route |
| 5. Forms and selling | `../../shared/references/06-forms-consent.md`; if selling, `../../shared/references/07-commerce.md`. Terms, privacy, cookie and checkout-wording work is its own session: end this one with `Start a new session and say: "/ai-studio-websites:legal"` | Every form reaches the CRM. If selling, the full flow passes in test mode on the hosted site, with legal's terms and privacy published before Payments goes live |
| 6. Quality | `../../shared/references/05-performance-seo.md` | Goals met from day one, or a stated reason for each miss |
| 7. Launch | `../../shared/references/08-launch.md`; then offer `/ai-studio-websites:handover` for the client's pack | Checklist evidence recorded on the live site |

## Rules that hold in every session

Read and follow `../../shared/rules.md`: eleven rules that bind every session, build or audit.

## Reusable parts

- `../../shared/tools/`: page audit and compare, SEO check, cookie check, content check, Lighthouse summary. `content-check.mjs` lists text that might be filler or invented, as candidates for a person to judge, never verdicts. `seo-check.mjs` also reports which AI bots robots.txt allows, whether `llms.txt` exists and which common security headers are set. Run them from this skill's folder, and keep their output in the session scratchpad. Usage is at the top of each file. They need Node 22+ and Google Chrome; outside macOS, set `CHROME_PATH` to Chrome's location.
- `../../shared/templates/`: working code from one live site, to adapt and test: image pipeline, responsive image component, upload shrinking, server-side CRM forms, request memo, cookie notice, sample terms, and the code that keeps the sign-in toolkit off public pages. Read `../../shared/templates/README.md` before copying.

## Common mistakes

| Mistake | What happened on the first site |
|---|---|
| Treating AI Studio's first version as real content | It shipped invented praise and sample text |
| Building from mockup data | The site matched the mockups only in test data; the live database still held old content |
| Assuming a product setting reaches the checkout | Shipping rates sat on the product, but the checkout never charged them |
| Testing on localhost only | Checkout security won't load there; hosting and caching differ |
| Trusting an event because the server said "ok" | Sign-ups never reached the CRM until a live check caught it |
| Chasing a score | Some of the remaining PageSpeed delay exists only inside its test |
| Offering a cookie choice without testing it | "Essential only" changed nothing, and the host's visit cookie ran for everyone |
| Leaving terms until last | The checkout was live with no terms, and new terms can't bind earlier orders |
| Building an admin by default | Ask first: an admin adds sign-in, database rules and testing that a rarely changed site doesn't need |
