# Rules: app shell and masthead

- **Key and persist everything by provider-scoped ids minted at the adapter, never display strings; the UI never parses an id.** Why: film titles and tag names collide, and a string swap passes tsc, so only a grep sweep finds missed sites. Where: `src/lib/konomi/types.ts` (THE IDENTITY CONTRACT), `tagInfoById`. History: "THE IDENTITY CONTRACT — ids key everything" (`DESIGN_SYSTEM/app-shell.md`).
- **The page never scrolls: the shell is a fixed-height flex column and results takes what is left.** Why: a box resizing on a scrolling page forced MixerBar's pin and clip machinery. Where: `KonomiApp.tsx` root div, `globals.css` html/body. History: "App shell rewrite, Phase 1: a fixed-viewport" (`DESIGN_SYSTEM/app-shell.md`).
- **Morph the masthead by `calc()` off one inherited `--masthead-progress` set by a motion value; never Motion `layout`.** Why: the wordmark changes font size, and a FLIP scale blurs text and cannot scrub. Where: `Masthead.tsx`, `KonomiApp.tsx` `progress`, `MASTHEAD_*`. History: "The two discrete states became one continuous" (`DESIGN_SYSTEM/app-shell.md`).
- **Drive collapse and expand from wheel and touch deltas, never scroll position.** Why: content fits by construction, so no scroll event fires. Where: `KonomiApp.tsx` gesture effect. History: "The `scroll`-position listener above was itself replaced" (`DESIGN_SYSTEM/app-shell.md`).
- **Keep `MixerBar` outside `scrollableRef`, and make that wrapper no overflow scroller.** Why: gestures must not start on the bar; a y-scroller clipped the results bleed. Where: `KonomiApp.tsx` `scrollableRef`. History: "The `scroll`-position listener above was itself replaced" (`DESIGN_SYSTEM/app-shell.md`).
- **Collapse the masthead only on a successful recommend, never from `hasResults`.** Why: clearing re-expanded it, reported as jarring. Where: `KonomiApp.tsx` `mastheadCollapsed`. History: "`k.hasResults` was the wrong trigger" (`DESIGN_SYSTEM/app-shell.md`).
- **Play the wordmark draw on the `wm-play` class, not `:hover`; reverse with the `playbackRate` setter.** Why: `:hover` cancels before a rewind; `updatePlaybackRate` replayed fast. Where: `Masthead.tsx`, `wordmarkDrawTuning.ts`. History: "Wordmark outline-draw — hover trace & fill" (`DESIGN_SYSTEM/app-shell.md`).

## Over the byte budget, in order (cut from here first)

- **Size result cards from the `RecommendationsBody` query container, not viewport math.** Why: a percentage chain would need a height through the shared `ScrollFadeArea`. Where: `--result-card-height` in `globals.css`. History: "`--result-card-height` moved from a viewport-wide" (`DESIGN_SYSTEM/app-shell.md`).
- **On touch, call `preventDefault()` on every tracked `touchmove` from the first; on wheel, lock the axis on the first event and pass horizontal through.** Why: the browser commits to native scroll on the first move, and unlocked wheel jitter leaked carousel pans into the masthead. Where: `KonomiApp.tsx` gesture effect. History: "The `scroll`-position listener above was itself replaced" (`DESIGN_SYSTEM/app-shell.md`).
- **Exempt a gesture only under a vertical `ScrollFadeArea`, not any one.** Why: the horizontal carousel wraps the whole card row, so a blanket check exempted it all. Where: `scrollFadeOrientationAt` in `KonomiApp.tsx`. History: "The `scroll`-position listener above was itself replaced" (`DESIGN_SYSTEM/app-shell.md`).
- **Under reduced motion, jump only the automatic settle; keep the scrub live.** Why: the scrub is direct manipulation. Where: `prefersReducedMotion` in `KonomiApp.tsx`. History: "The two discrete states became one continuous" (`DESIGN_SYSTEM/app-shell.md`).
- **Every frame-level gap is the `--space-2xl` gutter, and `MixerBar` stays `sticky bottom-0`.** Why: a nonzero sticky offset inside the `overflow-hidden` shell pulled the bar off the bottom. Where: `KonomiApp.tsx` root, `MixerBar.tsx`. History: "The app frame uses one gutter" (`DESIGN_SYSTEM/app-shell.md`).
- **Do not hunt app code for a resize flicker seen only on localhost.** Why: it is Next.js's dev indicator; `devIndicators: false` would hide it. Where: `next.config.ts` (not set today). History: "A `localhost`-only black flicker during window" (`DESIGN_SYSTEM/app-shell.md`).
- **Watch the `.wm-stroke` glow filter on device, per AGENTS.md `animation-and-dataviz-stack` (composite cost); drop it if it janks.** Why: a filter on animating paths. Where: `globals.css` `.wm-stroke`. History: "Wordmark outline-draw — hover trace & fill" (`DESIGN_SYSTEM/app-shell.md`).

## Gone from the code

- The condensed sticky header (sentinel, `IntersectionObserver`, negative-margin self-cancel). Its lesson may still be worth a general rule: do not mount and unmount an in-flow element on a condition its own height can flip, or it loops; toggle opacity and `pointer-events` instead. `IntersectionObserver` now appears only in `TagPoolBody.tsx`. History: "Masthead becomes a condensed sticky header".
- `onToggleCollapsed` and the in-banner toggle, `wheelAccum`, `COLLAPSE_THRESHOLD_PX`, `EXPAND_THRESHOLD_PX`: removed when the continuous scrub landed.

## Not sure

- The part says `scrollableRef` is `overflow-y-auto` in both states. The code comment above `ref={scrollableRef}` in `KonomiApp.tsx` says that was reverted because it clipped the card flip, the shadow and the carousel arrows. I followed the code. That story is not in this part; it may be in another part.
- `AT_TOP_PX` still gates expand on `scrollableRef.scrollTop`, which can no longer move now that the wrapper does not scroll. It looks vestigial. Not checked further.
- The `--masthead-progress` measurement tip (set inline on the scroll wrapper, so a value forced on `<html>` is overridden) is a testing note, not a build rule. Left out.
