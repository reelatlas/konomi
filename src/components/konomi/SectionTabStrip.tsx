"use client";

import { useEffect, useRef } from "react";
import { ScrollFadeArea } from "./ScrollFadeArea";

export interface SectionTabItem {
  key: string;
  label: string;
  selectedCount: number;
  // Search-dim ("search prunes the nav", TagPoolBody): while a search
  // query is live, tabs whose section holds no matching tag dim rather
  // than hide — hiding would reflow the strip on every keystroke (tabs
  // sliding under the pointer), dimming keeps geometry frozen while
  // signaling where matches live. Dimmed tabs stay fully clickable by
  // design: clicking one shows its (empty-with-hint) panel honestly
  // rather than dead-ending the click. Absent/false outside search.
  dimmed?: boolean;
}

interface SectionTabStripProps {
  sections: SectionTabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  // "primary" (default): the top-level section row — display face, text-lg,
  // the existing look. "secondary": the film side's subsection tier below it
  // — mono/small, matching the register of the anime Theme subsection
  // labels so the two rows read as a hierarchy, but ink/muted-colored like
  // real tabs since these ARE tabs, not inline headings.
  size?: "primary" | "secondary";
  // Element-id namespace for role=tab/aria-controls wiring — tab ids become
  // `${idBase}-tab-${key}`, and the caller's matching panel must use
  // `${idBase}-panel-${key}`. Defaults to the historical "tagpool"; the
  // subsection tier passes its own so two strips on screen never collide.
  idBase?: string;
  ariaLabel?: string;
  // False whenever this strip's own container is currently clipped to zero
  // height (MixerBar's collapsed, browse-mode `max-h-0 overflow-hidden` —
  // TagPoolBody, and this strip inside it, stay mounted the whole time, not
  // just while edit mode is open; see TagPoolBody's own top comment on why).
  // Guards the scrollIntoView effect below: confirmed live as a real bug
  // without this — a button clipped inside a zero-height ancestor still
  // reports its own natural (non-zero) offsetHeight, so there's no local,
  // DOM-only signal this component could check on its own to notice it's
  // currently invisible; the caller has to say so explicitly. Defaults to
  // true so no other caller (there are none yet, but none should have to
  // opt in for normal behavior) needs to pass this.
  visible?: boolean;
}

// Tuned against the strip's own rendered width — not a card, so no
// per-tier measurement needed the way the results carousel's card width is
// (see RecommendationsBody's getScrollStep). Verify/retune live if the tab
// count or label lengths change enough to make one click feel like too
// little or too much.
const SCROLL_STEP = 140;

