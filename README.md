# AI Studio Websites

A Claude Code plugin for building, checking, fixing and handing over websites made with HighLevel's AI Studio, for any type of business.

AI Studio gets a working site up fast, but it has gaps: what the checkout can't do, forms that look fine and quietly fail, generated content that isn't real, and sync problems that can wipe your work. This skill gives Claude what one full production build learned, so you start with those lessons instead of finding them yourself.

You kick the project off in AI Studio, connect it to GitHub, then do the real build with Claude Code. Already have a site? The audit checks it and fixes it in steps you approve.

## What it does

Seven commands share one set of lessons. Claude picks the right one from what you ask, or you can run any of them yourself.

### Commands

| Command | What it does |
|---|---|
| `/ai-studio-websites:setup` | Saves your preferences once: what needs your approval, how much Claude explains, checking level and design strictness. |
| `/ai-studio-websites:build` | Plans, builds and launches a new site, or adds a feature (admin editor, checkout, CRM form) to one. |
| `/ai-studio-websites:audit` | Checks an existing site, the whole thing or one area, then repairs it in steps you approve. |
| `/ai-studio-websites:recheck` | After the repairs are live, re-runs the audit's tests and fills in the before and after numbers. |
| `/ai-studio-websites:fix-diverged` | Gets AI Studio and GitHub back in sync when AI Studio says "Diverged", without losing work. |
| `/ai-studio-websites:legal` | Reviews or writes your terms, privacy page and cookie notice to match what the site really does. |
| `/ai-studio-websites:handover` | Produces the client handover pack: who owns what, what it costs and how to edit the site. |

Design work has one more choice. Before the first design step in a project, Claude asks once how hard to push against generic "AI-made" looks: light, balanced or strict. Balanced is the usual choice (a judgment call). `setup` can save your usual answer as a default, and the project's answer is recorded in `docs/STATUS.md`.

### Build a new site

- Sizes the process to the site, from a small brochure site to a full store.
- Asks whether the site needs an admin at all, and how much of one.
- Lists what AI Studio can't do, and how to design around it.
- Covers design process, images, self-hosted fonts, JavaScript, SEO and sitemaps.
- Sets up CRM forms, consent, tags and workflows that hold up.
- Walks through checkout limits, a test list and going live.
- Hands privacy pages, terms and cookies to `/ai-studio-websites:legal`, which matches them to what the site really does, with notes for Canada and the US.
- Adds checking tools for page layout, SEO, cookies and filler text, plus reusable code.

### Audit an existing site

- Checks the site you already have, the whole thing or one area, without changing anything.
- Covers speed, images, fonts, search visibility, sitemap, forms reaching your customer list, cookies, privacy and terms, and made-up content left over from AI Studio's first version.
- Explains each finding in plain English, says why it matters to your business, and marks whether it was measured, estimated or unverified.
- Then fixes what you choose, one area per session, and re-runs the same tests to show the difference.
- Marks areas that don't apply (no checkout, no admin) as not applicable, never as failures.

## Install

You need Claude Code, a HighLevel account with AI Studio, and a GitHub account. The checking tools need Node 22+ and Google Chrome; outside macOS, set `CHROME_PATH` to Chrome's location.

In Claude Code:

```text
/plugin marketplace add tenaciousduck/ai-studio-website-skill
/plugin install ai-studio-websites@ai-studio-websites
```

