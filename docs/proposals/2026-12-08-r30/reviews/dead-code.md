# Dead code and stale bits: candidates (konomi, branch wip-2026-10)

Read-only review, 2026-12-08. Every row is a candidate, not a verdict. "Code refs" means references outside comments: the scans stripped `//`, `/* */` and `{/* */}` comments from src/ and scripts/ before counting (scripts in the scratchpad `work/` folder: exports2.py, graph.py, props2.py, css.py, stale.py). "Branch" = `git diff --name-status main...HEAD -- <file>` (A = added on this branch, M = modified).

Note: while this review ran, another process edited 32 tracked files in the working tree (about 04:27). `git --no-optional-locks diff -U0 -- src` shows the src changes are comment-only: pointers from `DESIGN_SYSTEM.md` to `DESIGN_SYSTEM/<part>.md`, plus one removed comment line. No code finding below depends on them. A line number may be off by one or two where one of those comments changed.

## 1. Unused exports

### 1a. Exported, with no code reference anywhere except its own definition (or only a dead chain)

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/components/konomi/tagPoolPrefs.ts:108 | `clampPoolPanelHeight` | code refs: definition only (`grep -rn "clampPoolPanelHeight(" src` minus comments = its own line). On main, MixerBar.tsx used it (`git grep -lw clampPoolPanelHeight main -- src` → MixerBar.tsx, tagPoolPrefs.ts) | Branch M. Its caller went in 31e434c (2026-07-26) "feat(search): v2 Phase 3 — MixerBar edit-mode machinery deleted". Records describe it as live: "`clampPoolPanelHeight` (used directly in `MixerBar`'s render body…)" DESIGN_SYSTEM/mixer-bar.md:186. They do not say it was retired, so the records are stale. |
| src/components/konomi/tagPoolPrefs.ts:150 | `usePoolPanelMaxHeight` (with private `getPoolPanelMaxHeightSnapshot`, :123) | code refs: definition only. On main: MixerBar.tsx | Same as above (31e434c). DESIGN_SYSTEM/mixer-bar.md:208 still describes it: "`poolPanelMaxHeight` (`usePoolPanelMaxHeight`, `tagPoolPrefs.ts`) is a `useSyncExternalStore` hook…". Records are stale. |
| src/components/konomi/tagPoolPrefs.ts:68 | `EDIT_MODE_FIXED_ROWS_HEIGHT` | code refs: definition only | Branch M. DESIGN_SYSTEM/mixer-bar.md:190 describes its use ("viewport height − EDIT_MODE_FIXED_ROWS_HEIGHT") for the deleted MixerBar edit mode. Records are stale. |
| src/components/konomi/tagPoolPrefs.ts:37 | `POOL_HEIGHT_MIN` | code refs: 2, both in this file (definition, and :109 inside dead `clampPoolPanelHeight`) | Same chain. Records are silent apart from the stale mixer-bar.md mentions. |
| src/components/konomi/tagPoolPrefs.ts:75 | `EDIT_MODE_TOP_BUFFER_RATIO` | code refs: 2 (definition, and :124 inside dead `getPoolPanelMaxHeightSnapshot`) | Records are silent (0 hits in the records). |
| src/components/konomi/icons.tsx:240 | `ArrowUpHalfIcon` | code refs: definition only. On main: MixerBar.tsx | Branch M; its use went in 31e434c. DESIGN_SYSTEM/tag-pool.md:121: "The up variants remain for any future bottom-anchored surface." **Records say kept.** |
| src/components/konomi/icons.tsx:350 | `CheckIcon` | code refs: definition only. On main: MixerBar.tsx, RecommendationsBody.tsx | Branch M. `git log -S'<CheckIcon'` → 31e434c. Records are silent (DESIGN_SYSTEM/mixer-bar-motion.md:151 only mentions its size, historically). |
| src/components/konomi/cardAnimTuning.ts:11, 12, 13 | `CARD_ANIM_DURATION_MS`, `CARD_ANIM_STAGGER_MS`, `CARD_ANIM_DISTANCE_PX` | code refs: definition only, each. On main, RecommendationsBody.tsx imported `CARD_ANIM_DURATION_MS` | Branch M. **Records say kept:** "While that panel is mounted, the LIVE source is animationDebugStore's defaults — keep these mirrors in sync with it." (cardAnimTuning.ts:9-10). The live values are animationDebugStore.ts:167 (`cardDurationMs: 600`). |
| src/components/konomi/cardAnimTuning.ts:20, 21 | `CARD_ANIM_EASE_IN`, `CARD_ANIM_EASE_OUT` | code refs: definition only | As above. The comment says "ResultCard.tsx feeds these straight to Motion's `ease`" but ResultCard reads `animationDebug.cardEaseIn` (ResultCard.tsx:319). See check 7. |
| src/components/konomi/cardAnimTuning.ts:31 | `CARD_ANIM_STAGGER_STEP_MS` | code refs: definition only | **Records say kept:** "getSteppedStaggerMs and this constant stay as the one-number seam to bring scaling back" (cardAnimTuning.ts:28-30). Also DESIGN_SYSTEM/result-card.md:60. |
| src/components/konomi/cardAnimTuning.ts:43, 44 | `CARD_SLIDE_DURATION_MS`, `CARD_CLEAR_SLIDE_DURATION_MS` | code refs: definition only; not on main | Branch M (added on this branch, 39991ad 2026-07-24 "animation timing rework"). Records are silent (0 hits); the comment at :36-41 documents the values only. |
| src/components/konomi/RollingLabel.tsx:85 | `ROLL_DURATION_MS` | code refs: definition only. animationDebugStore.ts:165 hardcodes `rollDurationMs: 120`, and that file imports only react (:3) | Branch M. Its own comment (:82-84) says it "only still exists as ANIMATION_DEBUG_DEFAULTS' own source of truth (animationDebugStore.ts)". That is untrue in code, so it is a stale keep. DESIGN_SYSTEM/mixer-bar.md:426-436 mentions it historically. |
| src/lib/supabase/filmQueries.ts:322 | `getFilmCatalog` | code refs: definition only, in src/ and scripts/ | Branch A (7a8ec48 2026-10-28). **Records say kept:** "No longer on the page's path (see getFilmTags); kept for scripts and for the server-vs-client scoring cross-check." (filmQueries.ts:319-321). No script calls it (grep of scripts/ = 0). |

