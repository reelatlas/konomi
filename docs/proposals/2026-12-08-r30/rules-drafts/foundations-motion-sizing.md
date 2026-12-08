# Rules: foundations, motion and data viz, sizing and header

Sources read whole: `DESIGN_SYSTEM/foundations.md`, `DESIGN_SYSTEM/motion-and-dataviz.md`, `DESIGN_SYSTEM/sizing-and-header.md` (each from line 12). Every file and identifier named below was grepped under `src/` on 2026-12-08.

## Rules

- **Use a color role token (`var(--ink)`, `var(--accent)`), never a hex; a variant names a role, a token names a color.** Why: one class must hold in all three themes, and `secondary` misread as "less important". Where: `THEMES` in `themes.ts`, `[data-theme]` in `globals.css`. History: "Colors — 3 theme palettes, 12" (`DESIGN_SYSTEM/foundations.md`).
- **A size known only at runtime goes in an inline style or a custom property, never an interpolated arbitrary-value class.** Why: Tailwind's scanner silently emits no rule for it; this bit three times. Where: `ScrollFadeArea`'s `heightPx`, `--result-card-height`. History: "Runtime-computed dimensions: inline styles, never interpolated" (`DESIGN_SYSTEM/foundations.md`).
- **Shadow depth says the control's tier (dense, control, surface), never the component; a selected state uses `--elev-2-selected`; the header row is flat.** Why: one depth per kind of thing reads as a system. Where: `--elev-*` in `globals.css`, the `shadow` prop on `ActionButton`/`IconButton`. History: "Shadows (elevation)" (`DESIGN_SYSTEM/foundations.md`).
- **Control height follows the row (`--control-h-md` or `--control-h-sm`); inside a row, differ by variant, not size; keep touch area with `.touch-44`.** Why: `.touch-44` is a pseudo-element, so a clipping ancestor or a native input loses it. Where: `CONTROL_H` in `tokens.ts`, `.touch-44` in `globals.css`. History: "Control heights (the two-tier scale)" (`DESIGN_SYSTEM/foundations.md`).
- **Extend a shared component with a variant, never clone it; a borderless rest state is `border-transparent`, not `border-0`.** Why: clones drift, and a border that appears on engage must not shift geometry. Where: `ActionButton`'s `variant`, `IconButton`, `SearchField.tsx`. History: "Sizing & header unification pass (2026-07-25" (`DESIGN_SYSTEM/sizing-and-header.md`).
- **Border widths come from `--border-base` or `--border-hair`; a new weight is a whole pixel.** Why: the old fractional base width looked the same on Chromium and broke iOS dashed borders. Where: `BORDERS` in `tokens.ts`. History: "Dashed borders: iOS WebKit clips them" (`DESIGN_SYSTEM/foundations.md`).
- **A breakpoint moves with all its mirrors: grep the number first, pair min and max at the same N, bisect on worst-case content.** Why: `max-[N]` is strict, so N beside N−1 leaves a mixed-form pixel. Where: `MixerBar.tsx`, `RecommendationsBody.tsx`, `RecommendButton.tsx`, `ResultsHeader.tsx`. History: "The two responsive ladders (bisected" (`DESIGN_SYSTEM/sizing-and-header.md`).
- **The header row uses viewport breakpoints, never `@container`.** Why: `container-type` makes the row a stacking context that traps the filter popover. Where: `ResultsHeader.tsx`. History: "The two responsive ladders (bisected" (`DESIGN_SYSTEM/sizing-and-header.md`).
- **Stack with the `--z-*` scale; anything that must sit on top gets its own position and z-index.** Why: a static element paints behind any positioned sibling whatever the DOM order. Where: `--z-*` in `globals.css`. History: "Z-index scale" (`DESIGN_SYSTEM/foundations.md`).
- **Override a Tailwind font family through its `@theme` key, never a same-named class.** Why: the utility layer beats `@layer base`, so Space Mono never loaded. Where: `@theme` `--font-mono` in `globals.css`. History: "A custom class named `font-sans`/`font-serif`/`font-mono`" (`DESIGN_SYSTEM/foundations.md`).

