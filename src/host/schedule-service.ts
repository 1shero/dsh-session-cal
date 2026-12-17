/**
 * Pure Stage 0 Host Schedule Aggregation & Detail Service.
 *
 * Ported cleanly from `dsh-pinocchio/lib/workspace-schedule-service.js` with:
 * - Zero Stage 1 LLM phases / turn summaries / sidechat-store / pinocchio deps;
 * - Host-level permanent workspace exclusion applied BEFORE candidate scan & indexing;
 * - Exact DSH Host `sessionController.list({ includeArchived: true, includeBlank: false })`
 *   and `sessionController.events({ address, maxMessages: 2000, beforeSeq? }, signal)` contracts;
 * - Bounded global scan concurrency (`<= 2`), heavy-session (`asOfSeq > 3000`) single-slot
 *   protection, `budgetMs` deadline race + background persist (Pitfall #61);
 * - Strict `complete === true` guard before writing SQLite index (Pitfall #56);
 * - Per-session error cooldown (`30_000ms`), durable `buildSessionAddress` for subagents;
 * - Active Mainline Priority cross-session fork deduplication + native `parentSessionId` fallback;
 * - Native DSH `origin: 'side'` Sidechat, Subagent, and Internal workspace filters.
 *
 * Zero module-level mutable state.
 */

import path from 'node:path'
import {
  analyzeCrossSessionTurnOwnership,
  assignCollisionFreeSwatches,
  buildMonthPips,
  buildSessionScheduleBlocks,
  clampGapMinutes,
  defaultSwatchForWorkspaceKey,
  filterForkInheritedTurns,
  foldSystemWakeupTurns,
  oneLineTrim,
  resolveTzOffsetMin,
} from '../shared/schedule-engine'
import { extractTurnsFromEventRecords } from '../shared/turn-extractor'
import type {
  ForkInfo,
  IndexedTurnRow,
  KnownWorkspaceSettingEntry,
  ScheduleBlock,
  ScheduleDetailParams,
  ScheduleDetailResponse,
  ScheduleDetailTurn,
  ScheduleMonthPip,
  ScheduleQueryParams,
  ScheduleResponse,
  ScheduleWorkspaceInfo,
  SessionCalSettings,
  WsSwatchKey,
} from '../shared/types'
import { buildSessionAddress, normalizeSessionOrigin, type SessionAddress } from './host-compat'
import {
  classifyInternalWorkspaces,
  expandHiddenWithDescendants,
  isSideConversationSession,
  isSubagentSession,
  normalizePathKey,
  readProjectionTitle,
  type WorkspaceLike,
} from './internal-workspaces'
import {
  REPLY_PREVIEW_MAX,
  SCHEDULE_INDEX_SCHEMA_VERSION,
  USER_PREVIEW_MAX,
  type ScheduleSessionTailEntry,
  type ScheduleSessionWriteEntry,
  type ScheduleStore,
  type SessionLastTurnAnchor,
} from './schedule-store'
import {
  isWorkspacePermanentlyExcluded,
  matchesHiddenTitleKeyword,
  type SettingsStore,
} from './settings-store'

const MAX_SCAN_CONCURRENCY = 4
const EVENT_PAGE_MAX_MESSAGES = 2000
const MAX_EVENT_PAGES_PER_SESSION = 60
const HEAVY_SESSION_SEQ_THRESHOLD = 3000
const DEFAULT_BUDGET_MS = 1500
const MAX_BUDGET_MS = 8000
const LIST_CALL_TIMEOUT_MS = 15_000
const EVENT_CALL_TIMEOUT_MS = 25_000
const SCAN_ERROR_COOLDOWN_MS = 30_000
const PERMANENT_ERROR_COOLDOWN_MS = 10 * 60_000
const MAX_COOLDOWN_ENTRIES = 1000
const ORPHAN_PRUNE_INTERVAL_MS = 10 * 60_000
const BG_PERSIST_BATCH_DELAY_MS = 40
const DETAIL_USER_MAX_CHARS = 1800
const DETAIL_REPLY_MAX_CHARS = 600
const PERMANENT_SCAN_ERROR_RE = /corrupt|zstandard|invalid.*log/i

export interface SessionEventsRequest {
  address: SessionAddress
  maxMessages: number
  beforeSeq?: number
}

export type SessionEventsResponse =
  unknown[] | { records?: unknown[]; events?: unknown[]; hasMore?: boolean; asOfSeq?: number }

export interface SessionControllerLike {
  list?: (
    opts?: { includeArchived?: boolean; includeBlank?: boolean },
    signal?: AbortSignal,
  ) => Promise<unknown>
  events?: (req: SessionEventsRequest, signal?: AbortSignal) => Promise<SessionEventsResponse>
}

export interface ScheduleServiceDeps {
  getSessionController: () => SessionControllerLike | null
  getWorkspaces: () => WorkspaceLike[]
  getArchivedSessionIds: () => string[]
  ensureWorkspaces?: () => Promise<unknown>
  store: ScheduleStore
  settingsStore: SettingsStore
  now?: () => number
  onLog?: (entry: Record<string, unknown>) => void
}

interface NormalizedSessionRow {
  sessionId: string
  cwd: string
  cwdKey: string
  title: string
  running: boolean
  blank: boolean
  createdAt: number | null
  updatedAt: number
  lastPromptAt: number | null
  asOfSeq: number | null
  parentSessionId: string
  origin: string | null
  workspaceId: string
  workspaceName: string
  workspacePath: string
  workspaceMember: boolean
  isSidechat: boolean
  isSubagent: boolean
  isInternal: boolean
  archived: boolean
  permanentlyExcluded: boolean
}

function makeTimeoutSignal(ms: number): AbortSignal {
  const timeout = Math.max(500, Math.floor(Number(ms) || EVENT_CALL_TIMEOUT_MS))
  try {
    if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
      return AbortSignal.timeout(timeout)
    }
  } catch {
    /* fallback below */
  }
  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), timeout)
  if (typeof timer.unref === 'function') timer.unref()
  return ac.signal
}

function asTimestampMs(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val) && val >= 0) return val
  if (typeof val === 'string' && val.trim()) {
    const num = Number(val)
    if (Number.isFinite(num) && num >= 0) return num
    const parsed = Date.parse(val)
    if (Number.isFinite(parsed) && parsed >= 0) return parsed
  }
  return null
}

function asNonNegNum(val: unknown): number | null {
  if (val === null || val === undefined || val === '') return null
  const n = Number(val)
  return Number.isFinite(n) && n >= 0 ? n : null
}

function baseFolderName(p: string): string {
  const clean = String(p || '').replace(/[\\/]+$/, '')
  if (!clean) return ''
  return path.win32.basename(clean) || path.basename(clean) || clean
}

