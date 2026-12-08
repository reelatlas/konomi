#!/usr/bin/env python3 -I
"""konomi's AGENTS.md put in the kit's shape (claude-kit R30, my call 1; the kit's `reshape` skill, "In a project").

The file is three long blocks, so it is not cut into bullets: it gains an index, one bullet a block with its id,
its headline and its moment, and the blocks stand below it byte for byte. This script writes the copy from the
original; `prove-index.py`, which reads nothing of this one, takes the index back out and compares.

    python3 -I make-index.py <the original AGENTS.md> <the copy to write>
"""
import sys

INDEX = '''## The rules, by id

Each bullet is how a rule of this repo is found: its id, its headline and the moment it applies. The rule itself stands whole in the words it was written in: KN1 to KN3 each in a named block below (the blocks of KN2 and KN3 hold several rules each), KN4 in a section of KN3's block, KN5 in the data doc. A rule is cited by its id (`KN3`), and a block's name still finds its block. A new rule is written as a block or a section first and then gets its bullet here, with the id that `python3 -I ~/Projects/claude-kit/tooling/rules.py add "<the rule>"` says from inside this repo.

<!-- rules: 1 -->

_Read when Next.js code is written, an animation is written or changed, a visualization is built, icons sit in a container whose layout animates, a size is authored, or a source can return a different set or order on each pull._

- **KN1. Read this version's Next.js guide in `node_modules/next/dist/docs/` before writing Next.js code, and heed its deprecation notices.** The block `nextjs-agent-rules`, below. _Applies when Next.js code is written._ (konomi, 2026-06-30)
- **KN2. Stroked icons that shimmer in WebKit while their container animates are fixed by promoting the whole moving row to its own layer, only while it animates; whole-pixel geometry is hygiene, not the cure.** The block `webkit-icon-shimmer`, below: the symptom, the cause, the fix and its scope, the supporting hygiene, and what not to over-correct. _Applies when icons sit in a container whose layout animates, or a size is authored._ (konomi, 2026-07-12)
- **KN3. An animation takes the cheapest of the five rungs that fits, and the choice between Motion and the standard alternative is said before it is built.** The block `animation-and-dataviz-stack`, below: the ladder, and what holds at every rung (`prefers-reduced-motion` in both the CSS and the JS timing, `setTimeout` on a named constant over `animationend`, timing and easing as named constants in a `*Tuning.ts`, `transform` and `opacity`, a check on the device). _Applies when an animation is written or changed._ (konomi, 2026-07-14)
- **KN4. In a chart d3 does the math, React renders the DOM and Motion animates it; `d3-selection`, `d3-transition` and the `d3` monolith are never used.** The same block, under "Data viz (d3)": the locked structure and the starting defaults; the nodes' motion goes by the ladder, KN3. _Applies when a visualization is built._ (konomi, 2026-07-14)
- **KN5. A source that re-ranks is named a "PINNED SNAPSHOT", moved forward only by decision.** It stands in `DATA_SOURCING.md` under "Snapshot semantics"; the worked example is `scripts/import-tmdb.ts`. _Applies when a source can return a different set or order on each pull._ (konomi, 2026-10-28; was kit backend B46 until 2026-12-08)

'''

src, dst = sys.argv[1], sys.argv[2]
old = open(src, encoding="utf-8").read()
assert old.startswith("<!-- BEGIN:nextjs-agent-rules -->\n"), "the original does not begin with its first block"
assert "<!-- rules: 1 -->" not in old and "## The rules, by id" not in old, "the original already has an index"
assert old.count("<!-- BEGIN:") == 3 and old.count("<!-- END:") == 3, "the original is not three blocks"
open(dst, "w", encoding="utf-8").write(INDEX + old)
print(f"wrote {dst}: {len(INDEX.encode())} bytes of index above {len(old.encode())} bytes of blocks")
