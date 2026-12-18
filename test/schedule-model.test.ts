import { describe, expect, it } from 'vitest'
import {
  buildFilteredMonthPips,
  clampCustomTextColorForTheme,
  computeMergedStretches,
  computePopoverPosition,
  computeRequestWindowMs,
  computeVisibleStretchLabels,
  filterScheduleBlocks,
  findNearestVisibleDate,
  formatAgendaDayLabel,
  formatShortMD,
  get3DayBucketEnd,
  getActiveWorkspaceIdsInWindow,
  getAgendaDates,
  getVisibleDates,
  matchScheduleBlock,
  normalizeCustomHexColor,
  normalizeWsColorValue,
  resolveActiveMessagesAt,
  resolveBlockLabelPair,
  resolveBlockSessionLabel,
  resolveNextTempRevealedDates,
  resolveWsColorCss,
  scrubHighlightKey,
} from '../src/shared/schedule-model'
import type { ScheduleBlock } from '../src/shared/types'

function sampleBlock(overrides: Partial<ScheduleBlock> = {}): ScheduleBlock {
  return {
    id: 's1:2026-12-16:1-10',
    groupKey: 's1:seg:0',
    sessionId: 's1',
    sessionTitle: 'Calendar extraction',
    workspaceId: 'ws1',
    workspaceName: 'dsh-session-cal',
    workspacePath: 'd:/dsh-session-cal',
    date: '2026-12-16',
    startTs: 1000,
    endTs: 2000,
    startMin: 600,
    endMin: 660,
    durationMin: 60,
    partIdx: 1,
    partTotal: 1,
    startSeq: 1,
    endSeq: 10,
    firstSeq: 2,
    firstTurn: 1,
    turnCount: 2,
    title: 'Initial prompt',
    snippet: 'Reply summary',
    messages: [
      {
        index: 1,
        turn: 1,
        endTurn: 1,
        turnSpan: 1,
        seq: 2,
        startSeq: 1,
        endSeq: 2,
        startTs: 1000,
        endTs: 1200,
        startMin: 600,
        endMin: 615,
        triggerKind: 'human',
        isScheduled: false,
        isFallback: false,
        userPreview: 'Initial prompt',
        replyPreview: 'Reply summary',
        foldedCount: 0,
        foldedKinds: [],
        files: [],
        fileCount: 0,
        isInFlight: false,
      },
      {
        index: 2,
        turn: 2,
        endTurn: 2,
        turnSpan: 1,
        seq: 10,
        startSeq: 8,
        endSeq: 10,
        startTs: 1500,
        endTs: 2000,
        startMin: 630,
        endMin: 660,
        triggerKind: 'human',
        isScheduled: false,
        isFallback: false,
        userPreview: 'Wire sidebarRight file preview',
        replyPreview: 'Hooked openResource',
        foldedCount: 0,
        foldedKinds: [],
        files: ['src/client/host-nav.ts'],
        fileCount: 1,
        isInFlight: false,
      },
    ],
    messageCount: 2,
    foldedWakeupCount: 0,
    files: ['src/client/host-nav.ts'],
    fileCount: 1,
    isLive: false,
    archived: false,
    isSidechat: false,
    isSubagent: false,
    isInternal: false,
    sharedForkCount: 0,
    forkInfo: null,
    ...overrides,
  }
}

