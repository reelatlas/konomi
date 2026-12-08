# Tidy read: docs, project skill, tests (konomi, wip-2026-10, read 2026-12-08)

The tree changed while I was reading it. At 04:30 `git status --short` showed 31 tracked files modified by the concurrent DESIGN_SYSTEM rewrite (AGENTS.md, SANDBOX_GRADUATIONS.md, 29 files in src/), plus a new untracked `docs/DESIGN-INVENTORY.md`. Every finding below is against **HEAD (fee6b67)** unless it says otherwise. My first citation grep matched `git grep ... HEAD` line for line (diffed: SAME_AS_HEAD), and the AGENTS.md I read is the HEAD text: the concurrent diff changes only AGENTS.md:76.

Format: file:line | what it says | what is true | evidence

## Check 1: named paths, commands, identifiers that miss (13 findings)

| file:line | what it says | what is true | evidence |
|---|---|---|---|
| README.md:72-73 | "Work lands on `main` after the local gates." | Work lands on `wip-2026-10`. It holds 178 commits that main lacks, and main has none that it lacks. | `git rev-list --count main..wip-2026-10` → 178, the reverse → 0; CLAUDE.md:176 |
| CLAUDE.md:116 | "film tag pool IA (11 sections, three section shapes, Franchise ≥3)" | The later checkpoint in DATA_SOURCING has 4 pillars and 34 sections. | DATA_SOURCING.md:836 "FINAL STRUCTURE (4 pillars / 34 sections" |
| CLAUDE.md:120-125 | "Tag consolidation is in progress in §9 … the 123-canonical alias ledger … §9's 'Current state & how to resume' is the pickup point … (Crime is the big open one)" | §9 says Crime is done. A later checkpoint says pruning is finished and step ⑤ has shipped. master.json now holds 1,123 canonicals and 0 unassigned. | DATA_SOURCING.md:2224 "Crime & Justice — DONE"; :829-831 "1,120 canonicals / … 0 loose / 0 hold … steps ①–④ done"; :890 "STEP ⑤ IMPLEMENTATION — SHIPPED"; `python3 -I` read of tag-rules/master.json → canonicals 1123, unassigned 0 |
| CLAUDE.md:192 | "ux: the figma-* skills" | No figma-* skill is linked in ~/.claude/skills. They may come from the Figma plugin (unverified). | `ls ~/.claude/skills \| grep -i figma` → empty |
| AGENTS.md:62-63 | "Snapping the *settled* geometry … was also tried for the promote/demote boundary shift (below)" | Nothing below that line in AGENTS.md describes a boundary shift. The account lives in DESIGN_SYSTEM/mixer-bar.md and globals.css. | `git grep -l -i 'boundary shift\|promote/demote'` → AGENTS.md, src/app/globals.css, DESIGN_SYSTEM.md; `grep -l` in the folder → DESIGN_SYSTEM/mixer-bar.md |
| DATA_SOURCING.md:9-19 | "Status as of 2026-07-21 … **not yet built** — no promote/adapter code exists … **Tone + death/emotion are next**" | The promote and adapter code exist and have shipped, and the Tone sweep is banked. | scripts/promote-tmdb.ts, migrations 0012/0013 exist; DATA_SOURCING.md:890 "SHIPPED & VERIFIED"; :695 "Sweep 8 — Tone & Emotion … BANKED" |
| DATA_SOURCING.md:2214 (and the CLAUDE.md:123 pointer to it) | "Current state & how to resume (step 3 — pruning, mostly manual)" | The file has four "RESUME HERE" headings. The newest (:829, 2026-07-24) names step ⑤ as next, and :890 says step ⑤ shipped. No live pickup point remains. | headings at DATA_SOURCING.md:829, :1116, :2021, :2377 (`grep -n '^#'`) |
| DATA_SOURCING.md:2269-2270 | "back-fill `tag-rules/politics.json` + `tone.json`" | Neither file exists. | `ls tag-rules` / `git ls-files tag-rules`: no politics.json, no tone.json |
| DATA_SOURCING.md:372-373 | "short-circuits level checks (`tagPool.ts:69`) … `if (tag.isGenre)`" | That check is now at animeDomain.ts:49 and filmDomain.ts:147. tagPool.ts:69 is a different line. | `git grep -n isGenre`; `sed -n 65,72p src/lib/konomi/tagPool.ts` |
| DATA_SOURCING.md:2498-2508 ("## Files") | lists only import-anilist.ts, import-tmdb.ts and migrations 0009-0011; "Run: `npm run import:anilist` · `npm run import:tmdb`" | The table leaves out scripts/promote-tmdb.ts, scripts/delta-report-tmdb.ts, migrations 0012/0013 and tag-rules/. package.json has 4 data scripts. | `ls scripts supabase/migrations`; package.json scripts promote:tmdb, delta:tmdb |
| DATA_SOURCING.md:831 | "`tag-rules/master.json` = 1,120 canonicals" | master.json holds 1,123 canonicals (minor drift; the data decision is not judged). | `python3 -I` len(master['canonicals']) → 1123 |
| docs/proposals/server-side-recommend.md:127-129 | "the full `getFilmCatalog()` stays for scripts and the cross-check" | No script calls it. The cross-check script is not in the repo. | `git grep -l getFilmCatalog -- src scripts` → filmQueries.ts (definition), types.ts (comment) only |
| SANDBOX_GRADUATIONS.md:47 | "tested on-device off `test/theme-pop-{subtle,full,radial}`" | Those branches are gone, local and remote. The line is history, so it is only a dead pointer. | `git branch -a \| grep theme-pop` → empty |

