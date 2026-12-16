import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { apply, defaultDataDirectory, inject } from '../src/host/index'

const tempDirs: string[] = []
const originalEnvDir = process.env.DSH_SESSION_CAL_DATA_DIR

async function makeTempDir(): Promise<string> {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'dsh-sc-host-'))
  tempDirs.push(dir)
  return dir
}

afterEach(async () => {
  if (originalEnvDir === undefined) delete process.env.DSH_SESSION_CAL_DATA_DIR
  else process.env.DSH_SESSION_CAL_DATA_DIR = originalEnvDir
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!
    await fsp.rm(dir, { recursive: true, force: true }).catch(() => {})
  }
})

function makeRpcReq(action: string, payload: Record<string, unknown> = {}): IncomingMessage {
  const buf = Buffer.from(JSON.stringify({ action, payload }), 'utf8')
  const stream = Readable.from([buf]) as unknown as IncomingMessage
  stream.method = 'POST'
  return stream
}

function makeRpcRes() {
  let status = 0
  let body = ''
  const mock = {
    writableEnded: false,
    writeHead: vi.fn((s: number) => {
      status = s
    }),
    end: vi.fn((chunk?: string) => {
      body = String(chunk || '')
      mock.writableEnded = true
    }),
  }
  return {
    res: mock as unknown as ServerResponse,
    getStatus: () => status,
    getJson: () => (body ? JSON.parse(body) : null),
  }
}

describe('host lifecycle & workspaceController startup resilience', () => {
  it('declares inject as strict string array and resolves XDG_DATA_HOME / LOCALAPPDATA cleanly', () => {
    expect(inject).toEqual(['webServer'])
    expect(defaultDataDirectory({ DSH_SESSION_CAL_DATA_DIR: '/custom/sc' })).toBe(path.resolve('/custom/sc'))
    expect(defaultDataDirectory({ LOCALAPPDATA: 'C:\\Local', XDG_DATA_HOME: '/xdg' })).toBe(
      path.join('C:\\Local', 'dsh-session-cal'),
    )
    expect(defaultDataDirectory({ XDG_DATA_HOME: '/home/u/.xdg' })).toBe(
      path.join('/home/u/.xdg', 'dsh-session-cal'),
    )
  })

  it('lazily connects workspaceController.follow when registered after apply(ctx) and reconciles archive/unarchive', async () => {
    const dir = await makeTempDir()
    process.env.DSH_SESSION_CAL_DATA_DIR = dir

    let registeredHandler:
      ((req: IncomingMessage, res: ServerResponse, peer?: unknown) => Promise<void> | void) | null = null
    const cleanups: Array<() => void> = []

    const services = new Map<string, unknown>()
    services.set('webServer', {
      register: (spec: {
        handler: (req: IncomingMessage, res: ServerResponse, peer?: unknown) => Promise<void> | void
      }) => {
        registeredHandler = spec.handler
        return () => {}
      },
    })

    // Start plugin BEFORE workspaceController or sessionController is registered
    apply({
      get: (name: string) => services.get(name) ?? null,
      effect: (fn: () => (() => void) | void) => {
        const teardown = fn()
        if (typeof teardown === 'function') cleanups.push(teardown)
      },
    })

    expect(typeof registeredHandler).toBe('function')

    const nowTs = Date.UTC(2026, 11, 16, 2, 0, 0)
    let followStarts = 0
    const archivedIds = new Set<string>()

    // Now register workspaceController & sessionController AFTER apply()
    services.set('workspaceController', {
      follow: async function* (signal?: AbortSignal) {
        followStarts += 1
        yield {
          type: 'baseline',
          value: {
            items: [
              {
                workspaceId: 'ws-live',
                title: 'live-ws',
                path: 'D:\\work\\live',
                sessionIds: ['s-live'],
              },
            ],
            archivedSessionIds: Array.from(archivedIds),
          },
        }
        await new Promise<void>((resolve) => {
          if (signal?.aborted) return resolve()
          signal?.addEventListener('abort', () => resolve(), { once: true })
        })
      },
      archiveSession: vi.fn(async ({ sessionId }: { sessionId: string }) => {
        archivedIds.add(sessionId)
        return { archivedSessionIds: Array.from(archivedIds) }
      }),
      unarchiveSession: vi.fn(async ({ sessionId }: { sessionId: string }) => {
        archivedIds.delete(sessionId)
        return { archivedSessionIds: Array.from(archivedIds) }
      }),
    })

    services.set('sessionController', {
      list: vi.fn(async () => [
        {
          sessionId: 's-live',
          cwd: 'D:\\work\\live',
          updatedAt: nowTs,
          projections: { asOfSeq: 5, values: { title: 'Live Session' } },
        },
        {
          sessionId: 's-detached',
          cwd: 'D:\\work\\live',
          updatedAt: nowTs,
          projections: { asOfSeq: 5, values: { title: 'Detached Noise' } },
        },
      ]),
      events: vi.fn(async () => ({
        records: [
          { seq: 1, type: 'user/message', time: nowTs, data: { content: 'Hello live' } },
          {
            seq: 5,
            type: 'assistant/message',
            time: nowTs + 60_000,
            data: { message: { role: 'assistant', content: [{ type: 'text', text: 'World' }] } },
          },
        ],
        hasMore: false,
      })),
    })

    const ownerPeer = { principal: { kind: 'owner' } }
    try {
      const r1 = makeRpcRes()
      await registeredHandler!(
        makeRpcReq('schedule', {
          rangeStartMs: nowTs - 86_400_000,
          rangeEndMs: nowTs + 86_400_000,
          tzOffsetMin: -480,
        }),
        r1.res,
        ownerPeer,
      )
      expect(r1.getStatus()).toBe(200)
      expect(followStarts).toBe(1)
      const json1 = r1.getJson()
      // Proves lazy workspaceController.follow connected and enforced sessionIds[] membership!
      expect(json1.blocks.map((b: { sessionId: string }) => b.sessionId)).toEqual(['s-live'])

      // Archive -> Unarchive round-trip
      const rArch = makeRpcRes()
      await registeredHandler!(makeRpcReq('sessionArchive', { sessionId: 's-live' }), rArch.res, ownerPeer)
      expect(rArch.getJson()).toEqual({ ok: true, sessionId: 's-live', archived: true })

      const rUnarch = makeRpcRes()
      await registeredHandler!(
        makeRpcReq('sessionUnarchive', { sessionId: 's-live' }),
        rUnarch.res,
        ownerPeer,
      )
      expect(rUnarch.getJson()).toEqual({ ok: true, sessionId: 's-live', archived: false })
    } finally {
      for (const fn of cleanups) fn()
    }
  })
})