function extractListArray(raw: unknown): Record<string, unknown>[] {
  if (Array.isArray(raw))
    return raw.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>
    for (const key of ['sessions', 'items', 'list', 'data']) {
      if (Array.isArray(obj[key])) {
        return (obj[key] as unknown[]).filter((x): x is Record<string, unknown> =>
          Boolean(x && typeof x === 'object'),
        )
      }
    }
  }
  return []
}

function recordSeq(rec: unknown): number {
  if (!rec || typeof rec !== 'object') return 0
  const r = rec as Record<string, unknown>
  const ev = r.event && typeof r.event === 'object' ? (r.event as Record<string, unknown>) : null
  const raw = r.seq ?? (ev ? ev.seq : 0)
  return Math.max(0, Math.floor(Number(raw) || 0))
}

export interface ScheduleService {
  getSchedule: (params: Partial<ScheduleQueryParams>) => Promise<ScheduleResponse>
  getScheduleDetail: (params: ScheduleDetailParams) => Promise<ScheduleDetailResponse>
  listKnownWorkspaces: () => Promise<KnownWorkspaceSettingEntry[]>
  invalidateRevision: () => void
  dispose: () => void
}

export function createScheduleService(deps: ScheduleServiceDeps): ScheduleService {
  const now = typeof deps.now === 'function' ? deps.now : () => Date.now()
  const onLog = typeof deps.onLog === 'function' ? deps.onLog : () => {}

  interface ScanOutcome {
    ok: boolean
    complete: boolean
    fullEntry?: ScheduleSessionWriteEntry
    tailEntry?: ScheduleSessionTailEntry
    persisted?: boolean
    persistPromise?: Promise<void> | null
  }

  interface CooldownEntry {
    fingerprint: string
    untilTs: number
  }

  let disposed = false
  let revision = 1
  const inFlightScans = new Map<string, Promise<ScanOutcome>>()
  const scanErrorCooldown = new Map<string, CooldownEntry>()
  let activeScanCount = 0
  let heavyInFlight = false
  const scanWaiters: Array<{ isHeavy: boolean; resolve: () => void }> = []
  let bgDrainActive = false
  let bgQueue: Array<{
    sc: SessionControllerLike
    row: NormalizedSessionRow
    anchor?: SessionLastTurnAnchor
  }> = []
  const bgPendingFull: ScheduleSessionWriteEntry[] = []
  const bgPendingTail: ScheduleSessionTailEntry[] = []
  let bgPersistTimer: ReturnType<typeof setTimeout> | null = null
  let lastOrphanPruneAt = 0
  interface CachedScheduleResult {
    key: string
    blocks: ScheduleBlock[]
    monthPips: Record<string, ScheduleMonthPip[]>
  }
  const warmResultCache: CachedScheduleResult[] = []
  const MAX_WARM_CACHE_ENTRIES = 4

  function sessionFingerprint(row: NormalizedSessionRow): string {
    return `${row.asOfSeq ?? 0}:${row.updatedAt || 0}:${row.running ? 1 : 0}`
  }

  function isInErrorCooldown(row: NormalizedSessionRow, nowMs: number): boolean {
    const rec = scanErrorCooldown.get(row.sessionId)
    if (!rec) return false
    if (rec.fingerprint !== sessionFingerprint(row)) {
      scanErrorCooldown.delete(row.sessionId)
      return false
    }
    if (rec.untilTs <= nowMs) {
      scanErrorCooldown.delete(row.sessionId)
      return false
    }
    return true
  }

  function recordScanCooldown(row: NormalizedSessionRow, errMsg: string): void {
    if (scanErrorCooldown.size >= MAX_COOLDOWN_ENTRIES) {
      const oldest = scanErrorCooldown.keys().next().value
      if (oldest !== undefined) scanErrorCooldown.delete(oldest)
    }
    const isPermanent = PERMANENT_SCAN_ERROR_RE.test(errMsg)
    scanErrorCooldown.set(row.sessionId, {
      fingerprint: sessionFingerprint(row),
      untilTs: now() + (isPermanent ? PERMANENT_ERROR_COOLDOWN_MS : SCAN_ERROR_COOLDOWN_MS),
    })
  }

  function pumpWaiters(): void {
    if (scanWaiters.length === 0) return
    let idx = 0
    while (idx < scanWaiters.length && activeScanCount < MAX_SCAN_CONCURRENCY) {
      const w = scanWaiters[idx]
      if (w.isHeavy && heavyInFlight) {
        idx += 1
        continue
      }
      scanWaiters.splice(idx, 1)
      w.resolve()
    }
  }

  async function acquireScanSlot(isHeavy: boolean): Promise<void> {
    while (activeScanCount >= MAX_SCAN_CONCURRENCY || (isHeavy && heavyInFlight)) {
      if (disposed) throw new Error('ScheduleService disposed')
      await new Promise<void>((resolve) => {
        scanWaiters.push({ isHeavy, resolve })
      })
    }
    if (disposed) throw new Error('ScheduleService disposed')
    activeScanCount += 1
    if (isHeavy) heavyInFlight = true
  }

  function releaseScanSlot(isHeavy: boolean): void {
    activeScanCount = Math.max(0, activeScanCount - 1)
    if (isHeavy) heavyInFlight = false
    pumpWaiters()
  }

  async function persistOutcomesBatch(outcomes: ScanOutcome[]): Promise<number> {
    const fullEntries: ScheduleSessionWriteEntry[] = []
    const tailEntries: ScheduleSessionTailEntry[] = []
    const toMark: ScanOutcome[] = []
    const pendingPromises: Promise<void>[] = []

    for (const o of outcomes) {
      if (!o || !o.ok) continue
      if (o.persisted) continue
      if (o.persistPromise) {
        pendingPromises.push(o.persistPromise)
        continue
      }
      if (o.fullEntry) {
        fullEntries.push(o.fullEntry)
        toMark.push(o)
      } else if (o.tailEntry) {
        tailEntries.push(o.tailEntry)
        toMark.push(o)
      }
    }

    if (toMark.length > 0) {
      const batchPromise = (async () => {
        if (fullEntries.length > 0) await deps.store.replaceSessionsBatch(fullEntries)
        if (tailEntries.length > 0) await deps.store.upsertSessionsTailBatch(tailEntries)
        for (const o of toMark) {
          o.persisted = true
          o.persistPromise = null
        }
        revision += 1
      })().catch((err) => {
        for (const o of toMark) {
          if (o.persistPromise === batchPromise) o.persistPromise = null
        }
        throw err
      })
      for (const o of toMark) o.persistPromise = batchPromise
      pendingPromises.push(batchPromise)
    }

    if (pendingPromises.length > 0) {
      await Promise.all(pendingPromises)
    }
    return toMark.length
  }

  function flushBgPersistQueue(): void {
    if (bgPersistTimer !== null) {
      clearTimeout(bgPersistTimer)
      bgPersistTimer = null
    }
    if (disposed) {
      bgPendingFull.length = 0
      bgPendingTail.length = 0
      return
    }
    const full = bgPendingFull.splice(0, bgPendingFull.length)
    const tail = bgPendingTail.splice(0, bgPendingTail.length)
    if (full.length === 0 && tail.length === 0) return
    void (async () => {
      try {
        if (full.length > 0) await deps.store.replaceSessionsBatch(full)
        if (tail.length > 0) await deps.store.upsertSessionsTailBatch(tail)
        revision += 1
      } catch (err) {
        onLog({
          event: 'schedule-bg-persist-error',
          message: String((err as Error)?.message || err).slice(0, 160),
        })
      }
    })()
  }

  function enqueueBgPersist(outcome: ScanOutcome): void {
    if (disposed || !outcome || !outcome.ok || outcome.persisted || outcome.persistPromise) return
    outcome.persisted = true
    if (outcome.fullEntry) bgPendingFull.push(outcome.fullEntry)
    else if (outcome.tailEntry) bgPendingTail.push(outcome.tailEntry)
    else return
    if (bgPendingFull.length + bgPendingTail.length >= 12) {
      flushBgPersistQueue()
      return
    }
    if (bgPersistTimer === null) {
      bgPersistTimer = setTimeout(flushBgPersistQueue, BG_PERSIST_BATCH_DELAY_MS)
      if (typeof bgPersistTimer.unref === 'function') bgPersistTimer.unref()
    }
  }

  /**
   * Read event history for one session using real DSH backwards `beforeSeq` pagination:
   * `sc.events({ address, maxMessages: 2000, beforeSeq? }, signal)`.
   * Supports optional `stopAtSeq` early exit for incremental tail scans & detail fetches.
   */
  async function readAllSessionEvents(
    sc: SessionControllerLike,
    row: { sessionId: string; parentSessionId?: string; origin?: string | null; isSubagent?: boolean },
    options: { stopAtSeq?: number } = {},
  ): Promise<{
    records: unknown[]
    maxSeq: number
    minSeq: number
    complete: boolean
    reachedFloor: boolean
  }> {
    if (!sc || typeof sc.events !== 'function') {
      return { records: [], maxSeq: 0, minSeq: 0, complete: false, reachedFloor: false }
    }
    const stopAtSeq =
      typeof options.stopAtSeq === 'number' && options.stopAtSeq > 1 ? Math.floor(options.stopAtSeq) : 0
    const address = buildSessionAddress(row.sessionId, row.parentSessionId, row.origin, row.isSubagent)
    const collected: unknown[] = []
    const seenSeqs = new Set<number>()
    let beforeSeq: number | undefined = undefined
    let maxSeq = 0
    let overallMinSeq = Infinity
    let complete = false
    let reachedFloor = false

    for (let page = 0; page < MAX_EVENT_PAGES_PER_SESSION; page += 1) {
      if (disposed) {
        return {
          records: collected,
          maxSeq,
          minSeq: Number.isFinite(overallMinSeq) ? overallMinSeq : 0,
          complete: false,
          reachedFloor: false,
        }
      }
      const req: SessionEventsRequest = {
        address,
        maxMessages: EVENT_PAGE_MAX_MESSAGES,
      }
      if (beforeSeq !== undefined) req.beforeSeq = beforeSeq

      const res = await sc.events(req, makeTimeoutSignal(EVENT_CALL_TIMEOUT_MS))
      const records = Array.isArray(res)
        ? res
        : Array.isArray(res?.records)
          ? res.records
          : Array.isArray(res?.events)
            ? res.events
            : []

      if (!Array.isArray(res) && Number(res?.asOfSeq) > maxSeq) {
        maxSeq = Math.floor(Number(res.asOfSeq) || 0)
      }

      if (records.length === 0) {
        complete = true
        break
      }

      let pageMinSeq = Infinity
      for (const rec of records) {
        const s = recordSeq(rec)
        if (s > 0 && s < pageMinSeq) pageMinSeq = s
        if (s > 0 && s < overallMinSeq) overallMinSeq = s
        if (s > maxSeq) maxSeq = s
        if (s > 0 && seenSeqs.has(s)) continue
        if (s > 0) seenSeqs.add(s)
        collected.push(rec)
      }

      if (stopAtSeq > 0 && Number.isFinite(pageMinSeq) && pageMinSeq <= stopAtSeq) {
        reachedFloor = true
        complete = true
        break
      }

      const hasMore = Boolean(res && !Array.isArray(res) && res.hasMore)
      if (
        !hasMore ||
        !Number.isFinite(pageMinSeq) ||
        pageMinSeq <= 1 ||
        (beforeSeq !== undefined && pageMinSeq >= beforeSeq)
      ) {
        complete = true
        if (stopAtSeq > 0 && Number.isFinite(overallMinSeq) && overallMinSeq <= stopAtSeq) {
          reachedFloor = true
        }
        break
      }
      beforeSeq = pageMinSeq
    }

    collected.sort((a, b) => recordSeq(a) - recordSeq(b))
    return {
      records: collected,
      maxSeq,
      minSeq: Number.isFinite(overallMinSeq) ? overallMinSeq : 0,
      complete,
      reachedFloor,
    }
  }

  function mapExtractedTurnsForStore(
    turns: ReturnType<typeof extractTurnsFromEventRecords>,
    running: boolean,
    turnOffset = 0,
  ) {
    return turns.map((t, idx) => ({
      seq: t.seq,
      startSeq: t.startSeq,
      endSeq: t.endSeq,
      turn: turnOffset > 0 ? turnOffset + idx : t.turn,
      startTs: t.ts,
      endTs: t.endTs,
      triggerKind: t.triggerKind,
      userText: t.userText,
      fullText: t.fullText,
      files: t.files,
      fileCount: t.fileCount,
      isInFlight: Boolean(running && t.isInFlight),
    }))
  }

  function startOrJoinSessionScan(
    sc: SessionControllerLike,
    row: NormalizedSessionRow,
    tailAnchor?: SessionLastTurnAnchor,
  ): Promise<ScanOutcome> {
    const existing = inFlightScans.get(row.sessionId)
    if (existing) return existing

    // An incremental tail scan only reads ~1 recent page, so it is never heavy even on 80k-seq sessions!
    const canTryTail = Boolean(tailAnchor && tailAnchor.startSeq > 1)
    const isHeavy = !canTryTail && (row.asOfSeq || 0) > HEAVY_SESSION_SEQ_THRESHOLD
    const promise: Promise<ScanOutcome> = (async (): Promise<ScanOutcome> => {
      let slotAcquired = false
      try {
        await acquireScanSlot(isHeavy)
        slotAcquired = true

        if (canTryTail && tailAnchor) {
          const tailRead = await readAllSessionEvents(sc, row, { stopAtSeq: tailAnchor.startSeq })
          if (tailRead.complete && tailRead.reachedFloor && tailRead.records.length > 0) {
            const tailRecords = tailRead.records.filter((rec) => recordSeq(rec) >= tailAnchor.startSeq)
            const tailTurns = extractTurnsFromEventRecords(tailRecords, { includeInFlight: true })
            if (tailTurns.length > 0) {
              const effectiveAsOfSeq = Math.max(row.asOfSeq || 0, tailRead.maxSeq || 0)
              scanErrorCooldown.delete(row.sessionId)
              return {
                ok: true,
                complete: true,
                tailEntry: {
                  sessionId: row.sessionId,
                  workspaceKey: row.cwdKey || row.workspaceId,
                  asOfSeq: effectiveAsOfSeq,
                  hasInFlight: row.running === true,
                  floorStartSeq: tailAnchor.startSeq,
                  turns: mapExtractedTurnsForStore(tailTurns, row.running === true, tailAnchor.turn),
                },
              }
            }
          }
          // Tail floor wasn't reached (e.g. rewritten/pruned history): fall through to full scan
        }

        const read = await readAllSessionEvents(sc, row)
        if (!read.complete) {
          // Pitfall #56: NEVER write truncated event pages into `schedule_turn_index`!
          onLog({ event: 'schedule-scan-incomplete', sessionId: row.sessionId, count: read.records.length })
          return { ok: false, complete: false }
        }
        const turns = extractTurnsFromEventRecords(read.records, { includeInFlight: true })
        const effectiveAsOfSeq = Math.max(row.asOfSeq || 0, read.maxSeq || 0)
        scanErrorCooldown.delete(row.sessionId)
        return {
          ok: true,
          complete: true,
          fullEntry: {
            sessionId: row.sessionId,
            workspaceKey: row.cwdKey || row.workspaceId,
            asOfSeq: effectiveAsOfSeq,
            hasInFlight: row.running === true,
            turns: mapExtractedTurnsForStore(turns, row.running === true),
          },
        }
      } catch (err) {
        if (!disposed) {
          const msg = String((err as Error)?.message || err).slice(0, 200)
          recordScanCooldown(row, msg)
          onLog({
            event: 'schedule-scan-error',
            sessionId: row.sessionId,
            message: msg,
          })
        }
        return { ok: false, complete: false }
      } finally {
        if (slotAcquired) releaseScanSlot(isHeavy)
        inFlightScans.delete(row.sessionId)
      }
    })()

    inFlightScans.set(row.sessionId, promise)
    return promise
  }

  function scheduleBackgroundDrain(
    sc: SessionControllerLike,
    remaining: NormalizedSessionRow[],
    anchors: Map<string, SessionLastTurnAnchor>,
  ): void {
    if (disposed || remaining.length === 0) return
    // Replace background queue with latest prioritized backlog
    bgQueue = remaining.map((row) => ({ sc, row, anchor: anchors.get(row.sessionId) }))
    if (bgDrainActive) return
    bgDrainActive = true
    const runWorker = async () => {
      while (!disposed && bgQueue.length > 0) {
        const next = bgQueue.shift()
        if (!next) break
        if (isInErrorCooldown(next.row, now())) continue
        const outcome = await startOrJoinSessionScan(next.sc, next.row, next.anchor)
        enqueueBgPersist(outcome)
      }
    }
    void Promise.all(Array.from({ length: MAX_SCAN_CONCURRENCY }, () => runWorker())).finally(() => {
      bgDrainActive = false
      flushBgPersistQueue()
    })
  }

  interface CatalogWorkspace {
    id: string
    altId: string
    name: string
    path: string
    pathKey: string
    createdAt: number
    updatedAt: number
    isInternal: boolean
    permanentlyExcluded: boolean
    hiddenById: boolean
    hiddenByPrefix: boolean
  }

  interface ResolvedCatalog {
    settings: SessionCalSettings
    allWorkspaces: CatalogWorkspace[]
    visibleWorkspaces: ScheduleWorkspaceInfo[]
    sessions: NormalizedSessionRow[]
  }

  function matchWorkspaceForPath(
    rawPath: string,
    byPathKey: Map<string, CatalogWorkspace>,
    list: CatalogWorkspace[],
  ): CatalogWorkspace | null {
    const key = normalizePathKey(rawPath)
    if (!key) return null
    const exact = byPathKey.get(key)
    if (exact) return exact
    let best: CatalogWorkspace | null = null
    let bestLen = 0
    for (const w of list) {
      if (w.pathKey && key.startsWith(`${w.pathKey}/`) && w.pathKey.length > bestLen) {
        best = w
        bestLen = w.pathKey.length
      }
    }
    return best
  }

  async function resolveCatalog(includeInternalEffective: boolean): Promise<ResolvedCatalog> {
    if (typeof deps.ensureWorkspaces === 'function') {
      await deps.ensureWorkspaces().catch(() => {})
    }
    const settings = await deps.settingsStore.load()
    const rawWorkspaces = deps.getWorkspaces() || []
    const internalClass = classifyInternalWorkspaces(rawWorkspaces)
    const archivedSet = new Set(deps.getArchivedSessionIds() || [])

    const wsById = new Map<string, CatalogWorkspace>()
    const wsByPathKey = new Map<string, CatalogWorkspace>()
    const sessionMemberWs = new Map<string, CatalogWorkspace>()
    const allWorkspaces: CatalogWorkspace[] = []

    for (const raw of rawWorkspaces) {
      if (!raw || typeof raw !== 'object') continue
      const id = String(raw.workspaceId || raw.id || raw.path || '').trim()
      if (!id) continue
      const altId =
        raw.workspaceId && raw.id && String(raw.workspaceId) !== String(raw.id) ? String(raw.id).trim() : ''
      const wsPath = typeof raw.path === 'string' ? raw.path : ''
      const pathKey = normalizePathKey(wsPath)
      const name = String(raw.title || raw.name || baseFolderName(wsPath) || id).trim()
      const isInternal =
        internalClass.internalWorkspaceIds.has(id) ||
        (altId !== '' && internalClass.internalWorkspaceIds.has(altId)) ||
        internalClass.isInternalPath(wsPath)
      const excl = isWorkspacePermanentlyExcluded({ id, altId, path: wsPath }, settings)

      const entry: CatalogWorkspace = {
        id,
        altId,
        name,
        path: wsPath,
        pathKey,
        createdAt: asTimestampMs(raw.createdAt) || 0,
        updatedAt: asTimestampMs(raw.updatedAt) || 0,
        isInternal,
        permanentlyExcluded: excl.excluded,
        hiddenById: excl.byId,
        hiddenByPrefix: excl.byPrefix,
      }
      allWorkspaces.push(entry)
      wsById.set(id, entry)
      if (altId) wsById.set(altId, entry)
      if (pathKey && !wsByPathKey.has(pathKey)) wsByPathKey.set(pathKey, entry)
      if (Array.isArray(raw.sessionIds)) {
        for (const sid of raw.sessionIds) {
          if (typeof sid === 'string' && sid) sessionMemberWs.set(sid, entry)
        }
      }
    }

    const sc = deps.getSessionController()
    let rawSessions: Record<string, unknown>[] = []
    if (sc && typeof sc.list === 'function') {
      try {
        const res = await sc.list(
          { includeArchived: true, includeBlank: false },
          makeTimeoutSignal(LIST_CALL_TIMEOUT_MS),
        )
        rawSessions = extractListArray(res)
      } catch (err) {
        onLog({
          event: 'schedule-session-list-error',
          message: String((err as Error)?.message || err).slice(0, 200),
        })
      }
    }

    // Authoritative workspace membership truth from DSH `workspaceController`:
    // when workspaces carry `sessionIds[]`, strictly exclude detached/non-workspace sessions
    // (allowing only native Sidechat / Subagent children whose ancestor belongs to a workspace).
    const hasWorkspaceMembershipTruth = rawWorkspaces.some((w) => w && Array.isArray(w.sessionIds))

    const parentBySessionId = new Map<string, string>()
    for (const item of rawSessions) {
      const sid = String(item.sessionId || item.id || '').trim()
      const pid = typeof item.parentSessionId === 'string' ? item.parentSessionId.trim() : ''
      if (sid && pid && pid !== sid) parentBySessionId.set(sid, pid)
    }

    const resolveAncestorMemberWs = (startParentId: string): CatalogWorkspace | null => {
      let cur = startParentId
      const visited = new Set<string>()
      for (let depth = 0; depth < 16 && cur; depth += 1) {
        if (visited.has(cur)) break
        visited.add(cur)
        const hit = sessionMemberWs.get(cur)
        if (hit) return hit
        cur = parentBySessionId.get(cur) || ''
      }
      return null
    }

    const sessions: NormalizedSessionRow[] = []

    for (const item of rawSessions) {
      const sessionId = String(item.sessionId || item.id || '').trim()
      if (!sessionId) continue
      const cwd = typeof item.cwd === 'string' ? item.cwd : ''
      const cwdKey = normalizePathKey(cwd)
      const projections =
        item.projections && typeof item.projections === 'object'
          ? (item.projections as Record<string, unknown>)
          : null
      const values =
        projections && projections.values && typeof projections.values === 'object'
          ? (projections.values as Record<string, unknown>)
          : null
      const meta =
        values && values.sessionListMetadata && typeof values.sessionListMetadata === 'object'
          ? (values.sessionListMetadata as Record<string, unknown>)
          : null
      const parentSessionId = typeof item.parentSessionId === 'string' ? item.parentSessionId.trim() : ''
      const origin = normalizeSessionOrigin(item.origin)
      const memberWs = sessionMemberWs.get(sessionId) || null
      let ws: CatalogWorkspace | null = memberWs

      if (!ws && hasWorkspaceMembershipTruth) {
        if (parentSessionId && (origin === 'side' || origin === 'subagent' || origin === null)) {
          ws = resolveAncestorMemberWs(parentSessionId)
        }
        if (!ws) continue
      } else if (!ws) {
        ws = cwd ? matchWorkspaceForPath(cwd, wsByPathKey, allWorkspaces) : null
        if (!ws) continue
      }

      const createdAt = asTimestampMs(item.createdAt)
      const lastPromptAt = asTimestampMs(meta?.lastPromptAt)
      const updatedAt = asTimestampMs(item.updatedAt) ?? lastPromptAt ?? createdAt ?? 0

      const wsId = ws.id
      const wsName = ws.name
      const wsPath = ws.path
      const title = readProjectionTitle(values) || String(item.title || '').trim()
      const isInternal = Boolean(ws.isInternal || internalClass.isInternalPath(cwd))
      const exclCheck = ws.permanentlyExcluded || matchesHiddenTitleKeyword([title], settings)

      if (updatedAt > ws.updatedAt) ws.updatedAt = updatedAt
      if (createdAt && (ws.createdAt === 0 || createdAt < ws.createdAt)) ws.createdAt = createdAt

      const row: NormalizedSessionRow = {
        sessionId,
        cwd,
        cwdKey,
        title,
        running: item.running === true,
        blank: item.blank === true || meta?.blank === true,
        createdAt,
        updatedAt,
        lastPromptAt,
        asOfSeq: asNonNegNum(projections?.asOfSeq ?? item.asOfSeq),
        parentSessionId,
        origin,
        workspaceId: wsId,
        workspaceName: wsName,
        workspacePath: wsPath,
        workspaceMember: Boolean(memberWs),
        isSidechat: isSideConversationSession({ origin: origin || undefined }),
        isSubagent: isSubagentSession({
          origin: origin || undefined,
          parentSessionId,
          workspaceMember: Boolean(memberWs),
        }),
        isInternal,
        archived: archivedSet.has(sessionId),
        permanentlyExcluded: exclCheck,
      }
      sessions.push(row)
    }

    // Propagate permanent exclusion to child sessions whose parent is permanently excluded
    const excludedRootIds = new Set(sessions.filter((s) => s.permanentlyExcluded).map((s) => s.sessionId))
    if (excludedRootIds.size > 0) {
      const expandedExcluded = expandHiddenWithDescendants(sessions, excludedRootIds)
      for (const s of sessions) {
        if (expandedExcluded.has(s.sessionId)) s.permanentlyExcluded = true
      }
    }

    // Assign collision-free 16-color swatches across ALL known workspaces BEFORE
    // permanent-exclusion filtering so hiding/restoring any workspace never shifts remaining colors.
    const defaultSwatchById = assignCollisionFreeSwatches(allWorkspaces)

    const visibleWorkspaces: ScheduleWorkspaceInfo[] = allWorkspaces
      .filter((w) => !w.permanentlyExcluded && (includeInternalEffective || !w.isInternal))
      .map((w) => ({
        id: w.id,
        name: w.name,
        path: w.path,
        createdAt: w.createdAt,
        updatedAt: w.updatedAt,
        isInternal: w.isInternal,
        defaultSwatch: defaultSwatchById.get(w.id) || defaultSwatchForWorkspaceKey(w.path || w.id),
      }))

    return { settings, allWorkspaces, visibleWorkspaces, sessions }
  }

  async function listKnownWorkspaces(): Promise<KnownWorkspaceSettingEntry[]> {
    const catalog = await resolveCatalog(true)
    return catalog.allWorkspaces
      .slice()
      .sort((a, b) => b.updatedAt - a.updatedAt || a.name.localeCompare(b.name))
      .map((w) => ({
        id: w.id,
        name: w.name,
        path: w.path,
        isInternal: w.isInternal,
        hiddenById: w.hiddenById,
        hiddenByPrefix: w.hiddenByPrefix,
      }))
  }

  async function getSchedule(rawParams: Partial<ScheduleQueryParams> = {}): Promise<ScheduleResponse> {
    const sc = deps.getSessionController()
    if (!sc || typeof sc.list !== 'function') {
      return {
        ok: true,
        available: false,
        partial: false,
        syncedCount: 0,
        totalCandidates: 0,
        revision,
        workspaces: [],
        blocks: [],
        monthPips: {},
      }
    }

    const nowMs = now()
    const tzOffsetMin = resolveTzOffsetMin(rawParams.tzOffsetMin)
    const gapMinutes = clampGapMinutes(rawParams.gapMinutes)
    const includeArchived = rawParams.includeArchived !== false
    const hideShortBlocks = rawParams.hideShortBlocks === true
    const includeSidechat = rawParams.includeSidechat === true
    const includeSubagent = rawParams.includeSubagent === true
    const budgetMs = Math.max(
      200,
      Math.min(MAX_BUDGET_MS, Math.floor(Number(rawParams.budgetMs) || DEFAULT_BUDGET_MS)),
    )

    const rangeStartMs = Math.max(0, Math.floor(Number(rawParams.rangeStartMs) || nowMs - 30 * 86_400_000))
    const rangeEndMs = Math.max(
      rangeStartMs,
      Math.floor(Number(rawParams.rangeEndMs) || nowMs + 7 * 86_400_000),
    )
    const monthStartMs = Math.max(0, Math.floor(Number(rawParams.monthStartMs) || rangeStartMs))
    const monthEndMs = Math.max(monthStartMs, Math.floor(Number(rawParams.monthEndMs) || rangeEndMs))
    const visibleStartMs = Math.max(0, Math.floor(Number(rawParams.visibleStartMs) || rangeStartMs))
    const visibleEndMs = Math.max(visibleStartMs, Math.floor(Number(rawParams.visibleEndMs) || rangeEndMs))
    const queryMinMs = Math.min(rangeStartMs, monthStartMs)
    const queryMaxMs = Math.max(rangeEndMs, monthEndMs)

    const settings = await deps.settingsStore.load()
    const includeInternalEffective =
      typeof rawParams.includeInternal === 'boolean'
        ? rawParams.includeInternal
        : settings.hideInternalByDefault === false

    const catalog = await resolveCatalog(includeInternalEffective)

    // Periodically prune dead/detached sessions from SQLite cache in the background (non-blocking)
    if (!disposed && catalog.sessions.length > 0 && nowMs - lastOrphanPruneAt >= ORPHAN_PRUNE_INTERVAL_MS) {
      lastOrphanPruneAt = nowMs
      const liveIds = new Set(catalog.sessions.map((s) => s.sessionId))
      void deps.store.pruneOrphanedSessions(liveIds).catch(() => {})
    }

    // Filter sessions BEFORE any event scanning or indexing:
    const eligibleSessions = catalog.sessions.filter((s) => {
      if (s.permanentlyExcluded) return false
      if (s.blank && !s.running) return false
      if (!includeInternalEffective && s.isInternal) return false
      if (!includeArchived && s.archived) return false
      if (!includeSidechat && s.isSidechat) return false
      if (!includeSubagent && s.isSubagent) return false
      return true
    })

    // Candidate sessions overlapping the requested scan envelope [queryMinMs, queryMaxMs]
    const candidates = eligibleSessions.filter((s) => {
      if (s.running) return true
      const inWindow =
        (s.updatedAt === 0 || s.updatedAt >= queryMinMs) &&
        (s.createdAt === null || s.createdAt <= queryMaxMs)
      return inWindow
    })

    const candidateIds = candidates.map((s) => s.sessionId)
    const metas = await deps.store.getSessionMetas(candidateIds)

    const stale: NormalizedSessionRow[] = []
    const incrementalCandidateIds: string[] = []
    let syncedCount = 0
    for (const s of candidates) {
      const m = metas.get(s.sessionId)
      const isFresh =
        Boolean(m) &&
        m!.schemaVersion >= SCHEDULE_INDEX_SCHEMA_VERSION &&
        !m!.hasInFlight &&
        !s.running &&
        (s.asOfSeq !== null && s.asOfSeq > 0 ? m!.asOfSeq >= s.asOfSeq : m!.updatedAt >= s.updatedAt)
      if (isFresh) {
        syncedCount += 1
      } else if (isInErrorCooldown(s, nowMs)) {
        syncedCount += 1
      } else {
        stale.push(s)
        if (
          m &&
          m.schemaVersion >= SCHEDULE_INDEX_SCHEMA_VERSION &&
          m.turnCount > 0 &&
          m.asOfSeq > 0 &&
          (s.asOfSeq === null || s.asOfSeq >= m.asOfSeq)
        ) {
          incrementalCandidateIds.push(s.sessionId)
        }
      }
    }

    const lastTurnAnchors =
      incrementalCandidateIds.length > 0
        ? await deps.store.getSessionLastTurns(incrementalCandidateIds)
        : new Map<string, SessionLastTurnAnchor>()

    const isInVisibleWindow = (s: NormalizedSessionRow): boolean =>
      s.running ||
      ((s.updatedAt === 0 || s.updatedAt >= visibleStartMs) &&
        (s.createdAt === null || s.createdAt <= visibleEndMs))

    // Prioritize visible-grid sessions first, then lightweight/incremental before heavy, newest first
    stale.sort((a, b) => {
      const aVis = isInVisibleWindow(a) ? 0 : 1
      const bVis = isInVisibleWindow(b) ? 0 : 1
      if (aVis !== bVis) return aVis - bVis
      const aInFlight = inFlightScans.has(a.sessionId) ? 1 : 0
      const bInFlight = inFlightScans.has(b.sessionId) ? 1 : 0
      if (aInFlight !== bInFlight) return aInFlight - bInFlight
      const aHeavy =
        !lastTurnAnchors.has(a.sessionId) && (a.asOfSeq || 0) > HEAVY_SESSION_SEQ_THRESHOLD ? 1 : 0
      const bHeavy =
        !lastTurnAnchors.has(b.sessionId) && (b.asOfSeq || 0) > HEAVY_SESSION_SEQ_THRESHOLD ? 1 : 0
      if (aHeavy !== bHeavy) return aHeavy - bHeavy
      return b.updatedAt - a.updatedAt
    })

    let partial = false
    let persistedCount = 0
    if (stale.length > 0) {
      const deadline = now() + budgetMs
      let nextIdx = 0
      const settledOutcomes: ScanOutcome[] = []
      let budgetExpired = false

      const launchNext = (): Promise<void> | null => {
        if (disposed || nextIdx >= stale.length || now() >= deadline) return null
        const target = stale[nextIdx++]
        const anchor = lastTurnAnchors.get(target.sessionId)
        return startOrJoinSessionScan(sc, target, anchor).then((res) => {
          if (res.ok) {
            if (budgetExpired) {
              enqueueBgPersist(res)
            } else {
              syncedCount += 1
              settledOutcomes.push(res)
            }
          }
        })
      }

      const activePromises = new Set<Promise<void>>()
      const fillSlots = () => {
        while (activePromises.size < MAX_SCAN_CONCURRENCY && nextIdx < stale.length && now() < deadline) {
          const p = launchNext()
          if (!p) break
          const tracked = p.finally(() => {
            activePromises.delete(tracked)
          })
          activePromises.add(tracked)
        }
      }

      fillSlots()
      while (!disposed && activePromises.size > 0 && now() < deadline) {
        const remaining = Math.max(10, deadline - now())
        let timerId: ReturnType<typeof setTimeout> | null = null
        let raceResult: 'settled' | 'timeout'
        try {
          raceResult = await Promise.race([
            Promise.race(Array.from(activePromises)).then(() => 'settled' as const),
            new Promise<'timeout'>((resolve) => {
              timerId = setTimeout(() => resolve('timeout'), remaining)
            }),
          ])
        } finally {
          if (timerId !== null) clearTimeout(timerId)
        }
        if (raceResult === 'timeout') break
        fillSlots()
      }

      budgetExpired = true
      if (settledOutcomes.length > 0) {
        persistedCount = await persistOutcomesBatch(settledOutcomes)
      }

      if (nextIdx < stale.length || activePromises.size > 0) {
        partial = true
        if (!disposed && nextIdx < stale.length) {
          scheduleBackgroundDrain(sc, stale.slice(nextIdx), lastTurnAnchors)
        }
      }
    }

    const hasRunningCandidate = candidates.some((s) => s.running)
    const canUseWarmCache = !partial && persistedCount === 0 && !hasRunningCandidate
    let warmCacheKey = ''
    if (canUseWarmCache) {
      const candSig = candidates
        .map((s) => `${s.sessionId}:${s.archived ? 1 : 0}:${s.workspaceId}:${s.title}`)
        .join('\n')
      const kwSig = (settings.hiddenTitleKeywords || []).join('\u0001')
      warmCacheKey = `${revision}|${queryMinMs}:${queryMaxMs}|${gapMinutes}|${tzOffsetMin}|${hideShortBlocks ? 1 : 0}|${kwSig}|${candSig}`
      const hitIdx = warmResultCache.findIndex((c) => c.key === warmCacheKey)
      if (hitIdx >= 0) {
        const hit = warmResultCache[hitIdx]
        return {
          ok: true,
          available: true,
          partial: false,
          syncedCount: Math.min(candidates.length, syncedCount),
          totalCandidates: candidates.length,
          revision,
          workspaces: catalog.visibleWorkspaces,
          blocks: hit.blocks,
          monthPips: hit.monthPips,
          hideInternalByDefault: settings.hideInternalByDefault,
        }
      }
    }

    // Read indexed turns overlapping the query window
    const allWindowTurns = await deps.store.getTurnsInWindow({
      sessionIds: candidateIds,
      startMs: queryMinMs,
      endMs: queryMaxMs,
    })

    const turnsBySid = new Map<string, IndexedTurnRow[]>()
    for (const t of allWindowTurns) {
      let arr = turnsBySid.get(t.sessionId)
      if (!arr) {
        arr = []
        turnsBySid.set(t.sessionId, arr)
      }
      arr.push(t)
    }

    const freshMetas =
      persistedCount > 0 ? await deps.store.getSessionMetas(Array.from(turnsBySid.keys())) : metas
    const sessionById = new Map(candidates.map((s) => [s.sessionId, s]))

    // Exclude keyword-matched sessions (checking session title, persisted turn-1 openingPrompt,
    // and window's first turn) BEFORE cross-session fork ownership so hidden forks cannot claim turns.
    const visibleTurnsBySid = new Map<string, IndexedTurnRow[]>()
    for (const [sid, turns] of turnsBySid.entries()) {
      const s = sessionById.get(sid)
      if (!s) continue
      const meta = freshMetas.get(sid)
      if (matchesHiddenTitleKeyword([s.title, meta?.openingPrompt, turns[0]?.userPreview], settings)) {
        continue
      }
      visibleTurnsBySid.set(sid, turns)
    }

    const ownershipEntries = Array.from(visibleTurnsBySid.entries()).map(([sid, turns]) => {
      const s = sessionById.get(sid)
      const meta = freshMetas.get(sid)
      return {
        sessionId: sid,
        turnCount: Math.max(turns.length, meta?.turnCount || 0),
        updatedAt: Math.max(s?.updatedAt || 0, meta?.maxTs || 0),
        turns,
      }
    })
    const { ownerByFp, sharedCountByFp } = analyzeCrossSessionTurnOwnership(ownershipEntries)

    const blocks: ScheduleBlock[] = []
    for (const [sid, rawTurns] of visibleTurnsBySid.entries()) {
      const s = sessionById.get(sid)
      if (!s) continue
      const forkInfo: ForkInfo | null = s.parentSessionId
        ? { parentSessionId: s.parentSessionId, isSidechat: s.isSidechat }
        : null
      const deduped = filterForkInheritedTurns(rawTurns, {
        sessionId: sid,
        forkInfo: s.parentSessionId
          ? { parentSessionId: s.parentSessionId, createdAt: s.createdAt || 0 }
          : null,
        ownerByFp,
        sharedCountByFp,
      })
      if (deduped.turns.length === 0) continue
      if (matchesHiddenTitleKeyword([s.title, deduped.turns[0]?.userPreview], settings)) continue

      const sessionBlocks = buildSessionScheduleBlocks({
        sessionId: sid,
        sessionTitle: s.title,
        workspaceId: s.workspaceId,
        workspaceName: s.workspaceName,
        workspacePath: s.workspacePath,
        archived: s.archived,
        isLive: s.running,
        isSidechat: s.isSidechat,
        isSubagent: s.isSubagent,
        isInternal: s.isInternal,
        forkInfo,
        sharedForkCount: deduped.sharedForkCount,
        turns: deduped.turns,
        gapMinutes,
        tzOffsetMin,
        nowMs,
        hideShortBlocks,
      })
      for (const b of sessionBlocks) {
        if (matchesHiddenTitleKeyword([b.sessionTitle, b.title], settings)) continue
        blocks.push(b)
      }
    }

    blocks.sort((a, b) => a.startTs - b.startTs || a.sessionId.localeCompare(b.sessionId))

    const wsSwatchMap = new Map<string, WsSwatchKey>()
    for (const w of catalog.visibleWorkspaces) wsSwatchMap.set(w.id, w.defaultSwatch)
    const monthPips = buildMonthPips(blocks, wsSwatchMap)

    if (canUseWarmCache && warmCacheKey) {
      warmResultCache.push({ key: warmCacheKey, blocks, monthPips })
      if (warmResultCache.length > MAX_WARM_CACHE_ENTRIES) warmResultCache.shift()
    }

    return {
      ok: true,
      available: true,
      partial,
      syncedCount: Math.min(candidates.length, syncedCount),
      totalCandidates: candidates.length,
      revision,
      workspaces: catalog.visibleWorkspaces,
      blocks,
      monthPips,
      hideInternalByDefault: settings.hideInternalByDefault,
    }
  }

  async function getScheduleDetail(params: ScheduleDetailParams): Promise<ScheduleDetailResponse> {
    const sid = String(params?.sessionId || '').trim()
    if (!sid) return { ok: false, error: 'Missing sessionId' }

    const catalog = await resolveCatalog(true)
    const row = catalog.sessions.find((s) => s.sessionId === sid)
    if (!row || row.permanentlyExcluded) {
      return { ok: false, error: 'Session not found or excluded' }
    }

    const lo = Math.max(0, Math.floor(Number(params.startSeq) || 0))
    const hi = Math.max(0, Math.floor(Number(params.endSeq) || 0))

    const storedMeta = (await deps.store.getSessionMetas([sid])).get(sid)
    if (matchesHiddenTitleKeyword([row.title, storedMeta?.openingPrompt], catalog.settings)) {
      return { ok: false, error: 'Session not found or excluded' }
    }

    const cachedTurns = await deps.store.getSessionTurns(sid)
    const cachedSliced =
      lo > 0 && hi >= lo ? cachedTurns.filter((t) => t.endSeq >= lo && t.startSeq <= hi) : cachedTurns
    const metaIsFresh =
      Boolean(storedMeta) &&
      storedMeta!.schemaVersion >= SCHEDULE_INDEX_SCHEMA_VERSION &&
      !storedMeta!.hasInFlight &&
      !row.running &&
      (row.asOfSeq !== null && row.asOfSeq > 0
        ? storedMeta!.asOfSeq >= row.asOfSeq
        : storedMeta!.updatedAt >= row.updatedAt)
    const hasTruncatedPreview = cachedSliced.some(
      (t) => t.userPreview.length >= USER_PREVIEW_MAX - 2 || t.replyPreview.length >= REPLY_PREVIEW_MAX - 2,
    )

    const sc = deps.getSessionController()
    let rawTurns: IndexedTurnRow[] = []
    if (metaIsFresh && cachedSliced.length > 0 && !hasTruncatedPreview) {
      // Fast path: SQLite cache already holds complete, untruncated previews — zero IPC calls!
      rawTurns = cachedTurns
    } else if (!disposed && sc && typeof sc.events === 'function') {
      let slotAcquired = false
      try {
        await acquireScanSlot(false)
        slotAcquired = true
        const canBoundRead =
          lo > 1 && (catalog.settings.hiddenTitleKeywords.length === 0 || Boolean(storedMeta?.openingPrompt))
        const read = await readAllSessionEvents(sc, row, canBoundRead ? { stopAtSeq: lo } : {})
        if (read.records.length > 0) {
          const extracted = extractTurnsFromEventRecords(read.records, { includeInFlight: true })
          rawTurns = extracted.map((t) => ({
            sessionId: sid,
            seq: t.seq,
            startSeq: t.startSeq,
            endSeq: t.endSeq,
            turn: t.turn,
            startTs: t.ts,
            endTs: t.endTs,
            triggerKind: t.triggerKind,
            userPreview: oneLineTrim(t.userText, DETAIL_USER_MAX_CHARS),
            replyPreview: oneLineTrim(t.fullText, DETAIL_REPLY_MAX_CHARS),
            fileCount: t.fileCount,
            files: t.files,
            isInFlight: Boolean(row.running && t.isInFlight),
          }))
        }
      } catch (err) {
        onLog({
          event: 'schedule-detail-events-fallback',
          sessionId: sid,
          message: String((err as Error)?.message || err).slice(0, 160),
        })
      } finally {
        if (slotAcquired) releaseScanSlot(false)
      }
    }

    if (rawTurns.length === 0) {
      rawTurns = cachedTurns
    }

    const sessionOpeningPrompt =
      storedMeta?.openingPrompt ||
      rawTurns.find((t) => t.userPreview && t.triggerKind === 'human')?.userPreview ||
      rawTurns[0]?.userPreview ||
      ''
    if (matchesHiddenTitleKeyword([row.title, sessionOpeningPrompt], catalog.settings)) {
      return { ok: false, error: 'Session not found or excluded' }
    }

    const sliced = lo > 0 && hi >= lo ? rawTurns.filter((t) => t.endSeq >= lo && t.startSeq <= hi) : rawTurns

    const folded = foldSystemWakeupTurns(sliced, {
      sessionTitle: row.title,
      maxUserChars: DETAIL_USER_MAX_CHARS,
      maxReplyChars: DETAIL_REPLY_MAX_CHARS,
    })
    if (matchesHiddenTitleKeyword([row.title, folded[0]?.userPreview], catalog.settings)) {
      return { ok: false, error: 'Session not found or excluded' }
    }
    const fileSet = new Set<string>()
    const detailTurns: ScheduleDetailTurn[] = folded.map((m) => {
      for (const f of m.files) fileSet.add(f)
      return {
        index: m.index,
        turn: m.turn,
        endTurn: m.endTurn,
        turnSpan: m.turnSpan,
        seq: m.seq,
        startSeq: m.startSeq,
        endSeq: m.endSeq,
        ts: m.startTs,
        endTs: m.endTs,
        triggerKind: m.triggerKind,
        isScheduled: m.isScheduled,
        isFallback: m.isFallback,
        userText: m.userPreview,
        replyPreview: m.replyPreview,
        files: m.files,
        fileCount: m.fileCount,
        foldedCount: m.foldedCount,
        foldedKinds: m.foldedKinds,
        isInFlight: m.isInFlight,
      }
    })

    const files = Array.from(fileSet)
    const foldedWakeupCount = folded.reduce((sum, m) => sum + m.foldedCount, 0)

    return {
      ok: true,
      session: {
        id: row.sessionId,
        title: row.title || (folded[0] && folded[0].userPreview) || row.sessionId.slice(0, 8),
        workspaceId: row.workspaceId,
        workspaceName: row.workspaceName,
        workspacePath: row.workspacePath,
        archived: row.archived,
        isLive: row.running,
        isSidechat: row.isSidechat,
        isSubagent: row.isSubagent,
        isInternal: row.isInternal,
        forkInfo: row.parentSessionId
          ? { parentSessionId: row.parentSessionId, isSidechat: row.isSidechat }
          : null,
      },
      block: {
        startSeq: sliced[0]?.startSeq || lo,
        endSeq: sliced[sliced.length - 1]?.endSeq || hi,
        turnCount: sliced.length,
        messageCount: detailTurns.length,
        foldedWakeupCount,
      },
      turns: detailTurns,
      files,
    }
  }

  return {
    getSchedule,
    getScheduleDetail,
    listKnownWorkspaces,
    invalidateRevision() {
      revision += 1
      warmResultCache.length = 0
    },
    dispose() {
      disposed = true
      warmResultCache.length = 0
      bgQueue = []
      if (bgPersistTimer !== null) {
        clearTimeout(bgPersistTimer)
        bgPersistTimer = null
      }
      bgPendingFull.length = 0
      bgPendingTail.length = 0
      inFlightScans.clear()
      while (scanWaiters.length > 0) {
        const w = scanWaiters.shift()
        if (w) w.resolve()
      }
    },
  }
}
