/**
 * Main Full-Bleed Workspace Session Calendar View (`src/client/ScheduleView.tsx`).
 *
 * Ported from `dsh-pinocchio/src/supervisor/workspace-schedule-view.js` and
 * rebuilt in strict TypeScript TSX for pure Stage 0:
 * - Pure 8-color low-saturation mineral workspace palette (zero Stage 1 phase toggles/UI);
 * - Single-message classic 42px square flat card + A1+ composite multi-message card
 *   with ZERO colored dots before user-message rows;
 * - Direct-DOM A2 hover tooltip & popover drag (zero React `setState` per mousemove — Pitfall #17);
 * - Persistent smooth Agenda scrolling with `-21d..+35d` rollover & `subOffset` preservation (Pitfall #56);
 * - Zero spurious grid/thumb animations on in-bucket focus or clicks;
 * - 15s visibility-gated polling + `partial: true` 300ms continuation + monotonic request seq guard;
 * - Dual Settings access: shortcut modal from toolbar Options + live sync with native DSH Settings;
 * - Strict `Esc` priority cascade (`ctxMenu -> settingsModal -> popovers -> detailPopover -> closePanel`).
 *
 * Zero module-level mutable state.
 */

import React from 'react'
import { createTranslator } from '../shared/i18n'
import {
  SCHEDULE_MIN_BLOCK_PX,
  SCHEDULE_PX_PER_HOUR,
  computeDurationStats,
  computeHoverTooltipPosition,
  computePopoverPosition,
  computeRequestWindowMs,
  filterScheduleBlocks,
  formatDurationLabel,
  formatMinuteHHMM,
  formatRangeTitle,
  formatWeekday,
  get3DayBucketEnd,
  getActiveWorkspaceIdsInWindow,
  getAgendaDates,
  getVisibleDates,
  packDayBlocks,
  parseIsoDate,
  resolveWsSwatchKey,
  shiftIsoDate,
  toLocalIsoDate,
  type PopoverPosition,
  type RectLike,
} from '../shared/schedule-model'
import type {
  FoldedMessageSegment,
  GapMinutes,
  LocaleId,
  ScheduleBlock,
  ScheduleDetailResponse,
  ScheduleResponse,
  ScheduleSpan,
  ScheduleUiState,
} from '../shared/types'
import type { RpcClient } from './bridge'
import {
  canCloseSchedulePanel,
  closeSchedulePanelInHost,
  openFileInDshSidebarPreview,
  openSessionInHost,
  resolveAbsoluteFilePath,
  type ClientContextLike,
} from './host-nav'
import { animToggleClass, renderIcon, useDshTheme, useSlidingThumb, type AnimState } from './kit'
import { ScheduleGridCard } from './ScheduleGridCard'
import { SchedulePopover } from './SchedulePopover'
import { ScheduleSidebar } from './ScheduleSidebar'
import { SettingsPanel } from './SettingsPanel'
import { loadScheduleUi, saveScheduleUi } from './state'

const DAY_START_NORMAL = 8 * 60
const DAY_END_NORMAL = 20 * 60
const POLL_INTERVAL_MS = 15_000
const PARTIAL_CONTINUE_MS = 150
const PARTIAL_STALLED_MAX_MS = 1200
const MAX_PARTIAL_CONTINUATIONS = 40
const FIRST_PAINT_BUDGET_MS = 500
const STEADY_BUDGET_MS = 1500
const DOUBLE_CLICK_MS = 380
const AUTO_COLLAPSE_STAGE_PX = 760

function tzGmtLabel(): string {
  const offMin = -new Date().getTimezoneOffset()
  const sign = offMin >= 0 ? '+' : '-'
  const absH = Math.floor(Math.abs(offMin) / 60)
  return `GMT${sign}${absH}`
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!target || typeof Element === 'undefined' || !(target instanceof Element)) return false
  const tag = target.tagName ? target.tagName.toUpperCase() : ''
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if ((target as HTMLElement).isContentEditable) return true
  return Boolean(target.closest && target.closest('[contenteditable="true"]'))
}

function hasExternalModalDialog(root: HTMLElement | null): boolean {
  if (typeof document === 'undefined') return false
  const dialogs = document.querySelectorAll('[role="dialog"], [aria-modal="true"]')
  for (const dlg of dialogs) {
    if (!root || !root.contains(dlg)) return true
  }
  return false
}

function isoYearMonth(iso: string): { year: number; month0: number } {
  const m = /^(\d{4})-(\d{2})-\d{2}$/.exec(String(iso || ''))
  if (!m) {
    const d = new Date()
    return { year: d.getFullYear(), month0: d.getMonth() }
  }
  return { year: Number(m[1]), month0: Number(m[2]) - 1 }
}

export interface ScheduleViewProps {
  ctx: ClientContextLike | null
  rpc: RpcClient
  locale: LocaleId
  externalRefreshSeq?: number
  onSettingsChanged?: () => void
  now?: () => number
}

