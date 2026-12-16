/**
 * Collapsible Fantastical Sidebar (`src/client/ScheduleSidebar.tsx`):
 * - Seamless Mini-Month (coral-red year, connected range capsule, flat focus circle, workspace pips);
 * - 3-way scroll-linked Agenda supporting BOTH `block` mode (default, with `N条` pill) AND
 *   `message` mode (individual user messages opening full block popover scrolled to `#N`);
 * - Workspaces-only Filter pane (active-in-window vs all, sort menu, Select All/None, Solo,
 *   hoisted 8-swatch color picker);
 * - Floating bottom `[ 清单 | 筛选 ]` dock + companion circular `[ 块 | 条 ]` granularity toggle.
 *
 * Flat JSX inside parent (Pitfall #14). Zero module-level mutable state.
 */

import React from 'react'
import { MESSAGES, createTranslator } from '../shared/i18n'
import {
  SCHEDULE_WS_SWATCHES,
  computeDurationStats,
  formatAgendaDayLabel,
  formatDurationLabel,
  formatMiniMonthLabel,
  formatMinuteHHMM,
  formatShortMD,
  getMiniMonthCells,
  getSwatchLabel,
  matchMessageSegment,
  resolveWsSwatchKey,
  sortWorkspaces,
} from '../shared/schedule-model'
import type {
  FoldedMessageSegment,
  LocaleId,
  ScheduleBlock,
  ScheduleMonthPip,
  ScheduleUiState,
  ScheduleWorkspaceInfo,
  SideTab,
  WsSortKey,
  WsSwatchKey,
} from '../shared/types'
import { animToggleClass, renderIcon, type AnimState } from './kit'

export interface ScheduleSidebarProps {
  locale: LocaleId
  collapsed: boolean
  miniYear: number
  miniMonth: number
  miniAnim: AnimState
  onMiniAnimEnd: () => void
  todayIso: string
  focusedDate: string
  visibleDates: string[]
  monthPips: Record<string, ScheduleMonthPip[]>
  agendaDates: string[]
  agendaBlocksByDate: Map<string, ScheduleBlock[]>
  selectedBlockId: string
  selectedMsgIndex: number
  query: string
  workspaces: ScheduleWorkspaceInfo[]
  activeWorkspaceIds: Set<string>
  wsDurationById: Map<string, number>
  visibleWorkspaces: Record<string, boolean>
  scheduleUi: ScheduleUiState
  sortOpen: boolean
  swatchOpenFor: string
  swatchAnchorTop: number
  agendaScrollRef: React.RefObject<HTMLDivElement | null>
  dockSegRef: React.RefObject<HTMLDivElement | null>
  dockThumbRef: React.RefObject<HTMLSpanElement | null>
  onMiniPrev: () => void
  onMiniNext: () => void
  onSelectMiniDate: (iso: string) => void
  onAgendaScroll: (ev: React.UIEvent<HTMLDivElement>) => void
  onSelectAgendaBlock: (
    block: ScheduleBlock,
    ev: React.MouseEvent<HTMLButtonElement>,
    msgIndex?: number,
  ) => void
  onSetSideTab: (tab: SideTab) => void
  onToggleAgendaGranularity: () => void
  onToggleWsSection: () => void
  onToggleSortOpen: () => void
  onSelectSort: (key: WsSortKey) => void
  onToggleWsShowAll: () => void
  onToggleAllWorkspaces: (checked: boolean, list: ScheduleWorkspaceInfo[]) => void
  onToggleWorkspace: (wsId: string) => void
  onSoloWorkspace: (ws: ScheduleWorkspaceInfo) => void
  onToggleSwatchFor: (wsId: string, ev: React.MouseEvent<HTMLButtonElement>) => void
  onPickWorkspaceSwatch: (wsId: string, swatch: WsSwatchKey) => void
}

