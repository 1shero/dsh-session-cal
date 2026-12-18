/**
 * Pure Client/Shared Calendar Model (`src/shared/schedule-model.ts`).
 *
 * Ported from `dsh-pinocchio/src/supervisor/workspace-schedule-model.js` and
 * updated for Stage 0 pure workspace palette & multi-message block search.
 * Zero DOM access, zero React imports, zero module-level mutable state.
 */

import { MESSAGES, SWATCH_LABELS } from './i18n'
import {
  SCHEDULE_MIN_BLOCK_PX,
  SCHEDULE_PX_PER_HOUR,
  SCHEDULE_WS_SWATCH_KEYS,
  buildMonthPips,
  computeDurationStats,
  defaultSwatchForWorkspaceKey,
  packDayBlocks,
  toLocalIsoDate,
} from './schedule-engine'
import type {
  BlockLabelMode,
  FoldedMessageSegment,
  LocaleId,
  ScheduleBlock,
  ScheduleMonthPip,
  ScheduleSpan,
  ScheduleWorkspaceInfo,
  ThemeMode,
  WsColorValue,
  WsCustomHexColor,
  WsSortDir,
  WsSortKey,
  WsSwatchKey,
} from './types'

export { SCHEDULE_MIN_BLOCK_PX, SCHEDULE_PX_PER_HOUR, computeDurationStats, packDayBlocks, toLocalIsoDate }

export interface SwatchDef {
  key: WsSwatchKey
  cssVar: string
  bgVar: string
}

export const SCHEDULE_WS_SWATCHES: ReadonlyArray<SwatchDef> = Object.freeze(
  SCHEDULE_WS_SWATCH_KEYS.map((key) =>
    Object.freeze({
      key,
      cssVar: `--sc-ws-${key}`,
      bgVar: `--sc-ws-${key}-bg`,
    }),
  ),
)

export const SWATCH_HEX_BY_THEME: Readonly<
  Record<ThemeMode, Readonly<Record<WsSwatchKey, WsCustomHexColor>>>
> = Object.freeze({
  dark: Object.freeze({
    teal: '#5da89a',
    ochre: '#d49c54',
    indigo: '#7c92e6',
    terracotta: '#d47b66',
    moss: '#84b36d',
    plum: '#b482cc',
    umber: '#b38e72',
    steel: '#7ba3c4',
    coral: '#db7485',
    jade: '#54b080',
    cyan: '#54aac2',
    violet: '#9982e0',
    amber: '#cbb34c',
    rose: '#cf7ba8',
    olive: '#9fb255',
    slate: '#909ba8',
  }),
  light: Object.freeze({
    teal: '#2d7d70',
    ochre: '#a86c1c',
    indigo: '#465cc2',
    terracotta: '#b54d38',
    moss: '#4d8038',
    plum: '#824d9e',
    umber: '#855e42',
    steel: '#3f6f96',
    coral: '#b84458',
    jade: '#247d50',
    cyan: '#1e7a94',
    violet: '#664cb8',
    amber: '#8f7614',
    rose: '#9c4876',
    olive: '#687a20',
    slate: '#5a6573',
  }),
})

export function isPresetSwatchKey(raw: unknown): raw is WsSwatchKey {
  return typeof raw === 'string' && SCHEDULE_WS_SWATCH_KEYS.includes(raw as WsSwatchKey)
}

export function normalizeCustomHexColor(raw: unknown): WsCustomHexColor | null {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim().toLowerCase()
  const hex = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed
  if (/^[0-9a-f]{6}$/.test(hex)) return `#${hex}` as WsCustomHexColor
  if (/^[0-9a-f]{3}$/.test(hex)) {
    return `#${hex[0]}${hex[0]}${hex[1]}${hex[1]}${hex[2]}${hex[2]}` as WsCustomHexColor
  }
  return null
}

export function normalizeWsColorValue(raw: unknown): WsColorValue | null {
  if (typeof raw !== 'string') return null
  const low = raw.trim().toLowerCase()
  if (isPresetSwatchKey(low)) return low
  return normalizeCustomHexColor(low)
}