Checked with no miss:
- README paths, the four npm scripts, .env.example names. The code reads only these four plus KONOMI_URL and PLAYWRIGHT_CHROMIUM_PATH, which belong to the driver.
- CLAUDE.md paths: ~/.claude/skills/motion/SKILL.md, performance-audit/, icons.tsx, audit-controls.mjs, sizing-inventory.json, node_modules/next/dist/docs, .cursorignore (holds /_sandbox/), kit-shape.mjs.
- The nine global skills in CLAUDE.md:168-171 are all present in ~/.claude/skills.
- Tables and columns in DATA_SOURCING all exist in the migrations: raw_tmdb_movies, tmdb_ingest_exclusions, films, film_tags, film_tag_links, series_tags, tags.category (0004), fetched_at (0009).
- APPEND_TO_RESPONSE, `--update`, pillar_tree, reception_mvp, MixerError, LevelKey, seriesCount.
- SANDBOX_GRADUATIONS: wordmarkPaths.ts, WordmarkDraw.tsx, wordmarkDrawTuning.ts, WORDMARK_RELEASE_MODE, wm-play, both provenance tags in src.
- LEARNINGS: the kit files it names exist, and DATA_SOURCING "STEP ⑤ IMPLEMENTATION ▸ RECEPTION GAP FOUND & FIXED" is at :890/:912.
- SIZING_AUDIT: every CamelCase/underscore id resolves except `isBase`, which the doc itself logs as having zero call sites.
- EXPERIMENTS: kit tooling/sandbox-index.mjs and batches.jsonl exist, and its line references hold.
- The scratch files DATA_SOURCING names (kw-counts.json, film-kw.json, ledger.json, residue-map.json, final-map.json, concept-map.json, foreign-probe.json, full-review.html) are labeled scratch by the doc itself, so they are not counted as misses. corpus-exclusions.json is a declined design (:978).

Not checked: every `_sandbox/` path (out of bounds by brief).

## Check 2: citations of the design doc (66 at HEAD)

Section column: the name the citation gives, or "none named". Heading column: the `##`/`###` heading in DESIGN_SYSTEM/ that matches, or "no heading matches". For unnamed citations I give a likely home by topic only where it is obvious, marked "(topic)".

Status at 04:30: the concurrent edit had already repointed 51 of the 67 working-tree hits to `DESIGN_SYSTEM/<file>.md`. The 16 that still say `DESIGN_SYSTEM.md` are CLAUDE.md (8), DATA_SOURCING.md:7, README.md:59, docs/LEARNINGS.md (3) and docs/PLAN.md (3).

