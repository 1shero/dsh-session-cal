# Changelog

All notable changes to `dsh-session-cal` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.1] - 2026-12-18

### Added

- **Default Session-Title Block Labels & Smooth GPU Hover-Swap (`src/shared/schedule-model.ts`, `src/client/kit.tsx`, `src/client/ScheduleGridCard.tsx`, `src/client/ScheduleSidebar.tsx`, `src/client/ScheduleTransposedView.tsx`, `src/client/ScheduleView.tsx`, `src/client/styles.ts`, `docs/demo/index.html`)**:
  - Added a 2-option segmented toggle in the Options dropdown (**Default Block Label / 时间块默认标签**: `Session Title` | `Workspace`, persisted as `blockLabelMode`, defaulting to `'session'` since workspaces are already distinguished by the 16-color palette).
  - Implemented pure-CSS GPU vertical cross-fade hover swapping (`160ms`, zero React re-renders, `prefers-reduced-motion` aware) across Standard Vertical Grid cards (`.sc-ev:hover`), Agenda Sidebar items in both block and message granularities (`.sc-agenda-item:hover`), and Transposed View left session cells (`.sc-tp-cell-left:hover`).
  - Automatically deduplicates untitled sessions (`sessionTitle` empty or identical to `block.title`) by falling back cleanly to `workspaceName` with no redundant swap, and preserves horizontal readability in Transposed View (`DEFAULT_TRANSPOSED_TABLE_WIDTH` raised `360px → 400px`, collapsed right tag capped at `clamp(72px, 26%, 156px)` with `flex: 1 1 0%` message column, and automatic full-width expansion when a multi-message block is unfolded).
- **Single-Message Block Hover Tooltips (`src/client/ScheduleGridCard.tsx`, `src/client/ScheduleTransposedView.tsx`, `src/client/ScheduleView.tsx`, `docs/demo/index.html`)**:
  - Enabled message hover tooltips on single-message cards in Standard Vertical View (full-card hover, cleared on click) and on single-message left cells in Transposed View (removing the conflicting native browser `title` tooltip), matching multi-message and child-row hover ergonomics.

### Changed

- **Session-Title-First Hover & Scrub Tooltips (`src/client/ScheduleView.tsx`, `src/client/ScheduleTransposedView.tsx`, `docs/demo/index.html`)**:
  - Updated message hover tooltips (`sc-hover-tip`) to always display the workspace-colored session title (falling back to workspace name only for untitled sessions); single-message blocks omit redundant `#1` and display block duration (`HH:mm–HH:mm (12m) · Session Title`), while multi-message blocks keep `#N`.
  - Updated Transposed View **Block Scrub Tooltips** to show the colored session title in the top-left header and omit repeated per-item workspace names (keeping only the workspace color dot), and updated **Day Scrub Tooltips** to show colored session titles beside each color dot.

### Docs

- Refreshed 1080p dual-theme README showcase screenshots (`demo-schedule-*.jpg`, `demo-transposed-*.jpg`) to reflect default session-title labels and `400px` transposed layout, updated `docs/wiki/user-guide.md`, and expanded the Vitest suite to 79 tests across 9 suites.

## [0.2.0] - 2026-12-18

### Credits

