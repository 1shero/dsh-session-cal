/**
 * Standalone Host WASM SQLite (`sql.js`) derived cache store
 * (`<DATA_DIR>/schedule-index.db`).
 *
 * Ported from `dsh-pinocchio/lib/ai-turn-summary-store.js` (`schedule_*` tables only):
 * - Zero native `.node` addons, lazy initialization on first access;
 * - ONLY two derived tables: `schedule_session_meta` & `schedule_turn_index` (with `trigger_kind`);
 * - Serialized write queue, atomic temp-file + rename persistence (Windows EPERM/EBUSY retry);
 * - Fail-closed corrupt DB backup + clean rebuild via `PRAGMA quick_check`;
 * - Exposes `getStats()` & `reset()` for the Settings cache manager.
 *
 * Zero module-level mutable state.
 */

import fsp from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import type { CacheStats, IndexedTurnRow, ScheduleSessionMeta } from '../shared/types'
import { atomicWriteFile } from './atomic-write'

const DB_FILENAME = 'schedule-index.db'
export const SCHEDULE_INDEX_SCHEMA_VERSION = 3
const SUSPECT_LONG_TURN_MS = 30 * 60_000

const SQL_CHUNK = 200
export const USER_PREVIEW_MAX = 200
export const REPLY_PREVIEW_MAX = 280
const FILES_MAX = 24
const FLUSH_DEBOUNCE_MS = 500
const FLUSH_MAX_WAIT_MS = 2500

interface SqlStatement {
  bind: (params: unknown[]) => void
  step: () => boolean
  getAsObject: () => Record<string, unknown>
  free: () => void
}

interface SqlDatabase {
  run: (sql: string, params?: unknown[]) => void
  prepare: (sql: string) => SqlStatement
  export: () => Uint8Array
  close: () => void
}

interface SqlJsStatic {
  Database: new (data?: Uint8Array) => SqlDatabase
}

type SqlJsInitializer = (config?: { locateFile?: (file: string) => string }) => Promise<SqlJsStatic>

function truncatePreview(text: unknown, maxChars: number): string {
  const clean = String(text == null ? '' : text)
    .replace(/\s+/g, ' ')
    .trim()
  if (!clean) return ''
  const chars = Array.from(clean)
  return chars.length <= maxChars ? clean : chars.slice(0, maxChars).join('')
}

function normalizeFiles(files: unknown): string[] {
  const list = Array.isArray(files) ? files : []
  const seen = new Set<string>()
  const out: string[] = []
  for (const item of list) {
    const p = String(item || '').trim()
    if (!p || seen.has(p)) continue
    seen.add(p)
    out.push(p)
    if (out.length >= FILES_MAX) break
  }
  return out
}

function normalizeUniqueIds(ids: ReadonlyArray<string>): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of Array.isArray(ids) ? ids : []) {
    const id = String(raw || '').trim()
    if (!id || seen.has(id)) continue
    seen.add(id)
    out.push(id)
  }
  return out
}

function queryAll(db: SqlDatabase, sql: string, params: unknown[] = []): Record<string, unknown>[] {
  const stmt = db.prepare(sql)
  try {
    if (params.length > 0) stmt.bind(params)
    const rows: Record<string, unknown>[] = []
    while (stmt.step()) {
      rows.push(stmt.getAsObject())
    }
    return rows
  } finally {
    stmt.free()
  }
}

function queryOne(db: SqlDatabase, sql: string, params: unknown[] = []): Record<string, unknown> | null {
  const rows = queryAll(db, sql, params)
  return rows.length > 0 ? rows[0] : null
}

