/**
 * Native DSH Client navigation helpers:
 * - Open a session in DSH Chat (`uiWorkspace.openSession`);
 * - Preview a touched file in DSH's native right sidebar (`sidebarRight.openResource`
 *   using `dsh-resource://file/session/<sid>/<path>`), waiting cleanly for
 *   `sidebarRight.mounted` after switching sessions, with automatic fallback to
 *   Host `openPath` (`desktopFiles.open` -> `sessionController.openWorkspacePath`).
 *
 * Zero module-level mutable state.
 */

export interface ClientContextLike {
  get?: (name: string) => unknown
}

interface UiWorkspaceLike {
  openSession?: (sessionId: string) => unknown
}

interface LayoutServiceLike {
  selectPanel?: (panelId: string | null) => unknown
  panelInfo?: SubscribableSnapshot<{ activePanelId?: string | null }>
}

interface SubscribableSnapshot<T> {
  getSnapshot?: () => T
  subscribe?: (listener: (val?: T) => void) => (() => void) | void
}

interface SidebarRightLike {
  mounted?: SubscribableSnapshot<unknown>
  openResource?: (uri: string) => unknown
}

export function clientGet<T = Record<string, unknown>>(
  ctx: ClientContextLike | null | undefined,
  name: string,
): T | null {
  if (!ctx || typeof ctx.get !== 'function') return null
  try {
    return (ctx.get(name) as T) || null
  } catch {
    return null
  }
}

export function resolveAbsoluteFilePath(filePath: string, workspacePath?: string): string {
  const clean = String(filePath || '').trim()
  if (!clean) return ''
  // Windows absolute (`C:\...` or `C:/...` or UNC `\\...`) or POSIX absolute (`/...`)
  if (/^[a-zA-Z]:[\\/]/.test(clean) || clean.startsWith('\\\\') || clean.startsWith('/')) {
    return clean
  }
  const ws = String(workspacePath || '')
    .trim()
    .replace(/[\\/]+$/, '')
  if (!ws) return clean
  const sep = ws.includes('\\') ? '\\' : '/'
  const rel = clean.replace(/^\.[\\/]/, '').replace(/[\\/]+/g, sep)
  return `${ws}${sep}${rel}`
}

/**
 * Build DSH native `dsh-resource://file/session/<sid>/<relPath>` URI.
 * Strips matching `workspacePath` prefix when `filePath` is inside the workspace.
 */
export function buildDshSessionFileUri(sessionId: string, filePath: string, workspacePath?: string): string {
  const sid = String(sessionId || '').trim()
  let target = String(filePath || '')
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
  const wsNorm = String(workspacePath || '')
    .trim()
    .replace(/\\/g, '/')
    .replace(/\/+$/, '')

  if (wsNorm) {
    const tLow = target.toLowerCase()
    const wLow = wsNorm.toLowerCase()
    if (tLow === wLow) {
      target = ''
    } else if (tLow.startsWith(`${wLow}/`)) {
      target = target.slice(wsNorm.length + 1)
    }
  }

  const encodedPath = target
    .split('/')
    .filter((seg) => seg.length > 0)
    .map((seg) => encodeURIComponent(seg))
    .join('/')

  return `dsh-resource://file/session/${encodeURIComponent(sid)}/${encodedPath}`
}

export function openSessionInHost(ctx: ClientContextLike | null | undefined, sessionId: string): boolean {
  const sid = String(sessionId || '').trim()
  if (!sid) return false
  const uiWs = clientGet<UiWorkspaceLike>(ctx, 'uiWorkspace')
  if (!uiWs || typeof uiWs.openSession !== 'function') return false
  try {
    uiWs.openSession(sid)
    return true
  } catch {
    return false
  }
}

export function canCloseSchedulePanel(ctx: ClientContextLike | null | undefined): boolean {
  const layout = clientGet<LayoutServiceLike>(ctx, 'layout')
  return Boolean(layout && typeof layout.selectPanel === 'function')
}

/**
 * Close the `session-cal` main panel and return directly to DSH's Conversation
 * view while keeping the user's original active Session intact.
 *
 * - DSH 0.3.0+: `layout.selectPanel(null)` returns to Conversation without
 *   altering `uiWorkspace` session selection (and preserves rightbar/title);
 * - DSH 0.2.2 fallback: retries `layout.selectPanel('conversation')` if `null`
 *   throws or leaves `session-cal` active.
 */
