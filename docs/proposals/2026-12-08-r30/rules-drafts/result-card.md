# Rules: result card

- **Gate a card's entrance on the batch-scoped `newIds`, never the live `locked` map or a row index.** Why: a lock then unlock replayed the keyframe on a still card. Where: `newIds` (`useKonomi.ts`), `isEntering` (`RecommendationsBody.tsx`). History: "Which cards animate in: a batch-scoped" (`DESIGN_SYSTEM/result-card.md`).
- **Check `isExiting` before `isEntering`.** Why: a clearing card is also entering, so it got the wrong keyframe. Where: `cardAnimClass` (`ResultCard.tsx`). History: "`isExiting` must be checked before `isEntering`" (`DESIGN_SYSTEM/result-card.md`).
- **Put card transforms on the perspective wrapper, never the `<article>`.** Why: a transform on the snap item broke iOS touch scrolling. Where: `ResultCard.tsx`. History: "Where the transform lands: one level" (`DESIGN_SYSTEM/result-card.md`).
- **Slide reordered cards with Motion `layout="position"` plus `layoutDependency`; enter and exit stay CSS keyframes.** Why: a reorder has no CSS "from" box (AGENTS.md ladder, rung 3), and the guard stops resize slides. Where: `ResultCard.tsx`. History: "Locked cards slide to their new slot" (`DESIGN_SYSTEM/result-card.md`).
- **Signal a clear with `clearGen`; keep leaving cards mounted via `displayedResults`/`exitingIds` until a `setTimeout`.** Why: `clearRecs()` is synchronous, and diffing `results` misreads a swap. Where: `RecommendationsBody.tsx`. History: "`clearGen` — an explicit "Clear ✕ just fired"" (`DESIGN_SYSTEM/result-card.md`).
- **Read timings from the store and compute every settle timer from the same values.** Why: a timer on stale constants clips it. Where: defaults in `animationDebugStore.ts`, mirrored in `cardAnimTuning.ts`. History: "Timing rework (2026-07-24) — settled values" (`DESIGN_SYSTEM/result-card.md`).
- **Gate the empty box on `hasResults`, not `showResultsGrid`, overlaid while the grid co-renders.** Why: it enters over the leaving cards at no added height. Where: `showEmptyBox` (`RecommendationsBody.tsx`). History: "The empty-state box animates as one" (`DESIGN_SYSTEM/result-card.md`).
- **Store descriptions as cleaned plain text; never render them as HTML.** Why: it is third-party content. Where: `cleanDescription` (`scripts/import-anilist.ts`). History: "`cleanDescription` was an allow-list of one" (`DESIGN_SYSTEM/result-card.md`).
- **To stretch `ScrollFadeArea`, make every wrapper a grid with a `minmax(0,1fr)` row and `min-h-0`.** Why: a bare `1fr` row grows to fit and clips silently. Where: back face, `ResultCard.tsx`. History: "`ResultCard`'s back face: real description" (`DESIGN_SYSTEM/result-card.md`).

## Gone from the code

- `getEffectiveStaggerMs`: removed; only comments name it (`cardAnimTuning.ts:25`, `RecommendationsBody.tsx:1032`). The stagger is now `getSteppedStaggerMs` with `CARD_ANIM_STAGGER_STEP_MS` as the seam.
- `CardAnimDebugPanel`, `SHOW_CARD_ANIM_DEBUG`, `MiniStar`: no code, only comments in `animationDebugStore.ts`/`cardAnimTuning.ts`.
- `newTitles` and `exitingTitles` as identifiers: renamed to `newIds` (`useKonomi.ts:78`) and `exitingIds` (`RecommendationsBody.tsx:363`). The old names survive only in comments. The part still uses the old names.
- `animationDebug.cardDurationMs` as the slide duration: the slide now reads `slideDurationMs`/`clearSlideDurationMs` (`ResultCard.tsx:500`).

## Not sure

- Which source is canonical for card timing. `animationDebugStore.ts` says its defaults are, and `ResultCard.tsx`/`RecommendationsBody.tsx` read only the store. The `CARD_ANIM_*` and `CARD_*SLIDE*` constants in `cardAnimTuning.ts` are consumed nowhere in `src`; they are mirrors only. Whether to keep mirrors at all is open.
- `cardAnimTuning.ts` comments are stale: they say the stagger went "50→90" (value is 60), and that `ResultCard.tsx` feeds the eases to Motion (it uses CSS keyframes with `namedEaseToCss`).
- Left out for space, still standing: reduced motion in both CSS and the JS timer (AGENTS.md covers it); reset `justSwappedIndex` on `recommendGen`; swap entry at no delay; flat stagger; stop link clicks with `stopPropagation`, not `preventDefault`; streaming icons as a CSS mask with the `-webkit-` pair; back-face zones reuse `--result-card-cover-height`/`--result-card-tag-area-height`; `TagCountBadge` as one SVG path with a `<mask>` hole sized by `HOLE_RADIUS_RATIO`; badge wrapper `z-[3]` above `TagScrollArea`.
- Path 2 (`origin/experiment/path2-overlap`) is parked, not checked on the remote.
