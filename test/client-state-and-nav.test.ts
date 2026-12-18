import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  buildDshSessionFileUri,
  canCloseSchedulePanel,
  closeSchedulePanelInHost,
  openFileInDshSidebarPreview,
  resolveAbsoluteFilePath,
} from '../src/client/host-nav'
import clientPlugin from '../src/client/index'
import { ScheduleGridCard, type ScheduleGridCardProps } from '../src/client/ScheduleGridCard'
import { ScheduleTransposedView, getEffectiveTableWidth } from '../src/client/ScheduleTransposedView'
import {
  TP_FLIP_MAX_ITEMS,
  TP_STICKY_HEAD_HEIGHT_PX,
  clampFlipDelta,
  computeMaxGlide,
  computePrePaintScrollTop,
  computeVeilGeometry,
  playTransposedMotion,
  type TransposedMotionSnapshot,
} from '../src/client/transposed-motion'
import {
  DEFAULT_SCHEDULE_UI,
  DEFAULT_TRANSPOSED_TABLE_WIDTH,
  MAX_TRANSPOSED_TABLE_WIDTH,
  MIN_TRANSPOSED_TABLE_WIDTH,
  SESSION_CAL_UI_KEY,
  loadScheduleUi,
  sanitizeScheduleUi,
  saveScheduleUi,
} from '../src/client/state'
import { SESSION_CAL_CSS } from '../src/client/styles'
import { MESSAGES, SWATCH_LABELS } from '../src/shared/i18n'
import { SCHEDULE_WS_SWATCH_KEYS } from '../src/shared/schedule-engine'
import type { FoldedMessageSegment, PackedScheduleBlock } from '../src/shared/types'

describe('client state persistence', () => {
  it('sanitizes and persists UI preferences under dsh.session-cal.ui.v1', () => {
    const bag = new Map<string, string>()
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v)
      },
    }

    expect(loadScheduleUi(storage)).toEqual(DEFAULT_SCHEDULE_UI)

    const saved = saveScheduleUi(storage, {
      ...DEFAULT_SCHEDULE_UI,
      span: 'week',
      gapMinutes: 60,
      agendaGranularity: 'message',
      wsColorMap: {
        ws1: 'indigo',
        ws2: 'invalid' as unknown as 'teal',
        ws3: 'coral',
        ws4: '#38BDF8',
        ws5: '#f80',
        ws6: '#12345' as unknown as 'teal',
      },
      hiddenWorkspaceIds: ['ws-a', 'ws-a', ''],
    })
    expect(saved.span).toBe('week')
    expect(saved.gapMinutes).toBe(60)
    expect(saved.agendaGranularity).toBe('message')
    expect(saved.wsColorMap).toEqual({
      ws1: 'indigo',
      ws3: 'coral',
      ws4: '#38bdf8',
      ws5: '#ff8800',
    })
    expect(saved.hiddenWorkspaceIds).toEqual(['ws-a'])
    expect(bag.has(SESSION_CAL_UI_KEY)).toBe(true)

    const reloaded = loadScheduleUi(storage)
    expect(reloaded).toEqual(saved)

    expect(sanitizeScheduleUi({ span: 'bad', gapMinutes: 99, agendaGranularity: 'bad' })).toMatchObject({
      span: '3day',
      gapMinutes: 30,
      agendaGranularity: 'block',
      showMessageBadge: true,
      hideWeekMsgTime: true,
      includeInternal: null,
    })
    expect(sanitizeScheduleUi({ includeInternal: true }).includeInternal).toBe(true)
    expect(sanitizeScheduleUi({ includeInternal: false }).includeInternal).toBe(false)
  })

  it('defaults showMessageBadge to true, upgrades legacy showTurnBadge:false storage, and persists explicit false', () => {
    const bag = new Map<string, string>()
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v)
      },
    }

    expect(DEFAULT_SCHEDULE_UI.showMessageBadge).toBe(true)
    expect('showTurnBadge' in DEFAULT_SCHEDULE_UI).toBe(false)

    // Legacy user storage containing old default `showTurnBadge: false` smoothly upgrades to true
    bag.set(SESSION_CAL_UI_KEY, JSON.stringify({ span: 'week', showTurnBadge: false }))
    const migrated = loadScheduleUi(storage)
    expect(migrated.span).toBe('week')
    expect(migrated.showMessageBadge).toBe(true)
    expect('showTurnBadge' in migrated).toBe(false)

    // Explicit false persists across save/load
    const savedOff = saveScheduleUi(storage, { ...migrated, showMessageBadge: false })
    expect(savedOff.showMessageBadge).toBe(false)
    expect(loadScheduleUi(storage).showMessageBadge).toBe(false)
    expect(JSON.parse(bag.get(SESSION_CAL_UI_KEY) || '{}')).not.toHaveProperty('showTurnBadge')
  })

  it('exposes aligned bilingual message-count badge option copy while keeping compact EN count units and popover turn unit', () => {
    expect(MESSAGES.zh.optShowMessageBadge).toBe('卡片显示消息条数徽章')
    expect(MESSAGES.en.optShowMessageBadge).toBe('Show message count badge')
    expect('optShowTurnBadge' in MESSAGES.zh).toBe(false)
    expect('optShowTurnBadge' in MESSAGES.en).toBe(false)
    expect(MESSAGES.en.msgCountUnit).toBe('{count}')
    expect(MESSAGES.en.msgCountScrollOn).toBe('{count} ↕')
    expect(MESSAGES.zh.turnCountUnit).toBe('{count}轮')
  })

  it('defaults hideWeekMsgTime to true, upgrades existing storage without the key, and persists explicit false', () => {
    const bag = new Map<string, string>()
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v)
      },
    }

    expect(DEFAULT_SCHEDULE_UI.hideWeekMsgTime).toBe(true)

    bag.set(SESSION_CAL_UI_KEY, JSON.stringify({ span: 'week' }))
    const migrated = loadScheduleUi(storage)
    expect(migrated.hideWeekMsgTime).toBe(true)

    const savedOff = saveScheduleUi(storage, { ...migrated, hideWeekMsgTime: false })
    expect(savedOff.hideWeekMsgTime).toBe(false)
    expect(loadScheduleUi(storage).hideWeekMsgTime).toBe(false)

    expect(MESSAGES.zh.optHideWeekMsgTime).toBe('周视图隐藏消息时间')
    expect(MESSAGES.en.optHideWeekMsgTime).toBe('Hide message times in Week view')
  })

  it('scopes slide animation classes under .sc-root with distinct A/B keyframes, keeps .sc-pop caret unclipped, and pins toolbar view switcher in CSS grid', () => {
    expect(SESSION_CAL_CSS).not.toMatch(/^\.is-slide-/m)
    expect(SESSION_CAL_CSS).toContain('.sc-root .sc-slide-next-a')
    expect(SESSION_CAL_CSS).toContain('@keyframes scSlideNextA')
    expect(SESSION_CAL_CSS).toContain('@keyframes scSlideNextB')
    expect(SESSION_CAL_CSS).toMatch(/\.sc-pop\s*\{[^}]*overflow:\s*visible/)
    expect(SESSION_CAL_CSS).toMatch(
      /\.sc-bar\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s+auto\s+minmax\(0,\s*1fr\)/,
    )
    expect(SESSION_CAL_CSS).toContain('@container scmain (max-width: 900px)')
    // Transposed view & weekday filter styles stay strictly .sc-* prefixed (zero unprefixed .p1-*)
    expect(SESSION_CAL_CSS).not.toMatch(/^\.p1-/m)
    expect(SESSION_CAL_CSS).toContain('.sc-tp-scroll')
    expect(SESSION_CAL_CSS).toContain('.sc-dow-grid')
    expect(SESSION_CAL_CSS).toContain('.sc-day-temp-row')
    expect(SESSION_CAL_CSS).toContain('.sc-temp-tag')
    expect(SESSION_CAL_CSS).toContain('.sc-scrub-tip')
  })

  it('sanitizes hiddenWeekdays (max 6 / min 1 visible), layoutMode, and transposedTableWidth cleanly', () => {
    expect(DEFAULT_SCHEDULE_UI.layoutMode).toBe('vertical')
    expect(DEFAULT_SCHEDULE_UI.transposedTableWidth).toBe(DEFAULT_TRANSPOSED_TABLE_WIDTH)
    expect(DEFAULT_SCHEDULE_UI.hiddenWeekdays).toEqual([])

    const sanitized = sanitizeScheduleUi({
      layoutMode: 'transposed',
      transposedTableWidth: 999,
      hiddenWeekdays: [6, 0, 6, -1, 7, 2.5, 'bad'],
    })
    expect(sanitized.layoutMode).toBe('transposed')
    expect(sanitized.transposedTableWidth).toBe(MAX_TRANSPOSED_TABLE_WIDTH)
    expect(sanitized.hiddenWeekdays).toEqual([0, 6])

    // Clamps low width and invalid layoutMode
    const low = sanitizeScheduleUi({ layoutMode: 'invalid', transposedTableWidth: 100 })
    expect(low.layoutMode).toBe('vertical')
    expect(low.transposedTableWidth).toBe(MIN_TRANSPOSED_TABLE_WIDTH)

    // Attempting to hide all 7 weekdays caps at 6 so at least 1 weekday always remains visible
    const allSeven = sanitizeScheduleUi({ hiddenWeekdays: [1, 2, 3, 4, 5, 6, 0] })
    expect(allSeven.hiddenWeekdays).toHaveLength(6)

    // Legacy storage without new keys upgrades smoothly to defaults
    const bag = new Map<string, string>()
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v)
      },
    }
    bag.set(SESSION_CAL_UI_KEY, JSON.stringify({ span: 'week' }))
    const loaded = loadScheduleUi(storage)
    expect(loaded.layoutMode).toBe('vertical')
    expect(loaded.transposedTableWidth).toBe(DEFAULT_TRANSPOSED_TABLE_WIDTH)
    expect(loaded.hiddenWeekdays).toEqual([])
  })
})

