/**
 * Host HTTP RPC transport route (`POST /api/session-cal/rpc`).
 *
 * Strictly obeys DSH Host pitfalls:
 * - Pitfall #1 & #33: `kind: 'exact'`, `auth: 'required'`, `handler(req, res, peer)` (NOT `resource`);
 * - Dual DSH 0.3.0+ owner-only `peer` check AND 0.2.2 `connection.requestRejection` fallback;
 * - Strict action whitelist, POST-only 405, 256 KB body cap, JSON responses with `Cache-Control: no-store`.
 *
 * Ported from `dsh-pinocchio/lib/http-routes.js`.
 * Zero module-level mutable state.
 */

import type { IncomingMessage, ServerResponse } from 'node:http'
import type { RpcAction } from '../shared/types'
import { authorizeHostRequest, hostGet, type HostContextLike } from './host-compat'

export const RPC_ROUTE_PATH = '/api/session-cal/rpc'
const MAX_BODY_BYTES = 256 * 1024

export const VALID_RPC_ACTIONS: ReadonlySet<RpcAction> = new Set<RpcAction>([
  'schedule',
  'scheduleDetail',
  'sessionArchive',
  'sessionUnarchive',
  'settingsGet',
  'settingsSave',
  'cacheStats',
  'cacheReset',
  'openPath',
])

export type RpcDispatcher = (action: RpcAction, payload: Record<string, unknown>) => Promise<unknown>

interface WebServerLike {
  register?: (spec: {
    kind: 'exact'
    auth: 'required'
    path: string
    handler: (req: IncomingMessage, res: ServerResponse, peer?: unknown) => Promise<void> | void
  }) => (() => void) | void
}

function sendJson(
  res: ServerResponse,
  status: number,
  body: unknown,
  extraHeaders?: Record<string, string>,
): void {
  if (res.writableEnded) return
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  })
  res.end(payload)
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = []
  let total = 0
  let overflow = false
  for await (const raw of req) {
    const buf = Buffer.isBuffer(raw) ? raw : Buffer.from(raw)
    total += buf.length
    if (total > MAX_BODY_BYTES) {
      overflow = true
      if (typeof req.resume === 'function') req.resume()
      break
    }
    chunks.push(buf)
  }
  if (overflow) {
    throw Object.assign(new Error('Request body exceeds 256 KB limit'), { status: 413 })
  }
  const text = Buffer.concat(chunks).toString('utf8').trim()
  if (!text) return {}
  try {
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw Object.assign(new Error('JSON body must be an object'), { status: 400 })
    }
    return parsed as Record<string, unknown>
  } catch (err) {
    if ((err as { status?: number })?.status) throw err
    throw Object.assign(new Error('Invalid JSON payload'), { status: 400 })
  }
}

export function createHttpRoutes(options: {
  handle: RpcDispatcher
  onLog?: (entry: Record<string, unknown>) => void
}) {
  const onLog = typeof options.onLog === 'function' ? options.onLog : () => {}

  async function routeHandler(
    ctx: HostContextLike,
    req: IncomingMessage,
    res: ServerResponse,
    peer?: unknown,
  ): Promise<void> {
    if (String(req.method || '').toUpperCase() !== 'POST') {
      sendJson(res, 405, { ok: false, error: 'Method Not Allowed' })
      return
    }

    const auth = authorizeHostRequest(ctx, req, peer)
    if (!auth.allowed) {
      sendJson(res, auth.status || 403, { ok: false, error: auth.reason || 'Forbidden' })
      return
    }

    let body: Record<string, unknown>
    try {
      body = await readJsonBody(req)
    } catch (err) {
      const status = Number((err as { status?: number })?.status) || 400
      sendJson(
        res,
        status,
        { ok: false, error: String((err as Error)?.message || 'Bad Request') },
        status === 413 ? { Connection: 'close' } : undefined,
      )
      return
    }

    const action = String(body.action || '').trim() as RpcAction
    if (!VALID_RPC_ACTIONS.has(action)) {
      sendJson(res, 400, { ok: false, error: `Unknown RPC action: ${action || '(empty)'}` })
      return
    }

    const payload =
      body.payload && typeof body.payload === 'object' && !Array.isArray(body.payload)
        ? (body.payload as Record<string, unknown>)
        : {}

    try {
      const result = await options.handle(action, payload)
      sendJson(res, 200, result)
    } catch (err) {
      const msg = String((err as Error)?.message || err || 'Internal error')
      onLog({ event: 'rpc-error', action, message: msg.slice(0, 200) })
      sendJson(res, 500, { ok: false, error: msg })
    }
  }

  function register(ctx: HostContextLike): () => void {
    const webServer = hostGet<WebServerLike>(ctx, 'webServer')
    if (!webServer || typeof webServer.register !== 'function') {
      onLog({ event: 'webserver-missing' })
      return () => {}
    }
    const dispose = webServer.register({
      kind: 'exact',
      auth: 'required',
      path: RPC_ROUTE_PATH,
      handler: (req, res, peer) => routeHandler(ctx, req, res, peer),
    })
    return typeof dispose === 'function' ? dispose : () => {}
  }

  return { register, routeHandler }
}
