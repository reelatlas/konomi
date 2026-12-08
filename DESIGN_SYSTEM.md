# Konomi design system

The rules of Konomi's interface and the reason behind each. It states no value: the code holds every
value, and a rule names the file or the token that does. The history (each bug, what was tried, what was
reverted) is in `DESIGN_SYSTEM/`, one part an area, moved there word for word on 2026-12-08; each group of
rules below names its part, and "History" gives the first words of the heading to search for. Hard rules
that bind every session are in `AGENTS.md`, not here.

## Where the values are

| what | file |
|---|---|
| fonts, weights, type scale, spacing, borders, radii, control heights, elevation | `src/lib/konomi/tokens.ts`, mirrored by hand as custom properties in `src/app/globals.css` (`:root`, `@theme`) |
| the three themes' color roles | `src/lib/konomi/themes.ts`, mirrored in `globals.css` (`[data-theme]`) |
| the z scale, text classes (`.text-label`, `.text-hint`, `.tooltip-chip`), `.touch-44`, focus rings, keyframes | `src/app/globals.css` |
| motion timing and easing | the `*Tuning.ts` files; card timing defaults in `src/components/konomi/animationDebugStore.ts` |
| every part, its level and what it is built from; the tokens by role | `docs/DESIGN-INVENTORY.md`, written by a script, never by hand |
| each control's authored and measured size | `docs/audits/SIZING_AUDIT.md`, `docs/audits/sizing-inventory.json` (`node scripts/audit-controls.mjs`) |

A disagreement between this doc and the code is a bug in this doc. A value read in a part of the history
is what was true the day it was written.

## Tokens and type

History: `DESIGN_SYSTEM/foundations.md`.

- **Color is a role token (`var(--ink)`, `var(--accent)`), never a hex; a variant names a role, a token names a color.** Why: one class must hold in every theme. Where: `THEMES` in `themes.ts`. History: "Colors".
- **Text on the page background uses `--subtext`; `--muted` stays for decoration.** Why: small mono text must clear AA on `--bg`, and `--muted` also draws texture and dashed borders. Where: the `--subtext` comment in `globals.css`.
- **A size known only at runtime goes in an inline style or a custom property, never an interpolated arbitrary-value class.** Why: Tailwind's scanner emits no rule for it, silently. Where: `ScrollFadeArea`'s `heightPx`, `--result-card-height`. History: "Runtime-computed dimensions".
- **Never write a bracketed arbitrary-value class shape as an example, in a comment or a doc.** Why: Tailwind scans all project text and compiled one; the build broke twice. History: "Divider and RECOMMEND-wrap thresholds" (`mixer-bar.md`).
- **Shadow depth says a control's tier, never its component; a selected state uses `--elev-2-selected`; the header row is flat.** Where: `--elev-*` in `globals.css`. History: "Shadows (elevation)".
- **Control height follows the row (`--control-h-md` or `--control-h-sm`), a fixed height and not padding; inside a row controls differ by variant, not size; touch area is kept with `.touch-44`.** Why: padding-derived heights drifted with the glyph; `.touch-44` is a pseudo-element, so a clipping ancestor or a native input loses it. Where: `CONTROL_H` in `tokens.ts`, `SIZE_CLASSES` in `ActionButton.tsx`. History: "Control heights".
- **Border widths come from `--border-base` or `--border-hair`; a new weight is a whole pixel, and the hairline is the one fractional width, kept by my ruling.** Why: a fractional base width broke iOS dashed borders; the hairline was kept on purpose (2026-07-26, for badges and hairlines), and `AGENTS.md` ▸ "Don't over-correct" allows it, which is the doc that stands (my answer, 2026-12-08). Where: `BORDERS` in `tokens.ts`. History: "Borders & radii", whose sentence against fractional widths was about the base width.
- **Stacking uses the `--z-*` scale; what must sit on top gets its own position and z-index.** Why: a static element paints behind any positioned sibling, whatever the DOM order. History: "Z-index scale".
- **A Tailwind font family is overridden through its `@theme` key, never a same-named class.** Why: the utility layer wins, and the font never loaded. History: "A custom class named".
- **`.font-display` (Anton) is never asked for a heavier weight, and keeps `font-synthesis: none`.** Why: it ships one weight; a synthesized bold blurs in Safari. History: "Typography".
- **Static control names wear `.text-label`; text that talks to the user wears `.text-hint` or `.tooltip-chip`; focus is `.focus-ring-inset`.** History: "Subtext registers" (`sizing-and-header.md`).
- **Clamped text gets bottom padding, not more line height.** Why: `line-clamp` clips at the padding box and leaves no room for descenders. Where: the title in `ResultCard.tsx`, `TagSlot.tsx`. History: "`line-clamp` clips descenders".
- **A gap matches the other gap's rendered distance, not its token; under a rotated ancestor read computed values, not `getBoundingClientRect()`.** Where: `Masthead.tsx`, `MixerBar.tsx`. History: "A visual gap has to match".
- **A value becomes a token only when a second component must match it or a formula needs it.** One component's geometry and decorative one-offs stay local, with a comment. History: "What's intentionally".
- **The theme switch is a View Transitions dissolve: no per-element color transition, no card pop.** Why: per-element paint stalled mobile WebKit; the pop read as unwanted motion. Where: `themeTransitionTuning.ts`, `KonomiApp.tsx`. History: "Theme-switch transition".
- **`src/lib/konomi/` holds no DOM or browser API.** Why: it must run under React Native; drag and drop stays in the web components. History: "React Native portability".