Exports of the three unimported files (AnimationDebugPanel, TitleWithSubtitle, the 10 consts of tokens.ts) are in check 2.

### 1b. Exported but used only inside its own file (the `export` keyword is unneeded; low value)

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/components/konomi/ActionButton.tsx:1 | type `ActionButtonVariant` | 0 refs in other files; 2 in its own file | Branch M; records are silent |
| src/components/konomi/SectionTabStrip.tsx:6 | type `SectionTabItem` | 0 outside; 2 in its own file | Branch M; records are silent |
| src/components/konomi/tagPoolNavContext.tsx:37, 42, 52, 54, 58, 64 | `SubSearch`, `SectionSearch`, `subKey`, `VisibleSection`, `VisibleSub`, `TagPoolNav` | 0 outside each; 2-4 in its own file | Branch A (350cfa2, 88ce644); records are silent |
| src/lib/konomi/catalogWire.ts:29, 65 | types `WireSeries`, `WireTag` | 0 outside; 3-4 in its own file | Branch A (928f403, 7a8ec48); records are silent |
| src/lib/konomi/domain.ts:12, 14, 49 | types `SideKey`, `TagSubsection`, `LevelOption` | 0 outside; 2 in its own file each | Branch A; records are silent |

Excluded as Next.js conventions: the default exports of layout.tsx, loading.tsx, error.tsx, global-error.tsx, anime/page.tsx and film/page.tsx; `metadata`; route.ts `GET`.

## 2. Unused files (nothing imports them; not a route, convention file or test)

