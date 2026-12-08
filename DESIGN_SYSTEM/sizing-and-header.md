# Design system log: the sizing and header pass

History, moved word for word from `DESIGN_SYSTEM.md` on 2026-12-08 (claude-kit R30), when that doc went back to rules and
reasons under its size rule (kit frontend F108). It holds the sizing and header unification pass of 2026-07-25 to 28: tiers, the header system, SearchField, the two responsive ladders, subtext registers, what was parked.

Read by search, by component or by symptom. A value written here is what was true the day it was written:
the code is the source (`src/lib/konomi/tokens.ts`, `themes.ts`, `src/app/globals.css`, the `*Tuning.ts` files),
and a disagreement is this log being old, not a bug. "Above" and "below" in the text are as the sections stood in
the one doc; `DESIGN_SYSTEM.md` ▸ "Where each section went" maps every old heading to its part. New history is added
at the end of the part it belongs to, under a `## ` heading that starts with its day.

<!-- word for word below this line: DESIGN_SYSTEM.md at fee6b67, lines 2082-2195 -->
## Sizing & header unification pass (2026-07-25 → 28) — tiers, header system, SearchField, responsive ladders

The full batch-by-batch log with every measurement lives in
`docs/audits/SIZING_AUDIT.md` (batches 4–7); this section is the
*reference* for what the system now IS. Governing directive (user):
**variants on shared components, never clone components** — one-offs only
when a control is genuinely its own kind of thing (SearchField, below).

### What landed (reference state)

- **Two-tier control scale** — `--control-h-md` 40 / `--control-h-sm` 30;
  tier follows the row; `.touch-44` restores 44pt hit areas (see the
  Borders/Control-heights table section above).
- **Shadow tiers** — elev-1 / elev-2 / elev-2-selected / elev-4 + the
  flat-header-row ruling (see the Shadows table section above).
- **`--secondary` → `--accent`** + ActionButton `accent`-variant → `cta`
  (see Colors above; "variant names a ROLE, token names a COLOR").
- **The header treatment** — a VARIANT AXIS on the shared buttons, the
  Filter button's recipe generalized:
  - `ActionButton variant="header"` (+ `engaged` prop): REST =
    flat/`border-transparent`/transparent bg, `--muted` content,
    `glow-host` hover; ENGAGED = `--primary` fill + `--surface` content +
    `--primary` border. Borderless rest is `border-transparent`, never
    `border-0` — geometry must not shift when the frame appears.
  - `ActionButton variant="header-action"` (Clear): same flat/borderless/
    glow family, but a standing **ink fill + `--bg` text** (the
    pre-restyle inverted pair, user-settled after `--fill` and
    `--surface` trials) — an always-ready action, not a toggle.
  - Icon twins are `IconButton size="md"` with the same recipe via its
    color props. `shadow` prop off = the flat-row rule.
  - Applied to: Tag Pool (engaged = browse mode), Filters (engaged =
    popover open; renders in BOTH states since the empty-state inline
    filters moved up), Clear.
- **`SearchField.tsx`** — the global search, its OWN contained component
  BY RULING (it's a text field with focus/query state machinery — not a
  button variant; scale it by extending IT, never re-implementing):
  - One `<label>` container, icon INSIDE; engaged = focused OR live
    query → surface fill + primary border + `--primary` icon; the input
    is `[outline:none]` — the container frame IS the focus affordance
    (documented focus-regime deviation).
  - Hover glow only at REST (an engaged field doesn't re-advertise);
    label `onMouseDown` preventDefaults when already focused (kills the
    blur→refocus flicker); label `onClick` = focus + open panel, so the
    icon behaves exactly like the field.
  - **Esc ladder v3** (tagPoolNavContext): query → Esc clears
    (consumed); empty → Esc blurs AND falls through to close the panel —
    one Esc = the click-out pair.
  - `onEngagedChange` reports engagement up (ResultsHeader uses it below
    rung H3).

### The two responsive ladders (bisected 2026-07-28, 40-tier numbers)

**MixerBar (@container px against its controls wrapper; container =
viewport − 100 below the column cap — 48 gutter + 48 card padding +
2×2 border; the old "−96" never counted the borders):**
**862** full form · **580** Min Match collapses · **489** Clear gone ·
**449** Random gone (mirrored by the empty-state surfaced Random's
`@max-[449px]` — duplicated literal on purpose, Tailwind can't read a JS
constant) · slots scroll internally below ~391. RecommendButton's twin is
a VIEWPORT literal, **min-[962px]**, in THREE places (text span, icon,
and the `max-[962px]:w/px-0` width pair — miss the width pair and you get
a 40px button with overflowing text).

**Header (VIEWPORT px — deliberately NOT @container: `container-type`
implies `contain: layout` → a stacking context on the row, which would
trap the filter popover's z-popover under the pool overlay, the
documented P2 regression class; below the column cap row width =
viewport − 48, so viewport rungs are exact):**
- **min-[754]** — full form. (Before the ladder, the metadata silently
  WRAPPED to a second 70px row everywhere in ~480–750.)
- **max-[754]** — H1: the "new" readout drops its word (icons + counts
  stay; `title` keeps the word for hover/AT). Lowest-impact first.
- **max-[729]** — H2: Tag Pool + Filters + Clear ALL flip to icon twins
  at the same rung (user-ruled: one row never mixes labeled and
  icon-only action buttons). The filter popover's anchor-to-header-row
  switch (`max-[729px]:static`) rides the SAME rung by ruling.
- **max-[529]** — H3: the RESTING search collapses to a magnify icon
  button (SearchField's own `max-[529px]` overrides: fixed
  `--control-h-md` square, `gap-0` so the icon truly centers, and a
  **zero-WIDTH — not `display:none` — input**, because a `display:none`
  input can't receive focus and focus is exactly how the tap expands
  it). Engaged lifts every override → the normal active bar. While
  engaged below H3, Tag Pool + Filters hide for room (INTERIM ruling —
  re-evaluate the interaction on feel).
- Floor: the final composition fits to ~367; below that the metadata's
  flex-wrap remains the last-resort fallback.

**Conventions earned in the bisects (apply to ALL future rungs):**
1. Tailwind v4 `max-[N]`/`@max-[N]` is **STRICT `< N`** — same-N min/max
   pairs are exact complements; pairing N with N−1 leaves a 1px
   mixed-form window (found live on the Min Match label).
2. Bisect against the WORST-case content state (header: results with all
   three readouts lit), and measure natural width with shrinkable
   sub-groups at their `scrollWidth`.
3. A rung's mirrors move in lockstep or not at all — grep the number
   before changing it (449 lives in two files; 962 in one file × three
   literals).

### Subtext registers + focus regime (settled earlier in the pass)

`.text-label` (10px bold tracking-xl uppercase — static control names) ·
`.text-hint` (11px regular subtext — transient bare helpers) ·
`.tooltip-chip` (chip container + 11px regular + elev-1 — transient boxed
messages). Rule: 10 = quiet static labels, 11 = anything that talks to
you. `.focus-ring-inset` (2px, offset −2, `-webkit-focus-ring-color`) is
the app-wide focus regime; the two deviation classes are SearchField's
container-frame affordance and the collapsed single-tap-cycle controls.

### Parked (explicitly OUTSIDE this pass, user-ruled)

Wrap/truncate/hover-overflow policy re-evaluation · app-wide
hover/transition design (the header glow is the only designed hover
language so far) · empty-state middle-band re-exploration (sparse at
desktop since the filters moved up).