## Controls, sizing and the header

History: `DESIGN_SYSTEM/sizing-and-header.md`; baselines in `docs/audits/`.

- **A shared component grows a variant, never a clone; a borderless rest state is `border-transparent`, not no border.** Why: clones drift, and a border that appears on engage must not move geometry. Where: `ActionButton.tsx`, `IconButton.tsx`, `SearchField.tsx`. History: "What landed".
- **A breakpoint moves with all its mirrors: grep the number first, pair a min and a max at the same number, bisect on worst-case content.** Why: a max is strict, so N beside N−1 leaves a mixed pixel. Where: `MixerBar.tsx`, `RecommendationsBody.tsx`, `RecommendButton.tsx`, `ResultsHeader.tsx`. History: "The two responsive ladders".
- **The header row uses viewport breakpoints, never a container query.** Why: `container-type` makes a stacking context that traps the Filter popover. Where: `ResultsHeader.tsx`.
- **An input a tap must expand collapses to zero width, never `display: none`.** Why: a hidden input cannot take focus. Where: `SearchField.tsx`.

## Hover subtext and hints

History: `DESIGN_SYSTEM/hover-subtext.md`; the collapsed controls' hint in `mixer-bar.md`.

- **A hover hint uses `aria-label`, never `title`, and sits out of flow, shown by opacity.** Why: `title` draws the browser's tooltip, and an in-flow hint shifts layout. Where: `ThemeSwitcher.tsx`, `LevelSelector.tsx`, `MatchSelector.tsx`. History: "`ThemeSwitcher`'s hover subtext".
- **Hover and blur handlers run only where `useSupportsHover` says so; on touch a hint is set by the control's own handlers and closed by an outside pointerdown or a document click that checks `composedPath()`.** Why: iOS blurs a focused button on its own, and a swapped SVG leaves `e.target` detached. Where: `ResultCard.tsx`, `MatchSelector.tsx`, `LevelSelector.tsx`. History: "`ResultCard`'s lock/swap icon hints"; "A third, opposite-direction hint bug" (`mixer-bar.md`).
- **A control whose hint says why it is off uses `aria-disabled` and `visuallyDisabled`, not native `disabled`.** Why: native disabled can drop hover events. Where: `IconButton.tsx`. History: "The icon buttons themselves".
- **A collapsed control gates each tap with `rollBusyRef` for the roll's duration, read live from the store, and `RollingLabel` is sized by `sizeToWidestOf`.** Why: an interrupted roll desynced WebKit hit-testing; a resizing box flashed. Where: `RollingLabel.tsx`, `animationDebugStore.ts`. History: "The three collapsed single-button controls" (`mixer-bar.md`).

## Tag pool and search

History: `DESIGN_SYSTEM/tag-pool.md`.

