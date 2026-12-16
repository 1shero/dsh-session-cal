/**
 * Path normalization, session classification, and lightweight internal-workspace
 * detection for `dsh-session-cal`.
 *
 * Ported from `dsh-pinocchio/lib/internal-workspaces.js` & `lib/workspace-metrics.js`.
 * Zero module-level mutable state.
 */

import fs from 'node:fs'
import path from 'node:path'

export const INTERNAL_WORKSPACE_MARKER = '.dsh-pinocchio-internal.json'
const STRUCTURAL_INTERNAL_SEG_RE = /(^|\/)(internal-workspace|supervisor-router|toaster-runs)(\/|$)/

/**
 * Normalize a workspace/session path so `D:\A`, `d:/a/`, `\\?\D:\A` and `D:/a`
 * collapse to one canonical lower-case forward-slash key.
 */
export function normalizePathKey(value: unknown): string {
  const raw = String(value == null ? '' : value)
    .trim()
    .replace(/^\\\\\?\\/, '')
  if (!raw) return ''
  let normalized = raw.replace(/\\/g, '/').replace(/\/+/g, '/')
  while (normalized.length > 1 && normalized.endsWith('/')) {
    if (/^[a-zA-Z]:\/$/.test(normalized)) break
    normalized = normalized.slice(0, -1)
  }
  return normalized.toLowerCase()
}

export function isPathUnderPrefix(targetPath: unknown, prefixPath: unknown): boolean {
  const target = normalizePathKey(targetPath)
  const prefix = normalizePathKey(prefixPath)
  if (!target || !prefix) return false
  if (target === prefix) return true
  const withSlash = prefix.endsWith('/') ? prefix : `${prefix}/`
  return target.startsWith(withSlash)
}

export function isStructuralInternalPath(targetPath: unknown): boolean {
  const norm = normalizePathKey(targetPath)
  if (!norm) return false
  return STRUCTURAL_INTERNAL_SEG_RE.test(norm)
}

export function hasInternalMarkerInAncestors(
  targetPath: unknown,
  options: { maxDepth?: number; existsSync?: (p: string) => boolean; cache?: Map<string, boolean> } = {},
): boolean {
  const raw = String(targetPath == null ? '' : targetPath).trim()
  const existsSync = typeof options.existsSync === 'function' ? options.existsSync : fs.existsSync
  const maxDepth = Math.max(0, Math.floor(Number(options.maxDepth ?? 4) || 0))
  const cache = options.cache || null
  if (!raw || !path.isAbsolute(raw)) return false

  let cur: string
  try {
    cur = path.resolve(raw)
  } catch {
    return false
  }
  for (let depth = 0; depth <= maxDepth; depth += 1) {
    const key = normalizePathKey(cur)
    if (!key) break
    let hasDirect = false
    if (cache && cache.has(key)) {
      hasDirect = cache.get(key) === true
    } else {
      try {
        hasDirect = Boolean(existsSync(path.join(cur, INTERNAL_WORKSPACE_MARKER)))
      } catch {
        hasDirect = false
      }
      if (cache) cache.set(key, hasDirect)
    }
    if (hasDirect) return true
    const parent = path.dirname(cur)
    if (!parent || parent === cur) break
    cur = parent
  }
  return false
}

export interface WorkspaceLike {
  id?: string
  workspaceId?: string
  parentId?: string
  parentWorkspaceId?: string
  path?: string
  name?: string
  title?: string
  createdAt?: number
  updatedAt?: number
  sessionIds?: string[]
}

export interface InternalWorkspaceClassification {
  internalWorkspaceIds: Set<string>
  internalPathKeys: string[]
  isInternalPath: (rawPath: unknown) => boolean
}

