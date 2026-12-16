import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { openPathViaHost, type SessionAddress } from '../src/host/host-compat'
import { createScheduleService, type SessionEventsRequest } from '../src/host/schedule-service'
import { createScheduleStore } from '../src/host/schedule-store'
import { createSettingsStore } from '../src/host/settings-store'

const tempDirs: string[] = []

async function makeTempDir(): Promise<string> {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'dsh-sc-svc-'))
  tempDirs.push(dir)
  return dir
}

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!
    await fsp.rm(dir, { recursive: true, force: true }).catch(() => {})
  }
})

const TZ_UTC8 = -480
function utc8Ms(y: number, m: number, d: number, hh: number, mm: number): number {
  return Date.UTC(y, m - 1, d, hh - 8, mm, 0, 0)
}

function addressSessionId(addr: SessionAddress): string {
  return addr.kind === 'subagent' ? addr.childSessionId : addr.sessionId
}

describe('schedule-service (real DSH Host contracts)', () => {
  it('excludes permanently hidden workspaces BEFORE event scanning and uses real DSH address + beforeSeq pagination', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })
    const settingsStore = createSettingsStore(dir)
    await settingsStore.save({
      hiddenWorkspaceIds: ['ws-hidden'],
      hiddenPathPrefixes: ['D:\\scratch'],
      hideInternalByDefault: true,
    })

    const scannedIds: string[] = []
    const t1 = utc8Ms(2026, 12, 16, 10, 0)
    const t2 = utc8Ms(2026, 12, 16, 10, 15)
    const t3 = utc8Ms(2026, 12, 16, 10, 25)

    const sc = {
      list: vi.fn(async () => [
        {
          sessionId: 's-visible',
          cwd: 'D:\\work\\app\\sub',
          updatedAt: t3,
          projections: { asOfSeq: 20, values: { title: 'App Work' } },
        },
        { sessionId: 's-hidden-id', cwd: 'D:\\work\\secret', updatedAt: t2, projections: { asOfSeq: 10 } },
        {
          sessionId: 's-hidden-prefix',
          cwd: 'D:\\scratch\\test-a',
          updatedAt: t2,
          projections: { asOfSeq: 10 },
        },
        {
          sessionId: 's-side',
          cwd: 'D:\\work\\app',
          origin: 'side',
          parentSessionId: 's-visible',
          updatedAt: t2,
          projections: { asOfSeq: 10 },
        },
        {
          sessionId: 's-sub',
          cwd: 'D:\\work\\app',
          origin: 'subagent',
          parentSessionId: 's-visible',
          updatedAt: t2,
          projections: { asOfSeq: 10 },
        },
      ]),
      events: vi.fn(async (req: SessionEventsRequest) => {
        const sid = addressSessionId(req.address)
        if (!scannedIds.includes(sid)) scannedIds.push(sid)

        // Simulate real DSH 2-page backwards `beforeSeq` pagination for `s-visible`
        if (sid === 's-visible' && req.beforeSeq === undefined) {
          return {
            records: [
              { seq: 15, type: 'user/message', time: t2, data: { content: 'Second prompt' } },
              {
                seq: 20,
                type: 'assistant/message',
                time: t3,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Second reply.' }] } },
              },
            ],
            hasMore: true,
          }
        }
        if (sid === 's-visible' && req.beforeSeq === 15) {
          return {
            records: [
              { seq: 5, type: 'user/message', time: t1, data: { content: 'First prompt' } },
              {
                seq: 6,
                type: 'tool/call',
                time: t1 + 30_000,
                data: { callId: 'c1', name: 'edit_file', arguments: { path: 'src/app.ts' } },
              },
              {
                seq: 10,
                type: 'assistant/message',
                time: t1 + 60_000,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'First reply.' }] } },
              },
            ],
            hasMore: false,
          }
        }
        return {
          records: [
            { seq: 1, type: 'user/message', time: t1, data: { content: `Prompt for ${sid}` } },
            {
              seq: 2,
              type: 'assistant/message',
              time: t2,
              data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Done.' }] } },
            },
          ],
          hasMore: false,
        }
      }),
    }

    const svc = createScheduleService({
      getSessionController: () => sc,
      getWorkspaces: () => [
        { workspaceId: 'ws-app', title: 'app', path: 'D:\\work\\app', updatedAt: t3 },
        { workspaceId: 'ws-hidden', title: 'secret', path: 'D:\\work\\secret', updatedAt: t2 },
        { workspaceId: 'ws-scratch', title: 'test-a', path: 'D:\\scratch\\test-a', updatedAt: t2 },
      ],
      getArchivedSessionIds: () => [],
      store,
      settingsStore,
      now: () => t3 + 60_000,
    })

    try {
      const res = await svc.getSchedule({
        rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
        rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
        monthStartMs: utc8Ms(2026, 12, 1, 0, 0),
        monthEndMs: utc8Ms(2026, 12, 31, 23, 59),
        tzOffsetMin: TZ_UTC8,
        includeSidechat: false,
        includeSubagent: false,
      })

      // list() received { includeArchived: true, includeBlank: false }
      expect(sc.list).toHaveBeenCalledWith({ includeArchived: true, includeBlank: false }, expect.anything())

      // Only s-visible was scanned; hidden workspaces & off-by-default sidechat/subagent were NEVER scanned
      expect(scannedIds).toEqual(['s-visible'])
      // Normal session used `{ kind: 'session', sessionId: 's-visible' }` and `maxMessages: 2000`
      expect(sc.events.mock.calls[0]?.[0]).toEqual({
        address: { kind: 'session', sessionId: 's-visible' },
        maxMessages: 2000,
      })
      // Second page requested `beforeSeq: 15`
      expect(sc.events.mock.calls[1]?.[0]).toEqual({
        address: { kind: 'session', sessionId: 's-visible' },
        maxMessages: 2000,
        beforeSeq: 15,
      })

      // Longest-prefix workspace matching attributed `D:\work\app\sub` to `ws-app`
      expect(res.workspaces.map((w) => w.id)).toEqual(['ws-app'])
      expect(res.blocks).toHaveLength(1)
      expect(res.blocks[0].sessionId).toBe('s-visible')
      expect(res.blocks[0].messageCount).toBe(2)
      expect(res.blocks[0].messages.map((m) => m.userPreview)).toEqual(['First prompt', 'Second prompt'])
      expect(res.blocks[0].files).toEqual(['src/app.ts'])

      // Detail for permanently excluded session is rejected
      const deniedDetail = await svc.getScheduleDetail({ sessionId: 's-hidden-id' })
      expect(deniedDetail.ok).toBe(false)

      // Detail for visible session returns both user messages in ascending seq order
      const okDetail = await svc.getScheduleDetail({ sessionId: 's-visible', startSeq: 5, endSeq: 20 })
      expect(okDetail.ok).toBe(true)
      expect(okDetail.turns?.map((t) => t.userText)).toEqual(['First prompt', 'Second prompt'])
      expect(okDetail.files).toEqual(['src/app.ts'])

      // Known workspaces lists ALL workspaces with exclusion flags so user can unhide them
      const known = await svc.listKnownWorkspaces()
      expect(known.find((w) => w.id === 'ws-hidden')?.hiddenById).toBe(true)
      expect(known.find((w) => w.id === 'ws-scratch')?.hiddenByPrefix).toBe(true)

      // Enabling includeSubagent sends exact DSH 0.3.0+ durable subagent address (`childSessionId` + `mode: 'unknown'`)
      await svc.getSchedule({
        rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
        rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
        tzOffsetMin: TZ_UTC8,
        includeSubagent: true,
      })
      const subCall = sc.events.mock.calls.find(
        (c) => c[0].address.kind === 'subagent' && c[0].address.childSessionId === 's-sub',
      )
      expect(subCall?.[0].address).toEqual({
        kind: 'subagent',
        parentSessionId: 's-visible',
        childSessionId: 's-sub',
        mode: 'unknown',
      })
    } finally {
      svc.dispose()
      await store.close()
    }
  })

  it('calls desktopFiles.open({ path }, signal) and falls back to openWorkspacePath({ sessionId, path }, signal)', async () => {
    const open = vi.fn(async () => ({ ok: true }))
    const ctx1 = { get: (n: string) => (n === 'desktopFiles' ? { open } : null) }
    const res1 = await openPathViaHost(ctx1, 'D:\\work\\a.ts', 's1')
    expect(res1).toEqual({ ok: true, via: 'desktopFiles.open' })
    expect(open).toHaveBeenCalledWith({ path: 'D:\\work\\a.ts' }, expect.any(AbortSignal))

    const openWorkspacePath = vi.fn(async () => ({ ok: true }))
    const ctx2 = { get: (n: string) => (n === 'sessionController' ? { openWorkspacePath } : null) }
    const res2 = await openPathViaHost(ctx2, 'D:\\work\\a.ts', 's1')
    expect(res2).toEqual({ ok: true, via: 'sessionController.openWorkspacePath' })
    expect(openWorkspacePath).toHaveBeenCalledWith(
      { sessionId: 's1', path: 'D:\\work\\a.ts' },
      expect.any(AbortSignal),
    )
  })

  it('strictly excludes detached non-workspace sessions when workspace sessionIds[] exist and filters by title keywords', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })
    const settingsStore = createSettingsStore(dir)
    await settingsStore.save({
      hiddenWorkspaceIds: [],
      hiddenPathPrefixes: [],
      hiddenTitleKeywords: ['摘要器', 'smoke-skip'],
      hideInternalByDefault: true,
    })

    const scannedIds: string[] = []
    const t1 = utc8Ms(2026, 12, 16, 10, 0)
    const t2 = utc8Ms(2026, 12, 16, 10, 15)

    const sc = {
      list: vi.fn(async () => [
        {
          sessionId: 's-member',
          cwd: 'D:\\work\\app',
          updatedAt: t2,
          projections: { asOfSeq: 10, values: { title: 'Real Feature Work' } },
        },
        {
          sessionId: 's-detached-upstream',
          cwd: 'D:\\work\\app\\docs\\specs',
          updatedAt: t2,
          projections: { asOfSeq: 10, values: { title: 'Upstream Board' } },
        },
        {
          sessionId: 's-member-sub',
          cwd: 'D:\\work\\app',
          origin: 'subagent',
          parentSessionId: 's-member',
          updatedAt: t2,
          projections: { asOfSeq: 10 },
        },
        {
          sessionId: 's-kw-title',
          cwd: 'D:\\work\\app',
          updatedAt: t2,
          projections: { asOfSeq: 10, values: { title: 'Daily SMOKE-SKIP run' } },
        },
        {
          sessionId: 's-kw-prompt',
          cwd: 'D:\\work\\app',
          updatedAt: t2,
          projections: { asOfSeq: 10 },
        },
      ]),
      events: vi.fn(async (req: SessionEventsRequest) => {
        const sid = addressSessionId(req.address)
        scannedIds.push(sid)
        const prompt =
          sid === 's-kw-prompt' ? '你是工作区窄卡片的摘要器，请总结内容' : `Real user prompt for ${sid}`
        return {
          records: [
            { seq: 1, type: 'user/message', time: t1, data: { content: prompt } },
            {
              seq: 2,
              type: 'assistant/message',
              time: t2,
              data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Done.' }] } },
            },
          ],
          hasMore: false,
        }
      }),
    }

    const svc = createScheduleService({
      getSessionController: () => sc,
      getWorkspaces: () => [
        {
          workspaceId: 'ws-app',
          title: 'app',
          path: 'D:\\work\\app',
          updatedAt: t2,
          sessionIds: ['s-member', 's-kw-title', 's-kw-prompt'],
        },
      ],
      getArchivedSessionIds: () => [],
      store,
      settingsStore,
      now: () => t2 + 60_000,
    })

    try {
      const res = await svc.getSchedule({
        rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
        rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
        monthStartMs: utc8Ms(2026, 12, 1, 0, 0),
        monthEndMs: utc8Ms(2026, 12, 31, 23, 59),
        tzOffsetMin: TZ_UTC8,
        includeSubagent: true,
      })

      expect(scannedIds).not.toContain('s-detached-upstream')
      expect(scannedIds).not.toContain('s-kw-title')
      expect(res.blocks.map((b) => b.sessionId).sort()).toEqual(['s-member', 's-member-sub'])

      expect((await svc.getScheduleDetail({ sessionId: 's-detached-upstream' })).ok).toBe(false)
      expect((await svc.getScheduleDetail({ sessionId: 's-kw-title' })).ok).toBe(false)
      expect((await svc.getScheduleDetail({ sessionId: 's-kw-prompt' })).ok).toBe(false)
    } finally {
      svc.dispose()
      await store.close()
    }
  })

  it('rejects non-absolute paths, URI schemes, and control chars in openPathViaHost', async () => {
    const open = vi.fn(async () => ({ ok: true }))
    const ctx = { get: (n: string) => (n === 'desktopFiles' ? { open } : null) }

    for (const bad of [
      'relative/file.ts',
      '../escape.txt',
      'file:///C:/Windows/win.ini',
      'http://example.com',
      'ms-msdt:/id',
      'D:\\work\\bad\x00file.ts',
    ]) {
      const res = await openPathViaHost(ctx, bad, 's1')
      expect(res.ok).toBe(false)
    }
    expect(open).not.toHaveBeenCalled()

    expect((await openPathViaHost(ctx, '/usr/local/file.ts', 's1')).ok).toBe(true)
    expect((await openPathViaHost(ctx, '\\\\server\\share\\doc.md', 's1')).ok).toBe(true)
  })

  it('preserves >144-char detail text, excludes multi-week keyword sessions/forks consistently, preserves 0.2.2 subagents, and handles tri-state includeInternal', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })
    const settingsStore = createSettingsStore(dir)
    await settingsStore.save({
      hiddenWorkspaceIds: [],
      hiddenPathPrefixes: [],
      hiddenTitleKeywords: ['secret-keyword'],
      hideInternalByDefault: false,
    })

    const week1 = utc8Ms(2026, 11, 20, 10, 0)
    const week2 = utc8Ms(2026, 12, 16, 10, 0)
    const week2End = utc8Ms(2026, 12, 16, 10, 15)
    const longPrompt = `Long detailed user prompt: ${'A'.repeat(400)}`
    const longReply = `Long detailed assistant reply: ${'B'.repeat(320)}`

    const sc = {
      list: vi.fn(async () => [
        // Multi-week session whose week-1 opening prompt matches keyword, but week-2 turn does not
        {
          sessionId: 's-multiweek-hidden',
          cwd: 'D:\\work\\app',
          createdAt: week1,
          updatedAt: week2End,
          projections: { asOfSeq: 20 },
        },
        // Visible session sharing week-2 turn with a keyword-hidden fork that has more turns
        {
          sessionId: 's-visible-main',
          cwd: 'D:\\work\\app',
          createdAt: week2,
          updatedAt: week2End,
          projections: { asOfSeq: 10, values: { title: 'Visible Main' } },
        },
        {
          sessionId: 's-hidden-fork',
          cwd: 'D:\\work\\app',
          parentSessionId: 's-visible-main',
          createdAt: week2,
          updatedAt: week2End + 10_000,
          projections: { asOfSeq: 30 },
        },
        // Legacy 0.2.2 subagent with parentSessionId but NO origin field
        {
          sessionId: 's-legacy-sub',
          cwd: 'D:\\work\\app',
          parentSessionId: 's-visible-main',
          createdAt: week2,
          updatedAt: week2End,
          projections: { asOfSeq: 10, values: { title: 'Legacy Sub' } },
        },
        // Internal workspace session
        {
          sessionId: 's-internal',
          cwd: 'D:\\work\\internal-workspace\\router',
          createdAt: week2,
          updatedAt: week2End,
          projections: { asOfSeq: 10, values: { title: 'Internal Work' } },
        },
      ]),
      events: vi.fn(async (req: SessionEventsRequest) => {
        const sid = addressSessionId(req.address)
        if (sid === 's-multiweek-hidden') {
          return {
            records: [
              {
                seq: 1,
                type: 'user/message',
                time: week1,
                data: { content: 'contains secret-keyword here' },
              },
              {
                seq: 2,
                type: 'assistant/message',
                time: week1 + 60_000,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Ack.' }] } },
              },
              { seq: 15, type: 'user/message', time: week2, data: { content: 'Innocent week-2 message' } },
              {
                seq: 20,
                type: 'assistant/message',
                time: week2End,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Week-2 reply.' }] } },
              },
            ],
            hasMore: false,
          }
        }
        if (sid === 's-visible-main') {
          return {
            records: [
              { seq: 1, type: 'user/message', time: week2, data: { content: longPrompt } },
              {
                seq: 10,
                type: 'assistant/message',
                time: week2End,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: longReply }] } },
              },
            ],
            hasMore: false,
          }
        }
        if (sid === 's-hidden-fork') {
          return {
            records: [
              {
                seq: 1,
                type: 'user/message',
                time: week2 - 60_000,
                data: { content: 'opening secret-keyword fork prompt' },
              },
              {
                seq: 2,
                type: 'assistant/message',
                time: week2 - 30_000,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Ack fork.' }] } },
              },
              { seq: 5, type: 'user/message', time: week2, data: { content: longPrompt } },
              {
                seq: 10,
                type: 'assistant/message',
                time: week2End,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: longReply }] } },
              },
              {
                seq: 20,
                type: 'user/message',
                time: week2End + 1_000,
                data: { content: 'extra fork turn' },
              },
              {
                seq: 30,
                type: 'assistant/message',
                time: week2End + 5_000,
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Hidden fork.' }] } },
              },
            ],
            hasMore: false,
          }
        }
        return {
          records: [
            { seq: 1, type: 'user/message', time: week2, data: { content: `Task for ${sid}` } },
            {
              seq: 10,
              type: 'assistant/message',
              time: week2End,
              data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Done.' }] } },
            },
          ],
          hasMore: false,
        }
      }),
    }

    const svc = createScheduleService({
      getSessionController: () => sc,
      getWorkspaces: () => [
        {
          workspaceId: 'ws-app',
          title: 'app',
          path: 'D:\\work\\app',
          updatedAt: week2End,
          sessionIds: ['s-multiweek-hidden', 's-visible-main', 's-hidden-fork'],
        },
        {
          workspaceId: 'ws-int',
          title: 'router',
          path: 'D:\\work\\internal-workspace\\router',
          updatedAt: week2End,
          sessionIds: ['s-internal'],
        },
      ],
      getArchivedSessionIds: () => [],
      store,
      settingsStore,
      now: () => week2End + 60_000,
    })

    try {
      // 1. Default includeInternal (undefined) honors hideInternalByDefault: false -> includes s-internal
      const resDefault = await svc.getSchedule({
        rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
        rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
        monthStartMs: utc8Ms(2026, 12, 1, 0, 0),
        monthEndMs: utc8Ms(2026, 12, 31, 23, 59),
        tzOffsetMin: TZ_UTC8,
        includeSubagent: true,
      })
      expect(resDefault.hideInternalByDefault).toBe(false)
      const sidsDefault = resDefault.blocks.map((b) => b.sessionId).sort()
      // Multi-week hidden session excluded via turn-1 openingPrompt even though turn 1 is outside Dec window!
      expect(sidsDefault).not.toContain('s-multiweek-hidden')
      // Visible main kept its turn (hidden fork was excluded before fork ownership!)
      expect(sidsDefault).toContain('s-visible-main')
      // Legacy 0.2.2 subagent (no origin) inherited ancestor workspace membership!
      expect(sidsDefault).toContain('s-legacy-sub')
      // Internal workspace included when hideInternalByDefault === false and param omitted
      expect(sidsDefault).toContain('s-internal')

      // 2. Explicit includeInternal: false overrides hideInternalByDefault: false
      const resHideInt = await svc.getSchedule({
        rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
        rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
        tzOffsetMin: TZ_UTC8,
        includeInternal: false,
      })
      expect(resHideInt.blocks.map((b) => b.sessionId)).not.toContain('s-internal')

      // 3. Detail for later block of multi-week keyword-hidden session is rejected via turn-1 openingPrompt
      const deniedLaterBlock = await svc.getScheduleDetail({
        sessionId: 's-multiweek-hidden',
        startSeq: 15,
        endSeq: 20,
      })
      expect(deniedLaterBlock.ok).toBe(false)

      // 4. Detail for visible session preserves full >144-char prompt & >140-char reply
      const detail = await svc.getScheduleDetail({
        sessionId: 's-visible-main',
        startSeq: 1,
        endSeq: 10,
      })
      expect(detail.ok).toBe(true)
      expect(detail.turns?.[0]?.userText).toBe(longPrompt)
      expect(detail.turns?.[0]?.replyPreview).toBe(longReply)
    } finally {
      svc.dispose()
      await store.close()
    }
  })

  it('wakes queued scan waiters cleanly on dispose() without hanging', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })
    const settingsStore = createSettingsStore(dir)
    const t1 = utc8Ms(2026, 12, 16, 10, 0)

    const releaseBlockers: Array<() => void> = []
    const sids = ['s1', 's2', 's3', 's4', 's5']
    const sc = {
      list: vi.fn(async () =>
        sids.map((sessionId) => ({
          sessionId,
          cwd: 'D:\\work\\app',
          updatedAt: t1,
          projections: { asOfSeq: 5 },
        })),
      ),
      events: vi.fn(
        () =>
          new Promise<{ records: unknown[]; hasMore: boolean }>((resolve) => {
            releaseBlockers.push(() => resolve({ records: [], hasMore: false }))
          }),
      ),
    }

    const svc = createScheduleService({
      getSessionController: () => sc,
      getWorkspaces: () => [
        {
          workspaceId: 'ws-app',
          title: 'app',
          path: 'D:\\work\\app',
          updatedAt: t1,
          sessionIds: sids,
        },
      ],
      getArchivedSessionIds: () => [],
      store,
      settingsStore,
      now: () => t1 + 60_000,
    })

    const schedPromise = svc.getSchedule({
      rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
      rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
      tzOffsetMin: TZ_UTC8,
      budgetMs: 200,
    })
    // Trigger a detail scan that queues behind the 4 active scan slots
    const detailPromise = svc.getScheduleDetail({ sessionId: 's5' })
    await new Promise((r) => setTimeout(r, 25))
    svc.dispose()
    for (const fn of releaseBlockers) fn()

    const [schedRes, detailRes] = await Promise.all([schedPromise, detailPromise])
    expect(schedRes.partial).toBe(true)
    expect(detailRes.ok).toBe(true)
    await store.close()
  })

  it('uses incremental tail scanning for updated multi-page sessions, fast-path/bounded detail reads, and corrupt-session fingerprint backoff', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })
    const settingsStore = createSettingsStore(dir)

    const baseTs = utc8Ms(2026, 12, 16, 10, 0)
    let curNow = baseTs + 3_600_000
    let sessionTopSeq = 100
    let corruptAsOfSeq = 10
    let eventCallsForMulti = 0
    let corruptAttempts = 0
    const longTailPrompt = `Detailed follow-up: ${'Z'.repeat(300)}`

    const sc = {
      list: vi.fn(async () => [
        {
          sessionId: 's-multi',
          cwd: 'D:\\work\\app',
          createdAt: baseTs,
          updatedAt: baseTs + sessionTopSeq * 1000,
          projections: { asOfSeq: sessionTopSeq, values: { title: 'Long Multi-Page Session' } },
        },
        {
          sessionId: 's-corrupt',
          cwd: 'D:\\work\\app',
          createdAt: baseTs,
          updatedAt: baseTs + 10_000,
          projections: { asOfSeq: corruptAsOfSeq, values: { title: 'Corrupt Zstd Session' } },
        },
      ]),
      events: vi.fn(async (req: SessionEventsRequest) => {
        const sid = addressSessionId(req.address)
        if (sid === 's-corrupt') {
          corruptAttempts += 1
          throw new Error('stored log is corrupt: Error: corrupt Zstandard session log')
        }
        eventCallsForMulti += 1
        // 5+ pages of 20 seqs each (10 turns per page)
        const pageSize = 20
        const curTop = req.beforeSeq ? req.beforeSeq - 1 : sessionTopSeq
        const curBottom = Math.max(1, curTop - pageSize + 1)
        const records: Record<string, unknown>[] = []
        for (let s = curBottom; s <= curTop; s += 2) {
          const ts = baseTs + s * 1000
          const prompt = s === 101 ? longTailPrompt : `Prompt #${s}`
          records.push({ seq: s, type: 'user/message', time: ts, data: { content: prompt } })
          records.push({
            seq: s + 1,
            type: 'assistant/message',
            time: ts + 500,
            data: { message: { role: 'assistant', content: [{ type: 'text', text: `Reply #${s}` }] } },
          })
        }
        return { records, hasMore: curBottom > 1, asOfSeq: sessionTopSeq }
      }),
    }

    const svc = createScheduleService({
      getSessionController: () => sc,
      getWorkspaces: () => [
        {
          workspaceId: 'ws-app',
          title: 'app',
          path: 'D:\\work\\app',
          updatedAt: baseTs + 120_000,
          sessionIds: ['s-multi', 's-corrupt'],
        },
      ],
      getArchivedSessionIds: () => [],
      store,
      settingsStore,
      now: () => curNow,
    })

    try {
      const qBase = {
        rangeStartMs: utc8Ms(2026, 12, 16, 0, 0),
        rangeEndMs: utc8Ms(2026, 12, 16, 23, 59),
        tzOffsetMin: TZ_UTC8,
      }

      // 1. Initial full scan reads all 5 pages of s-multi and attempts s-corrupt once
      const r1 = await svc.getSchedule(qBase)
      expect(eventCallsForMulti).toBe(5)
      expect(corruptAttempts).toBe(1)
      expect(r1.blocks).toHaveLength(1)
      expect(r1.blocks[0].turnCount).toBe(50)

      // 2. Detail click on short cached turn hits SQLite fast-path with ZERO sc.events() calls
      eventCallsForMulti = 0
      const fastDetail = await svc.getScheduleDetail({ sessionId: 's-multi', startSeq: 81, endSeq: 100 })
      expect(fastDetail.ok).toBe(true)
      expect(eventCallsForMulti).toBe(0)
      expect(fastDetail.turns?.length).toBe(10)

      // 3. Advance clock by 60s (past transient 30s cooldown, still inside 10m corrupt backoff)
      //    and append 1 new turn (seq 101..102) to s-multi
      curNow += 60_000
      sessionTopSeq = 102
      eventCallsForMulti = 0
      const r2 = await svc.getSchedule(qBase)
      // Incremental tail scan fetches ONLY 1 page (not all 6 pages!), and s-corrupt is NOT hammered!
      expect(eventCallsForMulti).toBe(1)
      expect(corruptAttempts).toBe(1)
      expect(r2.blocks[0].turnCount).toBe(51)

      // 4. Detail click on the newly appended >200-char turn uses bounded stopAtSeq (1 page, not 6!)
      eventCallsForMulti = 0
      const tailDetail = await svc.getScheduleDetail({ sessionId: 's-multi', startSeq: 101, endSeq: 102 })
      expect(tailDetail.ok).toBe(true)
      expect(eventCallsForMulti).toBe(1)
      expect(tailDetail.turns?.[0]?.userText).toBe(longTailPrompt)

      // 5. If corrupt session's asOfSeq changes (repaired/updated), backoff clears immediately
      corruptAsOfSeq = 12
      await svc.getSchedule(qBase)
      expect(corruptAttempts).toBe(2)
    } finally {
      svc.dispose()
      await store.close()
    }
  })
})
