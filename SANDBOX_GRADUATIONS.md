# Sandbox → code graduations

Committed register of ideas that graduated from `_sandbox/` (exploratory, gitignored)
into real `src/` code. **Newest first.** Each row carries a **provenance tag** — grep it
to find the code site, this row, and (while it still exists) the sandbox batch's
`notes.md`. See the graduation-provenance protocol in
the kit's `skills/_shared/sandbox-framework.md` (`~/Projects/claude-kit`).

| Date | Provenance tag | From (sandbox batch) | Concept | To (code) | What / why |
| ---- | -------------- | -------------------- | ------- | --------- | ---------- |
| 2026-07-24 | `sandbox:wordmark-outline-draw/C-v5` | `_sandbox/animation/2026-07-24-wordmark-outline-draw` | C v5 (user-locked defaults) | `src/lib/konomi/wordmarkPaths.ts` + `WordmarkDraw.tsx` + `wordmarkDrawTuning.ts` + Masthead + `globals.css` .wm-* | **Outcome: SHIPPED (changed) 2026-07-24** — user-confirmed on desktop + device. Shipped beyond the sandbox snapshot: release-reversal (WAAPI playbackRate), trigger scoped to the lockup, a touch tap-toggle model, a settled two-variant release switch (`WORDMARK_RELEASE_MODE`: "reverse" main @1.8x · "finish" alternate @3x — one word to flip), and a completed-run cutoff. Full write-up in DESIGN_SYSTEM/app-shell.md "Wordmark outline-draw". Masthead wordmark becomes SVG letter paths (Anton + Zen Kaku 900, baked via opentype.js) with a hover trace-&-fill: drain → per-letter outline draw (+7px echo ghost, 1px glow) → secondary flood-flash → settle. 3300ms/220ms user-locked tuning. Scroll-morph untouched (same calcs drive svg heights). |
| 2026-07-16 | `sandbox:theme-transition/A-v5` | `_sandbox/animation/2026-07-15-theme-transition` | A v5 | `src/lib/konomi/themeTransitionTuning.ts` + theme-switch effect (KonomiApp) + `globals.css` | **Outcome: SHIPPED (changed).** Theme-switch **cross-fade** (uniform, whole-app), re-mechanised as a View Transitions dissolve + a freeze of looping animations during it. A v5's **card spring-pop** was explored in 3 variants and **REVERTED** — see drift log. |

## Drift log

- **2026-07-24 · `sandbox:wordmark-outline-draw/C-v5` · FINAL: release mode settled** — after A/B-ing
  both live, "reverse" (1.8×) is the main and "finish" (3×) the kept alternate behind
  `WORDMARK_RELEASE_MODE` (one-word switch, both first-class). Also: finish speed 2→3×; the
  rehover-after-finish fast-rate bug fixed (sync `playbackRate` setter, not async
  `updatePlaybackRate()` — pending rates linger on finished animations — plus a 1× pin on every
  fresh activation). Loop closed: SHIPPED (changed).
- **2026-07-24 · `sandbox:wordmark-outline-draw/C-v5` · touch tap-toggle** — the class-based trigger
  removed WebKit's emulated tap-hover that had made touch work incidentally (user caught it
  on-device). Touch now has its own deliberate model: tap plays forward · tap mid-flight reverses ·
  tap mid-reverse resumes forward · a completed run rests and the next tap restarts from frame one.
  Mouse/pen keep enter/leave. Reverse speed softened 2 -> 1.8 same day; completed forward runs never
  reverse on mouse-leave either (playState cutoff — end state == rest state, invisible).
- **2026-07-24 · `sandbox:wordmark-outline-draw/C-v5` · release-reversal + scoped trigger (post-graduation
  tuning, same day)** — (1) Releasing the hover now REVERSES the animation from wherever it is at 2×
  forward speed (`WORDMARK_REVERSE_SPEED`), via the Web Animations API flipping playbackRate on the
  same CSS animations — which required moving the trigger from header `:hover` to a JS-managed
  `wm-play` class (a `:hover` unmatch cancels animations before they can rewind). (2) The trigger is
  scoped to the KONOMI+ミックス lockup itself, not the whole masthead (user ruling). Vanilla WAAPI,
  not Motion — playbackRate flipping is the platform's own reversal primitive for CSS keyframes.
- **2026-07-24 · `sandbox:wordmark-outline-draw/C-v5` · accepted drift at graduation** — (1) letter
  tracking is baked into the paths at the expanded value (the text version morphed tracking
  xs→sm on collapse; not reproducible in baked geometry — invisible at collapsed sizes). (2) The
  svg layout box is the glyph extent (0.915em) vs the old 0.86 line box, so the expanded
  masthead sits ~4px taller; measured, eyeballed fine. (3) Touch has no trigger yet (hover-only
  — the touch story is an open decision).

Graduated ≠ frozen — code values get tuned in the real app after graduation, and the
sandbox concept stays reopenable. Post-graduation changes:

- **2026-07-16 · `sandbox:theme-transition/A-v5` · REVERTED (card pop)** — A v5's second half
  (a spring pop on the result cards after the dissolve) was built in 3 variants and tested
  on-device off `test/theme-pop-{subtle,full,radial}`: subtle ease-out settle · full
  bounce-0.67 spring · radial ripple staggered from the switcher. **All reverted** — animating
  the cards on a frequent, non-primary action read as unwanted motion in every variant, not
  delight. Shipped product = the cross-fade + star-freeze alone. Mechanics kept for a possible
  revisit: pop the perspective wrapper's independent `scale`/`translate` (composes with
  Motion's FLIP transform), never the flip div (iOS scroll path). A negative result, kept.
- **2026-07-16 · `sandbox:theme-transition/A-v5`** — **mechanism change → View Transitions
  API.** The box-shadow-drop and linear ease (below) didn't clear the mobile-WebKit
  tail-stall, because the cost was per-element paint (transitioning colour on every node).
  Re-implemented A v5's uniform-cross-fade *look* as a single GPU-composited page dissolve
  via `document.startViewTransition()` — Concept B's *mechanism* under A's *look*. Feature-
  detected with an instant-swap fallback; `durMs`/`ease` now time the `::view-transition-*(root)`
  animation. Sandbox A v5 snapshot unchanged. **Status: SHIPPED — confirmed smooth on-device.**
- **2026-07-16 · `sandbox:theme-transition/A-v5`** — on-device (mobile WebKit) tuning of
  the cross-fade: **dropped `box-shadow`** from the fade (Safari box-shadow interpolation
  is paint-janky at the decelerating tail) and **retuned `ease` `cubic-bezier(.4,0,.2,1)`
  → `linear`** (the S-curve's flat tail stepped in the last frames — per-frame colour
  deltas below one 8-bit step). The sandbox A v5 snapshot is unchanged.