describe('client host navigation & sidebarRight file preview', () => {
  it('builds clean dsh-resource session URIs and resolves relative paths', () => {
    expect(buildDshSessionFileUri('sess-1', 'D:\\proj\\src\\a b.ts', 'D:\\proj')).toBe(
      'dsh-resource://file/session/sess-1/src/a%20b.ts',
    )
    expect(buildDshSessionFileUri('sess-1', 'src/index.ts', 'D:\\proj')).toBe(
      'dsh-resource://file/session/sess-1/src/index.ts',
    )
    expect(resolveAbsoluteFilePath('src/index.ts', 'D:\\proj')).toBe('D:\\proj\\src\\index.ts')
    expect(resolveAbsoluteFilePath('D:\\other\\x.ts', 'D:\\proj')).toBe('D:\\other\\x.ts')
  })

  it('switches session, waits for sidebarRight.mounted, and calls sidebarRight.openResource', async () => {
    let currentMounted = 'other-session'
    let listener: (() => void) | null = null
    const openSession = vi.fn(() => {
      setTimeout(() => {
        currentMounted = 'sess-42'
        if (listener) listener()
      }, 15)
    })
    const openResource = vi.fn()
    const fallbackOpenPath = vi.fn(async () => {})

    const ctx = {
      get: (name: string) => {
        if (name === 'uiWorkspace') return { openSession }
        if (name === 'sidebarRight') {
          return {
            mounted: {
              getSnapshot: () => currentMounted,
              subscribe: (cb: () => void) => {
                listener = cb
                return () => {
                  listener = null
                }
              },
            },
            openResource,
          }
        }
        return null
      },
    }

    const res = await openFileInDshSidebarPreview(ctx, {
      sessionId: 'sess-42',
      filePath: 'src/client/ScheduleView.tsx',
      workspacePath: 'D:\\dsh-session-cal',
      fallbackOpenPath,
    })

    expect(res).toEqual({ ok: true, via: 'sidebarRight' })
    expect(openSession).toHaveBeenCalledWith('sess-42')
    expect(openResource).toHaveBeenCalledWith(
      'dsh-resource://file/session/sess-42/src/client/ScheduleView.tsx',
    )
    expect(fallbackOpenPath).not.toHaveBeenCalled()
  })

  it('falls back to Host openPath when sidebarRight is unavailable', async () => {
    const fallbackOpenPath = vi.fn(async () => {})
    const ctx = { get: () => null }
    const res = await openFileInDshSidebarPreview(ctx, {
      sessionId: 'sess-1',
      filePath: 'README.md',
      workspacePath: 'D:\\dsh-session-cal',
      fallbackOpenPath,
    })
    expect(res).toEqual({ ok: true, via: 'hostOpenPath' })
    expect(fallbackOpenPath).toHaveBeenCalledWith('D:\\dsh-session-cal\\README.md')
  })

  it('closes schedule panel back to Conversation via layout.selectPanel(null) on DSH 0.3.0+ and falls back to "conversation" on DSH 0.2.2', () => {
    expect(canCloseSchedulePanel({ get: () => null })).toBe(false)
    expect(closeSchedulePanelInHost({ get: () => null })).toBe(false)

    // DSH 0.3.0+: selectPanel(null) switches activePanelId to null while preserving active Session
    let activePanel: string | null = 'session-cal'
    const selectPanel030 = vi.fn((id: string | null) => {
      activePanel = id
    })
    const ctx030 = {
      get: (name: string) =>
        name === 'layout'
          ? {
              selectPanel: selectPanel030,
              panelInfo: { getSnapshot: () => ({ activePanelId: activePanel }) },
            }
          : null,
    }
    expect(canCloseSchedulePanel(ctx030)).toBe(true)
    expect(closeSchedulePanelInHost(ctx030)).toBe(true)
    expect(selectPanel030).toHaveBeenCalledTimes(1)
    expect(selectPanel030).toHaveBeenCalledWith(null)
    expect(activePanel).toBeNull()

    // DSH 0.2.2 throwing on null: falls back to selectPanel('conversation')
    const selectPanel022Throw = vi.fn((id: string | null) => {
      if (id === null) throw new Error('null unsupported')
    })
    const ctx022Throw = {
      get: (name: string) => (name === 'layout' ? { selectPanel: selectPanel022Throw } : null),
    }
    expect(closeSchedulePanelInHost(ctx022Throw)).toBe(true)
    expect(selectPanel022Throw).toHaveBeenNthCalledWith(1, null)
    expect(selectPanel022Throw).toHaveBeenNthCalledWith(2, 'conversation')

    // DSH 0.2.2 silently ignoring null: detects activePanelId still 'session-cal' and retries 'conversation'
    let legacyPanel: string | null = 'session-cal'
    const selectPanel022Silent = vi.fn((id: string | null) => {
      if (id !== null) legacyPanel = id
    })
    const ctx022Silent = {
      get: (name: string) =>
        name === 'layout'
          ? {
              selectPanel: selectPanel022Silent,
              panelInfo: { getSnapshot: () => ({ activePanelId: legacyPanel }) },
            }
          : null,
    }
    expect(closeSchedulePanelInHost(ctx022Silent)).toBe(true)
    expect(selectPanel022Silent).toHaveBeenNthCalledWith(1, null)
    expect(selectPanel022Silent).toHaveBeenNthCalledWith(2, 'conversation')
    expect(legacyPanel).toBe('conversation')
  })
})

