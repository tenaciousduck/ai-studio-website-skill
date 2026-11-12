---
name: handover
description: Use when the builder or owner wants a handover pack, a client handover, an ownership and costs sheet, or the site documented for a client or new owner, such as "make a handover pack for my client" or a "how do I edit my site" guide.
---

# Handing Over an AI Studio Website

Builds the client's pack: who holds each login, monthly costs, how to edit, publish and leave.

**Core principle:** write what the code and live site show, ask for what only people know, never guess.

## First

1. Read the builder's settings (`.claude/ai-studio-setup.md`, then `~/.claude/ai-studio-setup.md`) and `docs/STATUS.md`. No settings file: offer `/ai-studio-websites:setup`.
2. Follow `../../shared/rules.md`.
3. Read "Client handover" in `../../shared/references/08-launch.md`. It lists what the pack holds.

## Where it goes

Check the repo: `gh repo view --json visibility`, else ask. Unknown counts as public.

- **Public or unknown:** first add `.handover/` to `.gitignore` and confirm with `git check-ignore .handover/`, then write the pack there. The `.gitignore` line may be committed, the folder never. Tell the owner why: a list of who holds each login helps an attacker.
- **Private:** write to `docs/handover/` on its own branch, reviewed and merged like a repair, following `../../shared/sessions.md` and the settings file's merge approval.

## Fill it in

1. **From the code and live site:** what the site is, its pages, the admin and which tab changes what, which edits go live at once and which need a publish, what needs a build session.
2. **Ask, in one short batch:** who holds each login and who created each account (domain, GitHub, HighLevel, payments, Search Console, Google Business Profile), what each costs monthly, and the client's dated tasks.
3. **Exit plan:** ask AI Studio what backups exist and how to export data and files, and write that down.
4. **Still unknown:** write "to confirm" and who can confirm it. List them in your closing message.

## What never goes in

Passwords, keys, tokens, recovery codes or card numbers. Say where the owner keeps them ("in their password manager"), never the value. If one is pasted into chat, don't copy it. Recommend multi-factor sign-in on every account (best practice).

## Wording for the client

Follow the settings file's "Name the platform on public pages?" line. If no, the pack doesn't name it either; use their wording. Plain English. Mark each recommendation best practice or judgment call.

## Finish

1. Read the pack as the client would. Check each claim against the code or live site, or mark it "to confirm".
2. Tell the owner where the pack is, why, and how to send it to the client.
3. Update `docs/STATUS.md` with where the pack is, never who holds what: it's committed and may be public. Then end as `../../shared/sessions.md` says.

## Common mistakes

| Thought | Reality |
|---|---|
| "A public repo's docs folder is fine" | Public: git-ignored `.handover/` only. |
| "Put the password in" | Never. Name the password manager. |