Method: an import graph from the entries (app convention files, tests, scripts/, globals.css), with comments stripped (graph.py). Unreachable = the three below. Test-only reachable: `src/lib/konomi/__fixtures__/catalog.ts` (expected).

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/components/konomi/AnimationDebugPanel.tsx:73 | the whole component | 0 code importers. The only mentions are the comment at KonomiApp.tsx:575-579. On main it was mounted (git grep main: KonomiApp.tsx and 5 others) | Branch M (6a6c8dc). **Records say kept:** "AnimationDebugPanel unmounted again … File + store left intact, same as the first tuning era: re-add the import and `<AnimationDebugPanel />` here to retune live." (KonomiApp.tsx:575-579). Documented at DESIGN_SYSTEM/mixer-bar-motion.md:199. Its store (animationDebugStore.ts) is live: 7 importers. |
| src/components/konomi/TitleWithSubtitle.tsx:20 | the whole component | 0 code importers on this branch. On main ResultsHeader.tsx imports it. `git log -S'<TitleWithSubtitle'` → 42c06e9 "drop header title" | Not changed on this branch (no diff vs main). Its last commit is 2cd62f3 (2026-07-06). The records mention it only historically: DESIGN_SYSTEM/app-shell.md:21. The records are silent on keeping it. |
| src/lib/konomi/tokens.ts:5-91 | 10 consts: `FONTS`, `FONT_WEIGHTS`, `LEADING`, `TRACKING`, `TYPE_SCALE`, `SPACE`, `BORDERS`, `CONTROL_H`, `RADII`, `ELEVATION` | 0 importers here and on main (`git grep -l 'konomi/tokens' main -- src` → globals.css comment only). Each const has 1 hit (its definition) | Branch M (769ba98 and earlier). **Records say kept on purpose** as a source of truth: tokens.ts:1-3 "Single source of truth for non-color design tokens. Mirrored as CSS custom properties … keep both in sync". Also CLAUDE.md ("Token sources of truth are `src/lib/konomi/tokens.ts`…") and docs/PLAN.md:23 (R4 "Done when: its values match `src/lib/konomi/tokens.ts`…"). The owner's call: it is a documentation mirror that no code reads. |

## 3. Unused props and variants (src/components/konomi)

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/components/konomi/ActionButton.tsx:25 | prop `shadow` (default `true`) | 24 `<ActionButton` sites; none passes `shadow` (`grep -rn "shadow={false}" src` → comments only, ActionButton.tsx:20, :132). Also none on main | Branch M. The comment at :19-23 says header-row buttons "pass shadow={false}". `git log -S'shadow={false}'` → 7d88d42 "batch 6 — the header treatment (variant=header…)" took the callers. Records are silent on keeping it. |
| src/components/konomi/ActionButton.tsx:1, :111 | variant `"inverted"` | 0 callers use it (`grep -rn '"inverted"' src` → the type and the class map only). On main: ResultsHeader.tsx:251 `variant="inverted"` | Branch M. **Records say retired:** "Header treatment (was variant="inverted" …" (ResultsHeader.tsx:382). |
| src/components/konomi/FilterControls.tsx:25-26, :58 | variant `layout="inline"` and prop `className` | 1 caller, ResultsFilterButton.tsx:204 `<FilterControls onLevelChange={onLevelChange} />`. On main, RecommendationsBody.tsx:667 passed `layout="inline" className=…` | Branch M; that caller was removed (`git log -S'<FilterControls'` on RecommendationsBody → 88ce644). The comment at :16-30 still says it is "Shared by BOTH the ResultsFilterButton popover and the empty-state box". The records are stale on this. |
| src/components/konomi/IconButton.tsx:68 | `shadow` value `"elev-1"` | callers pass `shadow="elev-2"` ×3 and boolean `shadow={arrowShadow}` (ScrollFadeArea.tsx:819, 861). `grep -rn '"elev-1"' src` → only the type | Branch M; records are silent |
| src/components/konomi/RollingLabel.tsx:14 | prop `className` | 3 callers (SortSelect.tsx:83, LevelSelector.tsx:154, MatchSelector.tsx:173); none passes it. Same on main | Branch M, unused on main too; records are silent |
| src/components/konomi/ScrollFadeArea.tsx:144 | prop `arrowVerticalOffsetPx` (default 0) | 6 callers, none passes it; none on main | Branch M; records are silent |
| src/components/konomi/ScrollFadeArea.tsx:168 | prop `disableWrapperPointerEvents` (default false) | 6 callers, none passes it; none on main either | **Records say removed (from its caller):** "disableWrapperPointerEvents was removed from the prop above" (RecommendationsBody.tsx:887-888). The definition and its 3 uses (:567, :729, :758) remain. |
| src/components/konomi/TagCountBadge.tsx:207, 208 | props `bordered`, `shadow` (both default true) | 1 caller, ResultCard.tsx:1209 `<TagCountBadge label=… perfect=… tiltDeg={-5} />`; none on main | Branch M. The comment at :203-206 frames the defaults as a deliberate back-compat shape; records are silent |
| src/components/konomi/TagScrollArea.tsx:33 | prop `fadeSize` (default 4) | 1 caller, ResultCard.tsx:1175-1182, does not pass it (the `fadeSize={4}` at TagPoolBody.tsx:426 is a ScrollFadeArea prop) | Branch M; records are silent |

