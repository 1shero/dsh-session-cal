import { describe, expect, it } from 'vitest'
import {
  SCHEDULE_WS_SWATCH_KEYS,
  analyzeCrossSessionTurnOwnership,
  assignCollisionFreeSwatches,
  buildMonthPips,
  buildSessionScheduleBlocks,
  computeDurationStats,
  defaultSwatchForWorkspaceKey,
  filterForkInheritedTurns,
  foldSystemWakeupTurns,
  packDayBlocks,
  splitOvernightTurn,
  splitTurnsBySilentGap,
} from '../src/shared/schedule-engine'
import type { IndexedTurnRow, ScheduleBlock } from '../src/shared/types'

const TZ_UTC8 = -480 // Asia/Shanghai UTC+8

function utc8Ms(y: number, m: number, d: number, hh: number, mm: number): number {
  return Date.UTC(y, m - 1, d, hh - 8, mm, 0, 0)
}

function makeTurn(overrides: Partial<IndexedTurnRow>): IndexedTurnRow {
  return {
    sessionId: 's1',
    seq: 10,
    startSeq: 9,
    endSeq: 10,
    turn: 1,
    startTs: utc8Ms(2026, 12, 16, 10, 0),
    endTs: utc8Ms(2026, 12, 16, 10, 10),
    triggerKind: 'human',
    userPreview: 'Implement feature',
    replyPreview: 'Done.',
    fileCount: 0,
    files: [],
    isInFlight: false,
    ...overrides,
  }
}

