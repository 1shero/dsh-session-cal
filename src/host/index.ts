/**
 * Host plugin entry point for `dsh-session-cal`.
 *
 * Strictly adheres to DSH Cordis plugin conventions & pitfalls:
 * - `export const inject = ['webServer']` (string array ONLY — Pitfall #2 & #10);
 * - All optional Host services (`sessionController`, `workspaceController`,
 *   `workspaceRegistry`, `desktopFiles`, `connection`) read lazily via `hostGet`;
 * - Isolated data directory (`%LOCALAPPDATA%\dsh-session-cal\` or `~/.local/share/dsh-session-cal/`);
 * - Native `workspaceController.follow` mirror pump for `archivedSessionIds` & workspaces (Pitfall #12);
 * - Exact DSH Host contracts for `sessionController.list`, `workspaceController.archiveSession/unarchiveSession`,
 *   and `openPathViaHost`;
 * - Clean disposal on `ctx.effect` teardown.
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import type {
  RpcAction,
  ScheduleDetailParams,
  ScheduleQueryParams,
  SessionCalSettings,
} from '../shared/types'
import { hostGet, openPathViaHost, type HostContextLike } from './host-compat'
import { createHttpRoutes } from './http-routes'
import type { WorkspaceLike } from './internal-workspaces'
import { createScheduleService, type SessionControllerLike } from './schedule-service'
import { createScheduleStore } from './schedule-store'
import { createSettingsStore } from './settings-store'
import { createSharedSessionList } from './shared-session-list'

export const inject = ['webServer']

const MAX_LOG_BYTES = 200 * 1024

export function defaultDataDirectory(env: NodeJS.ProcessEnv = process.env): string {
  const override = env.DSH_SESSION_CAL_DATA_DIR
  if (override && override.trim()) return path.resolve(override.trim())
  const base =
    env.LOCALAPPDATA || env.XDG_DATA_HOME || env.APPDATA || path.join(os.homedir(), '.local', 'share')
  return path.join(base, 'dsh-session-cal')
}

interface WorkspaceControllerLike {
  follow?: (signal?: AbortSignal) => AsyncIterable<Record<string, unknown>>
  archiveSession?: (req: { sessionId: string }) => Promise<{ archivedSessionIds?: string[] } | unknown>
  unarchiveSession?: (req: { sessionId: string }) => Promise<{ archivedSessionIds?: string[] } | unknown>
}

interface WorkspaceRegistryLike {
  list?: () => WorkspaceLike[]
}

interface CordisHostContext extends HostContextLike {
  effect: (fn: () => (() => void) | void) => void
  logger?: { info?: (...args: unknown[]) => void; warn?: (...args: unknown[]) => void }
}

export function apply(ctx: CordisHostContext): void {
  const dataDir = defaultDataDirectory()
  const logFile = path.join(dataDir, 'host-log.jsonl')

  const log = (entry: Record<string, unknown>) => {
    try {
      if (
        ctx.logger &&
        typeof ctx.logger.warn === 'function' &&
        String(entry.event || '').includes('error')
      ) {
        ctx.logger.warn('[dsh-session-cal]', entry)
      }
      fs.mkdirSync(dataDir, { recursive: true })
      try {
        const st = fs.statSync(logFile)
        if (st.size > MAX_LOG_BYTES) {
          fs.renameSync(logFile, `${logFile}.1`)
        }
      } catch {
        /* file doesn't exist yet */
      }
      fs.appendFileSync(logFile, JSON.stringify({ ts: Date.now(), ...entry }) + '\n', 'utf8')
    } catch {
      /* logging is best effort */
    }
  }

  const settingsStore = createSettingsStore(dataDir)
  const scheduleStore = createScheduleStore({ dataDir, onLog: log })

  // Mirror `workspaceController.follow` natively (Pitfall #12)
  let workspaceSnapshot: {
    items: WorkspaceLike[]
    archivedSessionIds: string[]
  } = {
    items: [],
    archivedSessionIds: [],
  }
  let workspaceReady = false
  let workspacePump: AbortController | null = null
  let disposed = false
  const baselineWaiters: Array<() => void> = []

  function wakeBaselineWaiters(): void {
    while (baselineWaiters.length > 0) {
      const fn = baselineWaiters.shift()
      if (fn) fn()
    }
  }

  function applyWorkspaceFrame(frame: Record<string, unknown>): void {
    if (!frame || typeof frame !== 'object' || !frame.type) return
    const type = String(frame.type)
    if (type === 'baseline' || type === 'replace') {
      const value = (frame.value && typeof frame.value === 'object' ? frame.value : {}) as Record<
        string,
        unknown
      >
      workspaceSnapshot = {
        items: Array.isArray(value.items) ? (value.items as WorkspaceLike[]) : [],
        archivedSessionIds: Array.isArray(value.archivedSessionIds)
          ? value.archivedSessionIds.map((id) => String(id)).filter(Boolean)
          : [],
      }
      workspaceReady = true
      wakeBaselineWaiters()
      sharedSessionList.invalidate()
      return
    }
    if (type === 'archived') {
      workspaceSnapshot.archivedSessionIds = Array.isArray(frame.archivedSessionIds)
        ? frame.archivedSessionIds.map((id) => String(id)).filter(Boolean)
        : []
      workspaceReady = true
      wakeBaselineWaiters()
      sharedSessionList.invalidate()
      return
    }
    if (type === 'upsert') {
      const view = frame.workspace as WorkspaceLike | undefined
      if (!view) return
      const wid = String(view.workspaceId || view.id || '')
      workspaceSnapshot.items = workspaceSnapshot.items
        .filter((item) => String(item.workspaceId || item.id || '') !== wid)
        .concat([view])
      sharedSessionList.invalidate()
      return
    }
    if (type === 'remove') {
      const wid = String(frame.workspaceId || '')
      workspaceSnapshot.items = workspaceSnapshot.items.filter(
        (item) => String(item.workspaceId || item.id || '') !== wid,
      )
      sharedSessionList.invalidate()
      return
    }
    if (type === 'order' && Array.isArray(frame.workspaceIds)) {
      const byId = new Map(
        workspaceSnapshot.items.map((item) => [String(item.workspaceId || item.id || ''), item]),
      )
      workspaceSnapshot.items = frame.workspaceIds
        .map((id) => byId.get(String(id)))
        .filter((x): x is WorkspaceLike => Boolean(x))
    }
  }

  function startWorkspacePump(): boolean {
    if (disposed) return false
    if (workspacePump) return true
    const controller = hostGet<WorkspaceControllerLike>(ctx, 'workspaceController')
    if (!controller || typeof controller.follow !== 'function') {
      return false
    }
    const ac = new AbortController()
    workspacePump = ac
    let iterable: AsyncIterable<Record<string, unknown>>
    try {
      iterable = controller.follow(ac.signal)
    } catch (err) {
      workspacePump = null
      log({ event: 'workspace-pump-error', message: String((err as Error)?.message || err) })
      wakeBaselineWaiters()
      return false
    }
    ;(async () => {
      try {
        for await (const frame of iterable) {
          if (ac.signal.aborted || disposed) break
          applyWorkspaceFrame(frame)
        }
      } catch (err) {
        if (!ac.signal.aborted && !disposed) {
          log({ event: 'workspace-pump-error', message: String((err as Error)?.message || err) })
        }
      } finally {
        if (workspacePump === ac) workspacePump = null
        wakeBaselineWaiters()
      }
    })()
    return true
  }

  async function waitWorkspaceBaseline(ms = 1200): Promise<boolean> {
    if (disposed) return false
    if (!workspacePump) startWorkspacePump()
    if (workspaceReady) return true
    if (!workspacePump) return false
    await new Promise<void>((resolve) => {
      let timer: ReturnType<typeof setTimeout> | null = null
      const finish = () => {
        if (timer !== null) {
          clearTimeout(timer)
          timer = null
        }
        const idx = baselineWaiters.indexOf(finish)
        if (idx >= 0) baselineWaiters.splice(idx, 1)
        resolve()
      }
      baselineWaiters.push(finish)
      timer = setTimeout(finish, Math.max(20, ms))
      if (typeof timer.unref === 'function') timer.unref()
    })
    return workspaceReady
  }

  function getMergedWorkspaces(): WorkspaceLike[] {
    const registry = hostGet<WorkspaceRegistryLike>(ctx, 'workspaceRegistry')
    let registryList: WorkspaceLike[] = []
    if (registry && typeof registry.list === 'function') {
      try {
        const list = registry.list()
        if (Array.isArray(list)) registryList = list
      } catch {
        /* ignore */
      }
    }
    if (workspaceSnapshot.items.length === 0) return registryList.slice()
    const merged = new Map<string, WorkspaceLike>()
    for (const item of workspaceSnapshot.items) {
      const id = String(item?.workspaceId || item?.id || item?.path || '')
      if (id) merged.set(id, item)
    }
    for (const item of registryList) {
      const id = String(item?.workspaceId || item?.id || item?.path || '')
      if (id && !merged.has(id)) merged.set(id, item)
    }
    return Array.from(merged.values())
  }

  const sharedSessionList = createSharedSessionList({
    ttlMs: 2500,
    listFn: async () => {
      const sc = hostGet<SessionControllerLike>(ctx, 'sessionController')
      if (!sc || typeof sc.list !== 'function') return []
      const signal =
        typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
          ? AbortSignal.timeout(15_000)
          : undefined
      return sc.list({ includeArchived: true, includeBlank: false }, signal)
    },
  })

  function getProxiedSessionController(): SessionControllerLike | null {
    const raw = hostGet<SessionControllerLike>(ctx, 'sessionController')
    if (!raw) return null
    return {
      list: () => sharedSessionList.get(),
      events: raw.events ? (req, sig) => raw.events!(req, sig) : undefined,
    }
  }

  const scheduleService = createScheduleService({
    getSessionController: getProxiedSessionController,
    getWorkspaces: getMergedWorkspaces,
    getArchivedSessionIds: () => workspaceSnapshot.archivedSessionIds,
    ensureWorkspaces: () => waitWorkspaceBaseline(1200),
    store: scheduleStore,
    settingsStore,
    onLog: log,
  })

  async function setSessionArchived(
    sessionId: string,
    archived: boolean,
  ): Promise<{ ok: boolean; sessionId?: string; archived?: boolean; error?: string }> {
    if (!sessionId) return { ok: false, error: 'Missing sessionId' }
    const wc = hostGet<WorkspaceControllerLike>(ctx, 'workspaceController')
    const fn = archived ? wc?.archiveSession : wc?.unarchiveSession
    if (typeof fn !== 'function') {
      return {
        ok: false,
        error: `Host workspaceController.${archived ? 'archiveSession' : 'unarchiveSession'} unavailable`,
      }
    }
    const value = (await fn.call(wc, { sessionId })) as { archivedSessionIds?: string[] } | null
    if (value && Array.isArray(value.archivedSessionIds)) {
      workspaceSnapshot.archivedSessionIds = value.archivedSessionIds.map((id) => String(id)).filter(Boolean)
    } else if (archived) {
      if (!workspaceSnapshot.archivedSessionIds.includes(sessionId)) {
        workspaceSnapshot.archivedSessionIds = workspaceSnapshot.archivedSessionIds.concat([sessionId])
      }
    } else {
      workspaceSnapshot.archivedSessionIds = workspaceSnapshot.archivedSessionIds.filter(
        (id) => id !== sessionId,
      )
    }
    sharedSessionList.invalidate()
    scheduleService.invalidateRevision()
    return { ok: true, sessionId, archived }
  }

  async function handleRpc(action: RpcAction, payload: Record<string, unknown>): Promise<unknown> {
    switch (action) {
      case 'schedule':
        return scheduleService.getSchedule(payload as Partial<ScheduleQueryParams>)

      case 'scheduleDetail':
        return scheduleService.getScheduleDetail(payload as unknown as ScheduleDetailParams)

      case 'sessionArchive':
        return setSessionArchived(String(payload.sessionId || '').trim(), true)

      case 'sessionUnarchive':
        return setSessionArchived(String(payload.sessionId || '').trim(), false)

      case 'settingsGet': {
        const [settings, knownWorkspaces, cacheStats] = await Promise.all([
          settingsStore.load(),
          scheduleService.listKnownWorkspaces(),
          scheduleStore.getStats(),
        ])
        return { ok: true, settings, knownWorkspaces, cacheStats }
      }

      case 'settingsSave': {
        const next = (
          payload.settings && typeof payload.settings === 'object' ? payload.settings : payload
        ) as Partial<SessionCalSettings>
        const settings = await settingsStore.save(next)
        scheduleService.invalidateRevision()
        const [knownWorkspaces, cacheStats] = await Promise.all([
          scheduleService.listKnownWorkspaces(),
          scheduleStore.getStats(),
        ])
        return { ok: true, settings, knownWorkspaces, cacheStats }
      }

      case 'cacheStats': {
        const cacheStats = await scheduleStore.getStats()
        return { ok: true, cacheStats }
      }

      case 'cacheReset': {
        await scheduleStore.reset()
        sharedSessionList.invalidate()
        scheduleService.invalidateRevision()
        const cacheStats = await scheduleStore.getStats()
        return { ok: true, cacheStats }
      }

      case 'openPath': {
        const targetPath = String(payload.path || '').trim()
        const sessionId = String(payload.sessionId || '').trim()
        return openPathViaHost(ctx, targetPath, sessionId)
      }

      default:
        return { ok: false, error: `Unsupported action: ${String(action)}` }
    }
  }

  startWorkspacePump()
  const routes = createHttpRoutes({ handle: handleRpc, onLog: log })
  ctx.effect(() => routes.register(ctx))

  ctx.effect(() => () => {
    disposed = true
    wakeBaselineWaiters()
    if (workspacePump) {
      try {
        workspacePump.abort()
      } catch {
        /* best effort */
      }
      workspacePump = null
    }
    scheduleService.dispose()
    scheduleStore.close().catch(() => {})
  })
}
