"use client";

import { useSyncExternalStore } from "react";
import type { LevelKey, SortKey } from "@/lib/konomi/types";

// Global (not per-section) tag pool preferences — level, sort, and the
// desktop-only pool panel resize height — shared across the pool, every
// result card, and MixerBar. Same useSyncExternalStore + localStorage
// pattern as CollapsibleSection's per-section expand state: reads/writes
// happen outside any render or effect body, so there's no hydration
// mismatch and no setState-during-effect render cascade. Level's setter
// lives in KonomiApp (see setLevelPref there is called alongside the
// mixer's prune cascade) — sort and pool-panel-height have no cascade, so
// their setters are called directly from the control that changes them.
//
// Level and sort are PER-SIDE: "Cinephile" and "Otaku" are separate
// decisions, so their keys are built from the active Domain's
// storagePrefix (callers pass it — anime's is the historical bare
// "konomi", keeping existing users' saved values; film's is "konomi:film").
// The pool panel height stays one global key — it's device ergonomics
// (how tall the sheet sits on this screen), not a catalog preference.
const levelStorageKey = (prefix: string) => `${prefix}:tagpool:level`;
const sortStorageKey = (prefix: string) => `${prefix}:tagpool:sort`;
// The tag pool panel's height, stored as a FRACTION of the current resize
// ceiling, NOT an absolute pixel height. Storing the proportion is what makes
// the panel track the window: at 70% it stays 70% of whatever the ceiling is
// as the browser resizes, at 100% it stays glued to the ceiling, etc. —
// instead of being pinned to the pixel height it happened to have when set
// (which stopped reading as the same size the moment the viewport changed).
// TagPoolOverlay multiplies this back out by its live ceiling (the card area
// it measures) and clamps there. null = never set, use the default (the
// overlay's floor). The pref dates from when the panel lived in MixerBar's
// edit mode (deleted in search v2 Phase 3), so a chosen proportion carried
// over. New key (not the old absolute-px one) so pre-fraction values are
// simply ignored and fall back to the default rather than being misread as a
// fraction.
const POOL_HEIGHT_FRACTION_KEY = "konomi:tagpool:poolPanelHeightFraction";
const DEFAULT_LEVEL: LevelKey = "1";
const DEFAULT_SORT: SortKey = "popular";

const levelListeners = new Set<() => void>();
const sortListeners = new Set<() => void>();
const poolHeightListeners = new Set<() => void>();

function isLevelKey(value: string | null): value is LevelKey {
  return value === "1" || value === "2" || value === "3";
}

function isSortKey(value: string | null): value is SortKey {
  return value === "popular" || value === "unpopular" || value === "az" || value === "za";
}

function getLevelSnapshot(prefix: string): LevelKey {
  const stored = window.localStorage.getItem(levelStorageKey(prefix));
  return isLevelKey(stored) ? stored : DEFAULT_LEVEL;
}

function getSortSnapshot(prefix: string): SortKey {
  const stored = window.localStorage.getItem(sortStorageKey(prefix));
  return isSortKey(stored) ? stored : DEFAULT_SORT;
}

// Returns the stored height FRACTION (0..1] of the ceiling, or null if never
// set / invalid. No window measurement at all: the fraction is
// viewport-independent by construction, so TagPoolOverlay multiplies it by
// its live ceiling and clamps there. Values outside (0, 1] (e.g. a stale
// absolute px under a different key, or a corrupt entry) are rejected ->
// null -> default.
function getPoolHeightFractionSnapshot(): number | null {
  const stored = window.localStorage.getItem(POOL_HEIGHT_FRACTION_KEY);
  if (stored === null) return null;
  const parsed = Number(stored);
  if (!Number.isFinite(parsed) || parsed <= 0 || parsed > 1) return null;
  return parsed;
}

// `prefix` = the active Domain's storagePrefix. Taken as an explicit arg
// (not read from useDomain() in here) because KonomiApp — the component
// that PROVIDES the domain context — is itself a caller and sits outside
// its own provider. Inline-closure getSnapshot is fine with
// useSyncExternalStore: it's re-invoked each render regardless, and the
// values it returns are primitives (stable by value).
export function useLevel(prefix: string): LevelKey {
  return useSyncExternalStore(
    (callback) => {
      levelListeners.add(callback);
      return () => levelListeners.delete(callback);
    },
    () => getLevelSnapshot(prefix),
    () => DEFAULT_LEVEL,
  );
}

export function useSort(prefix: string): SortKey {
  return useSyncExternalStore(
    (callback) => {
      sortListeners.add(callback);
      return () => sortListeners.delete(callback);
    },
    () => getSortSnapshot(prefix),
    () => DEFAULT_SORT,
  );
}

// SSR/first-paint fallback is null — window isn't available server-side to
// clamp against anyway, and null already means exactly "use the default"
// (the overlay's floor), which is the correct pre-hydration state regardless
// of what's in localStorage.
export function usePoolPanelHeightFraction(): number | null {
  return useSyncExternalStore(
    (callback) => {
      poolHeightListeners.add(callback);
      return () => poolHeightListeners.delete(callback);
    },
    getPoolHeightFractionSnapshot,
    () => null,
  );
}

export function setLevelPref(prefix: string, level: LevelKey) {
  window.localStorage.setItem(levelStorageKey(prefix), level);
  levelListeners.forEach((callback) => callback());
}

export function setSortPref(prefix: string, sort: SortKey) {
  window.localStorage.setItem(sortStorageKey(prefix), sort);
  sortListeners.forEach((callback) => callback());
}

// Stores the pool height as a fraction (0..1] of the current ceiling. Callers
// pass height/ceiling (see TagPoolOverlay's persist sites); clamped to (0, 1] here so a
// tiny rounding overshoot at max still reads back as a valid fraction.
export function setPoolPanelHeightFraction(fraction: number) {
  const clamped = Math.min(1, Math.max(0.0001, fraction));
  window.localStorage.setItem(POOL_HEIGHT_FRACTION_KEY, String(clamped));
  poolHeightListeners.forEach((callback) => callback());
}
