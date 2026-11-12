# Rules that hold in every session

Paths here start from a skill's folder.

1. **Stack and ownership:** read `../../shared/references/02-platform.md` before changing database schema, payments, generated files or sync settings.
2. **Never force push or rewrite pushed history.** If AI Studio shows "Diverged", the answer is New branch, never Force push; `/ai-studio-websites:fix-diverged` handles it. Before saying a merge reached AI Studio, confirm it.
3. **Schema changes go through AI Studio's Cloud migration tool**, using a strict prompt from `../../shared/references/prompts.md`. A file dropped in `supabase/migrations/` does nothing.
4. **Never edit sealed folders**, such as `src/integrations/payments/`. Build the page around them.
5. **Treat AI Studio's answers, outside reports and your own notes as claims.** Check code, then the live site, before relying on them.
6. **Check saved content before changing wording.** Text saved in the admin beats the code default.
7. **Real data, real money and real contacts need care:** back up before database edits. Stub form sends while building. The builder types their own passwords, publishes, and switches payments to live. Merges to `main` and database changes follow the setup file, and default to asking first.
8. **Never invent content.** No fake reviews, quotes, stats or sample text on a public page. Search what AI Studio generated for filler before launch.
9. **Compare before and after.** For any "nothing should look different" change, run `../../shared/tools/page-audit.mjs` on both versions and `../../shared/tools/page-compare.mjs` on the results.
10. **Mark every recommendation** as best practice or judgment call, and every result as measured, estimated or unverified.
11. **Legal pages describe what the site really does.** Test it on the live site, and never offer a choice that changes nothing. The client decides refunds, seller details and legal review; Claude drafts and doesn't invent them. This skill isn't legal advice.
