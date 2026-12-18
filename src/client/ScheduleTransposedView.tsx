/**
 * Transposed Split-Table + Synchronized Horizontal Waterfall View
 * (`src/client/ScheduleTransposedView.tsx`).
 *
 * Design highlights:
 * - 3-level tree (`Date Summary Row -> Session Block Row -> Expanded Child Messages`)
 *   with zero leading arrows and symmetric fold/unfold semantics:
 *   * Collapsed Date / Multi-message Block displays summary bar with Direct-DOM
 *     message-level hover scrubbing (zero React `setState` per `mousemove` — Pitfall #17)
 *     and click-to-expand + scrub-highlight + pre-paint scroll;
 *   * Expanded Date / Multi-message Block smoothly hides its bar and turns its empty
 *     right timeline track into a fold hotzone (dismisses open popovers first before folding);
 * - Unified `9px` solid rounded pill bars across all Session Blocks (single & multi)
 *   and Child Message rows; `20px` translucent Date summary bars with outside-right
 *   merged stretch duration labels (collision-avoidant `< 5.5%`);
 * - Pure CSS `background-image` vertical hour/half-hour gridlines (`--sc-tp-hrs`) —
 *   zero per-row `.sc-tp-bg-col` DOM nodes or nested per-row CSS grids;
 * - Direct-DOM `--sc-tp-cols` column divider resizing persisted only on `pointerup`,
 *   paired with a `ResizeObserver` on `.sc-tp-scroll` to maintain the `<= 55%` clamp
 *   across mount, window resizes, and sidebar collapse/expand transitions;
 * - Zero-jank pure-GPU compositor expand/collapse (modeled on `dsh-pinocchio` AI panel
 *   Pitfalls #57 & #58): collapsed children unmount completely (no per-frame layout reflow
 *   from `grid-template-rows`), paired with strict two-pass Read-Then-Write WAAPI FLIP,
 *   viewport-culled Scheme B Retracting Content Veil on single Day/Block collapse, custom
 *   prop-level `React.memo` on Day & Block subcomponents, and zero module-level mutable state.
 */

import React from 'react'
import { createTranslator } from '../shared/i18n'
import {
  computeDurationStats,
  computeVisibleStretchLabels,
  formatDurationLabel,
  formatMinuteHHMM,
  formatShortMD,
  formatWeekday,
  makeFallbackMessage,
  matchMessageSegment,
  parseIsoDate,
  resolveActiveMessagesAt,
  resolveBlockLabelPair,
  resolveBlockSessionLabel,
  resolveWsColorCss,
  scrubHighlightKey,
  type RectLike,
  type ScrubMessageHit,
} from '../shared/schedule-model'
import type {
  BlockLabelMode,
  FoldedMessageSegment,
  LocaleId,
  ScheduleBlock,
  ScheduleWorkspaceInfo,
  ThemeMode,
  WsColorValue,
} from '../shared/types'
import { renderSwapLabel } from './kit'
import { MAX_TRANSPOSED_TABLE_WIDTH, MIN_TRANSPOSED_TABLE_WIDTH } from './state'
import {
  cancelTrackedAnimations,
  captureTransposedSnapshot,
  clearRetractVeil,
  computePrePaintScrollTop,
  playTransposedArrivalGlide,
  playTransposedMotion,
  TP_STICKY_HEAD_HEIGHT_PX,
  type TransposedMotionMode,
  type TransposedMotionSnapshot,
  type TransposedVeilTarget,
} from './transposed-motion'

const DOUBLE_CLICK_MS = 380
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect
const MIN_STRETCH_LABEL_GAP_PCT = 5.5

export interface TransposedScrollTarget {
  seq: number
  dayIso?: string
  blockId?: string
  msgIdx?: number
}

export interface ScheduleTransposedViewProps {
  locale: LocaleId
  theme: ThemeMode
  visibleDates: string[]
  blocksByDay: Map<string, ScheduleBlock[]>
  wsById: Map<string, ScheduleWorkspaceInfo>
  wsColorMap: Readonly<Record<string, WsColorValue>>
  todayIso: string
  focusedDate: string
  startHour: number
  endHour: number
  showNight: boolean
  showNowLine: boolean
  nowMinutes: number
  isWeekSpan: boolean
  hiddenWeekdaySet: ReadonlySet<number>
  tempRevealedSet: ReadonlySet<string>
  showMessageBadge: boolean
  blockLabelMode: BlockLabelMode
  trimmedQuery: string
  selectedBlockId: string
  selectedMsgIndex: number
  hasOpenOverlay: boolean
  collapsedDays: Readonly<Record<string, true>>
  expandedBlocks: Readonly<Record<string, true>>
  searchCollapsedBlocks: Readonly<Record<string, true>>
  scrubHighlights: Readonly<Record<string, true>>
  tableWidth: number
  stageWidth: number
  scrollTarget: TransposedScrollTarget | null
  stageRef: React.RefObject<HTMLDivElement | null>
  scrubTipRef: React.RefObject<HTMLDivElement | null>
  gridAnimCls: string
  onGridAnimEnd: () => void
  onScrollCanvas: () => void
  onProgrammaticScroll: (ms?: number) => void
  onSuppressStageClick: (ms?: number) => void
  onDismissOverlays: () => void
  onCommitTableWidth: (widthPx: number) => void
  onToggleDayCollapse: (iso: string) => void
  onCollapseDayFromEmptyTrack: (iso: string) => void
  onToggleBlockExpand: (block: ScheduleBlock, currentlyExpanded: boolean) => void
  onCollapseBlockFromEmptyTrack: (block: ScheduleBlock) => void
  onBatchToggleBlocks: (expandAll: boolean, multiBlockIds: string[]) => void
  onScrubClickHits: (iso: string, hits: ScrubMessageHit[]) => void
  onRehideTempDate: (iso: string) => void
  onOpenBlockDetail: (
    block: ScheduleBlock,
    ev: React.MouseEvent<HTMLElement>,
    overrideRect: RectLike | null,
    msgIndex: number,
  ) => void
  onOpenSessionChat: (block: ScheduleBlock) => void
  onEnterMsgTooltip: (
    block: ScheduleBlock,
    msg: FoldedMessageSegment,
    ev: React.MouseEvent<HTMLElement>,
  ) => void
  onMoveMsgTooltip: (ev: React.MouseEvent<HTMLElement>) => void
  onClearMsgTooltip: () => void
  now?: () => number
}

interface TransposedAxisConfig {
  hrs: number
  startMinBound: number
  endMinBound: number
  totalMin: number
  showNowLine: boolean
  nowPct: number
  headGridStyle: React.CSSProperties
}

interface TransposedActions {
  showScrubTip: (
    iso: string,
    hoverMin: number,
    hits: ScrubMessageHit[],
    ev: React.MouseEvent<HTMLElement>,
    scopeBlock?: ScheduleBlock | null,
  ) => void
  hideScrubTip: () => void
  onDismissOverlays: () => void
  onToggleDayCollapse: (iso: string, currentlyCollapsed: boolean) => void
  onCollapseDayFromEmptyTrack: (iso: string) => void
  onToggleBlockExpand: (block: ScheduleBlock, currentlyExpanded: boolean) => void
  onCollapseBlockFromEmptyTrack: (block: ScheduleBlock) => void
  onScrubClickHits: (iso: string, hits: ScrubMessageHit[]) => void
  onRehideTempDate: (iso: string) => void
  onOpenBlockDetail: ScheduleTransposedViewProps['onOpenBlockDetail']
  onOpenSessionChat: (block: ScheduleBlock) => void
  onEnterMsgTooltip: ScheduleTransposedViewProps['onEnterMsgTooltip']
  onMoveMsgTooltip: ScheduleTransposedViewProps['onMoveMsgTooltip']
  onClearMsgTooltip: () => void
  nowFn: () => number
}