describe('client plugin registration contract', () => {
  it('declares inject as strict string array ["slots"] and registers main, panellist, and settings.section (Pitfall #10)', () => {
    expect(clientPlugin.inject).toEqual(['slots'])
    const registered: Record<string, unknown>[] = []
    const ctx = {
      slots: {
        inject: (_name: string, fn: () => void) => fn(),
        register: (meta: Record<string, unknown>) => {
          registered.push(meta)
          return () => {}
        },
      },
      effect: (fn: () => void) => fn(),
      get: () => null,
    }

    clientPlugin.apply(ctx as unknown as Parameters<typeof clientPlugin.apply>[0])
    expect(registered.find((m) => m.name === 'main' && m.key === 'session-cal')).toBeTruthy()
    expect(registered.find((m) => m.name === 'sidebar.panellist' && m.id === 'session-cal')).toBeTruthy()
    expect(registered.find((m) => m.name === 'settings.section' && m.id === 'session-cal')).toBeTruthy()
  })
})

function collectElements(
  node: React.ReactNode,
  predicate: (el: React.ReactElement<Record<string, unknown>>) => boolean,
  out: Array<React.ReactElement<Record<string, unknown>>> = [],
): Array<React.ReactElement<Record<string, unknown>>> {
  if (Array.isArray(node)) {
    for (const child of node) collectElements(child, predicate, out)
    return out
  }
  if (!React.isValidElement(node)) return out
  const el = node as React.ReactElement<Record<string, unknown>>
  if (predicate(el)) out.push(el)
  if (el.props && 'children' in el.props) {
    collectElements(el.props.children as React.ReactNode, predicate, out)
  }
  return out
}

function elementText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(elementText).join('')
  if (React.isValidElement(node)) {
    const props = node.props as Record<string, unknown>
    return elementText(props.children as React.ReactNode)
  }
  return ''
}

