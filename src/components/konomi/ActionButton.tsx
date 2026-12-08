export type ActionButtonVariant = "outline" | "filled" | "inverted" | "cta" | "header" | "header-action";
export type ActionButtonSize = "md" | "sm";

interface ActionButtonProps {
  variant: ActionButtonVariant;
  // Only meaningful for variant="cta" (RECOMMEND — renamed from "accent"
  // 2026-07-26 when the color token took that word: the variant names a
  // ROLE, the token a COLOR). Which of the two pop colors the CTA wears;
  // mirrors DEFAULT_ACCENT's options (config.ts).
  ctaColor?: "primary" | "accent";
  // Only meaningful for variant="header" (the header-row treatment,
  // user-ruled 2026-07-27, modeled on the Filter icon button's states):
  // rest = flat/transparent with --muted border+content and the shared
  // glow-host hover bloom; engaged = --primary fill with --surface
  // content (the filter's open recipe). One shared component, one
  // variant — never a cloned header component.
  engaged?: boolean;
  size?: ActionButtonSize;
  // Default true. The HEADER ROW is flat by ruling (shadow tiers,
  // 2026-07-26): any button rendered there passes shadow={false} — one
  // prop, no per-component logic, exactly as ruled ("if it's in the
  // header row, it will not apply the shadow"). Everywhere else the
  // variant's tier shadow applies (outline/filled elev-2, accent elev-4,
  // inverted none by design).
  shadow?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  // Only needed by callers whose visible children can be icon-only at some
  // breakpoint (RecommendButton, below a certain width) — a hidden/CSS-only
  // child contributes nothing to the button's accessible name, so those
  // callers need an explicit one. Every other caller's children stay
  // visible text at all times and doesn't need this.
  "aria-label"?: string;
  // For one-off, caller-specific extras that aren't a general "action
  // button" concern — e.g. RecommendButton's own `relative z-[var(--z-raised)]`
  // for its star-layer stacking. Appended after the variant/size classes so
  // it can still override them if it ever needs to.
  className?: string;
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<ActionButtonSize, string> = {
  // The common case — Random ×3, Clear ✕ (mixer), Tag Pool/Done ✓, and
  // RECOMMEND all share this size. Fixed h-[44.5px] + flex centering, not
  // py-based (this used to be px-xl/py-lg only, no explicit height) —
  // confirmed live as a real bug: two buttons with byte-identical classes
  // still rendered 0.5px apart (44.5px vs 45px) purely because their own
  // text content differs ("RECOMMEND ▸"/"Done ✓" vs "Clear ✕"/"Random ×3")
  // — different glyphs (✕/×) have slightly different font-metric ascent/
  // descent in this app's mono font, which nudges the line box's own
  // height when the button's total height is derived from
  // padding+line-height instead of an explicit value. A fixed height
  // sidesteps the whole mechanism, the same fix `sm` below already needed
  // for the identical reason (see that size's own comment) — matches
  // TagSlot/IconButton's own shared 44.5px exactly, requested directly so
  // every control in MixerBar's Row 2 (Tag Pool, Clear, the tag slots,
  // Random, Recommend) lines up pixel-for-pixel regardless of which of
  // them happens to be showing text vs. an icon in either browse or edit
  // mode. inline-flex baked in here (unlike sm) since no current `md`
  // caller needs to externally toggle its own display value the way
  // ResultsHeader.tsx's sm-sized Clear button does.
  // touch-44: the 40px tier keeps a 44pt hit area (globals.css).
  md: "touch-44 inline-flex h-[var(--control-h-md)] items-center justify-center px-[var(--space-xl)]",
  // Only Clear ✕ (Recommendations tab) uses this smaller size — confirmed
  // against the original markup, not a guess. Fixed h-[30px] + flex
  // centering, not py-based like md above: requested directly, so this
  // button's rendered height exactly matches IconButton's own size="sm"
  // box (30px) that the Filter button (ResultsFilterButton) next to it
  // uses, in both of Clear's own forms (full text and its collapsed
  // IconButton sibling, ResultsHeader.tsx) — a plain vertical-padding
  // approach can't hit an exact px target the way a fixed height can.
  // px-space-lg keeps the same horizontal breathing room the old
  // padding-only version had.
  //
  // Deliberately no `inline-flex`/`flex` here, only the alignment
  // utilities (`items-center`/`justify-center`) that need one to do
  // anything — the caller supplies the actual display value via its own
  // className (ResultsHeader.tsx toggles `hidden`/`inline-flex`
  // responsively). Baking a fixed `inline-flex` in here and then trying
  // to override it from outside would recreate the exact undefined-
  // cascade-order problem IconButton's own `display` prop exists to avoid
  // (see that component's comment) — two classes both declaring `display`
  // in the same joined string, with no guaranteed winner. A future size=
  // "sm" caller that always shows (no responsive toggle) needs to supply
  // its own unconditional `inline-flex` too.
  sm: "h-[var(--control-h-sm)] items-center justify-center px-[var(--space-lg)]",
};

// Consolidates four previously hand-rolled buttons (Random ×3, Clear ✕
// mixer, Clear ✕ Recommendations, RECOMMEND) that shared the same base type
// treatment (font-mono/bold/text-xs/tracking-xl/uppercase, border-base
// border-ink) but each duplicated it with small, easy-to-drift variations —
// see DESIGN_SYSTEM/sizing-and-header.md for the full inventory this was built from.
//
// `disabled` is handled uniformly across every variant (bg-disabled-bg/
// text-disabled-text/shadow-none/cursor-not-allowed), not special-cased to
// the "accent" variant alone — RECOMMEND is the only caller that currently
// disables, but this keeps Random/Clear's own disabled treatment defined
// and consistent for whenever (if ever) they need one, rather than a second
// disabled code path only accent variants get.
export function ActionButton({ variant, ctaColor, engaged, size = "md", shadow = true, disabled, onClick, "aria-label": ariaLabel, className, children }: ActionButtonProps) {
  const variantClasses = disabled
    ? "bg-[var(--disabled-bg)] text-[var(--disabled-text)] shadow-none cursor-not-allowed"
    : {
        // bg-transparent, not omitted — Random ×3 (variant="filled") sits
        // right next to this one and needs the same border/shadow to read
        // as a matching pair; only the fill differs.
        outline: "bg-transparent text-[var(--ink)] cursor-pointer",
        filled: "bg-[var(--fill)] text-[var(--ink)] cursor-pointer",
        // No shadow ever — the inverted look is deliberately flat.
        inverted: "bg-[var(--ink)] text-[var(--bg)] cursor-pointer",
        cta:
          ctaColor === "accent"
            ? "bg-[var(--accent)] text-[var(--on-accent)] cursor-pointer"
            : "bg-[var(--primary)] text-[var(--on-primary)] cursor-pointer",
        header: engaged
          ? "bg-[var(--primary)] text-[var(--surface)] cursor-pointer"
          : "bg-transparent text-[var(--subtext)] glow-host cursor-pointer",
        // header-action (user-ruled 2026-07-27): a header-row button that
        // IS a ready action rather than a toggle (Clear) — filled --fill
        // like the app's other take-an-action buttons — settled on the
        // INK fill (the pre-restyle inverted look, user-ruled back after
        // trying --fill and --surface), surface text, still flat and
        // borderless like its row.
        "header-action": "bg-[var(--ink)] text-[var(--bg)] glow-host cursor-pointer",
      }[variant];
  // Tier shadow as its own single emitter (never two shadow utilities in
  // one string — the cascade-order trap): ALL button variants sit at the
  // control tier elev-2 now — RECOMMEND moved down from elev-4
  // (user-ruled 2026-07-26: it stood out too much at 5; its cta color
  // already carries the emphasis). inverted = none by design;
  // shadow={false} = the header-flat rule.
  const shadowClass = disabled || !shadow ? "" : { outline: "shadow-[var(--elev-2)]", filled: "shadow-[var(--elev-2)]", inverted: "", cta: "shadow-[var(--elev-2)]", header: "", "header-action": "" }[variant];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={[
        // focus-ring-inset: the app's ONE keyboard-focus regime (user-ruled
        // 2026-07-26 — consistent everywhere; deviations only where a
        // control has its own strong deliberate focus affordance, e.g. the
        // collapsed Min Match/Density buttons). See globals.css.
        "focus-ring-inset border-[length:var(--border-base)] font-mono font-bold text-[length:var(--text-xs)] tracking-[var(--tracking-xl)] uppercase whitespace-nowrap",
        // Border colour swaps as ONE conditional emitter, never two competing
        // border-color utilities in the same string (the undefined-cascade-
        // order trap — see IconButton's `display` prop comment). Disabled uses
        // --muted, the same inactive colour the Filter button's closed border/
        // icon use (ResultsFilterButton) — requested for Clear ✕'s disabled
        // state and applied to the shared disabled treatment uniformly, so a
        // disabled button's frame reads as muted as its fill/text tokens.
        // Single border-color emitter (the cascade-order rule). The header
        // variant colors its frame by state (muted at rest, primary when
        // engaged) instead of the standard ink.
        // Header rest states are BORDERLESS by ruling (2026-07-27) —
        // border-transparent, not border-0, so geometry never shifts
        // between states; engaged brings the primary frame back.
        disabled
          ? "border-[var(--muted)]"
          : variant === "header"
            ? engaged
              ? "border-[var(--primary)]"
              : "border-transparent"
            : variant === "header-action"
              ? "border-transparent"
              : "border-[var(--ink)]",
        SIZE_CLASSES[size],
        variantClasses,
        shadowClass,
        className ?? "",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