export function classifyInternalWorkspaces(
  workspaces: ReadonlyArray<WorkspaceLike>,
  options: { checkMarker?: boolean; existsSync?: (p: string) => boolean; maxMarkerDepth?: number } = {},
): InternalWorkspaceClassification {
  const list = Array.isArray(workspaces) ? workspaces : []
  const checkMarker = options.checkMarker !== false
  const existsSync = typeof options.existsSync === 'function' ? options.existsSync : fs.existsSync
  const maxMarkerDepth = Math.max(0, Math.floor(Number(options.maxMarkerDepth ?? 4) || 0))
  const markerCache = new Map<string, boolean>()

  const rootKeys: string[] = []
  const seenRoot = new Set<string>()
  const pathUnderAnyRoot = (normPath: string): boolean => {
    if (!normPath) return false
    for (const r of rootKeys) {
      if (normPath === r || normPath.startsWith(`${r}/`)) return true
    }
    return false
  }

  const normalized = list
    .filter((w): w is WorkspaceLike => Boolean(w && typeof w === 'object'))
    .map((w) => {
      const id = String(w.workspaceId || w.id || w.path || '').trim()
      const altId = w.workspaceId && w.id && String(w.workspaceId) !== String(w.id) ? String(w.id).trim() : ''
      const parentId = String(w.parentWorkspaceId || w.parentId || '').trim()
      const rawPath = typeof w.path === 'string' ? w.path : ''
      const pathKey = normalizePathKey(rawPath)
      return { id, altId, parentId, rawPath, pathKey }
    })

  const internalWorkspaceIds = new Set<string>()
  const markInternal = (entry: (typeof normalized)[number]): boolean => {
    let changed = false
    if (entry.id && !internalWorkspaceIds.has(entry.id)) {
      internalWorkspaceIds.add(entry.id)
      changed = true
    }
    if (entry.altId && !internalWorkspaceIds.has(entry.altId)) {
      internalWorkspaceIds.add(entry.altId)
      changed = true
    }
    if (entry.pathKey && !seenRoot.has(entry.pathKey)) {
      seenRoot.add(entry.pathKey)
      rootKeys.push(entry.pathKey)
      changed = true
    }
    return changed
  }

  for (const entry of normalized) {
    const byStruct = isStructuralInternalPath(entry.rawPath)
    const byMarker =
      checkMarker && !byStruct
        ? hasInternalMarkerInAncestors(entry.rawPath, {
            maxDepth: maxMarkerDepth,
            existsSync,
            cache: markerCache,
          })
        : false
    if (byStruct || byMarker) {
      markInternal(entry)
    }
  }

  let changed = true
  let guard = 0
  while (changed && guard < 16) {
    changed = false
    guard += 1
    for (const entry of normalized) {
      if (entry.id && internalWorkspaceIds.has(entry.id)) continue
      if ((entry.parentId && internalWorkspaceIds.has(entry.parentId)) || pathUnderAnyRoot(entry.pathKey)) {
        if (markInternal(entry)) changed = true
      }
    }
  }

  function isInternalPath(rawPath: unknown): boolean {
    if (!rawPath) return false
    const k = normalizePathKey(rawPath)
    if (!k) return false
    if (pathUnderAnyRoot(k)) return true
    if (isStructuralInternalPath(rawPath)) return true
    if (
      checkMarker &&
      hasInternalMarkerInAncestors(rawPath, { maxDepth: maxMarkerDepth, existsSync, cache: markerCache })
    ) {
      return true
    }
    return false
  }

  return {
    internalWorkspaceIds,
    internalPathKeys: rootKeys,
    isInternalPath,
  }
}

export function isSideConversationSession(row: { origin?: string } | null | undefined): boolean {
  return Boolean(row && row.origin === 'side')
}

export function isSubagentSession(
  row: { origin?: string; parentSessionId?: string | null; workspaceMember?: boolean } | null | undefined,
): boolean {
  if (!row) return false
  if (row.origin === 'subagent') return true
  if (row.origin === 'side' || row.origin === 'rewind') return false
  if (row.workspaceMember === true) return false
  return Boolean(row.parentSessionId)
}

export function expandHiddenWithDescendants(
  rows: ReadonlyArray<{ sessionId?: string; parentSessionId?: string | null }>,
  hiddenSessionIds: Iterable<string>,
): Set<string> {
  const hidden = new Set<string>()
  for (const id of hiddenSessionIds) {
    if (typeof id === 'string' && id) hidden.add(id)
  }
  if (hidden.size === 0 || !Array.isArray(rows) || rows.length === 0) return hidden
  let grew = true
  for (let pass = 0; grew && pass <= rows.length; pass += 1) {
    grew = false
    for (const row of rows) {
      if (!row || !row.sessionId || hidden.has(row.sessionId)) continue
      const pid = typeof row.parentSessionId === 'string' ? row.parentSessionId : ''
      if (pid && hidden.has(pid)) {
        hidden.add(row.sessionId)
        grew = true
      }
    }
  }
  return hidden
}

export function readProjectionTitle(values: unknown): string | null {
  const raw = values && typeof values === 'object' ? (values as Record<string, unknown>) : null
  if (!raw) return null
  for (const key of ['title', 'sessionTitle', 'session/title']) {
    const candidate = raw[key]
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim()
    if (
      candidate &&
      typeof candidate === 'object' &&
      typeof (candidate as Record<string, unknown>).title === 'string' &&
      String((candidate as Record<string, unknown>).title).trim()
    ) {
      return String((candidate as Record<string, unknown>).title).trim()
    }
  }
  return null
}
