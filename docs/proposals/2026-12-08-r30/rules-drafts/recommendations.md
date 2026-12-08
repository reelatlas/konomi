- **Only RECOMMEND and Clear ✕ change which cards show; tag and min-match edits only change live scores.** Why: a live filter split stored from shown order and made errors flicker. Where: `recommend()` in `useKonomi.ts`. History: "Mixer error system, and why there's no" (`DESIGN_SYSTEM/recommendations.md`).
- **Errors are reducer state set by a press, one cheapest blocker at a time, and never touch `results`.** Why: a derived error flickers; "all-locked" shows only when every shown card is locked, set on the last lock, cleared only by an unlock. Where: `MixerError` in `types.ts`; `clearErrorForTagChange`, `TOGGLE_LOCK` in `useKonomi.ts`. History: "Two-tier recommend draw + zero-fresh error states" (same).
- **Draw fresh titles that exclude every shown card, refill from shown unlocked ones, and order the row locks, repeats, fresh.** Why: re-serving a shown card read as a dead button; two-way slides read as wrong. Where: `recommend()`, `firstNewIndex`. History: same.
- **A card that changes slot never joins `newTitles` or gets the enter keyframe.** Why: a moved node replays the keyframe, which masks the FLIP slide. Where: `newTitles`, `cardAnimTuning.ts`. History: same.
- **Placeholder and cards share one CSS height variable; the placeholder shows on `!hasResults`.** Why: literals drift, Tailwind cannot see a TS constant in a class, and an error collapsed the section. Where: `--result-card-height` in `globals.css`; `RecommendationsBody.tsx`. History: "The empty-state placeholder and `ResultCard` share" (same).
- **Only `ScrollFadeArea`s under MixerBar's touch-none root get `restrictTouchAction`, and nothing between nested scrollers holds a transform at rest.** Why: both broke the iOS swipe hand-off. Where: `ScrollFadeArea.tsx`; flip container in `ResultCard.tsx`. History: "`ResultCard`'s cover + tag area: one shared filmstrip" (same).
- **The tag area shrinks first to its floor, and its scroller reads its own height token.** Why: keeps the cover legible; a fixed child clips the fade and arrow. Where: `--result-card-tag-area-height`, `--result-card-tag-scroll-height`. History: "Round six: which of cover-box/tag-wrapper actually shrinks" (same).
- **Each carousel width tier gives a min and a max equal to the next tier's min.** Why: Tailwind `max-[N]` is strictly less, so gaps made cards zero wide. Where: `ResultCard.tsx` article classes. History: "Card width steps down through 4 tiers" (same).

## Gone from the code

- `--mixer-bar-height`, `--masthead-height`, `--header-row-height` (globals.css:190 says removed; the card height is now `100cqh` of the results container, so the "One-viewport-fit" section is superseded).
- `visibleResults` (no match in `src`).
- `COVER_HEIGHT_PX` (only in comments in `ResultCard.tsx`).

## Not sure

- Rules left out for space, all still in code: card cap equals the cover raster width (`max-w-[230px]`), carousel breakpoint and 5-column grid tied to `DEFAULT_RESULT_COUNT`, `snap-start` plus `scrollPaddingStart` not `snap-center`, `reveal-nested` group for nested scrollers, `recommendGen` as `scrollResetKey`, unconditional shadow padding plus `flow-root`, star frozen by `animation-play-state`, Random mirror literals marked "SHARED BREAKPOINT".
- The log says the tag-wrapper z-index was both reverted (round four) and kept (round five); `ResultCard.tsx:1049` says plain `relative`, so reverted.
- `ResultCard.tsx:428` comment says `justify-between`; `RecommendationsBody.tsx:955` uses `justify-center`.