function escapeAttrValue(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value)
  return value.replace(/["\\]/g, '\\$&')
}

export function getEffectiveTableWidth(
  tableWidth: number,
  stageWidth: number,
  containerWidth: number,
): number {
  const refW = containerWidth > 0 ? containerWidth : stageWidth > 0 ? stageWidth : 1000
  const maxAllowed = Math.min(
    MAX_TRANSPOSED_TABLE_WIDTH,
    Math.max(MIN_TRANSPOSED_TABLE_WIDTH, Math.floor(refW * 0.55)),
  )
  return Math.max(MIN_TRANSPOSED_TABLE_WIDTH, Math.min(maxAllowed, Math.round(tableWidth)))
}

function computeTrackScrubAt(
  trackEl: HTMLDivElement | null,
  clientX: number,
  axis: TransposedAxisConfig,
  blocks: ReadonlyArray<ScheduleBlock>,
): { relX: number; hoverMin: number; hits: ScrubMessageHit[] } {
  if (!trackEl) return { relX: 0, hoverMin: axis.startMinBound, hits: [] }
  const rect = trackEl.getBoundingClientRect()
  const relX = Math.max(0, Math.min(rect.width, clientX - rect.left))
  const ratio = rect.width > 0 ? relX / rect.width : 0
  const hoverMin = axis.startMinBound + ratio * axis.totalMin
  const tolMin = rect.width > 0 ? (4 / rect.width) * axis.totalMin : 3
  const hits = resolveActiveMessagesAt(blocks, hoverMin, tolMin, {
    startMin: axis.startMinBound,
    endMin: axis.endMinBound,
  })
  return { relX, hoverMin, hits }
}

function clearTrackScrubVisuals(
  trackEl: HTMLDivElement | null,
  lineEl: HTMLDivElement | null,
  hideScrubTip: () => void,
): void {
  if (trackEl) trackEl.classList.remove('has-hit')
  if (lineEl) lineEl.style.display = 'none'
  hideScrubTip()
}

function sameBlockScrubHighlights(
  block: ScheduleBlock,
  prev: Readonly<Record<string, true>>,
  next: Readonly<Record<string, true>>,
): boolean {
  if (prev === next) return true
  const parentKey = scrubHighlightKey(block.id, 0)
  if (Boolean(prev[parentKey]) !== Boolean(next[parentKey])) return false
  const msgs = block.messages || []
  for (let i = 0; i < msgs.length; i += 1) {
    const k = scrubHighlightKey(block.id, msgs[i].index || i + 1)
    if (Boolean(prev[k]) !== Boolean(next[k])) return false
  }
  return true
}

interface TransposedBlockGroupProps {
  block: ScheduleBlock
  locale: LocaleId
  barCss: string
  bgCss: string
  textCss: string
  axis: TransposedAxisConfig
  isToday: boolean
  isExpanded: boolean
  showMessageBadge: boolean
  blockLabelMode: BlockLabelMode
  trimmedQuery: string
  isParentSelected: boolean
  selectedMsgForBlock: number
  hasOpenOverlay: boolean
  scrubHighlights: Readonly<Record<string, true>>
  actionsRef: React.RefObject<TransposedActions>
}

function areBlockGroupPropsEqual(prev: TransposedBlockGroupProps, next: TransposedBlockGroupProps): boolean {
  return (
    prev.block === next.block &&
    prev.locale === next.locale &&
    prev.barCss === next.barCss &&
    prev.bgCss === next.bgCss &&
    prev.textCss === next.textCss &&
    prev.axis === next.axis &&
    prev.isToday === next.isToday &&
    prev.isExpanded === next.isExpanded &&
    prev.showMessageBadge === next.showMessageBadge &&
    prev.blockLabelMode === next.blockLabelMode &&
    prev.trimmedQuery === next.trimmedQuery &&
    prev.isParentSelected === next.isParentSelected &&
    prev.selectedMsgForBlock === next.selectedMsgForBlock &&
    prev.hasOpenOverlay === next.hasOpenOverlay &&
    prev.actionsRef === next.actionsRef &&
    sameBlockScrubHighlights(next.block, prev.scrubHighlights, next.scrubHighlights)
  )
}

const TransposedBlockGroup = React.memo(function TransposedBlockGroup(
  props: TransposedBlockGroupProps,
): React.ReactElement {
  const {
    block: b,
    locale,
    barCss,
    bgCss,
    textCss,
    axis,
    isToday,
    isExpanded,
    showMessageBadge,
    blockLabelMode,
    trimmedQuery,
    isParentSelected,
    selectedMsgForBlock,
    hasOpenOverlay,
    scrubHighlights,
    actionsRef,
  } = props

  const t = React.useMemo(() => createTranslator(locale), [locale])
  const msgs = b.messages || []
  const isMulti = msgs.length >= 2
  const singleMsg = !isMulti ? msgs[0] || makeFallbackMessage(b) : null
  const trackRef = React.useRef<HTMLDivElement | null>(null)
  const scrubLineRef = React.useRef<HTMLDivElement | null>(null)
  const lastMultiClickRef = React.useRef(0)

  const inView = b.endMin > axis.startMinBound && b.startMin < axis.endMinBound
  const cS = Math.max(axis.startMinBound, b.startMin)
  const cE = Math.min(axis.endMinBound, b.endMin)
  const leftPct = ((cS - axis.startMinBound) / axis.totalMin) * 100
  const widthPct = Math.max(0.9, ((cE - cS) / axis.totalMin) * 100)

  const isParentScrubHl = Boolean(scrubHighlights[scrubHighlightKey(b.id, 0)])
  const parentRowCls = ['sc-tp-row']
  if (isExpanded) parentRowCls.push('is-blk-expanded')
  if (isParentSelected) parentRowCls.push('is-selected')
  if (isParentScrubHl) parentRowCls.push('is-scrub-hl')

  const clearTrack = () =>
    clearTrackScrubVisuals(trackRef.current, scrubLineRef.current, actionsRef.current.hideScrubTip)

  const handleMultiTrackMove = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!isMulti) return
    if (isExpanded) {
      clearTrack()
      return
    }
    const { relX, hoverMin, hits } = computeTrackScrubAt(trackRef.current, ev.clientX, axis, [b])
    if (hits.length > 0) {
      if (trackRef.current) trackRef.current.classList.add('has-hit')
      if (scrubLineRef.current) {
        scrubLineRef.current.style.display = 'block'
        scrubLineRef.current.style.left = `${relX}px`
      }
      actionsRef.current.showScrubTip(b.date, hoverMin, hits, ev, b)
    } else {
      clearTrack()
    }
  }

  const handleMultiTrackClick = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!isMulti) return
    if (isExpanded) {
      ev.stopPropagation()
      if (hasOpenOverlay) {
        actionsRef.current.onDismissOverlays()
        return
      }
      actionsRef.current.onCollapseBlockFromEmptyTrack(b)
      return
    }
    const { hits } = computeTrackScrubAt(trackRef.current, ev.clientX, axis, [b])
    if (hits.length === 0) return // Pure blank space -> bubbles to stage to dismiss overlays / clear highlights
    ev.stopPropagation()
    clearTrack()
    actionsRef.current.onScrubClickHits(b.date, hits)
  }

  const evStyle = {
    '--sc-ev-bar': barCss,
    '--sc-ev-bg': bgCss,
    '--sc-ev-text': textCss,
  } as React.CSSProperties

  return (
    <div
      className={`sc-tp-blk-group${isExpanded ? ' is-expanded' : ''}`}
      data-sc-tp-blk={b.id}
      data-sc-tp-multi={isMulti ? '1' : '0'}
    >
      <div
        className={parentRowCls.join(' ')}
        style={evStyle}
        data-sc-tp-blk-row={b.id}
        data-sc-tp-flip={`blk:${b.id}`}
      >
        <div
          className="sc-tp-cell-left"
          title={isMulti ? t('tpToggleBlockTitle') : undefined}
          onMouseEnter={
            !isMulti && singleMsg ? (ev) => actionsRef.current.onEnterMsgTooltip(b, singleMsg, ev) : undefined
          }
          onMouseMove={!isMulti && singleMsg ? (ev) => actionsRef.current.onMoveMsgTooltip(ev) : undefined}
          onMouseLeave={!isMulti && singleMsg ? () => actionsRef.current.onClearMsgTooltip() : undefined}
          onClick={(ev) => {
            ev.stopPropagation()
            const actions = actionsRef.current
            if (isMulti) {
              const nowTs = actions.nowFn()
              if (nowTs - lastMultiClickRef.current < DOUBLE_CLICK_MS) {
                lastMultiClickRef.current = 0
                actions.onOpenSessionChat(b)
                return
              }
              lastMultiClickRef.current = nowTs
              actions.onToggleBlockExpand(b, isExpanded)
            } else {
              actions.onClearMsgTooltip()
              actions.onOpenBlockDetail(b, ev, null, 1)
            }
          }}
        >
          {b.isLive ? <span className="sc-live-dot" /> : <span className="sc-tp-ws-dot" />}
          <span className="sc-tp-row-time">{formatMinuteHHMM(b.startMin)}</span>
          <span className="sc-tp-row-mid">
            <span className="sc-tp-row-title">{b.title}</span>
            {isMulti ? (
              <span className="sc-tp-row-exp-meta">
                <span>–{formatMinuteHHMM(b.endMin)}</span>
                <span className="sc-tp-row-exp-dur">
                  {formatDurationLabel(Math.max(1, b.endMin - b.startMin), locale)}
                </span>
              </span>
            ) : null}
          </span>
          {renderSwapLabel(resolveBlockLabelPair(b, blockLabelMode), 'sc-tp-row-ws')}
          {b.partTotal > 1 ? (
            <span className="sc-tp-part-pill">
              {b.partIdx}/{b.partTotal}
            </span>
          ) : null}
          {isMulti ? (
            <span className={`sc-tp-count-pill${!showMessageBadge && !isExpanded ? ' is-hidden-opt' : ''}`}>
              <span>{t('msgCountUnit', { count: b.messageCount || msgs.length })}</span>
              <span className="sc-tp-count-chev">▾</span>
            </span>
          ) : null}
        </div>

        <div
          ref={trackRef}
          className="sc-tp-cell-right"
          onMouseMove={isMulti ? handleMultiTrackMove : undefined}
          onMouseLeave={isMulti ? clearTrack : undefined}
          onClick={isMulti ? handleMultiTrackClick : undefined}
        >
          {isToday && axis.showNowLine ? (
            <div className="sc-tp-now-v" style={{ left: `${axis.nowPct}%` }} />
          ) : null}
          {inView ? (
            <div
              className="sc-tp-bar"
              style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
              onMouseEnter={
                !isMulti && singleMsg
                  ? (ev) => actionsRef.current.onEnterMsgTooltip(b, singleMsg, ev)
                  : undefined
              }
              onMouseMove={
                !isMulti && singleMsg ? (ev) => actionsRef.current.onMoveMsgTooltip(ev) : undefined
              }
              onMouseLeave={!isMulti && singleMsg ? () => actionsRef.current.onClearMsgTooltip() : undefined}
              onClick={
                !isMulti
                  ? (ev) => {
                      ev.stopPropagation()
                      actionsRef.current.onClearMsgTooltip()
                      actionsRef.current.onOpenBlockDetail(b, ev, null, 1)
                    }
                  : undefined
              }
            />
          ) : null}
          {isMulti ? <div ref={scrubLineRef} className="sc-tp-scrub-line" /> : null}
        </div>
      </div>

      {isMulti && isExpanded
        ? msgs.map((m, idx) => {
            const mIdx = m.index || idx + 1
            const mHit = Boolean(trimmedQuery && matchMessageSegment(m, trimmedQuery))
            const mEndRaw = Math.max(m.endMin || m.startMin + 5, m.startMin + 4)
            const ms = Math.max(axis.startMinBound, m.startMin)
            const me = Math.min(axis.endMinBound, mEndRaw)
            const mIn = m.startMin <= axis.endMinBound && mEndRaw >= axis.startMinBound
            const ml = ((ms - axis.startMinBound) / axis.totalMin) * 100
            const mw = Math.max(0.8, ((me - ms) / axis.totalMin) * 100)
            const isMsgSel = selectedMsgForBlock === mIdx
            const isMsgScrubHl = Boolean(scrubHighlights[scrubHighlightKey(b.id, mIdx)])
            const msgRowCls = ['sc-tp-row', 'is-msg']
            if (mHit) msgRowCls.push('is-match')
            if (isMsgSel) msgRowCls.push('is-selected')
            if (isMsgScrubHl) msgRowCls.push('is-scrub-hl')
            const schedTag = m.isScheduled
              ? m.triggerKind === 'webhook'
                ? t('scheduledWebhookTag')
                : t('scheduledCronTag')
              : ''

            return (
              <div
                key={`${b.id}#${mIdx}:${m.seq}`}
                className={msgRowCls.join(' ')}
                style={evStyle}
                data-sc-tp-msg-bid={b.id}
                data-sc-tp-msg-idx={mIdx}
                data-sc-tp-flip={`msg:${b.id}#${mIdx}`}
              >
                <div
                  className="sc-tp-cell-left"
                  onMouseEnter={(ev) => actionsRef.current.onEnterMsgTooltip(b, m, ev)}
                  onMouseMove={(ev) => actionsRef.current.onMoveMsgTooltip(ev)}
                  onMouseLeave={() => actionsRef.current.onClearMsgTooltip()}
                  onClick={(ev) => {
                    ev.stopPropagation()
                    actionsRef.current.onClearMsgTooltip()
                    actionsRef.current.onOpenBlockDetail(b, ev, null, mIdx)
                  }}
                >
                  <span className="sc-tp-msg-idx" style={{ color: textCss }}>
                    #{mIdx}
                  </span>
                  <span className="sc-tp-row-time">{formatMinuteHHMM(m.startMin)}</span>
                  {schedTag ? <span className="sc-tp-sched-tag">{schedTag}</span> : null}
                  <span className="sc-tp-row-title">{m.userPreview || b.title}</span>
                  {m.foldedCount > 0 ? (
                    <span
                      className="sc-tp-wakeup-tag"
                      title={t('foldedWakeupTooltip', { count: m.foldedCount })}
                    >
                      {t('foldedWakeupBadge', { count: m.foldedCount })}
                    </span>
                  ) : null}
                </div>
                <div className="sc-tp-cell-right">
                  {isToday && axis.showNowLine ? (
                    <div className="sc-tp-now-v" style={{ left: `${axis.nowPct}%` }} />
                  ) : null}
                  {mIn ? (
                    <div
                      className="sc-tp-msg-span"
                      style={{ left: `${ml}%`, width: `${mw}%` }}
                      onMouseEnter={(ev) => actionsRef.current.onEnterMsgTooltip(b, m, ev)}
                      onMouseMove={(ev) => actionsRef.current.onMoveMsgTooltip(ev)}
                      onMouseLeave={() => actionsRef.current.onClearMsgTooltip()}
                      onClick={(ev) => {
                        ev.stopPropagation()
                        actionsRef.current.onClearMsgTooltip()
                        actionsRef.current.onOpenBlockDetail(b, ev, null, mIdx)
                      }}
                    />
                  ) : null}
                </div>
              </div>
            )
          })
        : null}
    </div>
  )
}, areBlockGroupPropsEqual)