export function closeSchedulePanelInHost(ctx: ClientContextLike | null | undefined): boolean {
  const layout = clientGet<LayoutServiceLike>(ctx, 'layout')
  if (!layout || typeof layout.selectPanel !== 'function') return false
  try {
    layout.selectPanel(null)
    const activeAfterNull =
      layout.panelInfo && typeof layout.panelInfo.getSnapshot === 'function'
        ? layout.panelInfo.getSnapshot()?.activePanelId
        : undefined
    if (activeAfterNull === 'session-cal') {
      layout.selectPanel('conversation')
    }
    return true
  } catch {
    try {
      layout.selectPanel('conversation')
      return true
    } catch {
      return false
    }
  }
}

function readMountedSessionId(snapshot: unknown): string {
  if (typeof snapshot === 'string') return snapshot.trim()
  if (snapshot && typeof snapshot === 'object') {
    const obj = snapshot as Record<string, unknown>
    return String(obj.sessionId || obj.id || '').trim()
  }
  return ''
}

function waitForSidebarMounted(
  mounted: SubscribableSnapshot<unknown> | undefined,
  targetSessionId: string,
  timeoutMs = 4000,
): Promise<boolean> {
  if (!mounted || typeof mounted.getSnapshot !== 'function') {
    return new Promise((resolve) => setTimeout(() => resolve(true), 120))
  }
  if (readMountedSessionId(mounted.getSnapshot()) === targetSessionId) {
    return Promise.resolve(true)
  }
  if (typeof mounted.subscribe !== 'function') {
    return new Promise((resolve) => setTimeout(() => resolve(true), 180))
  }
  return new Promise((resolve) => {
    let settled = false
    let unsub: (() => void) | void = undefined
    const finish = (ok: boolean) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (typeof unsub === 'function') {
        try {
          unsub()
        } catch {
          /* ignore */
        }
      }
      resolve(ok)
    }
    const timer = setTimeout(() => {
      finish(readMountedSessionId(mounted.getSnapshot?.()) === targetSessionId)
    }, timeoutMs)
    try {
      unsub = mounted.subscribe!(() => {
        if (readMountedSessionId(mounted.getSnapshot?.()) === targetSessionId) {
          finish(true)
        }
      })
    } catch {
      finish(false)
    }
  })
}

export interface OpenFilePreviewOptions {
  sessionId: string
  filePath: string
  workspacePath?: string
  fallbackOpenPath?: (absPath: string) => Promise<unknown>
  waitTimeoutMs?: number
}

/**
 * Primary file-chip action:
 * 1. Switch to `sessionId` via `uiWorkspace.openSession(sessionId)`;
 * 2. Wait until `sidebarRight.mounted` matches `sessionId` (with timeout + unsubscribe);
 * 3. Call `sidebarRight.openResource('dsh-resource://file/session/<sid>/<path>')`;
 * 4. Automatically fall back to Host `openPath` if `sidebarRight` is unavailable or fails.
 */
export async function openFileInDshSidebarPreview(
  ctx: ClientContextLike | null | undefined,
  opts: OpenFilePreviewOptions,
): Promise<{ ok: boolean; via: 'sidebarRight' | 'hostOpenPath' | 'none' }> {
  const sid = String(opts.sessionId || '').trim()
  const absPath = resolveAbsoluteFilePath(opts.filePath, opts.workspacePath)
  const sidebarRight = clientGet<SidebarRightLike>(ctx, 'sidebarRight')

  if (sid && sidebarRight && typeof sidebarRight.openResource === 'function') {
    const opened = openSessionInHost(ctx, sid)
    if (opened) {
      const mountedOk = await waitForSidebarMounted(sidebarRight.mounted, sid, opts.waitTimeoutMs ?? 4000)
      if (mountedOk) {
        try {
          const uri = buildDshSessionFileUri(sid, opts.filePath, opts.workspacePath)
          await Promise.resolve(sidebarRight.openResource(uri))
          return { ok: true, via: 'sidebarRight' }
        } catch {
          // Fall through to OS fallback
        }
      }
    }
  }

  if (absPath && typeof opts.fallbackOpenPath === 'function') {
    try {
      await opts.fallbackOpenPath(absPath)
      return { ok: true, via: 'hostOpenPath' }
    } catch {
      return { ok: false, via: 'none' }
    }
  }

  return { ok: false, via: 'none' }
}
