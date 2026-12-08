# Rules: mixer-bar-motion

- **Keep the tag pool an overlay that pushes no layout; never bring back the grow-upward panel.** Why: six rounds of faked geometry (negative margin, pinned ceiling, clip-path, FLIP) each moved the controls row, froze the border, or cost composite on the phone. Where: `TagPoolOverlay.tsx`, the note atop `MixerBar.tsx`. History: "Path B (real height, no clip-path)" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **A resize drag sets the real height through rAF-throttled state and persists the value before clearing the drag.** Why: unthrottled, it reflowed on every raw pointermove; a late frame flickered back after release. Where: `TagPoolOverlay.tsx` `handleResizeStart`. History: "The resize-drag's own `handleMove` had no" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **Draw a card's shadow with box-shadow from the elevation token, never filter: drop-shadow, and never clip a card to fake its size.** Why: the filter made a growing layer repaint every frame (AGENTS.md composite rule); a clip-path cuts the shadow too. Where: `--elev-4` on `cardRef` in `MixerBar.tsx` and in `TagPoolOverlay.tsx`. History: "Path B (real height, no clip-path)" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **Judge jank from an on-device Safari Timeline and dropped frames, not layout-pass counts or rect sampling.** Why: the lowest layout count gave a grip that did not resize; the real cost was composite, unseen on desktop. Where: `AGENTS.md` `animation-and-dataviz-stack`. History: "Round 5: the live-drag" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **Use a plain div where no Motion prop is used.** Why: an idle motion.div still runs projection work each frame and promotes a layer. Where: `MixerBar.tsx` (no `motion/react`). History: "Path B (real height, no clip-path)" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **Block scroll-through only on the bar: native non-passive wheel/touchmove listeners on `cardRef` plus `touch-none` on its wrapper; never lock scroll on `html`.** Why: `overflow`/`touch-action` on `html` act on the whole page, and React's wheel props are passive. Where: `blockScrollThrough` in `MixerBar.tsx`. History: "The document-wide scroll lock was never actually" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **Never pair a scaling `layout` parent with a counter-scaling child; use `layout="position"`, set to `false` during a hand-tracked drag.** Why: two independent animations never cancel exactly and vibrate; projection lags drags. Where: `ResultCard.tsx` `layout`. History: "Point 3 above (giving `cardRef` and" (`DESIGN_SYSTEM/mixer-bar-motion.md`).
- **Give a row's controls a fixed height token, not padding.** Why: padding-derived heights drifted with glyphs. Where: `SIZE_CLASSES` in `ActionButton.tsx`. History: "Row 2's controls didn't actually all" (`DESIGN_SYSTEM/mixer-bar-motion.md`).

## Gone from the code

- The whole edit-panel machinery this part describes: `EDIT_PANEL_TRANSITION_MS`, `geometryTransitionTiming`, `NAMED_EASE_TO_CUBIC_BEZIER`, `dragHeightPx` in MixerBar, `pinScrollToDocumentBottomIfWasAtBottom`, `DIALOG_MARGIN_BOTTOM_PX`, `growableRef`/`dialogRef`, `[contain:layout]` on `cardRef` (deleted in commit 31e434c, "MixerBar edit-mode machinery deleted").
- `.mixbar-controls-row.is-animating` / `.is-expanding` still sit in `globals.css` (~lines 937-968), but no `.tsx` toggles them: dead CSS. AGENTS.md `webkit-icon-shimmer` still names MixerBar's `.is-animating` as live.
- `globals.css` (~line 602) points to a MixerBar comment "near pinScrollToDocumentBottomIfWasAtBottom" that no longer exists.
- `animationDebugStore.ts` (~line 93) and `cardAnimTuning.ts` (line 5) still mention `EDIT_PANEL_TRANSITION_MS`/`growableRef`; `AnimationDebugPanel` is unmounted (`KonomiApp.tsx` ~575).

## Not sure

- Sticky and transform kept on separate elements (outer wrapper vs `cardRef`) was a defensive WebKit fix, never confirmed on device; no transform sits on `cardRef` now, so I left it out.
- Motion-API lessons with no code site now: cancel finished WAAPI effects with `getAnimations().cancel()` (Motion's `.stop()` is a no-op once an animation finishes); set the "from" value synchronously before `animate()`; keep a motion-value style key always present. Worth a home in the Motion practice rather than here.
- `flex-1 min-h-0` fill of a motion-value-driven height broke on iOS (Path C); `TagPoolOverlay.tsx` uses that chain with a plain height, and I did not check it on a device.
- Rule 4's Where is a doc block, not code.