Scanner false positives I checked and dropped: `GripIcon.dragging` (passed at TagPoolOverlay.tsx:381), the TagPoolBody props (all passed at TagPoolOverlay.tsx:300-356), and `children` props.

## 4. Unused CSS in src/app/globals.css

All custom classes (including compound ones), all 8 `@keyframes`, and every custom property were checked. There are no `@utility` blocks. All keyframes are used: `kono-spin` through `animate-[kono-spin_20s_linear_infinite]` (RecommendButton.tsx:110, :125), and the others through CSS classes that code uses.

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/app/globals.css:963, :966 (comments :937-959) | `.mixbar-controls-row.is-animating` and `.is-animating.is-expanding` | the only code use of the row class, MixerBar.tsx:323 `className="mixbar-controls-row flex …"`, never adds `is-animating`/`is-expanding`: grep of src/ code = 0. On main MixerBar.tsx:2934 toggled them | Branch M; the toggle went in 31e434c. AGENTS.md (`webkit-icon-shimmer`) and these CSS comments ("toggled by MixerBar for the open/close/snap/drag animation only") still describe it as live. The records name it as the shimmer fix, not as retired, so they are stale. The base `.mixbar-controls-row` transition (:960) still applies. |
| src/app/globals.css:56 | `--weight-bold` | `var(--weight-bold` hits: 0; JS sets: 0 | Present on main too; records are silent (tokens.ts:12 mirrors it as `bold: 700`) |
| src/app/globals.css:57 | `--weight-black` | 0 / 0 | Same as above (tokens.ts:13) |
| src/app/globals.css:64 | `--tracking-md` | 0 / 0 | Present on main; records are silent |
| src/app/globals.css:67 | `--tracking-2xl` | 0 / 0 | Present on main; records are silent |
| src/app/globals.css:77 | `--space-huge` | 0 / 0 | Present on main. The records describe a past use: "switched from padding-establishes-height (`py-[var(--space-huge)]` …) to a `min-height`" (DESIGN_SYSTEM/recommendations.md:21). |
| src/app/globals.css:78 | `--space-page` | 0 / 0 | Present on main; records are silent |
| src/app/globals.css:128 | `--z-sticky` | 0 / 0 | Present on main. DESIGN_SYSTEM/app-shell.md:39 describes `z-[var(--z-sticky)]` as in use; the code no longer has it. Records are stale. |
| src/app/globals.css:146 | `--radius-none` | 0 / 0 | Present on main; records are silent (tokens.ts:79 mirrors `none: "0"`) |

Comment-only mentions of removed classes (not rules): `html.mixbar-panel-scroll-locked` (:602 "Removed") and `html.theme-switching` (:1069 "the earlier … approach"). Both are history notes, not dead rules.