| # | file:line | citation text | section named | matching heading |
|---|---|---|---|---|
| 1 | AGENTS.md:76 | "Precedent (the earned case history behind each rung) lives in `DESIGN_SYSTEM.md`." | none named | (topic) motion-and-dataviz.md; working tree now says `DESIGN_SYSTEM/motion-and-dataviz.md` |
| 2 | CLAUDE.md:21 | "visual language and precedent come from `DESIGN_SYSTEM.md`." | none named | n/a |
| 3 | CLAUDE.md:39 | "Read `DESIGN_SYSTEM.md` when:" | none named | n/a |
| 4 | CLAUDE.md:55 | "4. Read `DESIGN_SYSTEM.md` for visual language when unsure" | none named | n/a |
| 5 | CLAUDE.md:94-95 | "search `DESIGN_SYSTEM.md` (MixerBar, RollingLabel, Masthead, card enter/exit, etc.)" | topics: MixerBar; RollingLabel; Masthead; card enter/exit | mixer-bar.md:13 "MixerBar — a sticky-bottom bar…"; mixer-bar.md:430 "`RollingLabel` migrated to Motion"; app-shell.md:13 "Masthead becomes a condensed sticky header…"; result-card.md:13 "Result-card enter/exit animation" |
| 6 | CLAUDE.md:134 | "`DESIGN_SYSTEM.md` (\"Data viz (d3) — architecture & patterns\")" | "Data viz (d3) — architecture & patterns" | motion-and-dataviz.md:49 (exact) |
| 7 | CLAUDE.md:182 | "design: DESIGN_SYSTEM.md" | none (the Profile home) | n/a: the home is now a folder plus DESIGN_SYSTEM.md |
| 8 | CLAUDE.md:183 | "component lessons stay in DESIGN_SYSTEM.md, as its table says" | none named | n/a |
| 9 | CLAUDE.md:193 | "platform-notes: DESIGN_SYSTEM.md's WebKit/Safari motion lore" | "WebKit/Safari motion lore" | no heading matches; (topic) mixer-bar.md:224 "…WebKit re-rasterizing thin SVG strokes…", foundations.md:194 "Dashed borders: iOS WebKit clips them" |
| 10 | DATA_SOURCING.md:7 | "Visual/UI decisions live in `DESIGN_SYSTEM.md`" | none named | n/a |
| 11 | README.md:59 | "`DESIGN_SYSTEM.md` the visual system and its history" | none named | n/a |
| 12 | SANDBOX_GRADUATIONS.md:11 | "Full write-up in DESIGN_SYSTEM.md \"Wordmark outline-draw\"." | "Wordmark outline-draw" | app-shell.md:131 "Wordmark outline-draw — hover trace & fill" |
| 13 | docs/LEARNINGS.md:29 | "`DESIGN_SYSTEM.md`, under that component's or area's section" | none named | n/a |
| 14 | docs/LEARNINGS.md:34 | "once settled, the section of `DESIGN_SYSTEM.md` or `DATA_SOURCING.md` it governs" | none named | n/a |
| 15 | docs/LEARNINGS.md:47 | "(the WebKit lore, the scroll and gesture traps, the Motion migration, the identity contract)" | "the identity contract"; others descriptive | app-shell.md:162 "THE IDENTITY CONTRACT"; (topic) mixer-bar.md:224 WebKit; mixer-bar.md:430/446 and mixer-bar-motion.md:50 Motion migration |
| 16 | docs/PLAN.md:22 | "the tokens and `DESIGN_SYSTEM.md` say them" | none named | n/a |
| 17 | docs/PLAN.md:23 | "`DESIGN_SYSTEM.md` has drifted from the token files it mirrors" | none named | n/a |
| 18 | docs/PLAN.md:34 | "confirmed or corrected in `AGENTS.md` and `DESIGN_SYSTEM.md`" | none named | (topic) motion-and-dataviz.md:49 |
| 19 | src/app/globals.css:150 | "exception to \"component-specific dimensions aren't tokenized\" (see DESIGN_SYSTEM.md)" | "component-specific dimensions aren't tokenized" | foundations.md:208 "What's intentionally *not* tokenized"; also recommendations.md:15 "…share `--result-card-height`…" |
| 20 | src/app/globals.css:1043 | "RollingLabel.tsx's own comment and DESIGN_SYSTEM.md for the full migration writeup" | none (RollingLabel migration) | (topic) mixer-bar.md:430 |
| 21 | src/app/globals.css:1056 | "comments and DESIGN_SYSTEM.md for the full migration writeup" | none (card enter/exit migration) | (topic) mixer-bar.md:446 "Card enter/exit + stagger migrated to Motion"; working tree now cites mixer-bar.md |
| 22 | src/app/layout.tsx:147 | "see DESIGN_SYSTEM.md) now defers to this ONE app-wide switch" | none named | working tree now cites mixer-bar-motion.md |
| 23 | src/components/konomi/ActionButton.tsx:93 | "see DESIGN_SYSTEM.md for the full inventory this was built from." | none named | no heading matches "inventory" |
| 24 | src/components/konomi/AnimationDebugPanel.tsx:24 | "shadowed card treatment (DESIGN_SYSTEM.md)" | none named | (topic) foundations.md:135 shadow tier (a bold run-in, not a heading) |
| 25 | src/components/konomi/IconButton.tsx:9 | "same constraint \"Runtime-computed dimensions\" documents … see DESIGN_SYSTEM.md" | "Runtime-computed dimensions" | foundations.md:180 "Runtime-computed dimensions: inline styles, never interpolated Tailwind classes" |
| 26 | src/components/konomi/IconButton.tsx:121 | "see DESIGN_SYSTEM.md for the full inventory" | none named | no heading matches "inventory" |
| 27 | src/components/konomi/KonomiApp.tsx:536 | "See DESIGN_SYSTEM.md for the full reasoning" (app-shell rewrite) | none named | (topic) app-shell.md; working tree now cites app-shell.md |
| 28 | src/components/konomi/KonomiApp.tsx:577 | "see DESIGN_SYSTEM.md \"Timing rework\"" | "Timing rework" | result-card.md:115 "Timing rework (2026-07-24) — settled values…" |
| 29 | src/components/konomi/KonomiApp.tsx:774 | "(a no-op, not a bug — see DESIGN_SYSTEM.md)" | none named | working tree now cites app-shell.md |
| 30 | src/components/konomi/LevelSelector.tsx:70 | "MixerBar's edit-mode \"mashing an empty slot glitches everything\" bug, see DESIGN_SYSTEM.md" | "mashing an empty slot glitches everything" | mixer-bar.md:297 "The real mechanism behind the \"mashing an empty slot glitches everything\" report" |
| 31 | src/components/konomi/Masthead.tsx:236 | "(see KonomiApp/DESIGN_SYSTEM.md)" | none named | working tree now cites app-shell.md |
| 32 | src/components/konomi/MixerBar.tsx:59 | "lives in DESIGN_SYSTEM.md (MixerBar sections, Rounds 1-6, and \"Search v2 — global relocation\")" | "Rounds 1-6"; "Search v2 — global relocation" | Search v2: tag-pool.md:96 "Search v2 — global relocation, Phase 1". Rounds: only mixer-bar-motion.md:269 "Round 5" and :301 "Round 6" are headings; no heading for Rounds 1-4 (mixer-bar-motion.md:329 says Rounds 3-6 are superseded) |
| 33 | src/components/konomi/MixerBar.tsx:337 | "the established pad-then-cancel shadow-clipping fix (see DESIGN_SYSTEM.md)" | "pad-then-cancel shadow-clipping fix" | partial: recommendations.md:104 "…the shadow-clipping fix had to become unconditional too" |
| 34 | src/components/konomi/MixerBar.tsx:449 | "(\"match the rendered distance, not just the token\" — DESIGN_SYSTEM.md)" | "match the rendered distance, not just the token" | no heading matches |
| 35 | src/components/konomi/RatingBadge.tsx:94 | "documented in DESIGN_SYSTEM.md's Z-index scale section" | "Z-index scale" | foundations.md:146 "Z-index scale" |
| 36 | src/components/konomi/RecommendButton.tsx:78 | "(see this file's own DESIGN_SYSTEM.md section" | "RecommendButton's own section" | no heading named for it; nearest mixer-bar.md:337 "Why `RecommendButton` no longer needs `min-h-[92px]`…" |
| 37 | src/components/konomi/RecommendationsBody.tsx:139 | "see DESIGN_SYSTEM.md's own writeup of that exact tradeoff" (set-state-in-effect vs useSyncExternalStore) | none named | no heading matches |
| 38 | src/components/konomi/RecommendationsBody.tsx:605 | "(corners slide on resize). See DESIGN_SYSTEM.md." | none named (dashed border) | foundations.md:194 "Dashed borders: iOS WebKit clips them — accepted, not fixed" |
| 39 | src/components/konomi/ResultCard.tsx:372 | "see DESIGN_SYSTEM.md for the measured values." | none named | working tree now cites recommendations.md |
| 40 | src/components/konomi/ResultCard.tsx:438 | "See DESIGN_SYSTEM.md for the full sizing derivation" | none named | working tree now cites recommendations.md |
| 41 | src/components/konomi/ResultCard.tsx:1006 | "DESIGN_SYSTEM.md's Z-index scale section" | "Z-index scale" | foundations.md:146 |
| 42 | src/components/konomi/ResultCard.tsx:1328 | "DESIGN_SYSTEM.md's \"ResultCard's back face\" section" | "ResultCard's back face" | result-card.md:169 "`ResultCard`'s back face: real description + streaming services…" |
| 43 | src/components/konomi/ResultCard.tsx:1362 | "(see DESIGN_SYSTEM.md's \"Round five\")" | "Round five" | no heading matches; a bold run-in "Round five:" at recommendations.md:148; mixer-bar-motion.md:269 "Round 5" is another topic (live drag) |
| 44 | src/components/konomi/ResultsFilterButton.tsx:163 | "own git history/DESIGN_SYSTEM.md for the live-bisected values" | none named | working tree now cites mixer-bar.md |
| 45 | src/components/konomi/ResultsHeader.tsx:353 | "documented iOS dashed-border clipping (see DESIGN_SYSTEM.md)" | "dashed-border clipping" | foundations.md:194 |
| 46 | src/components/konomi/RollingLabel.tsx:31 | "see DESIGN_SYSTEM.md for the full writeup of" (setTimeout state machine) | none named | (topic) mixer-bar.md:430 |
| 47 | src/components/konomi/RollingLabel.tsx:61 | "and DESIGN_SYSTEM.md for the full incident writeup" | none named | working tree now cites mixer-bar.md; (topic) mixer-bar.md:482/488 |
| 48 | src/components/konomi/RollingLabel.tsx:71 | "rapid-tap repro — see DESIGN_SYSTEM.md" | none named | working tree now cites mixer-bar.md |
| 49 | src/components/konomi/SortSelect.tsx:32 | "match LevelSelector's shape (see DESIGN_SYSTEM.md)" | none named | (topic) tag-pool.md:248 "`SortSelect`: back to a native select…"; mixer-bar.md:416 |
| 50 | src/components/konomi/SortSelect.tsx:41 | "the same restyling approach DESIGN_SYSTEM.md's now-removed note already flagged" | a note it calls "now-removed" | no heading matches (by its own words, the note is gone) |
| 51 | src/components/konomi/TagPoolBody.tsx:227 | "collapsible sections — see DESIGN_SYSTEM.md for why that replaced" | none named | tag-pool.md:21 "Section navigation is a horizontal tab strip, not collapsible sections" |
| 52 | src/components/konomi/TagPoolBody.tsx:406 | "see DESIGN_SYSTEM.md's \"Super-mixer edit mode\" section." | "Super-mixer edit mode" | no heading matches ("super" appears in no heading) |
| 53 | src/components/konomi/TagPoolOverlay.tsx:204 | "see the MixerBar/DESIGN_SYSTEM writeup." | none named | working tree now cites tag-pool.md (Search v2) |
| 54 | src/components/konomi/TagSlot.tsx:125 | "(corners slide on resize). See DESIGN_SYSTEM.md." | none named (dashed border) | foundations.md:194 |
| 55 | src/components/konomi/ThemeSwitcher.tsx:24 | "DESIGN_SYSTEM.md's \"decorative one-offs\" note" | "decorative one-offs" | no heading matches; a bullet at foundations.md:213 under foundations.md:208 |
| 56 | src/components/konomi/ThemeSwitcher.tsx:32 | "documented in DESIGN_SYSTEM.md \"Glyph flipbooks\"" | "Glyph flipbooks" | hover-subtext.md:27 "Glyph flipbooks (`GlyphCycle`)" |
| 57 | src/components/konomi/animationDebugStore.ts:29 | "(see DESIGN_SYSTEM.md \"Timing rework (2026-07-24)\")" | "Timing rework (2026-07-24)" | result-card.md:115 |
| 58 | src/components/konomi/cardAnimTuning.ts:18 | "pre-Motion CSS keyframes this replaced (see DESIGN_SYSTEM.md for that migration)" | none named | (topic) mixer-bar.md:446 |
| 59 | src/components/konomi/tagPoolNavContext.tsx:186 | "DESIGN_SYSTEM.md \"Tag pool search\"" | "Tag pool search" | tag-pool.md:56 "Tag pool search — \"search prunes the nav\" (v1…)" |
| 60 | src/components/konomi/useSupportsHover.ts:20 | "DESIGN_SYSTEM.md's own history on ResultCard's lock/swap hints and on RollingLabel's DOM-swap…" | "ResultCard's lock/swap hints" | hover-subtext.md:49 "`ResultCard`'s lock/swap icon hints are the same idea…" |
| 61 | src/lib/konomi/tagSearch.ts:4 | "see DESIGN_SYSTEM.md \"Tag pool search\"" | "Tag pool search" | tag-pool.md:56 |
| 62 | src/lib/konomi/tagSearch.ts:23 | "(DESIGN_SYSTEM \"Tags render lowercase everywhere\")" | "Tags render lowercase everywhere" | tag-pool.md:149 |
| 63 | src/lib/konomi/themeTransitionTuning.ts:30 | "See DESIGN_SYSTEM.md + SANDBOX_GRADUATIONS.md (REVERTED entry)." | none named | (topic) foundations.md:20 "Theme-switch transition — cross-fade via View Transitions (and why there's no card pop)" |
| 64 | src/lib/konomi/types.ts:31 | "See DESIGN_SYSTEM \"THE IDENTITY CONTRACT\"." | "THE IDENTITY CONTRACT" | app-shell.md:162 |
| 65 | src/lib/konomi/types.ts:163 | "See DESIGN_SYSTEM.md's \"Mixer error system\"" | "Mixer error system" | recommendations.md:184 "Mixer error system, and why there's no live filtering at all" |
| 66 | src/lib/supabase/filmQueries.ts:298 | "(Phase 3b, DESIGN_SYSTEM parking lot)" | "parking lot" | no heading matches; a bold run-in "v2 parking lot" at tag-pool.md:81 |

