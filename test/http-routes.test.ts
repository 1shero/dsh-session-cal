import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { describe, expect, it, vi } from 'vitest'
import { createHttpRoutes, RPC_ROUTE_PATH } from '../src/host/http-routes'

function makeReq(method: string, bodyObj?: unknown): IncomingMessage {
  const payload = bodyObj === undefined ? '' : typeof bodyObj === 'string' ? bodyObj : JSON.stringify(bodyObj)
  const stream = Readable.from(payload ? [Buffer.from(payload, 'utf8')] : []) as unknown as IncomingMessage
  stream.method = method
  return stream
}

function makeRes() {
  let status = 0
  let headers: Record<string, string> = {}
  let body = ''
  const mock = {
    writableEnded: false,
    writeHead: vi.fn((s: number, h?: Record<string, string>) => {
      status = s
      headers = h || {}
    }),
    end: vi.fn((chunk?: string) => {
      body = String(chunk || '')
      mock.writableEnded = true
    }),
  }
  const res = mock as unknown as ServerResponse
  return {
    res,
    getStatus: () => status,
    getHeaders: () => headers,
    getJson: () => (body ? JSON.parse(body) : null),
  }
}

describe('http-routes', () => {
  it('registers exact auth-required handler on /api/session-cal/rpc (Pitfalls #1 & #33)', () => {
    const register = vi.fn((_spec: Record<string, unknown>) => () => {})
    const ctx = { get: (name: string) => (name === 'webServer' ? { register } : null) }
    const routes = createHttpRoutes({ handle: async () => ({ ok: true }) })
    routes.register(ctx)

    expect(register).toHaveBeenCalledTimes(1)
    const spec = register.mock.calls[0]?.[0] as Record<string, unknown>
    expect(spec.kind).toBe('exact')
    expect(spec.auth).toBe('required')
    expect(spec.path).toBe(RPC_ROUTE_PATH)
    expect(typeof spec.handler).toBe('function')
  })

  it('enforces POST-only, 0.3.0+ owner peer check, 0.2.2 connection fallback, and action whitelist', async () => {
    const handle = vi.fn(async () => ({ ok: true, data: 123 }))
    const routes = createHttpRoutes({ handle })

    // 1. Non-POST -> 405
    const r405 = makeRes()
    await routes.routeHandler({ get: () => null }, makeReq('GET'), r405.res, { isOwner: true })
    expect(r405.getStatus()).toBe(405)

    // 2. DSH 0.3.0+ non-owner principal peer -> 403
    const r403a = makeRes()
    await routes.routeHandler({ get: () => null }, makeReq('POST', { action: 'schedule' }), r403a.res, {
      principal: { kind: 'guest' },
    })
    expect(r403a.getStatus()).toBe(403)

    // 3. DSH 0.2.2 connection.requestRejection -> 403
    const r403b = makeRes()
    const ctx022 = {
      get: (name: string) =>
        name === 'connection' ? { requestRejection: () => ({ status: 403, reason: 'Bad token' }) } : null,
    }
    await routes.routeHandler(ctx022, makeReq('POST', { action: 'schedule' }), r403b.res, undefined)
    expect(r403b.getStatus()).toBe(403)

    // 4. Unknown action -> 400
    const r400 = makeRes()
    await routes.routeHandler({ get: () => null }, makeReq('POST', { action: 'evilExec' }), r400.res, {
      principal: { kind: 'owner' },
    })
    expect(r400.getStatus()).toBe(400)

    // 5. Valid owner principal request -> 200
    const r200 = makeRes()
    await routes.routeHandler(
      { get: () => null },
      makeReq('POST', { action: 'schedule', payload: { gapMinutes: 30 } }),
      r200.res,
      { principal: { kind: 'owner' } },
    )
    expect(r200.getStatus()).toBe(200)
    expect(r200.getJson()).toEqual({ ok: true, data: 123 })
    expect(handle).toHaveBeenCalledWith('schedule', { gapMinutes: 30 })
  })

  it('fails closed on unknown peer shapes or missing authorization service, and enforces 413/400/500 responses', async () => {
    const handle = vi.fn(async (action: string) => {
      if (action === 'cacheStats') throw new Error('boom-500')
      return { ok: true }
    })
    const routes = createHttpRoutes({ handle })

    // Unknown peer object without owner proof -> 403 fail-closed
    const rUnknownPeer = makeRes()
    await routes.routeHandler(
      { get: () => null },
      makeReq('POST', { action: 'schedule' }),
      rUnknownPeer.res,
      { someRandomField: true },
    )
    expect(rUnknownPeer.getStatus()).toBe(403)

    // peer === undefined AND no connection.requestRejection -> 403 fail-closed
    const rNoAuth = makeRes()
    await routes.routeHandler(
      { get: () => null },
      makeReq('POST', { action: 'schedule' }),
      rNoAuth.res,
      undefined,
    )
    expect(rNoAuth.getStatus()).toBe(403)

    // DSH 0.2.2 connection.requestRejection returning null -> 200 allowed
    const r022Ok = makeRes()
    const ctx022Allow = {
      get: (name: string) => (name === 'connection' ? { requestRejection: () => null } : null),
    }
    await routes.routeHandler(ctx022Allow, makeReq('POST', { action: 'schedule' }), r022Ok.res, undefined)
    expect(r022Ok.getStatus()).toBe(200)

    // Invalid JSON -> 400
    const rBadJson = makeRes()
    await routes.routeHandler({ get: () => null }, makeReq('POST', '{not-json'), rBadJson.res, {
      principal: { kind: 'owner' },
    })
    expect(rBadJson.getStatus()).toBe(400)

    // Non-object JSON array -> 400
    const rArrJson = makeRes()
    await routes.routeHandler({ get: () => null }, makeReq('POST', '["schedule"]'), rArrJson.res, {
      principal: { kind: 'owner' },
    })
    expect(rArrJson.getStatus()).toBe(400)

    // Payload exceeding 256 KB -> 413 with Connection: close
    const r413 = makeRes()
    const oversized = JSON.stringify({ action: 'schedule', payload: { pad: 'x'.repeat(270 * 1024) } })
    await routes.routeHandler({ get: () => null }, makeReq('POST', oversized), r413.res, {
      principal: { kind: 'owner' },
    })
    expect(r413.getStatus()).toBe(413)
    expect(r413.getHeaders().Connection).toBe('close')

    // Handler exception -> 500
    const r500 = makeRes()
    await routes.routeHandler({ get: () => null }, makeReq('POST', { action: 'cacheStats' }), r500.res, {
      principal: { kind: 'owner' },
    })
    expect(r500.getStatus()).toBe(500)
    expect(r500.getJson()).toEqual({ ok: false, error: 'boom-500' })
  })
})