function initSchema(db: SqlDatabase): boolean {
  let migrated = false
  db.run(`
    CREATE TABLE IF NOT EXISTS schedule_session_meta (
      session_id      TEXT PRIMARY KEY,
      workspace_key   TEXT NOT NULL DEFAULT '',
      as_of_seq       INTEGER NOT NULL DEFAULT 0,
      turn_count      INTEGER NOT NULL DEFAULT 0,
      min_ts          INTEGER NOT NULL DEFAULT 0,
      max_ts          INTEGER NOT NULL DEFAULT 0,
      opening_prompt  TEXT NOT NULL DEFAULT '',
      has_in_flight   INTEGER NOT NULL DEFAULT 0,
      schema_version  INTEGER NOT NULL DEFAULT 3,
      updated_at      INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS schedule_turn_index (
      session_id     TEXT NOT NULL,
      seq            INTEGER NOT NULL,
      start_seq      INTEGER NOT NULL,
      end_seq        INTEGER NOT NULL,
      turn           INTEGER NOT NULL,
      start_ts       INTEGER NOT NULL,
      end_ts         INTEGER NOT NULL,
      trigger_kind   TEXT NOT NULL DEFAULT 'human',
      user_preview   TEXT NOT NULL DEFAULT '',
      reply_preview  TEXT NOT NULL DEFAULT '',
      file_count     INTEGER NOT NULL DEFAULT 0,
      files_json     TEXT NOT NULL DEFAULT '[]',
      is_in_flight   INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (session_id, seq)
    );
    CREATE INDEX IF NOT EXISTS idx_schedule_turn_window
      ON schedule_turn_index (start_ts, end_ts);
    CREATE INDEX IF NOT EXISTS idx_schedule_turn_start_ts
      ON schedule_turn_index (start_ts, start_seq);
    CREATE INDEX IF NOT EXISTS idx_schedule_turn_sid_seq
      ON schedule_turn_index (session_id, start_seq DESC, seq DESC);
  `)

  const cols = queryAll(db, 'PRAGMA table_info(schedule_turn_index)')
  if (cols.length > 0 && !cols.some((c) => String(c.name || '') === 'trigger_kind')) {
    db.run("ALTER TABLE schedule_turn_index ADD COLUMN trigger_kind TEXT NOT NULL DEFAULT 'human'")
    migrated = true
  }
  const metaCols = queryAll(db, 'PRAGMA table_info(schedule_session_meta)')
  if (metaCols.length > 0 && !metaCols.some((c) => String(c.name || '') === 'opening_prompt')) {
    db.run("ALTER TABLE schedule_session_meta ADD COLUMN opening_prompt TEXT NOT NULL DEFAULT ''")
    migrated = true
  }

  // Upgrade v1 -> v2 in-place (backfill opening_prompt) and v2 -> v3 selectively:
  // normal sessions advance to v3 with zero IPC re-scan, while sessions containing a
  // >30-min single turn stay at v2 so the fixed turn-extractor re-scans them automatically.
  const legacyRow = queryOne(
    db,
    'SELECT COUNT(*) AS cnt FROM schedule_session_meta WHERE schema_version < ?',
    [SCHEDULE_INDEX_SCHEMA_VERSION],
  )
  if (Number(legacyRow?.cnt) > 0) {
    db.run(
      `UPDATE schedule_session_meta
       SET opening_prompt = CASE
         WHEN opening_prompt <> '' THEN opening_prompt
         ELSE COALESCE(
           (SELECT user_preview FROM schedule_turn_index t
            WHERE t.session_id = schedule_session_meta.session_id
              AND t.user_preview <> '' AND t.trigger_kind = 'human'
            ORDER BY t.start_seq ASC, t.seq ASC LIMIT 1),
           (SELECT user_preview FROM schedule_turn_index t
            WHERE t.session_id = schedule_session_meta.session_id
              AND t.user_preview <> ''
            ORDER BY t.start_seq ASC, t.seq ASC LIMIT 1),
           ''
         )
       END,
       schema_version = CASE
         WHEN EXISTS (
           SELECT 1 FROM schedule_turn_index t
           WHERE t.session_id = schedule_session_meta.session_id
             AND (t.end_ts - t.start_ts) > ?
         ) THEN 2
         ELSE ?
       END
       WHERE schema_version < ?`,
      [SUSPECT_LONG_TURN_MS, SCHEDULE_INDEX_SCHEMA_VERSION, SCHEDULE_INDEX_SCHEMA_VERSION],
    )
    migrated = true
  }
  return migrated
}

async function defaultLoadSqlJs(): Promise<SqlJsInitializer> {
  const mod = (await import('sql.js')) as unknown as { default?: SqlJsInitializer } | SqlJsInitializer
  if (typeof mod === 'function') return mod
  if (mod && typeof mod.default === 'function') return mod.default
  throw new Error('sql.js initializer unavailable')
}

function defaultResolveSqlWasmDir(): string {
  try {
    const req = createRequire(import.meta.url)
    return path.dirname(req.resolve('sql.js/dist/sql-wasm.wasm'))
  } catch {
    return ''
  }
}