function parseHexRgb(hex: WsCustomHexColor): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function rgbToHex(r: number, g: number, b: number): WsCustomHexColor {
  const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)))
  const toHex = (v: number) => clampByte(v).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}` as WsCustomHexColor
}

function relativeLuminance(r: number, g: number, b: number): number {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h = 0
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0)
  else if (max === gn) h = (bn - rn) / d + 2
  else h = (rn - gn) / d + 4
  return [h / 6, s, l]
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) {
    const v = l * 255
    return [v, v, v]
  }
  const hue2rgb = (p: number, q: number, tRaw: number) => {
    let t = tRaw
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  return [hue2rgb(p, q, h + 1 / 3) * 255, hue2rgb(p, q, h) * 255, hue2rgb(p, q, h - 1 / 3) * 255]
}

/**
 * Lightly clamps extreme dark/bright custom hex colors solely for workspace name labels
 * using a 10-step binary search on HSL lightness against WCAG relative luminance
 * (dark theme target >= 0.22, light theme target <= 0.26) so even saturated hues like
 * pure blue (#0000ff) or neon yellow (#ffff00) remain legible while mid-tones stay untouched.
 */
export function clampCustomTextColorForTheme(hex: WsCustomHexColor, theme: ThemeMode): WsCustomHexColor {
  const [r, g, b] = parseHexRgb(hex)
  const lum = relativeLuminance(r, g, b)
  if (theme === 'dark' && lum < 0.14) {
    const [h, s, l] = rgbToHsl(r, g, b)
    let lo = l
    let hi = 0.92
    let best: [number, number, number] = hslToRgb(h, s, hi)
    for (let i = 0; i < 10; i += 1) {
      const mid = (lo + hi) / 2
      const rgb = hslToRgb(h, s, mid)
      if (relativeLuminance(rgb[0], rgb[1], rgb[2]) >= 0.22) {
        best = rgb
        hi = mid
      } else {
        lo = mid
      }
    }
    return rgbToHex(best[0], best[1], best[2])
  }
  if (theme === 'light' && lum > 0.62) {
    const [h, s, l] = rgbToHsl(r, g, b)
    let lo = 0.12
    let hi = l
    let best: [number, number, number] = hslToRgb(h, s, lo)
    for (let i = 0; i < 10; i += 1) {
      const mid = (lo + hi) / 2
      const rgb = hslToRgb(h, s, mid)
      if (relativeLuminance(rgb[0], rgb[1], rgb[2]) <= 0.26) {
        best = rgb
        lo = mid
      } else {
        hi = mid
      }
    }
    return rgbToHex(best[0], best[1], best[2])
  }
  return hex
}

export function getSwatchLabel(key: WsSwatchKey, locale: LocaleId = 'zh'): string {
  return (SWATCH_LABELS[locale] && SWATCH_LABELS[locale][key]) || SWATCH_LABELS.zh[key] || key
}

export function resolveWsDefaultSwatch(
  ws: { id?: string; path?: string; defaultSwatch?: WsSwatchKey } | null | undefined,
): WsSwatchKey {
  if (ws && ws.defaultSwatch && isPresetSwatchKey(ws.defaultSwatch)) {
    return ws.defaultSwatch
  }
  return defaultSwatchForWorkspaceKey(String((ws && (ws.path || ws.id)) || ''))
}

export function resolveWsColorValue(
  ws: { id?: string; path?: string; defaultSwatch?: WsSwatchKey } | null | undefined,
  wsColorMap?: Readonly<Record<string, WsColorValue>> | null,
): WsColorValue {
  const id = String((ws && ws.id) || '')
  if (id && wsColorMap && Object.prototype.hasOwnProperty.call(wsColorMap, id)) {
    const picked = normalizeWsColorValue(wsColorMap[id])
    if (picked) return picked
  }
  return resolveWsDefaultSwatch(ws)
}

export interface ResolvedWsColorCss {
  value: WsColorValue
  isCustom: boolean
  isOverridden: boolean
  barCss: string
  bgCss: string
  textCss: string
  hexPreview: WsCustomHexColor
}

export function resolveWsColorCss(
  ws: { id?: string; path?: string; defaultSwatch?: WsSwatchKey } | null | undefined,
  wsColorMap?: Readonly<Record<string, WsColorValue>> | null,
  theme: ThemeMode = 'dark',
): ResolvedWsColorCss {
  const id = String((ws && ws.id) || '')
  const rawOverride =
    id && wsColorMap && Object.prototype.hasOwnProperty.call(wsColorMap, id)
      ? normalizeWsColorValue(wsColorMap[id])
      : null
  const value = rawOverride || resolveWsDefaultSwatch(ws)
  const isOverridden = rawOverride !== null

  if (isPresetSwatchKey(value)) {
    const barCss = `var(--sc-ws-${value})`
    return {
      value,
      isCustom: false,
      isOverridden,
      barCss,
      bgCss: `var(--sc-ws-${value}-bg)`,
      textCss: barCss,
      hexPreview: SWATCH_HEX_BY_THEME[theme][value],
    }
  }

  const [r, g, b] = parseHexRgb(value)
  const alpha = theme === 'light' ? 0.12 : 0.2
  return {
    value,
    isCustom: true,
    isOverridden,
    barCss: value,
    bgCss: `rgba(${r}, ${g}, ${b}, ${alpha})`,
    textCss: clampCustomTextColorForTheme(value, theme),
    hexPreview: value,
  }
}

export function resolveWsSwatchKey(
  ws: { id?: string; path?: string; defaultSwatch?: WsSwatchKey } | null | undefined,
  wsColorMap?: Readonly<Record<string, WsColorValue>> | null,
): WsSwatchKey {
  const resolved = resolveWsColorValue(ws, wsColorMap)
  return isPresetSwatchKey(resolved) ? resolved : resolveWsDefaultSwatch(ws)
}

export function parseIsoDate(iso: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''))
  if (!m) {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate())
  }
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
}

export function formatIsoDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function shiftIsoDate(iso: string, deltaDays: number): string {
  const d = parseIsoDate(iso)
  d.setDate(d.getDate() + Math.trunc(Number(deltaDays) || 0))
  return formatIsoDate(d)
}

export function diffIsoDays(aIso: string, bIso: string): number {
  const a = parseIsoDate(aIso)
  const b = parseIsoDate(bIso)
  const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())
  const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())
  return Math.round((ua - ub) / 86_400_000)
}

/** Return Monday ISO date of the ISO week containing `iso`. */
export function getMondayOfIso(iso: string): string {
  const d = parseIsoDate(iso)
  const dow = d.getDay() // 0=Sun..6=Sat
  const offset = dow === 0 ? -6 : 1 - dow
  d.setDate(d.getDate() + offset)
  return formatIsoDate(d)
}

/**
 * Fixed 3-day bucket ending on `todayIso`:
 * `[today-2, today-1, today]`, `[today-5, today-4, today-3]`, `[today+1, today+2, today+3]`, ...
 * Returns the bucket's right-most (end) date.
 */
export function get3DayBucketEnd(targetIso: string, todayIso: string): string {
  const diff = diffIsoDays(targetIso, todayIso)
  const bucketIdx = Math.ceil(diff / 3)
  return shiftIsoDate(todayIso, bucketIdx * 3)
}

export interface WeekVisibilityOptions {
  hiddenWeekdays?: ReadonlyArray<number> | ReadonlySet<number> | null
  tempRevealedDates?: ReadonlyArray<string> | ReadonlySet<string> | null
}

/**
 * Compute ordered visible ISO dates for the active span (`day` | `3day` | `week`).
 * In `week` span, optional `weekOptions.hiddenWeekdays` (JS `Date.getDay()` 0..6) are
 * omitted unless explicitly present in `weekOptions.tempRevealedDates`. Guarantees at
 * least 1 visible date even if malformed inputs attempt to hide all 7 days.
 */
export function getVisibleDates(
  anchorIso: string,
  span: ScheduleSpan,
  todayIso?: string,
  weekOptions?: WeekVisibilityOptions,
): string[] {
  const safeAnchor = anchorIso || todayIso || toLocalIsoDate(Date.now())
  if (span === 'day') return [safeAnchor]
  if (span === 'week') {
    const mon = getMondayOfIso(safeAnchor)
    const fullWeek = Array.from({ length: 7 }, (_, i) => shiftIsoDate(mon, i))
    const hiddenRaw = weekOptions?.hiddenWeekdays
    const hiddenSet =
      hiddenRaw instanceof Set ? hiddenRaw : Array.isArray(hiddenRaw) ? new Set(hiddenRaw) : null
    if (!hiddenSet || hiddenSet.size === 0) return fullWeek
    const tempRaw = weekOptions?.tempRevealedDates
    const tempSet = tempRaw instanceof Set ? tempRaw : Array.isArray(tempRaw) ? new Set(tempRaw) : null
    const filtered = fullWeek.filter((iso) => {
      if (tempSet && tempSet.has(iso)) return true
      const dow = parseIsoDate(iso).getDay()
      return !hiddenSet.has(dow)
    })
    return filtered.length > 0 ? filtered : fullWeek
  }
  const refToday = todayIso || safeAnchor
  const endIso = get3DayBucketEnd(safeAnchor, refToday)
  return [shiftIsoDate(endIso, -2), shiftIsoDate(endIso, -1), endIso]
}

/**
 * Return `targetIso` if present in `visibleDates`, otherwise the chronologically nearest
 * visible date (ties prefer earlier date).
 */
export function findNearestVisibleDate(targetIso: string, visibleDates: ReadonlyArray<string>): string {
  if (!Array.isArray(visibleDates) || visibleDates.length === 0) return targetIso
  if (visibleDates.includes(targetIso)) return targetIso
  let best = visibleDates[0]
  let bestDist = Math.abs(diffIsoDays(best, targetIso))
  for (let i = 1; i < visibleDates.length; i += 1) {
    const iso = visibleDates[i]
    const dist = Math.abs(diffIsoDays(iso, targetIso))
    if (dist < bestDist) {
      bestDist = dist
      best = iso
    }
  }
  return best
}

export interface TimeStretch {
  startMin: number
  endMin: number
}

export interface VisibleStretchLabel extends TimeStretch {
  durationMin: number
  endPct: number
}

/**
 * Merge overlapping or contiguous blocks clipped to `[startMinBound, endMinBound]`
 * into non-overlapping stretches for Date-row outside-right duration labels.
 */
export function computeMergedStretches(
  dayBlocks: ReadonlyArray<Pick<ScheduleBlock, 'startMin' | 'endMin'>>,
  startMinBound: number,
  endMinBound: number,
): TimeStretch[] {
  const ivs: Array<[number, number]> = []
  for (const b of dayBlocks) {
    if (!b) continue
    if (b.endMin <= startMinBound || b.startMin >= endMinBound) continue
    const s = Math.max(startMinBound, b.startMin)
    const e = Math.min(endMinBound, b.endMin)
    if (e > s) ivs.push([s, e])
  }
  if (ivs.length === 0) return []
  ivs.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const out: TimeStretch[] = [{ startMin: ivs[0][0], endMin: ivs[0][1] }]
  for (let i = 1; i < ivs.length; i += 1) {
    const last = out[out.length - 1]
    if (ivs[i][0] <= last.endMin) {
      last.endMin = Math.max(last.endMin, ivs[i][1])
    } else {
      out.push({ startMin: ivs[i][0], endMin: ivs[i][1] })
    }
  }
  return out
}

/**
 * Compute collision-avoidant outside-right stretch duration labels for a collapsed Date row.
 * Labels whose available space before the next stretch or right edge (`100%`) is `< minGapPct`
 * are omitted so adjacent stretches never collide visually.
 */
export function computeVisibleStretchLabels(
  dayBlocks: ReadonlyArray<Pick<ScheduleBlock, 'startMin' | 'endMin'>>,
  startMinBound: number,
  endMinBound: number,
  minGapPct = 5.5,
): VisibleStretchLabel[] {
  const totalMin = Math.max(1, endMinBound - startMinBound)
  const stretches = computeMergedStretches(dayBlocks, startMinBound, endMinBound)
  const out: VisibleStretchLabel[] = []
  for (let i = 0; i < stretches.length; i += 1) {
    const st = stretches[i]
    const endPct = ((st.endMin - startMinBound) / totalMin) * 100
    const nextStartPct =
      i + 1 < stretches.length ? ((stretches[i + 1].startMin - startMinBound) / totalMin) * 100 : 100
    if (nextStartPct - endPct < minGapPct) continue
    out.push({
      startMin: st.startMin,
      endMin: st.endMin,
      durationMin: st.endMin - st.startMin,
      endPct,
    })
  }
  return out
}

export interface ScrubMessageHit {
  block: ScheduleBlock
  msg: FoldedMessageSegment
  msgIdx: number
  viaGap: boolean
}

export interface ScrubWindowBounds {
  startMin: number
  endMin: number
}

/** Deterministic highlight key (`blockId#msgIdx`, with `msgIdx = 0` for single-message blocks). */
export function scrubHighlightKey(blockId: string, msgIdx: number): string {
  return `${blockId}#${msgIdx}`
}

