/**
 * Pure Presentational Time-Block Grid Card (`src/client/ScheduleGridCard.tsx`).
 *
 * Renders either:
 * - Classic 42px square flat card when a block contains 0 or 1 user messages;
 * - A1+ multi-message composite card with chronological `[HH:mm] message` rows
 *   (ZERO colored dots before rows) and click-to-unlock in-card scroll.
 *
 * Zero module-level mutable state.
 */

import React from 'react'
import { createTranslator } from '../shared/i18n'
import {
  formatMinuteHHMM,
  makeFallbackMessage,
  matchMessageSegment,
  resolveBlockLabelPair,
  type RectLike,
} from '../shared/schedule-model'
import type {
  BlockLabelMode,
  FoldedMessageSegment,
  LocaleId,
  PackedScheduleBlock,
  ScheduleBlock,
} from '../shared/types'
import { renderSwapLabel } from './kit'

export interface ScheduleGridCardProps {
  block: PackedScheduleBlock
  locale: LocaleId
  displayStart: number
  displayEnd: number
  topPx: number
  heightPx: number
  leftPct: number
  colW: number
  barCss: string
  bgCss: string
  textCss?: string
  isSelected: boolean
  isSibling: boolean
  selectedMsgIndex: number
  showMessageBadge: boolean
  hideMsgTime?: boolean
  blockLabelMode?: BlockLabelMode
  isScrollOpen: boolean
  trimmedQuery: string
  onOpenBlockDetail: (
    block: ScheduleBlock,
    ev: React.MouseEvent<HTMLElement>,
    overrideRect: RectLike | null,
    msgIndex: number,
  ) => void
  onHoverGroup: (groupKey: string) => void
  onLeaveGroup: (groupKey: string) => void
  onToggleCardScroll: (blockId: string) => void
  onUnlockCardScroll: (blockId: string) => void
  onEnterMsgTooltip: (
    block: ScheduleBlock,
    msg: FoldedMessageSegment,
    ev: React.MouseEvent<HTMLElement>,
  ) => void
  onMoveMsgTooltip: (ev: React.MouseEvent<HTMLElement>) => void
  onClearMsgTooltip: () => void
}

