import { describe, expect, it } from 'vitest'
import {
  computePopoverPosition,
  computeRequestWindowMs,
  filterScheduleBlocks,
  formatAgendaDayLabel,
  formatShortMD,
  get3DayBucketEnd,
  getActiveWorkspaceIdsInWindow,
  getAgendaDates,
  getVisibleDates,
  matchScheduleBlock,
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
})