/**
 * Compute next ephemeral `tempRevealedDates` list when targeting `targetIso` in Week view.
 * - Cross-week transitions clear previous week's temporary dates first;
 * - Hidden weekday is added only when `span === 'week'`, `allowReveal` is true, and `targetIso`'s
 *   weekday is in `hiddenWeekdays`.
 */
export function resolveNextTempRevealedDates(params: {
  current: ReadonlyArray<string>
  anchorDate: string
  targetIso: string
  span: ScheduleSpan
  hiddenWeekdays: ReadonlySet<number>
  allowReveal: boolean
}): string[] {
  const { current, anchorDate, targetIso, span, hiddenWeekdays, allowReveal } = params
  const sameWeek = getMondayOfIso(anchorDate) === getMondayOfIso(targetIso)
  const shouldReveal = allowReveal && span === 'week' && hiddenWeekdays.has(parseIsoDate(targetIso).getDay())
  if (shouldReveal) {
    if (!sameWeek) return [targetIso]
    return current.includes(targetIso) ? current.slice() : [...current, targetIso]
  }
  return sameWeek ? current.slice() : []
}

export function makeFallbackMessage(b: ScheduleBlock): FoldedMessageSegment {
  return {
    index: 1,
    turn: b.firstTurn || 1,
    endTurn: b.firstTurn || 1,
    turnSpan: Math.max(1, b.turnCount || 1),
    seq: b.firstSeq || b.startSeq,
    startSeq: b.startSeq,
    endSeq: b.endSeq,
    startTs: b.startTs,
    endTs: b.endTs,
    startMin: b.startMin,
    endMin: b.endMin,
    triggerKind: 'human',
    isScheduled: false,
    isFallback: true,
    userPreview: b.title || b.sessionTitle || '',
    replyPreview: b.snippet || '',
    foldedCount: b.foldedWakeupCount || 0,
    foldedKinds: [],
    files: b.files || [],
    fileCount: b.fileCount || 0,
    isInFlight: b.isLive,
  }
}

