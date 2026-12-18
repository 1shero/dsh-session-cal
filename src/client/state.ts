/**
 * Persistent Client UI preferences (`localStorage` key: `dsh.session-cal.ui.v1`).
 * Ported from `dsh-pinocchio/src/supervisor/workspace-schedule-state.js` and
 * extended with `agendaGranularity` (`block` | `message`) while removing Stage 1
 * color/phase options. Zero module-level mutable state.
 */

import { normalizeWsColorValue } from '../shared/schedule-model'
import type {
  AgendaGranularity,
  BlockLabelMode,
  GapMinutes,
  ScheduleLayoutMode,
  ScheduleSpan,
  ScheduleUiState,
  SideTab,
  WsColorValue,
  WsSortDir,
  WsSortKey,
} from '../shared/types'

export const SESSION_CAL_UI_KEY = 'dsh.session-cal.ui.v1'

export const MIN_TRANSPOSED_TABLE_WIDTH = 240
export const MAX_TRANSPOSED_TABLE_WIDTH = 560
export const DEFAULT_TRANSPOSED_TABLE_WIDTH = 400

const MAX_WS_COLOR_ENTRIES = 200
const MAX_HIDDEN_WS_ENTRIES = 200

export const DEFAULT_SCHEDULE_UI: Readonly<ScheduleUiState> = Object.freeze({
  span: '3day',
  layoutMode: 'vertical',
  transposedTableWidth: DEFAULT_TRANSPOSED_TABLE_WIDTH,
  hiddenWeekdays: Object.freeze([]) as unknown as number[],
  gapMinutes: 30,
  showNight: false,
  includeArchived: true,
  hideShortBlocks: false,
  showMessageBadge: true,
  hideWeekMsgTime: true,
  blockLabelMode: 'session',
  includeSidechat: false,
  includeSubagent: false,
  includeInternal: null,
  sideCollapsed: null,
  sideTab: 'agenda',
  agendaGranularity: 'block',
  wsSectionCollapsed: false,
  wsSortKey: 'updatedAt',
  wsSortDir: 'desc',
  wsShowAll: false,
  wsColorMap: Object.freeze({}) as Record<string, WsColorValue>,
  hiddenWorkspaceIds: Object.freeze([]) as unknown as string[],
})

function sanitizeHiddenWeekdays(raw: unknown): number[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<number>()
  for (const item of raw) {
    const n =
      typeof item === 'number' ? item : typeof item === 'string' && item.trim() !== '' ? Number(item) : NaN
    if (!Number.isInteger(n) || n < 0 || n > 6) continue
    seen.add(n)
    // Guarantee at least 1 weekday always remains visible in Week view
    if (seen.size >= 6) break
  }
  return Array.from(seen).sort((a, b) => a - b)
}

function sanitizeTransposedTableWidth(raw: unknown): number {
  const n = Number(raw)
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_TRANSPOSED_TABLE_WIDTH
  return Math.max(MIN_TRANSPOSED_TABLE_WIDTH, Math.min(MAX_TRANSPOSED_TABLE_WIDTH, Math.round(n)))
}

function sanitizeHiddenWorkspaceIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  const out: string[] = []
  const seen = new Set<string>()
  for (const item of raw) {
    if (out.length >= MAX_HIDDEN_WS_ENTRIES) break
    const clean = String(item || '').trim()
    if (!clean || seen.has(clean)) continue
    seen.add(clean)
    out.push(clean)
  }
  return out
}

function sanitizeWsColorMap(raw: unknown): Record<string, WsColorValue> {
  const out: Record<string, WsColorValue> = {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out
  const src = raw as Record<string, unknown>
  let count = 0
  for (const key of Object.keys(src)) {
    if (count >= MAX_WS_COLOR_ENTRIES) break
    const cleanKey = String(key || '').trim()
    if (!cleanKey) continue
    const val = normalizeWsColorValue(src[key])
    if (!val) continue
    out[cleanKey] = val
    count += 1
  }
  return out
}

export function sanitizeScheduleUi(raw: unknown): ScheduleUiState {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {}
  const gapNum = Math.floor(Number(src.gapMinutes) || 0)
  const span: ScheduleSpan =
    src.span === 'day' || src.span === 'week' || src.span === '3day' ? src.span : '3day'
  const layoutMode: ScheduleLayoutMode = src.layoutMode === 'transposed' ? 'transposed' : 'vertical'
  const transposedTableWidth = sanitizeTransposedTableWidth(src.transposedTableWidth)
  const hiddenWeekdays = sanitizeHiddenWeekdays(src.hiddenWeekdays)
  const gapMinutes: GapMinutes = gapNum === 15 || gapNum === 60 ? gapNum : 30
  const sideTab: SideTab = src.sideTab === 'filter' ? 'filter' : 'agenda'
  const agendaGranularity: AgendaGranularity = src.agendaGranularity === 'message' ? 'message' : 'block'
  const wsSortKey: WsSortKey =
    src.wsSortKey === 'createdAt' || src.wsSortKey === 'name' || src.wsSortKey === 'updatedAt'
      ? src.wsSortKey
      : 'updatedAt'
  const wsSortDir: WsSortDir = src.wsSortDir === 'asc' ? 'asc' : 'desc'
  const blockLabelMode: BlockLabelMode = src.blockLabelMode === 'workspace' ? 'workspace' : 'session'

  return {
    span,
    layoutMode,
    transposedTableWidth,
    hiddenWeekdays,
    gapMinutes,
    showNight: src.showNight === true,
    includeArchived: src.includeArchived !== false,
    hideShortBlocks: src.hideShortBlocks === true,
    showMessageBadge: src.showMessageBadge !== false,
    hideWeekMsgTime: src.hideWeekMsgTime !== false,
    blockLabelMode,
    includeSidechat: src.includeSidechat === true,
    includeSubagent: src.includeSubagent === true,
    includeInternal: typeof src.includeInternal === 'boolean' ? src.includeInternal : null,
    sideCollapsed: typeof src.sideCollapsed === 'boolean' ? src.sideCollapsed : null,
    sideTab,
    agendaGranularity,
    wsSectionCollapsed: src.wsSectionCollapsed === true,
    wsSortKey,
    wsSortDir,
    wsShowAll: src.wsShowAll === true,
    wsColorMap: sanitizeWsColorMap(src.wsColorMap),
    hiddenWorkspaceIds: sanitizeHiddenWorkspaceIds(src.hiddenWorkspaceIds),
  }
}

export interface StorageLike {
  getItem: (key: string) => string | null
  setItem: (key: string, value: string) => void
}

export function loadScheduleUi(storage?: StorageLike | null): ScheduleUiState {
  if (!storage || typeof storage.getItem !== 'function') {
    return sanitizeScheduleUi(DEFAULT_SCHEDULE_UI)
  }
  try {
    const raw = storage.getItem(SESSION_CAL_UI_KEY)
    if (!raw) return sanitizeScheduleUi(DEFAULT_SCHEDULE_UI)
    return sanitizeScheduleUi(JSON.parse(raw))
  } catch {
    return sanitizeScheduleUi(DEFAULT_SCHEDULE_UI)
  }
}

export function saveScheduleUi(
  storage: StorageLike | null | undefined,
  ui: ScheduleUiState,
): ScheduleUiState {
  const clean = sanitizeScheduleUi(ui)
  if (!storage || typeof storage.setItem !== 'function') return clean
  try {
    storage.setItem(SESSION_CAL_UI_KEY, JSON.stringify(clean))
  } catch {
    /* Storage quota / private mode is non-fatal */
  }
  return clean
}