describe('schedule-model', () => {
  it('computes fixed 3-day buckets ending on todayIso', () => {
    expect(get3DayBucketEnd('2026-12-16', '2026-12-16')).toBe('2026-12-16')
    expect(get3DayBucketEnd('2026-12-14', '2026-12-16')).toBe('2026-12-16')
    expect(get3DayBucketEnd('2026-12-13', '2026-12-16')).toBe('2026-12-13')
    expect(getVisibleDates('2026-12-15', '3day', '2026-12-16')).toEqual([
      '2026-12-14',
      '2026-12-15',
      '2026-12-16',
    ])
  })

  it('buffers Agenda dates -21d..+35d around miniMonth and aligns request window (Pitfall #56)', () => {
    const agenda = getAgendaDates(2026, 11, ['2026-12-16'])
    expect(agenda[0]).toBe('2026-11-10')
    expect(agenda[agenda.length - 1]).toBe('2027-02-04')

    const win = computeRequestWindowMs(['2026-12-16'], 2026, 11)
    expect(win.rangeStartMs).toBeLessThan(win.monthStartMs)
    expect(win.rangeEndMs).toBeGreaterThan(win.monthEndMs)
  })

  it('searches across all inner user messages inside a composite time block', () => {
    const b = sampleBlock()
    expect(matchScheduleBlock(b, 'sidebarRight')).toBe(true)
    expect(matchScheduleBlock(b, 'openResource')).toBe(true)
    expect(matchScheduleBlock(b, 'nonexistent-xyz')).toBe(false)
  })

  it('computes active workspace IDs before applying workspace visibility checkboxes', () => {
    const b1 = sampleBlock({ workspaceId: 'ws1' })
    const b2 = sampleBlock({ id: 'b2', workspaceId: 'ws2' })
    const filters = {
      visibleDates: ['2026-12-16'],
      visibleWorkspaces: { ws2: false },
    }
    const active = getActiveWorkspaceIdsInWindow([b1, b2], filters)
    expect(active.has('ws1')).toBe(true)
    expect(active.has('ws2')).toBe(true)

    const filtered = filterScheduleBlocks([b1, b2], filters)
    expect(filtered).toHaveLength(1)
    expect(filtered[0].workspaceId).toBe('ws1')
  })

  it('positions detail popover cleanly to the right or left without occluding the clicked card', () => {
    const stage = { left: 0, top: 0, width: 1200, height: 700 }
    const rightPos = computePopoverPosition({ left: 300, right: 500, top: 180, bottom: 260 }, stage)
    expect(rightPos.placement).toBe('right')
    expect(rightPos.left).toBeGreaterThanOrEqual(510)

    const leftPos = computePopoverPosition({ left: 900, right: 1120, top: 180, bottom: 260 }, stage)
    expect(leftPos.placement).toBe('left')
    expect(leftPos.left + leftPos.width).toBeLessThanOrEqual(890)

    // Narrow stage middle column: dynamically shrinks width >= 300px instead of overlapping
    const midPos = computePopoverPosition(
      { left: 370, right: 470, top: 180, bottom: 320 },
      { left: 0, top: 0, width: 840, height: 700 },
    )
    expect(midPos.placement).not.toBe('center')
    expect(midPos.width).toBeGreaterThanOrEqual(300)
    if (midPos.placement === 'right') expect(midPos.left).toBeGreaterThanOrEqual(480)
    else expect(midPos.left + midPos.width).toBeLessThanOrEqual(360)
  })

  it('formats agenda day labels and short month/day strings in zh and en', () => {
    expect(formatShortMD('2026-12-08')).toBe('12/8')
    expect(formatShortMD('2026-01-05')).toBe('1/5')
    expect(formatAgendaDayLabel('2026-12-16', '2026-12-16', 'zh')).toBe('今天')
    expect(formatAgendaDayLabel('2026-12-15', '2026-12-16', 'zh')).toBe('昨天')
    expect(formatAgendaDayLabel('2026-12-17', '2026-12-16', 'zh')).toBe('明天')
    expect(formatAgendaDayLabel('2026-12-14', '2026-12-16', 'zh')).toBe('周一')
    expect(formatAgendaDayLabel('2026-12-16', '2026-12-16', 'en')).toBe('Today')
    expect(formatAgendaDayLabel('2026-12-15', '2026-12-16', 'en')).toBe('Yesterday')
    expect(formatAgendaDayLabel('2026-12-17', '2026-12-16', 'en')).toBe('Tomorrow')
  })

  it('filters hiddenWeekdays only in week span, honors tempRevealedDates, and never returns empty week', () => {
    // 2026-12-16 is Wednesday; Mon..Sun is 12-14..12-20
    expect(getVisibleDates('2026-12-16', 'week', '2026-12-16', { hiddenWeekdays: [0, 6] })).toEqual([
      '2026-12-14',
      '2026-12-15',
      '2026-12-16',
      '2026-12-17',
      '2026-12-18',
    ])

    // Non-contiguous weekday hiding (hide Wed=3 and Sun=0)
    expect(getVisibleDates('2026-12-16', 'week', '2026-12-16', { hiddenWeekdays: [0, 3] })).toEqual([
      '2026-12-14',
      '2026-12-15',
      '2026-12-17',
      '2026-12-18',
      '2026-12-19',
    ])

    // Temporary reveal pops Saturday 12-19 back in without revealing Sunday 12-20
    expect(
      getVisibleDates('2026-12-16', 'week', '2026-12-16', {
        hiddenWeekdays: [0, 6],
        tempRevealedDates: ['2026-12-19', '2026-12-12'],
      }),
    ).toEqual(['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19'])

    // Day & 3-day spans completely ignore hiddenWeekdays
    expect(getVisibleDates('2026-12-19', 'day', '2026-12-16', { hiddenWeekdays: [0, 6] })).toEqual([
      '2026-12-19',
    ])
    expect(getVisibleDates('2026-12-19', '3day', '2026-12-16', { hiddenWeekdays: [0, 6] })).toEqual([
      '2026-12-17',
      '2026-12-18',
      '2026-12-19',
    ])

    // Safety guard: malformed all-7 hiddenWeekdays falls back to full 7-day week
    expect(
      getVisibleDates('2026-12-16', 'week', '2026-12-16', { hiddenWeekdays: [0, 1, 2, 3, 4, 5, 6] }),
    ).toHaveLength(7)

    // Nearest visible date fallback
    expect(
      findNearestVisibleDate('2026-12-19', ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-18']),
    ).toBe('2026-12-18')
    expect(findNearestVisibleDate('2026-12-16', ['2026-12-15', '2026-12-17'])).toBe('2026-12-15')
  })

  it('merges overlapping/adjacent blocks into clipped stretches for Date-row duration labels', () => {
    const stretches = computeMergedStretches(
      [
        { startMin: 450, endMin: 540 }, // clipped to 480..540
        { startMin: 530, endMin: 600 }, // overlaps -> merges to 480..600
        { startMin: 600, endMin: 630 }, // touches -> merges to 480..630
        { startMin: 720, endMin: 780 }, // separate stretch
        { startMin: 1220, endMin: 1300 }, // outside 480..1200 -> excluded
      ],
      480,
      1200,
    )
    expect(stretches).toEqual([
      { startMin: 480, endMin: 630 },
      { startMin: 720, endMin: 780 },
    ])

    // Collision avoidance: skips duration label when gap to next stretch or right edge < 5.5%
    const labels = computeVisibleStretchLabels(
      [
        { startMin: 540, endMin: 600 }, // ends at 16.67%, next starts at 615 (18.75%) -> gap 2.08% -> skipped
        { startMin: 615, endMin: 690 }, // ends at 29.17%, next starts at 1170 (95.83%) -> gap 66.67% -> kept
        { startMin: 1170, endMin: 1190 }, // ends at 98.61%, right edge 100% -> gap 1.39% -> skipped
      ],
      480,
      1200,
      5.5,
    )
    expect(labels).toHaveLength(1)
    expect(labels[0]).toMatchObject({ startMin: 615, endMin: 690, durationMin: 75 })
  })

  it('resolves active scrub messages with exact hits, tolerance, inter-message gap fallback, and parallel blocks', () => {
    const b1 = sampleBlock({
      id: 'b1',
      startMin: 600,
      endMin: 660,
    })
    const b2 = sampleBlock({
      id: 'b2',
      startMin: 620,
      endMin: 650,
      messages: [
        {
          ...sampleBlock().messages[0],
          index: 1,
          startMin: 620,
          endMin: 650,
          userPreview: 'Parallel review',
        },
      ],
      messageCount: 1,
    })

    // Exact hit on message #1 of b1
    const hit1 = resolveActiveMessagesAt([b1, b2], 608, 2)
    expect(hit1).toHaveLength(1)
    expect(hit1[0].block.id).toBe('b1')
    expect(hit1[0].msgIdx).toBe(1)
    expect(hit1[0].viaGap).toBe(false)

    // Inter-message gap inside b1 (615..630) + exact hit inside b2 (620..650)
    const hitGap = resolveActiveMessagesAt([b1, b2], 623, 2)
    expect(hitGap).toHaveLength(2)
    expect(hitGap[0]).toMatchObject({ block: b1, msgIdx: 1, viaGap: true })
    expect(hitGap[1]).toMatchObject({ block: b2, msgIdx: 1, viaGap: false })

    // Outside all blocks -> empty (pure blank space)
    expect(resolveActiveMessagesAt([b1, b2], 700, 3)).toEqual([])

    // Fallback when block.messages is empty
    const emptyMsgsBlock = sampleBlock({ id: 'b-empty', startMin: 800, endMin: 830, messages: [] })
    const emptyHit = resolveActiveMessagesAt([emptyMsgsBlock], 810, 2)
    expect(emptyHit).toHaveLength(1)
    expect(emptyHit[0].msgIdx).toBe(1)
    expect(emptyHit[0].msg.userPreview).toBe('Initial prompt')

    // Window bounds: unrendered night block ending at 07:59 must NOT phantom-hit at 08:00 edge
    const earlyNightBlock = sampleBlock({
      id: 'b-night',
      startMin: 420,
      endMin: 479,
      messages: [{ ...sampleBlock().messages[0], index: 1, startMin: 420, endMin: 479 }],
    })
    const lateNightBlock = sampleBlock({
      id: 'b-late',
      startMin: 1201,
      endMin: 1240,
      messages: [{ ...sampleBlock().messages[0], index: 1, startMin: 1201, endMin: 1240 }],
    })
    expect(
      resolveActiveMessagesAt([earlyNightBlock, lateNightBlock], 480, 5, { startMin: 480, endMin: 1200 }),
    ).toEqual([])
    expect(
      resolveActiveMessagesAt([earlyNightBlock, lateNightBlock], 1200, 5, { startMin: 480, endMin: 1200 }),
    ).toEqual([])
  })

  it('computes ephemeral tempRevealedDates transitions across same-week, cross-week, and empty-day scroll', () => {
    const hidden = new Set([0, 6])
    // Same-week click on hidden Saturday adds it
    expect(
      resolveNextTempRevealedDates({
        current: [],
        anchorDate: '2026-12-16',
        targetIso: '2026-12-19',
        span: 'week',
        hiddenWeekdays: hidden,
        allowReveal: true,
      }),
    ).toEqual(['2026-12-19'])

    // Scroll onto empty hidden Sunday (allowReveal=false) does NOT reveal Sunday, keeps Saturday in same week
    expect(
      resolveNextTempRevealedDates({
        current: ['2026-12-19'],
        anchorDate: '2026-12-16',
        targetIso: '2026-12-20',
        span: 'week',
        hiddenWeekdays: hidden,
        allowReveal: false,
      }),
    ).toEqual(['2026-12-19'])

    // Crossing into next week clears prior week's tempRevealedDates
    expect(
      resolveNextTempRevealedDates({
        current: ['2026-12-19'],
        anchorDate: '2026-12-16',
        targetIso: '2026-12-21',
        span: 'week',
        hiddenWeekdays: hidden,
        allowReveal: true,
      }),
    ).toEqual([])

    // Crossing into prior week directly onto a non-empty hidden Saturday clears old and reveals new
    expect(
      resolveNextTempRevealedDates({
        current: ['2026-12-19'],
        anchorDate: '2026-12-16',
        targetIso: '2026-12-12',
        span: 'week',
        hiddenWeekdays: hidden,
        allowReveal: true,
      }),
    ).toEqual(['2026-12-12'])

    expect(scrubHighlightKey('blk-1', 2)).toBe('blk-1#2')
    expect(scrubHighlightKey('blk-1', 0)).toBe('blk-1#0')
  })

  it('excludes hidden workspaces and filtered-out sessions from mini-month calendar pips', () => {
    const blocks = [
      sampleBlock({
        id: 'b-ws1',
        date: '2026-12-16',
        workspaceId: 'ws-1',
        durationMin: 60,
        title: 'Alpha work',
      }),
      sampleBlock({
        id: 'b-ws2',
        date: '2026-12-16',
        workspaceId: 'ws-2',
        durationMin: 40,
        title: 'Beta review',
      }),
      sampleBlock({
        id: 'b-ws3',
        date: '2026-12-16',
        workspaceId: 'ws-3',
        durationMin: 30,
        title: 'Gamma docs',
        archived: true,
      }),
      sampleBlock({
        id: 'b-ws4',
        date: '2026-12-16',
        workspaceId: 'ws-4',
        durationMin: 20,
        title: 'Delta fix',
      }),
      sampleBlock({
        id: 'b-only-hidden',
        date: '2026-12-18',
        workspaceId: 'ws-1',
        durationMin: 45,
        title: 'Solo hidden',
      }),
    ]
    const wsById = new Map([
      ['ws-1', { defaultSwatch: 'teal' as const }],
      ['ws-2', { defaultSwatch: 'ochre' as const }],
      ['ws-3', { defaultSwatch: 'indigo' as const }],
      ['ws-4', { defaultSwatch: 'moss' as const }],
    ])

    // Hiding ws-1 removes its pip on 12/16 (promoting ws-4 into top-3) and clears 12/18 completely
    const hideWs1 = buildFilteredMonthPips(blocks, { visibleWorkspaces: { 'ws-1': false } }, wsById)
    expect(hideWs1['2026-12-16']?.map((p) => p.workspaceId)).toEqual(['ws-2', 'ws-3', 'ws-4'])
    expect(hideWs1['2026-12-18']).toBeUndefined()

    // Excluding archived hides ws-3 pip as well
    const hideArchived = buildFilteredMonthPips(
      blocks,
      { visibleWorkspaces: { 'ws-1': false }, includeArchived: false },
      wsById,
    )
    expect(hideArchived['2026-12-16']?.map((p) => p.workspaceId)).toEqual(['ws-2', 'ws-4'])

    // Search query keeps pips only for matching sessions
    const searchPips = buildFilteredMonthPips(blocks, { query: 'Beta' }, wsById)
    expect(searchPips['2026-12-16']?.map((p) => p.workspaceId)).toEqual(['ws-2'])
    expect(searchPips['2026-12-18']).toBeUndefined()
  })

  it('normalizes custom hex colors, derives theme-aware tints, and clamps extreme text luminance', () => {
    expect(normalizeCustomHexColor(' #F80 ')).toBe('#ff8800')
    expect(normalizeCustomHexColor('38BDF8')).toBe('#38bdf8')
    expect(normalizeCustomHexColor('#12345')).toBeNull()
    expect(normalizeWsColorValue('CORAL')).toBe('coral')
    expect(normalizeWsColorValue('#abc')).toBe('#aabbcc')
    expect(normalizeWsColorValue('not-a-color')).toBeNull()

    // Extreme dark & saturated blue lifted to WCAG luminance >= 0.21 for dark theme text readability
    const hexLum = (hex: string) => {
      const n = Number.parseInt(hex.slice(1), 16)
      const lin = (c: number) => {
        const s = c / 255
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255)
    }
    const darkText = clampCustomTextColorForTheme('#080814', 'dark')
    expect(darkText).not.toBe('#080814')
    expect(hexLum(darkText)).toBeGreaterThanOrEqual(0.21)
    expect(hexLum(clampCustomTextColorForTheme('#0000ff', 'dark'))).toBeGreaterThanOrEqual(0.21)
    expect(clampCustomTextColorForTheme('#080814', 'light')).toBe('#080814')

    // Extreme bright & neon hues darkened to WCAG luminance <= 0.27 for light theme text readability
    const lightText = clampCustomTextColorForTheme('#fff9b0', 'light')
    expect(lightText).not.toBe('#fff9b0')
    expect(hexLum(lightText)).toBeLessThanOrEqual(0.27)
    expect(hexLum(clampCustomTextColorForTheme('#ffff00', 'light'))).toBeLessThanOrEqual(0.27)
    expect(hexLum(clampCustomTextColorForTheme('#00ff00', 'light'))).toBeLessThanOrEqual(0.27)
    expect(hexLum(clampCustomTextColorForTheme('#00ffff', 'light'))).toBeLessThanOrEqual(0.27)
    expect(clampCustomTextColorForTheme('#fff9b0', 'dark')).toBe('#fff9b0')

    // Mid-tone custom color preserved verbatim in both themes
    expect(clampCustomTextColorForTheme('#38bdf8', 'dark')).toBe('#38bdf8')
    expect(clampCustomTextColorForTheme('#38bdf8', 'light')).toBe('#38bdf8')

    // resolveWsColorCss derives 20%/12% rgba background while preserving faithful barCss
    const ws = { id: 'ws-1', path: 'd:/a', defaultSwatch: 'coral' as const }
    const presetCol = resolveWsColorCss(ws, {}, 'dark')
    expect(presetCol).toMatchObject({
      value: 'coral',
      isCustom: false,
      isOverridden: false,
      barCss: 'var(--sc-ws-coral)',
      bgCss: 'var(--sc-ws-coral-bg)',
      hexPreview: '#db7485',
    })

    const customDark = resolveWsColorCss(ws, { 'ws-1': '#080814' }, 'dark')
    expect(customDark).toMatchObject({
      value: '#080814',
      isCustom: true,
      isOverridden: true,
      barCss: '#080814',
      bgCss: 'rgba(8, 8, 20, 0.2)',
      textCss: darkText,
      hexPreview: '#080814',
    })

    const customLight = resolveWsColorCss(ws, { 'ws-1': '#080814' }, 'light')
    expect(customLight.bgCss).toBe('rgba(8, 8, 20, 0.12)')
    expect(customLight.textCss).toBe('#080814')
  })

  it('resolves block label pairs and tooltip session labels with untitled deduplication', () => {
    const named = sampleBlock({
      sessionTitle: '抽离会话日程插件',
      title: '把日程模块从旧仓库拆出来',
      workspaceName: 'dsh-session-cal',
    })
    expect(resolveBlockLabelPair(named, 'session')).toEqual({
      primary: '抽离会话日程插件',
      alternate: 'dsh-session-cal',
      canSwap: true,
    })
    expect(resolveBlockLabelPair(named, 'workspace')).toEqual({
      primary: 'dsh-session-cal',
      alternate: '抽离会话日程插件',
      canSwap: true,
    })
    expect(resolveBlockSessionLabel(named)).toBe('抽离会话日程插件')

    // Untitled session where sessionTitle fell back to block.title -> deduplicates to workspaceName
    const untitled = sampleBlock({
      sessionTitle: '确认 Node 26 加载 wasm 是否有警告',
      title: '确认 Node 26 加载 wasm 是否有警告',
      workspaceName: 'dsh-pinocchio',
    })
    expect(resolveBlockLabelPair(untitled, 'session')).toEqual({
      primary: 'dsh-pinocchio',
      alternate: '',
      canSwap: false,
    })
    expect(resolveBlockLabelPair(untitled, 'workspace')).toEqual({
      primary: 'dsh-pinocchio',
      alternate: '',
      canSwap: false,
    })
    expect(resolveBlockSessionLabel(untitled)).toBe('dsh-pinocchio')

    // Empty sessionTitle -> falls back to workspaceName
    const emptySess = sampleBlock({
      sessionTitle: '   ',
      title: 'Hello prompt',
      workspaceName: 'pixel-town',
    })
    expect(resolveBlockLabelPair(emptySess, 'session')).toEqual({
      primary: 'pixel-town',
      alternate: '',
      canSwap: false,
    })
    expect(resolveBlockSessionLabel(emptySess)).toBe('pixel-town')

    // Identical sessionTitle and workspaceName -> single non-swapping label
    const sameAsWs = sampleBlock({
      sessionTitle: 'pixel-town',
      title: 'Refine winter grain output',
      workspaceName: 'pixel-town',
    })
    expect(resolveBlockLabelPair(sameAsWs, 'session')).toEqual({
      primary: 'pixel-town',
      alternate: '',
      canSwap: false,
    })
    expect(resolveBlockSessionLabel(sameAsWs)).toBe('pixel-town')

    // Missing workspaceName -> keeps distinct sessionTitle without swap
    const noWs = sampleBlock({
      sessionTitle: 'Standalone session',
      title: 'First prompt',
      workspaceName: '   ',
    })
    expect(resolveBlockLabelPair(noWs, 'session')).toEqual({
      primary: 'Standalone session',
      alternate: '',
      canSwap: false,
    })
    expect(resolveBlockSessionLabel(noWs)).toBe('Standalone session')

    // Both sessionTitle and workspaceName empty -> falls back to title without blank label
    const allEmpty = sampleBlock({
      sessionTitle: '',
      title: 'Fallback prompt',
      workspaceName: '',
    })
    expect(resolveBlockLabelPair(allEmpty, 'session')).toEqual({
      primary: 'Fallback prompt',
      alternate: '',
      canSwap: false,
    })
    expect(resolveBlockSessionLabel(allEmpty)).toBe('Fallback prompt')
  })
})
