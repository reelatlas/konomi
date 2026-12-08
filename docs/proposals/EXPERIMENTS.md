# Experiments

Every question that was put to me as a choice among options: what was asked, what was tried, my pick, where the record is. Newest first.
The sandbox index page is a render of this file (`node ~/Projects/claude-kit/tooling/sandbox-index.mjs .`).

The rows of 2026-12-07 and before were written by a script of the kit from a read of this repo, each row checked against its file
(claude-kit R25, milestone 6b: kit `docs/runs/2026-12-07-milestone-6/sweep/konomi/batches.jsonl`). The pick cell is what the record says,
and the status is read from the row: `graduated` where something went into the product, `picked` where I picked and nothing graduated,
`exploring` where my verdict is pending, `superseded` where the record says so, `parked` where nothing was picked.
A new batch adds its row at the top, by the sandbox framework's close-out.

| date | question | tried | my pick | status | source and record |
|---|---|---|---|---|---|
| 2026-10-28 | `/film` prerenders the whole catalog as client props. | structure: 3 options, across no axis named | the Shape: a Postgres function recommend_films and the route handler src/app/api/pool/route.ts | graduated | `docs/proposals/server-side-recommend.md:8`; in the product: shipped 2026-10-28 as proposed with three departures, migration 0013 (server-side-recommend.md:3, 68) |
| 2026-07-24 | KONOMI wordmark hover outline-draw effect, inspired by anime.js | animation: 5 options, across WHAT — draw mechanism (SVG trace vs text wipe); bold register (trace-then-fill) | C v5, trace & fill (user-locked defaults, round 5); D v4 saved | graduated | `_sandbox/animation/2026-07-24-wordmark-outline-draw/notes.md:3`; in the product: C v5 to src/lib/konomi/wordmarkPaths.ts, src/components/konomi/WordmarkDraw.tsx, wordmarkDrawTuning.ts, Masthead and globals.css .wm-* (SANDBOX_GRADUATIONS.md:11), tag sandbox:wordmark-outline-draw/C-v5 |
| 2026-07-15 | lets explore different interactions and transitions to change an overall color theme on a page | animation: 3 options, across Trigger (WHAT); propagation style (HOW) | A, cross-fade (v5, carried into the Tier-2 playground with C v2) | graduated | `_sandbox/animation/2026-07-15-theme-transition/notes.md:3`; in the product: A v5 to src/lib/konomi/themeTransitionTuning.ts, KonomiApp's theme-switch effect and globals.css, re-mechanised as a View Transitions dissolve; its card pop reverted after 3 variants on device (SANDBOX_GRADUATIONS.md:12, 45-63) |
| 2026-07-15 | i want to explore data-viz patterns for how we represent tag pool distribution | dataviz: 4 options, across Visual form / type (heatmap vs treemap vs bubble) | circle-pack, iterated to circlepack-v3.html | picked | `_sandbox/exploration/2026-07-15-tagpool-distribution/notes.md:4` |
| 2026-07-15 | i want to explore a dual feature for our results cards | ux: 6 options, across entry point + interaction model | none (every lane's verdict pending, notes.md:46-74) | exploring | `_sandbox/exploration/2026-07-15-ignore-bookmark-card-flows/notes.md:4` |
| unknown | MOTION PANEL PRACTICE — preview page (safe throwaway in _sandbox/). | animation: 2 options, across no axis named | none | parked | `_sandbox/motion-panel-practice.html:3` |