- Special thanks to [@girlsleague](https://github.com/girlsleague) for suggesting the **Transposed View** layout and **Weekday / 5-Day Workweek selection** features!

### Added

- **Transposed Split-Table + Horizontal Waterfall View & Pure-GPU Motion Engine (`src/client/ScheduleTransposedView.tsx`, `src/client/transposed-motion.ts`, `src/client/ScheduleView.tsx`, `src/client/styles.ts`, `docs/demo/index.html`)**:
  - Added a topbar layout toggle (`⇄`) switching between the standard vertical time grid (dates as columns, hours as rows) and a transposed split-table horizontal waterfall layout (dates as rows, hours as columns) with resizable split divider (`240px–560px`).
  - Implemented 3-level progressive disclosure (**Day summary → Session block → Individual user message**): collapsed days show multi-workspace 20px summary bars with message-level hover scrub tooltips (click to expand & highlight the exact message); expanded days hide their summary bar and turn the blank timeline track into a collapse hotzone; expanded multi-message blocks hide their duplicate title & bar, display `start–end` + duration in the left header, and unfold `#1/#2/...` child message rows with unified 9px horizontal pill bars.
  - Built a zero-jank pure-GPU expand/collapse engine modeled on compositor-only primitives: collapsed subtrees are unmounted, per-row background grid divs are replaced by pure CSS `background-image` gradients (`~90%` fewer DOM nodes), strict two-pass Read-Then-Write WAAPI FLIP animates sibling shifts (`<= 48` rows), and a Retracting Content Veil (`overflow: hidden` + inner `translateY`) smoothly glides large collapses without layout thrashing.
  - Scoped detail popover opening strictly to explicit interactive targets (left session/message hit areas and right timeline pills) so clicking whitespace cleanly dismisses open popovers or collapses rows.
- **Week-View Arbitrary Weekday Hiding & Temporary Reveal (`src/shared/schedule-model.ts`, `src/client/ScheduleView.tsx`, `src/client/ScheduleSidebar.tsx`, `src/client/state.ts`, `docs/demo/index.html`)**:
  - Added Week-view weekday visibility toggles in the Options dropdown (hide any 1–6 weekdays, with one-click **5-day workweek** hiding Sat & Sun and one-click restore-all), displaying an active `N天` / `N days` pill in the topbar and dimming hidden weekday columns on the mini-month calendar.
  - Clicking a hidden weekday on the mini-month calendar or scrolling the Agenda onto a hidden date that has recorded activity temporarily reveals that day in-place with an inline dismiss chip (auto-clearing on range/span switches).
- **16-Color Dual-Theme Mineral Palette, Collision-Free Defaults & Custom `#RRGGBB` Picker (`src/shared/schedule-engine.ts`, `src/shared/schedule-model.ts`, `src/host/schedule-service.ts`, `src/client/ScheduleSidebar.tsx`, `src/client/styles.ts`, `docs/demo/index.html`)**:
  - Expanded the built-in palette from 8 to 16 calibrated dual-theme mineral swatches (`teal, ochre, indigo, terracotta, moss, plum, umber, steel, coral, jade, cyan, violet, amber, rose, olive, slate`).
  - Added deterministic collision-free swatch assignment (`assignCollisionFreeSwatches`, ordered by `createdAt asc, normalizedPath asc, id asc` before permanent-exclusion filtering) so up to 16 workspaces never share duplicate default colors and hiding/adding workspaces never shifts existing assignments.
  - Upgraded the workspace swatch popover to a 4×4 preset grid plus native color picker, `#RRGGBB` hex input, and Reset button, with automatic WCAG relative-luminance text contrast clamping for both dark and light themes.
- **Week View Hide Message Times Toggle (`src/client/ScheduleGridCard.tsx`, `src/client/ScheduleView.tsx`, `src/client/state.ts`, `src/shared/i18n.ts`, `src/shared/types.ts`, `docs/demo/index.html`)**:
  - Added a client UI option `hideWeekMsgTime` (`周视图隐藏消息时间` / `Hide message times in Week view`, enabled by default) in the Options dropdown (`显示与过滤`) to hide per-message leading timestamps (`.sc-msg-time`) inside multi-message cards in Week view (including while in-card scroll is open), freeing horizontal space for prompt text while keeping the card header time and hover tooltip intact; Day and 3-Day views are unaffected.
  - Synced the toggle into `docs/demo/index.html` and aligned its narrow-card `.sc-msg-time` fallback container query from `156px` to `96px` so toggling off in Week view reveals timestamps as expected.

### Changed

- **Align Card Badge Option to Message Count & Enable by Default (`src/client/ScheduleGridCard.tsx`, `src/client/ScheduleView.tsx`, `src/client/state.ts`, `src/shared/i18n.ts`, `src/shared/types.ts`, `docs/demo/index.html`)**:
  - Removed the legacy `{turnCount}轮` card pill and renamed `showTurnBadge` / `optShowTurnBadge` to `showMessageBadge` / `optShowMessageBadge` (`卡片显示消息条数徽章` / `Show message count badge`), defaulting to `true` (existing users with legacy `showTurnBadge: false` in `localStorage` upgrade smoothly to enabled).
  - Bound the option directly to the interactive `N条` pill on multi-message cards (`>= 2` messages), omitting `1条` on single-message cards; when toggled off, unlocking in-card scroll via `+N` / `+ 其余 N 条消息` still temporarily displays `N条 ↕` so users can collapse it back.
  - Synced the same behavior and default-enabled state into the interactive demo playground (`docs/demo/index.html`) and updated user documentation (`docs/wiki/user-guide.md`).

### Fixed

- **Mini-Month Calendar Pip Alignment with Active Filters (`src/shared/schedule-model.ts`, `src/client/ScheduleView.tsx`)**:
  - Filtered mini-month workspace dots (`buildFilteredMonthPips`) against active workspace visibility checkboxes, search query, and archived/short-block filters so sessions hidden in the Filter panel no longer leave orphan dots on the mini-month calendar.

### Docs

- Refreshed 1080p dual-theme (`dark` / `light`) README showcase screenshots for both the standard vertical timeline (`demo-schedule-*.jpg`) and the new transposed horizontal waterfall + 5-day workweek view (`demo-transposed-*.jpg`).
- Added `?layout=transposed`, `?span=week|3day|day`, `?hideDays=0,6`, and `?tpDemo=1` URL query parameters to the interactive playground (`docs/demo/index.html`), and expanded the Vitest suite to 74 tests across 9 suites.

## [0.1.3] - 2026-12-17

### Added

- **One-Click Close & Layered `Esc` Return to Original Conversation (`src/client/host-nav.ts`, `src/client/ScheduleView.tsx`, `src/client/styles.ts`)**:
  - Added a compact `×` close button with subtle vertical divider at the far right of the topbar (and a "Back to Chat" fallback button in the unavailable state) that calls `layout.selectPanel(null)` on DSH `0.3.0+` (with automatic `layout.selectPanel('conversation')` fallback on DSH `0.2.2`), returning directly to the user's untouched original conversation without searching the sidebar.
  - Extended the `Esc` priority cascade (`file context menu → settings modal → options/sort/swatch popovers → detail popover → close schedule panel`) while safely ignoring editable inputs, IME composition, `defaultPrevented` events, and external host dialogs.
  - Synced the close button and layered `Esc` behavior into the interactive demo playground (`docs/demo/index.html`) and refreshed the 1080p dark/light README screenshots.

## [0.1.2] - 2026-12-17

### Changed

- **Agenda Granularity Toggle Alignment (`src/client/ScheduleSidebar.tsx`, `src/client/kit.tsx`, `src/client/styles.ts`)**:
  - Replaced text labels with crisp 14px SVG icons (`blocks` / `messages`), `32×32` circular pill sizing, tactile press scale, light-theme soft shadow, and tinted accent active styling matching the interactive demo.
- **Mini-Month & Today Styling / Motion Alignment (`src/client/ScheduleSidebar.tsx`, `src/client/styles.ts`)**:
  - Styled unfocused Today in blue (`--sc-accent`) and focused dates (including Today) as solid blue circular chips, aligned the main grid Today column header pill, switched the visible date range pill to neutral `--sc-range-bg` with per-row `range-start` / `range-end` / `range-solo` rounding, added smooth focus-pop & press transitions, and synchronized month-title + grid slide animations on month navigation.

## [0.1.1] - 2026-12-17

### Fixed

- **Cancelled & Gapped Turn End-Time Reconstruction (`src/shared/turn-extractor.ts`)**:
  - Seal active turns on `turn/end` (including `aborted`, `canceled`, `cancelled`, `interrupted`, `error`, `max-tokens`, `stopped`) and on new `turn/start` transitions so cancelled un-replied prompts are never merged with a later user message hours later.
  - Prevent consecutive un-replied `user/message` merges across gaps exceeding 10 minutes even when logs omit `turn/end`, and cap delayed abnormal `turn/end` timestamps so overnight cancels cannot stretch `endTs` across idle sleep hours.
  - Bumped derived SQLite cache to **schema v3** (`src/host/schedule-store.ts`): healthy sessions upgrade in-place with zero IPC re-scan, while sessions containing a single turn longer than 30 minutes stay queued for automatic re-extraction.
- **Narrow-Window Topbar Date Protection (`src/client/styles.ts`, `docs/demo/index.html`)**:
  - Progressively hide the `"净投入"` / `"Net"` label first (`scbarleft <= 440px`) and hide the entire net-duration pill on narrower layouts (`<= 370px`) so the date range title remains readable without premature truncation.

### Docs

- Added 1080p dual-theme (`dark` / `light`) unobstructed JPG showcase screenshots in `README.md` with automatic `<picture>` theme switching.
- Added the LINUX DO community badge link in `README.md`.

## [0.1.0] - 2026-12-16

First public open-source release of **`dsh-session-cal`** — a standalone TypeScript workspace session calendar plugin extracted and refined from [`dsh-pinocchio`](https://github.com/1shero/dsh-pinocchio).

### Added

- **Pure Stage 0 Zero-Token Calendar Engine (`src/shared/`)**:
  - Deterministic Stage 0 turn extraction from native DSH session events (`user_message`, `assistant_message`, tool calls, file edits) with zero LLM calls and zero token consumption.
  - Automatic folding of system continuations (`task_notification`, `auto_continue`, `system_continuation`) onto the preceding human turn, while surfacing external `cron` triggers and live in-flight status.
  - Configurable silent-gap splitting (`15m` / `30m` / `60m`), midnight cross-day half-open slicing, parallel overlap deduplication for net focus duration, and Fork Active Mainline Priority deduplication.
- **Fantastical-Inspired Interactive UI (`src/client/`)**:
  - Day / 3-Day / Week time grids with a fixed 3-column CSS grid topbar that keeps the view switcher centered regardless of date range or net-duration text width.
  - Multi-message time-block cards showing chronological user prompts directly inside each block, with click-to-unlock in-card scrolling and zero-rerender hover tooltips.
  - Synchronized 3-way navigation across Mini-Month Calendar, Agenda Sidebar, and Time Grid, supporting unbounded historical/future manual scrolling.
  - Dual-granularity Agenda Sidebar toggling seamlessly between **per-block** and **per-message** listings, aligned with the 2-row stacked card layout and sticky daily summaries.
  - 8-swatch mineral workspace palette with deterministic path-hash defaults, custom per-workspace color overrides, sorting (`updatedAt` / `createdAt` / `name`), temporary visibility checkboxes, and Solo filter.
  - Directional detail popover with drag repositioning, native session jump (`uiWorkspace.openSession`), native DSH right-sidebar file preview (`sidebarRight.openResource`), OS file open (`desktopFiles.open`), path copy, and native session archive/unarchive.
  - Native DSH Settings section (`settings.section`, `order: 62`) plus quick-access modal from the Options popover.
- **Host-Level Exclusion & Workspace Membership Truth (`src/host/`)**:
  - Strictly aligns visible sessions with DSH sidebar `workspace.sessionIds[]` membership so detached/orphan background sessions do not pollute the calendar, while preserving native Sidechat and subagent descendants when toggled on.
  - Permanent Host-level exclusion stored in `<DATA_DIR>/settings.json`: hide specific workspace IDs, directory path prefixes, or case-insensitive title/opening-message keywords, plus automatic internal-workspace detection (`internal-workspace/*`).
- **High-Performance WASM SQLite Indexing Pipeline**:
  - Pure WebAssembly `sql.js` derived cache (`<DATA_DIR>/schedule-index.db`, schema v2) with in-place v1 → v2 migration and automatic corrupt-DB backup + rebuild.
  - Incremental tail scanning via `stopAtSeq`, batched SQLite transactions with 500ms debounced atomic disk flushes, 4-wide light-session concurrency with isolated heavy-session slot (`> 3000` seq), visible-window prioritization + background drain, fast-path SQLite detail reads, fingerprint-aware 10-minute corrupt-log backoff, lazy orphan row pruning, warm response caching, and zero-RPC in-window client view switching.
- **Security & Dual-Version DSH Compatibility**:
  - Single authenticated endpoint `POST /api/session-cal/rpc` with Fail-Closed Owner-Only authorization compatible with both **DeepSeek Harness `0.2.2-rc.5`** and **`0.3.0-rc.2`**, 256 KB body cap (`413`), and strict local path validation (`isValidLocalOpenPath`) before OS open.
  - Full coexistence isolation with `dsh-pinocchio` (dedicated route, `.sc-*` CSS namespace, `dsh.session-cal.ui.v1` localStorage key, and `%LOCALAPPDATA%\dsh-session-cal\` data directory).
- **Open-Source Tooling & Documentation**:
  - Interactive zero-backend playground (`docs/demo/index.html`) synced with all v0.1.0 features.
  - 9 Vitest test suites (43 tests), zero-BOM manifest guard (`scripts/check-manifests.mjs`), offline release packager (`scripts/build-release.mjs`), GitHub Actions CI & Release workflows, and bilingual documentation.

[0.2.1]: https://github.com/1shero/dsh-session-cal/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/1shero/dsh-session-cal/compare/v0.1.3...v0.2.0
[0.1.3]: https://github.com/1shero/dsh-session-cal/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/1shero/dsh-session-cal/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/1shero/dsh-session-cal/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/1shero/dsh-session-cal/releases/tag/v0.1.0
