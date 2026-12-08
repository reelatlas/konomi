"use client";

import type { ReactNode } from "react";
import type { LevelKey, SortKey } from "@/lib/konomi/types";
import { useDomain } from "./domainContext";
import { SortIcon, TagIcon } from "./icons";
import { LevelSelector } from "./LevelSelector";
import { SortSelect } from "./SortSelect";
import { setSortPref, useLevel, useSort } from "./tagPoolPrefs";

interface FilterControlsProps {
  // Level's change also prunes any tag the new level hides — that cascade
  // lives in KonomiApp's handleLevelChange, threaded down through the host
  // that renders this (ResultsFilterButton's popover). Sort has no such
  // cascade, so setSortPref (tagPoolPrefs.ts) is called directly below.
  onLevelChange: (level: LevelKey) => void;
}

// The Tag Density + Tag Sort filter fields (label + icon + control), rendered
// by the ResultsFilterButton popover in the results header: a narrow ≤312px
// dialog whose control collapse is driven by the viewport.
//
// Every field is LABEL-ON-TOP: the label stacks above its control (left-
// aligned to the control), with the icon to the left, vertically centered on the
// control. This replaced an earlier label-BESIDE layout (a flat beside row with
// the label gated at min-[434px]); its revert point is spelled out on the field
// helper below in case label-beside is ever wanted back.
//
// Until 2026-12-08 this component had a second shape, layout="inline" (the
// empty-state box's wide @container row), and a className prop. Their one
// caller went in 88ce644, and both were removed as unused; that commit's copy
// of this file holds them whole, with the inline layout's own revert point:
//   git show 88ce644:src/components/konomi/FilterControls.tsx
//
// It reduces off the VIEWPORT (plain media queries) precisely so its dialog can
// be content-sized (w-fit) and hug the filters.
//
// Progressive reduction is just the CONTROL: expanded control (all segments) →
// single-tap-cycle collapsed control. The label does not participate in the
// reduction (it's always shown, on top). See expandedHide/collapsedShow below.
export function FilterControls({ onLevelChange }: FilterControlsProps) {
  const { storagePrefix } = useDomain();
  const level = useLevel(storagePrefix);
  const sort = useSort(storagePrefix);
  const handleSortChange = (s: SortKey) => setSortPref(storagePrefix, s);

  // The expanded control shows above the collapse width, the collapsed single-
  // tap-cycle control at/below it. The query is on the VIEWPORT (plain max-,
  // Tailwind's media variant) — because the dialog hugs its own content (w-fit),
  // so it has no definite width of its own for a container query to read; a
  // container-type box ignores its content for sizing, so hugging + @container
  // are mutually exclusive. The collapse threshold is SHARED by both fields, so
  // Density and Sort drop to single-select together (requested, for
  // consistency). 369px: below it the expanded Density row (3-segment control +
  // the dialog's padding) would exceed the dialog's max-width, so both cut to
  // single-select. Live-bisected; re-check on-device.
  const expandedHide = "max-[369px]:hidden";
  const collapsedShow = "hidden max-[369px]:block";

  // Root: a LEFT-aligned flex-COL (items-start) — its two fields always sit on
  // their own rows (Density above Sort), each sized to its own content so the
  // dialog's w-max still hugs the widest of the two; only the alignment within
  // that hug is left, not right (requested — reads more naturally under the
  // on-top labels than the old right-flush). gap-y 2xl clears LevelSelector's
  // own hover hint between the rows.
  const root = "flex flex-col items-start gap-y-[var(--space-2xl)]";
  const labelBase = "text-label whitespace-nowrap"; // the label register (globals.css)

  // LABEL-ON-TOP field. A 2-column grid; DOM order is
  // [label, icon, control], placed so all three requests hold at once —
  // something a single flex axis can't do:
  //   • label   → col2 / row1 (justify-self-start) → its left edge lines up with
  //               the CONTROL (col2 is shared), NOT the icon (col1).
  //   • icon    → col1 / row2, self-center → vertically centered against the
  //               CONTROL's own row, not the whole label+control column.
  //   • control → col2 / row2.
  // The label is ALWAYS shown (moving it on top is the whole point), never
  // width-gated.
  //
  // REVERT POINT — to bring the old label-BESIDE layout back: the popover was
  // a flat label-beside row (`flex items-center gap-[var(--space-sm)]`) with
  // the label gated to appear at `min-[434px]`: restore that row + gate.
  const field = (label: string, icon: ReactNode, expanded: ReactNode, collapsed: ReactNode) => (
    <div className="grid grid-cols-[auto_auto] items-center gap-x-[var(--space-sm)] gap-y-[var(--space-sm)] shrink-0">
      <span className={`${labelBase} col-start-2 row-start-1 justify-self-start`}>{label}</span>
      <span className="col-start-1 row-start-2 self-center inline-flex">{icon}</span>
      <div className="col-start-2 row-start-2 justify-self-start">
        <div className={expandedHide}>{expanded}</div>
        <div className={collapsedShow}>{collapsed}</div>
      </div>
    </div>
  );

  return (
    <div className={root}>
      {field(
        "Tag Density",
        <TagIcon className="text-[var(--ink)]" />,
        <LevelSelector value={level} onChange={onLevelChange} />,
        <LevelSelector value={level} onChange={onLevelChange} collapsed />,
      )}
      {field(
        "Tag Sort",
        <SortIcon className="text-[var(--ink)]" />,
        <SortSelect value={sort} onChange={handleSortChange} />,
        <SortSelect value={sort} onChange={handleSortChange} collapsed />,
      )}
    </div>
  );
}