export function ScheduleSidebar(props: ScheduleSidebarProps): React.ReactElement {
  const {
    locale,
    collapsed,
    miniYear,
    miniMonth,
    miniAnim,
    onMiniAnimEnd,
    todayIso,
    focusedDate,
    visibleDates,
    monthPips,
    agendaDates,
    agendaBlocksByDate,
    selectedBlockId,
    selectedMsgIndex,
    query,
    workspaces,
    activeWorkspaceIds,
    wsDurationById,
    visibleWorkspaces,
    scheduleUi,
    sortOpen,
    swatchOpenFor,
    swatchAnchorTop,
    agendaScrollRef,
    dockSegRef,
    dockThumbRef,
  } = props

  const t = React.useMemo(() => createTranslator(locale), [locale])
  const wsById = React.useMemo(() => new Map(workspaces.map((w) => [w.id, w])), [workspaces])
  const wsColorMap = scheduleUi.wsColorMap || {}
  const sideTab = scheduleUi.sideTab || 'agenda'
  const granularity = scheduleUi.agendaGranularity || 'block'

  const miniCells = React.useMemo(() => getMiniMonthCells(miniYear, miniMonth), [miniYear, miniMonth])
  const miniLabel = formatMiniMonthLabel(miniYear, miniMonth, locale)
  const visibleSet = React.useMemo(() => new Set(visibleDates), [visibleDates])
  const dowLabels = (MESSAGES[locale] || MESSAGES.zh).weekdayShort
  // Monday-first weekday labels
  const monFirstDow = [
    dowLabels[1],
    dowLabels[2],
    dowLabels[3],
    dowLabels[4],
    dowLabels[5],
    dowLabels[6],
    dowLabels[0],
  ]
  const miniAnimCls = animToggleClass('sc-slide', miniAnim)

  const trimmedQuery = query.trim()

  const renderAgendaItem = (block: ScheduleBlock, msg?: FoldedMessageSegment, isMatch = false) => {
    const ws = wsById.get(block.workspaceId) || { id: block.workspaceId, path: block.workspacePath }
    const swatch = resolveWsSwatchKey(ws, wsColorMap)
    const barCss = `var(--sc-ws-${swatch})`
    const isMsgMode = Boolean(msg)
    const itemKey = isMsgMode ? `${block.id}#${msg!.index}` : block.id
    const isSelected = isMsgMode
      ? block.id === selectedBlockId && selectedMsgIndex === msg!.index
      : block.id === selectedBlockId
    const showLive = isMsgMode ? Boolean(msg!.isInFlight) : Boolean(block.isLive)
    const timeLabel = isMsgMode
      ? formatMinuteHHMM(msg!.startMin)
      : `${formatMinuteHHMM(block.startMin)}–${formatMinuteHHMM(block.endMin)}`
    const title = isMsgMode ? msg!.userPreview || block.title : block.title
    const schedTag =
      isMsgMode && msg!.isScheduled
        ? msg!.triggerKind === 'webhook'
          ? t('scheduledWebhookTag')
          : t('scheduledCronTag')
        : ''

    return (
      <button
        key={itemKey}
        type="button"
        className={`sc-agenda-item${isSelected ? ' is-selected' : ''}${isMatch ? ' is-match' : ''}`}
        style={{ '--sc-ag-bar': barCss } as React.CSSProperties}
        data-sc-agenda-id={block.id}
        onClick={(ev) => {
          ev.stopPropagation()
          props.onSelectAgendaBlock(block, ev, isMsgMode ? msg!.index : 0)
        }}
      >
        <div className="sc-agenda-item-top">
          <span className="sc-agenda-item-left">
            <span className="sc-agenda-item-time">
              {showLive ? <span className="sc-live-dot" /> : null}
              {timeLabel}
            </span>
            {!isMsgMode && block.messageCount > 1 ? (
              <span className="sc-agenda-count-tag">{t('msgCountUnit', { count: block.messageCount })}</span>
            ) : null}
            {schedTag ? <span className="sc-agenda-trigger-tag">{schedTag}</span> : null}
          </span>
          <span className="sc-agenda-item-ws" style={{ color: barCss }}>
            {block.workspaceName}
          </span>
        </div>
        <div className="sc-agenda-item-title">{title}</div>
      </button>
    )
  }

  // Workspaces Filter Pane
  const filteredWs = scheduleUi.wsShowAll
    ? workspaces
    : workspaces.filter((w) => activeWorkspaceIds.has(w.id))
  const sortedWs = sortWorkspaces(filteredWs, scheduleUi.wsSortKey, scheduleUi.wsSortDir)
  const allChecked = sortedWs.length > 0 && sortedWs.every((w) => visibleWorkspaces[w.id] !== false)

  const swatchTargetWs = swatchOpenFor ? wsById.get(swatchOpenFor) || null : null
  const swatchActiveKey = swatchTargetWs ? resolveWsSwatchKey(swatchTargetWs, wsColorMap) : 'teal'

  return (
    <aside className={`sc-side${collapsed ? ' is-collapsed' : ''}`}>
      <div className="sc-side-inner">
        {/* Mini-Month Section */}
        <div className="sc-mini">
          <div className="sc-mini-head">
            <div className={`sc-mini-title${miniAnimCls ? ` ${miniAnimCls}` : ''}`}>
              <span>{miniLabel.month}</span>
              <span className="sc-mini-year">{miniLabel.year}</span>
            </div>
            <div className="sc-mini-nav">
              <button
                type="button"
                title={t('prevMonth')}
                aria-label={t('prevMonth')}
                onClick={(ev) => {
                  ev.stopPropagation()
                  props.onMiniPrev()
                }}
              >
                {renderIcon('prev', 13)}
              </button>
              <button
                type="button"
                title={t('nextMonth')}
                aria-label={t('nextMonth')}
                onClick={(ev) => {
                  ev.stopPropagation()
                  props.onMiniNext()
                }}
              >
                {renderIcon('next', 13)}
              </button>
            </div>
          </div>
          <div className="sc-mini-dow">
            {monFirstDow.map((lbl, idx) => (
              <span key={idx} className={idx >= 5 ? 'is-wknd' : ''}>
                {lbl}
              </span>
            ))}
          </div>
          <div
            className={`sc-mini-grid${miniAnimCls ? ` ${miniAnimCls}` : ''}`}
            onAnimationEnd={(ev) => {
              if (ev.target === ev.currentTarget) onMiniAnimEnd()
            }}
          >
            {miniCells.map((cell, idx) => {
              const inRange = visibleSet.has(cell.iso)
              const prevIn = idx > 0 && idx % 7 !== 0 && visibleSet.has(miniCells[idx - 1].iso)
              const nextIn =
                idx < miniCells.length - 1 && idx % 7 !== 6 && visibleSet.has(miniCells[idx + 1].iso)
              const isToday = cell.iso === todayIso
              const isFocused = cell.iso === focusedDate
              const cls = ['sc-mini-cell']
              if (!cell.inMonth) cls.push('is-out')
              if (inRange) cls.push('in-range')
              if (inRange && !prevIn && !nextIn) cls.push('range-solo')
              else if (inRange && !prevIn) cls.push('range-start')
              else if (inRange && !nextIn) cls.push('range-end')
              if (isToday) cls.push('is-today')
              if (isFocused) cls.push('is-focused')
              const pips = (monthPips[cell.iso] || []).slice(0, 3)

              return (
                <button
                  key={cell.iso}
                  type="button"
                  className={cls.join(' ')}
                  onClick={(ev) => {
                    ev.stopPropagation()
                    props.onSelectMiniDate(cell.iso)
                  }}
                >
                  <span className="sc-mini-day">{cell.day}</span>
                  <span className="sc-mini-pips">
                    {pips.map((pip) => {
                      const ws = wsById.get(pip.workspaceId)
                      const sw = resolveWsSwatchKey(
                        ws || { id: pip.workspaceId, defaultSwatch: pip.swatch },
                        wsColorMap,
                      )
                      return (
                        <span
                          key={pip.workspaceId}
                          className="sc-mini-pip"
                          style={{ background: `var(--sc-ws-${sw})` }}
                        />
                      )
                    })}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Body: Agenda OR Workspaces Filter */}
        <div className="sc-side-body">
          {sideTab === 'agenda' ? (
            <div ref={agendaScrollRef} className="sc-agenda-scroll" onScroll={props.onAgendaScroll}>
              {agendaDates.map((iso) => {
                const dayBlocks = agendaBlocksByDate.get(iso) || []
                const dayStats = computeDurationStats(dayBlocks)
                const isToday = iso === todayIso
                const isFocused = iso === focusedDate
                const dayCls = ['sc-agenda-day']
                if (isToday) dayCls.push('is-today')
                if (isFocused) dayCls.push('is-focused')

                let items: React.ReactElement[] = []
                if (granularity === 'message') {
                  const flatRows: Array<{
                    block: ScheduleBlock
                    msg: FoldedMessageSegment
                    isMatch: boolean
                  }> = []
                  for (const blk of dayBlocks) {
                    const msgs = blk.messages && blk.messages.length > 0 ? blk.messages : []
                    const matchedMsgs = trimmedQuery
                      ? msgs.filter((m) => matchMessageSegment(m, trimmedQuery))
                      : msgs
                    const listToRender = matchedMsgs.length > 0 ? matchedMsgs : msgs
                    for (const m of listToRender) {
                      flatRows.push({
                        block: blk,
                        msg: m,
                        isMatch: Boolean(trimmedQuery && matchMessageSegment(m, trimmedQuery)),
                      })
                    }
                  }
                  flatRows.sort(
                    (a, b) =>
                      a.msg.startMin - b.msg.startMin || a.msg.seq - b.msg.seq || a.msg.index - b.msg.index,
                  )
                  items = flatRows.map((row) => renderAgendaItem(row.block, row.msg, row.isMatch))
                } else {
                  items = dayBlocks.map((blk) => renderAgendaItem(blk))
                }

                return (
                  <div key={iso} className={dayCls.join(' ')} data-sc-date={iso}>
                    <div className="sc-agenda-head">
                      <div className="sc-agenda-title">
                        <span className="sc-agenda-main">{formatAgendaDayLabel(iso, todayIso, locale)}</span>
                        <span className="sc-agenda-sub">{formatShortMD(iso)}</span>
                      </div>
                      <span className="sc-agenda-dur">
                        {dayStats.netMinutes > 0 ? formatDurationLabel(dayStats.netMinutes, locale) : '—'}
                      </span>
                    </div>
                    {items.length > 0 ? (
                      items
                    ) : (
                      <div className="sc-agenda-empty">
                        {trimmedQuery ? t('agendaNoMatch') : t('agendaEmptyDay')}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="sc-filter-pane" onClick={(ev) => ev.stopPropagation()}>
              <div className="sc-sec">
                <div className="sc-sec-head">
                  <button type="button" className="sc-sec-toggle" onClick={props.onToggleWsSection}>
                    <span className={`sc-sec-chev${scheduleUi.wsSectionCollapsed ? ' is-closed' : ''}`}>
                      ▾
                    </span>
                    <span>
                      {t('filterWorkspaces')} ({sortedWs.length})
                    </span>
                  </button>
                  <div className="sc-sec-actions">
                    <button
                      type="button"
                      className={`sc-micro-btn${scheduleUi.wsShowAll ? ' on' : ''}`}
                      onClick={props.onToggleWsShowAll}
                    >
                      {scheduleUi.wsShowAll ? t('filterShowAll') : t('filterActiveOnly')}
                    </button>
                    <button
                      type="button"
                      className={`sc-micro-btn${sortOpen ? ' on' : ''}`}
                      title={t('filterSort')}
                      onClick={props.onToggleSortOpen}
                    >
                      {renderIcon('sort', 11)}
                    </button>
                    <button
                      type="button"
                      className="sc-link-btn"
                      onClick={() => props.onToggleAllWorkspaces(!allChecked, sortedWs)}
                    >
                      {allChecked ? t('deselectAll') : t('selectAll')}
                    </button>

                    {sortOpen ? (
                      <div className="sc-sort-menu" onClick={(ev) => ev.stopPropagation()}>
                        {(
                          [
                            { key: 'updatedAt', label: t('sortUpdatedAt') },
                            { key: 'createdAt', label: t('sortCreatedAt') },
                            { key: 'name', label: t('sortName') },
                          ] as const
                        ).map((opt) => {
                          const active = scheduleUi.wsSortKey === opt.key
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              className={active ? 'on' : ''}
                              onClick={() => props.onSelectSort(opt.key)}
                            >
                              <span>{opt.label}</span>
                              {active ? <span>{scheduleUi.wsSortDir === 'asc' ? '↑' : '↓'}</span> : null}
                            </button>
                          )
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>

                {scheduleUi.wsSectionCollapsed ? null : (
                  <div className="sc-ws-scroll">
                    {sortedWs.length === 0 ? (
                      <div className="sc-ws-empty">{t('noActiveWorkspaces')}</div>
                    ) : (
                      sortedWs.map((ws) => {
                        const checked = visibleWorkspaces[ws.id] !== false
                        const sw = resolveWsSwatchKey(ws, wsColorMap)
                        const dur = wsDurationById.get(ws.id) || 0
                        return (
                          <div
                            key={ws.id}
                            className={`sc-ws-row${checked ? '' : ' is-unchecked'}`}
                            onClick={() => props.onToggleWorkspace(ws.id)}
                          >
                            <span
                              className={`sc-check${checked ? ' is-checked' : ''}`}
                              style={{ '--sc-chk': `var(--sc-ws-${sw})` } as React.CSSProperties}
                            >
                              {checked ? renderIcon('check', 9) : null}
                            </span>
                            <button
                              type="button"
                              className="sc-swatch-dot"
                              style={{ background: `var(--sc-ws-${sw})` }}
                              title={t('changeSwatchTitle')}
                              onClick={(ev) => {
                                ev.stopPropagation()
                                props.onToggleSwatchFor(ws.id, ev)
                              }}
                            />
                            <span className="sc-ws-name" title={ws.path || ws.name}>
                              {ws.name}
                            </span>
                            <span className="sc-ws-dur">
                              {dur > 0 ? formatDurationLabel(dur, locale) : ''}
                            </span>
                            <button
                              type="button"
                              className="sc-ws-solo"
                              onClick={(ev) => {
                                ev.stopPropagation()
                                props.onSoloWorkspace(ws)
                              }}
                            >
                              {t('soloAction')}
                            </button>
                          </div>
                        )
                      })
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Floating Bottom Dock + Companion Agenda Granularity Button */}
          <div className="sc-dock-wrap">
            <div ref={dockSegRef} className="sc-dock" onClick={(ev) => ev.stopPropagation()}>
              <span ref={dockThumbRef} className="sc-seg-thumb" aria-hidden="true" />
              <button
                type="button"
                className={sideTab === 'agenda' ? 'on' : ''}
                data-sc-side-tab="agenda"
                onClick={() => props.onSetSideTab('agenda')}
              >
                {renderIcon('list', 12)}
                <span>{t('dockAgenda')}</span>
              </button>
              <button
                type="button"
                className={sideTab === 'filter' ? 'on' : ''}
                data-sc-side-tab="filter"
                onClick={() => props.onSetSideTab('filter')}
              >
                {renderIcon('filter', 12)}
                <span>{t('dockFilter')}</span>
              </button>
            </div>
            {sideTab === 'agenda' ? (
              <button
                type="button"
                className={`sc-gran-btn${granularity === 'message' ? ' is-msg' : ''}`}
                title={granularity === 'block' ? t('granularityToMessage') : t('granularityToBlock')}
                aria-label={granularity === 'block' ? t('granularityToMessage') : t('granularityToBlock')}
                aria-pressed={granularity === 'message'}
                onClick={(ev) => {
                  ev.stopPropagation()
                  props.onToggleAgendaGranularity()
                }}
              >
                {renderIcon(granularity === 'message' ? 'messages' : 'blocks', 14)}
              </button>
            ) : null}
          </div>
        </div>

        {/* Hoisted 8-swatch picker outside scroll container so bottom rows never clip */}
        {swatchTargetWs ? (
          <div
            className="sc-swatch-pop"
            style={{ top: `${Math.max(12, Math.round(swatchAnchorTop))}px`, left: '26px' }}
            onClick={(ev) => ev.stopPropagation()}
          >
            <div className="sc-swatch-grid">
              {SCHEDULE_WS_SWATCHES.map((sw) => (
                <button
                  key={sw.key}
                  type="button"
                  className={`sc-swatch-opt${sw.key === swatchActiveKey ? ' on' : ''}`}
                  style={{ background: `var(${sw.cssVar})` }}
                  title={getSwatchLabel(sw.key, locale)}
                  onClick={() => props.onPickWorkspaceSwatch(swatchTargetWs.id, sw.key)}
                >
                  {sw.key === swatchActiveKey ? renderIcon('check', 10) : null}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  )
}
