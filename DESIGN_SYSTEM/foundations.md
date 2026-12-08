# Design system log: foundations

History, moved word for word from `DESIGN_SYSTEM.md` on 2026-12-08 (claude-kit R30), when that doc went back to rules and
reasons under its size rule (kit frontend F108). It holds the token tables as they stood (colors, spacing, type, tracking, borders, radii, control heights, shadows, z-index), the theme-switch transition, and the small platform traps (inline runtime dimensions, the font-class name clash, line-clamp, dashed borders, rendered gaps, what is not tokenized).

Read by search, by component or by symptom. A value written here is what was true the day it was written:
the code is the source (`src/lib/konomi/tokens.ts`, `themes.ts`, `src/app/globals.css`, the `*Tuning.ts` files),
and a disagreement is this log being old, not a bug. "Above" and "below" in the text are as the sections stood in
the one doc; `DESIGN_SYSTEM.md` ▸ "Where each section went" maps every old heading to its part. New history is added
at the end of the part it belongs to, under a `## ` heading that starts with its day.

<!-- word for word below this line: DESIGN_SYSTEM.md at fee6b67, lines 2-207, 1770-1773 -->

Human-readable reference for the token set defined in [`src/lib/konomi/tokens.ts`](src/lib/konomi/tokens.ts) and [`src/lib/konomi/themes.ts`](src/lib/konomi/themes.ts), mirrored as CSS custom properties in [`src/app/globals.css`](src/app/globals.css). Those three files are the single source of truth — this document is a snapshot of what they currently contain, not a second copy to maintain by hand.

## Colors — 3 theme palettes, 12 semantic roles each

Every color is a **role**, not a hue, so the same class (`bg-[var(--surface)]`, `text-[var(--ink)]`, etc.) works unchanged across all three themes. Switching themes is just changing the `data-theme` attribute on the app root.

### Theme-switch transition — cross-fade via View Transitions (and why there's no card pop)

Changing `data-theme` used to snap. It now **cross-fades the whole page**: `KonomiApp` wraps the `data-theme` change in `document.startViewTransition()` (feature-detected — unsupported engines snap, reduced motion snaps), so WebKit snapshots the page and dissolves old→new on the **compositor (GPU)**. Duration/easing live in [`themeTransitionTuning.ts`](src/lib/konomi/themeTransitionTuning.ts) (`THEME_TRANSITION` — 320ms `linear`), fed to `::view-transition-old/new(root)` in `globals.css`.