interface TransposedDayGroupProps {
  iso: string
  dayBlocks: ScheduleBlock[]
  locale: LocaleId
  theme: ThemeMode
  wsById: Map<string, ScheduleWorkspaceInfo>
  wsColorMap: Readonly<Record<string, WsColorValue>>
  todayIso: string
  isFocused: boolean
  isCollapsed: boolean
  isTempRevealed: boolean
  axis: TransposedAxisConfig
  showMessageBadge: boolean
  blockLabelMode: BlockLabelMode
  trimmedQuery: string
  selectedBlockId: string
  selectedMsgIndex: number
  hasOpenOverlay: boolean
  expandedBlocks: Readonly<Record<string, true>>
  searchCollapsedBlocks: Readonly<Record<string, true>>
  scrubHighlights: Readonly<Record<string, true>>
  actionsRef: React.RefObject<TransposedActions>
}

function areDayGroupPropsEqual(prev: TransposedDayGroupProps, next: TransposedDayGroupProps): boolean {
  if (
    prev.iso !== next.iso ||
    prev.dayBlocks !== next.dayBlocks ||
    prev.locale !== next.locale ||
    prev.theme !== next.theme ||
    prev.wsById !== next.wsById ||
    prev.wsColorMap !== next.wsColorMap ||
    prev.todayIso !== next.todayIso ||
    prev.isFocused !== next.isFocused ||
    prev.isCollapsed !== next.isCollapsed ||
    prev.isTempRevealed !== next.isTempRevealed ||
    prev.axis !== next.axis ||
    prev.showMessageBadge !== next.showMessageBadge ||
    prev.blockLabelMode !== next.blockLabelMode ||
    prev.trimmedQuery !== next.trimmedQuery ||
    prev.hasOpenOverlay !== next.hasOpenOverlay ||
    prev.actionsRef !== next.actionsRef
  ) {
    return false
  }
  if (next.isCollapsed) return true

  const blocks = next.dayBlocks
  const selChanged =
    prev.selectedBlockId !== next.selectedBlockId || prev.selectedMsgIndex !== next.selectedMsgIndex
  const expChanged = prev.expandedBlocks !== next.expandedBlocks
  const scChanged = prev.searchCollapsedBlocks !== next.searchCollapsedBlocks
  const hlChanged = prev.scrubHighlights !== next.scrubHighlights
  if (!selChanged && !expChanged && !scChanged && !hlChanged) return true

  for (let i = 0; i < blocks.length; i += 1) {
    const b = blocks[i]
    if (selChanged && (prev.selectedBlockId === b.id || next.selectedBlockId === b.id)) return false
    if (expChanged && Boolean(prev.expandedBlocks[b.id]) !== Boolean(next.expandedBlocks[b.id])) return false
    if (
      scChanged &&
      Boolean(prev.searchCollapsedBlocks[b.id]) !== Boolean(next.searchCollapsedBlocks[b.id])
    ) {
      return false
    }
    if (hlChanged && !sameBlockScrubHighlights(b, prev.scrubHighlights, next.scrubHighlights)) return false
  }
  return true
}