/**
 * Resolve active user messages at `hoverMin` (minutes from midnight) with visual tolerance `tolMin`.
 * - When `windowBounds` is provided, skips blocks completely outside `[startMin, endMin]` so
 *   unrendered night blocks near `08:00` / `20:00` never trigger phantom scrub hits.
 * - Matches every visible block spanning `hoverMin ± tolMin`.
 * - Inside each active block, matches exact messages (`startMin - tolMin .. max(endMin, startMin + 2) + tolMin`).
 * - If cursor sits in an inter-message gap inside an active block, falls back to the preceding
 *   (or first) message with `viaGap: true` so scrubbing never flickers blank mid-block.
 */
export function resolveActiveMessagesAt(
  blocks: ReadonlyArray<ScheduleBlock>,
  hoverMin: number,
  tolMin: number,
  windowBounds?: ScrubWindowBounds | null,
): ScrubMessageHit[] {
  const safeTol = Math.max(0, Number(tolMin) || 0)
  const hits: ScrubMessageHit[] = []
  for (const b of blocks) {
    if (!b) continue
    if (windowBounds && (b.endMin <= windowBounds.startMin || b.startMin >= windowBounds.endMin)) {
      continue
    }
    const visStart = windowBounds ? Math.max(windowBounds.startMin, b.startMin) : b.startMin
    const visEnd = windowBounds ? Math.min(windowBounds.endMin, b.endMin) : b.endMin
    if (visStart - safeTol > hoverMin || visEnd + safeTol < hoverMin) continue
    const msgs = Array.isArray(b.messages) && b.messages.length > 0 ? b.messages : [makeFallbackMessage(b)]
    const exact: ScrubMessageHit[] = []
    for (let i = 0; i < msgs.length; i += 1) {
      const m = msgs[i]
      const ms = m.startMin
      const me = Math.max(m.endMin || m.startMin + 5, m.startMin + 2)
      if (ms - safeTol <= hoverMin && me + safeTol >= hoverMin) {
        exact.push({ block: b, msg: m, msgIdx: m.index || i + 1, viaGap: false })
      }
    }
    if (exact.length > 0) {
      hits.push(...exact)
    } else {
      let chosenIdx = 0
      for (let i = 0; i < msgs.length; i += 1) {
        if (msgs[i].startMin <= hoverMin) chosenIdx = i
        else break
      }
      const chosen = msgs[chosenIdx]
      hits.push({ block: b, msg: chosen, msgIdx: chosen.index || chosenIdx + 1, viaGap: true })
    }
  }
  hits.sort(
    (a, b) => a.msg.startMin - b.msg.startMin || a.block.startMin - b.block.startMin || a.msgIdx - b.msgIdx,
  )
  return hits
}