## Next in line (over the byte budget, in order)

- **Keep the theme switch a View Transitions dissolve; never a per-element color transition, and no card pop.** Why: per-element paint stalled mobile WebKit; the pop read as unwanted motion. Where: `startViewTransition` in `KonomiApp.tsx`, `THEME_TRANSITION` in `themeTransitionTuning.ts`, `html.theme-transitioning` in `globals.css`. History: "Theme-switch transition — cross-fade via View Transitions" (`DESIGN_SYSTEM/foundations.md`).
- **Never ask `.font-display` (Anton) for a heavier weight; keep its `font-synthesis: none`.** Why: Anton ships one weight, and a synthesized bold blurs in Safari. Where: `.font-display` in `globals.css`. History: "Typography" (`DESIGN_SYSTEM/foundations.md`).
- **Suspect `pointer-events: none` first when a touch scroll stops chaining; settle a click overlap by paint order instead.** Why: it cut the carousel's scroll viewport out of gesture chaining. Where: `disableWrapperPointerEvents` in `ScrollFadeArea.tsx` (no longer passed by the carousel), Clear in `ResultsHeader.tsx`. History: "Carousel click-through vs. touch-scroll-chaining" (`DESIGN_SYSTEM/foundations.md`).
- **Give clamped text bottom padding, not more line-height.** Why: `line-clamp` clips at the padding box and has no allowance for descenders. Where: the title `h3` in `ResultCard.tsx`. History: "`line-clamp` clips descenders" (`DESIGN_SYSTEM/foundations.md`).
- **Match a gap's rendered distance, not its token; inside a rotated ancestor read computed box values, not `getBoundingClientRect()`.** Why: slack, struts and decorative bars sit inside margins, and rotation inflates the reported box. Where: the accent bar's `marginTop` in `Masthead.tsx`, the strut note in `SectionTabStrip.tsx`. History: "A visual gap has to match" (`DESIGN_SYSTEM/foundations.md`).
- **Tokenize a value only when a second component must match it or a formula needs it; one component's geometry and decorative one-offs stay local.** Why: a one-off in `tokens.ts` is noise. Where: `--result-card-height` in `globals.css`. History: "What's intentionally *not* tokenized" (`DESIGN_SYSTEM/foundations.md`).
- **Keep `src/lib/konomi/` free of DOM and browser APIs.** Why: it must run under React Native; drag and drop stays in the web components. Where: `src/lib/konomi/`, `TagChip.tsx`, `TagSlot.tsx`. History: "React Native portability" (`DESIGN_SYSTEM/foundations.md`).
- **Collapse an input to zero width, never `display: none`, when a tap must expand it.** Why: a `display: none` input cannot take focus. Where: the `max-[529px]` overrides in `SearchField.tsx`. History: "The two responsive ladders (bisected" (`DESIGN_SYSTEM/sizing-and-header.md`).
- **Static control names use `.text-label`; anything that talks to the user uses `.text-hint` or `.tooltip-chip`; focus uses `.focus-ring-inset`.** Why: one register per job. Where: `globals.css`. History: "Subtext registers + focus regime" (`DESIGN_SYSTEM/sizing-and-header.md`).
- **Animation and d3 choices follow `AGENTS.md` (`animation-and-dataviz-stack`); this part is its case history.** Why: already stated there in full. Where: `AGENTS.md`. History: "Animation & data-viz: the decision ladder" (`DESIGN_SYSTEM/motion-and-dataviz.md`).

## Drift

Values stated in the part that differ from the code today.

