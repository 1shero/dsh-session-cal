/**
 * Dual DSH 0.3.0+ & 0.2.2 Host compatibility helpers.
 *
 * Strictly matches real DeepSeek Harness Host service contracts verified from
 * `dsh-pinocchio/lib/host-compat.js` & `lib/http-routes.js` (Pitfalls #12, #61):
 * - SessionAddress: `{ kind: 'session', sessionId }` or
 *   `{ kind: 'subagent', parentSessionId, childSessionId, mode: 'unknown' }`
 * - Native desktop open: `desktopFiles.open({ path }, signal)` ->
 *   `sessionController.openWorkspacePath({ sessionId?, path }, signal)`
 * - Auth: DSH 0.3.0+ `peer.principal.kind === 'owner'`, DSH 0.2.2 `connection.requestRejection({ headers })`
 *
 * Zero module-level mutable state.
 */

export type NormalizedSessionOrigin = 'subagent' | 'side' | 'rewind' | null

export function normalizeSessionOrigin(raw: unknown): NormalizedSessionOrigin {
  if (raw === 'subagent' || raw === 'side' || raw === 'rewind') return raw
  if (typeof raw === 'string') {
    const clean = raw.trim().toLowerCase()
    if (clean === 'subagent' || clean === 'side' || clean === 'rewind') return clean
  }
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>
    const kind = String(obj.kind || obj.type || '')
      .trim()
      .toLowerCase()
    if (kind === 'subagent' || kind === 'side' || kind === 'rewind') return kind
  }
  return null
}

export type SessionAddress =
  | { kind: 'session'; sessionId: string }
  | { kind: 'subagent'; parentSessionId: string; childSessionId: string; mode: 'unknown' }

/**
 * Build a DSH 0.2.2 & 0.3.0+ compatible `SessionAddress`.
 * Subagent sessions require their durable parent address with `childSessionId` and `mode: 'unknown'`,
 * otherwise `sessionController.events()` throws `"subagent Sessions require their durable parent address"`.
 */
export function buildSessionAddress(
  sessionId: string,
  parentSessionId?: string | null,
  origin?: unknown,
  isSubagentFlag?: boolean,
): SessionAddress {
  const sid = String(sessionId || '').trim()
  const pid = typeof parentSessionId === 'string' ? parentSessionId.trim() : ''
  const normOrigin = normalizeSessionOrigin(origin)
  const isSubagent = normOrigin === 'subagent' || isSubagentFlag === true
  if (isSubagent && pid && sid) {
    return {
      kind: 'subagent',
      parentSessionId: pid,
      childSessionId: sid,
      mode: 'unknown',
    }
  }
  return { kind: 'session', sessionId: sid }
}

export interface HostContextLike {
  get?: (name: string) => unknown
}

export function hostGet<T = Record<string, unknown>>(
  ctx: HostContextLike | null | undefined,
  name: string,
): T | null {
  if (!ctx || typeof ctx.get !== 'function') return null
  try {
    return (ctx.get(name) as T) || null
  } catch {
    return null
  }
}

export function isValidLocalOpenPath(rawPath: string): boolean {
  const clean = String(rawPath || '').trim()
  if (!clean) return false
  // Reject ASCII control characters / NUL bytes
  if (/[\u0000-\u001f\u007f]/.test(clean)) return false
  // Reject URI schemes (2+ scheme chars followed by `:`, e.g. http:, file:, ms-msdt:, javascript:)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(clean)) return false
  // Require absolute local filesystem path: Windows drive (`C:\` or `C:/`), UNC (`\\host\share`), or POSIX (`/`)
  if (/^[a-zA-Z]:[\\/]/.test(clean)) return true
  if (/^\\\\[^\\/]+[\\/][^\\/]+/.test(clean)) return true
  if (clean.startsWith('/')) return true
  return false
}

/**
 * Open a local file or folder path via native DSH Host services.
 * Prefers `desktopFiles.open({ path }, signal)` (DSH 0.3.0+), falling back to
 * `sessionController.openWorkspacePath({ sessionId?, path }, signal)` (DSH 0.2.2).
 */