## 5. Unused dependencies

| file:line | what | evidence | experiment? |
|---|---|---|---|
| package.json | d3-array, d3-force, d3-hierarchy, d3-scale, d3-scale-chromatic, d3-shape, and their six `@types/d3-*` | import lines in src/ and scripts/: 0 for each of the six packages (`grep -rn "from \"d3-…\"" src scripts`); bare `"d3"` imports: 0; the package names appear nowhere in src/ or scripts/ | The owner's open call, not judged: "R6 d3 packages and bisect branches: whether the d3 packages … stay is my call" (docs/PLAN.md:25); R10 "The first d3 chart" (docs/PLAN.md:34). Not branch-only: package.json differs from main only in scripts, @types/node, playwright-core and vitest. |

No other candidates. Each remaining package has a user: @supabase/supabase-js (5 imports), motion (4), next (6), react (33), vitest (6), and playwright-core (scripts/audit-controls.mjs:28). react-dom is Next's peer. @tailwindcss/postcss is in postcss.config.mjs:3, tailwindcss in globals.css:1, eslint and eslint-config-next in eslint.config.mjs, tsx in the package.json scripts, and typescript and @types/node in the gate's `tsc`.

## 6. TODO / FIXME / XXX / HACK

| file:line | what | evidence | experiment? |
|---|---|---|---|
| (none) | none | `grep -rnE 'TODO\|FIXME\|XXX\|HACK' src scripts` → 0 lines | n/a |

## 7. Comments naming things that no longer exist (sampled)

Sample: the 15 largest component files and all of src/lib/konomi. stale.py listed names in comments that are absent from code; I kept only the ones written as present-tense claims, not history notes ("the old…", "retired…", "previously…").

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/components/konomi/cardAnimTuning.ts:14-19 | says "ResultCard.tsx feeds these straight to Motion's `ease`" | ResultCard uses CSS keyframe classes: ResultCard.tsx:302 "Enter/exit are plain CSS keyframes", :312 `animate-card-exit`/`animate-card-enter`, :319 `namedEaseToCss(… animationDebug.cardEaseIn …)`. Nothing imports `CARD_ANIM_EASE_*` | n/a |
| src/components/konomi/RollingLabel.tsx:76-84 | says `ROLL_DURATION_MS` is "ANIMATION_DEBUG_DEFAULTS' own source of truth (animationDebugStore.ts)" | animationDebugStore.ts:165 is the literal `rollDurationMs: 120`; there is no import (:3) | n/a |
| src/components/konomi/ResultCard.tsx:52 (and useKonomi.ts:73) | `newTitles` | the state field is `newIds` (useKonomi.ts:78); `newTitles` has 0 code hits | renamed in the identity phases (75f37d8) |
| src/components/konomi/ResultsHeader.tsx:28 | `prevResultTitles` | the code has `prevResultIds` (KonomiApp.tsx:693); 0 code hits for the old name | n/a |
| src/components/konomi/RecommendationsBody.tsx:136 | "tagPoolPrefs.ts already established for usePoolPanelHeight/useDefaultPoolPanelHeight" | neither exists; tagPoolPrefs exports `usePoolPanelHeightFraction` (:250) | n/a |
| src/components/konomi/RecommendationsBody.tsx:1032 | "see getEffectiveStaggerMs's own comment" | deleted: cardAnimTuning.ts:25 "(getEffectiveStaggerMs, removed)" | n/a |
| src/components/konomi/TagPoolOverlay.tsx:208 | "same idiom as MixerBar's onCloseEditModeRef" | 0 hits in MixerBar.tsx (edit mode deleted, 31e434c) | n/a |
| src/components/konomi/TagPoolBody.tsx:17-49 | prop docs name MixerBar as the caller ("MixerBar's resize-handle-driven height", "Mirrors MixerBar's own editMode", "MixerBar always passes one today") | the only caller is TagPoolOverlay.tsx:300 | n/a |
| src/components/konomi/tagPoolPrefs.ts:25-31, 38-67, 98-150 | describe MixerBar multiplying, clamping and measuring the pool height in edit mode | MixerBar has no pool-height code now (grep `poolPanelMax\|PoolPanelHeight` in MixerBar = 0); TagPoolOverlay.tsx:139-198 owns it | n/a |
| src/components/konomi/icons.tsx:224 | `poolPanelMaxHeight` ceiling | 0 code hits | n/a |
| src/components/konomi/FilterControls.tsx:16-30 | "Shared by BOTH the ResultsFilterButton popover and the empty-state box" | one caller (ResultsFilterButton.tsx:204) | n/a |
| src/components/konomi/ActionButton.tsx:19-23 | "any button rendered there passes shadow={false}" | 0 callers pass it | n/a |
| src/components/konomi/ResultCard.tsx:127-129 | "a temporary tuning aid, remove once settled. Defaults to cardAnimTuning.ts's own original values" | the store's own defaults are the live values (animationDebugStore.ts:165-167); KonomiApp.tsx:575-579 says the panel is unmounted with its file and store kept | n/a |
| src/lib/konomi/animeDomain.ts:36-37 | "storageKey … untouched" | the field is `storagePrefix` (domain.ts:70); 0 code hits for `storageKey`. Low confidence: may mean the concept | n/a |