export interface MiniMonthCell {
  iso: string
  day: number
  inMonth: boolean
  isWeekend: boolean
}

/** 6x7 (42 cells) Monday-first calendar grid for Mini-Month. */
export function getMiniMonthCells(year: number, month0: number): MiniMonthCell[] {
  const first = new Date(year, month0, 1)
  const firstDow = first.getDay()
  const lead = firstDow === 0 ? 6 : firstDow - 1
  const start = new Date(year, month0, 1 - lead)
  const cells: MiniMonthCell[] = []
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const dow = d.getDay()
    cells.push({
      iso: formatIsoDate(d),
      day: d.getDate(),
      inMonth: d.getMonth() === month0 && d.getFullYear() === year,
      isWeekend: dow === 0 || dow === 6,
    })
  }
  return cells
}

/**
 * Buffered Agenda date sequence (`-21d` before month 1st through `+35d` past month end,
 * union `visibleDates`) so scrolling smoothly crosses month boundaries without ever hitting
 * an un-rendered edge (Pitfall #56).
 */
export function getAgendaDates(
  year: number,
  month0: number,
  visibleDates: ReadonlyArray<string> = [],
): string[] {
  const monthStart = new Date(year, month0, 1)
  const monthEnd = new Date(year, month0 + 1, 0)
  const bufStart = new Date(monthStart.getFullYear(), monthStart.getMonth(), monthStart.getDate() - 21)
  const bufEnd = new Date(monthEnd.getFullYear(), monthEnd.getMonth(), monthEnd.getDate() + 35)

  let startIso = formatIsoDate(bufStart)
  let endIso = formatIsoDate(bufEnd)
  for (const iso of visibleDates) {
    if (!iso) continue
    if (iso < startIso) startIso = iso
    if (iso > endIso) endIso = iso
  }

  const totalDays = Math.min(180, Math.max(1, diffIsoDays(endIso, startIso) + 1))
  const out: string[] = []
  for (let i = 0; i < totalDays; i += 1) {
    out.push(shiftIsoDate(startIso, i))
  }
  return out
}

export interface RequestWindowMs {
  rangeStartMs: number
  rangeEndMs: number
  monthStartMs: number
  monthEndMs: number
  tzOffsetMin: number
}

/**
 * Compute Host RPC query window spanning the buffered Agenda (`-21d .. +35d`)
 * AND the visible grid dates, plus the 42-cell Mini-Month pip window.
 */
export function computeRequestWindowMs(
  visibleDates: ReadonlyArray<string>,
  miniYear: number,
  miniMonth: number,
): RequestWindowMs {
  const agenda = getAgendaDates(miniYear, miniMonth, visibleDates)
  const cells = getMiniMonthCells(miniYear, miniMonth)

  const rangeStartIso = agenda[0] || visibleDates[0] || toLocalIsoDate(Date.now())
  const rangeEndIso = agenda[agenda.length - 1] || visibleDates[visibleDates.length - 1] || rangeStartIso
  const monthStartIso = cells[0].iso
  const monthEndIso = cells[cells.length - 1].iso

  const dayStartMs = (iso: string): number => parseIsoDate(iso).getTime()
  const dayEndMs = (iso: string): number => {
    const d = parseIsoDate(iso)
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime() - 1
  }

  return {
    rangeStartMs: dayStartMs(rangeStartIso),
    rangeEndMs: dayEndMs(rangeEndIso),
    monthStartMs: dayStartMs(monthStartIso),
    monthEndMs: dayEndMs(monthEndIso),
    tzOffsetMin: new Date().getTimezoneOffset(),
  }
}

