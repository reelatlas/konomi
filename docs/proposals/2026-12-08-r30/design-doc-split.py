#!/usr/bin/env python3
"""The split of DESIGN_SYSTEM.md (claude-kit R30, 2026-12-08), and its proof.

  python3 -I docs/proposals/2026-12-08-r30/design-doc-split.py write   # one time: writes DESIGN_SYSTEM/<part>.md
  python3 -I docs/proposals/2026-12-08-r30/design-doc-split.py prove   # any time: exits 1 unless nothing was lost

The old doc is read from git at BASE, never from the tree. `prove` holds three things:
  1. PARTS' line ranges cover lines 2..N of the old doc, each line once, none left out;
  2. each part's body (everything after its marker line) is byte for byte those lines, in the old order;
  3. line 1 of the old doc (its title) is line 1 of the new DESIGN_SYSTEM.md.
So every line of the old doc stands in the new doc or in a part.
"""
import os
import subprocess
import sys

BASE = "fee6b67"                     # the last commit that holds the doc whole
DOC = "DESIGN_SYSTEM.md"
FOLDER = "DESIGN_SYSTEM"
MARK = "<!-- word for word below this line: {doc} at {base}, lines {spans} -->"

# part -> (title, what it holds, [(first, last)] in the old doc's lines, 1-based, inclusive)
PARTS = {
    "foundations": ("foundations", "the token tables as they stood (colors, spacing, type, tracking, borders, radii, control heights, shadows, z-index), the theme-switch transition, and the small platform traps (inline runtime dimensions, the font-class name clash, line-clamp, dashed borders, rendered gaps, what is not tokenized)", [(2, 207), (1770, 1773)]),
    "hover-subtext": ("hover subtext and hints", "the one inline-style exception (ThemeSwitcher's swatches), the hover-subtext pattern that replaced native tooltips, GlyphCycle, and ResultCard's lock and swap hints", [(208, 290)]),
    "tag-pool": ("the tag pool", "the Tag Pool hierarchy, its tab strip and second tier, search v1 and v2, ScrollFadeArea and TagScrollArea, the Level and Sort filters, SortSelect", [(291, 545)]),
    "app-shell": ("the app shell and masthead", "the condensed sticky masthead, the fixed-viewport shell rewrite, the scroll-scrubbed morph, the wordmark outline draw, the one gutter, the identity contract, and the dev-only resize flicker", [(546, 741), (1871, 1880)]),
    "recommendations": ("the recommendations layout and the recommend draw", "the shared card height, the carousel below 1152px, card width tiers, the cover and tag filmstrip, the mixer error system, locked cards, and the two-tier recommend draw", [(742, 912), (1592, 1649)]),
    "mixer-bar": ("MixerBar", "browse and edit mode as one bar, the Filter popover, results-header metadata, the pool panel's height and persistence, sticky placement, scroll blocking, close and focus, Row 2 and its priority-hide chain, TagSlot, MatchSelector, RollingLabel and the first two Motion migrations", [(913, 1401)]),
    "mixer-bar-motion": ("MixerBar's edit-panel motion", "the open, close and resize animation from first version to Path B: the FLIP, Motion layout, the jitter rounds, containment, the composite cost, and AnimationDebugPanel", [(1402, 1591), (1881, 2018)]),
    "result-card": ("ResultCard", "card enter and exit, the stagger, locked-card FLIP, the empty-state box, the timing rework, TagCountBadge, and the back face (description, streaming chips, title)", [(1650, 1769), (1774, 1870)]),
    "motion-and-dataviz": ("motion and data viz precedent", "the case history behind each rung of the animation ladder, and the d3 architecture and patterns", [(2019, 2081)]),
    "sizing-and-header": ("the sizing and header pass", "the sizing and header unification pass of 2026-07-25 to 28: tiers, the header system, SearchField, the two responsive ladders, subtext registers, what was parked", [(2082, 2195)]),
}


def old_lines() -> list[str]:
    raw = subprocess.run(["git", "show", f"{BASE}:{DOC}"], check=True, capture_output=True).stdout.decode("utf-8")
    assert raw.endswith("\n")
    return raw[:-1].split("\n")