Not reported: historical names framed as history (KonomiApp.tsx:118 "retired `activeTab`", SectionTabStrip.tsx:225 "the old CollapsibleSection", TagPoolBody.tsx:269 "the old TABS_HEIGHT", LevelSelector.tsx:35-36 "previously…"). Also the wire-format field labels in catalogWire.ts (`urlIndex`, `prefixIndex`, `categoryIndex` describe tuple slots), and shorthand names for existing `MASTHEAD_*` constants at KonomiApp.tsx:51-54.

## 8. Suppressions

| file:line | what | evidence | experiment? |
|---|---|---|---|
| src/components/konomi/ResultCard.tsx:691 | `eslint-disable-next-line @next/next/no-img-element` | reason inline: "needs width:100%/height:auto (natural scale), which next/image's fill mode can't do" | n/a |
| src/components/konomi/ResultCard.tsx:706 | same rule | reason inline: "see comment above" | n/a |
| src/components/konomi/ResultCard.tsx:1252 | same rule | reason inline: "plain <img>, blurred well past next/image's own optimized sizes mattering, sharing the sharp cover's cached URL" | n/a |
| src/components/konomi/useSupportsHover.ts:25 | `eslint-disable-next-line react-hooks/set-state-in-effect` | no reason on the line; the file comment (:1-21) explains the hook's purpose, not the suppression. RecommendationsBody.tsx:136-138 names `useSyncExternalStore` as this repo's fix for the same lint rule | n/a |
| src/components/konomi/ScrollFadeArea.tsx:400 | `react-hooks/exhaustive-deps` | no inline reason; the preceding comment covers the ResizeObserver resync | n/a |
| src/components/konomi/ScrollFadeArea.tsx:422 | `react-hooks/exhaustive-deps` | no inline reason | n/a |
| src/components/konomi/ScrollFadeArea.tsx:439 | `react-hooks/exhaustive-deps` | no inline reason | n/a |
| src/components/konomi/RecommendationsBody.tsx:340 | `react-hooks/exhaustive-deps` | reason inline: "duration captured at window start is fine; only postClearSlide should re-fire this" | n/a |
| src/components/konomi/RecommendationsBody.tsx:411 | `react-hooks/exhaustive-deps` | reason inline: "only re-fires on exitingIds itself changing, see comment above" | n/a |