const TransposedDayGroup = React.memo(function TransposedDayGroup(
  props: TransposedDayGroupProps,
): React.ReactElement {
  const {
    iso,
    dayBlocks,
    locale,
    theme,
    wsById,
    wsColorMap,
    todayIso,
    isFocused,
    isCollapsed,
    isTempRevealed,
    axis,
    showMessageBadge,
    blockLabelMode,
    trimmedQuery,
    selectedBlockId,
    selectedMsgIndex,
    hasOpenOverlay,
    expandedBlocks,
    searchCollapsedBlocks,
    scrubHighlights,
    actionsRef,
  } = props

  const t = React.useMemo(() => createTranslator(locale), [locale])
  const trackRef = React.useRef<HTMLDivElement | null>(null)
  const scrubLineRef = React.useRef<HTMLDivElement | null>(null)

  const dt = parseIsoDate(iso)
  const dow = dt.getDay()
  const isToday = iso === todayIso
  const isWeekend = dow === 0 || dow === 6
  const wd = formatWeekday(iso, locale)
  const dayStats = React.useMemo(() => computeDurationStats(dayBlocks), [dayBlocks])
  const stretchLabels = React.useMemo(
    () =>
      computeVisibleStretchLabels(dayBlocks, axis.startMinBound, axis.endMinBound, MIN_STRETCH_LABEL_GAP_PCT),
    [dayBlocks, axis.startMinBound, axis.endMinBound],
  )

  const clearTrack = () =>
    clearTrackScrubVisuals(trackRef.current, scrubLineRef.current, actionsRef.current.hideScrubTip)

  const handleDayTrackMove = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!isCollapsed) {
      clearTrack()
      return
    }
    const { relX, hoverMin, hits } = computeTrackScrubAt(trackRef.current, ev.clientX, axis, dayBlocks)
    if (hits.length > 0) {
      if (trackRef.current) trackRef.current.classList.add('has-hit')
      if (scrubLineRef.current) {
        scrubLineRef.current.style.display = 'block'
        scrubLineRef.current.style.left = `${relX}px`
      }
      actionsRef.current.showScrubTip(iso, hoverMin, hits, ev)
    } else {
      clearTrack()
    }
  }

  const handleDayTrackClick = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!isCollapsed) {
      // Expanded Date row right track -> dismiss open overlays first; otherwise fold this Date!
      ev.stopPropagation()
      if (hasOpenOverlay) {
        actionsRef.current.onDismissOverlays()
        return
      }
      actionsRef.current.onCollapseDayFromEmptyTrack(iso)
      return
    }
    const { hits } = computeTrackScrubAt(trackRef.current, ev.clientX, axis, dayBlocks)
    if (hits.length === 0) return // Pure blank space on collapsed Date row -> bubbles to dismiss overlays
    ev.stopPropagation()
    clearTrack()
    actionsRef.current.onScrubClickHits(iso, hits)
  }

  const headCls = ['sc-tp-day-head']
  if (isWeekend) headCls.push('is-weekend')
  if (isToday) headCls.push('is-today')
  if (isFocused) headCls.push('is-focused')

  return (
    <div className={`sc-tp-day-group${isCollapsed ? ' is-day-collapsed' : ''}`} data-sc-tp-day={iso}>
      <div className={headCls.join(' ')} data-sc-tp-flip={`day:${iso}`}>
        <div
          className="sc-tp-day-left"
          title={t('tpToggleDayTitle')}
          onClick={(ev) => {
            ev.stopPropagation()
            actionsRef.current.onToggleDayCollapse(iso, isCollapsed)
          }}
        >
          <div className="sc-tp-day-id">
            <span className="sc-tp-day-wd">{isToday ? `${t('today')} · ${wd}` : wd}</span>
            <span className="sc-tp-day-md">{formatShortMD(iso)}</span>
            {isTempRevealed ? (
              <span className="sc-temp-tag">
                <span>{t('tempRevealedTag')}</span>
                <button
                  type="button"
                  className="sc-temp-x"
                  title={t('tempRehideTitle')}
                  aria-label={t('tempRehideTitle')}
                  onClick={(ev) => {
                    ev.stopPropagation()
                    actionsRef.current.onRehideTempDate(iso)
                  }}
                >
                  ×
                </button>
              </span>
            ) : null}
          </div>
          <div className="sc-tp-day-right-meta">
            <span className="sc-tp-day-collapsed-tag">{t('tpDayCollapsedTag')}</span>
            <span className="sc-tp-day-stat">
              {dayStats.netMinutes > 0 ? formatDurationLabel(dayStats.netMinutes, locale) : '0m'} ·{' '}
              {t('tpDayBlocksCount', { count: dayBlocks.length })}
            </span>
          </div>
        </div>

        <div
          ref={trackRef}
          className="sc-tp-day-right"
          onMouseMove={handleDayTrackMove}
          onMouseLeave={clearTrack}
          onClick={handleDayTrackClick}
        >
          {dayBlocks
            .filter((b) => b.endMin > axis.startMinBound && b.startMin < axis.endMinBound)
            .map((b) => {
              const ws = wsById.get(b.workspaceId) || { id: b.workspaceId, path: b.workspacePath }
              const col = resolveWsColorCss(ws, wsColorMap, theme)
              const s = Math.max(axis.startMinBound, b.startMin)
              const e = Math.min(axis.endMinBound, b.endMin)
              const l = ((s - axis.startMinBound) / axis.totalMin) * 100
              const w = Math.max(0.8, ((e - s) / axis.totalMin) * 100)
              return (
                <span
                  key={b.id}
                  className="sc-tp-day-summary-seg"
                  style={
                    {
                      left: `${l}%`,
                      width: `${w}%`,
                      '--sc-ev-bar': col.barCss,
                    } as React.CSSProperties
                  }
                />
              )
            })}
          {stretchLabels.map((st) => (
            <span
              key={`${st.startMin}-${st.endMin}`}
              className="sc-tp-day-dur-lbl"
              style={{ left: `calc(${st.endPct}% + 6px)` }}
            >
              {formatDurationLabel(st.durationMin, locale)}
            </span>
          ))}
          {isToday && axis.showNowLine ? (
            <div className="sc-tp-now-v" style={{ left: `${axis.nowPct}%` }} />
          ) : null}
          <div ref={scrubLineRef} className="sc-tp-scrub-line" />
        </div>
      </div>

      {!isCollapsed ? (
        dayBlocks.length === 0 ? (
          <div className="sc-tp-row is-empty" data-sc-tp-flip={`empty:${iso}`}>
            <div className="sc-tp-cell-left is-empty">
              {trimmedQuery ? t('agendaNoMatch') : t('tpDayEmpty')}
            </div>
            <div className="sc-tp-cell-right">
              {isToday && axis.showNowLine ? (
                <div className="sc-tp-now-v" style={{ left: `${axis.nowPct}%` }} />
              ) : null}
            </div>
          </div>
        ) : (
          dayBlocks.map((b) => {
            const ws = wsById.get(b.workspaceId) || { id: b.workspaceId, path: b.workspacePath }
            const col = resolveWsColorCss(ws, wsColorMap, theme)
            const isMulti = (b.messages || []).length >= 2
            const searchHit = Boolean(
              isMulti && trimmedQuery && (b.messages || []).some((m) => matchMessageSegment(m, trimmedQuery)),
            )
            const isBlockExpanded =
              isMulti && (Boolean(expandedBlocks[b.id]) || (searchHit && !searchCollapsedBlocks[b.id]))
            const isParentSelected = b.id === selectedBlockId && (!isMulti || selectedMsgIndex === 0)
            const selectedMsgForBlock = b.id === selectedBlockId ? selectedMsgIndex : 0

            return (
              <TransposedBlockGroup
                key={b.id}
                block={b}
                locale={locale}
                barCss={col.barCss}
                bgCss={col.bgCss}
                textCss={col.textCss}
                axis={axis}
                isToday={isToday}
                isExpanded={isBlockExpanded}
                showMessageBadge={showMessageBadge}
                blockLabelMode={blockLabelMode}
                trimmedQuery={trimmedQuery}
                isParentSelected={isParentSelected}
                selectedMsgForBlock={selectedMsgForBlock}
                hasOpenOverlay={hasOpenOverlay}
                scrubHighlights={scrubHighlights}
                actionsRef={actionsRef}
              />
            )
          })
        )
      ) : null}
    </div>
  )
}, areDayGroupPropsEqual)

