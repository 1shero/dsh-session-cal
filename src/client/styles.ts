/**
 * Complete `.sc-*` stylesheet for `dsh-session-cal` (Fantastical 4.2 Flat Craft).
 *
 * - Strictly `.sc-*` prefixed for 100% coexistence isolation with `dsh-pinocchio`;
 * - Follows native DSH Dark / Light theme via `--dsw-alias-*` tokens + `[data-sc-theme="light"]`;
 * - Pure 16-color low-saturation mineral workspace palette + custom hex overrides (no Stage 1 phase colors);
 * - Zero nested `backdrop-filter`;
 * - Pitfall #28 (`flex: 0 0 auto` on vertical scroll children + `min-height: 0`);
 * - Pitfall #38 (`corner-shape: round !important` override);
 * - Zero colored dots before time-block user message rows.
 */

export const SESSION_CAL_STYLE_ID = 'dsh-session-cal-styles'

export const SESSION_CAL_CSS = `
.sc-root,
.sc-root *,
.sc-root *::before,
.sc-root *::after,
.sc-settings-root,
.sc-settings-root *,
.sc-settings-root *::before,
.sc-settings-root *::after {
  box-sizing: border-box;
  corner-shape: round !important;
}

.sc-root button,
.sc-root input,
.sc-root select,
.sc-settings-root button,
.sc-settings-root input {
  font-family: inherit;
  color: inherit;
}

/* ── Root Theme Tokens (Dark default aligned with DSH) ── */
.sc-root,
.sc-settings-root {
  --sc-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Segoe UI", "Microsoft YaHei", sans-serif;
  --sc-font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Segoe UI", "Microsoft YaHei", sans-serif;
  --sc-font-mono: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  --sc-bg-base: var(--dsw-alias-bg-base, #16171a);
  --sc-bg-side: var(--dsw-alias-bg-layer-1, #1c1e22);
  --sc-bg-elev: var(--dsw-alias-card-fill, #22252b);
  --sc-bg-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.06));
  --sc-bg-row-hl: rgba(255, 255, 255, 0.042);
  --sc-bg-pill: rgba(255, 255, 255, 0.075);
  --sc-bg-subtle: rgba(255, 255, 255, 0.045);
  --sc-bg-weekend: rgba(255, 255, 255, 0.018);
  --sc-bg-today-col: rgba(10, 132, 255, 0.045);
  --sc-bg-focus-col: rgba(10, 132, 255, 0.032);
  --sc-range-bg: rgba(255, 255, 255, 0.11);
  --sc-match-bg: rgba(255, 196, 0, 0.14);
  --sc-scrub-hl-bg: rgba(10, 132, 255, 0.15);

  --sc-ink-1: var(--dsw-alias-label-primary, #f1f3f6);
  --sc-ink-2: var(--dsw-alias-label-secondary, #b2b8c2);
  --sc-ink-3: var(--dsw-alias-label-tertiary, #7c838f);
  --sc-ink-muted: var(--dsw-alias-label-caption, #666c77);

  --sc-bd-1: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.1));
  --sc-bd-2: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.065));
  --sc-bd-strong: var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.16));
  --sc-tp-half-line: rgba(255, 255, 255, 0.028);

  --sc-accent: #0a84ff;
  --sc-accent-hover: #2492ff;
  --sc-accent-soft: rgba(10, 132, 255, 0.18);
  --sc-accent-bd: rgba(10, 132, 255, 0.44);
  --sc-red: #ff5b4d;
  --sc-ok: #30d158;
  --sc-warn: #ff9f0a;

  --sc-seg-bg: rgba(255, 255, 255, 0.075);
  --sc-seg-thumb: rgba(255, 255, 255, 0.16);
  --sc-seg-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  --sc-pop-bg: #202329;
  --sc-pop-shadow: 0 18px 46px rgba(0, 0, 0, 0.52), 0 0 0 1px rgba(255, 255, 255, 0.09);
  --sc-tip-bg: #1d2026;
  --sc-sb-thumb: rgba(255, 255, 255, 0.18);
  --sc-sb-thumb-hover: rgba(255, 255, 255, 0.32);

  /* 16-Color Low-Saturation Mineral Workspace Palette (Dark) */
  --sc-ws-teal: #5da89a;
  --sc-ws-teal-bg: rgba(93, 168, 154, 0.19);
  --sc-ws-ochre: #d49c54;
  --sc-ws-ochre-bg: rgba(212, 156, 84, 0.19);
  --sc-ws-indigo: #7c92e6;
  --sc-ws-indigo-bg: rgba(124, 146, 230, 0.2);
  --sc-ws-terracotta: #d47b66;
  --sc-ws-terracotta-bg: rgba(212, 123, 102, 0.2);
  --sc-ws-moss: #84b36d;
  --sc-ws-moss-bg: rgba(132, 179, 109, 0.19);
  --sc-ws-plum: #b482cc;
  --sc-ws-plum-bg: rgba(180, 130, 204, 0.2);
  --sc-ws-umber: #b38e72;
  --sc-ws-umber-bg: rgba(179, 142, 114, 0.2);
  --sc-ws-steel: #7ba3c4;
  --sc-ws-steel-bg: rgba(123, 163, 196, 0.2);
  --sc-ws-coral: #db7485;
  --sc-ws-coral-bg: rgba(219, 116, 133, 0.2);
  --sc-ws-jade: #54b080;
  --sc-ws-jade-bg: rgba(84, 176, 128, 0.19);
  --sc-ws-cyan: #54aac2;
  --sc-ws-cyan-bg: rgba(84, 170, 194, 0.2);
  --sc-ws-violet: #9982e0;
  --sc-ws-violet-bg: rgba(153, 130, 224, 0.2);
  --sc-ws-amber: #cbb34c;
  --sc-ws-amber-bg: rgba(203, 179, 76, 0.19);
  --sc-ws-rose: #cf7ba8;
  --sc-ws-rose-bg: rgba(207, 123, 168, 0.2);
  --sc-ws-olive: #9fb255;
  --sc-ws-olive-bg: rgba(159, 178, 85, 0.19);
  --sc-ws-slate: #909ba8;
  --sc-ws-slate-bg: rgba(144, 155, 168, 0.2);

  font-family: var(--sc-font);
  color: var(--sc-ink-1);
  -webkit-font-smoothing: antialiased;
}

/* ── Native Light Theme Override ── */
.sc-root[data-sc-theme="light"],
.sc-settings-root[data-sc-theme="light"] {
  --sc-bg-base: var(--dsw-alias-bg-base, #ffffff);
  --sc-bg-side: var(--dsw-alias-bg-layer-1, #f5f6fa);
  --sc-bg-elev: var(--dsw-alias-card-fill, #ffffff);
  --sc-bg-hover: rgba(15, 23, 42, 0.055);
  --sc-bg-row-hl: rgba(15, 23, 42, 0.038);
  --sc-bg-pill: rgba(15, 23, 42, 0.065);
  --sc-bg-subtle: rgba(15, 23, 42, 0.04);
  --sc-bg-weekend: rgba(15, 23, 42, 0.022);
  --sc-bg-today-col: rgba(0, 122, 255, 0.04);
  --sc-bg-focus-col: rgba(0, 122, 255, 0.026);
  --sc-range-bg: rgba(15, 23, 42, 0.082);
  --sc-match-bg: rgba(217, 119, 6, 0.12);
  --sc-scrub-hl-bg: rgba(0, 122, 255, 0.11);

  --sc-ink-1: var(--dsw-alias-label-primary, #1c1c1e);
  --sc-ink-2: var(--dsw-alias-label-secondary, #48484e);
  --sc-ink-3: var(--dsw-alias-label-tertiary, #6e6e73);
  --sc-ink-muted: var(--dsw-alias-label-caption, #86868b);

  --sc-bd-1: var(--dsw-alias-border-l1, rgba(15, 23, 42, 0.12));
  --sc-bd-2: var(--dsw-alias-border-l2, rgba(15, 23, 42, 0.075));
  --sc-bd-strong: var(--dsw-alias-border-l3, rgba(15, 23, 42, 0.18));
  --sc-tp-half-line: rgba(15, 23, 42, 0.032);

  --sc-accent: #007aff;
  --sc-accent-hover: #0066d6;
  --sc-accent-soft: rgba(0, 122, 255, 0.12);
  --sc-accent-bd: rgba(0, 122, 255, 0.36);
  --sc-red: #e5483d;
  --sc-ok: #1f8a3e;
  --sc-warn: #c76f00;

  --sc-seg-bg: rgba(15, 23, 42, 0.065);
  --sc-seg-thumb: #ffffff;
  --sc-seg-thumb-shadow: 0 1px 3px rgba(15, 23, 42, 0.14), 0 0 0 0.5px rgba(15, 23, 42, 0.08);
  --sc-pop-bg: #ffffff;
  --sc-pop-shadow: 0 16px 42px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(15, 23, 42, 0.1);
  --sc-tip-bg: #ffffff;
  --sc-sb-thumb: rgba(15, 23, 42, 0.2);
  --sc-sb-thumb-hover: rgba(15, 23, 42, 0.36);

  /* 16-Color Mineral Palette tuned for crisp contrast on Light canvas */
  --sc-ws-teal: #2d7d70;
  --sc-ws-teal-bg: rgba(45, 125, 112, 0.12);
  --sc-ws-ochre: #a86c1c;
  --sc-ws-ochre-bg: rgba(168, 108, 28, 0.12);
  --sc-ws-indigo: #465cc2;
  --sc-ws-indigo-bg: rgba(70, 92, 194, 0.12);
  --sc-ws-terracotta: #b54d38;
  --sc-ws-terracotta-bg: rgba(181, 77, 56, 0.12);
  --sc-ws-moss: #4d8038;
  --sc-ws-moss-bg: rgba(77, 128, 56, 0.12);
  --sc-ws-plum: #824d9e;
  --sc-ws-plum-bg: rgba(130, 77, 158, 0.12);
  --sc-ws-umber: #855e42;
  --sc-ws-umber-bg: rgba(133, 94, 66, 0.12);
  --sc-ws-steel: #3f6f96;
  --sc-ws-steel-bg: rgba(63, 111, 150, 0.12);
  --sc-ws-coral: #b84458;
  --sc-ws-coral-bg: rgba(184, 68, 88, 0.12);
  --sc-ws-jade: #247d50;
  --sc-ws-jade-bg: rgba(36, 125, 80, 0.12);
  --sc-ws-cyan: #1e7a94;
  --sc-ws-cyan-bg: rgba(30, 122, 148, 0.12);
  --sc-ws-violet: #664cb8;
  --sc-ws-violet-bg: rgba(102, 76, 184, 0.12);
  --sc-ws-amber: #8f7614;
  --sc-ws-amber-bg: rgba(143, 118, 20, 0.12);
  --sc-ws-rose: #9c4876;
  --sc-ws-rose-bg: rgba(156, 72, 118, 0.12);
  --sc-ws-olive: #687a20;
  --sc-ws-olive-bg: rgba(104, 122, 32, 0.12);
  --sc-ws-slate: #5a6573;
  --sc-ws-slate-bg: rgba(90, 101, 115, 0.12);
}

.sc-root {
  width: 100%;
  height: 100%;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
  overflow: hidden;
  background: var(--sc-bg-base);
}

.sc-stage {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
  overflow: hidden;
  background: var(--sc-bg-base);
}

/* Custom thin scrollbars */
.sc-root ::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
.sc-root ::-webkit-scrollbar-track {
  background: transparent;
}
.sc-root ::-webkit-scrollbar-thumb {
  background: var(--sc-sb-thumb);
  border-radius: 99px;
}
.sc-root ::-webkit-scrollbar-thumb:hover {
  background: var(--sc-sb-thumb-hover);
}

/* ── Collapsible Fantastical Sidebar ── */
.sc-side {
  width: 266px;
  flex: 0 0 266px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--sc-bg-side);
  border-right: 1px solid var(--sc-bd-1);
  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1), flex-basis 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;
  position: relative;
  overflow: hidden;
}
.sc-side.is-collapsed {
  width: 0;
  flex-basis: 0;
  border-right-color: transparent;
}
.sc-side-inner {
  width: 266px;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* ── Mini-Month Calendar (aligned with demo) ── */
.sc-mini {
  flex: 0 0 auto;
  padding: 10px 10px 0;
  overflow: hidden;
  user-select: none;
}
.sc-mini-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  padding: 0 2px;
}
.sc-mini-title {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-family: var(--sc-font-display);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
}
.sc-mini-year {
  color: var(--sc-red);
  font-weight: 600;
}
.sc-mini-nav {
  display: inline-flex;
  gap: 2px;
}
.sc-mini-nav button {
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 120ms ease, color 120ms ease, transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-mini-nav button:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-mini-nav button:active {
  transform: scale(0.92);
}
.sc-mini-dow {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 3px;
}
.sc-mini-dow span {
  text-align: center;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--sc-ink-3);
  padding-bottom: 2px;
}
.sc-mini-dow span.is-wknd {
  color: var(--sc-ink-muted);
}
.sc-mini-dow span.is-hidden-dow {
  opacity: 0.42;
  text-decoration: line-through;
}
.sc-mini-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 3px;
  column-gap: 0;
  text-align: center;
}
.sc-mini-cell {
  position: relative;
  height: 30px;
  border: none;
  border-radius: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--sc-ink-2);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  transition: color 120ms ease, background-color 140ms ease;
}
.sc-mini-cell:hover {
  color: var(--sc-ink-1);
}
.sc-mini-cell.is-out {
  opacity: 0.3;
}
.sc-mini-cell.in-range {
  background: var(--sc-range-bg);
  color: var(--sc-ink-1);
}
.sc-mini-cell.range-start {
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
.sc-mini-cell.range-end {
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
.sc-mini-cell.range-solo {
  border-radius: 999px;
}
.sc-mini-day {
  position: relative;
  z-index: 1;
  width: 21px;
  height: 21px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 400;
  line-height: 21px;
  transition: background-color 140ms ease, color 140ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-mini-cell:hover .sc-mini-day {
  background: var(--sc-bg-hover);
}
.sc-mini-cell:active .sc-mini-day {
  transform: scale(0.9);
}
.sc-mini-cell.is-today:not(.is-focused) .sc-mini-day {
  background: transparent;
  color: var(--sc-accent);
  font-weight: 500;
}
.sc-mini-cell.is-focused .sc-mini-day,
.sc-mini-cell.is-today.is-focused .sc-mini-day {
  background: var(--sc-accent);
  color: #ffffff;
  font-weight: 600;
  animation: scMiniFocusPop 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-mini-pips {
  position: relative;
  z-index: 1;
  height: 3.5px;
  display: flex;
  align-items: center;
  gap: 2px;
}
.sc-mini-pip {
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
}
@keyframes scMiniFocusPop {
  from {
    transform: scale(0.84);
  }
  to {
    transform: scale(1);
  }
}

/* ── Sidebar Body (Agenda + Filter + Floating Bottom Dock) ── */
.sc-side-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.sc-agenda-scroll {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding: 0 0 60px;
  scroll-behavior: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.sc-agenda-scroll::-webkit-scrollbar {
  display: none;
}
.sc-agenda-scroll > * {
  flex: 0 0 auto;
}
.sc-agenda-day {
  display: flex;
  flex-direction: column;
  margin-bottom: 6px;
}
.sc-agenda-head {
  position: sticky;
  top: 0;
  z-index: 3;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 10px 4px;
  margin-bottom: 2px;
  border-radius: 0;
  background: var(--sc-bg-side);
  box-shadow: 0 -2px 0 var(--sc-bg-side);
  font-size: 11px;
  border-bottom: 1px solid var(--sc-bd-2);
}
.sc-agenda-title {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
}
.sc-agenda-main {
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-agenda-day.is-today .sc-agenda-main {
  color: var(--sc-accent);
}
.sc-agenda-sub {
  font-size: 10.5px;
  font-weight: 400;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
}
.sc-agenda-dur {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
}
.sc-agenda-empty {
  padding: 4px 10px 5px 17px;
  font-size: 10.5px;
  color: var(--sc-ink-3);
  opacity: 0.65;
}
.sc-agenda-item {
  position: relative;
  width: 100%;
  border: none;
  background: transparent;
  padding: 4.5px 10px 4.5px 17px;
  margin: 0;
  border-radius: 0;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1px;
  transition: background-color 120ms ease, transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-agenda-item::before {
  content: "";
  position: absolute;
  left: 8px;
  top: 5px;
  bottom: 5px;
  width: 2.5px;
  border-radius: 1.5px;
  background: var(--sc-ag-bar, var(--sc-ink-3));
}
.sc-agenda-item:hover {
  background: var(--sc-bg-hover);
}
.sc-agenda-item:active {
  transform: scale(0.99);
}
.sc-agenda-item.is-selected {
  background: var(--sc-accent-soft);
}
.sc-agenda-item.is-match {
  background: rgba(255, 196, 0, 0.16);
}
.sc-root[data-sc-theme="light"] .sc-agenda-item.is-match {
  background: rgba(255, 180, 0, 0.18);
}
.sc-agenda-item-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10px;
  line-height: 1.35;
  color: var(--sc-ink-3);
}
.sc-agenda-item-left {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.sc-agenda-item-time {
  font-family: var(--sc-font-mono);
  font-variant-numeric: tabular-nums;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
}
.sc-agenda-count-tag {
  font-family: var(--sc-font-mono);
  font-size: 9px;
  font-weight: 600;
  padding: 0 4px;
  height: 14px;
  line-height: 14px;
  border-radius: 999px;
  background: rgba(128, 128, 144, 0.2);
  color: var(--sc-ink-2);
  flex: 0 0 auto;
}
.sc-root[data-sc-theme="light"] .sc-agenda-count-tag {
  background: rgba(15, 23, 42, 0.08);
}
.sc-agenda-trigger-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 0 4px;
  height: 14px;
  line-height: 14px;
  border-radius: 4px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  flex: 0 0 auto;
}
.sc-agenda-item-ws {
  flex: 1 1 0%;
  min-width: 0;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
}
.sc-agenda-item-ws.sc-swap-lbl {
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: end;
}
.sc-agenda-item-ws.sc-swap-lbl > span {
  max-width: 100%;
}
.sc-agenda-item:hover .sc-agenda-item-ws.sc-swap-lbl .sc-swap-primary {
  opacity: 0;
  transform: translateY(-4px);
}
.sc-agenda-item:hover .sc-agenda-item-ws.sc-swap-lbl .sc-swap-alt {
  opacity: 1;
  transform: translateY(0);
}
.sc-agenda-item-title {
  width: 100%;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--sc-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.35;
}

/* ── Filter Pane (Workspaces Only) ── */
.sc-filter-pane {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 10px 64px;
  gap: 6px;
  overflow: hidden;
}
.sc-sec {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.sc-sec-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 4px 2px 6px;
}
.sc-sec-toggle {
  border: none;
  background: transparent;
  padding: 2px 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sc-ink-2);
  cursor: pointer;
}
.sc-sec-chev {
  display: inline-block;
  transition: transform 140ms ease;
}
.sc-sec-chev.is-closed {
  transform: rotate(-90deg);
}
.sc-sec-actions {
  display: flex;
  align-items: center;
  gap: 3px;
  position: relative;
}
.sc-micro-btn {
  border: 1px solid var(--sc-bd-2);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  border-radius: 6px;
  height: 22px;
  padding: 0 6px;
  font-size: 10.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-micro-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
  border-color: var(--sc-bd-1);
}
.sc-micro-btn.on {
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  border-color: var(--sc-accent-bd);
}
.sc-link-btn {
  border: none;
  background: transparent;
  color: var(--sc-accent);
  font-size: 11px;
  padding: 2px 4px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-link-btn:hover {
  text-decoration: underline;
}

.sc-ws-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.sc-ws-scroll > * {
  flex: 0 0 auto;
}
.sc-ws-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 6px;
  border-radius: 7px;
  cursor: pointer;
  font-size: 12px;
  user-select: none;
}
.sc-ws-row:hover {
  background: var(--sc-bg-hover);
}
.sc-ws-row.is-unchecked {
  opacity: 0.56;
}
.sc-check {
  width: 15px;
  height: 15px;
  flex: 0 0 15px;
  border-radius: 4px;
  border: 1.5px solid var(--sc-chk, var(--sc-accent));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: transparent;
}
.sc-check.is-checked {
  background: var(--sc-chk, var(--sc-accent));
}
.sc-swatch-dot {
  width: 10px;
  height: 10px;
  flex: 0 0 10px;
  border-radius: 99px;
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  cursor: pointer;
  padding: 0;
}
.sc-root[data-sc-theme="light"] .sc-swatch-dot {
  border-color: rgba(15, 23, 42, 0.22);
}
.sc-ws-name {
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--sc-ink-1);
}
.sc-ws-dur {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-ws-solo {
  display: none;
  flex: 0 0 auto;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-elev);
  color: var(--sc-ink-2);
  border-radius: 5px;
  padding: 1px 5px;
  font-size: 10px;
  cursor: pointer;
}
.sc-ws-row:hover .sc-ws-solo {
  display: inline-flex;
}
.sc-ws-row:hover .sc-ws-dur {
  display: none;
}
.sc-ws-empty {
  padding: 16px 8px;
  text-align: center;
  font-size: 11.5px;
  color: var(--sc-ink-muted);
}

/* Sort menu & hoisted 8-swatch picker */
.sc-sort-menu {
  position: absolute;
  top: 26px;
  right: 0;
  z-index: 30;
  min-width: 130px;
  padding: 4px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sc-sort-menu button {
  border: none;
  background: transparent;
  padding: 6px 8px;
  border-radius: 6px;
  text-align: left;
  font-size: 12px;
  color: var(--sc-ink-1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.sc-sort-menu button:hover {
  background: var(--sc-bg-hover);
}
.sc-sort-menu button.on {
  color: var(--sc-accent);
  font-weight: 600;
}

.sc-swatch-pop {
  position: absolute;
  z-index: 40;
  padding: 9px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 132px;
}
.sc-swatch-grid {
  display: grid;
  grid-template-columns: repeat(4, 22px);
  justify-content: space-between;
  gap: 6px;
}
.sc-swatch-opt {
  width: 22px;
  height: 22px;
  border-radius: 99px;
  border: 2px solid transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  padding: 0;
}
.sc-swatch-opt.on {
  border-color: var(--sc-ink-1);
}
.sc-swatch-sep {
  height: 1px;
  background: var(--sc-bd-2);
}
.sc-swatch-custom-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sc-swatch-native-wrap {
  position: relative;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  border-radius: 6px;
  border: 1.5px solid var(--sc-bd-strong);
  cursor: pointer;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-swatch-native-wrap.is-custom {
  border-color: var(--sc-ink-1);
}
.sc-swatch-native-input {
  position: absolute;
  inset: -4px;
  width: 32px;
  height: 32px;
  opacity: 0;
  cursor: pointer;
  border: none;
  padding: 0;
}
.sc-swatch-hex-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-1);
  font-family: var(--sc-font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  outline: none;
}
.sc-swatch-hex-input:focus {
  border-color: var(--sc-accent);
}
.sc-swatch-hex-input.is-invalid {
  border-color: var(--sc-red);
}
.sc-swatch-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sc-swatch-reset {
  width: 100%;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-2);
  background: transparent;
  color: var(--sc-ink-2);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.sc-swatch-reset:hover:not(:disabled) {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-swatch-reset:disabled {
  opacity: 0.42;
  cursor: default;
}
.sc-swatch-reset-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  flex: 0 0 7px;
}

/* ── Floating Bottom Dock + Companion Granularity Button ── */
.sc-dock-wrap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 12px;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  pointer-events: none;
}
.sc-dock {
  pointer-events: auto;
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 99px;
  background: var(--sc-pop-bg);
  border: 1px solid var(--sc-bd-1);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
}
.sc-dock button {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  padding: 5px 13px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-dock button.on {
  color: var(--sc-ink-1);
}
.sc-gran-btn {
  pointer-events: auto;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-pop-bg);
  color: var(--sc-ink-2);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.24);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 130ms ease, color 130ms ease, border-color 130ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root[data-sc-theme="light"] .sc-dock,
.sc-root[data-sc-theme="light"] .sc-gran-btn {
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.12);
}
.sc-gran-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-gran-btn:active {
  transform: scale(0.92);
}
.sc-gran-btn.is-msg {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-gran-btn.is-msg:hover {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent);
  color: var(--sc-accent);
}

/* ── Main Calendar Column & 3-Group Toolbar ── */
.sc-main {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--sc-bg-base);
  container-type: inline-size;
  container-name: scmain;
}

.sc-bar {
  flex: 0 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-base);
}
.sc-bar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  width: 100%;
  container-type: inline-size;
  container-name: scbarleft;
}
.sc-bar-center {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  justify-self: center;
  flex: 0 0 auto;
}
.sc-bar-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  min-width: 0;
  width: 100%;
}
.sc-bar-actions {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: 0 0 auto;
}
.sc-bar-sep {
  width: 1px;
  height: 15px;
  background: var(--sc-bd-1);
  flex: 0 0 auto;
}
.sc-close-btn {
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease, transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-close-btn:active {
  transform: scale(0.92);
}
.sc-icon-btn {
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: 0 0 auto;
}
.sc-opts-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 5px;
  height: 5px;
  border-radius: 99px;
  background: var(--sc-accent);
  pointer-events: none;
}
.sc-icon-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-icon-btn.on {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}

.sc-nav-capsule {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--sc-bd-1);
  border-radius: 8px;
  background: var(--sc-bg-subtle);
  overflow: hidden;
  flex: 0 0 auto;
}
.sc-nav-capsule button {
  border: none;
  background: transparent;
  height: 26px;
  padding: 0 9px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-1);
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-nav-capsule button:hover {
  background: var(--sc-bg-hover);
}
.sc-nav-capsule .sc-nav-arrow {
  width: 26px;
  padding: 0;
  color: var(--sc-ink-2);
}

.sc-range-title {
  font-family: var(--sc-font-display);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
  color: var(--sc-ink-1);
  white-space: nowrap;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-days-pill {
  flex: 0 0 auto;
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 99px;
  background: var(--sc-accent-soft);
  border: 1px solid var(--sc-accent-bd);
  color: var(--sc-accent);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease;
}
.sc-days-pill:hover {
  border-color: var(--sc-accent);
}
.sc-net-stat {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 99px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--sc-ink-2);
  white-space: nowrap;
}
.sc-net-lbl {
  color: var(--sc-ink-3);
}
.sc-net-stat strong {
  font-family: var(--sc-font-mono);
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-sync-pill {
  flex: 0 0 auto;
  font-size: 11px;
  color: var(--sc-accent);
  background: var(--sc-accent-soft);
  border: 1px solid var(--sc-accent-bd);
  padding: 2px 8px;
  border-radius: 99px;
  white-space: nowrap;
}
@container scbarleft (max-width: 440px) {
  .sc-net-lbl {
    display: none;
  }
  .sc-net-stat {
    padding: 3px 7px;
  }
}
@container scbarleft (max-width: 370px) {
  .sc-net-stat {
    display: none;
  }
}

/* Segmented control with spring sliding thumb */
.sc-seg {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 9px;
  background: var(--sc-seg-bg);
  border: 1px solid var(--sc-bd-2);
}
.sc-seg-thumb {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  border-radius: 7px;
  background: var(--sc-seg-thumb);
  box-shadow: var(--sc-seg-thumb-shadow);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), width 240ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  opacity: 0;
}
.sc-dock .sc-seg-thumb {
  top: 3px;
  bottom: 3px;
  border-radius: 99px;
}
.sc-seg button {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  height: 24px;
  padding: 0 11px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-2);
  cursor: pointer;
  white-space: nowrap;
}
.sc-seg.compact button {
  height: 22px;
  padding: 0 9px;
  font-size: 11.5px;
}
.sc-seg button.on {
  color: var(--sc-ink-1);
}

.sc-search-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-3);
  width: 164px;
  max-width: 100%;
  transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 140ms ease, background-color 140ms ease;
}
.sc-search-wrap:focus-within {
  width: 204px;
  border-color: var(--sc-accent-bd);
  background: var(--sc-bg-elev);
}
@container scmain (max-width: 900px) {
  .sc-bar {
    grid-template-columns: minmax(0, 1fr) auto;
    row-gap: 7px;
  }
  .sc-bar-center {
    justify-self: end;
  }
  .sc-bar-right {
    grid-column: 1 / -1;
    justify-content: space-between;
  }
  .sc-search-wrap {
    width: 220px;
  }
  .sc-search-wrap:focus-within {
    width: 260px;
  }
}
.sc-search {
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 12px;
  color: var(--sc-ink-1);
}
.sc-search::placeholder {
  color: var(--sc-ink-muted);
}

/* Options Popover */
.sc-pop-anchor {
  position: relative;
}
.sc-opts-pop {
  position: absolute;
  top: 34px;
  right: 0;
  z-index: 45;
  width: 268px;
  padding: 12px;
  border-radius: 12px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sc-opts-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-ink-3);
  margin-bottom: 6px;
  letter-spacing: 0.02em;
}
.sc-opts-title-sub {
  font-weight: 500;
  font-size: 10.5px;
  color: var(--sc-ink-muted);
}
.sc-dow-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 6px;
}
.sc-dow-btn {
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-3);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}
.sc-dow-btn:hover:not(:disabled) {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-dow-btn.on {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-dow-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}
.sc-dow-presets {
  display: flex;
  gap: 6px;
}
.sc-dow-preset {
  flex: 1 1 0;
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  padding: 0 6px;
  white-space: nowrap;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}
.sc-dow-preset:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-dow-preset.on {
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
  background: var(--sc-accent-soft);
}
.sc-opts-check {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 2px;
  font-size: 12px;
  color: var(--sc-ink-1);
  cursor: pointer;
}
.sc-opts-check input[type="checkbox"] {
  accent-color: var(--sc-accent);
  width: 14px;
  height: 14px;
  cursor: pointer;
}
.sc-opts-divider {
  height: 1px;
  background: var(--sc-bd-2);
}
.sc-opts-settings-btn {
  width: 100%;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-1);
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}
.sc-opts-settings-btn:hover {
  background: var(--sc-bg-hover);
  border-color: var(--sc-bd-strong);
}

/* Banners */
.sc-banner {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 14px;
  font-size: 12px;
  color: var(--sc-ink-2);
  background: var(--sc-bg-subtle);
  border-bottom: 1px solid var(--sc-bd-2);
}
.sc-err-bar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 14px;
  font-size: 12px;
  color: var(--sc-red);
  background: rgba(255, 91, 77, 0.1);
  border-bottom: 1px solid rgba(255, 91, 77, 0.25);
}

/* ── Time Grid ── */
.sc-cal-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
}
.sc-cal-scroll > * {
  flex: 0 0 auto;
}
.sc-col-headers {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  background: var(--sc-bg-base);
  border-bottom: 1px solid var(--sc-bd-1);
}
.sc-gutter-head {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-muted);
  border-right: 1px solid var(--sc-bd-2);
}
.sc-day-head {
  min-width: 0;
  overflow: hidden;
  border-right: 1px solid var(--sc-bd-2);
  cursor: pointer;
  user-select: none;
  container-type: inline-size;
  container-name: sc-dayhead;
}
.sc-day-head-inner {
  padding: 8px 10px 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.sc-day-head:last-child {
  border-right: none;
}
.sc-day-head.is-weekend {
  background: var(--sc-bg-weekend);
}
.sc-day-head.is-today {
  background: var(--sc-bg-today-col);
}
.sc-day-head.is-focused {
  box-shadow: inset 0 -2px 0 var(--sc-accent);
}
.sc-day-left {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  white-space: nowrap;
}
.sc-day-wd {
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-ink-3);
  white-space: nowrap;
}
.sc-day-num {
  font-family: var(--sc-font-display);
  font-size: 16px;
  font-weight: 700;
  color: var(--sc-ink-1);
  white-space: nowrap;
}
.sc-day-head.is-today .sc-day-wd {
  color: var(--sc-accent);
}
.sc-day-head.is-today .sc-day-num {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--sc-accent);
  color: #ffffff;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-day-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  min-width: 0;
  flex: 0 0 auto;
}
.sc-day-dur {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ink-2);
  white-space: nowrap;
}
.sc-day-bar-track {
  width: 46px;
  height: 3px;
  border-radius: 99px;
  background: var(--sc-bd-2);
  overflow: hidden;
}
.sc-day-bar-fill {
  height: 100%;
  background: var(--sc-accent);
  border-radius: 99px;
}
@container sc-dayhead (max-width: 138px) {
  .sc-day-head-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 6px 6px 5px;
  }
  .sc-day-left {
    justify-content: space-between;
  }
  .sc-day-num {
    font-size: 14px;
  }
  .sc-day-right {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }
  .sc-day-dur {
    font-size: 10px;
  }
  .sc-day-bar-track {
    flex: 1 1 auto;
    width: auto;
    min-width: 14px;
    max-width: 36px;
  }
}

.sc-grid-body {
  position: relative;
  display: grid;
  padding-top: 10px;
  padding-bottom: 18px;
}
.sc-half-line {
  position: absolute;
  left: 54px;
  right: 0;
  height: 0;
  border-top: 1px dashed var(--sc-bd-2);
  opacity: 0.65;
  pointer-events: none;
  z-index: 0;
}
.sc-gutter {
  position: relative;
  border-right: 1px solid var(--sc-bd-2);
  user-select: none;
}
.sc-hour-lbl {
  position: absolute;
  right: 7px;
  transform: translateY(-50%);
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-muted);
}
.sc-now-lbl {
  position: absolute;
  right: 4px;
  transform: translateY(-50%);
  font-family: var(--sc-font-mono);
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
  background: var(--sc-red);
  padding: 1px 4px;
  border-radius: 4px;
  z-index: 6;
}
.sc-day-col {
  position: relative;
  border-right: 1px solid var(--sc-bd-2);
  background-image: linear-gradient(to bottom, var(--sc-bd-2) 1px, transparent 1px);
  background-repeat: repeat-y;
}
.sc-day-col:last-child {
  border-right: none;
}
.sc-day-col.is-weekend {
  background-color: var(--sc-bg-weekend);
}
.sc-day-col.is-today {
  background-color: var(--sc-bg-today-col);
}
.sc-day-col.is-focused {
  background-color: var(--sc-bg-focus-col);
}
.sc-now-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.5px;
  background: var(--sc-red);
  z-index: 5;
  pointer-events: none;
}
.sc-now-line::before {
  content: "";
  position: absolute;
  left: -3.5px;
  top: -3px;
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--sc-red);
}

/* ── Flat Editorial Time-Block Cards (0px Square + 2.5px Left Accent Bar) ── */
.sc-ev {
  position: absolute;
  z-index: 2;
  border-radius: 0;
  background: var(--sc-ev-bg, var(--sc-accent-soft));
  border-left: 2.5px solid var(--sc-ev-bar, var(--sc-accent));
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-right: 1px solid rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
  padding: 4px 6px 4px 7px;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  container-type: inline-size;
  container-name: sc-evcard;
  transition: filter 110ms ease, box-shadow 110ms ease;
}
.sc-root[data-sc-theme="light"] .sc-ev {
  border-top-color: rgba(15, 23, 42, 0.05);
  border-right-color: rgba(15, 23, 42, 0.06);
  border-bottom-color: rgba(15, 23, 42, 0.1);
}
.sc-ev:hover {
  z-index: 4;
  filter: brightness(1.06);
}
.sc-root[data-sc-theme="light"] .sc-ev:hover {
  filter: brightness(0.97);
}
.sc-ev.is-selected {
  z-index: 6;
  box-shadow: inset 0 0 0 1.5px var(--sc-ev-bar, var(--sc-accent)), 0 4px 14px rgba(0, 0, 0, 0.25);
}
.sc-ev.is-sibling {
  box-shadow: inset 0 0 0 1px var(--sc-ev-bar, var(--sc-accent));
}
.sc-ev.is-live {
  border-top: 1px dashed var(--sc-ev-bar, var(--sc-accent));
}
.sc-ev-top {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
  line-height: 1.2;
}
.sc-ev-meta {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
}
.sc-live-dot {
  width: 6px;
  height: 6px;
  flex: 0 0 6px;
  border-radius: 99px;
  background: var(--sc-ok);
  box-shadow: 0 0 6px var(--sc-ok);
}
.sc-ev-time {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  font-weight: 600;
  color: var(--sc-ink-2);
}
.sc-ev-ws {
  flex: 1 1 0%;
  min-width: 0;
  font-size: 10.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-ev-ws.sc-swap-lbl {
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
}
.sc-ev-ws.sc-swap-lbl > span {
  max-width: 100%;
}
.sc-ev:hover .sc-ev-ws.sc-swap-lbl .sc-swap-primary {
  opacity: 0;
  transform: translateY(-4px);
}
.sc-ev:hover .sc-ev-ws.sc-swap-lbl .sc-swap-alt {
  opacity: 1;
  transform: translateY(0);
}

/* Pure CSS GPU Hover-Swap Dual-Layer Label (Session Title <-> Workspace Name) */
.sc-swap-lbl {
  position: relative;
  display: inline-grid;
  align-items: center;
  overflow: hidden;
  vertical-align: middle;
}
.sc-swap-primary,
.sc-swap-alt {
  grid-area: 1 / 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition:
    opacity 160ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-swap-primary {
  opacity: 1;
  transform: translateY(0);
}
.sc-swap-alt {
  opacity: 0;
  transform: translateY(4px);
  pointer-events: none;
}
.sc-ev-badges {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 3px;
}
.sc-ev-pill {
  font-size: 9.5px;
  font-weight: 600;
  padding: 0 5px;
  height: 15px;
  line-height: 15px;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.22);
  color: var(--sc-ink-1);
  border: none;
  white-space: nowrap;
}
.sc-root[data-sc-theme="light"] .sc-ev-pill {
  background: rgba(15, 23, 42, 0.085);
}
.sc-ev-count-pill {
  cursor: pointer;
}
.sc-ev-count-pill:hover {
  background: var(--sc-ev-bar, var(--sc-accent));
  color: #ffffff;
}
.sc-ev-count-pill.is-scroll-on {
  background: var(--sc-ev-bar, var(--sc-accent));
  color: #ffffff;
}

.sc-ev-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-1);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-ev-snippet {
  font-size: 11px;
  color: var(--sc-ink-2);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── A1+ Multi-Message Composite Card Rows (ZERO colored dots) ── */
.sc-msg-list {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
  overflow: hidden;
}
.sc-msg-list.is-scroll {
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
}
.sc-msg-list.is-scroll::-webkit-scrollbar {
  display: none;
}
.sc-msg-list > * {
  flex: 0 0 auto;
}
.sc-msg-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 18px;
  padding: 1px 4px;
  border-radius: 4px;
  cursor: pointer;
  min-width: 0;
}
.sc-msg-row:hover {
  background: rgba(255, 255, 255, 0.08);
}
.sc-root[data-sc-theme="light"] .sc-msg-row:hover {
  background: rgba(15, 23, 42, 0.065);
}
.sc-msg-row.is-active {
  background: rgba(255, 255, 255, 0.14);
}
.sc-root[data-sc-theme="light"] .sc-msg-row.is-active {
  background: rgba(0, 122, 255, 0.14);
}
.sc-msg-row.is-match {
  background: rgba(255, 196, 0, 0.22);
}
.sc-msg-time {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
}
.sc-msg-sched-tag {
  flex: 0 0 auto;
  font-size: 9.5px;
  font-weight: 700;
  padding: 0 4px;
  border-radius: 3px;
  background: rgba(255, 159, 10, 0.2);
  color: var(--sc-warn);
}
.sc-msg-text {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 11.5px;
  color: var(--sc-ink-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-msg-inline-more {
  flex: 0 0 auto;
  border: none;
  border-radius: 4px;
  padding: 0 5px;
  height: 15px;
  font-size: 10px;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.25);
  color: var(--sc-ink-1);
  cursor: pointer;
}
.sc-root[data-sc-theme="light"] .sc-msg-inline-more {
  background: rgba(15, 23, 42, 0.1);
}
.sc-msg-more {
  border: none;
  background: transparent;
  padding: 1px 4px;
  text-align: left;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ink-2);
  cursor: pointer;
}
.sc-msg-more:hover {
  color: var(--sc-ink-1);
  text-decoration: underline;
}

/* Narrow-column container query cascade */
@container sc-evcard (max-width: 128px) {
  .sc-ev-time-end {
    display: none;
  }
}
@container sc-evcard (max-width: 96px) {
  .sc-ev-ws,
  .sc-ev-ws.sc-swap-lbl,
  .sc-msg-time {
    display: none;
  }
}

/* ── A2 Direct-DOM Hover Tooltip ── */
.sc-hover-tip {
  position: absolute;
  z-index: 60;
  width: 284px;
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--sc-tip-bg);
  box-shadow: var(--sc-pop-shadow);
  pointer-events: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sc-hover-tip-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-hover-tip-time,
.sc-hover-tip-fold {
  flex: 0 0 auto;
  white-space: nowrap;
}
.sc-hover-tip-sess {
  font-family: var(--sc-font);
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-hover-tip-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sc-ink-1);
  line-height: 1.35;
}
.sc-hover-tip-snip {
  font-size: 11.5px;
  color: var(--sc-ink-2);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── Directional Non-Occluding Detail Popover (NO close ×) ── */
.sc-pop {
  position: absolute;
  z-index: 50;
  width: 392px;
  max-width: calc(100% - 24px);
  border-radius: 12px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  overflow: visible;
  border-top: 3px solid var(--sc-pop-bar, var(--sc-accent));
}
.sc-pop-caret {
  position: absolute;
  width: 10px;
  height: 10px;
  background: var(--sc-pop-bg);
  transform: rotate(45deg);
  pointer-events: none;
}
.sc-pop.is-right .sc-pop-caret {
  left: -5px;
  border-left: 1px solid var(--sc-bd-1);
  border-bottom: 1px solid var(--sc-bd-1);
}
.sc-pop.is-left .sc-pop-caret {
  right: -5px;
  border-right: 1px solid var(--sc-bd-1);
  border-top: 1px solid var(--sc-bd-1);
}
.sc-pop-head {
  flex: 0 0 auto;
  padding: 11px 14px 10px;
  border-radius: 9px 9px 0 0;
  overflow: hidden;
  border-bottom: 1px solid var(--sc-bd-2);
  cursor: grab;
  user-select: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sc-pop-head:active {
  cursor: grabbing;
}
.sc-pop-head-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.sc-pop-ws-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sc-pop-text, var(--sc-pop-bar, var(--sc-accent)));
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-pop-ws-dot {
  width: 8px;
  height: 8px;
  border-radius: 99px;
  background: var(--sc-pop-bar, var(--sc-accent));
  flex: 0 0 8px;
}
.sc-pop-badges {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.sc-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 99px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
  color: var(--sc-ink-2);
}
.sc-badge.is-live {
  background: rgba(48, 209, 88, 0.16);
  border-color: rgba(48, 209, 88, 0.36);
  color: var(--sc-ok);
}
.sc-badge.is-warn {
  background: rgba(255, 159, 10, 0.16);
  border-color: rgba(255, 159, 10, 0.34);
  color: var(--sc-warn);
}
.sc-pop-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--sc-ink-1);
  line-height: 1.35;
}
.sc-pop-meta {
  font-family: var(--sc-font-mono);
  font-size: 11px;
  color: var(--sc-ink-3);
}

.sc-pop-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding: 10px 14px;
  gap: 12px;
}
.sc-pop-body > * {
  flex: 0 0 auto;
}
.sc-pop-sec-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-ink-3);
  margin-bottom: 6px;
}
.sc-pop-turns {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.sc-pop-turn {
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 140ms ease, background 140ms ease;
}
.sc-pop-turn.is-highlighted {
  border-color: var(--sc-accent);
  background: var(--sc-accent-soft);
}
.sc-pop-turn-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-pop-turn-idx {
  font-weight: 700;
  color: var(--sc-accent);
}
.sc-pop-turn-user {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--sc-ink-1);
  line-height: 1.45;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.sc-pop-turn-reply {
  font-size: 11.5px;
  color: var(--sc-ink-2);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Touched file chips */
.sc-file-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.sc-file-chip {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  border-radius: 7px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  overflow: hidden;
}
.sc-file-chip-main {
  border: none;
  background: transparent;
  padding: 4px 7px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--sc-font-mono);
  font-size: 11px;
  color: var(--sc-ink-1);
  cursor: pointer;
  min-width: 0;
  max-width: 220px;
}
.sc-file-chip-main span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-file-chip-main:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-accent);
}
.sc-file-chip-act {
  border: none;
  border-left: 1px solid var(--sc-bd-2);
  background: transparent;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sc-ink-3);
  cursor: pointer;
}
.sc-file-chip-act:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}

.sc-pop-foot {
  flex: 0 0 auto;
  padding: 10px 14px;
  border-radius: 0 0 12px 12px;
  border-top: 1px solid var(--sc-bd-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Shared Buttons (explicit primary hover specificity!) */
.sc-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-1);
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-btn:hover:not(:disabled) {
  background: var(--sc-bg-hover);
  border-color: var(--sc-bd-strong);
}
.sc-btn:disabled {
  opacity: 0.48;
  cursor: default;
}
.sc-btn.sc-btn-primary {
  background: var(--sc-accent);
  border-color: var(--sc-accent);
  color: #ffffff;
}
.sc-btn.sc-btn-primary:hover:not(:disabled) {
  background: var(--sc-accent-hover);
  border-color: var(--sc-accent-hover);
  color: #ffffff;
}
.sc-btn.sc-btn-danger {
  color: var(--sc-red);
  border-color: rgba(255, 91, 77, 0.35);
}
.sc-btn.sc-btn-danger:hover:not(:disabled) {
  background: rgba(255, 91, 77, 0.12);
}

/* File chip right-click context menu */
.sc-ctx-menu {
  position: fixed;
  z-index: 90;
  min-width: 178px;
  padding: 5px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sc-ctx-menu button {
  border: none;
  background: transparent;
  padding: 6px 10px;
  border-radius: 6px;
  text-align: left;
  font-size: 12px;
  color: var(--sc-ink-1);
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.sc-ctx-menu button:hover {
  background: var(--sc-bg-hover);
}

/* ── Settings Panel & Modal ── */
.sc-modal-backdrop {
  position: absolute;
  inset: 0;
  z-index: 70;
  background: rgba(0, 0, 0, 0.46);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.sc-modal-card {
  width: 560px;
  max-width: 100%;
  max-height: 85vh;
  border-radius: 14px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.sc-modal-head {
  flex: 0 0 auto;
  padding: 13px 16px;
  border-bottom: 1px solid var(--sc-bd-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sc-modal-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-modal-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 14px 16px 18px;
}
.sc-settings-root {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
}
.sc-settings-desc {
  font-size: 12px;
  color: var(--sc-ink-3);
  line-height: 1.5;
  margin: 0;
}
.sc-settings-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
}
.sc-settings-sec-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-settings-ws-list {
  max-height: 210px;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sc-settings-ws-list > * {
  flex: 0 0 auto;
}
.sc-settings-ws-item {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 8px;
  border-radius: 7px;
  cursor: pointer;
}
.sc-settings-ws-item:hover {
  background: var(--sc-bg-hover);
}
.sc-settings-ws-item input[type="checkbox"] {
  accent-color: var(--sc-accent);
  width: 15px;
  height: 15px;
}
.sc-settings-ws-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.sc-settings-ws-name {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sc-ink-1);
  display: flex;
  align-items: center;
  gap: 6px;
}
.sc-settings-ws-path {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-prefix-form {
  display: flex;
  gap: 6px;
}
.sc-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 30px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-elev);
  color: var(--sc-ink-1);
  font-size: 12px;
  outline: none;
}
.sc-input:focus {
  border-color: var(--sc-accent);
}
.sc-prefix-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.sc-prefix-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border-radius: 7px;
  background: var(--sc-bg-elev);
  border: 1px solid var(--sc-bd-2);
  font-family: var(--sc-font-mono);
  font-size: 11.5px;
}
.sc-settings-status {
  font-size: 11.5px;
  color: var(--sc-ok);
}

/* ── Grid & Mini-Month One-Shot Directional Slide Animations (scoped + distinct A/B keyframes) ── */
@keyframes scSlideNextA {
  from {
    opacity: 0.45;
    transform: translate3d(18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scSlideNextB {
  from {
    opacity: 0.45;
    transform: translate3d(18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scSlidePrevA {
  from {
    opacity: 0.45;
    transform: translate3d(-18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scSlidePrevB {
  from {
    opacity: 0.45;
    transform: translate3d(-18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scFadeInA {
  from {
    opacity: 0.5;
  }
  to {
    opacity: 1;
  }
}
@keyframes scFadeInB {
  from {
    opacity: 0.5;
  }
  to {
    opacity: 1;
  }
}
.sc-root .sc-slide-next-a {
  animation: scSlideNextA 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-next-b {
  animation: scSlideNextB 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-prev-a {
  animation: scSlidePrevA 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-prev-b {
  animation: scSlidePrevB 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-fade-a {
  animation: scFadeInA 160ms ease-out;
}
.sc-root .sc-slide-fade-b {
  animation: scFadeInB 160ms ease-out;
}

.sc-unavailable {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.sc-unavailable-card {
  max-width: 380px;
  padding: 20px 22px;
  border-radius: 12px;
  background: var(--sc-bg-elev);
  border: 1px solid var(--sc-bd-1);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sc-unavailable-title {
  font-size: 15px;
  font-weight: 700;
}
.sc-unavailable-desc {
  font-size: 12.5px;
  color: var(--sc-ink-3);
  line-height: 1.5;
}
.sc-unavailable-actions {
  margin-top: 6px;
  display: flex;
  justify-content: center;
}

/* ── Temporary Revealed Weekday Badge (Week View) ── */
.sc-day-temp-row {
  padding: 0 10px 6px;
  display: flex;
  align-items: center;
}
.sc-temp-tag {
  flex: 0 0 auto;
  align-self: center;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--sc-warn);
  background: rgba(245, 158, 11, 0.14);
  border: 1px dashed rgba(245, 158, 11, 0.45);
  border-radius: 4px;
  padding: 0 5px;
  height: 17px;
  line-height: 15px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
}
.sc-temp-x {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  font-weight: 700;
  font-size: 11px;
  line-height: 1;
}
.sc-temp-x:hover {
  opacity: 0.72;
}

/* ── Transposed Split-Table + Synchronized Horizontal Waterfall View ── */
.sc-tp-shell {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  contain: layout style;
  --sc-tp-cols: 360px minmax(0, 1fr);
  --sc-tp-hrs: 12;
}
.sc-tp-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding-bottom: 28px;
  position: relative;
}
.sc-tp-veil-layer {
  position: absolute;
  top: 34px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 12;
  pointer-events: none;
  overflow: hidden;
}
.sc-tp-veil-slice {
  position: absolute;
  left: 0;
  overflow: hidden;
  background: var(--sc-bg-base);
  will-change: clip-path, opacity;
}
.sc-tp-veil-inner {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.sc-tp-veil-inner > * {
  flex: 0 0 auto;
}
.sc-tp-scroll > * {
  flex: 0 0 auto;
}
.sc-tp-head {
  position: sticky;
  top: 0;
  z-index: 16;
  display: grid;
  grid-template-columns: var(--sc-tp-cols);
  background: var(--sc-bg-base);
  border-bottom: 1px solid var(--sc-bd-1);
  height: 34px;
}
.sc-tp-th-left {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 10px 0 12px;
  border-right: 1px solid var(--sc-bd-1);
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-ink-3);
  position: relative;
  user-select: none;
  min-width: 0;
}
.sc-tp-th-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-tp-batch-btn {
  flex: 0 0 auto;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  border-radius: 5px;
  height: 21px;
  padding: 0 7px;
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.sc-tp-batch-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-tp-batch-btn.on {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-tp-resize-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  right: -3px;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
}
.sc-tp-resize-handle:hover,
.sc-tp-resize-handle.is-dragging {
  background: var(--sc-accent-bd);
}
.sc-tp-th-hours {
  position: relative;
  display: grid;
  height: 100%;
}
.sc-tp-hcell {
  border-right: 1px solid var(--sc-bd-2);
  padding: 9px 0 0 5px;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
}
.sc-tp-hcell:last-child {
  border-right: none;
}
.sc-tp-now-head {
  position: absolute;
  bottom: 2px;
  transform: translateX(-50%);
  background: var(--sc-red);
  color: #ffffff;
  font-family: var(--sc-font-mono);
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 4px;
  border-radius: 4px;
  z-index: 4;
  pointer-events: none;
}
.sc-tp-body {
  display: flex;
  flex-direction: column;
}
.sc-tp-body > * {
  flex: 0 0 auto;
}

/* Layout-isolated Transposed Groups (collapsed children unmounted; pure-GPU WAAPI FLIP handles motion) */
.sc-tp-day-group {
  contain: layout style;
}
.sc-tp-blk-group {
  contain: layout style;
}

/* Date Summary Row */
.sc-tp-day-head {
  display: grid;
  grid-template-columns: var(--sc-tp-cols);
  border-bottom: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  min-height: 36px;
  position: relative;
  transition: background-color 140ms ease;
}
.sc-tp-day-head.is-weekend {
  background: var(--sc-bg-weekend);
}
.sc-tp-day-head.is-today {
  background: var(--sc-bg-today-col);
}
.sc-tp-day-head.is-focused {
  background: var(--sc-bg-focus-col);
}
.sc-tp-day-head.is-focused .sc-tp-day-left {
  box-shadow: inset 3px 0 0 var(--sc-accent);
}
.sc-tp-day-left {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 12px;
  border-right: 1px solid var(--sc-bd-1);
  cursor: pointer;
  user-select: none;
  min-width: 0;
  transition: background-color 110ms ease;
}
.sc-tp-day-left:hover {
  background: var(--sc-bg-hover);
}
.sc-tp-day-id {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.sc-tp-day-wd {
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
}
.sc-tp-day-head.is-today .sc-tp-day-wd {
  color: var(--sc-accent);
}
.sc-tp-day-md {
  font-family: var(--sc-font-mono);
  font-size: 11px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
}
.sc-tp-day-right-meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
}
.sc-tp-day-collapsed-tag {
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--sc-bg-pill);
  color: var(--sc-ink-3);
  display: none;
}
.sc-tp-day-group.is-day-collapsed .sc-tp-day-collapsed-tag {
  display: inline-flex;
}
.sc-tp-day-stat {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ink-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Right Date Summary Timeline: hidden when expanded (fold hotzone), 20px summary bars + stretch durations when collapsed */
.sc-tp-day-right {
  position: relative;
  cursor: default;
  overflow: hidden;
  background-image:
    linear-gradient(to left, var(--sc-bd-2) 1px, transparent 1px),
    linear-gradient(
      to right,
      transparent calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% + 0.5px),
      transparent calc(50% + 0.5px)
    );
  background-size: calc(100% / var(--sc-tp-hrs, 12)) 100%;
  background-repeat: repeat-x;
  transition: background-color 110ms ease;
}
.sc-tp-day-right.has-hit {
  cursor: pointer;
}
.sc-tp-day-summary-seg {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 20px;
  border-radius: 5px;
  background: var(--sc-ev-bar);
  opacity: 0.34;
  pointer-events: none;
  min-width: 5px;
  transition: opacity 150ms ease;
}
.sc-tp-day-group.is-day-collapsed .sc-tp-day-right:hover .sc-tp-day-summary-seg {
  opacity: 0.48;
}
.sc-tp-day-dur-lbl {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  z-index: 5;
  transition: opacity 150ms ease;
}
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-summary-seg,
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-dur-lbl,
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-scrub-line {
  opacity: 0;
  pointer-events: none;
}
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-right {
  cursor: pointer;
}
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-right:hover {
  background-color: var(--sc-bg-hover);
}
.sc-tp-scrub-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: var(--sc-accent);
  z-index: 8;
  pointer-events: none;
  display: none;
}

/* Session Block Rows & Child Message Rows */
.sc-tp-row {
  display: grid;
  grid-template-columns: var(--sc-tp-cols);
  border-bottom: 1px solid var(--sc-bd-2);
  min-height: 33px;
  transition: background-color 110ms ease;
}
.sc-tp-row:hover {
  background: var(--sc-bg-row-hl);
}
.sc-tp-row.is-empty:hover {
  background: transparent;
}
.sc-tp-row.is-selected {
  background: var(--sc-accent-soft);
}
.sc-tp-row.is-scrub-hl {
  background: var(--sc-scrub-hl-bg);
  box-shadow: inset 3px 0 0 var(--sc-ev-bar, var(--sc-accent));
}
.sc-tp-row.is-msg {
  min-height: 27px;
  background: rgba(128, 128, 144, 0.028);
}
.sc-tp-row.is-msg:hover {
  background: var(--sc-bg-row-hl);
}
.sc-tp-row.is-msg.is-selected {
  background: var(--sc-accent-soft);
}
.sc-tp-row.is-msg.is-scrub-hl {
  background: var(--sc-scrub-hl-bg);
  box-shadow: inset 3px 0 0 var(--sc-ev-bar, var(--sc-accent));
}
.sc-tp-row.is-match {
  background: var(--sc-match-bg);
}

.sc-tp-cell-left {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 10px 0 12px;
  border-right: 1px solid var(--sc-bd-1);
  min-width: 0;
  overflow: hidden;
  cursor: pointer;
  user-select: none;
}
.sc-tp-cell-left.is-empty {
  color: var(--sc-ink-muted);
  font-size: 11px;
  cursor: default;
}
.sc-tp-row.is-msg .sc-tp-cell-left {
  padding-left: 26px;
}
.sc-tp-ws-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--sc-ev-bar);
  flex: 0 0 7px;
}
.sc-tp-msg-idx {
  font-family: var(--sc-font-mono);
  font-size: 10px;
  font-weight: 600;
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
}
.sc-tp-row-time {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
}
.sc-tp-sched-tag,
.sc-tp-wakeup-tag,
.sc-tp-part-pill {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 9.5px;
  font-weight: 600;
  padding: 0 4px;
  height: 15px;
  line-height: 15px;
  border-radius: 4px;
  background: var(--sc-bg-pill);
  color: var(--sc-ink-3);
}

/* Middle slot cross-fades Title <-> End-time & Total-duration on expand with zero jump */
.sc-tp-row-mid {
  flex: 1 1 0%;
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
}
.sc-tp-row-title {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
  color: var(--sc-ink-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity 150ms ease;
}
.sc-tp-row-exp-meta {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -5px;
  right: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms ease;
}
.sc-tp-row-exp-dur {
  font-weight: 600;
  color: var(--sc-ink-2);
  padding: 0 5px;
  height: 16px;
  line-height: 16px;
  border-radius: 4px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
}
.sc-tp-row.is-blk-expanded .sc-tp-row-mid {
  flex: 0 0 auto;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-title {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  opacity: 0;
  pointer-events: none;
  transition: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-exp-meta {
  position: relative;
  top: auto;
  bottom: auto;
  left: 0;
  right: auto;
  margin-left: -5px;
  opacity: 1;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-ws {
  flex: 1 1 0%;
  max-width: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-bar,
.sc-tp-row.is-blk-expanded .sc-tp-scrub-line {
  opacity: 0;
  pointer-events: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-cell-right {
  cursor: pointer;
}
.sc-tp-row.is-msg .sc-tp-row-title {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--sc-ink-2);
}
.sc-tp-row-ws {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ev-text, var(--sc-ev-bar));
  flex: 0 1 auto;
  min-width: 0;
  max-width: clamp(72px, 26%, 156px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
}
.sc-tp-row-ws.sc-swap-lbl {
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: end;
}
.sc-tp-row-ws.sc-swap-lbl > span {
  max-width: 100%;
}
.sc-tp-cell-left:hover .sc-tp-row-ws.sc-swap-lbl .sc-swap-primary {
  opacity: 0;
  transform: translateY(-4px);
}
.sc-tp-cell-left:hover .sc-tp-row-ws.sc-swap-lbl .sc-swap-alt {
  opacity: 1;
  transform: translateY(0);
}
.sc-tp-count-pill {
  border: 1px solid var(--sc-bd-2);
  background: var(--sc-bg-pill);
  color: var(--sc-ink-2);
  font-family: var(--sc-font-mono);
  font-size: 9.5px;
  font-weight: 600;
  padding: 0 6px;
  height: 17px;
  line-height: 15px;
  border-radius: 99px;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}
.sc-tp-cell-left:hover .sc-tp-count-pill,
.sc-tp-row.is-blk-expanded .sc-tp-count-pill {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-tp-count-pill.is-hidden-opt {
  display: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-count-pill.is-hidden-opt {
  display: inline-flex;
}
.sc-tp-count-chev {
  display: inline-block;
  font-size: 8.5px;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-tp-row.is-blk-expanded .sc-tp-count-chev {
  transform: rotate(180deg);
}

.sc-tp-cell-right {
  position: relative;
  overflow: hidden;
  cursor: default;
  background-image:
    linear-gradient(to left, var(--sc-bd-2) 1px, transparent 1px),
    linear-gradient(
      to right,
      transparent calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% + 0.5px),
      transparent calc(50% + 0.5px)
    );
  background-size: calc(100% / var(--sc-tp-hrs, 12)) 100%;
  background-repeat: repeat-x;
}
.sc-tp-cell-right.has-hit {
  cursor: pointer;
}
.sc-tp-now-v {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: var(--sc-red);
  z-index: 6;
  pointer-events: none;
}

/* Unified 9px solid rounded pill style for ALL Session Blocks (single & multi) AND Child Messages */
.sc-tp-bar,
.sc-tp-msg-span {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 9px;
  z-index: 4;
  border-radius: 99px;
  cursor: pointer;
  background: var(--sc-ev-bar);
  opacity: 0.85;
  min-width: 8px;
  transition: opacity 150ms ease, box-shadow 120ms ease;
}
.sc-tp-bar::before,
.sc-tp-msg-span::before {
  content: "";
  position: absolute;
  inset: -6px -3px;
}
.sc-tp-bar:hover,
.sc-tp-msg-span:hover,
.sc-tp-row.is-selected .sc-tp-bar,
.sc-tp-row.is-scrub-hl .sc-tp-bar,
.sc-tp-row.is-msg.is-selected .sc-tp-msg-span,
.sc-tp-row.is-msg.is-scrub-hl .sc-tp-msg-span {
  opacity: 1;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--sc-ev-bar) 36%, transparent);
}

/* Direct-DOM Transposed Scrub Tooltip (zero backdrop-filter, stage-relative) */
.sc-scrub-tip {
  position: absolute;
  z-index: 75;
  max-width: 360px;
  min-width: 230px;
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--sc-tip-bg);
  border: 1px solid var(--sc-bd-1);
  box-shadow: var(--sc-pop-shadow);
  pointer-events: none;
  display: none;
}
.sc-scrub-tip.is-show {
  display: block;
}
.sc-scrub-tip-head {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--sc-ink-2);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.sc-scrub-tip-head-left {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 auto;
}
.sc-scrub-tip-scope-title {
  font-family: var(--sc-font);
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-scrub-tip-scope-time {
  flex: 0 0 auto;
  white-space: nowrap;
}
.sc-scrub-tip-cnt {
  color: var(--sc-accent);
  white-space: nowrap;
  flex: 0 0 auto;
}
.sc-scrub-tip-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.sc-scrub-tip-item {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}
.sc-scrub-tip-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  margin-top: 5px;
  flex: 0 0 7px;
}
.sc-scrub-tip-body {
  min-width: 0;
  flex: 1 1 auto;
}
.sc-scrub-tip-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  color: var(--sc-ink-3);
  font-family: var(--sc-font-mono);
  margin-bottom: 1px;
  flex-wrap: wrap;
}
.sc-scrub-tip-ws {
  font-family: var(--sc-font);
  font-weight: 700;
  max-width: 185px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-scrub-tip-gap {
  font-size: 9px;
  padding: 0 4px;
  border-radius: 3px;
  background: var(--sc-bg-pill);
  color: var(--sc-ink-3);
}
.sc-scrub-tip-title {
  font-size: 12px;
  font-weight: 500;
  color: var(--sc-ink-1);
  line-height: 1.38;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.sc-scrub-tip-hint {
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px solid var(--sc-bd-2);
  font-size: 10px;
  color: var(--sc-ink-3);
}
@media (prefers-reduced-motion: reduce) {
  .sc-tp-day-summary-seg,
  .sc-tp-day-dur-lbl,
  .sc-tp-row-title,
  .sc-tp-row-exp-meta,
  .sc-tp-count-chev,
  .sc-tp-bar,
  .sc-tp-msg-span,
  .sc-swap-primary,
  .sc-swap-alt {
    transition: none !important;
  }
  .sc-swap-primary,
  .sc-swap-alt {
    transform: none !important;
  }
}
`
