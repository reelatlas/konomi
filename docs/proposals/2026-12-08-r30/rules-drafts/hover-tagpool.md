# Rules: hover subtext, tag pool

## Hover subtext (`DESIGN_SYSTEM/hover-subtext.md`)

- **On touch, a card's icon hint is set only by the card's own handlers and a document click listener that checks `composedPath()`.** Why: iOS blurs a focused button on its own a second later, and the lock icon swaps its SVG, so `e.target` is detached and `contains()` fails. Where: `ResultCard.tsx` (`supportsHover`, `composedPath`). History: "`ResultCard`'s lock/swap icon hints are the same idea" (`DESIGN_SYSTEM/hover-subtext.md`).
- **A control whose hint explains why it is off uses `aria-disabled` and `visuallyDisabled`, not native `disabled`; its click toggle runs on touch only.** Why: native disabled can drop hover events, and on mouse the toggle hid the hint mid-hover. Where: `ResultCard.tsx`, `IconButton.tsx`. History: "The icon buttons themselves must never resize" (`DESIGN_SYSTEM/hover-subtext.md`).
- **A hover hint uses `aria-label`, never `title`, and sits out of flow with an opacity toggle.** Why: `title` draws the browser's tooltip, and an in-flow hint shifts layout. Where: `ThemeSwitcher.tsx`, `LevelSelector.tsx`, `MatchSelector.tsx`. History: "`ThemeSwitcher`'s hover subtext replaces the native" (`DESIGN_SYSTEM/hover-subtext.md`).

## Tag pool (`DESIGN_SYSTEM/tag-pool.md`)

- **A handler that consumes Escape calls `preventDefault`, and the panel closes only on `!e.defaultPrevented`.** Why: React delegates at `document`, so `stopPropagation` cannot shield a document listener. Where: `tagPoolNavContext.tsx`, `TagPoolOverlay.tsx`. History: "Tag pool search — "search prunes the nav"" (`DESIGN_SYSTEM/tag-pool.md`).
- **Never put a z-index on a wrapper that holds a self-layering popover.** Why: it makes a stacking context that trapped the Filter popover under the overlay. Where: `ResultsHeader.tsx` left cluster. History: "Search v2 — Phase 2: the tag pool overlay" (`DESIGN_SYSTEM/tag-pool.md`).
- **The search field opens the pool on click or typing, never on focus.** Why: focus restore on close reopened the panel, so it could not close. Where: `SearchField.tsx`, `TagPoolOverlay.tsx` (`data-global-search`). History: "Search v2 — global relocation, Phase 1" (`DESIGN_SYSTEM/tag-pool.md`).
- **One caller's need in a shared scroll component is an opt-in prop; touch-pan applies only with overflow.** Why: a shared default broke carousel swipes, and an empty area leaked page scroll. Where: `ScrollFadeArea.tsx` (`restrictTouchAction`, `hasOverflow`). History: "A trap distinct from the compositing-boundary family" (`DESIGN_SYSTEM/tag-pool.md`).
- **Pool visibility goes through `visiblePoolTagIds`, not `isTagVisibleAtLevel`.** Why: excluded categories pass the per-tag check. Where: `tagPool.ts`, `KonomiApp.tsx`. History: "Tag pool Level + Sort filters" (`DESIGN_SYSTEM/tag-pool.md`).
- **Tab buttons are `flex`, not inline-block.** Why: an inline context reserves a strut from the button's font. Where: `SectionTabStrip.tsx`. History: "The film side's second tier, and" (`DESIGN_SYSTEM/tag-pool.md`).
- **No `onWheel` turns vertical scroll into horizontal.** Why: it hijacked page scroll. Where: `ScrollFadeArea.tsx`. History: "`ScrollFadeArea` — shared scroll/fade mechanic" (`DESIGN_SYSTEM/tag-pool.md`).
- **A derived fallback or reset is computed at render or by a key remount, never set in an effect.** Why: `react-hooks/set-state-in-effect`. Where: `TagPoolBody.tsx`, `tagPoolPrefs.ts`. History: "Tag Pool hierarchy" (`DESIGN_SYSTEM/tag-pool.md`).

## Gone from the code

- `visiblePoolTagNames`: now `visiblePoolTagIds` (`src/lib/konomi/tagPool.ts:81`).
- `ICON_BTN`: its `flex-none` now lives in `IconButton.tsx`.
- `OVERLAY_CHROME_PX`: absent; only `OVERLAY_MIN_HEIGHT_PX` remains.
- The Tag Pool title with `タグ`: absent; the title rule lives in `TitleWithSubtitle.tsx`.

## Not sure

- `hover-subtext.md` says swap shows no hint while locked (later in the file) and also says it shows "card is locked". The code (`ResultCard.tsx:205`) shows "card is locked".
- `tag-pool.md` says LevelSelector hints moved to `title`, but other sections say this was reverted. The code uses `aria-label` (`LevelSelector.tsx:31`).
- Cut for space: the title-row leading pair (`TitleWithSubtitle.tsx`), the `GlyphCycle` flipbook, the people/franchise grid cap (`CappedChipRow`), and "measure before theorizing".