Section names with no matching heading (9): #9 "WebKit/Safari motion lore", #32 "Rounds 1-4", #34 "match the rendered distance…", #36 RecommendButton's own section, #37, #43 "Round five", #50 "now-removed note", #52 "Super-mixer edit mode", #55 "decorative one-offs", #66 "parking lot". Rows #23 and #26 name an "inventory" no heading holds.

## Check 3: docs/PLAN.md against the repo (16 items)

| item | status | evidence |
|---|---|---|
| R1 Merge wip-2026-10 (Now) | untouched | main..wip = 178 commits, wip..main = 0; Profile branch line still wip (CLAUDE.md:176) |
| R2 Promote as one transaction | untouched | promote-tmdb.ts:294 `.delete()` per table, then inserts at :301/:315/:331; no transaction, begin, rollback or `.rpc(` (grep empty) |
| R3 Token calls | untouched as far as the repo shows | layout.tsx:20-31 still `maximumScale: 1` with "Confirm on-device with the next mobile pass". Dark button text not checked (DESIGN_SYSTEM excluded) |
| R4 Design system drift | not judged | DESIGN_SYSTEM.md excluded and being rewritten now; a new untracked docs/DESIGN-INVENTORY.md appeared |
| R5 Shared gate items | untouched | no `check` script in package.json; ci.yml `runs-on: ubuntu-latest` (unpinned); no format tool in devDependencies; "runbook" appears only at PLAN.md:24 |
| R6 d3 packages and bisect branches | untouched | 6 d3-* deps in package.json, none imported in src (`git grep "from \"d3-"` empty); 6 bisect/* branches local and on origin |
| R7 Tag consolidation | looks done or superseded per the data doc itself; the plan's "Crime the big open one" is stale | DATA_SOURCING.md:2224 Crime DONE; :829-831 0 loose / 0 hold, steps ①–④ done; master.json unassigned = 0 |
| R8 Promote contract's open questions | untouched | DATA_SOURCING.md:2477-2496 still lists all ten as open |
| R9 Lazy People tags | untouched | film/page.tsx:15 `getFilmTags()` ships every tag; :25 comment "the People tags (13k of 15k)" |
| R10 First d3 chart | untouched | no d3 import in src |
| R23 Design system vs kit read | untouched (the list exists) | ~/Projects/claude-kit/docs/runs/2026-12-07-milestone-6/sweep/konomi/gaps.md exists (ls); nothing in the repo marks rows |
| R11 (Parked) trigger: anime outgrows wire budget / one code path wanted | not met as far as visible; size not measured (no build run) | no wire-budget constant in src (`git grep -i budget` → only the card REFLECTION BUDGET) |
| R12 trigger: a second contributor | not met | `git shortlog -sne HEAD` → one person (reelatlas, two emails: 510 + 1) |
| R13 trigger: a second contributor | not met | same |
| R14 trigger: real traffic | cannot tell from the repo | no analytics or error service in deps |
| R15 trigger: first regression a unit test could not have caught | unclear | LEARNINGS has no such entry. The design folder records on-device regressions (e.g. mixer-bar-motion.md:78 "shipped a real regression"), but I did not check their dates against R15's (2026-10-28) |
| R21 / R22 trigger: my pick / my word | not met in the repo | nothing in src or docs; _sandbox not read |

## Check 4: AGENTS.md named blocks (4 findings)

Raw markers at HEAD (`grep -n 'BEGIN\|END' AGENTS.md`): 1 `BEGIN:nextjs-agent-rules`, 5 `END:nextjs-agent-rules`, 7 `BEGIN:webkit-icon-shimmer`, 67 `END:webkit-icon-shimmer`, 69 `BEGIN:animation-and-dataviz-stack`, 125 `END:animation-and-dataviz-stack`. First three lines (`cat -vet`): `<!-- BEGIN:nextjs-agent-rules -->$`, `# This is NOT the Next.js you know$`, `$`, so no BOM and no CR. Every non-blank line sits inside a block; only blank lines 6 and 68 fall outside.

Findings:

| file:line | what it says | what is true | evidence |
|---|---|---|---|
| AGENTS.md:7-67 (webkit-icon-shimmer) | one named block | It holds about 11 distinct rules as prose and bullets under 4 headings, none with its own id. | 21-28 fix: promote the whole row, not individual icons (2); 30-38 scope the promotion to the animation only (1); 40-54 hygiene bullets: whole px, even boxes, uniform icon scale, one token, stroked is fine (5); 56-66 don't over-correct: fractional is fine where listed, no per-frame snapping, no settled-geometry snapping (3). Lines 10-19 are context (symptom, cause), not rules |
| AGENTS.md:69-125 (animation-and-dataviz-stack) | one named block | It holds about 19 distinct rules, none with its own id. | 72-76 the ladder doesn't skip surfacing; escalate only for the named reason (2); 78-94 five rungs (5); 96-105 "Always" bullets: reduced motion in CSS and JS, setTimeout over animationend, constants in *Tuning.ts, transform/opacity and composite cost, the shimmer cross-ref, verify on-device (6); 109-114 d3 structural (3); 116-124 starting defaults (3) |
| AGENTS.md:1-5 (nextjs-agent-rules) | one block | 2 rules in one paragraph (read the guide before coding; heed deprecation notices) | line 4 |
| AGENTS.md:101-104 | "If a layout animation shimmers WebKit strokes, promote the whole moving row…" | This restates the rule at AGENTS.md:21-38 in a second block. | lines 22-38 vs 103-104 |

Observation (not a fault in the file): the copy of AGENTS.md that reaches a session through CLAUDE.md's `@AGENTS.md` import has the HTML comments stripped. The block names are invisible there; the copy in this session's context began "# This is NOT the Next.js you know". So the "named block" ids in CLAUDE.md:51/82/93/131/156 can be resolved only by reading the raw file.

## Check 5: .claude/skills/run-konomi (4 findings)

Files: SKILL.md, driver.mjs, .gitignore ("shots/"), and an ignored shots/ folder with 32 PNGs. The description says when to use it, and the skill has one job (run, drive, screenshot).

Every selector and string resolves in src:
- `not my first rodeo 𓄀`: animeDomain.ts:65, used as aria-label at LevelSelector.tsx:127/192
- Moviegoer, Film buff, Cinephile: filmDomain.ts:171-173
- `Open tag pool` / `Close tag pool`: ResultsHeader.tsx:206
- `Recommend`: RecommendButton.tsx:179
- `Clear results`: ResultsHeader.tsx:390
- `data-result-card` / `data-title`: ResultCard.tsx:325-332
- `lock` / `unlock`: ResultCard.tsx:217
- the four chip strings: RecommendButton.tsx:23-29
- the three match labels: MatchSelector.tsx:14-16
- `konomi:film:tagpool:level`: tagPoolPrefs.ts:22 plus filmDomain.ts:163
- the visible Random is an ActionButton with no aria-label (MixerBar.tsx:434-440); its text is "Random" and `:has-text` matches regardless of case
- playwright-core is in devDependencies, and `npm run dev` exists

| file:line | what it says | what is true | evidence |
|---|---|---|---|
| SKILL.md:120-126 | "## Test — No test suite. Verification here = typecheck + build + driving the app: `npx tsc --noEmit && npm run build`" | A vitest suite exists, and the gate is longer. | package.json `"test": "vitest run"`; 5 *.test.ts files; CLAUDE.md:174 gate |
| SKILL.md:68-69, driver.mjs:63-64 | "Fresh contexts always hit the first-visit onboarding: a level must be picked before the mixer controls exist" | Likely stale: the level defaults to "1" when nothing is stored, and I found no first-visit gate. Not proven, since KonomiApp was not read whole. | tagPoolPrefs.ts:35 `DEFAULT_LEVEL = "1"`, :171 `isLevelKey(stored) ? stored : DEFAULT_LEVEL`; grep for onboard/firstVisit/levelChosen in src → none |
| SKILL.md:16, driver.mjs:5 | "Verified end-to-end 2026-07-24 (macOS)" | No later verification date, though the header and tag pool moved since (search v2, 2026-07-25/26). | dates in SKILL.md:75 "search v2"; tag-pool.md:96-129 |
| SKILL.md:31-60 | bash-only run path (`/tmp`, `seq`, `curl`, `lsof … \| xargs -r kill`) | Nothing for sean-ryzen7 (Windows 11), where the kit says the session may also run. | machine list in the global rules; the commands are POSIX-only |

## Check 6: tests (3 findings)

vitest.config.mts includes `src/**/*.test.ts`, environment node.

| test file | covers |
|---|---|
| src/lib/konomi/catalogWire.test.ts (6 `it`) | catalogWire.ts (pack/unpack catalog and tags, WIRE_VERSION) |
| src/lib/konomi/scoring.test.ts (5) | scoring.ts (scorePool, scoreSeries) |
| src/lib/konomi/tagPool.test.ts (6) | tagPool.ts (sortTags, visiblePoolTagIds), animeDomain.ts and filmDomain.ts through them |
| src/lib/konomi/useKonomi.test.ts (23) | useKonomi.ts (reducer, createInitialState, poolKey), config.ts constants |
| src/lib/supabase/filmQueries.test.ts (3) | filmQueries.ts `adaptFilmRow` only (the client is mocked with `vi.mock("./client")`) |

Pure modules with no test:
- src/lib/konomi/tagSearch.ts (normalizeQuery, matchScore, filterByQuery, bestScore). This is the one real logic gap.
- Data or constant modules, low value to test: domains.ts (registry), domain.ts (types only), poolTuning.ts, themeTransitionTuning.ts, themes.ts, tokens.ts, types.ts, wordmarkPaths.ts.
- src/lib/supabase: filmQueries.ts's pure `buildFilmTags`, `synthValues` and `languageName` are unexported and untested except through adaptFilmRow. queries.ts (anime `getCatalog`, adapter inline with I/O) and client.ts have no tests.

No `.skip`, `.only` or `.todo` (grep empty). No assertion on a tool's text or on anything machine-specific (grep for /Users, process.platform, homedir, snapshots, Date → empty).

| file:line | what it says | what is true | evidence |
|---|---|---|---|
| vitest.config.mts:3-6 | "Unit tests only: the pure modules under src/lib/konomi … Components and the Supabase adapters are not covered here" | The Film adapter is covered. | src/lib/supabase/filmQueries.test.ts tests adaptFilmRow |
| README.md:38-39 | "Unit tests cover the pure modules in `src/lib/konomi` (reducer, scoring, tag pool, domains, wire format)" | Tests also cover src/lib/supabase/filmQueries.ts, and tagSearch.ts in src/lib/konomi is not covered. | test file list above |
| docs/PLAN.md:57 | R19 "vitest over the pure modules in `src/lib/konomi`" | Same as above. This is a Done line, so it is history and low priority. | same |

## Check 7: one fact stated twice that disagrees (6 findings)

| pair | line A | line B | note |
|---|---|---|---|
| gate command | CLAUDE.md:174 "gate: npx tsc --noEmit && npm run lint && npm test && npm run build && node scripts/kit-shape.mjs" | README.md:34 "npx tsc --noEmit && npm run lint && npm test && npm run build"; ci.yml:5-6 comment, same; PLAN.md:53 R0 "the gate is types, lint, unit tests and build"; run-konomi SKILL.md:125 "npx tsc --noEmit && npm run build" | the README, the CI and the skill lack kit-shape, and the skill also lacks lint and tests |
| branch rule | CLAUDE.md:176 "branch: wip-2026-10 until Sean merges"; PLAN.md:15 | README.md:72-73 "Work lands on `main` after the local gates." | |
| test suite | package.json `"test": "vitest run"`; README.md:37-39 | run-konomi SKILL.md:122 "No test suite." | |
| test coverage scope | vitest.config.mts:3-6, README.md:38-39, PLAN.md:57 ("src/lib/konomi" only) | src/lib/supabase/filmQueries.test.ts exists | |
| tag consolidation state | CLAUDE.md:120-125 and PLAN.md:26 (R7) "Crime the big open one" | DATA_SOURCING.md:2224 "Crime & Justice — DONE"; :829-831 "0 loose / 0 hold" | |
| film tag pool shape | CLAUDE.md:116 "11 sections" | DATA_SOURCING.md:836 "4 pillars / 34 sections" | |

Agree, no finding:
- Production URL: README.md:10 and LEARNINGS.md:60 both say https://www.konomimix.com.
- Skill list: CLAUDE.md:168-171 matches ~/.claude/skills, and .claude/skills holds only run-konomi.
- The server-side recommend story: README:76-81, proposal :3, and PLAN R9/R11/R16.
- "Named blocks": LEARNINGS:28/48 match AGENTS markers.

Also in CI (likely, unverified):

| file:line | what it says | what is true | evidence |
|---|---|---|---|
| .github/workflows/ci.yml:9-10 with :35-38 | "without them it is skipped and the rest still runs"; build step `if: ${{ env.NEXT_PUBLIC_SUPABASE_URL != '' }}` with that env set at step level from secrets | Likely the build step is always skipped, because a step's own `env:` is not visible to its own `if:` in GitHub Actions. Unverified: I made no network call and recalled this from memory. | ci.yml:35-38 |

## Check 8: .gitignore (1 finding)

| file:line | what it says | what is true | evidence |
|---|---|---|---|
| .gitignore:34 | `.env*` (no `!.env.example`) | .env.example is tracked, so it is safe today. But the pattern ignores any new or recreated example file without a sound (kit rule K26: `.env`, `.env.*`, `!.env.example`). | `git ls-files \| grep .env` → .env.example |

Covered:
- `/_sandbox/` (:44)
- `/.next/` (:17)
- `*.tsbuildinfo` (:40)
- `delta-report.html` (:48)

Tracked files matching `tsbuildinfo|\.env|delta-report`:
- .env.example (intended)
- scripts/delta-report-tmdb.ts (the script, intended)

No tsbuildinfo is tracked. `git check-ignore -v` confirms .env.local, tsconfig.tsbuildinfo, _sandbox and .next are ignored.

## Confidence

Read whole:
- README.md, CLAUDE.md, AGENTS.md (HEAD text), SANDBOX_GRADUATIONS.md, docs/PLAN.md, docs/LEARNINGS.md, docs/proposals/EXPERIMENTS.md, docs/proposals/server-side-recommend.md
- .claude/skills/run-konomi/SKILL.md, driver.mjs and .gitignore
- .env.example, package.json, .gitignore, vitest.config.mts, .github/workflows/ci.yml
- the import and describe lines of all five test files

Sampled:
- DATA_SOURCING.md (2,508 lines). Read: lines 1-22, 358-388, 829-870, 890-935, 2214-2240, 2260-2275, 2377-2410, 2468-2508 and every heading. Checked: every path, migration number and table name by grep.
- docs/audits/SIZING_AUDIT.md: head, plus every backticked identifier checked by grep. The numbers were not checked.
- src: only lines at citation sites and selector sites.
- DESIGN_SYSTEM/: only `##` and `###` headings plus targeted greps. Its body was not reviewed, per the brief.

Not read: `_sandbox/` (so the sandbox paths in PLAN R21/R22 and EXPERIMENTS are unchecked), DESIGN_SYSTEM.md, KonomiApp.tsx whole (the onboarding claim in check 5 stays "likely"). GitHub Actions behavior (check 7, CI) is unverified. The tree was being edited during the read. Section matches in check 2 are to the folder as it stood at 04:23-04:30.