**Why View Transitions and not a CSS transition** (documented so it isn't re-tried): the first cut was `html.theme-switching * { transition: background-color/… }` — a per-element colour transition on every node. Clean in Chrome, but it **stalled at the tail on mobile WebKit**. Dropping `box-shadow` (Safari's box-shadow interpolation is paint-janky) and switching the easing to `linear` (a decelerating ease's flat tail steps on 8-bit colour) each helped but didn't fix it — the real cost was **painting the whole element tree every frame**. A single composited snapshot has no per-element paint, so it dissolves smoothly. This is sandbox A v5's *look* re-mechanised as Concept B's View Transitions (provenance: [`SANDBOX_GRADUATIONS.md`](SANDBOX_GRADUATIONS.md), tag `sandbox:theme-transition/A-v5`).

**Looping animations freeze during the dissolve.** The transition shows a *frozen snapshot* of the old page while the live DOM keeps animating underneath — so a continuously-running animation (RecommendButton's `kono-spin` star) would reappear advanced by the transition's length when the snapshot lifts (a visible "jump-ahead"). `KonomiApp` adds a short-lived `theme-transitioning` class (token-guarded against rapid re-switches) that pauses looping CSS animations via `animation-play-state`; they resume in place. `play-state` is free (no paint) and doesn't touch the `::view-transition-*` pseudos, so the dissolve is unaffected.

**No card pop — explored and REVERTED.** A v5's other half was a spring "pop" on the result cards after the dissolve. Three variants were built and tested on-device off test branches — a subtle ease-out settle, a full bounce-0.67 spring, and a radial ripple staggered from the switcher. **All were dropped:** animating the result cards on a frequent, non-primary action (theme switch) read as *unwanted motion*, not delight, in every variant. The cross-fade alone is the shipped product. Mechanics kept for a possible revisit: pop the perspective wrapper's independent `scale`/`translate` (which compose with Motion's FLIP `transform`), never the flip div — it's on the iOS scroll-gesture path. See the REVERTED entry in `SANDBOX_GRADUATIONS.md`.

| Role | Default ("Konomi") | Dark ("Tide") | Third ("Newsprint") |
|---|---|---|---|
| `bg` | `#EFE7F8` | `#12181C` | `#F3EDE1` |
| `surface` | `#FCFAFF` | `#1C242A` | `#FFFDF6` |
| `ink` | `#191225` | `#DCE4E6` | `#211C17` |
| `muted` | `#A985E2` | `#66727B` | `#B3A589` |
| `fill` | `#E4D7F4` | `#26323B` | `#EBE0CB` |
| `primary` | `#564FD6` | `#3486B4` | `#D8392E` |
| `accent` | `#E4F46F` | `#6FD3D6` | `#F2C14E` |
| `onPrimary` | `#FCFAFF` | `#EAF3F5` | `#FFF7EC` |
| `onAccent` | `#191225` | `#0E1518` | `#211C17` |

**`accent` was named `secondary` until the 2026-07-26 rename** (unification pass batch 4c) — "secondary" kept reading as "less important" when the token is really the electric pop color. Older narrative sections below still say `--secondary`/`bg-[var(--secondary)]` in their historical accounts; the token in code is `--accent`/`--on-accent` everywhere (themes.ts fields `accent`/`onAccent`). The rename also forced ActionButton's old `accent` VARIANT to become **`cta`** (with `ctaColor: "primary" | "accent"`) — the rule that settled it: **a variant names a ROLE, a token names a COLOR.** Role guide: `--primary` = the ACTIVE-highlight color (engaged borders/fills, selected segments, lit counts); `--accent` = the selected-state POP (filled slot shadow, RECOMMEND's cta, full-match badge).
| `disabledBg` | `#F4EEFB` | `#243038` | `#F1E9DA` |
| `disabledText` | `#9A8BB5` | `#515E66` | `#A99B82` |
| `slotEmpty` | `#F4EEFB` | `#243038` | `#F1E9DA` |

**`disabledBg` and `slotEmpty` are the same value in every theme, deliberately** — the recommend button's disabled state and an empty drop-tag slot are the same "nothing here yet" surface, and should read as one visual language, not two unrelated grays that happen to both mean "inactive." Which token supplied the shared value differed per theme, picked by whichever one already read correctly against that theme's `bg`: default and third kept their existing `slotEmpty` (each already a proper faded tint of `surface`) and brought `disabledBg` in line with it; dark did the reverse — its old `slotEmpty` (`#1B2329`) sat almost on top of `bg` (`#12181C`) and was effectively invisible, while `disabledBg` (`#243038`) was already a properly distinct surface, so `slotEmpty` was brought in line with that instead. `TagSlot`'s empty state already read `--slot-empty` directly, and the badge's filled states already read `--fill` (the same token `Random ×3` uses) — no component code needed to change for either half of this alignment, only the token values themselves.

**The `X / 3` badge's *text* color carries the same zero/filled distinction as its background, not just `--ink` throughout.** Once `slotEmpty`/`disabledBg` converged (above), the badge's bg alone was too subtle a signal in the darker themes — a small box bordered and labeled in `--ink` read as roughly the same box regardless of state, because the text dominated more of its area than the background. `MixerBar`'s badge now pairs `--disabled-text` with the bg at `0/3` (matching `RecommendButton`'s own disabled label color) and `--ink` with the bg from `1/3` up (matching `Random ×3`/`Clear ✕`'s own text color) — the same disabled/active relationship those other two controls already express, applied consistently to the badge's numbers too.

## Spacing scale

4 · 6 · 8 · 12 · 16 · 24 · 32 · 48 · 60 (px)

| Token | Value |
|---|---|
| `xs` | 4px |
| `sm` | 6px |
| `md` | 8px |
| `lg` | 12px |
| `xl` | 16px |
| `2xl` | 24px |
| `3xl` | 32px |
| `huge` | 48px |
| `page` | 60px |

## Typography

**Fonts:** Anton (display/headlines) and Zen Kaku Gothic New (body/Japanese) load via a Google Fonts `<link>` in `layout.tsx`, applied via `.font-display` / `.font-body` in `globals.css`. IBM Plex Mono (mono/UI labels) loads differently — via `next/font/google` in `layout.tsx`, exposed as the `--font-ibm-plex-mono` CSS variable and fed into Tailwind's own `--font-mono` theme key in `globals.css`'s `@theme` block, not a `.font-mono` class of its own. See that file's top comment for why: `font-mono` collides with a Tailwind built-in utility name, and a same-named `@layer base` override loses that fight regardless of source order — Space Mono hit this exact bug (silently never loaded) before IBM Plex Mono replaced it.

**Weights:** `bold` (700), `black` (900) — via Tailwind's own `font-bold` / `font-black` utilities, which happen to match these exactly.

**Anton has one weight (2026-07-12).** Anton loads weight 400 only, so `font-black` or `font-bold` on `.font-display` text is a synthesized bold: heavy and blurry in Safari.

- `.font-display` carries `font-synthesis: none` (`globals.css`) as the guardrail; `RatingBadge` and `TagCountBadge` no longer ask for a heavier weight.
- The heavy weights of `font-body` (Zen Kaku 900) and `font-mono` (IBM Plex 700) are real and stay.
- No global `-webkit-font-smoothing`: my call. It was offered as an opt-in and not applied, since it changes typography app-wide.

**Line-height:** `display` (0.86, tight display headlines), `tight` (1.05, card titles).

**Size scale:**

| Token | Value | Used for |
|---|---|---|
| `3xs` | 9px | TagSlot's smallest shrink-to-fit tier |
| `2xs` | 10px | smallest chip/label text |
| `xs` | 11px | meta text, hints |
| `sm` | 12px | badges, base chips |
| `base` | 13px | body copy, ranks |
| `md` | 18px | section sub-labels, card titles |
| `lg` | 20px | button/header text |
| `xl` | 26px | section headings |
| `2xl` | 30px | page-level headings |
| `cover` | 70px | card cover-art initial letter |
| `wordmark` | `clamp(44px, 8vw, 78px)` | "KONOMI" wordmark |
| `wordmarkJp` | `clamp(22px, 4vw, 38px)` | "好み" wordmark |

## Letter-spacing (tracking)

0.01 · 0.02 · 0.03 · 0.04 · 0.06 · 0.08em

| Token | Value |
|---|---|
| `xs` | 0.01em |
| `sm` | 0.02em |
| `md` | 0.03em |
| `lg` | 0.04em |
| `xl` | 0.06em |
| `2xl` | 0.08em |

## Borders & radii

| Token | Value |
|---|---|
| `border-hair` | 1.5px |
| `border-base` | 2px |
| `radius-none` | 0 |
| `radius-chip` | 2px |

Two steps only (unification pass): `--border-thin` is **deleted** and `--border-base` collapsed 2.5→2px — the 2/2.5 distinction was invisible at control scale, and the fractional 2.5 was what broke iOS's dashed-border rasterizer all along (the long-"accepted" clipped dashes fixed themselves at 2px). Windfall documented in SIZING_AUDIT.

### Control heights (the two-tier scale)

| Token | Value | Use |
|---|---|---|
| `--control-h-md` | 40px | the control tier — every header/mixbar button, slots, segments (44→40, user-confirmed keep: "tighter, easier to parse") |
| `--control-h-sm` | 30px | dense tier (small icon buttons) |

**Tier follows the ROW; differentiation within a row is by variant, never size.** The 40 tier keeps 44pt touch targets via `.touch-44` (globals.css) — a transparent `::after` inset -2px. Its two limits: clipping ancestors clip the hit area (slot row scroll edges — accepted), and native `input`/`select` render no pseudo-elements.

## Shadows (elevation)

Hard "manga" offset-shadows — no blur, just an offset rectangle in a flat color. Composed at the usage site since the color is theme-dependent.

**The shadow TIER system (user-ruled, unification pass batch 4/4b — supersedes the old 5-step scale):**

| Token | Offset | Color | Tier = who gets it |
|---|---|---|---|
| `elev-1` | 2px 2px 0 | ink | dense accents: card lock/swap, carousel arrows, card-back stream chips + description panel, RatingBadge, tooltip-chip |
| `elev-2` | 3px 3px 0 | ink | the CONTROL tier: all buttons (RECOMMEND included — moved down from 5px, its cta color already carries the emphasis), segments, ThemeSwitcher swatch, filter popover |
| `elev-2-selected` | 3px 3px 0 | **accent** | the one shadow-COLOR rule: a selected/loaded state keeps its tier's DEPTH and swaps ink→accent for the pop (filled mixer slot) |
| `elev-4` | 5px 5px 0 | ink | surfaces: result cards, pool overlay, mixbar |

**Deleted:** `elev-3`, `elev-5` (no consumers — the masthead inlines its own 8→4px morph lerp as its own distinct tier), and both `-accent` tokens (replaced by the single `-selected` rule). **ZERO shadow by ruling:** the whole header row (flat), tags/chips, tabs/sub-tabs, tab badges, TagCountBadge, empty slots, grip/snap/close. Older sections below that mention `elev-3`/`elev-5`/`elev-3-accent` are historical accounts of the pre-tier state.

## Z-index scale

| Token | Value | Use |
|---|---|---|
| `z-base` | 0 | Decorative backdrop, or the "back" layer in a local front/back pair |
| `z-raised` | 1 | Content sitting above its own local backdrop, or the "front" layer in that same pair |
| `z-sticky` | 5 | Sticky headers, pinned within their own scroll container |
| `z-overlay` | 10 | Floating controls on top of scrollable/hoverable content |

Introduced once the Tag Pool/Recommendations tab panel started keeping both bodies permanently mounted (one hidden via `display:none`, not unmounted — see "Tag Pool and Recommendations became two tabs" below). Before this, every `z-index` in the app (`KonomiApp`'s halftone-vs-content layering, `RecommendButton`'s star layers, `ResultCard`'s flip faces, `CollapsibleSection`'s sticky header, `ScrollFadeArea`'s and the carousel's hover arrows) was a standalone ad hoc number that happened never to collide only because nothing actually overlapped anything else spatially. A coexistence moment — like a tab switch, or a sticky header and scrolling content sharing the same screen position — is exactly the case that turns "lucky" into "broken," so the scale exists now rather than after the first real collision.

`z-base`/`z-raised` describe a *local* front/back relationship within one component's own stacking context (`RecommendButton`'s two star layers vs. its button; `ResultCard`'s active vs. inactive flip face) — they don't compete with `z-sticky`/`z-overlay` globally, just with each other, locally.

One documented exception: `ResultsHeader`'s Clear ✕ button uses `z-raised` to win a hit-test against a *sibling section* (the results carousel), not a local backdrop within its own component — see "Carousel click-through vs. touch-scroll-chaining" below for why. `z-raised`'s value (1) still only needs to beat the carousel's default, unset stacking (effectively 0) at that one overlapping point; it isn't competing with `z-sticky`/`z-overlay` there either, so the token's actual *value* still behaves as documented. Only its *scope* (local-only) is stretched, for one specific, confirmed-live reason — not a precedent for using `z-base`/`z-raised` to arbitrate between arbitrary unrelated sections generally.

**A plain `position: static` element always paints *behind* any sibling that has an explicit `position` + `z-index`, regardless of DOM order — even `z-index: 0`, or another element's merely-unset-but-positioned default, beats it.** Found when `MixerBar`'s own root (no `position`/`z-index` of its own) started rendering *behind* `ResultCard`'s front face once the bar's edit-mode content grew tall enough to visually overlap the results grid above it — `ResultCard`'s front face carries `position: absolute` + `z-raised` for its own local flip-face stacking (see above), which is enough to win against any plain static sibling it happens to overlap, even one that comes later in the DOM and reads, visually, like it should be "in front." The fix was giving `MixerBar`'s root its own explicit `relative z-overlay` (the same token it already uses for its page-level stacking — see "The single box that grows" below) rather than trying to lower `ResultCard`'s. General rule: any element that needs to reliably render on top of arbitrary page content needs its *own* explicit `position` + `z-index` — being later in the DOM is not sufficient once *any* sibling anywhere in the same stacking context has its own explicit stacking.

### Carousel click-through vs. touch-scroll-chaining — `pointer-events: none` isn't free

The results carousel's `ScrollFadeArea` wrappers (`root`/`scrollRef`/`contentRef`, in `RecommendationsBody.tsx`) carry real, invisible `pt/pb-[40px]` padding reserved for the card-flip's 3D bulge (`ResultCard`'s `rotateY`, measured live at up to ~33.5px/28.5px beyond the resting card box). Because every one of those wrappers just sizes itself to fit its content, all three share the *identical* bounding rect — 40px taller above and below the visible cards than the cards themselves. That inflated top band geometrically overlaps `ResultsHeader`'s Clear ✕ button by ~24px (confirmed live via `getBoundingClientRect` on both), which used to silently swallow clicks meant for Clear ✕ — fixed, originally, by giving all three wrappers `pointer-events: none` (`ScrollFadeArea`'s `disableWrapperPointerEvents` prop) so hit-testing fell through to whatever was actually there.

That fix had an unrelated side effect nobody had reason to check at the time: `pointer-events: none` doesn't just exclude an element from *click* hit-testing — on this device/engine, it also disqualifies it from native touch-scroll-gesture-*chaining* candidacy. `scrollRef` is this carousel's actual `overflow-x-auto` viewport — the element a horizontal swipe needs to reach once it's chained up from wherever it started (a card's cover, back, or tag area). With `scrollRef` set to `pointer-events: none`, a horizontal swipe starting on a card's tag area only reached the carousel when the tag area *itself* was an active/overflowing vertical scroll container — confirmed live, on a real device, that this was the actual discriminating variable, not tag-chip `draggable` (a competing theory, ruled out the same way) and not `overflow-y` on the tag area itself (a first fix attempt gated `overflow-y-auto` on `hasOverflow`, which was independently correct in isolation but addressed the wrong element entirely and was reverted rather than shipped as dead weight).

Splitting "the box tall enough to not clip the flip bulge" from "the box that must be `pointer-events: auto` for gesture-chaining" doesn't work as a pure CSS split: any element with `overflow-x: auto` is subject to the standard CSS Overflow rule that a non-`visible` value on one axis forces the other axis's *computed* value to `auto` too — so whichever element handles the real horizontal scrolling can't be shrunk smaller than the bulge-inclusive height without either re-clipping the flip or simply recreating the identical click-through overlap at a smaller scale. The two constraints (must-be-tall, must-not-overlap-Clear✕) land on the same box either way.

**The fix: resolve the click-through concern by paint order instead of by hit-test exclusion.** `ResultsHeader`'s Clear ✕ gets `relative z-[var(--z-raised)]` so it wins the hit-test at that overlap point regardless of DOM order — the overlap region is empty, unpainted padding on the carousel side, so this can't visually cover anything real. `disableWrapperPointerEvents` is removed from the carousel's `ScrollFadeArea` entirely, so `scrollRef`/`root`/`contentRef` return to default `pointer-events: auto` and the carousel can participate in native touch-scroll-chaining regardless of whether a given card's tag area happens to be overflowing. (`RecommendationsBody`'s own grid — a separate, `pointer-events-none` div for a different reason, see that file's comment — is untouched; only the three `ScrollFadeArea`-owned wrappers changed.)

The lesson for next time: `pointer-events: none` is not just a click-hit-testing tool here — treat it as a candidate suspect any time native touch-scroll-gesture-chaining breaks near a wrapper that has it, even if the wrapper was added for an entirely unrelated (and still valid) reason.

**Debugging method, not just this bug's answer:** diagnosing this took far longer than it should have because the *container* (the scroll viewport) and the *target* (the chips inside it) were investigated in the wrong order — a `draggable`-on-chips theory got built out and only ruled out afterward. For any trapped-gesture bug — a swipe/scroll that reaches some elements but not others — do this before writing any fix:
1. **Isolate container vs. target first, live on the device**: does the gesture fail only when it starts on a specific interactive child (button, chip, draggable element), or also when it starts on empty space inside the same container with nothing under the finger? Empty-space failure means the *container* is the suspect; failure only on the child means the *target element itself* is. This one test partitions the entire theory space before any code gets read.
2. **Then read the scroll container's own computed `pointer-events`, `overflow-x`/`overflow-y`, and `touch-action`** — not the target's, not a nearby wrapper's, the actual element with `overflow-x/y: auto|scroll` that the gesture needs to reach. All three properties can independently disqualify an element from gesture-chaining candidacy, and none of them announce themselves in a way a visual inspection catches.
Skipping straight to a plausible-sounding fix (as happened here, twice — the `hasOverflow` gate, then the `draggable` theory) burns iterations on a component that was never the trap. The empty-space test plus the computed-style read is cheap, mechanical, and conclusive — do it first.

## Runtime-computed dimensions: inline styles, never interpolated Tailwind classes

Tailwind's class scanner needs the *complete* arbitrary-value class to appear as static source text to generate CSS for it — a class built by interpolating a runtime value into a template literal (`` `max-h-[${n}px]` ``) is invisible to that scanner and silently produces no rule at all, not a build error, not a runtime warning. This has been hit three separate times now: `--result-card-height` (a shared CSS custom property was the fix, not a computed class — see "Recommendations layout" below), `TagPoolBody`'s `CHIP_AREA_HEIGHT` (a literal string constant, not a template literal), and `ScrollFadeArea`'s `heightPx` prop (an inline `style={{ maxHeight }}` override, not a computed class — see "MixerBar" below). **The rule: any dimension only known at runtime — measured, dragged, or otherwise computed from live state — gets an inline style, a CSS custom property, or, if it must be a Tailwind class, a value baked in as a literal string at build time. Never a class string built by interpolating a variable.** Reaching for a template-literal arbitrary-value class is the signal to stop and use one of the other three instead, before it becomes a fourth instance of this same bug.

## A custom class named `font-sans`/`font-serif`/`font-mono` loses to Tailwind's own utility of the same name

Tailwind v4 generates its three built-in font-family utilities (`font-sans`, `font-serif`, `font-mono`) into its `utilities` layer, and utility layer always wins over `@layer base` regardless of source order — a hand-written `@layer base { .font-mono { font-family: ... } }` override of one of these three specific names can never actually apply. **The fix: override the underlying `--font-mono`/`--font-sans`/`--font-serif` token in an `@theme` block instead, so Tailwind's own utility generates the right rule in the first place — never a same-named class in `base`.** Hit exactly this trap once already: `.font-mono`'s override silently lost the fight, and Space Mono never actually loaded (confirmed via `document.fonts` staying `"unloaded"` while `font-display`/`font-body` — unrelated names, no built-in Tailwind utility to collide with — loaded fine). Fixed by moving the override into `@theme { --font-mono: ...; }` in `globals.css`. Any future custom font-family class is safe as long as its name isn't one of those three reserved words.

## `line-clamp` clips descenders — it gives zero allowance for them

`-webkit-line-clamp` (Tailwind's `line-clamp-N`) clips at exactly `N × line-height`, full stop, it has no concept of a glyph's descender extending below that boundary. Any clamped text whose final line ends in a descender (`g`/`y`/`p`/`q`/`j`) will have it hard-clipped the moment `line-height` is tight relative to the font's actual metrics, regardless of anything else on the page. Originally confirmed live in `TagSlot`'s own filled-slot tag name, back when it clamped to 2 lines at a `leading-tight` (1.05) line-height: a 2nd-line "g" clipped identically whether or not the caption below it ("TAP TO CLEAR") was even present, proving the clamp's own box is self-contained and doesn't know or care what sits below it. `TagSlot` itself no longer clamps at all. It went through two more shapes after that: briefly single-line-truncated once its own height became fixed at button-height, then (this round) wrap-and-shrink instead, a length-tiered `font-size` (see "Row 2 (combined)" below) sized so even the catalog's longest real tag name fits its fixed box without ever needing a clamp. The same descender bug and fix reappeared verbatim in `ResultCard`'s own back-face title header in between, see that section's own writeup.

**The fix is `padding-bottom` on the clamped element itself, not more `line-height`.** `overflow: hidden` (which `line-clamp` sets) clips at the element's *padding* box, not its content box, so a few px of bottom padding buys descenders real room without touching `line-height` or how many lines count as "the limit." `TagSlot` used `pb-[4px]` for this (tested live at 2/3/4px; 4px was the first value where a real descender, "Cute Girls Doing **Cute Things**", rendered its full loop with no clipping) before it dropped `line-clamp` entirely; `ResultCard`'s title header uses that exact same value now, confirmed against its own real content.

## Dashed borders: iOS WebKit clips them — accepted, not fixed

**RESOLVED 2026-07-26, by accident:** iOS WebKit's dashed-border clip (left/right segments never painted on empty states) was caused by the FRACTIONAL border width — when the border scale collapsed 2.5px → 2px (sizing unification batch 3), iOS's dash rasterizer started painting the full perimeter; user-confirmed on-device, first time since the earliest versions. History, kept for the record: outline-dashed also clipped; SVG stroke-dasharray corners slid on resize; the clip was accepted as unfixable for months. The real lesson joins the border-collapse verdict: fractional border widths are rendering coin-flips — avoid them.

## A visual gap has to match the other gap's *rendered* distance, not just reuse its token — and rotated ancestors make `getBoundingClientRect()` lie about that distance

Two independent instances now: `ResultsHeader.tsx`'s title row (`mb-[calc(var(--space-2xl)_-_7.08px)]`) and `Masthead.tsx`'s accent bar (`mt-[calc(var(--space-2xl)_-_9px)]`). Both hit the same shape of bug — a margin/gap reused the *same token* as a gap elsewhere on the page (space-2xl in both cases), on the reasoning that "same token = same gap," when what actually needs to match is the *rendered* distance between two visual edges, which isn't the same thing the moment anything else (invisible centering slack, a decorative element's own height) sits inside that margin alongside it. `ResultsHeader`'s title row is `items-center`-pinned to Clear ✕'s taller box, leaving ~7.08px of invisible slack above/below the title text itself; a flat `mb-2xl` there measured as a visibly bigger gap than the mixer's own plain 24px. `Masthead`'s accent bar sits *inside* the same margin as the "gap" — a flat `mt-2xl` before it made the real content-to-border distance `24 + 9` (the bar's own height), not 24, even though the bar itself sits flush against the true border with zero space after it. Both fixes are the same shape: `calc(var(--space-2xl) - Npx)`, where `N` is the real, measured, *already-documented* offset — margin + offset sums back to the token's own value, so the *visual* result matches the other edge instead of just the raw number.

**A third instance, different mechanism, same shape:** the film sub-tab tier's gap looked far larger than the identical token elsewhere because an **inline strut** (reserved line-space sized from a font that renders no glyph) inflated the row itself by 9px — see "The film side's second tier, and the phantom 9px inside it" under Tag Pool hierarchy below. Worth reading alongside this entry: it adds *text leading and struts* to the list of things that quietly occupy space inside a gap, and it's the case where reading the code repeatedly gave the wrong answer and only rendered-geometry measurement found the cause.

**The generalized tell: before reusing a token as-is for "the same gap," check whether anything else occupies space inside that margin on either side being compared** — invisible alignment slack (a taller sibling forcing `items-center` slack), or a real, rendered element (a decorative bar, an icon's own padding) between the margin and the boundary it's supposed to reach. If something does, the flat token will only coincidentally look right, and only at whatever size happened to be checked.

**The trap that made `Masthead`'s instance harder to verify: a rotated ancestor (`rotate-[-0.5deg]`) inflates `getBoundingClientRect()`'s reported height for a wide child.** `getBoundingClientRect()` returns an axis-aligned box in *viewport* coordinates — for a child rotated along with its ancestor, a box significantly wider than it is tall gets measurably taller once its corners are computed post-rotation (a wide rectangle's rotated corners swing further vertically than a narrow one's). Confirmed live: the accent bar's own `height: 9px` (`box-sizing: border-box`, so 9px is genuinely its whole rendered box) measured as `14.65px` via `getBoundingClientRect()` — enough to make a real ~9px shortfall (`mt-2xl` alone, before the fix above) read as an already-flush ~0px gap when checked that way, the opposite of what was actually happening. The fix isn't a different measurement trick — it's not trusting `getBoundingClientRect()` at all for anything inside a rotated element, and reading the computed CSS box-model values (`height`, `border-width`, `margin`) directly instead. `ResultsHeader` isn't rotated, so its own 7.08px was safe to confirm via `getBoundingClientRect()` directly — this trap is specific to `Masthead` (currently the only rotated container in the app) and any future one.

## What's intentionally *not* tokenized

A few categories of number show up in components but aren't part of the scale above — they're one-off implementation details, not reusable design values, so folding them into `tokens.ts` would just be noise:

- **Component-specific layout dimensions** — cover art height (114px), mixer slot height (92px), icon button size (30px), grid column minimum (208px), flex-basis breakpoints (250px/280px/460px), etc. These describe *one component's* geometry, not a shared scale. (`ResultCard`'s own overall height (`--result-card-height`) is the clearest exception — a real token specifically because a second component, the Recommendations empty-state placeholder, must always match it exactly. `--masthead-height`/`--header-row-height`/`--mixer-bar-height` are tokens for a related but different reason: not because another component must match them, but because `--result-card-height`'s own clamp formula needs each of them as an input — see "Recommendations layout" below for all four together.)
- **Decorative one-offs** — the two halftone dot patterns (9px tile on the page background, 8px tile on card covers — intentionally different, matching the original design), the starburst clip-path and its two circle sizes, badge/tilt rotation angles, theme-swatch gradient (necessarily inline — see below).

## Known intentional deviation

`TagScrollArea`'s scroll arrows (▲/▼) use `text-[8px]`, which is below the smallest defined type step (`2xs` = 10px) — and stays that way deliberately. These are functional scroll-control glyphs inside an 18×16px button, not typographic content, so they don't need to track the type scale the way body/label text does. Documented in a code comment at the call site.

## React Native portability

`src/lib/konomi/` (types, data, tokens, themes, scoring, and the `useKonomi` state hook) contains zero DOM or web-only APIs — no `document`, `window`, `HTMLElement`, or browser event types. It's plain TypeScript plus React hooks, which run the same way under React Native. The one deliberately web-only concern — HTML5 drag-and-drop — lives entirely in the web components (`TagChip`, `TagSlot`), which call into the same plain actions (`toggleTag`, `placeInSlot`, etc.) a React Native gesture handler would call.

