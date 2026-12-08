# konomi level with the kit (claude-kit R30), 2026-12-08

One pass on sean-m1 while I slept, on `wip-2026-10`, by a session the kit's session started. Docs, upkeep and
mechanical tidying only: `main` was not touched, no data was written, nothing outside git was deleted.

- **Depth:** full (the repo's first tidy on record; a 703,688-byte doc to split).
- **Lineup:** the session planned, wrote and verified; eight workers each read one part of the design history and
  drafted its rules against the code; two workers reviewed read-only (dead code; docs, the driver skill, tests).
  About 1.07 million agent tokens, ten runs, none rerun.
- **The brief:** `~/Projects/claude-kit/docs/runs/2026-12-08-r30/brief.md`.
- **Beside this record,** in `docs/proposals/2026-12-08-r30/`: the split's script, the workers' rule drafts as they wrote them (`rules-drafts/`), and the two reviews with every candidate and its evidence (`reviews/`). They are a night's working files: read against the code before anything leans on them.

## What was done

| piece | commit |
|---|---|
| The design doc is rules and reasons: 703,688 bytes to 20,919 at that commit, 21,182 at the close (its rule: 24,000). The old text stands word for word in ten parts under `DESIGN_SYSTEM/`. 66 citations read; 51 lines in 31 files re-pointed to the part that holds their section | `3a4e358` |
| The inventory written by the kit's script (`docs/DESIGN-INVENTORY.md`, 58 parts) and a `parts:` line in the Profile | `3a4e358` |
| `CLAUDE.md` from 10,953 to 10,434 bytes at that commit, 10,535 at the close with its "Pick up here" written (the state home): two paragraphs on reading the data doc moved word for word to `DATA_SOURCING.md` ▸ "How to read this doc" (20 lines, each found there by a script) | `3a4e358` |
| Dead code removed: the pool-height chain in `tagPoolPrefs.ts` (five exports and a helper, 174 lines) that 31e434c left when it deleted MixerBar's edit mode. Eleven comments brought up to the code's names | `57e803f` |
| A unit test for `tagSearch.ts`, the one pure module with none (8 cases; the suite is 51) | `4ebde1e` |
| Stale doc lines: README (the gate, the tests line, where work lands), the driver skill's Test section, the data doc's current checkpoint, `.gitignore`'s env pattern (kit K26) | `fdfc00b` |
| The lessons check-in, the roadmap (R4, R7, R23 read; R24 to R27 logged), the driver skill's onboarding note after a headless run, the data doc's Files table, the audit script's variant list, this record | this record's commit |
| The log's `Audited:` and `Tidied:` marks | the two commits after it, each alone |

**The split, proven.** `python3 -I docs/proposals/2026-12-08-r30/design-doc-split.py prove` reads the old doc from
git at `fee6b67` and holds three things: the parts' line ranges cover lines 2 to 2,195 once each; each part's body
is byte for byte those lines; line 1, the title, is the new doc's line 1. It prints
`held word for word: 2195 of 2195 lines (2194 in 10 parts, 1 in DESIGN_SYSTEM.md)` and `ok`.

**The parts** (kit readme E21: the file keeps its name, its sections stand in the folder named as it is):
`foundations`, `hover-subtext`, `tag-pool`, `app-shell`, `recommendations`, `mixer-bar`, `mixer-bar-motion`,
`result-card`, `motion-and-dataviz`, `sizing-and-header`. The doc's last table maps every old heading to its part.

**The design system's step** (kit frontend F107). It stood at the second step with the first not finished:

- Foundations: tokens named by role, yes (125 names: 28 color, 47 type, 18 spacing, 13 size, 4 radius, 7 shadow,
  4 layer, 1 other); named text styles, two (`.text-label`, `.text-hint`); a guard on raw values, none.
- Second step: named parts, yes; the inventory, written tonight; the doc, under its number tonight.
- Third step (three themes stand): no theme test, no gallery.
- Nothing was named tonight. A named text style here means moving type utilities out of about 30 component class
  lists on a branch that holds my experiments; it is R24, with the rule that a size or weight that would change
  comes to me first.

## My calls

1. **The index of `AGENTS.md`'s three blocks: four headlines, the wording mine.**
   - What it is: the kit's tool reads 21 of that file's rules (its list items) and none by an id; five more are
     prose (below). The kit's shape for a file of long blocks is an index: one bullet a block, with an id.
   - Where: `AGENTS.md`; the ids would be `KN1` to `KN4` (kit `scripts/id-prefixes.txt`).
   - The four, as drafted:
     - `KN1` Read this version's Next.js guide in `node_modules/next/dist/docs/` before writing Next.js code, and heed its deprecation notices. (block `nextjs-agent-rules`; applies when Next.js code is written)
     - `KN2` Stroked icons that shimmer in WebKit while their container animates are fixed by promoting the whole moving row to its own layer, only while it animates; whole-pixel geometry is hygiene, not the cure. (block `webkit-icon-shimmer`; applies when icons sit in a container whose layout animates, or a size is authored)
     - `KN3` An animation takes the cheapest of the five rungs that fits, and the choice between Motion and the standard alternative is said before it is built. (block `animation-and-dataviz-stack`; applies when an animation is written or changed)
     - `KN4` In a chart d3 does the math, React renders the DOM and Motion animates it; `d3-selection`, `d3-transition` and the `d3` monolith are never used. (the same block ▸ "Data viz (d3)"; applies when a visualization is built)
   - Added 2026-12-08, after the pass: kit backend B46 came home to this repo (my ruling on the kit's
     one-project principles: keep 83, move 6). It was already said in `DATA_SOURCING.md` ▸ "Snapshot semantics"
     and at the head of `scripts/import-tmdb.ts`, so nothing new was written; the section now says where it
     came from. `AGENTS.md` is this repo's rules home and does not hold it, so the kit's tool does not list it
     here. A fifth line of the index would point at it, in the kit's own words:
     - `KN5` A source that re-ranks is named a "PINNED SNAPSHOT", moved forward only by decision. (`DATA_SOURCING.md` ▸ "Snapshot semantics"; worked example `scripts/import-tmdb.ts`; applies when a source can return a different set or order on each pull)
   - Keeping it as is: the blocks stand, found by name only in the raw file (the copy a session loads has the
     block markers stripped). Changing it: each block is found by id and by its moment.
   - Recommendation: say yes or reword the four; the reshape then runs as a piece of its own.
   - **Answered 2026-12-08:** yes to the five headlines as drafted (KN1 to KN5). The reshape ran: `AGENTS.md` has the index "The rules, by id" above its three blocks, the blocks byte for byte (7,541 of 7,541 bytes, `docs/proposals/2026-12-08-r30/reshape/prove-index.py`), the Profile's `rules:` line naming the index, a blind read, the citations given their ids (`c494b4d`). Two notes of that read on headlines I had said yes to are in "My answers, done", below.
2. **Which doc stands on fractional borders (R4).**
   - `AGENTS.md:57-60` says fractional values are fine for "hairline/`.5px` symmetric borders".
   - `DESIGN_SYSTEM/foundations.md:196` says "fractional border widths are rendering coin-flips — avoid them", after the 2.5px base width broke iOS dashed borders.
   - The code: `--border-hair: 1.5px` (`src/app/globals.css:144`, `tokens.ts:63`), kept on my ruling of 2026-07-26 ("--border-hair for badges/hairlines"), with two uses: `IconButton`'s `border="hair"` and the tab count badge in `SectionTabStrip.tsx:265`.
   - If `AGENTS.md` stands: nothing changes on screen; the design doc's rule becomes "a new weight is a whole pixel; the hairline is the one fractional width, kept by ruling". If the history stands: `--border-hair` goes from 1.5px to 1px (or 2px) at those two uses, and `AGENTS.md` loses "hairline/`.5px` symmetric borders".
   - Recommendation: `AGENTS.md` stands. My ruling kept the hairline on purpose, and the history's sentence was about a base width, not a hairline. R4 is then done.
   - **Answered 2026-12-08:** go with the recommendation. `AGENTS.md` stands; the design doc's border rule says so, and R4 is in Done (`9e967e8`). Nothing changed on screen.
3. **The shimmer rule's live example is gone.**
   - `AGENTS.md:35-37` names "MixerBar's `.is-animating` on `.mixbar-controls-row`" as where the promotion is toggled. 31e434c deleted that machinery; `MixerBar.tsx:323` never adds the class.
   - Left behind: two CSS rules nothing toggles (`src/app/globals.css:963-968`, with their comment at 937-959), and `AGENTS.md:62-63`'s "(below)", which points at nothing in that file (the account is in `DESIGN_SYSTEM/mixer-bar.md`).
   - Before: "toggle the promotion class on only for the open/close/snap/drag animation (MixerBar's `.is-animating` on `.mixbar-controls-row`)". After, as I would put it: "...(as MixerBar's edit panel did with `.is-animating` until that panel was deleted; `DESIGN_SYSTEM/mixer-bar.md`)".
   - Recommendation: keep the rule, reword the example as history, drop "(below)", and remove the two dead CSS rules. No pixel changes: nothing sets the class.
   - **Answered 2026-12-08:** go with the recommendation. The example reads as history, "(below)" is gone, and the two dead CSS rules are removed with their comment; `c55005a` holds them (`26eed6d`). Left, not in the call: the row's base `transition`, which does nothing (R27).
4. **Card and roll timings: the `*Tuning.ts` constants are read by nothing.**
   - `AGENTS.md` ("Always"): "Keep timing/easing as named constants in a `*Tuning.ts`, never inline literals."
   - The code: the live values are the defaults in `animationDebugStore.ts:165-169`. The eight exported `CARD_*` constants in `cardAnimTuning.ts` and `ROLL_DURATION_MS` in `RollingLabel.tsx:85` have no reader. `cardAnimTuning.ts:10` calls its constants mirrors to keep in sync by hand. Three comments are wrong: the stagger "50→90" where the value is 60; "feeds these straight to Motion's `ease`" where the cards are CSS keyframes; and `RollingLabel.tsx:82-83`, which says its constant is the store's source of truth where the store holds its own literal.
   - Keeping it: two copies of each value, one of them dead. Changing it: the store's defaults import the constants, so the `*Tuning.ts` file is the source and the rule holds; no value changes.
   - Recommendation: the store imports the constants.
   - **Answered 2026-12-08:** go with the recommendation. The store's card and roll defaults import the constants (`2889238`); its 21 defaults were compared before and after by script and are identical. Two things the recommendation did not spell out, done the plain way: `ROLL_DURATION_MS` moved to `rollTuning.ts`, since `RollingLabel.tsx` imports the store and the store importing it back would be a circle; and the two ease constants are names ("easeOut"), as the store holds them, where they were unread tuples of the same curve.
5. **Variants, props and two files nothing uses: remove or keep.** The sizing audit has its own dead-variant scan (`scripts/audit-controls.mjs:144`) and logged `TagChip`'s callerless `isBase` for me (`docs/audits/SIZING_AUDIT.md:276`), so these are that audit's findings and none was removed.
   - Records say their callers were removed on purpose; I recommend removing these four: `ActionButton`'s `"inverted"` variant (`ResultsHeader.tsx:382`: "was variant=\"inverted\""); `ScrollFadeArea`'s `disableWrapperPointerEvents` (`RecommendationsBody.tsx:887`: "was removed"); `TitleWithSubtitle.tsx` (no importer since 42c06e9, "drop header title"); `CheckIcon` (its last uses went in 31e434c).
   - Records are silent; I recommend keeping these as parameters: `ActionButton`'s `shadow`, `IconButton`'s `shadow="elev-1"`, `RollingLabel`'s `className`, `ScrollFadeArea`'s `arrowVerticalOffsetPx`, `TagCountBadge`'s `bordered` and `shadow`, `TagScrollArea`'s `fadeSize`.
   - `FilterControls`' `layout="inline"` and `className` lost their one caller in 88ce644 (the empty-state box); its comments keep the revert points "in case label-beside is ever wanted back". Keep or remove is mine; no recommendation beyond: it is about 40 lines.
   - Kept by their own comments, not in question: `AnimationDebugPanel.tsx`, `ArrowUpHalfIcon`, `getFilmCatalog`, `tokens.ts`.
   - **Answered 2026-12-08:** go with the recommendation, and for the `FilterControls` bullet (5b on the page of my calls) remove. Removed: `ActionButton`'s `"inverted"`, `ScrollFadeArea`'s `disableWrapperPointerEvents`, `TitleWithSubtitle.tsx`, `CheckIcon`, and `FilterControls`' `layout="inline"` and `className` (`c55005a`). Git holds all of it at that commit's parent, `2889238`; the inline layout whole, with its revert point, also at `88ce644` (`git show 88ce644:src/components/konomi/FilterControls.tsx`). The six parameters stay. The built CSS lost the ten class blocks only the removed code carried and gained none; the inventory is 56 parts.
6. **R7, tag consolidation, looks finished.** `DATA_SOURCING.md`'s checkpoint of 2026-07-24 says steps ①–④ are done with 0 loose and 0 on hold, Crime & Justice is done (§9), and step ⑤ shipped; `tag-rules/master.json` holds 1,123 canonicals and 0 unassigned. Recommendation: move R7 to Done with that day.
   - **Answered 2026-12-08:** go with the recommendation. R7 is in Done with 2026-07-24 (`71490ca`).
7. **Eight tokens nothing reads.** `--weight-bold`, `--weight-black`, `--tracking-md`, `--tracking-2xl`, `--space-huge`, `--space-page`, `--z-sticky`, `--radius-none` (`src/app/globals.css:56-146`; 0 uses of each as `var(...)`, none set from JS). Keeping them: the scales stay whole. Removing them: 8 lines and their mirrors in `tokens.ts`. Recommendation: leave them until R26 gives the tokens one source, then drop what nothing reads.
   - **Answered 2026-12-08:** go with the recommendation: nothing is removed. The eight tokens wait for R26, and that item says so.
8. **Four places this project differs from the kit on purpose, to be written down as such.** The kit's rule (lessons §2, 6a) asks that a difference kept on purpose is recorded.
   - F60: the header's ladder is in viewport breakpoints, not a container query (the design doc has the reason: `container-type` traps the Filter popover).
   - F76: the default theme loads three faces (Anton, Zen Kaku Gothic New, IBM Plex Mono), self-hosted through `next/font` (`src/app/layout.tsx:3`).
   - F18: three one-offs, each commented where it stands: the 8px scroll glyph (`ScrollFadeArea.tsx:791`), the theme swatch's inline gradient (`ThemeSwitcher.tsx:94`), the masthead's shadow morph (`Masthead.tsx:224`).
   - F5: the sizing audit's artifact view may lag its file; the file wins (kit D9).
   - Recommendation: yes; they go in `DESIGN_SYSTEM.md` as a short section, "Where this differs from the kit" (`CLAUDE.md` is at 87% of its number).
   - **Answered 2026-12-08:** go with the recommendation. `DESIGN_SYSTEM.md` ▸ "Where this differs from the kit" (`339f610`); the doc is 22,239 of 24,000 bytes.
9. **konomi's card in idea-pad says anime only.** `~/Projects/idea-pad/ideas/konomi.md`: `value: Anime tag remixer: ...`; the product has had `/film` since 2026-07-23. Its `repo` and `stage: live` are true. A fix there is a session in that repo (kit process W13). Recommendation: "Tag remixer for anime and film: ...", as `README.md` has it.
   - **Answered 2026-12-08:** go with the recommendation. Handed over: the card is idea-pad's, and that repo's session makes the change (kit process W13). Nothing was written there from here.

## The five rules written as prose

`AGENTS.md`, read by no tool because they are paragraphs, not list items:

| lines | the rule |
|---|---|
| 2-4 | read the Next.js guide before writing code; heed deprecation notices |
| 21-28 | promote the whole moving row as one unit, never individual icons |
| 30-38 | scope the promotion to while the container animates |
| 56-66 | do not over-correct: where fractional values are fine; no per-frame snapping; no snapping of settled geometry |
| 72-76 | the ladder gives the default and does not skip saying the choice |

What a reshape would take (the kit's `reshape` skill ▸ "In a project"): the file is long blocks, so it is not cut
into bullets; it gains the index of call 1, and those headlines are new sentences, so they come to me first. Then,
by script: the ids, the words unchanged and proven so, `rules.py --repo <a copy named konomi> check`, a blind
read against the original, the citations re-pointed, one commit on the gate. About 40 minutes after my yes. Not
run tonight: the skill's own limit.

## The sweep's rows

`~/Projects/claude-kit/docs/runs/2026-12-07-milestone-6/sweep/konomi/gaps.md`, read against the files tonight.

| row | standing |
|---|---|
| F29 the doc's shape | closed, `3a4e358` |
| F30 the doc restates values | closed, `3a4e358`: it states none |
| F31 no generated inventory | closed, `3a4e358`; `sizing-inventory.json` stays the sizing baseline |
| no level names | closed, `3a4e358`: the script reads them (33 atoms, 7 molecules, 12 organisms, 1 template, 5 pages) |
| two batches in no index | closed before this pass, `fee6b67` |
| F4 three text registers | R24. The inventory reads two as text styles; `.tooltip-chip` sets a box too, so it is a part |
| F16 179 raw lengths in 30 files; F17 no guard | R24 |
| F23 no theme test; F41 no gallery; F26 no `color-scheme` | R25 |
| F81 the hand mirror; arbitrary values on raw properties | R26 |
| F60, F76, F18 (three), F5 | my call 8 |
| F24 the pre-hydration theme script | follows the rule as the kit now words it; no change |

The kit's F76 row read the old doc's line ("from a Google Fonts link"); the code loads all three faces through
`next/font` (`src/app/layout.tsx:3`).

## Left as written, each with what would bring it back

- **Narrative comments the deletion left (R27).** `TagPoolBody.tsx:17-49` (prop docs name MixerBar as the caller; the caller is `TagPoolOverlay.tsx:300`); `globals.css:432-440` (an elevation table that puts RECOMMEND and the filter popover at elev-4; the components use elev-2); `globals.css:492`, `:602-614` (point at `pinScrollToDocumentBottomIfWasAtBottom`, gone from `MixerBar.tsx`); `FilterControls.tsx:16-30` and `ActionButton.tsx:19-23` (wait on call 5); `cardAnimTuning.ts:3-19`, `RollingLabel.tsx:76-84`, `ResultCard.tsx:127-129` (wait on call 4); `tagSearch.ts:12` (gives "mank" as a substring of "man"; by its own ladder and the code it is a word-prefix); `animeDomain.ts:37` (`storageKey`, now `storagePrefix`).
- **Where the old doc had drifted from the code (R4).** Eleven places, all in the history now: `base` 13px (code 14), `cover` 70px (code 120), `3xs` in the stylesheet only, no `primaryDeep` or `--subtext` in the role table, no `--z-popover`, the fonts by `<link>`, two gap formulas and the masthead's rotation since moved inline, the scroll glyph's file, `--secondary` in the d3 note. The list with lines: `docs/proposals/2026-12-08-r30/rules-drafts/foundations-motion-sizing.md` ▸ "Drift". The doc that stated them states no value now.
- **`DATA_SOURCING.md`.** Its status block of 2026-07-21 and three older "RESUME HERE" headings stand as history under tonight's note. `:405` cites `tagPool.ts:69` for the `isGenre` check, which is at `animeDomain.ts:49` and `filmDomain.ts:147`. `:2302` names `tag-rules/politics.json` and `tone.json`, which do not exist. Trigger: the next data piece (R2, R8).
- **CI (R5's lane).** `ci.yml` runs the gate's first four steps and not the kit's shape step. Its build step's `if:` reads an env set on that same step, which GitHub Actions likely never sees, so the build may always be skipped; not verified (no network call tonight).
- **`.cursor/rules/`**, an empty untracked folder. A delete of what git does not hold waits for me.
- **Fifteen `export` keywords on names used only in their own file.** Low value; left.
- **Four lint suppressions with no reason on the line** (`useSupportsHover.ts:25`, `ScrollFadeArea.tsx:400`, `:422`, `:439`). Trigger: R24's guard pass.
- **Parked items (kit process W41).** R11 to R15, R21, R22 read against the repo: no trigger has come.

## Lessons, `kit: pending`

Five, each in `docs/LEARNINGS.md` under 2026-12-08 with its Promoted line.

1. **A rule taken from a chronological design log is read against the code before it is kept.** Case: the doc's last word was not the code's in six places, one of them 340 KB of history about machinery deleted whole. Home: kit `practices/frontend-and-design-system.md` ▸ "The design-system doc". Refines F108.
2. **A word-for-word split is proven as a partition: ranges that cover every line once, each part byte for byte.** Case: a check by membership passes when one of two equal lines is lost; this doc has many blank lines and repeated ones. Home: kit `practices/docs-and-hygiene.md` ▸ "The docs/ set and the order among its files". Refines D8 (the kit's own splits have E23).
3. **After a mechanism is deleted, its names are searched for in the code, the stylesheet, the comments, the docs and the rules.** Case: 31e434c left five exports, two CSS rules, fourteen comments, the history's present tense and a hard rule's live example. Home: the kit's `tidy` skill, step 5, beside the search after a rename. New.
4. **Tailwind compiles a class it finds in a comment or a doc.** Case: a placeholder in a JSX comment broke the build with an error that pointed at generated CSS, and the dev server needed a restart; so a docs-only change still runs the build. Home: kit `practices/pitfalls.md` ▸ tailwind, beside K137. New.
5. **A long doc keeps one resume point; older "resume here" headings are retitled as history when a new one is written.** Case: the data doc has four, and the router and the roadmap pointed at work that was done. Home: kit `practices/docs-and-hygiene.md` ▸ "The state file: first read, last written". New; nearest D5.

## The kit's rules this pass leaned on

- **Applied by the session:** F108, F30, F29, F31, F106, F107, F4, D8, D14, E21, E23, T84, D39, D40, D17a, D49, D50, D46, D2, E17, K26, K132, K137, T49, T50, T52, T58, T59, T65, T83, T85, T103, W1, W7, W10, W11, W13, W41, S2, S7, S10, S22, S24, S26, S35, S41, S42, S43, S62, S64.
- **Read as the yardstick for a row or a call:** F5, F16, F17, F18, F23, F24, F26, F41, F60, F76, F81, T57, T61, D9, K110.
- **Followed by the repo's code and docs, by the kit's sweep of 2026-12-07 (21 rules) and what was seen tonight:** D9, F10, F14, F16, F19, F21, F22, F23, F25, F27, F28, F30, F32, F34, F36, F39, F40, F45, F55, F65, F66; and K51 (the resize drag commits once a frame), K110 (a font face through `@theme`), K137 (a runtime dimension is an inline style), F13 (`CLAUDE.md` ▸ "Before you build"), T42 (this repo's own lesson).
- **Not met, mine to own:** W12. The ten briefs carried a byte budget for the result and no budget in tool calls or minutes.

## Where the kit fell short

- **`tooling/inventory.py` reads `--z-base` as a size.** Its line: the `size` row lists `--z-base` among 13 names, and the `layer` row has the other four `--z-*`. What is true: `--z-base: 0` (`src/app/globals.css:126`) is a layer; a bare `0` is taken as a length before the name is asked.
- **The sweep's F76 row quoted the doc, not the code** (above): a row's "what it has" was a stale doc line.
- **`rules.py count` reads 21 rules in `AGENTS.md`; a reader counts about 32** (2, about 11, about 19), the five prose rules among the missing. Known since milestone 5; the count's line does not say that prose is unread.
- **No kit tool splits a doc or proves a split of a project's doc.** F108's "how" says "moved word for word" and names no tool; E23's tool (`rules.py against`) is for the kit's own files. The script here is written to be lifted: a table of parts and line ranges, `write` once, `prove` any time. Two more repos owe the same split.
- **The `tidy` skill has no step for a branch that holds experiments.** "Dead code" is fix-now; what tells dead from in progress came from tonight's prompt. What worked: a thing is dead when the repo's own record says so (a commit that deleted its callers on purpose, a comment that says "was"), and listed otherwise.
- **The `lessons` skill's step 1a reads a card's `state` path;** konomi's card has no such field (it has `repo`, `stage`, `url`).
- **F108 says "a log beside the doc" and E21 says a folder named as the file;** neither names the other for a project's doc. I took E21.

## What stands behind it

- **Checked by number.**
  - The split: 2,195 of 2,195 lines, by the script, from git.
  - The gate, green before every commit of the pass (exit 0); 51 tests. Its last two lines at the close: `ok   the repo has the kit's shape: profile, learnings, roadmap` and `DUE  5 lessons in the log wait to go to the kit`, which fails no gate (kit testing T103).
  - Every identifier the new doc names: grepped in `src/` and `scripts/` (55 names), and five rules read at their code.
  - Citations: 66 at `fee6b67`; 51 lines re-pointed, none left in `src/`; the diff in `src/` at that commit touches comment lines only.
  - The app, headless on `/anime` with the driver: `smoke` (5 cards, no page errors), `lockflow`, and the pool opened at its floor (198px, no stored height) and closed on Escape. The dev server was this session's and was stopped by its port; the port read free.
  - The learnings log's five older homes: each read and true (by the session, not a blind checker).
  - This record's facts: a checker read about 103 claims blind against the tree; 98 held, 2 were wrong and 3 imprecise, and all five are corrected above (a line number from before the pass; two sizes set against the commit that did not produce them; the count of wrong comments in call 4; what the audit records in call 5).
- **Not read back.**
  - The ten parts were not read whole by the session; their rules came from workers and were checked at the code, not against the history's every claim. A rule the history holds and no worker ranked high is not in the doc; about 40 such are named at the end of the workers' drafts, kept as written in `docs/proposals/2026-12-08-r30/rules-drafts/`.
  - `/film` was not driven (its recommend calls `/api/pool`, which reads the live catalog). The build did prerender both pages, as every gate does.
  - `scripts/audit-controls.mjs` was not run (it needs the dev server and rewrites the baseline); only its variant list was edited, and it parses.
  - The preview Vercel builds for this push was not opened.
- **Only my eye or device can judge.** Nothing in this pass should change a pixel. If something looks off, the suspects are `57e803f` (the removed exports) and nothing else; one revert each.

## What is left for the two tools

- `project-shape.py`: `DUE  5 lessons in the log wait to go to the kit`. They are the five above; the kit's session carries them.
- `upkeep.py`: a lessons check-in stays due for the same five.

## My answers, done (2026-12-08, the afternoon)

I answered every call "go with the recommendation" (`~/Projects/claude-kit/docs/runs/2026-12-08-r30/answers.md`). Each call above has its line; this is the whole of it. Depth: standard. The session did the work; one checker read the reshaped `AGENTS.md` blind (about 79,000 tokens, 13 tool calls, not rerun).

| call | standing | commit |
|---|---|---|
| 1 the index of `AGENTS.md` | done | `c494b4d` |
| 2 fractional borders | done | `9e967e8` |
| 3 the shimmer rule's example | done | `26eed6d` |
| 4 the timing constants | done | `2889238` |
| 5 and 5b unused variant, props, files | done | `c55005a` |
| 6 R7 to Done | done | `71490ca` |
| 7 eight unread tokens | waiting for R26 | none |
| 8 differences from the kit | done | `339f610` |
| 9 konomi's card in idea-pad | handed over to idea-pad's session | none |

**What I should look at.** Nothing here should move a pixel, so there is no trial commit. If I want to look:

- The Filter popover on `/anime`, at a phone width and a wide one: `FilterControls` lost its unused second layout.
- A tap on the collapsed Tag Density or Tag Sort control: the roll, whose duration now comes from `rollTuning.ts`.
- The head of `AGENTS.md`: the five lines of the index.

**New for me.**

1. **KN1's headline is narrower than its block.** The block says "before writing any code"; the headline I said yes to says "before writing Next.js code", as `CLAUDE.md` ▸ "Next.js" already reads it. Keeping it: the rule is handed when Next.js code is written. Changing it: "before writing any code in this repo", and the moment "when code is written". Recommendation: keep.
2. **KN3's headline does not name the block's "Always" list** (reduced motion, `setTimeout` on a named constant, `*Tuning.ts`, `transform` and `opacity`, the device). The bullet's body names them now, and a question about `animationend` finds KN3 third, after the kit's own F47 and F17. Recommendation: leave it; a sixth bullet for the list is the alternative.
3. **The sizing audit's dead-variant scan counts a comment as a use.** `docs/audits/sizing-inventory.json` has `"inverted": 1`; the one hit is the comment "was variant=\"inverted\"" in `ResultsHeader.tsx`. The baseline is regenerated only by its script, with the app running, so the row stands until then. Recommendation: at the next sizing change, the scan skips comment lines and the baseline is regenerated.
4. **The kit's note on B46 says konomi's rule has no id.** It is KN5 since `c494b4d`. The kit's session changes its own line.

**What stands behind it.**

- **Checked by number.**
  - The gate, exit 0 before each of the eight commits; 51 tests.
  - Call 1: 7,541 of 7,541 bytes of the blocks, by script against `339f610`; `rules.py check` ok with 14 files in the shape; konomi's rules read 5, each with an id (before: 21 list items, none with an id).
  - Call 4: 21 of 21 defaults identical, by script.
  - Calls 3 and 5: the built CSS before and after, block by block: 12 class blocks gone (ten that only the removed code carried, the two dead rules), none new.
  - The app, headless on `/anime`: `smoke` (5 cards, no page errors), `lockflow`, and the Filter popover at 1400 and 360 px (both labels, no errors; at 360 a tap rolled the collapsed control to its next value). The dev server was this session's and was stopped by its port; the port read free.
- **Not read back.**
  - `/film` was not driven, as before. The preview Vercel builds for this push was not opened.
  - `scripts/audit-controls.mjs` was not run; its variant list lost "inverted" and it parses.
  - The four origin days in the index come from `git log -S` on each block's marker; the checker had no history to read them against.
  - `DESIGN_SYSTEM/mixer-bar.md` still names the block `whole-pixel-geometry`, which left before this pass; the history stands word for word.
- **Only my eye or device can judge.** Whether anything moved. The suspects, one revert each: `c55005a`, `26eed6d`, `2889238`.

**Lessons.** Two in `docs/LEARNINGS.md` under this afternoon's heading; one is marked `kit: pending` (a rules home of long blocks is read through its index's heading).

**What is left for the two tools.** Both say the repo has the kit's shape, and three things are due, carried to the next session:

- `upkeep.py`: a tidy, because R4 and R7 reached Done on the roadmap. Both moved on my answers, not on new work; what a tidy would read is this afternoon's eight commits.
- `upkeep.py`: a lessons check-in, for the same two rows and the one entry since the audit.
- `project-shape.py`: one lesson waits to go to the kit; the kit's session carries it.