function makeMessage(index: number): FoldedMessageSegment {
  return {
    index,
    turn: index,
    endTurn: index,
    turnSpan: 1,
    seq: index * 2,
    startSeq: index * 2 - 1,
    endSeq: index * 2,
    startTs: 1000 + index * 60_000,
    endTs: 1000 + (index + 1) * 60_000,
    startMin: 600 + index * 5,
    endMin: 605 + index * 5,
    triggerKind: 'human',
    isScheduled: false,
    isFallback: false,
    userPreview: `Message ${index}`,
    replyPreview: `Reply ${index}`,
    foldedCount: 0,
    foldedKinds: [],
    files: [],
    fileCount: 0,
    isInFlight: false,
  }
}

function makeCardProps(
  overrides: Partial<ScheduleGridCardProps> & {
    messages?: FoldedMessageSegment[]
    turnCount?: number
    partIdx?: number
    partTotal?: number
  } = {},
): ScheduleGridCardProps {
  const messages = overrides.messages ?? [makeMessage(1), makeMessage(2), makeMessage(3)]
  const block: PackedScheduleBlock = {
    id: 's1:2026-12-16:1-10',
    groupKey: 's1:seg:0',
    sessionId: 's1',
    sessionTitle: 'Badge alignment test',
    workspaceId: 'ws1',
    workspaceName: 'dsh-session-cal',
    workspacePath: 'd:/dsh-session-cal',
    date: '2026-12-16',
    startTs: 1000,
    endTs: 5000,
    startMin: 600,
    endMin: 660,
    durationMin: 60,
    partIdx: overrides.partIdx ?? 1,
    partTotal: overrides.partTotal ?? 1,
    startSeq: 1,
    endSeq: 10,
    firstSeq: 1,
    firstTurn: 1,
    turnCount: overrides.turnCount ?? 5,
    title: messages[0]?.userPreview || 'Prompt',
    snippet: messages[0]?.replyPreview || '',
    messages,
    messageCount: messages.length,
    foldedWakeupCount: Math.max(0, (overrides.turnCount ?? 5) - messages.length),
    files: [],
    fileCount: 0,
    isLive: false,
    archived: false,
    isSidechat: false,
    isSubagent: false,
    isInternal: false,
    sharedForkCount: 0,
    forkInfo: null,
    col: 0,
    totalCols: 1,
  }
  const { messages: _m, turnCount: _t, partIdx: _pi, partTotal: _pt, ...rest } = overrides
  return {
    block,
    locale: 'zh',
    displayStart: 600,
    displayEnd: 660,
    topPx: 0,
    heightPx: 96,
    leftPct: 0,
    colW: 100,
    barCss: 'var(--sc-ws-teal)',
    bgCss: 'var(--sc-ws-teal-bg)',
    isSelected: false,
    isSibling: false,
    selectedMsgIndex: 0,
    showMessageBadge: true,
    hideMsgTime: false,
    isScrollOpen: false,
    trimmedQuery: '',
    onOpenBlockDetail: () => {},
    onHoverGroup: () => {},
    onLeaveGroup: () => {},
    onToggleCardScroll: () => {},
    onUnlockCardScroll: () => {},
    onEnterMsgTooltip: () => {},
    onMoveMsgTooltip: () => {},
    onClearMsgTooltip: () => {},
    ...rest,
  }
}

describe('ScheduleGridCard message count badge', () => {
  it('omits both turn and 1-message badges on single-message cards even when showMessageBadge is enabled', () => {
    const tree = ScheduleGridCard(
      makeCardProps({ messages: [makeMessage(1)], turnCount: 4, showMessageBadge: true }),
    )
    const pills = collectElements(tree, (el) => String(el.props.className || '').includes('sc-ev-pill'))
    expect(pills).toHaveLength(0)
    expect(elementText(tree)).not.toContain('轮')
    expect(elementText(tree)).not.toContain('1条')
  })

  it('shows only the N条 message count pill (never N轮) on multi-message cards when enabled', () => {
    const tree = ScheduleGridCard(
      makeCardProps({ turnCount: 5, showMessageBadge: true, isScrollOpen: false }),
    )
    const pills = collectElements(tree, (el) => String(el.props.className || '').includes('sc-ev-pill'))
    expect(pills).toHaveLength(1)
    expect(String(pills[0].props.className)).toContain('sc-ev-count-pill')
    expect(elementText(pills[0])).toBe('3条')
    expect(elementText(tree)).not.toContain('5轮')
  })

  it('hides the N条 pill when showMessageBadge is off and card scroll is closed', () => {
    const tree = ScheduleGridCard(makeCardProps({ showMessageBadge: false, isScrollOpen: false }))
    const countPills = collectElements(tree, (el) =>
      String(el.props.className || '').includes('sc-ev-count-pill'),
    )
    expect(countPills).toHaveLength(0)
    expect(elementText(tree)).not.toContain('3条')
    expect(elementText(tree)).not.toContain('5轮')
  })

  it('temporarily shows N条 ↕ while card scroll is unlocked even when showMessageBadge is off', () => {
    const tree = ScheduleGridCard(makeCardProps({ showMessageBadge: false, isScrollOpen: true }))
    const countPills = collectElements(tree, (el) =>
      String(el.props.className || '').includes('sc-ev-count-pill'),
    )
    expect(countPills).toHaveLength(1)
    expect(String(countPills[0].props.className)).toContain('is-scroll-on')
    expect(elementText(countPills[0])).toBe('3条 ↕')
  })

  it('keeps compact English count unit formatting on multi-message cards', () => {
    const closedTree = ScheduleGridCard(
      makeCardProps({ locale: 'en', showMessageBadge: true, isScrollOpen: false }),
    )
    const openTree = ScheduleGridCard(
      makeCardProps({ locale: 'en', showMessageBadge: false, isScrollOpen: true }),
    )
    const closedPill = collectElements(closedTree, (el) =>
      String(el.props.className || '').includes('sc-ev-count-pill'),
    )
    const openPill = collectElements(openTree, (el) =>
      String(el.props.className || '').includes('sc-ev-count-pill'),
    )
    expect(elementText(closedPill[0])).toBe('3')
    expect(elementText(openPill[0])).toBe('3 ↕')
  })

  it('preserves overnight part badges when showMessageBadge is off on single and multi-message cards', () => {
    const singleOvernight = ScheduleGridCard(
      makeCardProps({ messages: [makeMessage(1)], partIdx: 1, partTotal: 2, showMessageBadge: false }),
    )
    const multiOvernight = ScheduleGridCard(
      makeCardProps({ partIdx: 2, partTotal: 2, showMessageBadge: false, isScrollOpen: false }),
    )
    const singlePills = collectElements(singleOvernight, (el) =>
      String(el.props.className || '').includes('sc-ev-pill'),
    )
    const multiPills = collectElements(multiOvernight, (el) =>
      String(el.props.className || '').includes('sc-ev-pill'),
    )
    expect(singlePills.map(elementText)).toEqual(['1/2'])
    expect(multiPills.map(elementText)).toEqual(['2/2'])
  })

  it('hides per-message timestamps when hideMsgTime is true (both collapsed and scroll-open) while preserving card header time', () => {
    for (const isScrollOpen of [false, true]) {
      const hiddenTree = ScheduleGridCard(makeCardProps({ hideMsgTime: true, isScrollOpen }))
      const msgTimes = collectElements(hiddenTree, (el) =>
        String(el.props.className || '').includes('sc-msg-time'),
      )
      const headerTimes = collectElements(hiddenTree, (el) =>
        String(el.props.className || '').includes('sc-ev-time'),
      )
      const msgTexts = collectElements(hiddenTree, (el) =>
        String(el.props.className || '').includes('sc-msg-text'),
      )
      expect(msgTimes).toHaveLength(0)
      expect(headerTimes.length).toBeGreaterThan(0)
      expect(elementText(headerTimes[0])).toContain('10:00')
      expect(msgTexts.map(elementText)).toEqual(['Message 1', 'Message 2', 'Message 3'])
    }

    const shownTree = ScheduleGridCard(makeCardProps({ hideMsgTime: false, isScrollOpen: true }))
    const shownTimes = collectElements(shownTree, (el) =>
      String(el.props.className || '').includes('sc-msg-time'),
    )
    expect(shownTimes.map(elementText)).toEqual(['10:05', '10:10', '10:15'])
  })
})