export function ScheduleView(props: ScheduleViewProps): React.ReactElement {
  const { ctx, rpc, locale, externalRefreshSeq = 0, onSettingsChanged } = props
  const nowFn = props.now || Date.now
  const t = React.useMemo(() => createTranslator(locale), [locale])

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const theme = useDshTheme(rootRef)

  const todayIso = toLocalIsoDate(nowFn())
  const todayYM = isoYearMonth(todayIso)

  const [scheduleUi, setScheduleUi] = React.useState<ScheduleUiState>(() =>
    loadScheduleUi(typeof window !== 'undefined' ? window.localStorage : null),
  )
  const [anchorDate, setAnchorDate] = React.useState(todayIso)
  const [focusedDate, setFocusedDate] = React.useState(todayIso)
  const [miniYear, setMiniYear] = React.useState(todayYM.year)
  const [miniMonth, setMiniMonth] = React.useState(todayYM.month0)
  const [queryDraft, setQueryDraft] = React.useState('')
  const [query, setQuery] = React.useState('')

  const [optionsOpen, setOptionsOpen] = React.useState(false)
  const [sortOpen, setSortOpen] = React.useState(false)
  const [swatchOpenFor, setSwatchOpenFor] = React.useState('')
  const [swatchAnchorTop, setSwatchAnchorTop] = React.useState(260)
  const [settingsModalOpen, setSettingsModalOpen] = React.useState(false)

  const [hoveredGroupKey, setHoveredGroupKey] = React.useState('')
  const [unlockedScrollIds, setUnlockedScrollIds] = React.useState<Record<string, true>>({})
  const [hoveredMsgTip, setHoveredMsgTip] = React.useState<{
    block: ScheduleBlock
    msg: FoldedMessageSegment
    left: number
    top: number
  } | null>(null)
  const [stageWidth, setStageWidth] = React.useState(0)
  const [gridAnim, setGridAnim] = React.useState<AnimState>({ dir: '', seq: 0 })
  const [miniAnim, setMiniAnim] = React.useState<AnimState>({ dir: '', seq: 0 })

  // Detail popover state
  const [selectedBlockId, setSelectedBlockId] = React.useState('')
  const [selectedMsgIndex, setSelectedMsgIndex] = React.useState(0)
  const [popoverPos, setPopoverPos] = React.useState<PopoverPosition | null>(null)
  const [popoverDragged, setPopoverDragged] = React.useState(false)
  const [detailState, setDetailState] = React.useState<{
    blockId: string
    data: ScheduleDetailResponse | null
    loading: boolean
    error: string
  }>({ blockId: '', data: null, loading: false, error: '' })
  const [localRefreshSeq, setLocalRefreshSeq] = React.useState(0)

  // Schedule data
  const [scheduleData, setScheduleData] = React.useState<ScheduleResponse>({
    ok: true,
    available: true,
    partial: false,
    syncedCount: 0,
    totalCandidates: 0,
    revision: 0,
    workspaces: [],
    blocks: [],
    monthPips: {},
  })
  const [loading, setLoading] = React.useState(false)
  const [loadError, setLoadError] = React.useState('')

  // Refs (zero module-level mutable state)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const calScrollRef = React.useRef<HTMLDivElement | null>(null)
  const agendaScrollRef = React.useRef<HTMLDivElement | null>(null)
  const spanSegRef = React.useRef<HTMLDivElement | null>(null)
  const spanThumbRef = React.useRef<HTMLSpanElement | null>(null)
  const dockSegRef = React.useRef<HTMLDivElement | null>(null)
  const dockThumbRef = React.useRef<HTMLSpanElement | null>(null)
  const gapSegRef = React.useRef<HTMLDivElement | null>(null)
  const gapThumbRef = React.useRef<HTMLSpanElement | null>(null)
  const hoverTipRef = React.useRef<HTMLDivElement | null>(null)
  const hoverTipPosRef = React.useRef({ left: 0, top: 0 })
  const popRef = React.useRef<HTMLDivElement | null>(null)

  const reqSeqRef = React.useRef(0)
  const inFlightFetchRef = React.useRef(false)
  const detailReqSeqRef = React.useRef(0)
  const selectedBlockAnchorRef = React.useRef<{ sessionId: string; startSeq: number; endSeq: number } | null>(
    null,
  )
  const composingRef = React.useRef(false)
  const lastBlockClickRef = React.useRef({ id: '', msgIndex: 0, ts: 0 })
  const prevHostHideInternalRef = React.useRef<boolean | undefined>(undefined)
  const programmaticAgendaScrollUntilRef = React.useRef(0)
  const programmaticGridScrollUntilRef = React.useRef(0)
  const pendingAgendaScrollRef = React.useRef<{ iso: string; subOffset: number; guardMs: number } | null>({
    iso: todayIso,
    subOffset: 0,
    guardMs: 240,
  })
  const stickyAgendaTargetRef = React.useRef<{
    iso: string
    subOffset: number
    monthKey: string
    settleOnNextLayout: boolean
  } | null>({
    iso: todayIso,
    subOffset: 0,
    monthKey: `${todayYM.year}-${todayYM.month0}`,
    settleOnNextLayout: false,
  })
  const lastAgendaLayoutKeyRef = React.useRef('')
  const suppressStageClickUntilRef = React.useRef(0)
  const popDragCleanupRef = React.useRef<(() => void) | null>(null)
  const partialTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const patchUi = React.useCallback((partial: Partial<ScheduleUiState>) => {
    setScheduleUi((prev) => {
      const next = saveScheduleUi(typeof window !== 'undefined' ? window.localStorage : null, {
        ...prev,
        ...partial,
      })
      return next
    })
  }, [])

  const getStageRect = (): RectLike =>
    stageRef.current && typeof stageRef.current.getBoundingClientRect === 'function'
      ? stageRef.current.getBoundingClientRect()
      : { left: 0, top: 0, width: 1000, height: 680 }

  const visibleDates = React.useMemo(
    () => getVisibleDates(anchorDate, scheduleUi.span, todayIso),
    [anchorDate, scheduleUi.span, todayIso],
  )
  const visibleDatesKey = visibleDates.join(',')

  const reqWindow = React.useMemo(
    () => computeRequestWindowMs(visibleDates, miniYear, miniMonth),
    [visibleDatesKey, miniYear, miniMonth],
  )
  const reqWindowKey = `${reqWindow.rangeStartMs}:${reqWindow.rangeEndMs}:${reqWindow.monthStartMs}:${reqWindow.monthEndMs}:${reqWindow.tzOffsetMin}`
  const reqWindowRef = React.useRef(reqWindow)
  reqWindowRef.current = reqWindow

  const visibleBoundsRef = React.useRef({
    visibleStartMs: reqWindow.rangeStartMs,
    visibleEndMs: reqWindow.rangeEndMs,
  })
  if (visibleDates.length > 0) {
    const firstD = parseIsoDate(visibleDates[0])
    const lastD = parseIsoDate(visibleDates[visibleDates.length - 1])
    visibleBoundsRef.current = {
      visibleStartMs: firstD.getTime(),
      visibleEndMs: new Date(lastD.getFullYear(), lastD.getMonth(), lastD.getDate() + 1).getTime() - 1,
    }
  }

  const visibleWorkspaces = React.useMemo(() => {
    const map: Record<string, boolean> = {}
    for (const wid of scheduleUi.hiddenWorkspaceIds) {
      if (wid) map[wid] = false
    }
    return map
  }, [scheduleUi.hiddenWorkspaceIds])

  const sideCollapsed =
    scheduleUi.sideCollapsed === null
      ? stageWidth > 0 && stageWidth < AUTO_COLLAPSE_STAGE_PX
      : scheduleUi.sideCollapsed === true

  useSlidingThumb(spanSegRef, spanThumbRef, scheduleUi.span, locale)
  useSlidingThumb(dockSegRef, dockThumbRef, scheduleUi.sideTab, `${sideCollapsed ? 'c' : 'o'}:${locale}`)
  useSlidingThumb(
    gapSegRef,
    gapThumbRef,
    String(scheduleUi.gapMinutes),
    `${optionsOpen ? 'open' : 'closed'}:${locale}`,
  )

  const triggerGridAnim = (dir: AnimState['dir']) => {
    if (!dir) return
    setGridAnim((prev) => ({ dir, seq: prev.seq + 1 }))
  }

  const triggerMiniAnim = (dir: AnimState['dir']) => {
    if (!dir) return
    setMiniAnim((prev) => ({ dir, seq: prev.seq + 1 }))
  }

  const dismissDetailPopover = React.useCallback(() => {
    detailReqSeqRef.current += 1
    setSelectedBlockId('')
    setSelectedMsgIndex(0)
    selectedBlockAnchorRef.current = null
    setPopoverPos(null)
    setPopoverDragged(false)
    setHoveredMsgTip(null)
    setDetailState({ blockId: '', data: null, loading: false, error: '' })
    lastBlockClickRef.current = { id: '', msgIndex: 0, ts: 0 }
  }, [])

  // Reset unlocked card internal scroll states when changing bucket/span
  React.useEffect(() => {
    setUnlockedScrollIds((prev) => (Object.keys(prev).length > 0 ? {} : prev))
    setHoveredMsgTip(null)
  }, [visibleDatesKey, scheduleUi.span])

  // Cleanup drag & timers on unmount
  React.useEffect(
    () => () => {
      if (popDragCleanupRef.current) popDragCleanupRef.current()
      if (partialTimerRef.current) clearTimeout(partialTimerRef.current)
    },
    [],
  )

  // Observe stage width for < 760px sidebar auto-collapse
  React.useEffect(() => {
    const el = stageRef.current
    if (!el || typeof window === 'undefined') return undefined
    const sync = () => {
      const w = Math.round(el.clientWidth || 0)
      if (w > 0) setStageWidth((prev) => (prev === w ? prev : w))
    }
    sync()
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(sync)
      ro.observe(el)
      return () => ro.disconnect()
    }
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  // Fetch Host schedule data + 15s visibility-gated polling + `partial: true` 150ms continuation.
  // Keyed on `reqWindowKey` (NOT `visibleDatesKey`) so switching Day/3-Day/Week or stepping
  // inside the already-fetched 85-day Agenda range is instant with zero redundant RPCs!
  React.useEffect(() => {
    let disposed = false
    let partialAttempts = 0
    let prevSynced = -1
    const win = reqWindowRef.current
    let firstFetch = true

    const fetchOnce = () => {
      if (disposed) return
      if (partialTimerRef.current) {
        clearTimeout(partialTimerRef.current)
        partialTimerRef.current = null
      }
      const seq = reqSeqRef.current + 1
      reqSeqRef.current = seq
      inFlightFetchRef.current = true
      const requestBudgetMs = firstFetch ? FIRST_PAINT_BUDGET_MS : STEADY_BUDGET_MS
      firstFetch = false
      setLoading(true)

      rpc<ScheduleResponse>('schedule', {
        rangeStartMs: win.rangeStartMs,
        rangeEndMs: win.rangeEndMs,
        monthStartMs: win.monthStartMs,
        monthEndMs: win.monthEndMs,
        visibleStartMs: visibleBoundsRef.current.visibleStartMs,
        visibleEndMs: visibleBoundsRef.current.visibleEndMs,
        tzOffsetMin: win.tzOffsetMin,
        gapMinutes: scheduleUi.gapMinutes,
        includeArchived: scheduleUi.includeArchived,
        hideShortBlocks: scheduleUi.hideShortBlocks,
        includeSidechat: scheduleUi.includeSidechat,
        includeSubagent: scheduleUi.includeSubagent,
        includeInternal: scheduleUi.includeInternal,
        budgetMs: requestBudgetMs,
      })
        .then((res) => {
          if (seq === reqSeqRef.current) inFlightFetchRef.current = false
          if (disposed || seq !== reqSeqRef.current) return
          setLoading(false)
          setLoadError('')
          if (res && typeof res === 'object') {
            if (res.partial !== true && stickyAgendaTargetRef.current) {
              stickyAgendaTargetRef.current = {
                ...stickyAgendaTargetRef.current,
                settleOnNextLayout: true,
              }
            }
            if (
              typeof res.hideInternalByDefault === 'boolean' &&
              prevHostHideInternalRef.current !== undefined &&
              prevHostHideInternalRef.current !== res.hideInternalByDefault
            ) {
              patchUi({ includeInternal: null })
            }
            if (typeof res.hideInternalByDefault === 'boolean') {
              prevHostHideInternalRef.current = res.hideInternalByDefault
            }
            setScheduleData(res)
            const curSynced = Number(res.syncedCount) || 0
            if (res.partial === true && partialAttempts < MAX_PARTIAL_CONTINUATIONS) {
              let nextDelayMs = PARTIAL_CONTINUE_MS
              if (curSynced > prevSynced) {
                prevSynced = curSynced
                partialAttempts = 0
              } else {
                partialAttempts += 1
                nextDelayMs = Math.min(PARTIAL_STALLED_MAX_MS, PARTIAL_CONTINUE_MS * (partialAttempts + 1))
              }
              partialTimerRef.current = setTimeout(() => {
                partialTimerRef.current = null
                fetchOnce()
              }, nextDelayMs)
            }
          }
        })
        .catch((err) => {
          if (seq === reqSeqRef.current) inFlightFetchRef.current = false
          if (!disposed && seq === reqSeqRef.current) {
            setLoading(false)
            setLoadError(String((err as Error)?.message || err || 'Load failed').slice(0, 160))
          }
        })
    }

    fetchOnce()

    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      if (inFlightFetchRef.current) return
      fetchOnce()
    }, POLL_INTERVAL_MS)

    return () => {
      disposed = true
      inFlightFetchRef.current = false
      if (partialTimerRef.current) {
        clearTimeout(partialTimerRef.current)
        partialTimerRef.current = null
      }
      clearInterval(timer)
    }
  }, [
    rpc,
    reqWindowKey,
    scheduleUi.gapMinutes,
    scheduleUi.includeArchived,
    scheduleUi.hideShortBlocks,
    scheduleUi.includeSidechat,
    scheduleUi.includeSubagent,
    scheduleUi.includeInternal,
    externalRefreshSeq,
    localRefreshSeq,
  ])

  // Strict layered Escape cascade:
  // ctxMenu (capture in SchedulePopover) -> settingsModal -> popovers -> detailPopover -> close panel
  const canClosePanel = canCloseSchedulePanel(ctx)
  const handleClosePanel = React.useCallback(() => {
    closeSchedulePanelInHost(ctx)
  }, [ctx])

  React.useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key !== 'Escape' || ev.defaultPrevented || ev.isComposing) return
      if (settingsModalOpen) {
        setSettingsModalOpen(false)
        return
      }
      if (optionsOpen || sortOpen || swatchOpenFor) {
        setOptionsOpen(false)
        setSortOpen(false)
        setSwatchOpenFor('')
        return
      }
      if (selectedBlockId) {
        dismissDetailPopover()
        return
      }
      const activeEl = typeof document !== 'undefined' ? document.activeElement : null
      if (isEditableElement(ev.target) || isEditableElement(activeEl)) return
      if (hasExternalModalDialog(rootRef.current)) return
      if (closeSchedulePanelInHost(ctx)) {
        ev.preventDefault()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [ctx, settingsModalOpen, optionsOpen, sortOpen, swatchOpenFor, selectedBlockId, dismissDetailPopover])

  // Exact untransformed `offsetTop + subOffset` Agenda scroll alignment (Pitfalls #56 & #57)
  const scrollAgendaToDate = (iso: string, opts: { subOffset?: number; guardMs?: number } = {}): boolean => {
    const el = agendaScrollRef.current
    if (!el) return false
    const grp = el.querySelector(`[data-sc-date="${iso}"]`) as HTMLElement | null
    if (!grp) return false
    programmaticAgendaScrollUntilRef.current = nowFn() + (opts.guardMs ?? 240)
    el.scrollTop = Math.max(0, grp.offsetTop + Math.max(0, Number(opts.subOffset) || 0))
    return true
  }

  const requestAgendaScroll = (
    iso: string,
    opts: { willChangeMonth?: boolean; subOffset?: number; guardMs?: number } = {},
  ) => {
    const subOffset = opts.subOffset ?? 0
    const guardMs = opts.guardMs ?? 240
    pendingAgendaScrollRef.current = { iso, subOffset, guardMs }
    if (opts.willChangeMonth) {
      const ym = isoYearMonth(iso)
      stickyAgendaTargetRef.current = {
        iso,
        subOffset,
        monthKey: `${ym.year}-${ym.month0}`,
        settleOnNextLayout: false,
      }
    } else {
      stickyAgendaTargetRef.current = null
    }
    if (!opts.willChangeMonth && scrollAgendaToDate(iso, { subOffset, guardMs })) {
      pendingAgendaScrollRef.current = null
    }
  }

  const stepMiniMonth = (delta: number) => {
    const total = miniYear * 12 + miniMonth + delta
    const nextYear = Math.floor(total / 12)
    const nextMonth = ((total % 12) + 12) % 12
    const targetIso =
      todayYM.year === nextYear && todayYM.month0 === nextMonth
        ? todayIso
        : `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-01`
    pendingAgendaScrollRef.current = { iso: targetIso, subOffset: 0, guardMs: 250 }
    stickyAgendaTargetRef.current = {
      iso: targetIso,
      subOffset: 0,
      monthKey: `${nextYear}-${nextMonth}`,
      settleOnNextLayout: false,
    }
    triggerMiniAnim(delta > 0 ? 'next' : 'prev')
    setMiniYear(nextYear)
    setMiniMonth(nextMonth)
  }

  const navigateToDate = (iso: string, opts: { syncAgenda?: boolean; fadeIfSameWindow?: boolean } = {}) => {
    dismissDetailPopover()
    if (!visibleDates.includes(iso)) {
      const lastVisible = visibleDates[visibleDates.length - 1] || ''
      triggerGridAnim(iso > lastVisible ? 'next' : 'prev')
    } else if (opts.fadeIfSameWindow) {
      triggerGridAnim('fade')
    }
    setFocusedDate(iso)
    setAnchorDate(scheduleUi.span === '3day' ? get3DayBucketEnd(iso, todayIso) : iso)
    const ym = isoYearMonth(iso)
    const curTotal = miniYear * 12 + miniMonth
    const nextTotal = ym.year * 12 + ym.month0
    const willChangeMonth = nextTotal !== curTotal
    if (willChangeMonth) triggerMiniAnim(nextTotal > curTotal ? 'next' : 'prev')
    setMiniYear(ym.year)
    setMiniMonth(ym.month0)
    if (opts.syncAgenda !== false) requestAgendaScroll(iso, { willChangeMonth })
  }

  const stepRange = (dir: -1 | 1) => {
    const delta = scheduleUi.span === 'day' ? dir : scheduleUi.span === 'week' ? dir * 7 : dir * 3
    const next = shiftIsoDate(anchorDate, delta)
    const nextAnchor = scheduleUi.span === '3day' ? get3DayBucketEnd(next, todayIso) : next
    const nextDates = getVisibleDates(nextAnchor, scheduleUi.span, todayIso)
    const nextFocus = dir > 0 ? nextDates[0] : nextDates[nextDates.length - 1]
    dismissDetailPopover()
    triggerGridAnim(dir > 0 ? 'next' : 'prev')
    setAnchorDate(nextAnchor)
    setFocusedDate(nextFocus)
    const ym = isoYearMonth(nextFocus)
    const curTotal = miniYear * 12 + miniMonth
    const nextTotal = ym.year * 12 + ym.month0
    const willChangeMonth = nextTotal !== curTotal
    if (willChangeMonth) triggerMiniAnim(nextTotal > curTotal ? 'next' : 'prev')
    setMiniYear(ym.year)
    setMiniMonth(ym.month0)
    requestAgendaScroll(nextFocus, { willChangeMonth })
  }

  const allBlocks = Array.isArray(scheduleData.blocks) ? scheduleData.blocks : []
  const workspaces = Array.isArray(scheduleData.workspaces) ? scheduleData.workspaces : []
  const wsById = React.useMemo(() => new Map(workspaces.map((w) => [w.id, w])), [workspaces])

  const baseFilters = React.useMemo(
    () => ({
      visibleDates,
      visibleWorkspaces,
      includeArchived: scheduleUi.includeArchived,
      hideShortBlocks: scheduleUi.hideShortBlocks,
      query,
    }),
    [visibleDates, visibleWorkspaces, scheduleUi.includeArchived, scheduleUi.hideShortBlocks, query],
  )

  const activeWorkspaceIds = React.useMemo(
    () => getActiveWorkspaceIdsInWindow(allBlocks, baseFilters),
    [allBlocks, baseFilters],
  )
  const windowBlocks = React.useMemo(
    () => filterScheduleBlocks(allBlocks, baseFilters),
    [allBlocks, baseFilters],
  )
  const windowStats = React.useMemo(() => computeDurationStats(windowBlocks), [windowBlocks])

  const wsDurationById = React.useMemo(() => {
    const byWs = new Map<string, ScheduleBlock[]>()
    for (const b of filterScheduleBlocks(allBlocks, { ...baseFilters, ignoreWorkspaceVisibility: true })) {
      const list = byWs.get(b.workspaceId) || []
      list.push(b)
      byWs.set(b.workspaceId, list)
    }
    const out = new Map<string, number>()
    for (const [wid, list] of byWs.entries()) {
      out.set(wid, computeDurationStats(list).netMinutes)
    }
    return out
  }, [allBlocks, baseFilters])

  const agendaDates = React.useMemo(
    () => getAgendaDates(miniYear, miniMonth, visibleDates),
    [miniYear, miniMonth, visibleDates],
  )
  const agendaDatesKey = `${agendaDates[0] || ''}:${agendaDates[agendaDates.length - 1] || ''}`

  const agendaFilteredBlocks = React.useMemo(
    () => filterScheduleBlocks(allBlocks, { ...baseFilters, visibleDates: agendaDates }),
    [allBlocks, baseFilters, agendaDates],
  )
  const agendaBlocksByDate = React.useMemo(() => {
    const map = new Map<string, ScheduleBlock[]>()
    for (const b of agendaFilteredBlocks) {
      const arr = map.get(b.date) || []
      arr.push(b)
      map.set(b.date, arr)
    }
    for (const arr of map.values()) {
      arr.sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin)
    }
    return map
  }, [agendaFilteredBlocks])

  // Flush pending / sticky Agenda scroll synchronously before paint (Pitfall #56)
  const agendaLayoutKey = `${agendaDatesKey}|${scheduleData.revision}|${agendaFilteredBlocks.length}|${scheduleUi.agendaGranularity}`
  const useIsoLayout = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect
  useIsoLayout(() => {
    if (scheduleUi.sideTab !== 'agenda') return
    const prevLayoutKey = lastAgendaLayoutKeyRef.current
    lastAgendaLayoutKeyRef.current = agendaLayoutKey
    const pending = pendingAgendaScrollRef.current
    if (pending && pending.iso && scrollAgendaToDate(pending.iso, pending)) {
      pendingAgendaScrollRef.current = null
      return
    }
    const sticky = stickyAgendaTargetRef.current
    if (
      sticky &&
      sticky.iso &&
      sticky.monthKey === `${miniYear}-${miniMonth}` &&
      prevLayoutKey !== agendaLayoutKey
    ) {
      if (scrollAgendaToDate(sticky.iso, { subOffset: sticky.subOffset, guardMs: 120 })) {
        if (sticky.settleOnNextLayout) stickyAgendaTargetRef.current = null
      }
    }
  }, [agendaLayoutKey, scheduleUi.sideTab, miniYear, miniMonth])

  // When search query changes and matches exist, scroll Agenda cleanly to the newest matched date
  const prevQueryRef = React.useRef('')
  React.useEffect(() => {
    const trimmed = query.trim()
    if (trimmed && trimmed !== prevQueryRef.current && agendaFilteredBlocks.length > 0) {
      const latest = agendaFilteredBlocks[agendaFilteredBlocks.length - 1]
      if (latest?.date) requestAgendaScroll(latest.date, { willChangeMonth: false })
    }
    prevQueryRef.current = trimmed
  }, [query, agendaFilteredBlocks])

  // Re-bind selectedBlock cleanly across gap/revision updates
  const anchor = selectedBlockAnchorRef.current
  const selectedBlock = selectedBlockId
    ? allBlocks.find((b) => b.id === selectedBlockId) ||
      (anchor &&
        allBlocks.find(
          (b) =>
            b.sessionId === anchor.sessionId && b.endSeq >= anchor.startSeq && b.startSeq <= anchor.endSeq,
        )) ||
      null
    : null
  const effectiveSelectedId = selectedBlock ? selectedBlock.id : ''

  const openBlockDetail = (
    block: ScheduleBlock,
    ev?: React.MouseEvent<HTMLElement>,
    overrideRect: RectLike | null = null,
    msgIndex = 0,
  ) => {
    if (!block) return
    const tsNow = nowFn()
    if (
      lastBlockClickRef.current.id === block.id &&
      lastBlockClickRef.current.msgIndex === msgIndex &&
      tsNow - lastBlockClickRef.current.ts < DOUBLE_CLICK_MS
    ) {
      lastBlockClickRef.current = { id: '', msgIndex: 0, ts: 0 }
      openSessionInHost(ctx, block.sessionId)
      return
    }
    lastBlockClickRef.current = { id: block.id, msgIndex, ts: tsNow }

    const stageRect = getStageRect()
    const targetRect: RectLike =
      overrideRect ||
      (ev && ev.currentTarget && typeof ev.currentTarget.getBoundingClientRect === 'function'
        ? ev.currentTarget.getBoundingClientRect()
        : {
            left: stageRect.left + 120,
            right: stageRect.left + 320,
            top: stageRect.top + 120,
            bottom: stageRect.top + 180,
          })

    const pos = computePopoverPosition(
      targetRect,
      stageRect,
      overrideRect ? null : ev && typeof ev.clientX === 'number' ? ev.clientX : null,
    )
    selectedBlockAnchorRef.current = {
      sessionId: block.sessionId,
      startSeq: block.startSeq,
      endSeq: block.endSeq,
    }
    setSelectedBlockId(block.id)
    setSelectedMsgIndex(msgIndex)
    setPopoverPos(pos)
    setPopoverDragged(false)
    setHoveredMsgTip(null)

    const dSeq = detailReqSeqRef.current + 1
    detailReqSeqRef.current = dSeq
    setDetailState({ blockId: block.id, data: null, loading: true, error: '' })
    rpc<ScheduleDetailResponse>('scheduleDetail', {
      sessionId: block.sessionId,
      startSeq: block.startSeq,
      endSeq: block.endSeq,
    })
      .then((res) => {
        if (dSeq !== detailReqSeqRef.current) return
        if (res && res.ok) {
          setDetailState({ blockId: block.id, data: res, loading: false, error: '' })
        } else {
          setDetailState({
            blockId: block.id,
            data: null,
            loading: false,
            error: res?.error || t('popoverLoadError'),
          })
        }
      })
      .catch((err) => {
        if (dSeq !== detailReqSeqRef.current) return
        setDetailState({
          blockId: block.id,
          data: null,
          loading: false,
          error: String((err as Error)?.message || err),
        })
      })
  }

  // Direct-DOM Popover Drag (Pitfalls #4 & #17: zero React setState per mousemove!)
  const handlePopoverDragStart = (ev: React.PointerEvent<HTMLDivElement>) => {
    if (ev.button !== 0 || !popoverPos) return
    const tgt = ev.target as HTMLElement | null
    if (tgt && tgt.closest('button, input, a')) return
    if (popDragCleanupRef.current) popDragCleanupRef.current()

    const startX = ev.clientX
    const startY = ev.clientY
    const origLeft = popoverPos.left
    const origTop = popoverPos.top
    let curLeft = origLeft
    let curTop = origTop
    let dragMoved = false
    const stageRect = getStageRect()
    const stageW = Number(stageRect.width) || 1000
    const stageH = Number(stageRect.height) || 680

    const onMove = (moveEv: PointerEvent) => {
      const dx = moveEv.clientX - startX
      const dy = moveEv.clientY - startY
      if (!dragMoved && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
        dragMoved = true
        setPopoverDragged(true)
      }
      curLeft = Math.round(Math.max(8, Math.min(stageW - 120, origLeft + dx)))
      curTop = Math.round(Math.max(8, Math.min(stageH - 80, origTop + dy)))
      const el = popRef.current
      if (el) {
        el.style.left = `${curLeft}px`
        el.style.top = `${curTop}px`
      }
    }
    const cleanup = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('blur', onUp)
      if (popDragCleanupRef.current === cleanup) popDragCleanupRef.current = null
    }
    const onUp = () => {
      if (dragMoved) {
        suppressStageClickUntilRef.current = nowFn() + 260
        setPopoverPos((prev) => (prev ? { ...prev, left: curLeft, top: curTop } : prev))
      }
      cleanup()
    }
    popDragCleanupRef.current = cleanup
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('blur', onUp)
  }

  // Smooth Agenda scroll sync: updates focusedDate; only changes anchorDate when leaving visibleDates
  const handleAgendaScroll = (ev: React.UIEvent<HTMLDivElement>) => {
    if (nowFn() < programmaticAgendaScrollUntilRef.current) return
    stickyAgendaTargetRef.current = null
    const container = ev.currentTarget || agendaScrollRef.current
    if (!container) return
    const groups = container.querySelectorAll('[data-sc-date]')
    const rawScrollTop = container.scrollTop
    const probeTop = rawScrollTop + 4
    let topIso = ''
    let topGroup: HTMLElement | null = null
    for (let i = 0; i < groups.length; i += 1) {
      const g = groups[i] as HTMLElement
      if (g.offsetTop <= probeTop) {
        topIso = g.getAttribute('data-sc-date') || ''
        topGroup = g
      } else {
        break
      }
    }
    if (!topIso) return
    const ym = isoYearMonth(topIso)
    const monthChanged = ym.year !== miniYear || ym.month0 !== miniMonth
    if (topIso === focusedDate && !monthChanged) return

    if (effectiveSelectedId) dismissDetailPopover()
    if (topIso !== focusedDate) setFocusedDate(topIso)
    if (!visibleDates.includes(topIso)) {
      const lastVisible = visibleDates[visibleDates.length - 1] || ''
      triggerGridAnim(topIso > lastVisible ? 'next' : 'prev')
      setAnchorDate(scheduleUi.span === '3day' ? get3DayBucketEnd(topIso, todayIso) : topIso)
    }
    if (monthChanged) {
      const subOffset = topGroup ? Math.max(0, rawScrollTop - topGroup.offsetTop) : 0
      pendingAgendaScrollRef.current = { iso: topIso, subOffset, guardMs: 140 }
      stickyAgendaTargetRef.current = {
        iso: topIso,
        subOffset,
        monthKey: `${ym.year}-${ym.month0}`,
        settleOnNextLayout: false,
      }
      triggerMiniAnim(ym.year * 12 + ym.month0 > miniYear * 12 + miniMonth ? 'next' : 'prev')
      setMiniYear(ym.year)
      setMiniMonth(ym.month0)
    }
  }

  const handleGridScroll = () => {
    if (hoveredMsgTip) setHoveredMsgTip(null)
    if (nowFn() < programmaticGridScrollUntilRef.current) return
    if (effectiveSelectedId) dismissDetailPopover()
  }

  const enterMsgTooltip = (
    block: ScheduleBlock,
    msg: FoldedMessageSegment,
    ev: React.MouseEvent<HTMLElement>,
  ) => {
    const pos = computeHoverTooltipPosition(ev.clientX, ev.clientY, getStageRect())
    hoverTipPosRef.current = pos
    setHoveredMsgTip({ block, msg, left: pos.left, top: pos.top })
  }

  // Direct-DOM tooltip coordinates on mousemove (zero React re-renders — Pitfall #17)
  const moveMsgTooltip = (ev: React.MouseEvent<HTMLElement>) => {
    const pos = computeHoverTooltipPosition(ev.clientX, ev.clientY, getStageRect())
    hoverTipPosRef.current = pos
    const tipEl = hoverTipRef.current
    if (tipEl) {
      tipEl.style.left = `${pos.left}px`
      tipEl.style.top = `${pos.top}px`
    }
  }

  const toggleCardScroll = (blockId: string) => {
    setHoveredMsgTip(null)
    setUnlockedScrollIds((prev) => {
      const next = { ...prev }
      if (next[blockId]) delete next[blockId]
      else next[blockId] = true
      return next
    })
  }

  const unlockCardScroll = (blockId: string) => {
    setHoveredMsgTip(null)
    setUnlockedScrollIds((prev) => (prev[blockId] ? prev : { ...prev, [blockId]: true }))
  }

  const patchArchivedState = (sid: string, nextArchived: boolean) => {
    setDetailState((prev) =>
      prev.data && prev.data.session && prev.data.session.id === sid
        ? { ...prev, data: { ...prev.data, session: { ...prev.data.session, archived: nextArchived } } }
        : prev,
    )
    setScheduleData((prev) => ({
      ...prev,
      blocks: prev.blocks.map((b) => (b.sessionId === sid ? { ...b, archived: nextArchived } : b)),
    }))
  }

  const setSessionArchiveState = (sid: string, nextArchived: boolean) => {
    patchArchivedState(sid, nextArchived)
    rpc<{ ok?: boolean; error?: string }>(nextArchived ? 'sessionArchive' : 'sessionUnarchive', {
      sessionId: sid,
    })
      .then((res) => {
        if (res && res.ok === false) {
          patchArchivedState(sid, !nextArchived)
          setLoadError(String(res.error || 'Archive action failed').slice(0, 160))
        }
      })
      .catch((err) => {
        patchArchivedState(sid, !nextArchived)
        setLoadError(String((err as Error)?.message || err || 'Archive action failed').slice(0, 160))
      })
      .finally(() => setLocalRefreshSeq((n) => n + 1))
  }

  const handleArchiveSession = (sid: string) => setSessionArchiveState(sid, true)
  const handleUnarchiveSession = (sid: string) => setSessionArchiveState(sid, false)

  const handleOpenFileOs = (block: ScheduleBlock, fp: string) => {
    const abs = resolveAbsoluteFilePath(fp, block.workspacePath)
    rpc('openPath', { path: abs, sessionId: block.sessionId }).catch(() => {})
  }

  const handlePreviewFile = (block: ScheduleBlock, fp: string) => {
    openFileInDshSidebarPreview(ctx, {
      sessionId: block.sessionId,
      filePath: fp,
      workspacePath: block.workspacePath,
      fallbackOpenPath: (abs) => rpc('openPath', { path: abs, sessionId: block.sessionId }),
    }).catch(() => {})
  }

  if (scheduleData.available === false) {
    return (
      <div ref={rootRef} className="sc-root" data-sc-theme={theme}>
        <div className="sc-unavailable">
          <div className="sc-unavailable-card">
            <div className="sc-unavailable-title">{t('unavailableTitle')}</div>
            <div className="sc-unavailable-desc">{t('unavailableDesc')}</div>
            {canClosePanel ? (
              <div className="sc-unavailable-actions">
                <button type="button" className="sc-btn sc-btn-primary" onClick={handleClosePanel}>
                  {t('closePanelAction')}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  const nightBlocks = windowBlocks.filter((b) => b.startMin < DAY_START_NORMAL || b.endMin > DAY_END_NORMAL)
  const showNightBanner = !scheduleUi.showNight && nightBlocks.length > 0
  const startHour = scheduleUi.showNight ? 0 : 8
  const endHour = scheduleUi.showNight ? 24 : 20
  const gridHeightPx = (endHour - startHour) * SCHEDULE_PX_PER_HOUR

  const netLabel = formatDurationLabel(windowStats.netMinutes, locale)
  const netTooltip =
    windowStats.overlapMinutes > 0
      ? t('netTooltipParallel', {
          net: netLabel,
          raw: formatDurationLabel(windowStats.rawMinutes, locale),
          overlap: formatDurationLabel(windowStats.overlapMinutes, locale),
        })
      : t('netTooltipSimple', { net: netLabel })

  const nowDateObj = new Date(nowFn())
  const nowMinutes = nowDateObj.getHours() * 60 + nowDateObj.getMinutes()
  const showNowLine =
    visibleDates.includes(todayIso) && nowMinutes >= startHour * 60 && nowMinutes <= endHour * 60
  const nowTopPx = ((nowMinutes - startHour * 60) / 60) * SCHEDULE_PX_PER_HOUR

  const gridTemplateCols = `54px repeat(${visibleDates.length}, minmax(0, 1fr))`
  const blocksByDay = new Map<string, ScheduleBlock[]>()
  for (const d of visibleDates) blocksByDay.set(d, [])
  for (const b of windowBlocks) {
    const arr = blocksByDay.get(b.date)
    if (arr) arr.push(b)
  }

  const hourLabels: React.ReactElement[] = []
  const halfLines: React.ReactElement[] = []
  for (let hr = startHour; hr <= endHour; hr += 1) {
    const topPx = (hr - startHour) * SCHEDULE_PX_PER_HOUR
    const nearNow = showNowLine && Math.abs(topPx - nowTopPx) < 13
    hourLabels.push(
      <div
        key={`h-${hr}`}
        className="sc-hour-lbl"
        style={nearNow ? { top: `${topPx}px`, opacity: 0.16 } : { top: `${topPx}px` }}
      >
        {String(hr).padStart(2, '0')}:00
      </div>,
    )
    if (hr < endHour) {
      halfLines.push(
        <div
          key={`half-${hr}`}
          className="sc-half-line"
          style={{ top: `${10 + topPx + SCHEDULE_PX_PER_HOUR / 2}px` }}
        />,
      )
    }
  }

  const trimmedQuery = query.trim()
  const gridAnimCls = animToggleClass('sc-slide', gridAnim)
  const effectiveIncludeInternal =
    scheduleUi.includeInternal !== null
      ? scheduleUi.includeInternal
      : scheduleData.hideInternalByDefault === false
  const activeDetailMatch =
    detailState.blockId !== '' &&
    (detailState.blockId === effectiveSelectedId ||
      Boolean(selectedBlock && detailState.data?.session?.id === selectedBlock.sessionId))

  return (
    <div ref={rootRef} className="sc-root" data-sc-theme={theme}>
      <div
        ref={stageRef}
        className="sc-stage"
        onClick={() => {
          if (nowFn() < suppressStageClickUntilRef.current) return
          if (optionsOpen) setOptionsOpen(false)
          if (sortOpen) setSortOpen(false)
          if (swatchOpenFor) setSwatchOpenFor('')
          if (effectiveSelectedId) dismissDetailPopover()
        }}
      >
        <ScheduleSidebar
          locale={locale}
          collapsed={sideCollapsed}
          miniYear={miniYear}
          miniMonth={miniMonth}
          miniAnim={miniAnim}
          onMiniAnimEnd={() => setMiniAnim({ dir: '', seq: 0 })}
          todayIso={todayIso}
          focusedDate={focusedDate}
          visibleDates={visibleDates}
          monthPips={scheduleData.monthPips || {}}
          agendaDates={agendaDates}
          agendaBlocksByDate={agendaBlocksByDate}
          selectedBlockId={effectiveSelectedId}
          selectedMsgIndex={selectedMsgIndex}
          query={query}
          workspaces={workspaces}
          activeWorkspaceIds={activeWorkspaceIds}
          wsDurationById={wsDurationById}
          visibleWorkspaces={visibleWorkspaces}
          scheduleUi={scheduleUi}
          sortOpen={sortOpen}
          swatchOpenFor={swatchOpenFor}
          swatchAnchorTop={swatchAnchorTop}
          agendaScrollRef={agendaScrollRef}
          dockSegRef={dockSegRef}
          dockThumbRef={dockThumbRef}
          onMiniPrev={() => stepMiniMonth(-1)}
          onMiniNext={() => stepMiniMonth(1)}
          onSelectMiniDate={(iso) => navigateToDate(iso, { syncAgenda: true })}
          onAgendaScroll={handleAgendaScroll}
          onSelectAgendaBlock={(block, ev, msgIndex = 0) => {
            stickyAgendaTargetRef.current = null
            setFocusedDate(block.date)
            if (!visibleDates.includes(block.date)) {
              const lastVisible = visibleDates[visibleDates.length - 1] || ''
              triggerGridAnim(block.date > lastVisible ? 'next' : 'prev')
              setAnchorDate(scheduleUi.span === '3day' ? get3DayBucketEnd(block.date, todayIso) : block.date)
            }
            const gridEl = calScrollRef.current
            if (gridEl) {
              const blockTopPx =
                ((Math.max(startHour * 60, block.startMin) - startHour * 60) / 60) * SCHEDULE_PX_PER_HOUR
              programmaticGridScrollUntilRef.current = nowFn() + 450
              gridEl.scrollTop = Math.max(0, blockTopPx - 80)
            }
            const agendaRect = ev.currentTarget.getBoundingClientRect()
            openBlockDetail(block, ev, agendaRect, msgIndex)
          }}
          onSetSideTab={(tab) => {
            if (tab === 'agenda')
              pendingAgendaScrollRef.current = { iso: focusedDate, subOffset: 0, guardMs: 240 }
            patchUi({ sideTab: tab })
          }}
          onToggleAgendaGranularity={() =>
            patchUi({ agendaGranularity: scheduleUi.agendaGranularity === 'message' ? 'block' : 'message' })
          }
          onToggleWsSection={() => patchUi({ wsSectionCollapsed: !scheduleUi.wsSectionCollapsed })}
          onToggleSortOpen={() => {
            setSwatchOpenFor('')
            setOptionsOpen(false)
            setSortOpen((v) => !v)
          }}
          onSelectSort={(key) => {
            if (scheduleUi.wsSortKey === key) {
              patchUi({ wsSortDir: scheduleUi.wsSortDir === 'asc' ? 'desc' : 'asc' })
            } else {
              patchUi({ wsSortKey: key, wsSortDir: key === 'name' ? 'asc' : 'desc' })
            }
            setSortOpen(false)
          }}
          onToggleWsShowAll={() => patchUi({ wsShowAll: !scheduleUi.wsShowAll })}
          onToggleAllWorkspaces={(checked, list) => {
            const hidden = new Set(scheduleUi.hiddenWorkspaceIds)
            for (const w of list) {
              if (checked) hidden.delete(w.id)
              else hidden.add(w.id)
            }
            patchUi({ hiddenWorkspaceIds: Array.from(hidden) })
          }}
          onToggleWorkspace={(wsId) => {
            const hidden = new Set(scheduleUi.hiddenWorkspaceIds)
            if (hidden.has(wsId)) hidden.delete(wsId)
            else hidden.add(wsId)
            patchUi({ hiddenWorkspaceIds: Array.from(hidden) })
          }}
          onSoloWorkspace={(ws) => {
            const hidden = new Set(scheduleUi.hiddenWorkspaceIds)
            for (const w of workspaces) {
              if (w.id === ws.id) hidden.delete(w.id)
              else hidden.add(w.id)
            }
            patchUi({ hiddenWorkspaceIds: Array.from(hidden) })
          }}
          onToggleSwatchFor={(wsId, ev) => {
            setSortOpen(false)
            setOptionsOpen(false)
            if (swatchOpenFor === wsId) {
              setSwatchOpenFor('')
              return
            }
            const btnR = ev.currentTarget.getBoundingClientRect()
            const stR = getStageRect()
            const relY = btnR.bottom - stR.top + 4
            setSwatchAnchorTop(Math.max(12, Math.min(Math.max(40, (Number(stR.height) || 680) - 96), relY)))
            setSwatchOpenFor(wsId)
          }}
          onPickWorkspaceSwatch={(wsId, swatch) => {
            patchUi({ wsColorMap: { ...scheduleUi.wsColorMap, [wsId]: swatch } })
            setSwatchOpenFor('')
          }}
        />

        {/* Main Calendar Area */}
        <div className="sc-main">
          {/* 3-Group Toolbar */}
          <div className="sc-bar">
            <div className="sc-bar-left">
              <button
                type="button"
                className={`sc-icon-btn${sideCollapsed ? '' : ' on'}`}
                title={sideCollapsed ? t('expandSidebar') : t('collapseSidebar')}
                aria-label={sideCollapsed ? t('expandSidebar') : t('collapseSidebar')}
                onClick={(ev) => {
                  ev.stopPropagation()
                  patchUi({ sideCollapsed: !sideCollapsed })
                }}
              >
                {renderIcon('sidebar', 14)}
              </button>

              <div className="sc-nav-capsule">
                <button
                  type="button"
                  className="sc-nav-arrow"
                  title={t('prevPeriod')}
                  aria-label={t('prevPeriod')}
                  onClick={(ev) => {
                    ev.stopPropagation()
                    stepRange(-1)
                  }}
                >
                  {renderIcon('prev', 13)}
                </button>
                <button
                  type="button"
                  onClick={(ev) => {
                    ev.stopPropagation()
                    navigateToDate(todayIso, { syncAgenda: true, fadeIfSameWindow: true })
                  }}
                >
                  {t('today')}
                </button>
                <button
                  type="button"
                  className="sc-nav-arrow"
                  title={t('nextPeriod')}
                  aria-label={t('nextPeriod')}
                  onClick={(ev) => {
                    ev.stopPropagation()
                    stepRange(1)
                  }}
                >
                  {renderIcon('next', 13)}
                </button>
              </div>

              <div className="sc-range-title">{formatRangeTitle(visibleDates, locale)}</div>

              <div className="sc-net-stat" title={netTooltip}>
                <span className="sc-net-lbl">{t('netLabel')}</span>
                <strong>{netLabel}</strong>
              </div>

              {scheduleData.partial || loading ? (
                <span className="sc-sync-pill">
                  {scheduleData.partial
                    ? t('syncingProgress', {
                        synced: scheduleData.syncedCount,
                        total: scheduleData.totalCandidates,
                      })
                    : t('syncingShort')}
                </span>
              ) : null}
            </div>

            <div className="sc-bar-center">
              <div ref={spanSegRef} className="sc-seg" onClick={(ev) => ev.stopPropagation()}>
                <span ref={spanThumbRef} className="sc-seg-thumb" aria-hidden="true" />
                {(
                  [
                    { key: 'day', label: t('spanDay') },
                    { key: '3day', label: t('span3Day') },
                    { key: 'week', label: t('spanWeek') },
                  ] as Array<{ key: ScheduleSpan; label: string }>
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={scheduleUi.span === item.key ? 'on' : ''}
                    onClick={() => {
                      dismissDetailPopover()
                      if (item.key !== scheduleUi.span) triggerGridAnim('fade')
                      setAnchorDate(
                        item.key === '3day' ? get3DayBucketEnd(focusedDate, todayIso) : focusedDate,
                      )
                      patchUi({ span: item.key })
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sc-bar-right">
              <div className="sc-search-wrap" onClick={(ev) => ev.stopPropagation()}>
                {renderIcon('search', 12)}
                <input
                  type="search"
                  className="sc-search"
                  placeholder={t('searchPlaceholder')}
                  value={queryDraft}
                  onCompositionStart={() => {
                    composingRef.current = true
                  }}
                  onCompositionEnd={(ev) => {
                    composingRef.current = false
                    const val = ev.currentTarget.value
                    setQueryDraft(val)
                    setQuery(val)
                  }}
                  onChange={(ev) => {
                    const val = ev.currentTarget.value
                    setQueryDraft(val)
                    if (!composingRef.current) setQuery(val)
                  }}
                />
              </div>

              <div className="sc-bar-actions">
                <div className="sc-pop-anchor">
                  <button
                    type="button"
                    className={`sc-icon-btn${optionsOpen ? ' on' : ''}`}
                    title={t('options')}
                    aria-label={t('options')}
                    onClick={(ev) => {
                      ev.stopPropagation()
                      setSortOpen(false)
                      setSwatchOpenFor('')
                      setOptionsOpen((v) => !v)
                    }}
                  >
                    {renderIcon('sliders', 13)}
                  </button>

                  {optionsOpen ? (
                    <div className="sc-opts-pop" onClick={(ev) => ev.stopPropagation()}>
                      <div>
                        <div className="sc-opts-title">{t('optionsGapTitle')}</div>
                        <div ref={gapSegRef} className="sc-seg compact">
                          <span ref={gapThumbRef} className="sc-seg-thumb" aria-hidden="true" />
                          {([15, 30, 60] as GapMinutes[]).map((g) => (
                            <button
                              key={g}
                              type="button"
                              className={scheduleUi.gapMinutes === g ? 'on' : ''}
                              onClick={() => patchUi({ gapMinutes: g })}
                            >
                              {g}m
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="sc-opts-title">{t('optionsDisplayTitle')}</div>
                        {(
                          [
                            { key: 'includeArchived', label: t('optIncludeArchived') },
                            { key: 'hideShortBlocks', label: t('optHideShortBlocks') },
                            { key: 'showMessageBadge', label: t('optShowMessageBadge') },
                            { key: 'hideWeekMsgTime', label: t('optHideWeekMsgTime') },
                            { key: 'includeSidechat', label: t('optIncludeSidechat') },
                            { key: 'includeSubagent', label: t('optIncludeSubagent') },
                            { key: 'includeInternal', label: t('optIncludeInternal') },
                            { key: 'showNight', label: t('optShowNight') },
                          ] as const
                        ).map((opt) => {
                          const isChecked =
                            opt.key === 'includeInternal'
                              ? effectiveIncludeInternal
                              : Boolean(scheduleUi[opt.key])
                          return (
                            <label key={opt.key} className="sc-opts-check">
                              <span>{opt.label}</span>
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() =>
                                  patchUi(
                                    opt.key === 'includeInternal'
                                      ? { includeInternal: !effectiveIncludeInternal }
                                      : { [opt.key]: !scheduleUi[opt.key] },
                                  )
                                }
                              />
                            </label>
                          )
                        })}
                      </div>

                      <div className="sc-opts-divider" />
                      <button
                        type="button"
                        className="sc-opts-settings-btn"
                        onClick={() => {
                          setOptionsOpen(false)
                          setSettingsModalOpen(true)
                        }}
                      >
                        {renderIcon('settings', 13)}
                        <span>{t('manageHiddenWorkspaces')}</span>
                      </button>
                    </div>
                  ) : null}
                </div>

                {canClosePanel ? (
                  <>
                    <span className="sc-bar-sep" aria-hidden="true" />
                    <button
                      type="button"
                      className="sc-icon-btn sc-close-btn"
                      title={t('closePanelTitle')}
                      aria-label={t('closePanelTitle')}
                      onClick={(ev) => {
                        ev.stopPropagation()
                        handleClosePanel()
                      }}
                    >
                      {renderIcon('close', 13)}
                    </button>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          {/* Error / Sync / Night Banners */}
          {loadError ? (
            <div className="sc-err-bar" role="alert">
              <span>
                {t('loadErrorPrefix')}
                {loadError}
              </span>
              <button
                type="button"
                className="sc-micro-btn"
                onClick={() => {
                  setLoadError('')
                  setLocalRefreshSeq((n) => n + 1)
                }}
              >
                {t('retry')}
              </button>
            </div>
          ) : null}

          {!loadError && allBlocks.length === 0 && (loading || scheduleData.partial) ? (
            <div className="sc-banner">
              <span>
                {scheduleData.partial && scheduleData.totalCandidates > 0
                  ? t('syncBannerFull', {
                      synced: scheduleData.syncedCount,
                      total: scheduleData.totalCandidates,
                    })
                  : t('syncBannerLoading')}
              </span>
            </div>
          ) : null}

          {showNightBanner ? (
            <div className="sc-banner">
              <span>{t('nightBanner', { count: nightBlocks.length })}</span>
              <button
                type="button"
                className="sc-micro-btn"
                onClick={(ev) => {
                  ev.stopPropagation()
                  patchUi({ showNight: true })
                }}
              >
                {t('expand24h')}
              </button>
            </div>
          ) : null}

          {/* Scrollable Time Grid */}
          <div ref={calScrollRef} className="sc-cal-scroll" onScroll={handleGridScroll}>
            <div className="sc-col-headers" style={{ gridTemplateColumns: gridTemplateCols }}>
              <div className="sc-gutter-head">{tzGmtLabel()}</div>
              {visibleDates.map((iso) => {
                const dayBlocks = blocksByDay.get(iso) || []
                const stats = computeDurationStats(dayBlocks)
                const dayNum = Number(iso.slice(8, 10))
                const wd = formatWeekday(iso, locale)
                const dow = new Date(`${iso}T00:00:00`).getDay()
                const isWeekend = dow === 0 || dow === 6
                const isToday = iso === todayIso
                const isFocused = iso === focusedDate
                const pct = Math.min(100, Math.round((stats.netMinutes / 480) * 100))
                const cls = ['sc-day-head']
                if (isWeekend) cls.push('is-weekend')
                if (isToday) cls.push('is-today')
                if (isFocused) cls.push('is-focused')

                return (
                  <div
                    key={iso}
                    className={cls.join(' ')}
                    onClick={(ev) => {
                      ev.stopPropagation()
                      setFocusedDate(iso)
                      scrollAgendaToDate(iso)
                    }}
                  >
                    <div className="sc-day-head-inner">
                      <div className="sc-day-left">
                        <span className="sc-day-wd">{wd}</span>
                        <span className="sc-day-num">{dayNum}</span>
                      </div>
                      <div className="sc-day-right">
                        <span className="sc-day-dur">
                          {stats.netMinutes > 0 ? formatDurationLabel(stats.netMinutes, locale) : '—'}
                        </span>
                        <div className="sc-day-bar-track">
                          <div className="sc-day-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div
              className={`sc-grid-body${gridAnimCls ? ` ${gridAnimCls}` : ''}`}
              style={{ gridTemplateColumns: gridTemplateCols }}
              onAnimationEnd={(ev) => {
                if (ev.target === ev.currentTarget) setGridAnim({ dir: '', seq: 0 })
              }}
            >
              {halfLines}
              <div className="sc-gutter" style={{ height: `${gridHeightPx}px` }}>
                {hourLabels}
                {showNowLine ? (
                  <div className="sc-now-lbl" style={{ top: `${nowTopPx}px` }}>
                    {formatMinuteHHMM(nowMinutes)}
                  </div>
                ) : null}
              </div>

              {visibleDates.map((iso) => {
                const origBoundsById = new Map<string, { startMin: number; endMin: number }>()
                const dayBlocks = (blocksByDay.get(iso) || [])
                  .filter((b) => b.endMin > startHour * 60 && b.startMin < endHour * 60)
                  .map((b) => {
                    origBoundsById.set(b.id, { startMin: b.startMin, endMin: b.endMin })
                    return {
                      ...b,
                      startMin: Math.max(startHour * 60, b.startMin),
                      endMin: Math.min(endHour * 60, b.endMin),
                    }
                  })
                const packed = packDayBlocks(dayBlocks)
                const dow = new Date(`${iso}T00:00:00`).getDay()
                const isWeekend = dow === 0 || dow === 6
                const isToday = iso === todayIso
                const isFocused = iso === focusedDate
                const colCls = ['sc-day-col']
                if (isWeekend) colCls.push('is-weekend')
                if (isToday) colCls.push('is-today')
                if (isFocused) colCls.push('is-focused')

                return (
                  <div
                    key={iso}
                    className={colCls.join(' ')}
                    style={{ height: `${gridHeightPx}px`, backgroundSize: `100% ${SCHEDULE_PX_PER_HOUR}px` }}
                  >
                    {isToday && showNowLine ? (
                      <div className="sc-now-line" style={{ top: `${nowTopPx}px` }} />
                    ) : null}

                    {packed.map((b) => {
                      const colW = 100 / Math.max(1, b.totalCols)
                      const leftPct = b.col * colW
                      const origBounds = origBoundsById.get(b.id)
                      const displayStart = origBounds ? origBounds.startMin : b.startMin
                      const displayEnd = origBounds ? origBounds.endMin : b.endMin
                      const topPx = ((b.startMin - startHour * 60) / 60) * SCHEDULE_PX_PER_HOUR
                      const rawH = ((b.endMin - b.startMin) / 60) * SCHEDULE_PX_PER_HOUR
                      const heightPx = Math.max(SCHEDULE_MIN_BLOCK_PX, Math.round(rawH - 2))

                      const ws = wsById.get(b.workspaceId) || { id: b.workspaceId, path: b.workspacePath }
                      const sw = resolveWsSwatchKey(ws, scheduleUi.wsColorMap)
                      const isSelected = b.id === effectiveSelectedId
                      const isSibling = Boolean(
                        hoveredGroupKey && b.groupKey === hoveredGroupKey && !isSelected,
                      )

                      return (
                        <ScheduleGridCard
                          key={b.id}
                          block={b}
                          locale={locale}
                          displayStart={displayStart}
                          displayEnd={displayEnd}
                          topPx={topPx}
                          heightPx={heightPx}
                          leftPct={leftPct}
                          colW={colW}
                          barCss={`var(--sc-ws-${sw})`}
                          bgCss={`var(--sc-ws-${sw}-bg)`}
                          isSelected={isSelected}
                          isSibling={isSibling}
                          selectedMsgIndex={selectedMsgIndex}
                          showMessageBadge={scheduleUi.showMessageBadge}
                          hideMsgTime={scheduleUi.span === 'week' && scheduleUi.hideWeekMsgTime}
                          isScrollOpen={Boolean(unlockedScrollIds[b.id])}
                          trimmedQuery={trimmedQuery}
                          onOpenBlockDetail={openBlockDetail}
                          onHoverGroup={setHoveredGroupKey}
                          onLeaveGroup={(gk) => {
                            if (hoveredGroupKey === gk) setHoveredGroupKey('')
                          }}
                          onToggleCardScroll={toggleCardScroll}
                          onUnlockCardScroll={unlockCardScroll}
                          onEnterMsgTooltip={enterMsgTooltip}
                          onMoveMsgTooltip={moveMsgTooltip}
                          onClearMsgTooltip={() => setHoveredMsgTip(null)}
                        />
                      )
                    })}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Directional Non-Occluding Detail Popover */}
        <SchedulePopover
          locale={locale}
          block={selectedBlock}
          pos={popoverPos}
          dragged={popoverDragged}
          highlightMsgIndex={selectedMsgIndex}
          detail={activeDetailMatch ? detailState.data : null}
          detailLoading={activeDetailMatch && detailState.loading}
          detailError={activeDetailMatch ? detailState.error : ''}
          wsColorMap={scheduleUi.wsColorMap}
          popRef={popRef}
          onStartDrag={handlePopoverDragStart}
          onOpenChat={(blk) => openSessionInHost(ctx, blk.sessionId)}
          onArchiveSession={handleArchiveSession}
          onUnarchiveSession={handleUnarchiveSession}
          onPreviewFile={handlePreviewFile}
          onOpenFileOs={handleOpenFileOs}
        />

        {/* A2 Direct-DOM Hover Tooltip */}
        {hoveredMsgTip ? (
          <div
            ref={hoverTipRef}
            className="sc-hover-tip"
            role="tooltip"
            style={{
              left: `${hoverTipPosRef.current.left}px`,
              top: `${hoverTipPosRef.current.top}px`,
            }}
          >
            <div className="sc-hover-tip-meta">
              #{hoveredMsgTip.msg.index} · {formatMinuteHHMM(hoveredMsgTip.msg.startMin)}–
              {formatMinuteHHMM(hoveredMsgTip.msg.endMin)} · {hoveredMsgTip.block.workspaceName}
              {hoveredMsgTip.msg.foldedCount > 0
                ? ` · ${t('foldedWakeupBadge', { count: hoveredMsgTip.msg.foldedCount })}`
                : ''}
            </div>
            <div className="sc-hover-tip-title">
              {hoveredMsgTip.msg.userPreview || hoveredMsgTip.block.title}
            </div>
            {hoveredMsgTip.msg.replyPreview ? (
              <div className="sc-hover-tip-snip">{hoveredMsgTip.msg.replyPreview}</div>
            ) : null}
          </div>
        ) : null}

        {/* Shortcut Settings Modal opened from toolbar Options */}
        {settingsModalOpen ? (
          <div
            className="sc-modal-backdrop"
            onClick={(ev) => {
              ev.stopPropagation()
              setSettingsModalOpen(false)
            }}
          >
            <div className="sc-modal-card" onClick={(ev) => ev.stopPropagation()}>
              <div className="sc-modal-head">
                <div className="sc-modal-title">{t('settingsTitle')}</div>
                <button
                  type="button"
                  className="sc-icon-btn"
                  aria-label={t('modalCloseAria')}
                  onClick={() => setSettingsModalOpen(false)}
                >
                  {renderIcon('close', 14)}
                </button>
              </div>
              <div className="sc-modal-body">
                <SettingsPanel
                  rpc={rpc}
                  locale={locale}
                  theme={theme}
                  onSettingsChanged={() => {
                    setLocalRefreshSeq((n) => n + 1)
                    if (onSettingsChanged) onSettingsChanged()
                  }}
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
