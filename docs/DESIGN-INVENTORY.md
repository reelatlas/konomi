# Design inventory (generated)

Written from the code by the kit's `tooling/inventory.py`; never edited by hand. To bring it up to
date: `python3 -I ~/Projects/claude-kit/tooling/inventory.py --write`.

| part | level | built from | file |
|---|---|---|---|
| ActionButton | atom | | src/components/konomi/ActionButton.tsx |
| AnimationDebugPanel | atom | | src/components/konomi/AnimationDebugPanel.tsx |
| ArrowDownHalfIcon | atom | | src/components/konomi/icons.tsx |
| ArrowDownIcon | atom | | src/components/konomi/icons.tsx |
| ArrowRightFilledIcon | atom | | src/components/konomi/icons.tsx |
| ArrowsShuffleIcon | atom | | src/components/konomi/icons.tsx |
| ArrowUpHalfIcon | atom | | src/components/konomi/icons.tsx |
| ArrowUpIcon | atom | | src/components/konomi/icons.tsx |
| CheckIcon | atom | | src/components/konomi/icons.tsx |
| CloseIcon | atom | | src/components/konomi/icons.tsx |
| DiceIcon | atom | | src/components/konomi/icons.tsx |
| EraserIcon | atom | | src/components/konomi/icons.tsx |
| ExistingIcon | atom | | src/components/konomi/icons.tsx |
| FilterIcon | atom | | src/components/konomi/icons.tsx |
| GlyphCycle | atom | | src/components/konomi/GlyphCycle.tsx |
| GreaterEqualIcon | atom | | src/components/konomi/icons.tsx |
| GripIcon | atom | | src/components/konomi/icons.tsx |
| IconButton | atom | | src/components/konomi/IconButton.tsx |
| LockClosedIcon | atom | | src/components/konomi/icons.tsx |
| LockOpenIcon | atom | | src/components/konomi/icons.tsx |
| NewIcon | atom | | src/components/konomi/icons.tsx |
| RatingBadge | atom | | src/components/konomi/RatingBadge.tsx |
| RollingLabel | atom | | src/components/konomi/RollingLabel.tsx |
| SearchIcon | atom | | src/components/konomi/icons.tsx |
| SideSwitchIcon | atom | | src/components/konomi/icons.tsx |
| SortIcon | atom | | src/components/konomi/icons.tsx |
| TagChip | atom | | src/components/konomi/TagChip.tsx |
| TagCountBadge | atom | | src/components/konomi/TagCountBadge.tsx |
| TagIcon | atom | | src/components/konomi/icons.tsx |
| TagPoolIcon | atom | | src/components/konomi/icons.tsx |
| TagSlot | atom | | src/components/konomi/TagSlot.tsx |
| TitleWithSubtitle | atom | | src/components/konomi/TitleWithSubtitle.tsx |
| WordmarkDraw | atom | | src/components/konomi/WordmarkDraw.tsx |
| LevelSelector | molecule | GlyphCycle, RollingLabel | src/components/konomi/LevelSelector.tsx |
| MatchSelector | molecule | RollingLabel | src/components/konomi/MatchSelector.tsx |
| RecommendButton | molecule | ActionButton, ArrowRightFilledIcon | src/components/konomi/RecommendButton.tsx |
| ScrollFadeArea | molecule | IconButton | src/components/konomi/ScrollFadeArea.tsx |
| SearchField | molecule | SearchIcon | src/components/konomi/SearchField.tsx |
| SortSelect | molecule | RollingLabel | src/components/konomi/SortSelect.tsx |
| ThemeSwitcher | molecule | GlyphCycle | src/components/konomi/ThemeSwitcher.tsx |
| FilterControls | organism | LevelSelector, SortIcon, SortSelect, TagIcon | src/components/konomi/FilterControls.tsx |
| KonomiApp | organism | Masthead, MixerBar, RecommendationsBody, ResultsHeader, TagPoolOverlay | src/components/konomi/KonomiApp.tsx |
| Masthead | organism | SideSwitchIcon, ThemeSwitcher, WordmarkDraw | src/components/konomi/Masthead.tsx |
| MixerBar | organism | ActionButton, DiceIcon, EraserIcon, GreaterEqualIcon, IconButton, MatchSelector, RecommendButton, ScrollFadeArea, TagIcon, TagSlot | src/components/konomi/MixerBar.tsx |
| RecommendationsBody | organism | ActionButton, DiceIcon, IconButton, ResultCard, ScrollFadeArea | src/components/konomi/RecommendationsBody.tsx |
| ResultCard | organism | ArrowsShuffleIcon, IconButton, LockClosedIcon, LockOpenIcon, RatingBadge, ScrollFadeArea, TagCountBadge, TagScrollArea | src/components/konomi/ResultCard.tsx |
| ResultsFilterButton | organism | ActionButton, FilterControls, FilterIcon, IconButton | src/components/konomi/ResultsFilterButton.tsx |
| ResultsHeader | organism | ActionButton, CloseIcon, ExistingIcon, IconButton, LockClosedIcon, LockOpenIcon, NewIcon, ResultsFilterButton, SearchField, TagPoolIcon | src/components/konomi/ResultsHeader.tsx |
| SectionTabStrip | organism | ScrollFadeArea | src/components/konomi/SectionTabStrip.tsx |
| TagPoolBody | organism | ScrollFadeArea, SectionTabStrip, TagChip | src/components/konomi/TagPoolBody.tsx |
| TagPoolOverlay | organism | ArrowDownHalfIcon, ArrowDownIcon, ArrowUpIcon, CloseIcon, GripIcon, IconButton, TagPoolBody | src/components/konomi/TagPoolOverlay.tsx |
| TagScrollArea | organism | ScrollFadeArea, TagChip | src/components/konomi/TagScrollArea.tsx |
| layout | template | | src/app/layout.tsx |
| anime/page | page | KonomiApp | src/app/anime/page.tsx |
| error | page | ActionButton | src/app/error.tsx |
| film/page | page | KonomiApp | src/app/film/page.tsx |
| global-error | page | | src/app/global-error.tsx |
| loading | page | | src/app/loading.tsx |