1. foundations.md:16 and :30-45: "3 theme palettes, 12 semantic roles"; the table has no `primaryDeep` and no `--subtext`. Code: `primaryDeep` (themes.ts:15, :31, :47; `--primary-deep` globals.css:369) and `--subtext` per theme (globals.css:366, :388, :411; not in themes.ts at all).
2. foundations.md:69: Anton and Zen Kaku "load via a Google Fonts `<link>` in `layout.tsx`". Code: both via `next/font/google` (layout.tsx:3, :85; comment layout.tsx:138 "No preconnect/stylesheet <link>"). The comment at globals.css:25 still says the `<link>` approach is "still used", so it is stale too.
3. foundations.md:89: `base` 13px. Code: 14px (tokens.ts:39, globals.css:51).
4. foundations.md:94: `cover` 70px. Code: 120px (tokens.ts:35, globals.css:41).
5. foundations.md:85: `3xs` 9px. Code: in globals.css:55 only; `TYPE_SCALE` in tokens.ts:32-44 has no `3xs` (the two code files disagree).
6. foundations.md:148-153: four z tokens. Code adds `--z-popover` (globals.css:130).
7. foundations.md:200: `ResultsHeader`'s `mb-[calc(var(--space-2xl)_-_7.08px)]`. Code: `mb-[var(--space-lg)]` (ResultsHeader.tsx:168).
8. foundations.md:200: `Masthead`'s `mt-[calc(var(--space-2xl)_-_9px)]`. Code: inline `marginTop` scaled by `--masthead-progress` (Masthead.tsx:377).
9. foundations.md:206: `rotate-[-0.5deg]` class. Code: inline `transform: rotate(...)` scaled by `--masthead-progress` (Masthead.tsx:223).
10. foundations.md:217: `TagScrollArea`'s ▲/▼ at `text-[8px]`. Code: the glyphs live in `ScrollFadeArea.tsx:843-894`.
11. motion-and-dataviz.md:63: scales "built from `--primary`/`--muted`/`--secondary`". Code: no `--secondary`; it is `--accent` (globals.css:370).

Code comments that contradict the code (not the part): tokens.ts:83-88 says `--elev-2-selected` swaps to "secondary" (globals.css:457 uses `--accent`); globals.css:436-440 puts RECOMMEND and the filter popover at elev-4 and tooltips at zero, but ActionButton.tsx:129, ResultsFilterButton.tsx:202 and globals.css:850 use elev-2, elev-2 and elev-1, as the part says.

## Fractional borders

The part and AGENTS.md:
- foundations.md:115: "| `border-hair` | 1.5px |"
- foundations.md:120: "Two steps only (unification pass): `--border-thin` is **deleted** and `--border-base` collapsed 2.5→2px — the 2/2.5 distinction was invisible at control scale, and the fractional 2.5 was what broke iOS's dashed-border rasterizer all along (the long-"accepted" clipped dashes fixed themselves at 2px)."
- foundations.md:196: "...was caused by the FRACTIONAL border width ... The real lesson joins the border-collapse verdict: fractional border widths are rendering coin-flips — avoid them."
- sizing-and-header.md: nothing on half-pixel, fractional or hairline borders.
- AGENTS.md:57-59: "Fractional values are fine when browser-derived or intentionally decorative: ... shadows, hairline/`.5px` symmetric borders, letter-spacing."
- AGENTS.md:45-46: "Avoid new half-pixel structural values (e.g. `44.5px`) when there's no reason for them."

The code:
- tokens.ts:63: `hair: "1.5px",`
- globals.css:144: `--border-hair: 1.5px;` and :145 `--border-base: 2px;`
- globals.css:132-142 comment: "--border-hair for badges/hairlines ... (fractional borders floor) ... If a visible weight hierarchy is ever wanted, do it deliberately as whole pixels ... never as a fractional step."
- No `0.5px` or `.5px` border in globals.css or tokens.ts; `border-width` does not appear in either. `--border-hair` has 2 uses in `.tsx` files.

## Not sure

- Whether `--border-hair` (fractional) breaks the "whole pixel" rule above or is the hairline AGENTS.md allows. I wrote the rule as "a new weight is a whole pixel" so it does not condemn the existing token.
- Shadow "why": the part gives the tier assignment as a user ruling but no stated cause; my reason is a paraphrase.
- The `--subtext` role (text on `--bg` must clear AA, `--muted` stays decorative) is a standing rule in globals.css:345-357 but is not in my parts, so I left it out.
- I wrote one other file, `_rules_body.md`, in this folder as a byte-count draft, then deleted it.