def spans_text(spans) -> str:
    return ", ".join(f"{a}-{b}" for a, b in spans)


def body(lines, spans) -> str:
    return "".join(line + "\n" for a, b in spans for line in lines[a - 1:b])


def header(name, title, holds, spans) -> str:
    return (
        f"# Design system log: {title}\n\n"
        f"History, moved word for word from `{DOC}` on 2026-12-08 (claude-kit R30), when that doc went back to rules and\n"
        f"reasons under its size rule (kit frontend F108). It holds {holds}.\n\n"
        f"Read by search, by component or by symptom. A value written here is what was true the day it was written:\n"
        f"the code is the source (`src/lib/konomi/tokens.ts`, `themes.ts`, `src/app/globals.css`, the `*Tuning.ts` files),\n"
        f"and a disagreement is this log being old, not a bug. \"Above\" and \"below\" in the text are as the sections stood in\n"
        f"the one doc; `{DOC}` ▸ \"Where each section went\" maps every old heading to its part. New history is added\n"
        f"at the end of the part it belongs to, under a `## ` heading that starts with its day.\n\n"
        + MARK.format(doc=DOC, base=BASE, spans=spans_text(spans)) + "\n"
    )


def write() -> int:
    lines = old_lines()
    os.makedirs(FOLDER, exist_ok=True)
    for name, (title, holds, spans) in PARTS.items():
        path = os.path.join(FOLDER, name + ".md")
        if os.path.exists(path):
            print(f"refused: {path} exists (the split is written once; new history is added by hand)")
            return 1
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(header(name, title, holds, spans) + body(lines, spans))
        print(f"wrote {path}")
    return 0


def prove() -> int:
    lines = old_lines()
    n = len(lines)
    bad = []
    seen = [0] * (n + 1)
    for name, (_, _, spans) in PARTS.items():
        for a, b in spans:
            for i in range(a, b + 1):
                seen[i] += 1
    missing = [i for i in range(2, n + 1) if seen[i] == 0]
    twice = [i for i in range(1, n + 1) if seen[i] > 1]
    if missing:
        bad.append(f"lines in no part: {missing[:10]} ({len(missing)})")
    if twice:
        bad.append(f"lines in two parts: {twice[:10]} ({len(twice)})")
    if seen[1]:
        bad.append("line 1 is the new doc's, not a part's")
    held = 0
    for name, (_, _, spans) in PARTS.items():
        path = os.path.join(FOLDER, name + ".md")
        try:
            text = open(path, encoding="utf-8", newline="").read()
        except OSError as e:
            bad.append(f"{path}: {e}")
            continue
        mark = MARK.format(doc=DOC, base=BASE, spans=spans_text(spans)) + "\n"
        at = text.find(mark)
        if at < 0:
            bad.append(f"{path}: its marker line is gone or changed")
            continue
        want = body(lines, spans)
        got = text[at + len(mark):]
        if not got.startswith(want):                  # history added after the moved text is allowed; the moved text is not touched
            bad.append(f"{path}: the moved text is not byte for byte lines {spans_text(spans)}")
            continue
        held += sum(b - a + 1 for a, b in spans)
    try:
        first = open(DOC, encoding="utf-8").readline().rstrip("\n")
    except OSError as e:
        first = None
        bad.append(f"{DOC}: {e}")
    if first is not None and first != lines[0]:
        bad.append(f"{DOC}: its first line is not the old doc's title")
    else:
        held += 1
    old_bytes = sum(len(line.encode("utf-8")) + 1 for line in lines)
    print(f"old doc at {BASE}: {n} lines, {old_bytes:,} bytes")
    print(f"held word for word: {held} of {n} lines ({held - 1} in {len(PARTS)} parts, 1 in {DOC})")
    for b in bad:
        print("FAIL", b)
    print("ok" if not bad and held == n else "NOT PROVEN")
    return 0 if not bad and held == n else 1


if __name__ == "__main__":
    os.chdir(subprocess.run(["git", "rev-parse", "--show-toplevel"], check=True, capture_output=True).stdout.decode().strip())
    sys.exit({"write": write, "prove": prove}.get(sys.argv[1] if len(sys.argv) > 1 else "", lambda: (print(__doc__), 2)[1])())