- **The pool is an overlay that pushes no layout; the bar that grew upward to hold it is never rebuilt.** Why: six rounds of faked geometry (negative margin, pinned ceiling, clip-path, FLIP) each moved the controls row, froze the border or cost composite on the phone. Where: `TagPoolOverlay.tsx`, the note atop `MixerBar.tsx`. History: "Search v2"; all of `mixer-bar-motion.md`.
- **A handler that consumes Escape calls `preventDefault`, and the panel closes only when the event is not `defaultPrevented`.** Why: React delegates at `document`, so `stopPropagation` cannot shield a document listener. Where: `tagPoolNavContext.tsx`, `TagPoolOverlay.tsx`. History: "Tag pool search".
- **The search field opens the pool on a click or on typing, never on focus.** Why: focus restored on close reopened it. Where: `SearchField.tsx`. History: "Search v2 — global relocation".
- **Anything outside the pool that must not close it carries a data attribute in the outside-click allowlist.** Where: `TagPoolOverlay.tsx`. History: "Level/Sort's third home" (`mixer-bar.md`).
- **No z-index on a wrapper that holds a self-layering popover; the Filter wrapper is raised to `--z-popover` only while open.** Why: a nested z-index cannot escape its ancestor's stacking context. Where: `ResultsHeader.tsx`, `ResultsFilterButton.tsx`. History: "Search v2 — Phase 2".
- **A resize drag puts its move and end listeners on `window`, freezes the size ceiling at its start, sets the real height through rAF-throttled state, and persists before it clears.** Why: the grip can unmount mid-drag; a live ceiling jumped with the phone's address bar; unthrottled, every pointermove reflowed. Where: `handleResizeStart` in `TagPoolOverlay.tsx`. History: "Pool panel height" (`mixer-bar.md`).
- **`window` is read during render only through `useSyncExternalStore` with a server snapshot; a derived fallback is computed at render or by a key remount, never set in an effect.** Why: a `typeof window` guard still mismatches on hydration; the lint rule `react-hooks/set-state-in-effect`. Where: `tagPoolPrefs.ts`, `TagPoolBody.tsx`.
- **One caller's need in a shared scroll component is an opt-in prop.** `restrictTouchAction` goes only to scroll areas under MixerBar's touch-none root, and touch-pan applies only with overflow. Why: a shared default broke the carousel's swipe on iOS. Where: `ScrollFadeArea.tsx`. History: "A trap distinct from".
- **No wheel handler turns vertical scroll into horizontal; a tab strip scrolls its own viewport, never `scrollIntoView`.** Why: both hijacked page scroll. Where: `ScrollFadeArea.tsx`, `SectionTabStrip.tsx`.
- **Pool visibility goes through `visiblePoolTagIds`.** Why: excluded categories pass the per-tag check. Where: `tagPool.ts`. History: "Tag pool Level + Sort filters".
- **Tab buttons are flex, not inline-block.** Why: an inline context reserves a strut from the button's font. Where: `SectionTabStrip.tsx`. History: "The film side's second tier".

## App shell and masthead

History: `DESIGN_SYSTEM/app-shell.md`.

- **Everything is keyed and persisted by provider-scoped ids minted at the adapter, never by a display string; the UI never parses an id.** Why: film titles and tag names collide, and a string swap passes the type check. Where: `src/lib/konomi/types.ts`. History: "THE IDENTITY CONTRACT".
- **The page never scrolls: the shell is a fixed-height flex column and results take what is left.** Why: a box resizing on a scrolling page forced the mixer's pin and clip machinery. Where: the root of `KonomiApp.tsx`. History: "App shell rewrite".
- **`MixerBar` stays outside `scrollableRef`, and that wrapper is no overflow scroller.** Why: a y-scroller clipped the card flip, the shadows and the carousel arrows. Where: `KonomiApp.tsx`.
- **The masthead morphs by `calc()` off one inherited `--masthead-progress` set by a motion value, never Motion `layout`.** Why: the wordmark changes font size, and a FLIP scale blurs text and cannot scrub. Where: `Masthead.tsx`, `KonomiApp.tsx`. History: "The two discrete states".
- **Collapse and expand are driven by wheel and touch deltas, never scroll position; a gesture is exempt only under a vertical scroll area.** Why: content fits by construction, so no scroll event fires; the horizontal carousel wraps the whole row. Where: the gesture effect in `KonomiApp.tsx`. History: "The `scroll`-position listener".
- **The masthead collapses, and the pool closes, only on a successful recommend, never from `hasResults`.** Why: clearing re-expanded it; an error must be fixed where the user is. Where: `handleRecommend` in `KonomiApp.tsx`. History: "`k.hasResults` was the wrong trigger".
- **Under reduced motion only the automatic settle jumps; the scrub stays live.** Why: the scrub is direct manipulation.
- **The wordmark draw plays on the `wm-play` class, not `:hover`, and reverses with the `playbackRate` setter.** Why: `:hover` cancels before a rewind. Where: `Masthead.tsx`, `wordmarkDrawTuning.ts`. History: "Wordmark outline-draw".
- **Every frame-level gap is the one gutter token.** History: "The app frame uses one gutter".
- **A resize flicker seen only on localhost is Next.js's dev indicator, not app code.** History: "A `localhost`-only black flicker".