export function ScheduleTransposedView(props: ScheduleTransposedViewProps): React.ReactElement {
  const {
    locale,
    theme,
    visibleDates,
    blocksByDay,
    wsById,
    wsColorMap,
    todayIso,
    focusedDate,
    startHour,
    endHour,
    showNight,
    showNowLine,
    nowMinutes,
    isWeekSpan,
    hiddenWeekdaySet,
    tempRevealedSet,
    showMessageBadge,
    blockLabelMode,
    trimmedQuery,
    selectedBlockId,
    selectedMsgIndex,
    hasOpenOverlay,
    collapsedDays,
    expandedBlocks,
    searchCollapsedBlocks,
    scrubHighlights,
    tableWidth,
    stageWidth,
    scrollTarget,
    stageRef,
    scrubTipRef,
    gridAnimCls,
    onGridAnimEnd,
    onScrollCanvas,
    onProgrammaticScroll,
    onSuppressStageClick,
    onDismissOverlays,
    onCommitTableWidth,
    onToggleDayCollapse,
    onCollapseDayFromEmptyTrack,
    onToggleBlockExpand,
    onCollapseBlockFromEmptyTrack,
    onBatchToggleBlocks,
    onScrubClickHits,
    onRehideTempDate,
    onOpenBlockDetail,
    onOpenSessionChat,
    onEnterMsgTooltip,
    onMoveMsgTooltip,
    onClearMsgTooltip,
  } = props

  const nowFn = props.now || Date.now
  const t = React.useMemo(() => createTranslator(locale), [locale])
  const shellRef = React.useRef<HTMLDivElement | null>(null)
  const scrollRef = React.useRef<HTMLDivElement | null>(null)
  const veilLayerRef = React.useRef<HTMLDivElement | null>(null)
  const resizeCleanupRef = React.useRef<(() => void) | null>(null)
  const activeAnimsRef = React.useRef<Animation[]>([])
  const veilCleanupRef = React.useRef<(() => void) | null>(null)
  const pendingMotionRef = React.useRef<TransposedMotionSnapshot | null>(null)
  const lastScrollSeqRef = React.useRef(0)
  const lastTipSigRef = React.useRef('')
  const [containerWidth, setContainerWidth] = React.useState(0)

  const hrs = Math.max(1, endHour - startHour)
  const startMinBound = startHour * 60
  const endMinBound = endHour * 60
  const totalMin = hrs * 60
  const nowPct = ((nowMinutes - startMinBound) / totalMin) * 100

  const axis = React.useMemo<TransposedAxisConfig>(
    () => ({
      hrs,
      startMinBound,
      endMinBound,
      totalMin,
      showNowLine,
      nowPct,
      headGridStyle: { gridTemplateColumns: `repeat(${hrs}, minmax(0, 1fr))` },
    }),
    [hrs, startMinBound, endMinBound, totalMin, showNowLine, nowPct],
  )

  const effTableW = getEffectiveTableWidth(tableWidth, stageWidth, containerWidth)

  const captureMotion = React.useCallback(
    (opts: { mode: TransposedMotionMode; anchorKey?: string; veilTarget?: TransposedVeilTarget | null }) => {
      pendingMotionRef.current = captureTransposedSnapshot(
        scrollRef.current,
        shellRef.current,
        opts,
        activeAnimsRef.current,
        veilLayerRef.current,
        veilCleanupRef,
      )
    },
    [],
  )

  // Observe `.sc-tp-scroll` actual width so `<= 55%` clamp stays accurate across mount & sidebar transitions
  React.useEffect(() => {
    const el = scrollRef.current
    if (!el || typeof window === 'undefined') return undefined
    const sync = () => {
      const w = Math.round(el.clientWidth || 0)
      if (w > 0) setContainerWidth((prev) => (prev === w ? prev : w))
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

  // Cleanup active pointer drag, WAAPI animations, retract veil & scrub tip on unmount
  React.useEffect(
    () => () => {
      if (resizeCleanupRef.current) resizeCleanupRef.current()
      cancelTrackedAnimations(activeAnimsRef.current)
      clearRetractVeil(veilLayerRef.current, veilCleanupRef)
      const tip = scrubTipRef.current
      if (tip) tip.classList.remove('is-show')
    },
    [scrubTipRef],
  )

  // Cancel stale FLIP / retracting veil whenever visible date window, hour range, or search filter changes
  useIsomorphicLayoutEffect(() => {
    pendingMotionRef.current = null
    cancelTrackedAnimations(activeAnimsRef.current)
    clearRetractVeil(veilLayerRef.current, veilCleanupRef)
  }, [visibleDates, startHour, endHour, trimmedQuery])

  // Synchronous pre-paint scroll alignment + pure-GPU WAAPI FLIP & Retracting Veil
  // (Zero concurrent main-thread smooth scrolling — Pitfall #57; strict two-pass read/write — Pitfall #58)
  useIsomorphicLayoutEffect(() => {
    const scroller = scrollRef.current
    const shell = shellRef.current
    const veilLayer = veilLayerRef.current
    if (!scroller) return

    let jumpDist = 0
    let jumpDir = 1
    if (scrollTarget && scrollTarget.seq && scrollTarget.seq !== lastScrollSeqRef.current) {
      lastScrollSeqRef.current = scrollTarget.seq
      cancelTrackedAnimations(activeAnimsRef.current)
      let targetEl: HTMLElement | null = null
      if (scrollTarget.blockId && scrollTarget.msgIdx && scrollTarget.msgIdx > 0) {
        targetEl = scroller.querySelector<HTMLElement>(
          `[data-sc-tp-msg-bid="${escapeAttrValue(scrollTarget.blockId)}"][data-sc-tp-msg-idx="${scrollTarget.msgIdx}"]`,
        )
      }
      if (!targetEl && scrollTarget.blockId) {
        targetEl = scroller.querySelector<HTMLElement>(
          `[data-sc-tp-blk-row="${escapeAttrValue(scrollTarget.blockId)}"]`,
        )
      }
      if (!targetEl && scrollTarget.dayIso) {
        targetEl = scroller.querySelector<HTMLElement>(
          `[data-sc-tp-day="${escapeAttrValue(scrollTarget.dayIso)}"] > .sc-tp-day-head`,
        )
      }
      if (targetEl && typeof targetEl.getBoundingClientRect === 'function') {
        const sr = scroller.getBoundingClientRect()
        const tr = targetEl.getBoundingClientRect()
        const viewH = sr.height || scroller.clientHeight || 600
        const maxScrollTop = Math.max(0, (scroller.scrollHeight || 0) - (scroller.clientHeight || viewH))
        const oldScrollTop = scroller.scrollTop || 0
        const nextTop = computePrePaintScrollTop({
          currentScrollTop: oldScrollTop,
          targetRelTop: tr.top - sr.top,
          targetHeight: tr.height || targetEl.offsetHeight || 33,
          viewportHeight: viewH,
          stickyHeadH: TP_STICKY_HEAD_HEIGHT_PX,
          maxScrollTop,
        })
        if (nextTop !== null) {
          onProgrammaticScroll(320)
          scroller.scrollTop = nextTop
          jumpDist = Math.abs(nextTop - oldScrollTop)
          jumpDir = nextTop >= oldScrollTop ? 1 : -1
        }
      }
    }

    const snap = pendingMotionRef.current
    if (snap) {
      pendingMotionRef.current = null
      playTransposedMotion(scroller, shell, veilLayer, snap, activeAnimsRef.current, veilCleanupRef)
    } else if (jumpDist >= 24) {
      playTransposedArrivalGlide(scroller, jumpDir, activeAnimsRef.current)
    }
  }, [collapsedDays, expandedBlocks, searchCollapsedBlocks, scrollTarget, onProgrammaticScroll])

  // Direct-DOM XSS-safe Scrub Tooltip (zero React `setState` per `mousemove` — Pitfall #17)
  const hideScrubTip = React.useCallback(() => {
    lastTipSigRef.current = ''
    const tip = scrubTipRef.current
    if (tip) tip.classList.remove('is-show')
  }, [scrubTipRef])

  const showScrubTip = React.useCallback(
    (
      iso: string,
      hoverMin: number,
      hits: ScrubMessageHit[],
      ev: React.MouseEvent<HTMLElement>,
      scopeBlock: ScheduleBlock | null = null,
    ) => {
      const tip = scrubTipRef.current
      if (!tip || hits.length === 0) {
        hideScrubTip()
        return
      }
      const timeStr = formatMinuteHHMM(hoverMin)
      const scopeWs = scopeBlock
        ? wsById.get(scopeBlock.workspaceId) || {
            id: scopeBlock.workspaceId,
            path: scopeBlock.workspacePath,
          }
        : null
      const scopeCol = scopeWs ? resolveWsColorCss(scopeWs, wsColorMap, theme) : null
      const scopeLabelText = scopeBlock ? resolveBlockSessionLabel(scopeBlock) : ''
      const resolvedHits = hits.map((h) => {
        const ws = wsById.get(h.block.workspaceId) || {
          id: h.block.workspaceId,
          path: h.block.workspacePath,
        }
        const col = resolveWsColorCss(ws, wsColorMap, theme)
        const label = scopeBlock ? '' : resolveBlockSessionLabel(h.block)
        return { h, col, label }
      })
      const sig = `${iso}|${locale}|${scopeBlock ? `${scopeBlock.id}:${scopeLabelText}:${scopeCol?.textCss || ''}` : ''}|${theme}|${timeStr}|${resolvedHits.map(({ h, col, label }) => `${h.block.id}#${h.msgIdx}:${h.viaGap ? 1 : 0}:${label}:${col.barCss}:${col.textCss}`).join(',')}`
      if (sig !== lastTipSigRef.current) {
        lastTipSigRef.current = sig
        const frag = document.createDocumentFragment()

        const head = document.createElement('div')
        head.className = 'sc-scrub-tip-head'
        const leftSpan = document.createElement('span')
        leftSpan.className = 'sc-scrub-tip-head-left'
        if (scopeBlock && scopeCol) {
          const titleSpan = document.createElement('span')
          titleSpan.className = 'sc-scrub-tip-scope-title'
          titleSpan.style.color = scopeCol.textCss
          titleSpan.textContent = scopeLabelText
          const timePart = document.createElement('span')
          timePart.className = 'sc-scrub-tip-scope-time'
          timePart.textContent = `· ${timeStr}`
          leftSpan.append(titleSpan, timePart)
        } else {
          leftSpan.textContent = `${iso} ${formatWeekday(iso, locale)} · ${timeStr}`
        }
        const rightSpan = document.createElement('span')
        rightSpan.className = 'sc-scrub-tip-cnt'
        rightSpan.textContent = t('tpScrubActiveMsgs', { count: hits.length })
        head.append(leftSpan, rightSpan)
        frag.appendChild(head)

        const list = document.createElement('div')
        list.className = 'sc-scrub-tip-list'
        for (const { h, col, label } of resolvedHits) {
          const item = document.createElement('div')
          item.className = 'sc-scrub-tip-item'

          const dot = document.createElement('span')
          dot.className = 'sc-scrub-tip-dot'
          dot.style.background = col.barCss

          const body = document.createElement('div')
          body.className = 'sc-scrub-tip-body'

          const meta = document.createElement('div')
          meta.className = 'sc-scrub-tip-meta'
          if (!scopeBlock) {
            const sessSpan = document.createElement('span')
            sessSpan.className = 'sc-scrub-tip-ws'
            sessSpan.style.color = col.textCss
            sessSpan.textContent = label
            meta.appendChild(sessSpan)
          }
          const tmSpan = document.createElement('span')
          tmSpan.textContent = `#${h.msgIdx} · ${formatMinuteHHMM(h.msg.startMin)}–${formatMinuteHHMM(Math.max(h.msg.endMin || h.msg.startMin + 5, h.msg.startMin + 1))}`
          meta.appendChild(tmSpan)
          if (h.viaGap) {
            const gapTag = document.createElement('span')
            gapTag.className = 'sc-scrub-tip-gap'
            gapTag.textContent = t('tpScrubGapTag')
            meta.appendChild(gapTag)
          }

          const title = document.createElement('div')
          title.className = 'sc-scrub-tip-title'
          title.textContent = h.msg.userPreview || h.block.title

          body.append(meta, title)
          item.append(dot, body)
          list.appendChild(item)
        }
        frag.appendChild(list)

        const hint = document.createElement('div')
        hint.className = 'sc-scrub-tip-hint'
        hint.textContent =
          hits.length > 1 ? t('tpScrubHintMulti', { count: hits.length }) : t('tpScrubHintSingle')
        frag.appendChild(hint)

        tip.replaceChildren(frag)
      }
      tip.classList.add('is-show')
      const stageRect = stageRef.current?.getBoundingClientRect() || {
        left: 0,
        top: 0,
        width: window.innerWidth || 1000,
        height: window.innerHeight || 680,
      }
      const tipW = tip.offsetWidth || 320
      const tipH = tip.offsetHeight || 120
      const relX = ev.clientX - stageRect.left
      const relY = ev.clientY - stageRect.top
      let left = relX + 14
      if (left + tipW > stageRect.width - 10) left = Math.max(10, relX - tipW - 14)
      let top = relY + 14
      if (top + tipH > stageRect.height - 10) top = Math.max(10, relY - tipH - 12)
      tip.style.left = `${Math.round(left)}px`
      tip.style.top = `${Math.round(top)}px`
    },
    [hideScrubTip, locale, scrubTipRef, stageRef, t, theme, wsById, wsColorMap],
  )

  // Wrap expand/collapse handlers with pre-commit FLIP + Retracting Veil snapshot capture
  const handleToggleDayWithMotion = (iso: string, currentlyCollapsed: boolean) => {
    captureMotion({
      mode: currentlyCollapsed ? 'expand' : 'collapse',
      anchorKey: `day:${iso}`,
      veilTarget: currentlyCollapsed ? null : { kind: 'day', id: iso },
    })
    onToggleDayCollapse(iso)
  }

  const handleCollapseDayFromEmptyTrackWithMotion = (iso: string) => {
    captureMotion({
      mode: 'collapse',
      anchorKey: `day:${iso}`,
      veilTarget: { kind: 'day', id: iso },
    })
    onCollapseDayFromEmptyTrack(iso)
  }

  const handleToggleBlockWithMotion = (block: ScheduleBlock, currentlyExpanded: boolean) => {
    captureMotion({
      mode: currentlyExpanded ? 'collapse' : 'expand',
      anchorKey: `blk:${block.id}`,
      veilTarget: currentlyExpanded ? { kind: 'block', id: block.id } : null,
    })
    onToggleBlockExpand(block, currentlyExpanded)
  }

  const handleCollapseBlockFromEmptyTrackWithMotion = (block: ScheduleBlock) => {
    captureMotion({
      mode: 'collapse',
      anchorKey: `blk:${block.id}`,
      veilTarget: { kind: 'block', id: block.id },
    })
    onCollapseBlockFromEmptyTrack(block)
  }

  const handleScrubClickWithMotion = (iso: string, hits: ScrubMessageHit[]) => {
    captureMotion({
      mode: 'expand',
      anchorKey: `day:${iso}`,
      veilTarget: null,
    })
    onScrubClickHits(iso, hits)
  }

  // Stable action ref keeps `React.memo` on Day/Block rows effective without callback churn
  const actionsRef = React.useRef<TransposedActions>({
    showScrubTip,
    hideScrubTip,
    onDismissOverlays,
    onToggleDayCollapse: handleToggleDayWithMotion,
    onCollapseDayFromEmptyTrack: handleCollapseDayFromEmptyTrackWithMotion,
    onToggleBlockExpand: handleToggleBlockWithMotion,
    onCollapseBlockFromEmptyTrack: handleCollapseBlockFromEmptyTrackWithMotion,
    onScrubClickHits: handleScrubClickWithMotion,
    onRehideTempDate,
    onOpenBlockDetail,
    onOpenSessionChat,
    onEnterMsgTooltip,
    onMoveMsgTooltip,
    onClearMsgTooltip,
    nowFn,
  })
  actionsRef.current = {
    showScrubTip,
    hideScrubTip,
    onDismissOverlays,
    onToggleDayCollapse: handleToggleDayWithMotion,
    onCollapseDayFromEmptyTrack: handleCollapseDayFromEmptyTrackWithMotion,
    onToggleBlockExpand: handleToggleBlockWithMotion,
    onCollapseBlockFromEmptyTrack: handleCollapseBlockFromEmptyTrackWithMotion,
    onScrubClickHits: handleScrubClickWithMotion,
    onRehideTempDate,
    onOpenBlockDetail,
    onOpenSessionChat,
    onEnterMsgTooltip,
    onMoveMsgTooltip,
    onClearMsgTooltip,
    nowFn,
  }

  // Compute batch expand/collapse state across all visible multi-message blocks
  const multiBlockIds: string[] = []
  let openMultiCount = 0
  for (const iso of visibleDates) {
    const list = blocksByDay.get(iso) || []
    for (const b of list) {
      if ((b.messages || []).length >= 2) {
        multiBlockIds.push(b.id)
        const searchHit = Boolean(
          trimmedQuery && (b.messages || []).some((m) => matchMessageSegment(m, trimmedQuery)),
        )
        const isOpen = Boolean(expandedBlocks[b.id]) || (searchHit && !searchCollapsedBlocks[b.id])
        if (isOpen) openMultiCount += 1
      }
    }
  }
  const allMultiOpen = multiBlockIds.length > 0 && openMultiCount === multiBlockIds.length

  // Direct-DOM Column Divider Resize (zero React `setState` per `pointermove` — Pitfall #4 & #17)
  const handleResizeStart = (ev: React.PointerEvent<HTMLDivElement>) => {
    if (ev.button !== 0) return
    ev.preventDefault()
    ev.stopPropagation()
    if (resizeCleanupRef.current) resizeCleanupRef.current()
    cancelTrackedAnimations(activeAnimsRef.current)
    clearRetractVeil(veilLayerRef.current, veilCleanupRef)

    const shell = shellRef.current
    const scroller = scrollRef.current
    const handleEl = ev.currentTarget
    if (!shell || !scroller) return
    handleEl.classList.add('is-dragging')

    const startX = ev.clientX
    const origW = effTableW
    const curMainW = scroller.clientWidth || containerWidth || stageWidth || 1000
    const maxW = Math.min(
      MAX_TRANSPOSED_TABLE_WIDTH,
      Math.max(MIN_TRANSPOSED_TABLE_WIDTH, Math.floor(curMainW * 0.55)),
    )
    let curW = origW
    let moved = false

    const onMove = (moveEv: PointerEvent) => {
      const dx = moveEv.clientX - startX
      if (!moved && Math.abs(dx) > 2) moved = true
      curW = Math.max(MIN_TRANSPOSED_TABLE_WIDTH, Math.min(maxW, Math.round(origW + dx)))
      shell.style.setProperty('--sc-tp-cols', `${curW}px minmax(0, 1fr)`)
    }
    const cleanup = () => {
      handleEl.classList.remove('is-dragging')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('blur', onUp)
      if (resizeCleanupRef.current === cleanup) resizeCleanupRef.current = null
    }
    const onUp = () => {
      if (moved) {
        onSuppressStageClick(220)
        onCommitTableWidth(curW)
      }
      cleanup()
    }
    resizeCleanupRef.current = cleanup
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('blur', onUp)
  }

  const headHours = React.useMemo(
    () =>
      Array.from({ length: hrs }, (_, i) => {
        const h = startHour + i
        const show = !showNight || h % 2 === 0
        return (
          <div key={h} className="sc-tp-hcell">
            {show ? `${String(h).padStart(2, '0')}${showNight ? '' : ':00'}` : ''}
          </div>
        )
      }),
    [hrs, startHour, showNight],
  )

  return (
    <div
      ref={shellRef}
      className="sc-tp-shell"
      style={
        {
          '--sc-tp-cols': `${effTableW}px minmax(0, 1fr)`,
          '--sc-tp-hrs': String(hrs),
        } as React.CSSProperties
      }
    >
      <div
        ref={scrollRef}
        className="sc-tp-scroll"
        onScroll={() => {
          clearRetractVeil(veilLayerRef.current, veilCleanupRef)
          hideScrubTip()
          onScrollCanvas()
        }}
      >
        <div className="sc-tp-head">
          <div className="sc-tp-th-left">
            <span className="sc-tp-th-label">{t('tpHeaderTitle')}</span>
            {multiBlockIds.length > 0 ? (
              <button
                type="button"
                className={`sc-tp-batch-btn${allMultiOpen ? ' on' : ''}`}
                onClick={(ev) => {
                  ev.stopPropagation()
                  captureMotion({ mode: allMultiOpen ? 'collapse-all' : 'expand-all' })
                  onBatchToggleBlocks(!allMultiOpen, multiBlockIds)
                }}
              >
                {allMultiOpen ? t('tpCollapseAllMsgs') : t('tpExpandAllMsgs')}
              </button>
            ) : null}
            <div
              className="sc-tp-resize-handle"
              title={t('tpResizeTitle')}
              onPointerDown={handleResizeStart}
              onClick={(ev) => ev.stopPropagation()}
            />
          </div>
          <div className="sc-tp-th-hours" style={axis.headGridStyle}>
            {headHours}
            {showNowLine ? (
              <div className="sc-tp-now-head" style={{ left: `${nowPct}%` }}>
                {formatMinuteHHMM(nowMinutes)}
              </div>
            ) : null}
          </div>
        </div>

        <div
          className={`sc-tp-body${gridAnimCls ? ` ${gridAnimCls}` : ''}`}
          onAnimationEnd={(ev) => {
            if (ev.target === ev.currentTarget) onGridAnimEnd()
          }}
        >
          {visibleDates.map((iso) => {
            const dow = parseIsoDate(iso).getDay()
            const isTempRevealed = isWeekSpan && hiddenWeekdaySet.has(dow) && tempRevealedSet.has(iso)
            const dayBlocks = blocksByDay.get(iso) || []

            return (
              <TransposedDayGroup
                key={iso}
                iso={iso}
                dayBlocks={dayBlocks}
                locale={locale}
                theme={theme}
                wsById={wsById}
                wsColorMap={wsColorMap}
                todayIso={todayIso}
                isFocused={iso === focusedDate}
                isCollapsed={Boolean(collapsedDays[iso])}
                isTempRevealed={isTempRevealed}
                axis={axis}
                showMessageBadge={showMessageBadge}
                blockLabelMode={blockLabelMode}
                trimmedQuery={trimmedQuery}
                selectedBlockId={selectedBlockId}
                selectedMsgIndex={selectedMsgIndex}
                hasOpenOverlay={hasOpenOverlay}
                expandedBlocks={expandedBlocks}
                searchCollapsedBlocks={searchCollapsedBlocks}
                scrubHighlights={scrubHighlights}
                actionsRef={actionsRef}
              />
            )
          })}
        </div>
      </div>
      <div ref={veilLayerRef} className="sc-tp-veil-layer" aria-hidden="true" />
    </div>
  )
}