Then install the one required companion, [superpowers](https://github.com/obra/superpowers), which supplies the planning and review process:

```text
/plugin install superpowers@claude-plugins-official
```

### Recommended companions

The five below are optional. The commands use whichever are installed and say so once if a design one is missing. Each comes from a different author with its own license, and the client's taste overrides them all.

| Companion | What it's for | Where to get it |
|---|---|---|
| `frontend-design` | General design direction. | `/plugin install frontend-design@claude-plugins-official` |
| `web-design-guidelines` | Interface and accessibility review. Used for the accessibility pass. | Vercel's [agent-skills](https://github.com/vercel-labs/agent-skills): `npx skills add vercel-labs/agent-skills` installs the whole collection, and `web-design-guidelines` is one of the skills in it. |
| `avoid-ai-design` | Spotting and removing generic AI design defaults. | [github.com/funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design): `npx skills add funboy322/avoid-ai-design` |
| `design-taste-frontend` | Design research, direction and page structure, with a stricter house style. | [github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill): `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` |
| SearchFit SEO | An extra SEO check. Its findings are claims to verify, never verdicts. | [github.com/searchfit/searchfit-seo](https://github.com/searchfit/searchfit-seo): `/plugin marketplace add searchfit/searchfit-seo`, then `/plugin install searchfit-seo`. |

The `npx skills` lines need Node. Check each project's page for its current instructions before installing.

## Audit an existing site

1. Open the site's repository in Claude Code. If you don't have it on your computer yet, connect the site to GitHub from AI Studio first, then copy it down (called cloning). In GitHub Desktop, choose File, then Clone repository, and pick your site.
2. Say "audit my AI Studio site" (or run `/ai-studio-websites:audit`) for the whole site, or name one area, such as "my form isn't reaching GHL" or "make my site faster". If AI Studio says "Diverged", run `/ai-studio-websites:fix-diverged` instead.
3. Claude reads the site and reports what it found. This session is read-only: nothing changes.
4. You choose which repairs to make. Each one gets its own session, and you publish in AI Studio yourself.
5. When the repairs are live, run `/ai-studio-websites:recheck` for the same tests with before and after numbers.

If the site's repository is public, Claude saves the report to a `.audit/` folder instead of putting it where anyone who can see your GitHub project could read it. If the site wasn't built the way these checks expect, Claude says which checks may not apply before running them.

## First use

Open a project made in AI Studio and tell Claude what you're building. Claude picks the right command by itself when it sees an AI Studio project, or you can run `/ai-studio-websites:build` (new site), `/ai-studio-websites:audit` (existing site), `/ai-studio-websites:legal` (terms, privacy and cookies) or `/ai-studio-websites:handover` (client pack).

The first time, Claude offers to save your settings (you can also run `/ai-studio-websites:setup` any time) to `~/.claude/ai-studio-setup.md`: your name, what needs your approval, how to describe the platform on public pages, and how much to explain. They live outside the plugin, so updates won't erase them. See [setup-template.md](shared/setup-template.md).

## Upgrading from 0.2

The old long command names are gone. Use the new short ones: `/ai-studio-websites:build` and `/ai-studio-websites:audit`, plus the five new ones above. Your settings file and your projects are untouched, and the next-session lines saved in your `docs/STATUS.md` still work. Update, then restart Claude:

```bash
claude plugin marketplace update ai-studio-websites
claude plugin update ai-studio-websites@ai-studio-websites
```

## How a session runs

### The opener

Every session starts with a short note, under 150 words, saying what Claude is about to do, which phase you are in, what you will be asked to do, and where progress is saved. Prefer two lines? Put `Opener: short` in your settings file, or ask for a shorter one.

### Phases

Work is split into phases so no single session has to hold everything. An audit runs as a read-only check, then repairs one area at a time, then a re-check. A build runs in six phases from discovery to launch. Progress is written to `docs/STATUS.md` in the site's repository, so a new session picks up where the last one stopped and you never have to re-explain.

### The quality dial

Checking comes in two levels, and thorough is the default. Thorough means a separate reviewer for each task, a review of the whole branch, three speed-test runs, an accessibility pass and live checks after publishing. We chose it because on an earlier full AI Studio build, single quick passes missed real problems, and the extra checks caught them. It costs more time and usage, and gives safer results.

To go faster, say "lighter checks", or add `Checking level: lighter` to your settings file. That means quicker reviews, one speed-test run and an accessibility spot check, and the report says the checks were lighter. Some checks never turn down: live tests of forms and payments, the audit staying read-only, no force pushing, leaving protected folders alone, no invented content, legal pages that match what the site does, and asking before anything with real-world effects. This is a judgment call, and it is yours to make.

## Where it comes from

- **A real production site:** the lessons, tools and code come from a live AI Studio site that takes real payments.
- **Platform facts** were last checked October to November 2026. AI Studio changes often, so Claude is told to re-check anything a design depends on.
- **Marked "unproven"** means best practice not yet built, including spam protection and the test workflow. The sitemap route, `llms.txt` route and security headers were proven live on 2026-11-04.
- **The code templates** are starting points. Adapt them to your project and test them.

## Not legal advice

The legal chapter, country notes and sample terms are general information from an AI-assisted review, not legal advice. They may be out of date or wrong for your situation, and they cover only part of Canadian and US law. Whether a lawyer reads a site's pages is up to you and your client. Using this doesn't create any professional relationship.

## Not affiliated

This is an independent project, not made or endorsed by HighLevel, Stripe, Anthropic or anyone else named here. Their names belong to their owners.

## Found something out of date?

Open an issue with what you saw and the date. Facts that have changed are the most useful thing you can report.

## License

MIT. See [LICENSE](LICENSE).