describe('ScheduleTransposedView & i18n copy contracts', () => {
  it('provides aligned bilingual copy for weekday filter, temporary reveal, and transposed view', () => {
    expect(MESSAGES.zh.presetWorkweek).toBe('工作日 (5天)')
    expect(MESSAGES.en.presetWorkweek).toBe('Workweek (5d)')
    expect(MESSAGES.zh.presetFullWeek).toBe('整周 (7天)')
    expect(MESSAGES.en.presetFullWeek).toBe('Full week (7d)')
    expect(MESSAGES.zh.tempRevealedTag).toBe('临时显示')
    expect(MESSAGES.en.tempRevealedTag).toBe('Temp')
    expect(MESSAGES.zh.tpExpandAllMsgs).toBe('展开全部消息')
    expect(MESSAGES.en.tpExpandAllMsgs).toBe('Expand all')
  })

  it('clamps transposed table width between 240..560 and <= 55% of main canvas width', () => {
    expect(typeof ScheduleTransposedView).toBe('function')
    expect(getEffectiveTableWidth(360, 1400, 1100)).toBe(360)
    expect(getEffectiveTableWidth(100, 1400, 1100)).toBe(240)
    expect(getEffectiveTableWidth(700, 1600, 1300)).toBe(560)
    // Narrow 600px main container caps table width at floor(600 * 0.55) = 330px
    expect(getEffectiveTableWidth(460, 866, 600)).toBe(330)
    // Ultra-narrow 400px container still respects the 240px readable minimum
    expect(getEffectiveTableWidth(460, 666, 400)).toBe(240)
  })
})

