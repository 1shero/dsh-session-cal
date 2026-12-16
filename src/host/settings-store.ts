/**
 * Host persistent settings store (`<DATA_DIR>/settings.json`) for permanent
 * workspace exclusion, title-keyword filtering, and internal-workspace defaults.
 *
 * Uses serialized atomic temp-file + rename writes (Windows EPERM/EBUSY retry).
 * Zero module-level mutable state.
 */

import fsp from 'node:fs/promises'
import path from 'node:path'
import type { SessionCalSettings } from '../shared/types'
import { atomicWriteFile } from './atomic-write'
import { isPathUnderPrefix, normalizePathKey } from './internal-workspaces'

const SETTINGS_FILENAME = 'settings.json'
const MAX_HIDDEN_IDS = 500
const MAX_HIDDEN_PREFIXES = 200
const MAX_HIDDEN_KEYWORDS = 200
const MAX_KEYWORD_LEN = 120

export const DEFAULT_SESSION_CAL_SETTINGS: Readonly<SessionCalSettings> = Object.freeze({
  hiddenWorkspaceIds: Object.freeze([]) as unknown as string[],
  hiddenPathPrefixes: Object.freeze([]) as unknown as string[],
  hiddenTitleKeywords: Object.freeze([]) as unknown as string[],
  hideInternalByDefault: true,
})

export function sanitizeSessionCalSettings(raw: unknown): SessionCalSettings {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {}

  const hiddenWorkspaceIds: string[] = []
  const seenIds = new Set<string>()
  if (Array.isArray(src.hiddenWorkspaceIds)) {
    for (const item of src.hiddenWorkspaceIds) {
      if (hiddenWorkspaceIds.length >= MAX_HIDDEN_IDS) break
      const clean = String(item || '').trim()
      if (!clean || seenIds.has(clean)) continue
      seenIds.add(clean)
      hiddenWorkspaceIds.push(clean)
    }
  }

  const hiddenPathPrefixes: string[] = []
  const seenPrefixes = new Set<string>()
  if (Array.isArray(src.hiddenPathPrefixes)) {
    for (const item of src.hiddenPathPrefixes) {
      if (hiddenPathPrefixes.length >= MAX_HIDDEN_PREFIXES) break
      const clean = String(item || '').trim()
      const norm = normalizePathKey(clean)
      if (!clean || !norm || seenPrefixes.has(norm)) continue
      seenPrefixes.add(norm)
      hiddenPathPrefixes.push(clean)
    }
  }

  const hiddenTitleKeywords: string[] = []
  const seenKeywords = new Set<string>()
  if (Array.isArray(src.hiddenTitleKeywords)) {
    for (const item of src.hiddenTitleKeywords) {
      if (hiddenTitleKeywords.length >= MAX_HIDDEN_KEYWORDS) break
      const clean = String(item || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, MAX_KEYWORD_LEN)
      const norm = clean.toLowerCase()
      if (!clean || seenKeywords.has(norm)) continue
      seenKeywords.add(norm)
      hiddenTitleKeywords.push(clean)
    }
  }

  return {
    hiddenWorkspaceIds,
    hiddenPathPrefixes,
    hiddenTitleKeywords,
    hideInternalByDefault: src.hideInternalByDefault !== false,
  }
}

export interface PermanentExclusionResult {
  excluded: boolean
  byId: boolean
  byPrefix: boolean
}

/**
 * Evaluate whether a workspace (or standalone session path) is permanently
 * excluded by Host settings.
 */
export function isWorkspacePermanentlyExcluded(
  ws: { id?: string; altId?: string; path?: string } | null | undefined,
  settings: SessionCalSettings,
): PermanentExclusionResult {
  if (!ws || !settings) return { excluded: false, byId: false, byPrefix: false }
  const id = String(ws.id || '').trim()
  const altId = String(ws.altId || '').trim()
  const byId = Boolean(
    (id && settings.hiddenWorkspaceIds.includes(id)) ||
    (altId && settings.hiddenWorkspaceIds.includes(altId)),
  )
  let byPrefix = false
  if (ws.path && settings.hiddenPathPrefixes.length > 0) {
    for (const prefix of settings.hiddenPathPrefixes) {
      if (isPathUnderPrefix(ws.path, prefix)) {
        byPrefix = true
        break
      }
    }
  }
  return { excluded: byId || byPrefix, byId, byPrefix }
}

/**
 * Case-insensitive substring match against configured `hiddenTitleKeywords`.
 */
export function matchesHiddenTitleKeyword(
  candidates: ReadonlyArray<string | null | undefined>,
  settings: SessionCalSettings | null | undefined,
): boolean {
  const keywords = settings?.hiddenTitleKeywords
  if (!Array.isArray(keywords) || keywords.length === 0) return false
  const lowers: string[] = []
  for (const raw of candidates) {
    const s = String(raw || '')
      .trim()
      .toLowerCase()
    if (s) lowers.push(s)
  }
  if (lowers.length === 0) return false
  for (const kw of keywords) {
    const needle = kw.toLowerCase()
    if (!needle) continue
    for (const hay of lowers) {
      if (hay.includes(needle)) return true
    }
  }
  return false
}

export interface SettingsStore {
  getFilePath: () => string
  load: () => Promise<SessionCalSettings>
  save: (next: Partial<SessionCalSettings>) => Promise<SessionCalSettings>
}

export function createSettingsStore(dataDir: string): SettingsStore {
  const filePath = path.join(dataDir, SETTINGS_FILENAME)
  let cached: SessionCalSettings | null = null
  let writeChain: Promise<unknown> = Promise.resolve()

  async function load(): Promise<SessionCalSettings> {
    if (cached) return cached
    try {
      const raw = await fsp.readFile(filePath, 'utf8')
      const clean = raw.replace(/^\uFEFF/, '')
      cached = sanitizeSessionCalSettings(JSON.parse(clean))
    } catch {
      cached = sanitizeSessionCalSettings(DEFAULT_SESSION_CAL_SETTINGS)
    }
    return cached
  }

  async function save(next: Partial<SessionCalSettings>): Promise<SessionCalSettings> {
    const task = async (): Promise<SessionCalSettings> => {
      const current = await load()
      const merged = sanitizeSessionCalSettings({ ...current, ...next })
      await atomicWriteFile(filePath, JSON.stringify(merged, null, 2) + '\n', 'utf8')
      cached = merged
      return merged
    }
    const run = writeChain.then(task, task)
    writeChain = run.catch(() => {})
    return run
  }

  return {
    getFilePath: () => filePath,
    load,
    save,
  }
}
