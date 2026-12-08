# Roadmap

Owner: Sean. Started 2026-06-30. Goal: konomi, my tag remixer for anime and film: pick up to three tags, set a match floor, get five recommendations, lock the keepers, re-roll the rest.

The order work is taken in. An item keeps its id for good (`R1`, `R2`, ...);
a learning, a decision, a research pass, or a commit that comes from it
names the id, so each can be found from the other. No dates ahead. An idea
not chosen for the project yet is not here: it is on the project's card in
idea-pad.

## Now

In work this stretch; few enough to finish.

- **R1 Merge wip-2026-10**: my work since July sits on `wip-2026-10`, pushed with `git push origin HEAD:wip-2026-10` until I merge it when my experiments are ready. Done when: `main` holds the branch's commits, production has deployed from it, and the Profile's `branch` line says main.

## Next

Ready to start, in order.

- **R2 Promote as one transaction**: `scripts/promote-tmdb.ts` deletes and refills the three film catalog tables without a transaction, so a run that fails halfway leaves a gap (decided 2026-10-28). Done when: the rebuild runs in one transaction and a failed run leaves the old catalog in place.
- **R3 Token calls**: dark button text and Android zoom are two token calls of mine still open. Done when: I have made both and the tokens and `DESIGN_SYSTEM.md` say them.
- **R5 The shared gate items**: a named `check` script, a format check in the gate, pinned CI runners, a migrations runbook section (decided 2026-10-28, for konomi and mangamapper both). Done when: `npm run check` runs the gate with a format check, the workflow's runners are pinned, and the runbook section exists.
- **R6 d3 packages and bisect branches**: whether the d3 packages and the six `bisect/*` branches stay is my call. Done when: I have decided and each is kept or removed.

## Later

Wanted, not shaped yet.