describe('transposed-motion pure-GPU FLIP & retracting veil engine (Pitfalls #57 & #58)', () => {
  it('computes clamped glide bounds and suppresses sub-pixel jitter', () => {
    expect(computeMaxGlide(200)).toBe(180)
    expect(computeMaxGlide(500)).toBe(275)
    expect(computeMaxGlide(1200)).toBe(320)
    expect(computeMaxGlide(0)).toBe(320)

    expect(clampFlipDelta(0.5, 240)).toBe(0)
    expect(clampFlipDelta(-0.9, 240)).toBe(0)
    expect(clampFlipDelta(120, 240)).toBe(120)
    expect(clampFlipDelta(900, 240)).toBe(240)
    expect(clampFlipDelta(-900, 240)).toBe(-240)
  })

  it('computes retracting veil geometry strictly below sticky header and clamped to gap/maxGlide/viewport', () => {
    // Normal collapse below sticky 34px header
    expect(
      computeVeilGeometry({
        anchorBottomRelShell: 136,
        stickyHeadH: TP_STICKY_HEAD_HEIGHT_PX,
        shellHeight: 600,
        sliceHeight: 240,
        maxGlide: 280,
        gapHeight: 200,
      }),
    ).toEqual({ top: 102, height: 200 })

    // Clamped by maxGlide when collapsing a huge day
    expect(
      computeVeilGeometry({
        anchorBottomRelShell: 70,
        stickyHeadH: TP_STICKY_HEAD_HEIGHT_PX,
        shellHeight: 600,
        sliceHeight: 500,
        maxGlide: 260,
        gapHeight: 480,
      }),
    ).toEqual({ top: 36, height: 260 })

    // Anchor peeking above sticky header clamps veil top to 0 (right under sticky header)
    expect(
      computeVeilGeometry({
        anchorBottomRelShell: 20,
        stickyHeadH: TP_STICKY_HEAD_HEIGHT_PX,
        shellHeight: 500,
        sliceHeight: 160,
        maxGlide: 260,
      }),
    ).toEqual({ top: 0, height: 160 })

    // Returns null when remaining space or slice height is < 12px
    expect(
      computeVeilGeometry({
        anchorBottomRelShell: 595,
        stickyHeadH: TP_STICKY_HEAD_HEIGHT_PX,
        shellHeight: 600,
        sliceHeight: 120,
        maxGlide: 260,
      }),
    ).toBeNull()
  })

  it('computes synchronous pre-paint scroll alignment without redundant writes', () => {
    // Already comfortably in view below sticky header -> null (no scroll write)
    expect(
      computePrePaintScrollTop({
        currentScrollTop: 100,
        targetRelTop: 120,
        targetHeight: 33,
        viewportHeight: 500,
        stickyHeadH: 34,
        maxScrollTop: 800,
      }),
    ).toBeNull()

    // Partially tucked under 34px sticky header -> scrolls up to stickyHeadH + 6 = 40
    expect(
      computePrePaintScrollTop({
        currentScrollTop: 200,
        targetRelTop: 10,
        targetHeight: 33,
        viewportHeight: 500,
        stickyHeadH: 34,
        maxScrollTop: 800,
      }),
    ).toBe(170)

    // Below viewport bottom -> scrolls down just enough to bring into view, clamped to maxScrollTop
    expect(
      computePrePaintScrollTop({
        currentScrollTop: 100,
        targetRelTop: 540,
        targetHeight: 30,
        viewportHeight: 500,
        stickyHeadH: 34,
        maxScrollTop: 800,
      }),
    ).toBe(180)
  })

  it('enforces strict two-pass Read-Then-Write batching, viewport culling, and TP_FLIP_MAX_ITEMS cap', () => {
    const events: string[] = []
    const makeRow = (key: string, top: number, height = 30) => {
      return {
        getAttribute: (name: string) => (name === 'data-sc-tp-flip' ? key : null),
        getBoundingClientRect: () => {
          events.push(`read:${key}`)
          return { top, bottom: top + height, height, left: 0, right: 800, width: 800 }
        },
        animate: (_frames: unknown, _opts: unknown) => {
          events.push(`write:${key}`)
          return { cancel: () => {}, onfinish: null, oncancel: null }
        },
      }
    }

    // Build 60 rows inside viewport + 10 rows far below viewport
    const rows: ReturnType<typeof makeRow>[] = []
    const before = new Map<string, number>()
    for (let i = 0; i < 60; i += 1) {
      const key = `blk:vis-${i}`
      before.set(key, 40 + i * 8)
      rows.push(makeRow(key, 100 + i * 8, 28))
    }
    for (let i = 0; i < 10; i += 1) {
      const key = `blk:off-${i}`
      before.set(key, 1400 + i * 30)
      rows.push(makeRow(key, 1500 + i * 30, 28))
    }

    const scrollerStub = {
      clientHeight: 600,
      getBoundingClientRect: () => ({ top: 0, bottom: 600, height: 600, left: 0, right: 800, width: 800 }),
      querySelector: () => null,
      querySelectorAll: () => rows,
    }
    const snapshot: TransposedMotionSnapshot = {
      mode: 'expand',
      anchorKey: '',
      anchorOrigTop: null,
      beforeScrollTop: 0,
      before,
      veilSlice: null,
    }
    const activeAnims: Animation[] = []
    playTransposedMotion(
      scrollerStub as unknown as HTMLElement,
      scrollerStub as unknown as HTMLElement,
      null,
      snapshot,
      activeAnims,
      { current: null },
    )

    const firstWriteIdx = events.findIndex((e) => e.startsWith('write:'))
    const lastReadIdx = events.reduce((acc, e, idx) => (e.startsWith('read:') ? idx : acc), -1)
    expect(firstWriteIdx).toBeGreaterThan(0)
    expect(lastReadIdx).toBeLessThan(firstWriteIdx)
    const writes = events.filter((e) => e.startsWith('write:'))
    expect(writes).toHaveLength(TP_FLIP_MAX_ITEMS)
    expect(writes.every((w) => !w.includes('off-'))).toBe(true)
  })

  it('keeps untracked rows above vs below tracked band gliding coherently when collapse-all clamps scrollTop', () => {
    const recorded = new Map<string, string>()
    const makeRow = (key: string, top: number) => ({
      getAttribute: (name: string) => (name === 'data-sc-tp-flip' ? key : null),
      getBoundingClientRect: () => ({ top, bottom: top + 30, height: 30, left: 0, right: 800, width: 800 }),
      animate: (frames: Array<{ transform?: string }>) => {
        recorded.set(key, String(frames[0]?.transform || ''))
        return { cancel: () => {}, onfinish: null, oncancel: null }
      },
    })

    // User was scrolled to scrollTop=900; collapse-all shrinks doc and clamps scrollTop to 100.
    // `day:top` was above -viewH (untracked before tracked band), `day:mid` was tracked (moved down),
    // and `day:bot` entered from far below (untracked after tracked band).
    const rows = [makeRow('day:top', 40), makeRow('day:mid', 180), makeRow('day:bot', 340)]
    const before = new Map<string, number>([['day:mid', 40]])
    const scrollerStub = {
      clientHeight: 600,
      scrollTop: 100,
      getBoundingClientRect: () => ({ top: 0, bottom: 600, height: 600, left: 0, right: 800, width: 800 }),
      querySelector: () => null,
      querySelectorAll: () => rows,
    }
    playTransposedMotion(
      scrollerStub as unknown as HTMLElement,
      scrollerStub as unknown as HTMLElement,
      null,
      {
        mode: 'collapse-all',
        anchorKey: '',
        anchorOrigTop: null,
        beforeScrollTop: 900,
        before,
        veilSlice: null,
      },
      [],
      { current: null },
    )

    // Top untracked row glides DOWN from above (-320px -> 0), matching `day:mid` (-140px -> 0);
    // Bottom untracked row glides UP from below (+320px -> 0), never criss-crossing!
    expect(recorded.get('day:top')).toBe('translate3d(0, -320.0px, 0)')
    expect(recorded.get('day:mid')).toBe('translate3d(0, -140.0px, 0)')
    expect(recorded.get('day:bot')).toBe('translate3d(0, 320.0px, 0)')
  })

  it('eliminates grid-template-rows layout transitions and .sc-tp-bg-col DOM bloat in stylesheet', () => {
    expect(SESSION_CAL_CSS).not.toContain('grid-template-rows')
    expect(SESSION_CAL_CSS).not.toContain('.sc-tp-bg-col')
    // Must scope expanded block-header hiding strictly to `.sc-tp-row.is-blk-expanded`
    // (NOT `.sc-tp-blk-group.is-expanded > .sc-tp-row`, which also hits direct-child `.sc-tp-row.is-msg`!)
    expect(SESSION_CAL_CSS).not.toContain('.sc-tp-blk-group.is-expanded > .sc-tp-row')
    expect(SESSION_CAL_CSS).toContain('.sc-tp-row.is-blk-expanded .sc-tp-row-title')
    expect(SESSION_CAL_CSS).toContain('.sc-tp-shell')
    expect(SESSION_CAL_CSS).toContain('.sc-tp-veil-layer')
    expect(SESSION_CAL_CSS).toContain('.sc-tp-veil-slice')
    expect(SESSION_CAL_CSS).toContain('var(--sc-tp-hrs')
    expect(SESSION_CAL_CSS).toContain('prefers-reduced-motion: reduce')
    // Ensure retracting veil slice never applies backdrop-filter
    const veilSliceMatch = /\.sc-tp-veil-slice\s*\{[^}]*\}/.exec(SESSION_CAL_CSS)
    expect(veilSliceMatch).toBeTruthy()
    expect(veilSliceMatch?.[0] || '').not.toContain('backdrop-filter')
  })

  it('defines all 16 mineral workspace swatches across CSS tokens and bilingual labels', () => {
    expect(SCHEDULE_WS_SWATCH_KEYS).toHaveLength(16)
    for (const key of SCHEDULE_WS_SWATCH_KEYS) {
      expect(SESSION_CAL_CSS).toContain(`--sc-ws-${key}:`)
      expect(SESSION_CAL_CSS).toContain(`--sc-ws-${key}-bg:`)
      expect(SWATCH_LABELS.zh[key]).toBeTruthy()
      expect(SWATCH_LABELS.en[key]).toBeTruthy()
    }
    expect(SESSION_CAL_CSS).toContain('.sc-swatch-custom-row')
    expect(SESSION_CAL_CSS).toContain('.sc-swatch-hex-input')
    expect(SESSION_CAL_CSS).toContain('.sc-swatch-reset')
  })
})