## Recommendations and the draw

History: `DESIGN_SYSTEM/recommendations.md`.

- **Only RECOMMEND and Clear ✕ change which cards show; a tag or min-match edit changes live scores only.** Why: a live filter split stored order from shown order and made errors flicker. Where: `recommend()` in `useKonomi.ts`. History: "Mixer error system".
- **An error is reducer state set by a press, the cheapest blocker first, and never touches `results`.** Why: a derived error flickers. Where: `MixerError` in `types.ts`, `useKonomi.ts`. History: "Two-tier recommend draw".
- **A draw excludes every shown card, refills from shown unlocked ones, and orders the row locks, repeats, fresh.** Why: re-serving a shown card read as a dead button. Where: `recommend()`, `firstNewIndex`.
- **The placeholder and the cards share one height variable, sized from the results container, not viewport math.** Why: literals drift and the layout jumps when results arrive. Where: `--result-card-height` in `globals.css`. History: "The empty-state placeholder".
- **Nothing between nested scrollers holds a transform at rest.** Why: it broke the iOS swipe hand-off. Where: the flip container in `ResultCard.tsx`. History: "`ResultCard`'s cover + tag area".
- **The tag area shrinks first, to its floor, and its scroller reads its own height token.** Why: the cover stays legible; a fixed child clipped the fade. Where: `--result-card-tag-area-height`. History: "Round six".
- **Each carousel width tier's max is the next tier's min.** Why: a max is strict, and a gap made cards zero wide. Where: the article classes in `ResultCard.tsx`. History: "Card width steps down".
- **A shadow inside a scroll area is padded for, then the padding canceled, by its token's offset.** Why: a non-visible overflow clips it. History: "`ScrollFadeArea`'s viewport is now".

## Result card

History: `DESIGN_SYSTEM/result-card.md`.

- **A card's entrance is gated on the batch's `newIds`, never the live lock map or a row index; a card that changes slot never gets the enter keyframe.** Why: a lock then unlock replayed it on a still card, and it masks the slide. Where: `useKonomi.ts`, `RecommendationsBody.tsx`. History: "Which cards animate in".
- **`isExiting` is checked before `isEntering`.** Why: a clearing card is also entering. Where: `ResultCard.tsx`.
- **Card transforms go on the perspective wrapper, never the snap item.** Why: a transform there broke iOS touch scrolling. History: "Where the transform lands".
- **Reordered cards slide with Motion `layout="position"` and a `layoutDependency` guard; enter and exit stay CSS keyframes; a scaling `layout` parent is never paired with a counter-scaling child.** Why: a reorder has no CSS "from" box (`AGENTS.md`, rung 3); two layout animations never cancel exactly. History: "Locked cards slide".
- **A clear is signaled by `clearGen`, and leaving cards stay mounted until a timer.** Why: diffing `results` misreads a swap. Where: `RecommendationsBody.tsx`. History: "`clearGen`".
- **Timings are read from the store, and every settle timer is computed from the same values.** Why: a timer on a stale constant clips the animation. Where: `animationDebugStore.ts`. History: "Timing rework".
- **The empty box is gated on `hasResults` and overlaid while the grid co-renders.** Where: `showEmptyBox`. History: "The empty-state box".
- **Descriptions are stored as cleaned plain text and never rendered as HTML.** Why: third-party content. Where: `cleanDescription` in `scripts/import-anilist.ts`.
- **To stretch a scroll area, every wrapper is a grid with a `minmax(0,1fr)` row and `min-h-0`.** Why: a bare `1fr` row grows to fit and clips. History: "`ResultCard`'s back face".

## Mixer bar

History: `DESIGN_SYSTEM/mixer-bar.md`; the retired edit-panel animation in `DESIGN_SYSTEM/mixer-bar-motion.md`.