export function matchMessageSegment(
  msg: Pick<FoldedMessageSegment, 'userPreview' | 'replyPreview'>,
  rawQuery: string,
): boolean {
  const q = String(rawQuery || '')
    .trim()
    .toLowerCase()
  if (!q) return true
  const hay = `${msg.userPreview || ''}\n${msg.replyPreview || ''}`.toLowerCase()
  return hay.includes(q)
}

/**
 * Match a schedule block against search query:
 * checks block title, sessionTitle, workspaceName, snippet, AND every inner user message.
 */
export function matchScheduleBlock(block: ScheduleBlock, rawQuery: string): boolean {
  const q = String(rawQuery || '')
    .trim()
    .toLowerCase()
  if (!q) return true
  const topHay =
    `${block.title || ''}\n${block.sessionTitle || ''}\n${block.workspaceName || ''}\n${block.snippet || ''}`.toLowerCase()
  if (topHay.includes(q)) return true
  if (Array.isArray(block.messages)) {
    for (const m of block.messages) {
      if (matchMessageSegment(m, q)) return true
    }
  }
  return false
}

export interface ScheduleBlockFilters {
  visibleDates?: ReadonlyArray<string> | null
  visibleWorkspaces?: Readonly<Record<string, boolean>> | null
  ignoreWorkspaceVisibility?: boolean
  includeArchived?: boolean
  hideShortBlocks?: boolean
  query?: string
}

export function filterScheduleBlocks(
  blocks: ReadonlyArray<ScheduleBlock>,
  filters: ScheduleBlockFilters = {},
): ScheduleBlock[] {
  const list = Array.isArray(blocks) ? blocks : []
  const dateSet = Array.isArray(filters.visibleDates) ? new Set(filters.visibleDates) : null
  const visWs = filters.ignoreWorkspaceVisibility ? null : filters.visibleWorkspaces || null
  const includeArchived = filters.includeArchived !== false
  const hideShort = filters.hideShortBlocks === true
  const q = String(filters.query || '').trim()

  return list.filter((b) => {
    if (!b) return false
    if (dateSet && !dateSet.has(b.date)) return false
    if (!includeArchived && b.archived) return false
    if (hideShort && !b.isLive && (b.turnCount || 0) <= 1 && (b.durationMin || 0) <= 2) return false
    if (visWs && b.workspaceId && visWs[b.workspaceId] === false) return false
    if (q && !matchScheduleBlock(b, q)) return false
    return true
  })
}

/**
 * Compute active workspace IDs in the visible window STRICTLY BEFORE workspace checkbox filtering,
 * so unchecking a workspace never causes it to disappear from the Filter panel.
 */
export function getActiveWorkspaceIdsInWindow(
  blocks: ReadonlyArray<ScheduleBlock>,
  filters: ScheduleBlockFilters = {},
): Set<string> {
  const matched = filterScheduleBlocks(blocks, { ...filters, ignoreWorkspaceVisibility: true })
  const out = new Set<string>()
  for (const b of matched) {
    if (b.workspaceId) out.add(b.workspaceId)
  }
  return out
}

/**
 * Derive Mini-Month calendar pips strictly from blocks matching the active client filters
 * (hidden workspaces in the Filter panel, search query, archived/short toggles), across all
 * loaded dates (independent of the main grid's 1d/3d/week `visibleDates` slice).
 */
export function buildFilteredMonthPips(
  blocks: ReadonlyArray<ScheduleBlock>,
  filters: Omit<ScheduleBlockFilters, 'visibleDates'> = {},
  wsById?: ReadonlyMap<string, Pick<ScheduleWorkspaceInfo, 'defaultSwatch'>> | null,
): Record<string, ScheduleMonthPip[]> {
  const filtered = filterScheduleBlocks(blocks, { ...filters, visibleDates: undefined })
  let swatchMap: Map<string, WsSwatchKey> | null = null
  if (wsById && wsById.size > 0) {
    swatchMap = new Map<string, WsSwatchKey>()
    for (const [id, ws] of wsById.entries()) {
      if (ws && ws.defaultSwatch) swatchMap.set(id, ws.defaultSwatch)
    }
  }
  return buildMonthPips(filtered, swatchMap)
}

export function sortWorkspaces(
  workspaces: ReadonlyArray<ScheduleWorkspaceInfo>,
  sortKey: WsSortKey = 'updatedAt',
  sortDir: WsSortDir = 'desc',
): ScheduleWorkspaceInfo[] {
  const list = Array.isArray(workspaces) ? workspaces.slice() : []
  const dir = sortDir === 'asc' ? 1 : -1
  list.sort((a, b) => {
    if (sortKey === 'name') {
      const cmp = String(a.name || '').localeCompare(String(b.name || ''), undefined, { sensitivity: 'base' })
      if (cmp !== 0) return cmp * dir
    } else if (sortKey === 'createdAt') {
      const diff = (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0)
      if (diff !== 0) return diff * dir
    } else {
      const diff = (Number(a.updatedAt) || 0) - (Number(b.updatedAt) || 0)
      if (diff !== 0) return diff * dir
    }
    return String(a.id || '').localeCompare(String(b.id || ''))
  })
  return list
}