export function ScheduleGridCard(props: ScheduleGridCardProps): React.ReactElement {
  const {
    block: b,
    locale,
    displayStart,
    displayEnd,
    topPx,
    heightPx,
    leftPct,
    colW,
    barCss,
    bgCss,
    textCss,
    isSelected,
    isSibling,
    selectedMsgIndex,
    showMessageBadge,
    hideMsgTime = false,
    blockLabelMode = 'session',
    isScrollOpen,
    trimmedQuery,
  } = props

  const t = createTranslator(locale)
  const msgs = b.messages || []
  const isMulti = msgs.length >= 2

  const cardCls = ['sc-ev']
  if (isSelected) cardCls.push('is-selected')
  if (isSibling) cardCls.push('is-sibling')
  if (b.isLive) cardCls.push('is-live')

  const cardStyle = {
    top: `${topPx}px`,
    height: `${heightPx}px`,
    left: `calc(${leftPct}% + 0.5px)`,
    width: `calc(${colW}% - 1px)`,
    '--sc-ev-bar': barCss,
    '--sc-ev-bg': bgCss,
  } as React.CSSProperties

  const fullBlock: ScheduleBlock = { ...b, startMin: displayStart, endMin: displayEnd }

  const wsTextCss = textCss || barCss
  const labelPair = resolveBlockLabelPair(b, blockLabelMode)

  // 1 user message -> classic crisp 42px flat editorial card
  if (!isMulti) {
    const singleMsg = msgs[0] || makeFallbackMessage(fullBlock)
    return (
      <div
        className={cardCls.join(' ')}
        style={cardStyle}
        onClick={(ev) => {
          ev.stopPropagation()
          props.onClearMsgTooltip()
          props.onOpenBlockDetail(fullBlock, ev, null, 1)
        }}
        onMouseEnter={(ev) => {
          props.onEnterMsgTooltip(fullBlock, singleMsg, ev)
          if (b.partTotal > 1) props.onHoverGroup(b.groupKey)
        }}
        onMouseMove={props.onMoveMsgTooltip}
        onMouseLeave={() => {
          props.onClearMsgTooltip()
          if (b.partTotal > 1) props.onLeaveGroup(b.groupKey)
        }}
      >
        <div className="sc-ev-top">
          <div className="sc-ev-meta">
            {b.isLive ? <span className="sc-live-dot" /> : null}
            <span className="sc-ev-time">
              {formatMinuteHHMM(displayStart)}
              <span className="sc-ev-time-end">–{formatMinuteHHMM(displayEnd)}</span>
            </span>
            {renderSwapLabel(labelPair, 'sc-ev-ws', { color: wsTextCss })}
          </div>
          {b.partTotal > 1 ? (
            <div className="sc-ev-badges">
              <span className="sc-ev-pill">
                {b.partIdx}/{b.partTotal}
              </span>
            </div>
          ) : null}
        </div>
        <div className="sc-ev-title">{b.title}</div>
        {heightPx >= 64 && b.snippet ? <div className="sc-ev-snippet">{b.snippet}</div> : null}
      </div>
    )
  }

  // >= 2 user messages -> A1+ composite multi-message card (ZERO colored dots before rows)
  const availPx = Math.max(0, heightPx - 22)
  const maxRows = Math.max(1, Math.floor(availPx / 19))
  const isShortMulti = maxRows === 1

  const renderMessageRow = (msg: FoldedMessageSegment, inlineMoreCount = 0) => {
    const isRowActive = isSelected && selectedMsgIndex === msg.index
    const isSearchMatch = Boolean(trimmedQuery && matchMessageSegment(msg, trimmedQuery))
    const rowCls = ['sc-msg-row']
    if (isRowActive) rowCls.push('is-active')
    if (isSearchMatch) rowCls.push('is-match')
    const schedTag = msg.isScheduled
      ? msg.triggerKind === 'webhook'
        ? t('scheduledWebhookTag')
        : t('scheduledCronTag')
      : ''

    return (
      <div
        key={`${b.id}-m-${msg.index}`}
        className={rowCls.join(' ')}
        onMouseEnter={(ev) => {
          props.onEnterMsgTooltip(b, msg, ev)
          if (b.partTotal > 1) props.onHoverGroup(b.groupKey)
        }}
        onMouseMove={props.onMoveMsgTooltip}
        onMouseLeave={() => {
          props.onClearMsgTooltip()
          if (b.partTotal > 1) props.onLeaveGroup(b.groupKey)
        }}
        onClick={(ev) => {
          ev.stopPropagation()
          props.onClearMsgTooltip()
          const outer = ev.currentTarget.closest('.sc-ev')
          const oR = outer ? outer.getBoundingClientRect() : ev.currentTarget.getBoundingClientRect()
          const rR = ev.currentTarget.getBoundingClientRect()
          props.onOpenBlockDetail(
            fullBlock,
            ev,
            { left: oR.left, right: oR.right, top: rR.top, bottom: rR.bottom },
            msg.index,
          )
        }}
      >
        {hideMsgTime ? null : <span className="sc-msg-time">{formatMinuteHHMM(msg.startMin)}</span>}
        {schedTag ? <span className="sc-msg-sched-tag">{schedTag}</span> : null}
        <span className="sc-msg-text">{msg.userPreview || b.title}</span>
        {inlineMoreCount > 0 ? (
          <button
            type="button"
            className="sc-msg-inline-more"
            title={t('moreMessagesShortTitle', { count: inlineMoreCount })}
            onMouseEnter={(ev) => {
              ev.stopPropagation()
              props.onClearMsgTooltip()
            }}
            onClick={(ev) => {
              ev.stopPropagation()
              props.onUnlockCardScroll(b.id)
            }}
          >
            +{inlineMoreCount}
          </button>
        ) : null}
      </div>
    )
  }

  let bodyRows: React.ReactElement[] = []
  if (isScrollOpen) {
    bodyRows = msgs.map((m) => renderMessageRow(m, 0))
  } else if (isShortMulti) {
    bodyRows = [renderMessageRow(msgs[0], msgs.length - 1)]
  } else {
    const needMore = msgs.length > maxRows
    const showCount = needMore ? Math.max(1, maxRows - 1) : msgs.length
    bodyRows = msgs.slice(0, showCount).map((m) => renderMessageRow(m, 0))
    if (needMore) {
      const rest = msgs.length - showCount
      bodyRows.push(
        <button
          key={`${b.id}-more`}
          type="button"
          className="sc-msg-more"
          title={t('unlockCardScrollTitle', { count: msgs.length })}
          onClick={(ev) => {
            ev.stopPropagation()
            props.onUnlockCardScroll(b.id)
          }}
        >
          {t('moreMessagesTall', { count: rest })}
        </button>,
      )
    }
  }

  return (
    <div
      className={cardCls.join(' ')}
      style={cardStyle}
      onClick={(ev) => {
        ev.stopPropagation()
        props.onOpenBlockDetail(fullBlock, ev, null, 1)
      }}
    >
      <div className="sc-ev-top">
        <div className="sc-ev-meta">
          {b.isLive ? <span className="sc-live-dot" /> : null}
          <span className="sc-ev-time">
            {formatMinuteHHMM(displayStart)}
            <span className="sc-ev-time-end">–{formatMinuteHHMM(displayEnd)}</span>
          </span>
          {renderSwapLabel(labelPair, 'sc-ev-ws', { color: wsTextCss })}
        </div>
        {b.partTotal > 1 || showMessageBadge || isScrollOpen ? (
          <div className="sc-ev-badges">
            {b.partTotal > 1 ? (
              <span className="sc-ev-pill">
                {b.partIdx}/{b.partTotal}
              </span>
            ) : null}
            {showMessageBadge || isScrollOpen ? (
              <button
                type="button"
                className={`sc-ev-pill sc-ev-count-pill${isScrollOpen ? ' is-scroll-on' : ''}`}
                title={
                  isScrollOpen ? t('lockCardScrollTitle') : t('unlockCardScrollTitle', { count: msgs.length })
                }
                onClick={(ev) => {
                  ev.stopPropagation()
                  props.onToggleCardScroll(b.id)
                }}
              >
                {isScrollOpen
                  ? t('msgCountScrollOn', { count: msgs.length })
                  : t('msgCountUnit', { count: msgs.length })}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={`sc-msg-list${isScrollOpen ? ' is-scroll' : ''}`} onScroll={props.onClearMsgTooltip}>
        {bodyRows}
      </div>
    </div>
  )
}
