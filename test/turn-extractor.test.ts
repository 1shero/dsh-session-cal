import { describe, expect, it } from 'vitest'
import { extractTurnsFromEventRecords } from '../src/shared/turn-extractor'

describe('extractTurnsFromEventRecords', () => {
  it('reconstructs canonical seq-anchored turns, joins multi-part replies, and records touched files', () => {
    const records = [
      { seq: 1, type: 'turn/start', time: 1000, data: { turn: 1 } },
      {
        seq: 2,
        type: 'user/message',
        time: 1000,
        data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Add calendar view' }] },
      },
      {
        seq: 3,
        type: 'tool/call',
        time: 2000,
        data: { callId: 'c1', name: 'write_file', arguments: { path: 'src/view.tsx' } },
      },
      { seq: 4, type: 'tool/result', time: 2500, data: { callId: 'c1', output: 'ok' } },
      {
        seq: 5,
        type: 'assistant/message',
        time: 3000,
        data: {
          message: {
            role: 'assistant',
            content: [
              { type: 'text', text: 'First paragraph.' },
              { type: 'tool-call', id: 'c2', name: 'edit_file', input: { file_path: 'src/styles.ts' } },
              { type: 'text', text: 'Second paragraph.' },
            ],
          },
        },
      },
      { seq: 6, type: 'turn/end', time: 3100, data: { reason: { kind: 'done' } } },
    ]

    const turns = extractTurnsFromEventRecords(records)
    expect(turns).toHaveLength(1)
    expect(turns[0]).toMatchObject({
      turn: 1,
      startSeq: 2,
      seq: 5,
      endSeq: 5,
      ts: 1000,
      endTs: 3000,
      triggerKind: 'human',
      userText: 'Add calendar view',
      fullText: 'First paragraph.\n\nSecond paragraph.',
      files: ['src/view.tsx', 'src/styles.ts'],
      fileCount: 2,
      isInFlight: false,
    })
  })

  it('skips compaction/prune replayed tool/result events so old turns keep original endSeq/endTs (Pitfall #44)', () => {
    const records = [
      { seq: 10, type: 'user/message', time: 10_000, data: { content: 'Fix bug' } },
      {
        seq: 11,
        type: 'tool/call',
        time: 11_000,
        data: { callId: 'call-old', name: 'edit', arguments: { path: 'a.ts' } },
      },
      { seq: 12, type: 'tool/result', time: 12_000, data: { callId: 'call-old', output: 'done' } },
      {
        seq: 13,
        type: 'assistant/message',
        time: 13_000,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Fixed.' }] } },
      },
      // Later compaction replays pruned tool/result with future seq/time
      { seq: 500, type: 'compaction/prune', time: 999_000, data: { toolCallIds: ['call-old'] } },
      { seq: 501, type: 'tool/result', time: 999_100, data: { callId: 'call-old', output: '[pruned]' } },
    ]

    const turns = extractTurnsFromEventRecords(records)
    expect(turns).toHaveLength(1)
    expect(turns[0].endSeq).toBe(13)
    expect(turns[0].endTs).toBe(13_000)
  })

  it('ignores silent internal user/message kinds and preserves triggerKind for wakeups & cron', () => {
    const records = [
      {
        seq: 1,
        type: 'user/message',
        time: 1000,
        data: { source: { kind: 'runtime-context' }, content: 'noise' },
      },
      {
        seq: 2,
        type: 'user/message',
        time: 2000,
        data: { source: { kind: 'user' }, content: 'Real prompt' },
      },
      {
        seq: 3,
        type: 'assistant/message',
        time: 3000,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Started subagent' }] } },
      },
      {
        seq: 4,
        type: 'user/message',
        time: 4000,
        data: { source: { kind: 'subagent-settled' }, content: 'Subagent done' },
      },
      {
        seq: 5,
        type: 'assistant/message',
        time: 5000,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Summarized result' }] } },
      },
      {
        seq: 6,
        type: 'user/message',
        time: 6000,
        data: { source: { kind: 'cron' }, content: 'Daily digest' },
      },
      {
        seq: 7,
        type: 'assistant/message',
        time: 7000,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Digest ready' }] } },
      },
    ]

    const turns = extractTurnsFromEventRecords(records)
    expect(turns).toHaveLength(3)
    expect(turns.map((t) => t.triggerKind)).toEqual(['human', 'subagent-settled', 'cron'])
  })

  it('includes trailing in-flight turn only when includeInFlight is true', () => {
    const records = [
      { seq: 1, type: 'user/message', time: 1000, data: { content: 'Done turn' } },
      {
        seq: 2,
        type: 'assistant/message',
        time: 2000,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Ok' }] } },
      },
      { seq: 3, type: 'user/message', time: 5000, data: { content: 'Currently streaming...' } },
    ]

    expect(extractTurnsFromEventRecords(records, { includeInFlight: false })).toHaveLength(1)
    const withTail = extractTurnsFromEventRecords(records, { includeInFlight: true })
    expect(withTail).toHaveLength(2)
    expect(withTail[1].isInFlight).toBe(true)
    expect(withTail[1].userText).toBe('Currently streaming...')
  })

  it('does not merge a cancelled turn with a later user message hours later', () => {
    const t0111 = Date.UTC(2026, 11, 4, 1, 11, 0)
    const t1952 = Date.UTC(2026, 11, 4, 19, 52, 0)
    const t1953 = Date.UTC(2026, 11, 4, 19, 53, 0)
    const records = [
      { seq: 1, type: 'turn/start', time: t0111, data: { turn: 1 } },
      { seq: 2, type: 'user/message', time: t0111, data: { content: 'Write bio into docx' } },
      { seq: 3, type: 'turn/end', time: t0111 + 2000, data: { reason: { kind: 'aborted' } } },
      { seq: 4, type: 'turn/start', time: t1952, data: { turn: 2 } },
      { seq: 5, type: 'user/message', time: t1952, data: { content: 'What time is it?' } },
      {
        seq: 6,
        type: 'assistant/message',
        time: t1953,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'It is 19:52.' }] } },
      },
      { seq: 7, type: 'turn/end', time: t1953 + 500, data: { reason: { kind: 'done' } } },
    ]

    const turns = extractTurnsFromEventRecords(records, { includeInFlight: true })
    expect(turns).toHaveLength(1)
    expect(turns[0]).toMatchObject({
      startSeq: 5,
      endSeq: 6,
      ts: t1952,
      endTs: t1953,
      userText: 'What time is it?',
      fullText: 'It is 19:52.',
      isInFlight: false,
    })
  })

  it('splits consecutive un-replied user messages separated by a long gap even without turn/end', () => {
    const t1 = Date.UTC(2026, 11, 4, 1, 11, 0)
    const t2 = Date.UTC(2026, 11, 4, 19, 52, 0)
    const t3 = Date.UTC(2026, 11, 4, 19, 53, 0)
    const records = [
      { seq: 1, type: 'user/message', time: t1, data: { content: 'Cancelled without turn/end' } },
      { seq: 2, type: 'user/message', time: t2, data: { content: 'Fresh prompt' } },
      {
        seq: 3,
        type: 'assistant/message',
        time: t3,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Done.' }] } },
      },
    ]

    const turns = extractTurnsFromEventRecords(records)
    expect(turns).toHaveLength(1)
    expect(turns[0].ts).toBe(t2)
    expect(turns[0].endTs).toBe(t3)
    expect(turns[0].userText).toBe('Fresh prompt')
  })

  it('still merges rapid same-turn steered user messages before first assistant reply', () => {
    const t1 = Date.UTC(2026, 11, 4, 14, 0, 0)
    const records = [
      { seq: 1, type: 'turn/start', time: t1, data: { turn: 1 } },
      { seq: 2, type: 'user/message', time: t1, data: { content: 'Fix bug' } },
      { seq: 3, type: 'user/message', time: t1 + 15_000, data: { content: 'Also add a test' } },
      {
        seq: 4,
        type: 'assistant/message',
        time: t1 + 45_000,
        data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Both done.' }] } },
      },
      { seq: 5, type: 'turn/end', time: t1 + 46_000, data: { reason: { kind: 'done' } } },
    ]

    const turns = extractTurnsFromEventRecords(records)
    expect(turns).toHaveLength(1)
    expect(turns[0].userText).toBe('Fix bug\n\nAlso add a test')
    expect(turns[0].ts).toBe(t1)
    expect(turns[0].endTs).toBe(t1 + 45_000)
  })

  it('caps delayed cancel turn/end so an overnight abort does not stretch endTs across idle hours', () => {
    const t1 = Date.UTC(2026, 11, 4, 1, 11, 0)
    const tCancel = Date.UTC(2026, 11, 4, 19, 52, 0)
    const records = [
      { seq: 1, type: 'turn/start', time: t1, data: { turn: 1 } },
      { seq: 2, type: 'user/message', time: t1, data: { content: 'Edit file' } },
      {
        seq: 3,
        type: 'tool/call',
        time: t1 + 30_000,
        data: { callId: 'c1', name: 'edit_file', arguments: { path: 'a.ts' } },
      },
      { seq: 4, type: 'turn/end', time: tCancel, data: { reason: { kind: 'aborted' } } },
    ]

    const turns = extractTurnsFromEventRecords(records, { includeInFlight: true })
    expect(turns).toHaveLength(1)
    expect(turns[0].ts).toBe(t1)
    expect(turns[0].endTs).toBe(t1 + 30_000)
    expect(turns[0].isInFlight).toBe(false)
  })
})