- **Page scroll is blocked over the bar only: `touch-none` on its root and native non-passive listeners, a gesture let through only inside a marked scroll viewport on that viewport's axis; scroll is never locked on `html`.** Why: touch pan starts before JS runs, and React's wheel props are passive. Where: `blockScrollThrough` in `MixerBar.tsx`. History: "`blockScrollThrough`'s dialog exclusion".
- **Row 2 is one ordered hide chain: a new or moved rung re-bisects every rung below it.** Why: a threshold holds only for what else is on the line at that width. Where: the ladder comment in `MixerBar.tsx`. History: "The controls row is one priority-hide chain".
- **`TagSlot` is one fixed box, empty or filled.** Why: a flexing slot let one long name widen all three. History: "`TagSlot` is a fixed".
- **The RECOMMEND star overflows the bar unclipped; if it reaches too far, it shrinks.** Why: a clip was tried and removed on my word. Where: `RecommendButton.tsx`. History: "The spinning star".
- **A card's shadow is a box-shadow from the elevation token, never a drop-shadow filter, and a card is never clipped to fake its size.** Why: the filter repainted a growing layer every frame. History: "Path B" (`mixer-bar-motion.md`).
- **Where no Motion prop is used, the element is a plain div.** Why: an idle motion element still runs projection work.
- **Jank is judged from an on-device Safari timeline, not layout counts.** Why: the lowest layout count gave a grip that did not resize; the cost was composite. History: "Round 5" (`mixer-bar-motion.md`).

## Motion and data viz

The rules are `AGENTS.md` KN2 to KN4 (`webkit-icon-shimmer`, `animation-and-dataviz-stack`). The case behind each
rung of the ladder, and the d3 patterns, are `DESIGN_SYSTEM/motion-and-dataviz.md`.

## Where this differs from the kit

Four rules of the kit's frontend practice this project does another way, on purpose (my yes, 2026-12-08).

- **F60: the header's ladder is in viewport breakpoints.** The reason is the header rule above; the card height and the empty state do use container queries.
- **F76: the default theme loads three faces.** Anton, Zen Kaku Gothic New and IBM Plex Mono, self-hosted through `next/font` (`src/app/layout.tsx`).
- **F18: three one-offs stand, each commented at its site.** The scroll glyph's size (`ScrollFadeArea.tsx`), the theme swatch's inline gradient (`ThemeSwitcher.tsx`), the masthead's shadow morph (`Masthead.tsx`).
- **F5: the sizing audit's artifact view may lag its file.** The file wins (kit docs D9): `docs/audits/SIZING_AUDIT.md`.

## Where each section went

Every `## ` heading of the doc as it stood, by the part that holds it now.

| part | the old doc's sections |
|---|---|
| `foundations.md` | Colors; Spacing scale; Typography; Letter-spacing; Borders & radii; Shadows; Z-index scale; Runtime-computed dimensions; A custom class named `font-sans`; `line-clamp` clips descenders; Dashed borders; A visual gap has to match; What's intentionally *not* tokenized; Known intentional deviation; React Native portability |
| `hover-subtext.md` | One documented exception (ThemeSwitcher's swatches, hover subtext, glyph flipbooks, the lock and swap hints) |
| `tag-pool.md` | Tag Pool hierarchy (the tab strip, search v1 and v2, `ScrollFadeArea`, `TagScrollArea`); Tag pool Level + Sort filters; `SortSelect` |
| `app-shell.md` | Masthead becomes a condensed sticky header; App shell rewrite, Phase 1; THE IDENTITY CONTRACT; A `localhost`-only black flicker |
| `recommendations.md` | Recommendations layout; Mixer error system; Two-tier recommend draw |
| `mixer-bar.md` | MixerBar — a sticky-bottom bar with a browse mode and an edit mode |
| `mixer-bar-motion.md` | MixerBar's edit panel now opens/closes with a smooth animation; MixerBar's edit panel: Row 2; Grip press jumped the whole card; Round 5; The mobile-only open/close/resize jitter; Round 6; Path B |
| `result-card.md` | Result-card enter/exit animation; Timing rework (2026-07-24); `TagCountBadge`; `ResultCard`'s back face |
| `motion-and-dataviz.md` | Animation & data-viz: the decision ladder; Data viz (d3) |
| `sizing-and-header.md` | Sizing & header unification pass (2026-07-25 → 28) |

`python3 -I docs/proposals/2026-12-08-r30/design-doc-split.py prove` holds that every line of the old doc
stands here or in a part.

## Keeping this doc

- A new rule is one bullet here, with its reason and where it stands in the code; its story goes at the end of its part, under a heading that starts with its day.
- A rule a later change reverses is taken out of here in the same commit; the part keeps the story.
- A rule taken from a part is read against the code first: the history is in the order it happened, and its last word can be older than the code (the edit-panel machinery two parts describe was deleted whole).
- No value goes in. This doc is held to 24,000 bytes (`python3 -I ~/Projects/claude-kit/tooling/project-shape.py --sizes`).