export async function openPathViaHost(
  ctx: HostContextLike | null | undefined,
  targetPath: string,
  sessionId = '',
): Promise<{ ok: boolean; via?: string; error?: string }> {
  const clean = String(targetPath || '').trim()
  if (!clean) return { ok: false, error: 'Path is empty' }
  if (!isValidLocalOpenPath(clean)) {
    return { ok: false, error: 'Invalid or non-absolute local file path' }
  }

  const desktopFiles = hostGet<{
    open?: (params: { path: string; action?: string }, sig: AbortSignal) => Promise<unknown>
  }>(ctx, 'desktopFiles')
  let firstErr = ''
  if (desktopFiles && typeof desktopFiles.open === 'function') {
    try {
      const controller = new AbortController()
      await desktopFiles.open({ path: clean }, controller.signal)
      return { ok: true, via: 'desktopFiles.open' }
    } catch (err) {
      firstErr = String((err as Error)?.message || err || '')
    }
  }

  const sc = hostGet<{
    openWorkspacePath?: (
      params: { sessionId?: string; path: string; action?: string },
      sig: AbortSignal,
    ) => Promise<unknown>
  }>(ctx, 'sessionController')
  if (sc && typeof sc.openWorkspacePath === 'function') {
    try {
      const controller = new AbortController()
      await sc.openWorkspacePath({ sessionId: sessionId || undefined, path: clean }, controller.signal)
      return { ok: true, via: 'sessionController.openWorkspacePath' }
    } catch (err) {
      return { ok: false, error: String((err as Error)?.message || err || firstErr || 'Failed to open path') }
    }
  }

  return { ok: false, error: firstErr || 'Host desktopFiles / sessionController open API unavailable' }
}

/**
 * Check whether an incoming HTTP request is authorized to invoke plugin RPCs.
 * Fail-closed: requires positive owner proof via DSH 0.3.0+ `peer`
 * (`peer.principal.kind === 'owner'`, `peer.isOwner === true`, or `peer.role === 'owner'|'local'`)
 * or DSH 0.2.2 `connection.requestRejection({ headers: req.headers })` explicitly returning falsy.
 */
export function authorizeHostRequest(
  ctx: HostContextLike | null | undefined,
  req: unknown,
  peer: unknown,
): { allowed: boolean; status: number; reason: string } {
  if (peer !== undefined) {
    if (!peer || typeof peer !== 'object') {
      return { allowed: false, status: 403, reason: 'Owner permission required' }
    }
    const p = peer as Record<string, unknown>
    if ('principal' in p) {
      const principal =
        p.principal && typeof p.principal === 'object' ? (p.principal as Record<string, unknown>) : null
      if (principal && principal.kind === 'owner') {
        return { allowed: true, status: 200, reason: '' }
      }
      return { allowed: false, status: 403, reason: 'Owner principal required' }
    }
    if (p.isOwner === true) {
      return { allowed: true, status: 200, reason: '' }
    }
    if (p.role === 'owner' || p.role === 'local') {
      return { allowed: true, status: 200, reason: '' }
    }
    return { allowed: false, status: 403, reason: 'Owner permission required' }
  }

  const conn = hostGet<{ requestRejection?: (r: { headers?: unknown }) => unknown }>(ctx, 'connection')
  if (conn && typeof conn.requestRejection === 'function') {
    try {
      const headers = req && typeof req === 'object' ? (req as { headers?: unknown }).headers : undefined
      const rejection = conn.requestRejection({ headers })
      if (rejection) {
        const rejObj = typeof rejection === 'object' ? (rejection as Record<string, unknown>) : null
        const status = typeof rejection === 'number' ? rejection : Number(rejObj?.status) || 403
        const reason = String(rejObj?.message || rejObj?.reason || rejection || 'Forbidden')
        return { allowed: false, status, reason }
      }
      return { allowed: true, status: 200, reason: '' }
    } catch {
      return { allowed: false, status: 403, reason: 'Authorization check failed' }
    }
  }

  return { allowed: false, status: 403, reason: 'Host authorization service unavailable' }
}