Zero `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `.skip(`, `.only(` and `it.todo` (same grep).

## 9. Root-level and stray files

| file:line | what | evidence | experiment? |
|---|---|---|---|
| /delta-report.html | 48 KB, dated 2026-07-23 | untracked; ignored by `.gitignore:47 delta-report.html`; written by scripts/delta-report-tmdb.ts:144-145 (`npm run delta:tmdb`) | the .gitignore comment says "generated per-pull review page … the report is not [committed]". Stale local output; regenerable |
| /tsconfig.tsbuildinfo | 150 KB | untracked; ignored by `.gitignore:40 *.tsbuildinfo`; written by `tsc` (tsconfig.json:15 `"incremental": true`, the gate's `npx tsc --noEmit`) | a build cache. Harmless; it regenerates |
| /next-env.d.ts | | untracked; ignored by `.gitignore:41`; generated by Next | needed; not a leftover |
| /.DS_Store | | untracked; ignored by `.gitignore:24` | Finder file; harmless |
| /.cursor/rules/ | an empty directory (2026-07-12) | untracked; not ignored (git does not see empty dirs); `ls -la .cursor/rules` → empty | records are silent. Likely a leftover from Cursor setup |
| /supabase/.temp/ | | untracked; ignored by `.gitignore:50`; Supabase CLI link state | needed locally |
| tag-rules/crime.json, genre-synonyms.json, love-relationships.json, society-politics.json, subgenre-fantasy.json, snapshots/* | tracked | 0 references in src/ or scripts/ (`grep -rln <name> src scripts`) | **Records say kept** as consolidation ledgers: e.g. DATA_SOURCING.md:2224 "`tag-rules/crime.json`", :1979 "Restore point if needed: `tag-rules/snapshots/master-2026-07-21-sweep8-checkpoint.json`". Last commit 49ef3b4 |
| scripts/* (6 files) | | all referenced: import-anilist, import-tmdb, promote-tmdb and delta-report-tmdb by package.json scripts; kit-shape.mjs by the gate (CLAUDE.md Profile); audit-controls.mjs by CLAUDE.md "node scripts/audit-controls.mjs" | none stray |

## Confidence

Checked exhaustively:
- **Check 1:** every `export` declaration and `export {}` in src/ and scripts/ (exports2.py), with comments stripped, across src/, scripts/ and the four config files.
- **Check 2:** a full import graph with reachability from the entry points.
- **Check 4:** every class selector, keyframes and custom property in globals.css, with comments stripped.
- **Check 5:** every package.json dependency.
- **Checks 6 and 8:** a full grep of src/ and scripts/.
- **Check 9:** the root listing and `git ls-files`.

Exhaustive with caveats:
- **Check 3:** the props scan is regex-based JSX parsing (props2.py). It covers the named `*Props` interfaces and types in src/components/konomi/*.tsx. Every reported row was confirmed by hand-grepping the callers. Inline prop types (e.g. `{ a }: { a: T }`) and props passed only through spreads were not scanned. Variants were checked by hand only for ActionButton (`variant`) and IconButton (`size`, `border`, `shadow`, `backgroundColor`). TagChip, SectionTabStrip and the other components' unions were not.
- **Check 1:** a name used only through a dynamic key or string would read as unused; I saw no sign of that pattern.

Sampled:
- **Check 7:** only the 15 largest components and src/lib/konomi. The automated pass flags only names with no code hit, so a comment that names an existing thing but describes it wrongly is caught only where I read it by hand (cardAnimTuning, RollingLabel, TagPoolBody, tagPoolPrefs, FilterControls, ActionButton).

Experiment column:
- The record greps covered SANDBOX_GRADUATIONS.md, docs/proposals/EXPERIMENTS.md, docs/PLAN.md, DESIGN_SYSTEM/*.md, and code comments beside each thing.
- DESIGN_SYSTEM.md (root) was not used as a record. It is being rewritten in the working tree during this review (git diff: -2236 lines).
- "On main" checks use `git grep -w` on the main ref, which counts comments as well as code.

Most candidates are fallout of one commit, 31e434c (2026-07-26, "MixerBar edit-mode machinery deleted"). It left the pool-height clamp chain in tagPoolPrefs.ts, ArrowUpHalfIcon, CheckIcon, the `.is-animating` CSS, and the MixerBar-centered comments. DESIGN_SYSTEM/mixer-bar.md and AGENTS.md still describe those as live.