export interface RectLike {
  left: number
  top: number
  right?: number
  bottom?: number
  width?: number
  height?: number
}

export interface PopoverPosition {
  left: number
  top: number
  width: number
  placement: 'right' | 'left' | 'center'
  caretTop: number
  maxHeight: number
}

const POP_W = 392
const POP_MIN_W = 300
const POP_H_EST = 420
const POP_GAP = 10
const POP_PAD = 12

/**
 * Directional non-occluding detail popover positioning relative to `stageRect`.
 * Prefers right of target card -> falls back left -> fits narrower side (`>= 300px`)
 * before ever falling back to centered overlay.
 */
export function computePopoverPosition(
  targetRect: RectLike,
  stageRect: RectLike,
  clickClientX?: number | null,
): PopoverPosition {
  const sLeft = Number(stageRect.left) || 0
  const sTop = Number(stageRect.top) || 0
  const sW = Math.max(320, Number(stageRect.width) || (Number(stageRect.right) || 1000) - sLeft)
  const sH = Math.max(260, Number(stageRect.height) || (Number(stageRect.bottom) || 680) - sTop)

  const tLeft = (Number(targetRect.left) || sLeft) - sLeft
  const tRight =
    targetRect.right != null ? Number(targetRect.right) - sLeft : tLeft + (Number(targetRect.width) || 160)
  const tTop = (Number(targetRect.top) || sTop) - sTop
  const tBottom =
    targetRect.bottom != null ? Number(targetRect.bottom) - sTop : tTop + (Number(targetRect.height) || 44)
  const tMidY = (tTop + tBottom) / 2

  const maxAllowedW = Math.min(POP_W, sW - POP_PAD * 2)
  const maxHeight = Math.max(220, Math.min(540, sH - POP_PAD * 2))
  const estH = Math.min(POP_H_EST, maxHeight)

  const spaceRight = sW - tRight - POP_PAD
  const spaceLeft = tLeft - POP_PAD

  let placement: 'right' | 'left' | 'center' = 'right'
  let popW = maxAllowedW
  let left = tRight + POP_GAP
  if (spaceRight >= maxAllowedW + POP_GAP) {
    placement = 'right'
    popW = maxAllowedW
    left = tRight + POP_GAP
  } else if (spaceLeft >= maxAllowedW + POP_GAP) {
    placement = 'left'
    popW = maxAllowedW
    left = tLeft - popW - POP_GAP
  } else if (Math.max(spaceRight, spaceLeft) >= POP_MIN_W + POP_GAP) {
    if (spaceRight >= spaceLeft) {
      placement = 'right'
      popW = Math.min(maxAllowedW, Math.floor(spaceRight - POP_GAP))
      left = tRight + POP_GAP
    } else {
      placement = 'left'
      popW = Math.min(maxAllowedW, Math.floor(spaceLeft - POP_GAP))
      left = tLeft - popW - POP_GAP
    }
  } else {
    placement = 'center'
    popW = maxAllowedW
    const anchorX =
      typeof clickClientX === 'number' && Number.isFinite(clickClientX) ? clickClientX - sLeft : sW / 2
    left = Math.max(POP_PAD, Math.min(sW - popW - POP_PAD, anchorX - popW / 2))
  }

  let top = tMidY - estH * 0.36
  top = Math.max(POP_PAD, Math.min(sH - estH - POP_PAD, top))
  const caretTop = Math.max(22, Math.min(estH - 22, tMidY - top))

  return {
    left: Math.round(left),
    top: Math.round(top),
    width: Math.round(popW),
    placement,
    caretTop: Math.round(caretTop),
    maxHeight: Math.round(maxHeight),
  }
}

export function computeHoverTooltipPosition(
  clientX: number,
  clientY: number,
  stageRect: RectLike,
): { left: number; top: number } {
  const sLeft = Number(stageRect.left) || 0
  const sTop = Number(stageRect.top) || 0
  const sW = Math.max(300, Number(stageRect.width) || 1000)
  const sH = Math.max(240, Number(stageRect.height) || 680)
  const tipW = 290
  const tipH = 98
  const relX = clientX - sLeft
  const relY = clientY - sTop
  let left = relX + 14
  if (left + tipW > sW - 10) left = Math.max(10, relX - tipW - 14)
  let top = relY + 14
  if (top + tipH > sH - 10) top = Math.max(10, relY - tipH - 12)
  return { left: Math.round(left), top: Math.round(top) }
}