describe('block session-title default label & hover-swap', () => {
  it('defaults blockLabelMode to session and DEFAULT_TRANSPOSED_TABLE_WIDTH to 400, persisting workspace override', () => {
    const bag = new Map<string, string>()
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v)
      },
    }

    expect(DEFAULT_TRANSPOSED_TABLE_WIDTH).toBe(400)
    expect(DEFAULT_SCHEDULE_UI.blockLabelMode).toBe('session')
    expect(sanitizeScheduleUi({ blockLabelMode: 'invalid' }).blockLabelMode).toBe('session')
    expect(sanitizeScheduleUi({ blockLabelMode: 'workspace' }).blockLabelMode).toBe('workspace')

    // Existing storage without blockLabelMode smoothly defaults to session
    bag.set(SESSION_CAL_UI_KEY, JSON.stringify({ span: 'week' }))
    expect(loadScheduleUi(storage).blockLabelMode).toBe('session')

    const saved = saveScheduleUi(storage, { ...DEFAULT_SCHEDULE_UI, blockLabelMode: 'workspace' })
    expect(saved.blockLabelMode).toBe('workspace')
    expect(loadScheduleUi(storage).blockLabelMode).toBe('workspace')

    expect(MESSAGES.zh.optionsBlockLabelTitle).toBeTruthy()
    expect(MESSAGES.zh.blockLabelSession).toBeTruthy()
    expect(MESSAGES.zh.blockLabelWorkspace).toBeTruthy()
    expect(MESSAGES.en.optionsBlockLabelTitle).toBeTruthy()
    expect(MESSAGES.en.blockLabelSession).toBeTruthy()
    expect(MESSAGES.en.blockLabelWorkspace).toBeTruthy()
  })

  it('renders dual-layer hover-swap labels on single & multi-message grid cards and deduplicates untitled sessions', () => {
    // Named session in default 'session' mode -> primary=sessionTitle, alt=workspaceName
    const multiSess = ScheduleGridCard(makeCardProps({ blockLabelMode: 'session' }))
    const multiPrimary = collectElements(multiSess, (el) =>
      String(el.props.className || '').includes('sc-swap-primary'),
    )
    const multiAlt = collectElements(multiSess, (el) =>
      String(el.props.className || '').includes('sc-swap-alt'),
    )
    expect(multiPrimary.map(elementText)).toEqual(['Badge alignment test'])
    expect(multiAlt.map(elementText)).toEqual(['dsh-session-cal'])

    // Named single-message card in 'workspace' mode -> primary=workspaceName, alt=sessionTitle
    const singleWs = ScheduleGridCard(
      makeCardProps({ messages: [makeMessage(1)], blockLabelMode: 'workspace' }),
    )
    const singlePrimary = collectElements(singleWs, (el) =>
      String(el.props.className || '').includes('sc-swap-primary'),
    )
    const singleAlt = collectElements(singleWs, (el) =>
      String(el.props.className || '').includes('sc-swap-alt'),
    )
    expect(singlePrimary.map(elementText)).toEqual(['dsh-session-cal'])
    expect(singleAlt.map(elementText)).toEqual(['Badge alignment test'])

    // Untitled session (sessionTitle === title) -> deduplicates to workspaceName with no swap spans
    const untitledProps = makeCardProps({ messages: [makeMessage(1)], blockLabelMode: 'session' })
    untitledProps.block = { ...untitledProps.block, sessionTitle: untitledProps.block.title }
    const untitledTree = ScheduleGridCard(untitledProps)
    expect(
      collectElements(untitledTree, (el) => String(el.props.className || '').includes('sc-swap-lbl')),
    ).toHaveLength(0)
    const wsSpans = collectElements(untitledTree, (el) =>
      String(el.props.className || '').includes('sc-ev-ws'),
    )
    expect(wsSpans.map(elementText)).toEqual(['dsh-session-cal'])
  })

  it('triggers hover tooltip enter/move/leave and clears on click for single-message grid cards (including empty-messages fallback)', () => {
    const onEnterMsgTooltip = vi.fn()
    const onMoveMsgTooltip = vi.fn()
    const onClearMsgTooltip = vi.fn()
    const onOpenBlockDetail = vi.fn()
    const onHoverGroup = vi.fn()
    const onLeaveGroup = vi.fn()

    const singleMsg = makeMessage(1)
    const props = makeCardProps({
      messages: [singleMsg],
      partIdx: 1,
      partTotal: 2,
      displayStart: 600,
      displayEnd: 645,
      onEnterMsgTooltip,
      onMoveMsgTooltip,
      onClearMsgTooltip,
      onOpenBlockDetail,
      onHoverGroup,
      onLeaveGroup,
    })
    const tree = ScheduleGridCard(props)
    const rootProps = tree.props as Record<string, (...args: unknown[]) => void>
    const fakeEv = { stopPropagation: vi.fn(), clientX: 120, clientY: 80 }

    rootProps.onMouseEnter(fakeEv)
    expect(onHoverGroup).toHaveBeenCalledWith(props.block.groupKey)
    expect(onEnterMsgTooltip).toHaveBeenCalledTimes(1)
    expect(onEnterMsgTooltip.mock.calls[0][0]).toMatchObject({ startMin: 600, endMin: 645 })
    expect(onEnterMsgTooltip.mock.calls[0][1]).toBe(singleMsg)
    expect(onEnterMsgTooltip.mock.calls[0][2]).toBe(fakeEv)

    rootProps.onMouseMove(fakeEv)
    expect(onMoveMsgTooltip).toHaveBeenCalledWith(fakeEv)

    rootProps.onMouseLeave(fakeEv)
    expect(onLeaveGroup).toHaveBeenCalledWith(props.block.groupKey)
    expect(onClearMsgTooltip).toHaveBeenCalledTimes(1)

    rootProps.onClick(fakeEv)
    expect(onClearMsgTooltip).toHaveBeenCalledTimes(2)
    expect(onOpenBlockDetail).toHaveBeenCalledTimes(1)

    // Fallback when a legacy/synthetic single-message block has empty `messages: []`
    const emptyEnter = vi.fn()
    const emptyTree = ScheduleGridCard(
      makeCardProps({ messages: [], displayStart: 610, displayEnd: 630, onEnterMsgTooltip: emptyEnter }),
    )
    const emptyRootProps = emptyTree.props as Record<string, (...args: unknown[]) => void>
    emptyRootProps.onMouseEnter(fakeEv)
    expect(emptyEnter).toHaveBeenCalledTimes(1)
    expect(emptyEnter.mock.calls[0][1]).toMatchObject({ index: 1, startMin: 610, endMin: 630 })
  })

  it('defines GPU hover-swap label transitions, container-query specificity, flex guards, and reduced-motion rules', () => {
    expect(SESSION_CAL_CSS).toContain('.sc-swap-lbl')
    expect(SESSION_CAL_CSS).toContain('.sc-swap-primary')
    expect(SESSION_CAL_CSS).toContain('.sc-swap-alt')
    expect(SESSION_CAL_CSS).toContain('.sc-ev:hover .sc-ev-ws.sc-swap-lbl')
    expect(SESSION_CAL_CSS).toContain('.sc-agenda-item:hover .sc-agenda-item-ws.sc-swap-lbl')
    expect(SESSION_CAL_CSS).toContain('.sc-tp-cell-left:hover .sc-tp-row-ws.sc-swap-lbl')
    expect(SESSION_CAL_CSS).toContain('.sc-tp-row.is-blk-expanded .sc-tp-row-ws')
    expect(SESSION_CAL_CSS).toContain('.sc-hover-tip-sess')
    // Narrow-card @container query must match `.sc-ev-ws.sc-swap-lbl` specificity
    const narrowContainer = /@container\s+sc-evcard\s*\(max-width:\s*96px\)\s*\{[\s\S]*?\}\s*\}/.exec(
      SESSION_CAL_CSS,
    )
    expect(narrowContainer?.[0] || '').toContain('.sc-ev-ws.sc-swap-lbl')
    // Transposed `.sc-tp-row-mid` uses `flex: 1 1 0%` so long prompts never crush `.sc-tp-row-ws`
    const tpMidRule = /\.sc-tp-row-mid\s*\{[^}]*\}/.exec(SESSION_CAL_CSS)
    expect(tpMidRule?.[0] || '').toContain('flex: 1 1 0%')
    // Agenda `.sc-agenda-item-left` uses `flex: 0 0 auto` so long session titles never overlap timestamps
    const agLeftRule = /\.sc-agenda-item-left\s*\{[^}]*\}/.exec(SESSION_CAL_CSS)
    expect(agLeftRule?.[0] || '').toContain('flex: 0 0 auto')
    // Reduced motion disables transform & transition on swap spans
    const reducedBlock = /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*$/.exec(SESSION_CAL_CSS)
    expect(reducedBlock?.[0] || '').toContain('.sc-swap-primary')
    expect(reducedBlock?.[0] || '').toContain('transform: none !important')
  })
})
