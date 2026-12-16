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
  computeDurationStats,
  defaultSwatchForWorkspaceKey,
  packDayBlocks,
  toLocalIsoDate,
} from './schedule-engine'
import type {
  FoldedMessageSegment,
  LocaleId,
  ScheduleBlock,
  ScheduleSpan,
  ScheduleWorkspaceInfo,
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

export function getSwatchLabel(key: WsSwatchKey, locale: LocaleId = 'zh'): string {
  return (SWATCH_LABELS[locale] && SWATCH_LABELS[locale][key]) || SWATCH_LABELS.zh[key] || key
}

export function resolveWsSwatchKey(
  ws: { id?: string; path?: string; defaultSwatch?: WsSwatchKey } | null | undefined,
  wsColorMap?: Readonly<Record<string, WsSwatchKey>> | null,
): WsSwatchKey {
  const id = String((ws && ws.id) || '')
  if (id && wsColorMap && Object.prototype.hasOwnProperty.call(wsColorMap, id)) {
    const picked = wsColorMap[id]
    if (SCHEDULE_WS_SWATCH_KEYS.includes(picked)) return picked
  }
  if (ws && ws.defaultSwatch && SCHEDULE_WS_SWATCH_KEYS.includes(ws.defaultSwatch)) {
    return ws.defaultSwatch
  }
  return defaultSwatchForWorkspaceKey(String((ws && (ws.path || ws.id)) || ''))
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

/**
 * Compute ordered visible ISO dates for the active span (`day` | `3day` | `week`).
 */
export function getVisibleDates(anchorIso: string, span: ScheduleSpan, todayIso?: string): string[] {
  const safeAnchor = anchorIso || todayIso || toLocalIsoDate(Date.now())
  if (span === 'day') return [safeAnchor]
  if (span === 'week') {
    const mon = getMondayOfIso(safeAnchor)
    return Array.from({ length: 7 }, (_, i) => shiftIsoDate(mon, i))
  }
  const refToday = todayIso || safeAnchor
  const endIso = get3DayBucketEnd(safeAnchor, refToday)
  return [shiftIsoDate(endIso, -2), shiftIsoDate(endIso, -1), endIso]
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