58 parts: 33 atoms, 7 molecules, 12 organisms, 1 template, 5 pages, 0 unsure.
Tokens: src/lib/konomi/tokens.ts (20 named values), src/lib/konomi/themes.ts (17 named values), src/app/globals.css (67 named values).

## Foundations

| role | tokens | names |
|---|---|---|
| color | 28 | --accent, --bg, --cover-reflection-veil, --disabled-bg, --disabled-text, --fill, --ink, --muted, --on-accent, --on-primary, --primary, --primary-deep, ... and 16 more |
| type | 47 | --font-mono, --leading-display, --leading-tight, --text-2xl, --text-2xs, --text-3xs, --text-base, --text-cover, --text-lg, --text-md, --text-sm, --text-wordmark, ... and 35 more |
| spacing | 18 | --space-2xl, --space-3xl, --space-huge, --space-lg, --space-md, --space-page, --space-sm, --space-xl, --space-xs, SPACE.2xl, SPACE.3xl, SPACE.huge, ... and 6 more |
| size | 13 | --border-base, --border-hair, --control-h-md, --control-h-sm, --result-card-cover-height, --result-card-height, --result-card-tag-area-height, --result-card-tag-scroll-height, --z-base, BORDERS.base, BORDERS.hair, CONTROL_H.md, ... and 1 more |
| radius | 4 | --radius-chip, --radius-none, RADII.chip, RADII.none |
| shadow | 7 | --elev-1, --elev-2-selected, --elev-2, --elev-4, ELEVATION.1, ELEVATION.2, ELEVATION.4 |
| layer | 4 | --z-overlay, --z-popover, --z-raised, --z-sticky |
| other | 1 | THEMES.name |

| text style | set as | file |
|---|---|---|
| .text-hint | font-family: var(--font-mono); font-weight: 400; font-size: var(--text-xs); color: var(--subtext) | src/app/globals.css |
| .text-label | font-family: var(--font-mono); font-weight: 700; font-size: var(--text-2xs); letter-spacing: var(--tracking-xl); text-transform: uppercase | src/app/globals.css |

2 named text styles.
