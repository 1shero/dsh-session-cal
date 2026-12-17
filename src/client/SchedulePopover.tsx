/**
 * Directional Non-Occluding Detail Popover (`src/client/SchedulePopover.tsx`):
 * - ~392px width, NO close `×` button (auto-closes on grid scroll / agenda change / Esc / click-away);
 * - Direct-DOM drag via header grabber (zero React `setState` per mousemove — Pitfall #17;
 *   guards against button drag starts — Pitfall #4);
 * - Displays all folded Stage 0 user-message rows (`#1`, `#2`, ...), auto-scrolling and
 *   highlighting the clicked `#N` row;
 * - Clickable touched-file chips: left-click previews in DSH native right sidebar (with
 *   automatic OS fallback), inline mini-buttons for OS open & copy path, plus right-click menu;
 * - Primary CTA ("Open in Chat") + Archive/Unarchive toggle.
 *
 * Zero module-level mutable state.
 */

import React from 'react'
import { createTranslator } from '../shared/i18n'
import {
  formatDurationLabel,
  formatMinuteHHMM,
  formatWeekday,
  resolveWsColorCss,
  type PopoverPosition,
} from '../shared/schedule-model'
import type {
  LocaleId,
  ScheduleBlock,
  ScheduleDetailResponse,
  ScheduleDetailTurn,
  ScheduleWorkspaceInfo,
  ThemeMode,
  WsColorValue,
} from '../shared/types'
import { resolveAbsoluteFilePath } from './host-nav'
import { renderIcon } from './kit'

export interface SchedulePopoverProps {
  locale: LocaleId
  block: ScheduleBlock | null
  pos: PopoverPosition | null
  dragged: boolean
  highlightMsgIndex: number
  detail: ScheduleDetailResponse | null
  detailLoading: boolean
  detailError: string
  workspace?: ScheduleWorkspaceInfo | null
  wsColorMap: Readonly<Record<string, WsColorValue>>
  theme: ThemeMode
  popRef: React.RefObject<HTMLDivElement | null>
  onStartDrag: (ev: React.PointerEvent<HTMLDivElement>) => void
  onOpenChat: (block: ScheduleBlock) => void
  onArchiveSession: (sessionId: string) => void
  onUnarchiveSession: (sessionId: string) => void
  onPreviewFile: (block: ScheduleBlock, filePath: string) => void
  onOpenFileOs: (block: ScheduleBlock, filePath: string) => void
}

function fileBaseName(fp: string): string {
  const parts = String(fp || '').split(/[\\/]/)
  return parts[parts.length - 1] || fp
}