// Real tablist: role=tab/tablist, aria-selected, roving tabindex (only the
// active tab is in the natural tab order; arrow keys move — and, per the
// "automatic activation" model below, also activate — the others).
export function SectionTabStrip({
  sections,
  activeKey,
  onChange,
  size = "primary",
  idBase = "tagpool",
  ariaLabel = "Tag pool sections",
  visible = true,
}: SectionTabStripProps) {
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());

  // Brings the active tab into view whenever it changes — a click already
  // scrolled there by definition, but arrow-key nav can move focus past
  // whatever's currently visible in the strip.
  //
  // A first version of this called plain scrollIntoView({ inline: "nearest",
  // block: "nearest" }) on the tab button itself, relying on it to find its
  // nearest scrollable ancestor (ScrollFadeArea's own viewport)
  // automatically, so it wouldn't need a handle to that internal element —
  // ScrollFadeArea deliberately doesn't expose one. block: "nearest" was
  // meant to keep this from also scrolling the page vertically, on the
  // (wrong) assumption that "nearest" means "never move this axis" rather
  // than what it actually means: scroll whichever nearby container CAN
  // move on that axis, by the smallest amount that satisfies it — if
  // *nothing* between this button and the document itself is vertically
  // scrollable (true here: this strip's own ScrollFadeArea viewport is
  // horizontal-only, overflow-y hidden, and nothing above it — dialogRef,
  // cardRef — sets any vertical overflow either), the browser keeps
  // walking up and lands on the document, and scrolls the whole *page*
  // vertically to satisfy "nearest." Confirmed live, twice: once while this
  // strip is mounted-but-clipped (collapsed browse mode — fixed by the
  // `visible` guard below, kept as-is), and a second time — this fix —
  // while genuinely visible, on a short (landscape/rotated) viewport:
  // opening edit mode there can leave the tab strip positioned above the
  // still-scrolled-to-the-bottom viewport's own top edge, and "nearest"
  // then smooth-scrolls the entire page upward (confirmed live: scrollY
  // dropped ~215px, correctly pulling a previously not-yet-stuck bar back
  // into sticky range) to reveal a button the user never asked to bring
  // into view — this strip's own horizontal position was the only thing
  // that ever needed correcting. Worse than just an unwanted jump: an
  // animated ("smooth") page scroll left mid-flight when the user's very
  // next tap lands is a real, moving target — whatever's on screen at that
  // exact frame is what the tap resolves against, not whatever was there
  // when the gesture started, which reads as taps hitting the wrong
  // row/control entirely (confirmed live as a distinct, separately
  // reported symptom this same call was the root cause of).
  //
  // Fixed by doing the *only* adjustment this strip ever actually needs —
  // horizontal — by hand, directly against its own known scroll viewport
  // (found via data-scroll-fade-orientation="horizontal", the same marker
  // MixerBar's own blockScrollThrough uses to identify a ScrollFadeArea
  // instance from outside it — a DOM query, not a ref, so this still
  // doesn't need ScrollFadeArea to expose one), instead of asking
  // scrollIntoView to walk the ancestor chain and improvise an axis this
  // strip was never supposed to touch.
  useEffect(() => {
    if (!visible) return;
    const tab = tabRefs.current.get(activeKey);
    const scroller = tab?.closest<HTMLElement>('[data-scroll-fade-orientation="horizontal"]');
    if (!tab || !scroller) return;
    const tabRect = tab.getBoundingClientRect();
    const scrollerRect = scroller.getBoundingClientRect();
    if (tabRect.left < scrollerRect.left) {
      scroller.scrollBy({ left: tabRect.left - scrollerRect.left, behavior: "smooth" });
    } else if (tabRect.right > scrollerRect.right) {
      scroller.scrollBy({ left: tabRect.right - scrollerRect.right, behavior: "smooth" });
    }
  }, [activeKey, visible]);

  const activeIndex = sections.findIndex((s) => s.key === activeKey);

  // "Automatic activation": arrow keys immediately switch the active
  // section (and move focus with it), not just move focus and wait for a
  // separate activate key — matching how OS-level tab strips behave, and
  // simpler than tracking focus and selection as two separate states.
  // Wraps at both ends (Home/End jump straight to the first/last tab).
  function activate(index: number) {
    const wrapped = (index + sections.length) % sections.length;
    const section = sections[wrapped];
    onChange(section.key);
    tabRefs.current.get(section.key)?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        activate(activeIndex + 1);
        break;
      case "ArrowLeft":
        e.preventDefault();
        activate(activeIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        activate(0);
        break;
      case "End":
        e.preventDefault();
        activate(sections.length - 1);
        break;
    }
  }

  return (
    // fitContent: this row's tab buttons are naturally-sized (text-based,
    // no percentage/fr sizing), so measuring/sizing this wrapper to their
    // true intrinsic width is exactly what's wanted — see ScrollFadeArea's
    // own comment on that prop for why it isn't the default for every
    // horizontal caller (the results carousel's CSS grid needs the
    // opposite: a real available width to size its own columns against).
    <ScrollFadeArea orientation="horizontal" scrollStep={SCROLL_STEP} fadeSize={12} surfaceColor="var(--surface)" fitContent restrictTouchAction>
      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className={["flex flex-nowrap items-center", size === "primary" ? "gap-[var(--space-xl)]" : "gap-[var(--space-lg)]"].join(" ")}
      >
        {sections.map((section) => {
          const active = section.key === activeKey;
          return (
            <button
              key={section.key}
              ref={(el) => {
                if (el) tabRefs.current.set(section.key, el);
                else tabRefs.current.delete(section.key);
              }}
              role="tab"
              id={`${idBase}-tab-${section.key}`}
              aria-selected={active}
              aria-controls={`${idBase}-panel-${section.key}`}
              tabIndex={active ? 0 : -1}
              type="button"
              onClick={() => onChange(section.key)}
              // flex, not the button's default inline-block: an inline-block
              // button lays its child out in an INLINE formatting context,
              // which reserves a strut sized from the BUTTON's own inherited
              // font — 16px body text at line-height 24px, a font that never
              // renders a single glyph here. The line box then resolves to
              // max(strut 24px, content 15px) = 24px, and because it's
              // baseline-aligned the 9px of phantom space lands ~8px ABOVE
              // the label and ~1px below. Measured live: it made the film
              // sub-tab tier sit 11.9px lower than a plain section's chips
              // do, with no box in the tree accounting for it. A flex
              // container has no line box and therefore no strut, so the
              // button hugs its real content. The primary tier is unaffected
              // (verified live, still exactly 30px): Anton's own 30px line
              // box already exceeded the 24px strut, so the strut was never
              // load-bearing there.
              // Dim via opacity, not a color swap: it composes with the
              // existing active/inactive ink/muted pair (both states dim
              // uniformly) and with the badge, without minting a third
              // text color. Plain CSS transition (ladder rung 1 — a
              // discrete A→B state toggle); motion-reduce turns it off.
              className={[
                "flex shrink-0 cursor-pointer items-center",
                // focus-ring-inset: these buttons sit flush against their
                // strip's own scroll-viewport clip edges (top, and the
                // first tab's left), which shaves a default outside-drawn
                // focus ring — see the utility's comment in globals.css.
                "focus-ring-inset",
                "transition-opacity motion-reduce:transition-none",
                section.dimmed ? "opacity-35" : "opacity-100",
              ].join(" ")}
            >
              {/* Primary: same font/size/style as the old CollapsibleSection
                  header labels (font-display text-lg uppercase tracking-sm)
                  — deliberately one step smaller than PanelToggleHeader's
                  text-xl toggle above it, so the two rows read as a
                  hierarchy (panel tabs, then section tabs within Tag
                  Pool) rather than one flattened row of controls. No
                  chevron — sections are tabs now, nothing to expand.
                  Secondary uses the mono/xs (11px) label register — bumped
                  from 2xs 10 (sizing unification, user-ruled 2026-07-26:
                  sub-tabs are interactive NAV, so they join the app's
                  workhorse label size; primary:sub ratio 20:11 keeps the
                  two-tier read). leading-[16px] pinned so the line box is
                  whole (11 × 1.5 = 16.5 would be fractional — AGENTS.md
                  KN2, whole-pixel hygiene); the anime Theme subsection group
                  labels follow this register (TagPoolBody). */}
              <span className="inline-flex items-center gap-[var(--space-sm)]">
                <span
                  className={[
                    size === "primary"
                      ? "font-display text-[length:var(--text-lg)] uppercase tracking-[var(--tracking-sm)]"
                      : "font-mono font-bold text-[length:var(--text-xs)] leading-[16px] uppercase tracking-[var(--tracking-xl)]",
                    active ? "text-[var(--ink)]" : "text-[var(--subtext)]",
                  ].join(" ")}
                >
                  {section.label}
                </span>
                {section.selectedCount > 0 && (
                  // Same badge recipe at both sizes (font stays 2xs 10 —
                  // the BADGE register is uniform across tiers and stays
                  // below both labels' line boxes, so "a badge appearing
                  // never changes this row's height" holds by construction).
                  // FIXED whole/even heights now (h-20 primary / h-14
                  // secondary), not padding-derived — the fixed-heights
                  // doctrine (SIZING_AUDIT §6), and the even boxes keep
                  // flex-centering offsets whole against the labels' line
                  // boxes (30 and 16): (30−20)/2 = 5, (16−14)/2 = 1 — the
                  // old 13px secondary box would have sat on a half pixel
                  // under the new 16px label line.
                  <span
                    className={[
                      "inline-flex items-center font-mono font-bold text-[length:var(--text-2xs)] leading-none bg-[var(--fill)] border-[length:var(--border-hair)] border-[var(--ink)]",
                      size === "primary" ? "h-[20px] px-[var(--space-sm)]" : "h-[14px] px-[var(--space-xs)]",
                    ].join(" ")}
                  >
                    {/* Inner BLOCK span carries text-box trimming — digits
                        have no descenders, but the mono font's line box
                        reserves a descent zone anyway, so the ink sat
                        visibly high of the badge's center (pixel-scanned
                        2026-07-26: 6px above vs 8px below on the primary;
                        user-spotted). text-box trims the line box to
                        cap-height ink, so the badge's flex centering
                        centers the GLYPHS, not the font's empty metrics —
                        the measure-ink-not-boxes lesson fixed with the
                        purpose-built property, not a half-pixel nudge.
                        On an inner `block` span, NOT the badge itself:
                        text-box applies to block containers, and the
                        badge is a flex container whose bare text child
                        doesn't get trimmed (confirmed live — the property
                        computed but changed nothing there). Engines
                        without text-box keep the old, slightly-high
                        rendering — harmless. */}
                    <span className="block [text-box:trim-both_cap_alphabetic]">{section.selectedCount}</span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </ScrollFadeArea>
  );
}
