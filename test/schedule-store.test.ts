import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { createScheduleStore } from '../src/host/schedule-store'

const tempDirs: string[] = []

async function makeTempDir(): Promise<string> {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'dsh-sc-db-'))
  tempDirs.push(dir)
  return dir
}

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!
    await fsp.rm(dir, { recursive: true, force: true }).catch(() => {})
  }
})

describe('schedule-store (real sql.js WASM)', () => {
  it('persists session metas & turns with trigger_kind, queries windows, reports stats, and resets cleanly', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })

    try {
      await store.replaceSessionTurns({
        sessionId: 's1',
        workspaceKey: 'd:/proj',
        asOfSeq: 42,
        turns: [
          {
            seq: 10,
            startSeq: 8,
            endSeq: 12,
            turn: 1,
            startTs: 1_700_000_000_000,
            endTs: 1_700_000_060_000,
            triggerKind: 'human',
            userText: 'Build calendar',
            fullText: 'Built it.',
            files: ['src/a.ts', 'src/b.ts'],
          },
          {
            seq: 20,
            startSeq: 18,
            endSeq: 22,
            turn: 2,
            startTs: 1_700_000_120_000,
            endTs: 1_700_000_180_000,
            triggerKind: 'subagent-settled',
            userText: 'subagent finished',
            fullText: 'Merged.',
            files: ['src/c.ts'],
          },
        ],
      })

      const metas = await store.getSessionMetas(['s1', 'missing'])
      expect(metas.size).toBe(1)
      expect(metas.get('s1')).toMatchObject({
        sessionId: 's1',
        asOfSeq: 42,
        turnCount: 2,
      })

      const turns = await store.getTurnsInWindow({
        sessionIds: ['s1'],
        startMs: 1_700_000_000_000,
        endMs: 1_700_000_200_000,
      })
      expect(turns).toHaveLength(2)
      expect(turns[0].triggerKind).toBe('human')
      expect(turns[0].files).toEqual(['src/a.ts', 'src/b.ts'])
      expect(turns[1].triggerKind).toBe('subagent-settled')

      const stats = await store.getStats()
      expect(stats.sessionCount).toBe(1)
      expect(stats.turnCount).toBe(2)
      expect(stats.dbBytes).toBeGreaterThan(0)

      await store.reset()
      const afterReset = await store.getStats()
      expect(afterReset.sessionCount).toBe(0)
      expect(afterReset.turnCount).toBe(0)
    } finally {
      await store.close()
    }
  })

  it('recovers automatically from a corrupted SQLite file by backing it up and rebuilding', async () => {
    const dir = await makeTempDir()
    const dbFile = path.join(dir, 'schedule-index.db')
    await fsp.writeFile(dbFile, Buffer.from('not-a-valid-sqlite-database'))

    const logs: Record<string, unknown>[] = []
    const store = createScheduleStore({ dataDir: dir, onLog: (e) => logs.push(e) })
    try {
      const stats = await store.getStats()
      expect(stats.sessionCount).toBe(0)
      expect(logs.some((e) => e.event === 'schedule-db-corrupt-rebuilt')).toBe(true)
    } finally {
      await store.close()
    }
  })

  it('persists openingPrompt in session meta and safely serializes reset() against concurrent reads', async () => {
    const dir = await makeTempDir()
    const store = createScheduleStore({ dataDir: dir })
    try {
      await store.replaceSessionTurns({
        sessionId: 's-open',
        workspaceKey: 'd:/proj',
        asOfSeq: 12,
        turns: [
          {
            seq: 2,
            startSeq: 1,
            endSeq: 2,
            turn: 1,
            startTs: 1_700_000_000_000,
            endTs: 1_700_000_010_000,
            triggerKind: 'human',
            userText: 'Opening prompt from week 1',
            fullText: 'Ack.',
          },
          {
            seq: 12,
            startSeq: 10,
            endSeq: 12,
            turn: 2,
            startTs: 1_701_000_000_000,
            endTs: 1_701_000_010_000,
            triggerKind: 'human',
            userText: 'Follow-up weeks later',
            fullText: 'Done.',
          },
        ],
      })

      const metas = await store.getSessionMetas(['s-open'])
      expect(metas.get('s-open')?.openingPrompt).toBe('Opening prompt from week 1')

      // Concurrent reset + reads should never throw or corrupt handle
      const [resetRes, readMetas, readTurns] = await Promise.all([
        store.reset(),
        store.getSessionMetas(['s-open']),
        store.getTurnsInWindow({ sessionIds: ['s-open'], startMs: 0, endMs: 2_000_000_000_000 }),
      ])
      expect(resetRes).toBeUndefined()
      expect(readMetas.size).toBe(0)
      expect(readTurns).toEqual([])
      expect((await store.getStats()).sessionCount).toBe(0)
    } finally {
      await store.close()
    }
  })

  it('upgrades schema v1 DB to v2 in-place, supports incremental tail upserts, and prunes orphaned sessions', async () => {
    const dir = await makeTempDir()
    // Seed a genuine v1 SQLite file without `opening_prompt` column
    const initSqlJs = (await import('sql.js')).default
    const SQL = await initSqlJs()
    const legacy = new SQL.Database()
    legacy.run(`
      CREATE TABLE schedule_session_meta (
        session_id TEXT PRIMARY KEY,
        workspace_key TEXT NOT NULL DEFAULT '',
        as_of_seq INTEGER NOT NULL DEFAULT 0,
        turn_count INTEGER NOT NULL DEFAULT 0,
        min_ts INTEGER NOT NULL DEFAULT 0,
        max_ts INTEGER NOT NULL DEFAULT 0,
        has_in_flight INTEGER NOT NULL DEFAULT 0,
        schema_version INTEGER NOT NULL DEFAULT 1,
        updated_at INTEGER NOT NULL
      );
      CREATE TABLE schedule_turn_index (
        session_id TEXT NOT NULL,
        seq INTEGER NOT NULL,
        start_seq INTEGER NOT NULL,
        end_seq INTEGER NOT NULL,
        turn INTEGER NOT NULL,
        start_ts INTEGER NOT NULL,
        end_ts INTEGER NOT NULL,
        trigger_kind TEXT NOT NULL DEFAULT 'human',
        user_preview TEXT NOT NULL DEFAULT '',
        reply_preview TEXT NOT NULL DEFAULT '',
        file_count INTEGER NOT NULL DEFAULT 0,
        files_json TEXT NOT NULL DEFAULT '[]',
        is_in_flight INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (session_id, seq)
      );
    `)
    legacy.run(`INSERT INTO schedule_session_meta VALUES ('s-v1', 'd:/p', 20, 2, 1000, 2000, 0, 1, 5000)`)
    legacy.run(
      `INSERT INTO schedule_turn_index VALUES ('s-v1', 10, 1, 10, 1, 1000, 1200, 'human', 'V1 opening prompt', 'R1', 0, '[]', 0)`,
    )
    legacy.run(
      `INSERT INTO schedule_turn_index VALUES ('s-v1', 20, 11, 20, 2, 1500, 2000, 'human', 'V1 second prompt', 'R2', 0, '[]', 0)`,
    )
    // Add a suspect session with an 18h merged turn that must stay at v2 for automatic re-extraction
    legacy.run(
      `INSERT INTO schedule_session_meta VALUES ('s-suspect', 'd:/p', 30, 1, 1000, 67000000, 0, 2, 5000)`,
    )
    legacy.run(
      `INSERT INTO schedule_turn_index VALUES ('s-suspect', 30, 1, 30, 1, 1000, 67000000, 'human', 'Merged cancelled turn', 'R', 0, '[]', 0)`,
    )
    // Add 22 dead/orphaned sessions to verify orphan pruning
    for (let i = 0; i < 22; i += 1) {
      legacy.run(
        `INSERT INTO schedule_session_meta VALUES ('dead-${i}', 'd:/dead', 2, 1, 1000, 1200, 0, 1, 5000)`,
      )
    }
    await fsp.writeFile(path.join(dir, 'schedule-index.db'), Buffer.from(legacy.export()))
    legacy.close()

    const store = createScheduleStore({ dataDir: dir })
    try {
      // 1. v1 -> v3 migrated in-place for healthy sessions; suspect >30m turn session held at v2 for re-scan
      const metas = await store.getSessionMetas(['s-v1', 's-suspect'])
      expect(metas.get('s-v1')?.schemaVersion).toBe(3)
      expect(metas.get('s-v1')?.openingPrompt).toBe('V1 opening prompt')
      expect(metas.get('s-suspect')?.schemaVersion).toBe(2)

      // 2. Last turn anchor & incremental tail upsert preserves turn 1 and replaces/appends from seq 11
      const anchors = await store.getSessionLastTurns(['s-v1'])
      expect(anchors.get('s-v1')).toEqual({ turn: 2, startSeq: 11, endSeq: 20 })

      await store.upsertSessionsTailBatch([
        {
          sessionId: 's-v1',
          workspaceKey: 'd:/p',
          asOfSeq: 30,
          floorStartSeq: 11,
          turns: [
            {
              seq: 20,
              startSeq: 11,
              endSeq: 20,
              turn: 2,
              startTs: 1500,
              endTs: 2000,
              userText: 'V1 second prompt',
              fullText: 'R2',
            },
            {
              seq: 30,
              startSeq: 21,
              endSeq: 30,
              turn: 3,
              startTs: 2500,
              endTs: 3000,
              userText: 'Appended turn 3',
              fullText: 'R3',
            },
          ],
        },
      ])

      const allTurns = await store.getSessionTurns('s-v1')
      expect(allTurns.map((t) => [t.turn, t.userPreview])).toEqual([
        [1, 'V1 opening prompt'],
        [2, 'V1 second prompt'],
        [3, 'Appended turn 3'],
      ])
      const updatedMeta = (await store.getSessionMetas(['s-v1'])).get('s-v1')
      expect(updatedMeta?.turnCount).toBe(3)
      expect(updatedMeta?.openingPrompt).toBe('V1 opening prompt')

      // 3. Orphan pruning removes the 22 dead sessions while keeping s-v1 and s-suspect
      const pruned = await store.pruneOrphanedSessions(new Set(['s-v1', 's-suspect']))
      expect(pruned).toBe(22)
      expect((await store.getStats()).sessionCount).toBe(2)
    } finally {
      await store.close()
    }
  })
})