- **R8 The promote contract's open questions**: the ten questions in `DATA_SOURCING.md` §10 (per-section floors, shorts, rarity heat, section weights, Konomi Essentials, anime films in Film mode, and the rest). Done when: each is settled or parked here with its trigger.
- **R9 Lazy People tags on /film**: fetch People tags when that section opens or a search is typed, taking the film page to about 0.3 MB (`docs/proposals/server-side-recommend.md`, "Open"). Done when: /film loads People tags on demand and its page is measured.
- **R10 The first d3 chart**: the d3 stack's starting defaults (token-seeded scales, `scaleSqrt`, one owner per coordinate, SVG until a few hundred nodes) are checked when the first chart ships (`AGENTS.md`, `animation-and-dataviz-stack`). Done when: a chart ships and the defaults are confirmed or corrected in `AGENTS.md` and `DESIGN_SYSTEM.md`.
- **R23 the design system against the kit's read** (claude-kit R19, 2026-12-07): the kit read this repo's tokens, text styles, parts, inventory and guard against its frontend practice, a checker read every row again, and the list is `~/Projects/claude-kit/docs/runs/2026-12-07-milestone-6/sweep/konomi/gaps.md`: 21 rules it follows, 19 rows it lacks or does another way, 6 it does that the practice does not say. At the next tidy the list is read against the files as they then stand, and each row is fixed, kept as a row of "Where this project differs from the kit", or left with its reason. Done when: every row has one of the three. Read at the tidy of 2026-12-08 (`docs/proposals/2026-12-08-r30-level-with-kit.md` ▸ "The sweep's rows"): 5 rows closed (the doc's shape and its restated values, the inventory, the levels, the experiments index), 3 are R24 to R26 below, and the rest waited for my calls in that record. Answered 2026-12-08: the four differences kept on purpose (F60, F76, F18, F5) are `DESIGN_SYSTEM.md` ▸ "Where this differs from the kit" (call 8), and F24 follows the rule as the kit words it; so every row has one of the three, and what is left is R24 to R26.
- **R24 A guard on raw values, and named text styles** (the tidy of 2026-12-08; kit frontend F17, F16, F4): no lint or test rejects a raw length in a class list (179 px, rem and em literals in 30 component files by the kit's count), and two text styles are named (`.text-label`, `.text-hint`) where the components set type themselves. Naming a style is done only where it draws the same pixels; a size, a weight or a space that would change is put to me first. Done when: the gate rejects a raw value in a class list, each exception says why at its site, and every rule that sets type wears a named style.
- **R25 The theme test and the gallery** (the tidy of 2026-12-08; kit frontend F23, F41, F26): three themes stand and no test proves each is complete or passes its contrast pairs, no page shows every part in every theme, and no theme declares `color-scheme`. Done when: a unit test fails a theme that lacks a role or a contrast pair, and a page shows each part of `docs/DESIGN-INVENTORY.md` in the three themes.
- **R26 One source for the non-color tokens** (the tidy of 2026-12-08; kit frontend F81): `src/lib/konomi/tokens.ts` is mirrored by hand in `globals.css` and nothing imports it; the two already disagree in one place (`--text-3xs` is in the stylesheet only). Done when: one file is the source and the other is generated from it or gone, the pixels unchanged. My answer of 2026-12-08 (call 7 of the record): the eight tokens nothing reads (`--weight-bold`, `--weight-black`, `--tracking-md`, `--tracking-2xl`, `--space-huge`, `--space-page`, `--z-sticky`, `--radius-none`) stay until this item gives the tokens one source; then what nothing reads is dropped.
- **R27 The comments the edit-mode deletion left** (the tidy of 2026-12-08): 31e434c deleted MixerBar's edit mode and comments in six files still speak of it as live (`TagPoolBody.tsx`'s prop docs name MixerBar as the caller, and `globals.css` points at MixerBar code that is gone and gives an elevation table the components no longer follow). The ones a rename settled were fixed that day; these are narratives where history and the present are one paragraph, and three wait on my calls 3 to 5 in the record. Done when: each comment in the record's list says what the code does, with its history marked as history. Since my answers of 2026-12-08, calls 3 to 5 are done and their comments with them (`FilterControls.tsx`, `ActionButton.tsx`, `cardAnimTuning.ts`, `RollingLabel.tsx`, `ResultCard.tsx`, the long `.is-animating` comment in `globals.css`). Left: `TagPoolBody.tsx`'s prop docs, the elevation table and the pointers at `pinScrollToDocumentBottomIfWasAtBottom` in `globals.css`, the example in `tagSearch.ts`, `storageKey` in `animeDomain.ts`, two mentions of the inverted look in `ResultsHeader.tsx`, the edit-panel values in `animationDebugStore.ts`, and the controls row's `transition`, which does nothing since nothing sets a transform on it.

## Parked

Set aside, each with what would bring it back.

- **R11 Anime on the server-side pool**: client-side scoring is simple and the anime catalog is 0.76 MB packed. Trigger: the anime catalog outgrowing its wire budget, or wanting one code path. Done when: /anime scores through the same pool interface as /film.
- **R12 CI on push**: the gates run locally before every push and the shared 2,000 Actions minutes do not stretch to a job per push. Trigger: a second contributor. Done when: the workflow runs on push.
- **R13 Branch protection and a PR flow**: work lands after the local gates. Trigger: a second contributor. Done when: `main` is protected and work lands by PR.
- **R14 Error reporting service**: failures surface as the tokened error boundary and `console.error`. Trigger: real traffic. Done when: a service receives production errors.
- **R15 Browser tests in CI**: the smoke driver runs on demand. Trigger: the first regression a unit test could not have caught. Done when: the browser check runs in CI.
- **R21 Ignore and bookmark on result cards**: a `sandbox-ux` exploration of 2026-07-15, paused with no direction chosen. Figma: https://www.figma.com/design/JaDW1BQKbPhqE67qa3MWwR (frames A1 to F3: A/B/C wireframes, then D/E/F at higher fidelity from Mobbin references); notes in `_sandbox/exploration/2026-07-15-ignore-bookmark-card-flows/notes.md` (ignored by git, on sean-m1 only). The session's recommendation to start from: D (long-press context menu) with F (a Library with Saved, Collections and Ignored tabs, and Restore); E's save sheet fits either. Trigger: my pick of a direction. Done when: the gestures ship in React and Motion with saved and ignored state that also filters `scorePool`, verified on the iPhone.
- **R22 Tag pool distribution chart**: a data-viz exploration of 2026-07-15 for the tag pool at Otaku level, paused, not graduated. Circle-pack won over heatmap, treemap and bubble (`circlepack-v3.html`: size is reach, color is composite popularity; hover field, click to zoom, draggable sections, shuffle); it lives in `_sandbox/exploration/2026-07-15-tagpool-distribution/` (ignored by git, on sean-m1 only) and was never checked on a physical iPhone. Trigger: my word to graduate it. Done when: it renders in React on real `TagInfo` data with token imports and Motion drag, layout and springs, checked on the iPhone.

## Done

Newest first, one line each.

- 2026-12-08 **R4 Design system drift**: the design doc states no value now (each rule names the file that holds it), the old tables are history in `DESIGN_SYSTEM/foundations.md`, and on fractional borders `AGENTS.md` stands: a new weight is a whole pixel, the hairline the one fractional width, kept by my ruling (my answer to call 2 of `docs/proposals/2026-12-08-r30-level-with-kit.md`).
- 2026-10-28 **R0 setup**: the kit Profile is in `CLAUDE.md`; the gate is types, lint, unit tests and build; a push to main deploys production on Vercel and a branch push builds a preview.
- 2026-10-28 **R16 Server-side recommend for /film**: scoring in Postgres (`recommend_films`, migration 0013) behind `/api/pool`; the film page went from 8.6 to 1.2 MB.
- 2026-10-28 **R17 The catalog packed on the wire**: the film page went from 17.6 to 8.6 MB.
- 2026-10-28 **R18 Error boundaries**: route and root boundaries and the loading state, on the tokens.
- 2026-10-28 **R19 Unit tests and dispatch-only CI**: vitest over the pure modules in `src/lib/konomi`; the Actions workflow runs by hand only.
- 2026-07-24 **R7 Tag consolidation**: every section pruned, Crime & Justice last (`DATA_SOURCING.md` §9); that doc's checkpoint of 2026-07-24 has steps ①–④ done with 0 loose and 0 on hold, and step ⑤, the promote, shipped. `tag-rules/master.json` holds 1,123 canonicals and 0 unassigned. Moved here on 2026-12-08, with that day as its date (my answer to call 6 of `docs/proposals/2026-12-08-r30-level-with-kit.md`).
- 2026-07-23 **R20 The film side live**: `/film` on TMDB data beside `/anime`, sharing one component tree through `src/lib/konomi/domain.ts`.