export interface ScheduleSessionWriteEntry {
  sessionId: string
  workspaceKey?: string
  asOfSeq: number
  hasInFlight?: boolean
  turns: ReadonlyArray<{
    seq: number
    startSeq: number
    endSeq: number
    turn: number
    startTs?: number
    ts?: number
    endTs?: number
    triggerKind?: string
    userPreview?: string
    userText?: string
    replyPreview?: string
    fullText?: string
    files?: string[]
    fileCount?: number
    isInFlight?: boolean
  }>
}

export interface ScheduleSessionTailEntry extends ScheduleSessionWriteEntry {
  /** Inclusive `start_seq` floor from which existing turns are replaced by `turns`. */
  floorStartSeq: number
}

export interface SessionLastTurnAnchor {
  turn: number
  startSeq: number
  endSeq: number
}

export interface ScheduleStoreOptions {
  dataDir: string
  now?: () => number
  onLog?: (entry: Record<string, unknown>) => void
  sqlLoader?: () => Promise<SqlJsInitializer>
  wasmDirResolver?: () => string
  flushDebounceMs?: number
}

export interface ScheduleStore {
  getDbPath: () => string
  getSessionMetas: (sessionIds: ReadonlyArray<string>) => Promise<Map<string, ScheduleSessionMeta>>
  getSessionLastTurns: (sessionIds: ReadonlyArray<string>) => Promise<Map<string, SessionLastTurnAnchor>>
  replaceSessionsBatch: (entries: ReadonlyArray<ScheduleSessionWriteEntry>) => Promise<void>
  replaceSessionTurns: (entry: ScheduleSessionWriteEntry) => Promise<void>
  upsertSessionsTailBatch: (entries: ReadonlyArray<ScheduleSessionTailEntry>) => Promise<void>
  getTurnsInWindow: (params: {
    sessionIds: ReadonlyArray<string>
    startMs?: number
    endMs?: number
  }) => Promise<IndexedTurnRow[]>
  getSessionTurns: (sessionId: string) => Promise<IndexedTurnRow[]>
  pruneOrphanedSessions: (liveSessionIds: ReadonlySet<string>) => Promise<number>
  flush: () => Promise<void>
  getStats: () => Promise<CacheStats>
  reset: () => Promise<void>
  close: () => Promise<void>
}

