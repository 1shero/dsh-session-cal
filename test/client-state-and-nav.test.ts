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
import {
  DEFAULT_SCHEDULE_UI,
  SESSION_CAL_UI_KEY,
  loadScheduleUi,
  sanitizeScheduleUi,
  saveScheduleUi,
} from '../src/client/state'
import { SESSION_CAL_CSS } from '../src/client/styles'
import { MESSAGES } from '../src/shared/i18n'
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
      wsColorMap: { ws1: 'indigo', ws2: 'invalid' as unknown as 'teal' },
      hiddenWorkspaceIds: ['ws-a', 'ws-a', ''],
    })
    expect(saved.span).toBe('week')
    expect(saved.gapMinutes).toBe(60)
    expect(saved.agendaGranularity).toBe('message')
    expect(saved.wsColorMap).toEqual({ ws1: 'indigo' })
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
