- **Block page scroll over the bar with `touch-none` on its root, and let a gesture through only inside a marked scroll viewport on that viewport's own axis.** Why: touch pan starts before JS runs, and an exemption keyed to an ancestor leaked scroll through its padding. Where: `MixerBar.tsx` `blockScrollThrough`, `ScrollFadeArea.tsx` `data-scroll-fade-orientation`. History: "`blockScrollThrough`'s dialog exclusion was a whole-subtree" (`DESIGN_SYSTEM/mixer-bar.md`).
- **Treat Row 2 as one ordered hide chain: a new or moved rung re-bisects every rung below it, and rechecks each scoped auto-margin and mirrored literal.** Why: each threshold holds only for what else is on the line at that width. Where: Row 2 ladder comment in `MixerBar.tsx`, `RecommendButton.tsx`, `RecommendationsBody.tsx`. History: "The controls row is one priority-hide chain" (`DESIGN_SYSTEM/mixer-bar.md`).
- **Never write a bracketed arbitrary-value class shape as a placeholder or example, in comments or docs.** Why: Tailwind scans all project text and compiled it, breaking the build twice. Where: `src/app/globals.css`. History: "Divider and RECOMMEND-wrap thresholds are tied" (`DESIGN_SYSTEM/mixer-bar.md`).
- **On a collapsed control, call `e.currentTarget.focus()` on click, keep `onFocus` always on, gate hover and blur handlers to `useSupportsHover`, and close on outside pointerdown.** Why: touch focus is unreliable, and the roll's DOM swap fires a false blur. Where: `MatchSelector.tsx`, `LevelSelector.tsx`. History: "A third, opposite-direction hint bug" (`DESIGN_SYSTEM/mixer-bar.md`).
- **Gate each collapsed-control tap with `rollBusyRef` for `ROLL_DURATION_MS`, and size `RollingLabel` by `sizeToWidestOf`.** Why: an interrupted roll desynced WebKit hit-testing, and a resizing box flashed. Where: `RollingLabel.tsx`, `SortSelect.tsx`. History: "The three collapsed single-button controls" (`DESIGN_SYSTEM/mixer-bar.md`).
- **Keep `TagSlot` one fixed box, empty or filled.** Why: a flexing slot let one long name widen all three. Where: `TagSlot.tsx`. History: "`TagSlot` is a fixed 78x44.5px box" (`DESIGN_SYSTEM/mixer-bar.md`).
- **Let the RECOMMEND star overflow the bar unclipped; if it reaches too far, shrink it.** Why: a clip was tried and removed, the overflow is the intended look. Where: `RecommendButton.tsx`. History: "The spinning star is allowed to overflow" (`DESIGN_SYSTEM/mixer-bar.md`).

## Cut for space (headings only, each still stands in code)
- Shimmer promote: see AGENTS.md `webkit-icon-shimmer`; MixerBar no longer toggles it.
- SectionTabStrip scrolls its own viewport, never `scrollIntoView`.
- One div per control carries all its hide conditions (`MixerBar.tsx` Random).
- Shadow in a ScrollFadeArea: pad-then-cancel by its token's offset.
- Match visual gap to rendered distance (divider margin).
- No `scrollbar-gutter: stable` (iOS overlay scrollbars).
- Pool close/focus now in `TagPoolOverlay.tsx`; keep `data-mixer-bar` exempt.

## Gone from the code
- `isWindowResizingRef`, `editModeRef`, `wasAtDocumentBottomRef`, `pinScrollToDocumentBottomIfWasAtBottom`, `frozenReachability`, `data-konomi-content`, `isBarGeometryExpanding`: edit-panel machinery deleted (`MixerBar.tsx` header).
- Card exit via `useIsPresent`/`IsBatchClearActiveContext`: gone; cards are CSS again (AGENTS.md rung 2, `result-card.md`).

## Not sure
- `.mixbar-controls-row.is-animating`/`.is-expanding` in `globals.css` look dead: nothing toggles them.
- `globals.css` comments still say `pinScrollToDocumentBottomIfWasAtBottom` lives in `MixerBar.tsx`; it does not.
- `html.hide-scrollbar-while-blocked` may be inert now that body is `overflow: hidden`.
- `TagPoolOverlay.tsx:208` comment points at "MixerBar's onCloseEditModeRef", which no longer exists.
- The TagSlot History quote carries a value because the heading does; reword the heading if that matters.