function formatTsHHMM(ts: number): string {
  if (!ts || ts <= 0) return ''
  const d = new Date(ts)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function SchedulePopover(props: SchedulePopoverProps): React.ReactElement | null {
  const {
    locale,
    block,
    pos,
    dragged,
    highlightMsgIndex,
    detail,
    detailLoading,
    detailError,
    workspace,
    wsColorMap,
    theme,
    popRef,
  } = props

  const t = React.useMemo(() => createTranslator(locale), [locale])
  const bodyRef = React.useRef<HTMLDivElement | null>(null)
  const [copiedFile, setCopiedFile] = React.useState('')
  const [ctxMenu, setCtxMenu] = React.useState<{ file: string; x: number; y: number } | null>(null)

  // Auto-scroll to highlighted `#N` user message when opening from a message row
  React.useEffect(() => {
    if (!block || highlightMsgIndex <= 0) return
    const body = bodyRef.current
    if (!body) return
    const target = body.querySelector(`[data-sc-turn-idx="${highlightMsgIndex}"]`) as HTMLElement | null
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [block?.id, highlightMsgIndex, detail?.turns?.length])

  // Close file context menu on outside click or Escape (capture-phase so Escape closes ONLY ctxMenu, not popover)
  React.useEffect(() => {
    setCtxMenu(null)
  }, [block?.id])

  React.useEffect(() => {
    if (!ctxMenu) return undefined
    const close = () => setCtxMenu(null)
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        ev.stopImmediatePropagation()
        setCtxMenu(null)
      }
    }
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [ctxMenu])

  if (!block || !pos) return null

  const color = resolveWsColorCss(
    workspace || { id: block.workspaceId, path: block.workspacePath },
    wsColorMap,
    theme,
  )
  const isArchived = detail?.session ? detail.session.archived : block.archived
  const displayStart = block.startMin
  const displayEnd = block.endMin

  // Use rich Host detail turns when loaded; fall back immediately to Stage 0 block messages
  const turns: ScheduleDetailTurn[] =
    detail?.turns && detail.turns.length > 0
      ? detail.turns
      : (block.messages || []).map((m) => ({
          index: m.index,
          turn: m.turn,
          endTurn: m.endTurn,
          turnSpan: m.turnSpan,
          seq: m.seq,
          startSeq: m.startSeq,
          endSeq: m.endSeq,
          ts: m.startTs,
          endTs: m.endTs,
          triggerKind: m.triggerKind,
          isScheduled: m.isScheduled,
          isFallback: m.isFallback,
          userText: m.userPreview,
          replyPreview: m.replyPreview,
          files: m.files,
          fileCount: m.fileCount,
          foldedCount: m.foldedCount,
          foldedKinds: m.foldedKinds,
          isInFlight: m.isInFlight,
        }))

  const files = detail?.files && detail.files.length > 0 ? detail.files : block.files || []

  const copyFilePath = (fp: string) => {
    const abs = resolveAbsoluteFilePath(fp, block.workspacePath)
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      navigator.clipboard.writeText(abs).catch(() => {})
    }
    setCopiedFile(fp)
    setTimeout(() => {
      setCopiedFile((cur) => (cur === fp ? '' : cur))
    }, 1500)
  }

  const popCls = ['sc-pop']
  if (!dragged && pos.placement === 'right') popCls.push('is-right')
  if (!dragged && pos.placement === 'left') popCls.push('is-left')

  return (
    <div
      ref={popRef}
      className={popCls.join(' ')}
      style={
        {
          left: `${pos.left}px`,
          top: `${pos.top}px`,
          width: `${pos.width}px`,
          maxHeight: `${pos.maxHeight}px`,
          '--sc-pop-bar': color.barCss,
          '--sc-pop-text': color.textCss,
        } as React.CSSProperties
      }
      onClick={(ev) => ev.stopPropagation()}
    >
      {!dragged && (pos.placement === 'right' || pos.placement === 'left') ? (
        <span className="sc-pop-caret" style={{ top: `${pos.caretTop}px` }} aria-hidden="true" />
      ) : null}

      {/* Draggable Header (NO close ×) */}
      <div className="sc-pop-head" title={t('popoverDraggingHint')} onPointerDown={props.onStartDrag}>
        <div className="sc-pop-head-top">
          <div className="sc-pop-ws-pill">
            <span className="sc-pop-ws-dot" />
            <span>{block.workspaceName}</span>
          </div>
          <div className="sc-pop-badges">
            {block.isLive ? <span className="sc-badge is-live">{t('liveBadge')}</span> : null}
            {isArchived ? <span className="sc-badge">{t('archivedBadge')}</span> : null}
            {block.isSidechat ? <span className="sc-badge">{t('sidechatBadge')}</span> : null}
            {block.isSubagent ? <span className="sc-badge">{t('subagentBadge')}</span> : null}
            {block.isInternal ? <span className="sc-badge">{t('internalBadge')}</span> : null}
            {block.sharedForkCount > 0 ? (
              <span
                className="sc-badge is-warn"
                title={t('forkSharedTitle', { count: block.sharedForkCount })}
              >
                {t('forkSharedBadge', { count: block.sharedForkCount })}
              </span>
            ) : null}
          </div>
        </div>
        <div className="sc-pop-title">{block.sessionTitle || block.title}</div>
        <div className="sc-pop-meta">
          {block.date} {formatWeekday(block.date, locale)} · {formatMinuteHHMM(displayStart)}–
          {formatMinuteHHMM(displayEnd)} ({formatDurationLabel(block.durationMin, locale)}) ·{' '}
          {t('turnCountUnit', { count: block.turnCount })}
        </div>
      </div>

      {/* Scrollable Body: User Messages + Touched Files */}
      <div ref={bodyRef} className="sc-pop-body">
        <div>
          <div className="sc-pop-sec-label">{t('popoverMessagesHeader', { count: turns.length })}</div>
          {detailLoading && turns.length === 0 ? (
            <div className="sc-settings-desc">{t('popoverLoading')}</div>
          ) : detailError && turns.length === 0 ? (
            <div className="sc-err-bar">{detailError}</div>
          ) : turns.length === 0 ? (
            <div className="sc-settings-desc">{t('popoverNoMessages')}</div>
          ) : (
            <div className="sc-pop-turns">
              {turns.map((turn) => {
                const isHl = highlightMsgIndex > 0 && turn.index === highlightMsgIndex
                const schedTag = turn.isScheduled
                  ? turn.triggerKind === 'webhook'
                    ? t('scheduledWebhookTag')
                    : t('scheduledCronTag')
                  : ''
                return (
                  <div
                    key={`${turn.index}-${turn.seq}`}
                    data-sc-turn-idx={turn.index}
                    className={`sc-pop-turn${isHl ? ' is-highlighted' : ''}`}
                  >
                    <div className="sc-pop-turn-head">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span className="sc-pop-turn-idx">#{turn.index}</span>
                        <span>{formatTsHHMM(turn.ts)}</span>
                        {schedTag ? <span className="sc-msg-sched-tag">{schedTag}</span> : null}
                      </span>
                      {turn.foldedCount > 0 ? (
                        <span
                          className="sc-badge"
                          title={t('foldedWakeupTooltip', { count: turn.foldedCount })}
                        >
                          {t('foldedWakeupBadge', { count: turn.foldedCount })}
                        </span>
                      ) : null}
                    </div>
                    <div className="sc-pop-turn-user">{turn.userText || block.sessionTitle}</div>
                    {turn.replyPreview ? <div className="sc-pop-turn-reply">{turn.replyPreview}</div> : null}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {files.length > 0 ? (
          <div>
            <div className="sc-pop-sec-label">{t('popoverFilesHeader', { count: files.length })}</div>
            <div className="sc-file-chips">
              {files.map((fp) => {
                const isCopied = copiedFile === fp
                return (
                  <div
                    key={fp}
                    className="sc-file-chip"
                    onContextMenu={(ev) => {
                      ev.preventDefault()
                      ev.stopPropagation()
                      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
                      const vh = typeof window !== 'undefined' ? window.innerHeight : 800
                      const x = Math.max(8, Math.min(vw - 204, ev.clientX))
                      const y = Math.max(8, Math.min(vh - 132, ev.clientY))
                      setCtxMenu({ file: fp, x, y })
                    }}
                  >
                    <button
                      type="button"
                      className="sc-file-chip-main"
                      title={`${fp}\n${t('fileOpenSidebarTitle')}`}
                      onClick={() => props.onPreviewFile(block, fp)}
                    >
                      {renderIcon('file', 12)}
                      <span>{fileBaseName(fp)}</span>
                    </button>
                    <button
                      type="button"
                      className="sc-file-chip-act"
                      title={t('fileOpenOsTitle')}
                      aria-label={t('fileOpenOsTitle')}
                      onClick={() => props.onOpenFileOs(block, fp)}
                    >
                      {renderIcon('external', 11)}
                    </button>
                    <button
                      type="button"
                      className="sc-file-chip-act"
                      title={isCopied ? t('fileCopiedToast') : t('fileCopyPathTitle')}
                      aria-label={t('fileCopyPathTitle')}
                      onClick={() => copyFilePath(fp)}
                    >
                      {renderIcon(isCopied ? 'check' : 'copy', 11)}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer Actions */}
      <div className="sc-pop-foot">
        <button type="button" className="sc-btn sc-btn-primary" onClick={() => props.onOpenChat(block)}>
          {renderIcon('external', 13)}
          <span>{t('popoverOpenChat')}</span>
        </button>
        <button
          type="button"
          className="sc-btn"
          onClick={() =>
            isArchived ? props.onUnarchiveSession(block.sessionId) : props.onArchiveSession(block.sessionId)
          }
        >
          {renderIcon(isArchived ? 'unarchive' : 'archive', 13)}
          <span>{isArchived ? t('popoverUnarchive') : t('popoverArchive')}</span>
        </button>
      </div>

      {/* Right-click context menu for touched file chips */}
      {ctxMenu ? (
        <div
          className="sc-ctx-menu"
          style={{ left: `${ctxMenu.x}px`, top: `${ctxMenu.y}px` }}
          onPointerDown={(ev) => ev.stopPropagation()}
          onClick={(ev) => ev.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              const f = ctxMenu.file
              setCtxMenu(null)
              props.onPreviewFile(block, f)
            }}
          >
            {renderIcon('file', 13)}
            <span>{t('fileMenuPreview')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const f = ctxMenu.file
              setCtxMenu(null)
              props.onOpenFileOs(block, f)
            }}
          >
            {renderIcon('external', 13)}
            <span>{t('fileMenuOpenOs')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const f = ctxMenu.file
              setCtxMenu(null)
              copyFilePath(f)
            }}
          >
            {renderIcon('copy', 13)}
            <span>{t('fileMenuCopyPath')}</span>
          </button>
        </div>
      ) : null}
    </div>
  )
}
