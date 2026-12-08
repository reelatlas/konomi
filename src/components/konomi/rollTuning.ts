// The slot-machine roll's duration (RollingLabel.tsx; the collapsed forms of
// MatchSelector / LevelSelector / SortSelect). This is the SOURCE:
// animationDebugStore's ANIMATION_DEBUG_DEFAULTS imports it, RollingLabel
// animates for the store's rollDurationMs, and each caller's rollBusyRef
// gate reads the same store value (getAnimationDebugValues().rollDurationMs)
// at the moment the gate is armed, so the gate can never run a different
// length from the roll it protects (the rapid-tap WebKit compositor desync;
// see DESIGN_SYSTEM/mixer-bar.md).
//
// It stands in a file of its own, not in RollingLabel.tsx where it was
// until 2026-12-08: RollingLabel imports the store, so the store importing
// a value back from RollingLabel would load the two in a circle.
export const ROLL_DURATION_MS = 120;