describe('schedule-engine', () => {
  it('assigns deterministic 16-color mineral swatches via FNV-1a and collision-free createdAt ordering', () => {
    expect(SCHEDULE_WS_SWATCH_KEYS).toHaveLength(16)
    expect(SCHEDULE_WS_SWATCH_KEYS.slice(0, 8)).toEqual([
      'teal',
      'ochre',
      'indigo',
      'terracotta',
      'moss',
      'plum',
      'umber',
      'steel',
    ])
    const a = defaultSwatchForWorkspaceKey('d:/proj-alpha')
    const b = defaultSwatchForWorkspaceKey('D:/PROJ-ALPHA')
    expect(a).toBe(b)

    // 16 distinct workspaces get 16 unique colors with zero collisions
    const ws16 = Array.from({ length: 16 }, (_, i) => ({
      id: `ws-${i}`,
      path: `d:/proj-${String(15 - i).padStart(2, '0')}`,
      createdAt: 1_700_000_000_000 + i * 1000,
    }))
    const assigned16 = assignCollisionFreeSwatches(ws16)
    expect(new Set(assigned16.values()).size).toBe(16)

    // Adding a 17th newer workspace must NEVER shift any existing workspace's assigned swatch
    const assigned17 = assignCollisionFreeSwatches([
      ...ws16,
      { id: 'ws-new', path: 'd:/aaa-brand-new', createdAt: 1_700_000_999_000 },
    ])
    for (const w of ws16) {
      expect(assigned17.get(w.id)).toBe(assigned16.get(w.id))
    }
    expect(assigned17.get('ws-new')).toBe(SCHEDULE_WS_SWATCH_KEYS[0])
  })

  it('splits overnight spans cleanly across local midnight with partIdx/partTotal', () => {
    const s = utc8Ms(2026, 12, 15, 23, 30)
    const e = utc8Ms(2026, 12, 16, 1, 15)
    const slices = splitOvernightTurn(s, e, TZ_UTC8)
    expect(slices).toHaveLength(2)
    expect(slices[0]).toMatchObject({
      date: '2026-12-15',
      startMin: 23 * 60 + 30,
      endMin: 1440,
      partIdx: 1,
      partTotal: 2,
    })
    expect(slices[1]).toMatchObject({ date: '2026-12-16', startMin: 0, endMin: 75, partIdx: 2, partTotal: 2 })
  })

  it('clusters turns by configurable silent gap (15/30/60m)', () => {
    const turns = [
      makeTurn({ seq: 1, startTs: utc8Ms(2026, 12, 16, 10, 0), endTs: utc8Ms(2026, 12, 16, 10, 10) }),
      makeTurn({ seq: 2, startTs: utc8Ms(2026, 12, 16, 10, 30), endTs: utc8Ms(2026, 12, 16, 10, 40) }), // 20m gap
      makeTurn({ seq: 3, startTs: utc8Ms(2026, 12, 16, 11, 25), endTs: utc8Ms(2026, 12, 16, 11, 35) }), // 45m gap
    ]
    expect(splitTurnsBySilentGap(turns, 15)).toHaveLength(3)
    expect(splitTurnsBySilentGap(turns, 30)).toHaveLength(2)
    expect(splitTurnsBySilentGap(turns, 60)).toHaveLength(1)
  })

  it('folds system wakeups silently into preceding human message while preserving cron rows', () => {
    const turns = [
      makeTurn({
        turn: 1,
        startSeq: 1,
        seq: 2,
        endSeq: 2,
        startTs: utc8Ms(2026, 12, 16, 10, 0),
        endTs: utc8Ms(2026, 12, 16, 10, 5),
        triggerKind: 'human',
        userPreview: 'Run parallel subagents',
        files: ['a.ts'],
      }),
      makeTurn({
        turn: 2,
        startSeq: 3,
        seq: 4,
        endSeq: 5,
        startTs: utc8Ms(2026, 12, 16, 10, 6),
        endTs: utc8Ms(2026, 12, 16, 10, 12),
        triggerKind: 'subagent-settled',
        userPreview: 'subagent completed',
        replyPreview: 'Merged subagent output.',
        files: ['b.ts'],
      }),
      makeTurn({
        turn: 3,
        startSeq: 6,
        seq: 7,
        endSeq: 8,
        startTs: utc8Ms(2026, 12, 16, 10, 13),
        endTs: utc8Ms(2026, 12, 16, 10, 18),
        triggerKind: 'tool-jobs',
        userPreview: 'job finished',
      }),
      makeTurn({
        turn: 4,
        startSeq: 9,
        seq: 10,
        endSeq: 10,
        startTs: utc8Ms(2026, 12, 16, 10, 20),
        endTs: utc8Ms(2026, 12, 16, 10, 25),
        triggerKind: 'cron',
        userPreview: 'Check CI status',
      }),
    ]

    const folded = foldSystemWakeupTurns(turns, { sessionTitle: 'Fallback Title', tzOffsetMin: TZ_UTC8 })
    expect(folded).toHaveLength(2)
    expect(folded[0]).toMatchObject({
      index: 1,
      turn: 1,
      endTurn: 3,
      turnSpan: 3,
      endSeq: 8,
      endTs: utc8Ms(2026, 12, 16, 10, 18),
      triggerKind: 'human',
      isScheduled: false,
      foldedCount: 2,
      foldedKinds: ['subagent-settled', 'tool-jobs'],
      files: ['a.ts', 'b.ts'],
    })
    expect(folded[1]).toMatchObject({
      index: 2,
      turn: 4,
      triggerKind: 'cron',
      isScheduled: true,
      userPreview: 'Check CI status',
    })
  })

  it('falls back to session title when a cluster has zero human text', () => {
    const turns = [makeTurn({ triggerKind: 'subagent-settled', userPreview: '' })]
    const folded = foldSystemWakeupTurns(turns, {
      sessionTitle: 'Background Migration',
      tzOffsetMin: TZ_UTC8,
    })
    expect(folded).toHaveLength(1)
    expect(folded[0].isFallback).toBe(true)
    expect(folded[0].userPreview).toBe('Background Migration')
  })

  it('deduplicates forked sessions using Active Mainline Priority (deepest -> latest) and sets sharedForkCount', () => {
    const sharedTurn = makeTurn({
      seq: 2,
      startTs: utc8Ms(2026, 12, 16, 9, 0),
      userPreview: 'Shared prompt',
      replyPreview: 'Shared answer',
    })
    const childExtra1 = makeTurn({
      sessionId: 'child',
      seq: 4,
      startTs: utc8Ms(2026, 12, 16, 9, 10),
      userPreview: 'Extra 1',
    })
    const childExtra2 = makeTurn({
      sessionId: 'child',
      seq: 6,
      startTs: utc8Ms(2026, 12, 16, 9, 20),
      userPreview: 'Extra 2',
    })

    const { ownerByFp, sharedCountByFp } = analyzeCrossSessionTurnOwnership([
      { sessionId: 'parent', turnCount: 1, updatedAt: 100, turns: [sharedTurn] },
      { sessionId: 'child', turnCount: 3, updatedAt: 200, turns: [sharedTurn, childExtra1, childExtra2] },
    ])

    const parentFiltered = filterForkInheritedTurns([sharedTurn], {
      sessionId: 'parent',
      ownerByFp,
      sharedCountByFp,
    })
    const childFiltered = filterForkInheritedTurns([sharedTurn, childExtra1, childExtra2], {
      sessionId: 'child',
      ownerByFp,
      sharedCountByFp,
    })

    expect(parentFiltered.turns).toHaveLength(0)
    expect(childFiltered.turns).toHaveLength(3)
    expect(childFiltered.sharedForkCount).toBe(1)
  })

  it('builds Stage 0 blocks with multiple user messages, computes interval-union net duration, packs 42px cards, and builds workspace pips', () => {
    const turns = [
      makeTurn({
        turn: 1,
        startSeq: 1,
        seq: 2,
        endSeq: 2,
        startTs: utc8Ms(2026, 12, 16, 14, 0),
        endTs: utc8Ms(2026, 12, 16, 14, 20),
        userPreview: 'Msg 1',
        files: ['src/a.ts'],
      }),
      makeTurn({
        turn: 2,
        startSeq: 3,
        seq: 4,
        endSeq: 4,
        startTs: utc8Ms(2026, 12, 16, 14, 30),
        endTs: utc8Ms(2026, 12, 16, 14, 50),
        userPreview: 'Msg 2',
        files: ['src/b.ts'],
      }),
    ]
    const blocks = buildSessionScheduleBlocks({
      sessionId: 's1',
      sessionTitle: 'Refactor',
      workspaceId: 'ws1',
      workspaceName: 'session-cal',
      workspacePath: 'd:/dsh-session-cal',
      turns,
      gapMinutes: 30,
      tzOffsetMin: TZ_UTC8,
    })
    expect(blocks).toHaveLength(1)
    expect(blocks[0].messageCount).toBe(2)
    expect(blocks[0].files).toEqual(['src/a.ts', 'src/b.ts'])
    expect(blocks[0].startMin).toBe(14 * 60)
    expect(blocks[0].endMin).toBe(14 * 60 + 50)

    // Interval union: [14:00-14:50] (50m) + [14:20-15:00] (40m) -> net 60m, raw 90m, overlap 30m
    const stats = computeDurationStats([
      { date: '2026-12-16', startMin: 840, endMin: 890 },
      { date: '2026-12-16', startMin: 860, endMin: 900 },
    ])
    expect(stats).toEqual({ netMinutes: 60, rawMinutes: 90, overlapMinutes: 30 })

    // 42px visual-bottom packing: two 10-minute blocks 20m apart must share columns (visual height is ~39.4m)
    const b1: ScheduleBlock = { ...blocks[0], id: 'b1', startMin: 600, endMin: 610 }
    const b2: ScheduleBlock = { ...blocks[0], id: 'b2', startMin: 620, endMin: 630 }
    const packed = packDayBlocks([b1, b2])
    expect(packed[0].totalCols).toBe(2)
    expect(packed[1].totalCols).toBe(2)
    expect(packed[0].col).not.toBe(packed[1].col)

    const pips = buildMonthPips(blocks, new Map([['ws1', 'teal']]))
    expect(pips['2026-12-16']).toEqual([{ workspaceId: 'ws1', swatch: 'teal' }])
  })

  it('does not duplicate turns landing exactly on midnight across adjacent day slices and honors custom detail char limits', () => {
    const day1EndMidnight = utc8Ms(2026, 12, 16, 0, 0)
    const turns = [
      makeTurn({
        turn: 1,
        startSeq: 1,
        seq: 2,
        endSeq: 2,
        startTs: utc8Ms(2026, 12, 15, 23, 50),
        endTs: day1EndMidnight,
        userPreview: 'Before midnight',
      }),
      makeTurn({
        turn: 2,
        startSeq: 3,
        seq: 4,
        endSeq: 4,
        startTs: day1EndMidnight,
        endTs: utc8Ms(2026, 12, 16, 0, 10),
        userPreview: 'At midnight',
      }),
    ]
    const blocks = buildSessionScheduleBlocks({
      sessionId: 's-midnight',
      workspaceId: 'ws1',
      workspaceName: 'app',
      workspacePath: 'd:/app',
      turns,
      gapMinutes: 30,
      tzOffsetMin: TZ_UTC8,
    })
    expect(blocks).toHaveLength(2)
    expect(blocks[0].date).toBe('2026-12-15')
    expect(blocks[0].messages.map((m) => m.userPreview)).toEqual(['Before midnight'])
    expect(blocks[1].date).toBe('2026-12-16')
    expect(blocks[1].messages.map((m) => m.userPreview)).toEqual(['At midnight'])

    const longPrompt = 'P'.repeat(420)
    const longReply = 'R'.repeat(350)
    const foldedDefault = foldSystemWakeupTurns([
      makeTurn({ userPreview: longPrompt, replyPreview: longReply }),
    ])
    expect(foldedDefault[0].userPreview.length).toBeLessThanOrEqual(144)
    expect(foldedDefault[0].replyPreview.length).toBeLessThanOrEqual(140)

    const foldedDetail = foldSystemWakeupTurns(
      [makeTurn({ userPreview: longPrompt, replyPreview: longReply })],
      { maxUserChars: 1800, maxReplyChars: 600 },
    )
    expect(foldedDetail[0].userPreview).toBe(longPrompt)
    expect(foldedDetail[0].replyPreview).toBe(longReply)
  })
})