export function formatMinuteHHMM(min: number): string {
  const clamped = Math.max(0, Math.min(1440, Math.round(Number(min) || 0)))
  const h = Math.floor(clamped / 60)
  const m = clamped % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function formatDurationLabel(minutes: number, locale: LocaleId = 'zh'): string {
  const m = Math.max(0, Math.round(Number(minutes) || 0))
  if (m === 0) return locale === 'en' ? '0m' : '0m'
  const h = Math.floor(m / 60)
  const rem = m % 60
  if (h === 0) return `${rem}m`
  if (rem === 0) return `${h}h`
  return `${h}h ${rem}m`
}

export function formatWeekday(iso: string, locale: LocaleId = 'zh'): string {
  const d = parseIsoDate(iso)
  const arr = (MESSAGES[locale] || MESSAGES.zh).weekdayFull
  return arr[d.getDay()] || ''
}

export function formatRangeTitle(visibleDates: ReadonlyArray<string>, locale: LocaleId = 'zh'): string {
  if (!Array.isArray(visibleDates) || visibleDates.length === 0) return ''
  const first = parseIsoDate(visibleDates[0])
  const last = parseIsoDate(visibleDates[visibleDates.length - 1])
  const y1 = first.getFullYear()
  const m1 = first.getMonth() + 1
  const d1 = first.getDate()
  const y2 = last.getFullYear()
  const m2 = last.getMonth() + 1
  const d2 = last.getDate()

  if (locale === 'en') {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    if (visibleDates.length === 1) return `${months[m1 - 1]} ${d1}, ${y1}`
    if (y1 === y2 && m1 === m2) return `${months[m1 - 1]} ${d1}–${d2}, ${y1}`
    if (y1 === y2) return `${months[m1 - 1]} ${d1} – ${months[m2 - 1]} ${d2}, ${y1}`
    return `${months[m1 - 1]} ${d1}, ${y1} – ${months[m2 - 1]} ${d2}, ${y2}`
  }

  if (visibleDates.length === 1) return `${y1}年${m1}月${d1}日`
  if (y1 === y2 && m1 === m2) return `${y1}年${m1}月${d1}日–${d2}日`
  if (y1 === y2) return `${y1}年${m1}月${d1}日–${m2}月${d2}日`
  return `${y1}年${m1}月${d1}日–${y2}年${m2}月${d2}日`
}

export function formatMiniMonthLabel(
  year: number,
  month0: number,
  locale: LocaleId = 'zh',
): { month: string; year: string } {
  if (locale === 'en') {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ]
    return { month: months[month0] || '', year: String(year) }
  }
  return { month: `${month0 + 1}月`, year: `${year}年` }
}

export function formatShortMD(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''))
  if (!m) return String(iso || '')
  return `${Number(m[2])}/${Number(m[3])}`
}

export function formatAgendaDayLabel(iso: string, todayIso: string, locale: LocaleId = 'zh'): string {
  const diff = diffIsoDays(iso, todayIso)
  if (locale === 'en') {
    if (diff === 0) return 'Today'
    if (diff === -1) return 'Yesterday'
    if (diff === 1) return 'Tomorrow'
    return formatWeekday(iso, 'en')
  }
  if (diff === 0) return '今天'
  if (diff === -1) return '昨天'
  if (diff === 1) return '明天'
  return formatWeekday(iso, 'zh')
}

export interface BlockLabelPair {
  /** Default visible text in the colored block/agenda label slot. */
  primary: string
  /** Hover-reveal alternate text; empty string when no swap should occur. */
  alternate: string
  /** Whether hovering should smoothly swap `primary` <-> `alternate`. */
  canSwap: boolean
}

/**
 * Resolve the colored session title for tooltips & scrub popups.
 * When a session has no independent title (`sessionTitle` is empty or identical to
 * the block's opening message `title`), falls back to `workspaceName` so tooltips
 * never duplicate the prompt body right underneath.
 */
export function resolveBlockSessionLabel(
  block: Pick<ScheduleBlock, 'sessionTitle' | 'title' | 'workspaceName'>,
): string {
  const ws = String(block.workspaceName || '').trim()
  const title = String(block.title || '').trim()
  const sess = String(block.sessionTitle || '').trim()
  if (!sess || sess === title) return ws || sess || title
  return sess
}

/**
 * Resolve the `(primary, alternate)` pair for a block's colored header/tag slot:
 * - Untitled / duplicate sessions (`sessionTitle` empty or identical to `block.title`)
 *   always fall back to `workspaceName` with `canSwap: false` (no duplicate prompt text).
 * - Identical `sessionTitle` and `workspaceName` render as a single non-swapping label.
 * - Otherwise swaps `sessionTitle <-> workspaceName` according to `mode`.
 */
export function resolveBlockLabelPair(
  block: Pick<ScheduleBlock, 'sessionTitle' | 'title' | 'workspaceName'>,
  mode: BlockLabelMode = 'session',
): BlockLabelPair {
  const ws = String(block.workspaceName || '').trim()
  const title = String(block.title || '').trim()
  const sess = String(block.sessionTitle || '').trim()
  if (!sess || sess === title) {
    const fallback = ws || sess || title
    return { primary: fallback, alternate: '', canSwap: false }
  }
  if (!ws || sess === ws) {
    return { primary: sess, alternate: '', canSwap: false }
  }
  if (mode === 'workspace') {
    return { primary: ws, alternate: sess, canSwap: true }
  }
  return { primary: sess, alternate: ws, canSwap: true }
}