export function createScheduleStore(options: ScheduleStoreOptions): ScheduleStore {
  const dbPath = path.join(options.dataDir, DB_FILENAME)
  const now = typeof options.now === 'function' ? options.now : () => Date.now()
  const onLog = typeof options.onLog === 'function' ? options.onLog : () => {}
  const loadSql = typeof options.sqlLoader === 'function' ? options.sqlLoader : defaultLoadSqlJs
  const resolveWasmDir =
    typeof options.wasmDirResolver === 'function' ? options.wasmDirResolver : defaultResolveSqlWasmDir
  const flushDebounceMs = Math.max(
    0,
    Math.floor(
      options.flushDebounceMs === undefined ? FLUSH_DEBOUNCE_MS : Number(options.flushDebounceMs) || 0,
    ),
  )

  let sqlEngine: SqlJsStatic | null = null
  let sqlEnginePromise: Promise<SqlJsStatic> | null = null
  let db: SqlDatabase | null = null
  let initPromise: Promise<SqlDatabase> | null = null
  let resetInFlight: Promise<void> | null = null
  let closed = false
  let writeChain: Promise<unknown> = Promise.resolve()
  let dirty = false
  let dirtySince = 0
  let flushTimer: ReturnType<typeof setTimeout> | null = null

  function clearFlushTimer(): void {
    if (flushTimer !== null) {
      clearTimeout(flushTimer)
      flushTimer = null
    }
  }

  async function flush(): Promise<void> {
    clearFlushTimer()
    await runSerializedWrite(async () => {
      if (!dirty || !db) return
      dirty = false
      dirtySince = 0
      try {
        await atomicWriteDb(db, dbPath)
      } catch (err) {
        dirty = true
        dirtySince = now()
        onLog({
          event: 'schedule-db-flush-error',
          message: String((err as Error)?.message || err).slice(0, 160),
        })
        throw err
      }
    })
  }

  function scheduleDiskFlush(): void {
    if (closed) return
    const ts = now()
    if (!dirty) dirtySince = ts
    dirty = true
    if (flushDebounceMs === 0 || ts - dirtySince >= FLUSH_MAX_WAIT_MS) {
      clearFlushTimer()
      void flush().catch(() => {})
      return
    }
    if (flushTimer !== null) return
    flushTimer = setTimeout(() => {
      flushTimer = null
      void flush().catch(() => {})
    }, flushDebounceMs)
    if (typeof flushTimer.unref === 'function') flushTimer.unref()
  }

  async function ensureSqlEngine(): Promise<SqlJsStatic> {
    if (sqlEngine) return sqlEngine
    if (!sqlEnginePromise) {
      sqlEnginePromise = (async () => {
        const initSqlJs = await loadSql()
        const wasmDir = resolveWasmDir()
        sqlEngine = await initSqlJs(wasmDir ? { locateFile: (file) => path.join(wasmDir, file) } : undefined)
        return sqlEngine
      })().catch((err) => {
        sqlEnginePromise = null
        throw err
      })
    }
    return sqlEnginePromise
  }

  async function atomicWriteDb(database: SqlDatabase, filePath: string): Promise<void> {
    const bytes = Buffer.from(database.export())
    await atomicWriteFile(filePath, bytes)
  }

  async function openDatabase(SQL: SqlJsStatic, filePath: string): Promise<SqlDatabase> {
    await fsp.mkdir(path.dirname(filePath), { recursive: true })
    let existing: Buffer | null = null
    try {
      existing = await fsp.readFile(filePath)
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code !== 'ENOENT') throw err
    }

    if (existing && existing.length > 0) {
      let handle: SqlDatabase | null = null
      try {
        handle = new SQL.Database(existing)
        const check = queryOne(handle, 'PRAGMA quick_check')
        const checkVal = check ? Object.values(check)[0] : ''
        if (String(checkVal).toLowerCase() !== 'ok') {
          throw new Error(`quick_check failed: ${String(checkVal)}`)
        }
        const migrated = initSchema(handle)
        if (migrated) scheduleDiskFlush()
        return handle
      } catch (err) {
        if (handle) {
          try {
            handle.close()
          } catch {
            /* ignore */
          }
        }
        const backup = `${filePath}.corrupt.${now()}`
        await fsp.rename(filePath, backup).catch(() => {})
        onLog({
          event: 'schedule-db-corrupt-rebuilt',
          backup,
          message: String((err as Error)?.message || err).slice(0, 160),
        })
      }
    }

    const fresh = new SQL.Database()
    initSchema(fresh)
    await atomicWriteDb(fresh, filePath)
    return fresh
  }

  async function ensureReady(): Promise<SqlDatabase> {
    if (resetInFlight) {
      await resetInFlight.catch(() => {})
    }
    if (closed) throw new Error('ScheduleStore is closed')
    if (db) return db
    if (initPromise) return initPromise
    initPromise = (async () => {
      const SQL = await ensureSqlEngine()
      db = await openDatabase(SQL, dbPath)
      return db
    })()
    try {
      return await initPromise
    } catch (err) {
      initPromise = null
      throw err
    }
  }

  function runSerializedWrite<T>(task: () => Promise<T>): Promise<T> {
    const next = writeChain.then(task, task)
    writeChain = next.catch(() => {})
    return next
  }

  function mapTurnRow(r: Record<string, unknown>): IndexedTurnRow {
    let files: string[] = []
    try {
      const parsed = JSON.parse(String(r.files_json || '[]'))
      if (Array.isArray(parsed)) files = parsed.map((f) => String(f || '')).filter(Boolean)
    } catch {
      files = []
    }
    return {
      sessionId: String(r.session_id || ''),
      seq: Math.max(0, Math.floor(Number(r.seq) || 0)),
      startSeq: Math.max(0, Math.floor(Number(r.start_seq) || 0)),
      endSeq: Math.max(0, Math.floor(Number(r.end_seq) || 0)),
      turn: Math.max(1, Math.floor(Number(r.turn) || 1)),
      startTs: Math.max(0, Math.floor(Number(r.start_ts) || 0)),
      endTs: Math.max(0, Math.floor(Number(r.end_ts) || 0)),
      triggerKind: String(r.trigger_kind || 'human') || 'human',
      userPreview: String(r.user_preview || ''),
      replyPreview: String(r.reply_preview || ''),
      fileCount: Math.max(0, Math.floor(Number(r.file_count) || 0)),
      files,
      isInFlight: Number(r.is_in_flight) === 1,
    }
  }

  async function getSessionMetas(
    sessionIds: ReadonlyArray<string>,
  ): Promise<Map<string, ScheduleSessionMeta>> {
    const ids = normalizeUniqueIds(sessionIds)
    const out = new Map<string, ScheduleSessionMeta>()
    if (ids.length === 0) return out
    const handle = await ensureReady()
    for (let i = 0; i < ids.length; i += SQL_CHUNK) {
      const chunk = ids.slice(i, i + SQL_CHUNK)
      const placeholders = chunk.map(() => '?').join(', ')
      const rows = queryAll(
        handle,
        `SELECT session_id, workspace_key, as_of_seq, turn_count, min_ts, max_ts, opening_prompt, has_in_flight, schema_version, updated_at
         FROM schedule_session_meta
         WHERE session_id IN (${placeholders})`,
        chunk,
      )
      for (const r of rows) {
        const sid = String(r.session_id || '')
        if (!sid) continue
        out.set(sid, {
          sessionId: sid,
          workspaceKey: String(r.workspace_key || ''),
          asOfSeq: Math.max(0, Math.floor(Number(r.as_of_seq) || 0)),
          turnCount: Math.max(0, Math.floor(Number(r.turn_count) || 0)),
          minTs: Math.max(0, Math.floor(Number(r.min_ts) || 0)),
          maxTs: Math.max(0, Math.floor(Number(r.max_ts) || 0)),
          openingPrompt: String(r.opening_prompt || ''),
          hasInFlight: Number(r.has_in_flight) === 1,
          schemaVersion: Math.max(1, Math.floor(Number(r.schema_version) || 1)),
          updatedAt: Math.max(0, Math.floor(Number(r.updated_at) || 0)),
        })
      }
    }
    return out
  }

  async function getSessionLastTurns(
    sessionIds: ReadonlyArray<string>,
  ): Promise<Map<string, SessionLastTurnAnchor>> {
    const ids = normalizeUniqueIds(sessionIds)
    const out = new Map<string, SessionLastTurnAnchor>()
    if (ids.length === 0) return out
    const handle = await ensureReady()
    for (const sid of ids) {
      const r = queryOne(
        handle,
        `SELECT turn, start_seq, end_seq
         FROM schedule_turn_index
         WHERE session_id = ?
         ORDER BY start_seq DESC, seq DESC
         LIMIT 1`,
        [sid],
      )
      if (!r) continue
      out.set(sid, {
        turn: Math.max(1, Math.floor(Number(r.turn) || 1)),
        startSeq: Math.max(0, Math.floor(Number(r.start_seq) || 0)),
        endSeq: Math.max(0, Math.floor(Number(r.end_seq) || 0)),
      })
    }
    return out
  }

  function prepareWriteRows(turns: ScheduleSessionWriteEntry['turns']) {
    let minTs = 0
    let maxTs = 0
    let anyInFlight = false
    const list = Array.isArray(turns) ? turns : []
    const rows = list.map((t, idx) => {
      const startSeq = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0))
      const seq = Math.max(startSeq, Math.floor(Number(t.seq ?? t.endSeq ?? startSeq) || 0))
      const endSeq = Math.max(seq, Math.floor(Number(t.endSeq ?? seq) || 0))
      const turn = Math.max(1, Math.floor(Number(t.turn) || idx + 1))
      const startTs = Math.max(0, Math.floor(Number(t.startTs ?? t.ts) || 0))
      const endTs = Math.max(startTs, Math.floor(Number(t.endTs ?? startTs) || 0))
      if (startTs > 0 && (minTs === 0 || startTs < minTs)) minTs = startTs
      if (endTs > maxTs) maxTs = endTs
      const inFlight = Boolean(t.isInFlight)
      if (inFlight) anyInFlight = true
      const files = normalizeFiles(t.files)
      const fileCount = Math.max(Math.floor(Number(t.fileCount) || 0), files.length)
      return {
        seq,
        startSeq,
        endSeq,
        turn,
        startTs,
        endTs,
        triggerKind: String(t.triggerKind || 'human').trim() || 'human',
        userPreview: truncatePreview(t.userPreview ?? t.userText ?? '', USER_PREVIEW_MAX),
        replyPreview: truncatePreview(t.replyPreview ?? t.fullText ?? '', REPLY_PREVIEW_MAX),
        fileCount,
        filesJson: JSON.stringify(files),
        isInFlight: inFlight ? 1 : 0,
      }
    })
    return { minTs, maxTs, anyInFlight, rows }
  }

  async function replaceSessionsBatch(entries: ReadonlyArray<ScheduleSessionWriteEntry>): Promise<void> {
    const preparedItems = entries
      .filter((e) => e && String(e.sessionId || '').trim())
      .map((entry) => {
        const sid = String(entry.sessionId).trim()
        const wsKey = String(entry.workspaceKey || '')
        const asOfSeq = Math.max(0, Math.floor(Number(entry.asOfSeq) || 0))
        const { minTs, maxTs, anyInFlight: turnsInFlight, rows } = prepareWriteRows(entry.turns)
        const anyInFlight = entry.hasInFlight === true || turnsInFlight
        const openingPrompt =
          rows.find((r) => r.userPreview && r.triggerKind === 'human')?.userPreview ||
          rows.find((r) => r.userPreview)?.userPreview ||
          ''
        return { sid, wsKey, asOfSeq, minTs, maxTs, openingPrompt, anyInFlight, rows }
      })

    if (preparedItems.length === 0) return

    await runSerializedWrite(async () => {
      const handle = await ensureReady()
      const ts = now()
      handle.run('BEGIN')
      try {
        for (const item of preparedItems) {
          handle.run('DELETE FROM schedule_turn_index WHERE session_id = ?', [item.sid])
          for (const row of item.rows) {
            handle.run(
              `INSERT OR REPLACE INTO schedule_turn_index (
                 session_id, seq, start_seq, end_seq, turn, start_ts, end_ts,
                 trigger_kind, user_preview, reply_preview, file_count, files_json, is_in_flight
               ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                item.sid,
                row.seq,
                row.startSeq,
                row.endSeq,
                row.turn,
                row.startTs,
                row.endTs,
                row.triggerKind,
                row.userPreview,
                row.replyPreview,
                row.fileCount,
                row.filesJson,
                row.isInFlight,
              ],
            )
          }
          handle.run(
            `INSERT INTO schedule_session_meta (
               session_id, workspace_key, as_of_seq, turn_count, min_ts, max_ts, opening_prompt,
               has_in_flight, schema_version, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(session_id) DO UPDATE SET
               workspace_key = excluded.workspace_key,
               as_of_seq = excluded.as_of_seq,
               turn_count = excluded.turn_count,
               min_ts = excluded.min_ts,
               max_ts = excluded.max_ts,
               opening_prompt = excluded.opening_prompt,
               has_in_flight = excluded.has_in_flight,
               schema_version = excluded.schema_version,
               updated_at = excluded.updated_at`,
            [
              item.sid,
              item.wsKey,
              item.asOfSeq,
              item.rows.length,
              item.minTs,
              item.maxTs,
              item.openingPrompt,
              item.anyInFlight ? 1 : 0,
              SCHEDULE_INDEX_SCHEMA_VERSION,
              ts,
            ],
          )
        }
        handle.run('COMMIT')
      } catch (err) {
        try {
          handle.run('ROLLBACK')
        } catch {
          /* ignore */
        }
        throw err
      }
      scheduleDiskFlush()
    })
  }

  async function upsertSessionsTailBatch(entries: ReadonlyArray<ScheduleSessionTailEntry>): Promise<void> {
    const preparedItems = entries
      .filter((e) => e && String(e.sessionId || '').trim())
      .map((entry) => {
        const sid = String(entry.sessionId).trim()
        const wsKey = String(entry.workspaceKey || '')
        const asOfSeq = Math.max(0, Math.floor(Number(entry.asOfSeq) || 0))
        const floorStartSeq = Math.max(1, Math.floor(Number(entry.floorStartSeq) || 1))
        const { anyInFlight: turnsInFlight, rows } = prepareWriteRows(entry.turns)
        const anyInFlight = entry.hasInFlight === true || turnsInFlight
        return { sid, wsKey, asOfSeq, floorStartSeq, anyInFlight, rows }
      })

    if (preparedItems.length === 0) return

    await runSerializedWrite(async () => {
      const handle = await ensureReady()
      const ts = now()
      handle.run('BEGIN')
      try {
        for (const item of preparedItems) {
          handle.run('DELETE FROM schedule_turn_index WHERE session_id = ? AND start_seq >= ?', [
            item.sid,
            item.floorStartSeq,
          ])
          for (const row of item.rows) {
            handle.run(
              `INSERT OR REPLACE INTO schedule_turn_index (
                 session_id, seq, start_seq, end_seq, turn, start_ts, end_ts,
                 trigger_kind, user_preview, reply_preview, file_count, files_json, is_in_flight
               ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                item.sid,
                row.seq,
                row.startSeq,
                row.endSeq,
                row.turn,
                row.startTs,
                row.endTs,
                row.triggerKind,
                row.userPreview,
                row.replyPreview,
                row.fileCount,
                row.filesJson,
                row.isInFlight,
              ],
            )
          }
          const agg = queryOne(
            handle,
            `SELECT COUNT(*) AS cnt,
                    COALESCE(MIN(CASE WHEN start_ts > 0 THEN start_ts END), 0) AS min_ts,
                    COALESCE(MAX(end_ts), 0) AS max_ts,
                    COALESCE(MAX(is_in_flight), 0) AS any_inf
             FROM schedule_turn_index
             WHERE session_id = ?`,
            [item.sid],
          )
          const existingMeta = queryOne(
            handle,
            'SELECT opening_prompt FROM schedule_session_meta WHERE session_id = ?',
            [item.sid],
          )
          let openingPrompt = String(existingMeta?.opening_prompt || '')
          if (!openingPrompt) {
            const firstRow = queryOne(
              handle,
              `SELECT user_preview FROM schedule_turn_index
               WHERE session_id = ? AND user_preview <> ''
               ORDER BY CASE WHEN trigger_kind = 'human' THEN 0 ELSE 1 END, start_seq ASC, seq ASC
               LIMIT 1`,
              [item.sid],
            )
            openingPrompt = String(firstRow?.user_preview || '')
          }
          const hasInFlightFlag = item.anyInFlight || Number(agg?.any_inf) === 1 ? 1 : 0
          handle.run(
            `INSERT INTO schedule_session_meta (
               session_id, workspace_key, as_of_seq, turn_count, min_ts, max_ts, opening_prompt,
               has_in_flight, schema_version, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(session_id) DO UPDATE SET
               workspace_key = excluded.workspace_key,
               as_of_seq = excluded.as_of_seq,
               turn_count = excluded.turn_count,
               min_ts = excluded.min_ts,
               max_ts = excluded.max_ts,
               opening_prompt = excluded.opening_prompt,
               has_in_flight = excluded.has_in_flight,
               schema_version = excluded.schema_version,
               updated_at = excluded.updated_at`,
            [
              item.sid,
              item.wsKey,
              item.asOfSeq,
              Math.max(0, Math.floor(Number(agg?.cnt) || 0)),
              Math.max(0, Math.floor(Number(agg?.min_ts) || 0)),
              Math.max(0, Math.floor(Number(agg?.max_ts) || 0)),
              openingPrompt,
              hasInFlightFlag,
              SCHEDULE_INDEX_SCHEMA_VERSION,
              ts,
            ],
          )
        }
        handle.run('COMMIT')
      } catch (err) {
        try {
          handle.run('ROLLBACK')
        } catch {
          /* ignore */
        }
        throw err
      }
      scheduleDiskFlush()
    })
  }

  async function replaceSessionTurns(entry: ScheduleSessionWriteEntry): Promise<void> {
    await replaceSessionsBatch([entry])
  }

  async function getTurnsInWindow(params: {
    sessionIds: ReadonlyArray<string>
    startMs?: number
    endMs?: number
  }): Promise<IndexedTurnRow[]> {
    const ids = normalizeUniqueIds(params.sessionIds)
    if (ids.length === 0) return []
    const lo = Math.max(0, Math.floor(Number(params.startMs) || 0))
    const hi = Math.max(lo, Math.floor(Number(params.endMs) || Number.MAX_SAFE_INTEGER))
    const handle = await ensureReady()
    const out: IndexedTurnRow[] = []
    for (let i = 0; i < ids.length; i += SQL_CHUNK) {
      const chunk = ids.slice(i, i + SQL_CHUNK)
      const placeholders = chunk.map(() => '?').join(', ')
      const rows = queryAll(
        handle,
        `SELECT session_id, seq, start_seq, end_seq, turn, start_ts, end_ts,
                trigger_kind, user_preview, reply_preview, file_count, files_json, is_in_flight
         FROM schedule_turn_index
         WHERE session_id IN (${placeholders}) AND end_ts >= ? AND start_ts <= ?
         ORDER BY session_id ASC, start_seq ASC, seq ASC`,
        [...chunk, lo, hi],
      )
      for (const r of rows) out.push(mapTurnRow(r))
    }
    return out
  }

  async function getSessionTurns(sessionId: string): Promise<IndexedTurnRow[]> {
    const sid = String(sessionId || '').trim()
    if (!sid) return []
    const handle = await ensureReady()
    const rows = queryAll(
      handle,
      `SELECT session_id, seq, start_seq, end_seq, turn, start_ts, end_ts,
              trigger_kind, user_preview, reply_preview, file_count, files_json, is_in_flight
       FROM schedule_turn_index
       WHERE session_id = ?
       ORDER BY start_seq ASC, seq ASC`,
      [sid],
    )
    return rows.map(mapTurnRow)
  }

  async function pruneOrphanedSessions(liveSessionIds: ReadonlySet<string>): Promise<number> {
    if (!liveSessionIds || liveSessionIds.size === 0) return 0
    return runSerializedWrite(async () => {
      const handle = await ensureReady()
      const metaRows = queryAll(handle, 'SELECT session_id FROM schedule_session_meta')
      const deadIds: string[] = []
      for (const r of metaRows) {
        const sid = String(r.session_id || '')
        if (sid && !liveSessionIds.has(sid)) deadIds.push(sid)
      }
      if (deadIds.length < 20) return 0
      handle.run('BEGIN')
      try {
        for (let i = 0; i < deadIds.length; i += SQL_CHUNK) {
          const chunk = deadIds.slice(i, i + SQL_CHUNK)
          const placeholders = chunk.map(() => '?').join(', ')
          handle.run(`DELETE FROM schedule_turn_index WHERE session_id IN (${placeholders})`, chunk)
          handle.run(`DELETE FROM schedule_session_meta WHERE session_id IN (${placeholders})`, chunk)
        }
        handle.run('COMMIT')
      } catch (err) {
        try {
          handle.run('ROLLBACK')
        } catch {
          /* ignore */
        }
        throw err
      }
      if (deadIds.length >= 50) {
        try {
          handle.run('VACUUM')
        } catch {
          /* ignore */
        }
      }
      scheduleDiskFlush()
      return deadIds.length
    })
  }

  async function getStats(): Promise<CacheStats> {
    if (dirty) {
      await flush().catch(() => {})
    }
    const handle = await ensureReady()
    const sRow = queryOne(
      handle,
      'SELECT COUNT(*) AS cnt, MAX(updated_at) AS max_upd FROM schedule_session_meta',
    )
    const tRow = queryOne(handle, 'SELECT COUNT(*) AS cnt FROM schedule_turn_index')
    let dbBytes = 0
    try {
      const st = await fsp.stat(dbPath)
      dbBytes = Number(st.size) || 0
    } catch {
      dbBytes = 0
    }
    return {
      dbPath,
      dbBytes,
      sessionCount: Math.max(0, Math.floor(Number(sRow?.cnt) || 0)),
      turnCount: Math.max(0, Math.floor(Number(tRow?.cnt) || 0)),
      updatedAt: Math.max(0, Math.floor(Number(sRow?.max_upd) || 0)),
    }
  }

  async function reset(): Promise<void> {
    clearFlushTimer()
    const task = runSerializedWrite(async () => {
      if (closed) throw new Error('ScheduleStore is closed')
      if (initPromise) {
        await initPromise.catch(() => {})
      }
      const SQL = await ensureSqlEngine()
      const fresh = new SQL.Database()
      try {
        initSchema(fresh)
        await atomicWriteDb(fresh, dbPath)
      } catch (err) {
        try {
          fresh.close()
        } catch {
          /* ignore */
        }
        throw err
      }
      const prev = db
      db = fresh
      initPromise = null
      dirty = false
      dirtySince = 0
      if (prev) {
        try {
          prev.close()
        } catch {
          /* ignore */
        }
      }
    })
    resetInFlight = task
    try {
      await task
    } finally {
      if (resetInFlight === task) resetInFlight = null
    }
  }

  async function close(): Promise<void> {
    clearFlushTimer()
    if (dirty && db) {
      await flush().catch(() => {})
    }
    closed = true
    await writeChain.catch(() => {})
    if (db) {
      try {
        db.close()
      } catch {
        /* ignore */
      }
      db = null
      initPromise = null
    }
  }

  return {
    getDbPath: () => dbPath,
    getSessionMetas,
    getSessionLastTurns,
    replaceSessionsBatch,
    replaceSessionTurns,
    upsertSessionsTailBatch,
    getTurnsInWindow,
    getSessionTurns,
    pruneOrphanedSessions,
    flush,
    getStats,
    reset,
    close,
  }
}
