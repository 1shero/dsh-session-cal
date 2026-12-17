/**
 * Pure Stage 0 Workspace Schedule engine:
 * - Deterministic 16-color low-saturation mineral workspace palette (collision-free + FNV-1a fallback);
 * - Cross-midnight overnight splitting (tzOffsetMin aware);
 * - Silent-gap clustering (`15 | 30 | 60` min);
 * - Active Mainline Priority cross-session fork deduplication + native lineage fallback;
 * - Stage 0 system-wakeup folding (`subagent-settled`/`tool-jobs`/`goal`/`agent-message`
 *   silently folded into preceding human prompt; `cron`/`schedule`/`webhook` preserved as
 *   labeled rows; fallback to session title when zero human text exists);
 * - Interval-union net duration vs raw cumulative & overlap;
 * - Visual-bottom (42px minimum height) collision column packing;
 * - Workspace-only Mini-Month calendar pips.
 *
 * Ported from `dsh-pinocchio/lib/workspace-schedule.js` and adapted cleanly for Stage 0.
 * Zero I/O, zero DOM, zero module-level mutable state.
 */

import { isLabeledScheduleKind, isSilentWakeupKind } from './ai-events'
import type {
  DurationStats,
  FoldedMessageSegment,
  ForkInfo,
  IndexedTurnRow,
  PackedScheduleBlock,
  ScheduleBlock,
  ScheduleMonthPip,
  WsSwatchKey,
} from './types'

export const SCHEDULE_WS_SWATCH_KEYS: ReadonlyArray<WsSwatchKey> = Object.freeze([
  'teal',
  'ochre',
  'indigo',
  'terracotta',
  'moss',
  'plum',
  'umber',
  'steel',
  'coral',
  'jade',
  'cyan',
  'violet',
  'amber',
  'rose',
  'olive',
  'slate',
])

export const DEFAULT_GAP_MINUTES = 30
export const VALID_GAP_MINUTES: ReadonlyArray<number> = Object.freeze([15, 30, 60])
export const SCHEDULE_PX_PER_HOUR = 64
export const SCHEDULE_MIN_BLOCK_PX = 42

const FORK_CREATED_GRACE_MS = 2000
const DEFAULT_SINGLE_TURN_DURATION_MS = 60_000
const MS_PER_MINUTE = 60_000
const MS_PER_DAY = 86_400_000
const MAX_BLOCK_FILES = 24
const MAX_TITLE_CHARS = 72
const MAX_SNIPPET_CHARS = 140

export function clampGapMinutes(raw: unknown): 15 | 30 | 60 {
  const n = Math.floor(Number(raw) || 0)
  if (n === 15 || n === 30 || n === 60) return n
  return DEFAULT_GAP_MINUTES
}

/** Deterministic FNV-1a fallback swatch key from the 16-color mineral palette. */
export function defaultSwatchForWorkspaceKey(key: string): WsSwatchKey {
  const s = String(key || '')
    .trim()
    .toLowerCase()
  let h = 2166136261
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const idx = (h >>> 0) % SCHEDULE_WS_SWATCH_KEYS.length
  return SCHEDULE_WS_SWATCH_KEYS[idx]
}

/**
 * Deterministic collision-free 16-color assignment across all known workspaces:
 * sorts by `(createdAt asc [positive timestamps first], normalized path/id asc, id asc)`
 * BEFORE permanent-exclusion filtering so:
 * - <= 16 workspaces receive 16 strictly distinct maximally-spaced hues;
 * - creating a brand-new workspace never shifts existing workspaces' colors;
 * - hiding/restoring any workspace in Settings never drifts remaining workspaces' colors.
 */
export function assignCollisionFreeSwatches(
  workspaces: ReadonlyArray<{ id: string; path?: string; createdAt?: number }>,
): Map<string, WsSwatchKey> {
  const out = new Map<string, WsSwatchKey>()
  if (!Array.isArray(workspaces) || workspaces.length === 0) return out

  const sorted = workspaces
    .filter((w) => Boolean(w && w.id))
    .slice()
    .sort((a, b) => {
      const aTs =
        Number.isFinite(Number(a.createdAt)) && Number(a.createdAt) > 0
          ? Number(a.createdAt)
          : Number.POSITIVE_INFINITY
      const bTs =
        Number.isFinite(Number(b.createdAt)) && Number(b.createdAt) > 0
          ? Number(b.createdAt)
          : Number.POSITIVE_INFINITY
      if (aTs !== bTs) return aTs - bTs
      const aKey = String(a.path || a.id)
        .trim()
        .toLowerCase()
      const bKey = String(b.path || b.id)
        .trim()
        .toLowerCase()
      if (aKey !== bKey) return aKey < bKey ? -1 : 1
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0
    })

  for (let i = 0; i < sorted.length; i += 1) {
    out.set(sorted[i].id, SCHEDULE_WS_SWATCH_KEYS[i % SCHEDULE_WS_SWATCH_KEYS.length])
  }
  return out
}

export function oneLineTrim(text: unknown, maxChars: number): string {
  const clean = String(text == null ? '' : text)
    .replace(/\s+/g, ' ')
    .trim()
  if (!clean) return ''
  const chars = Array.from(clean)
  if (chars.length <= maxChars) return clean
  return chars.slice(0, Math.max(1, maxChars - 1)).join('') + '…'
}

export function resolveTzOffsetMin(tzOffsetMin?: number): number {
  if (typeof tzOffsetMin === 'number' && Number.isFinite(tzOffsetMin)) {
    return Math.max(-840, Math.min(840, Math.round(tzOffsetMin)))
  }
  return new Date().getTimezoneOffset()
}

export function toLocalIsoDate(tsMs: number, tzOffsetMin?: number): string {
  const off = resolveTzOffsetMin(tzOffsetMin)
  const shifted = new Date(tsMs - off * MS_PER_MINUTE)
  const y = shifted.getUTCFullYear()
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const d = String(shifted.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function startOfLocalDayMs(tsMs: number, tzOffsetMin?: number): number {
  const off = resolveTzOffsetMin(tzOffsetMin)
  const shifted = new Date(tsMs - off * MS_PER_MINUTE)
  const utcDayStart = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate())
  return utcDayStart + off * MS_PER_MINUTE
}

export interface OvernightSlice {
  date: string
  startTs: number
  endTs: number
  startMin: number
  endMin: number
  partIdx: number
  partTotal: number
}

/**
 * Split a `[startTs, endTs]` span across local midnight boundaries (`00:00`).
 * Never emits zero-length midnight fragments.
 */
export function splitOvernightTurn(startTs: number, endTs: number, tzOffsetMin?: number): OvernightSlice[] {
  const s = Math.max(0, Math.floor(Number(startTs) || 0))
  const eRaw = Math.max(s, Math.floor(Number(endTs) || s))
  const e = eRaw > s ? eRaw : s + DEFAULT_SINGLE_TURN_DURATION_MS
  if (s <= 0) return []

  const off = resolveTzOffsetMin(tzOffsetMin)
  const slices: Array<{ date: string; startTs: number; endTs: number; startMin: number; endMin: number }> = []
  let cursor = s
  let guard = 0
  while (cursor < e && guard < 16) {
    guard += 1
    const dayStart = startOfLocalDayMs(cursor, off)
    const nextDayStart = dayStart + MS_PER_DAY
    const segEnd = Math.min(e, nextDayStart)
    const date = toLocalIsoDate(cursor, off)
    const startMin = Math.max(0, Math.min(1440, Math.floor((cursor - dayStart) / MS_PER_MINUTE)))
    const rawEndMin = (segEnd - dayStart) / MS_PER_MINUTE
    const endMin = Math.max(startMin + 1, Math.min(1440, Math.ceil(rawEndMin)))
    slices.push({ date, startTs: cursor, endTs: segEnd, startMin, endMin })
    cursor = segEnd
  }
  const total = slices.length
  return slices.map((sl, i) => ({
    date: sl.date,
    startTs: sl.startTs,
    endTs: sl.endTs,
    startMin: sl.startMin,
    endMin: sl.endMin,
    partIdx: i + 1,
    partTotal: total,
  }))
}

export interface TurnLike {
  seq?: number
  startSeq?: number
  endSeq?: number
  turn?: number
  startTs?: number
  endTs?: number
  ts?: number
  triggerKind?: string
  userPreview?: string
  replyPreview?: string
  userText?: string
  fullText?: string
  files?: string[]
  fileCount?: number
  isInFlight?: boolean
}

function getTurnStartTs(t: TurnLike): number {
  return Math.max(0, Math.floor(Number(t.startTs ?? t.ts) || 0))
}

function getTurnEndTs(t: TurnLike): number {
  const s = getTurnStartTs(t)
  const e = Math.max(s, Math.floor(Number(t.endTs ?? s) || s))
  return e > s ? e : s + DEFAULT_SINGLE_TURN_DURATION_MS
}

/**
 * Build a deterministic cross-session content+timestamp fingerprint for a turn.
 * Copied turns across forked sessions share identical `(startTs, userPreview, replyPreview)`.
 */
export function turnDedupFingerprint(turn: TurnLike | null | undefined): string {
  if (!turn || typeof turn !== 'object') return ''
  const startTs = getTurnStartTs(turn)
  if (startTs <= 0) return ''
  const u = oneLineTrim(turn.userPreview ?? turn.userText ?? '', 64).toLowerCase()
  const r = oneLineTrim(turn.replyPreview ?? turn.fullText ?? '', 64).toLowerCase()
  return `${startTs}|${u}|${r}`
}

export interface SessionTurnEntry {
  sessionId: string
  updatedAt?: number
  turnCount?: number
  turns: ReadonlyArray<TurnLike>
}

export interface CrossSessionOwnershipResult {
  ownerByFp: Map<string, string>
  sharedCountByFp: Map<string, number>
}

/**
 * Active Mainline Priority cross-session turn ownership:
 * When multiple sessions share an identical turn fingerprint (native forks / rewinds),
 * elect ONE canonical owner per fingerprint:
 *   1. Deepest session (highest `turnCount`);
 *   2. Most recently updated (`updatedAt`);
 *   3. Lexicographical `sessionId` tie-break.
 * Also reports `sharedCountByFp` so the winning card can badge "+N forks".
 */
export function analyzeCrossSessionTurnOwnership(
  sessionEntries: ReadonlyArray<SessionTurnEntry>,
): CrossSessionOwnershipResult {
  const list = Array.isArray(sessionEntries) ? sessionEntries : []
  const metaBySid = new Map<string, { sid: string; turnCount: number; updatedAt: number }>()
  const claimantsByFp = new Map<string, Set<string>>()

  for (const entry of list) {
    if (!entry || !entry.sessionId) continue
    const sid = String(entry.sessionId)
    const turns = Array.isArray(entry.turns) ? entry.turns : []
    const tc = Math.max(turns.length, Math.floor(Number(entry.turnCount) || 0))
    const upd = Math.max(0, Math.floor(Number(entry.updatedAt) || 0))
    metaBySid.set(sid, { sid, turnCount: tc, updatedAt: upd })
    for (const t of turns) {
      const fp = turnDedupFingerprint(t)
      if (!fp) continue
      let set = claimantsByFp.get(fp)
      if (!set) {
        set = new Set<string>()
        claimantsByFp.set(fp, set)
      }
      set.add(sid)
    }
  }

  const ownerByFp = new Map<string, string>()
  const sharedCountByFp = new Map<string, number>()

  for (const [fp, sids] of claimantsByFp.entries()) {
    const arr = Array.from(sids)
    sharedCountByFp.set(fp, arr.length)
    if (arr.length === 1) {
      ownerByFp.set(fp, arr[0])
      continue
    }
    arr.sort((a, b) => {
      const ma = metaBySid.get(a) || { sid: a, turnCount: 0, updatedAt: 0 }
      const mb = metaBySid.get(b) || { sid: b, turnCount: 0, updatedAt: 0 }
      if (mb.turnCount !== ma.turnCount) return mb.turnCount - ma.turnCount
      if (mb.updatedAt !== ma.updatedAt) return mb.updatedAt - ma.updatedAt
      return a.localeCompare(b)
    })
    ownerByFp.set(fp, arr[0])
  }

  return { ownerByFp, sharedCountByFp }
}

/**
 * Filter fork-inherited historical turns using either cross-session fingerprint
 * ownership OR native `forkInfo` (`forkAtSeq` / `createdAt - 2000ms`) fallback.
 */
export function filterForkInheritedTurns<T extends TurnLike>(
  turns: ReadonlyArray<T>,
  options: {
    sessionId?: string
    forkInfo?: { parentSessionId?: string; forkAtSeq?: number | null; createdAt?: number } | null
    ownerByFp?: Map<string, string> | null
    sharedCountByFp?: Map<string, number> | null
  } = {},
): { turns: T[]; sharedForkCount: number } {
  const list = Array.isArray(turns) ? turns : []
  if (list.length === 0) return { turns: [], sharedForkCount: 0 }

  const sid = String(options.sessionId || '')
  const ownerByFp = options.ownerByFp || null
  const sharedCountByFp = options.sharedCountByFp || null
  const forkInfo = options.forkInfo || null

  let maxSharedPeers = 0
  const out: T[] = []

  for (const t of list) {
    const fp = turnDedupFingerprint(t)
    if (fp && ownerByFp && sid) {
      const owner = ownerByFp.get(fp)
      if (owner && owner !== sid) continue
      const shared = sharedCountByFp ? (sharedCountByFp.get(fp) || 1) - 1 : 0
      if (shared > maxSharedPeers) maxSharedPeers = shared
    } else if (forkInfo && forkInfo.parentSessionId) {
      const cutSeq = Number(forkInfo.forkAtSeq)
      const seq = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0))
      if (Number.isFinite(cutSeq) && cutSeq > 0 && seq > 0 && seq <= cutSeq) {
        continue
      }
      const createdAt = Number(forkInfo.createdAt) || 0
      const startTs = getTurnStartTs(t)
      if (createdAt > 0 && startTs > 0 && startTs < createdAt - FORK_CREATED_GRACE_MS) {
        continue
      }
    }
    out.push(t)
  }

  return { turns: out, sharedForkCount: maxSharedPeers }
}

/**
 * Cluster sorted turns into contiguous work stretches separated by silent gaps
 * strictly greater than `gapMinutes`.
 */
export function splitTurnsBySilentGap<T extends TurnLike>(
  turns: ReadonlyArray<T>,
  gapMinutes = DEFAULT_GAP_MINUTES,
): T[][] {
  const list = Array.isArray(turns) ? turns.filter((t) => t && getTurnStartTs(t) > 0) : []
  if (list.length === 0) return []
  const sorted = list
    .slice()
    .sort(
      (a, b) =>
        getTurnStartTs(a) - getTurnStartTs(b) ||
        (Number(a.startSeq ?? a.seq) || 0) - (Number(b.startSeq ?? b.seq) || 0),
    )
  const gapMs = clampGapMinutes(gapMinutes) * MS_PER_MINUTE

  const groups: T[][] = []
  let current: T[] = [sorted[0]]
  let currentEnd = getTurnEndTs(sorted[0])

  for (let i = 1; i < sorted.length; i += 1) {
    const t = sorted[i]
    const s = getTurnStartTs(t)
    const e = getTurnEndTs(t)
    if (s - currentEnd > gapMs) {
      groups.push(current)
      current = [t]
      currentEnd = e
    } else {
      current.push(t)
      if (e > currentEnd) currentEnd = e
    }
  }
  groups.push(current)
  return groups
}

/**
 * Stage 0 system-wakeup folding:
 * - Human messages (`triggerKind === 'human'` or empty) start a visible row.
 * - Scheduled triggers (`cron`, `schedule`, `webhook`) start a labeled visible row (`isScheduled: true`).
 * - System wakeups (`subagent-settled`, `tool-jobs`, `goal`, `agent-message`) are silently folded
 *   into the preceding visible row (extending `endTs`, `endSeq`, `endTurn`, `turnSpan`, `files`,
 *   and incrementing `foldedCount` + `foldedKinds`).
 * - Leading wakeups arriving before the first human prompt are held and folded into the first
 *   human row when one appears in the same cluster; if a cluster has ZERO human/scheduled rows,
 *   a single clean fallback row using `sessionTitle` is emitted so the block is never blank.
 */
export function foldSystemWakeupTurns(
  turns: ReadonlyArray<IndexedTurnRow | TurnLike>,
  options: {
    sessionTitle?: string
    dayStartMs?: number
    dayEndMs?: number
    tzOffsetMin?: number
    maxUserChars?: number
    maxReplyChars?: number
  } = {},
): FoldedMessageSegment[] {
  const list = Array.isArray(turns) ? turns : []
  if (list.length === 0) return []

  const tzOff = resolveTzOffsetMin(options.tzOffsetMin)
  const maxUserChars = Math.max(16, Math.floor(Number(options.maxUserChars) || MAX_TITLE_CHARS * 2))
  const maxReplyChars = Math.max(16, Math.floor(Number(options.maxReplyChars) || MAX_SNIPPET_CHARS))
  const sessionTitle = oneLineTrim(options.sessionTitle || '', Math.max(MAX_TITLE_CHARS, maxUserChars))

  interface MutableSeg {
    turn: number
    endTurn: number
    turnSpan: number
    seq: number
    startSeq: number
    endSeq: number
    startTs: number
    endTs: number
    triggerKind: string
    isScheduled: boolean
    isFallback: boolean
    userPreview: string
    replyPreview: string
    foldedCount: number
    foldedKinds: string[]
    files: string[]
    isInFlight: boolean
  }

  const out: MutableSeg[] = []
  let pendingLeadingWakeups: TurnLike[] = []

  const mergeFiles = (target: string[], incoming?: string[]): void => {
    if (!Array.isArray(incoming)) return
    for (const f of incoming) {
      const clean = String(f || '').trim()
      if (!clean || target.includes(clean)) continue
      target.push(clean)
      if (target.length >= MAX_BLOCK_FILES) break
    }
  }

  const foldInto = (seg: MutableSeg, wake: TurnLike): void => {
    const kind = String(wake.triggerKind || 'system').trim() || 'system'
    const ws = getTurnStartTs(wake)
    const we = getTurnEndTs(wake)
    const wStartSeq = Math.max(0, Math.floor(Number(wake.startSeq ?? wake.seq) || 0))
    const wEndSeq = Math.max(wStartSeq, Math.floor(Number(wake.endSeq ?? wake.seq) || 0))
    const wTurn = Math.max(1, Math.floor(Number(wake.turn) || seg.endTurn))

    if (ws > 0 && (seg.startTs === 0 || ws < seg.startTs)) seg.startTs = ws
    if (we > seg.endTs) seg.endTs = we
    if (wStartSeq > 0 && (seg.startSeq === 0 || wStartSeq < seg.startSeq)) seg.startSeq = wStartSeq
    if (wEndSeq > seg.endSeq) seg.endSeq = wEndSeq
    if (wTurn > seg.endTurn) seg.endTurn = wTurn
    seg.turnSpan += 1
    seg.foldedCount += 1
    if (!seg.foldedKinds.includes(kind)) seg.foldedKinds.push(kind)
    mergeFiles(seg.files, wake.files)
    const wakeReply = oneLineTrim(wake.replyPreview ?? wake.fullText ?? '', maxReplyChars)
    if (wakeReply) seg.replyPreview = wakeReply
    if (wake.isInFlight) seg.isInFlight = true
  }

  for (let i = 0; i < list.length; i += 1) {
    const t = list[i]
    const rawKind =
      String(t.triggerKind || 'human')
        .trim()
        .toLowerCase() || 'human'
    const userRaw = oneLineTrim(t.userPreview ?? t.userText ?? '', maxUserChars)
    const replyRaw = oneLineTrim(t.replyPreview ?? t.fullText ?? '', maxReplyChars)
    const isSilent = isSilentWakeupKind(rawKind)
    const isScheduled = isLabeledScheduleKind(rawKind)

    if (isSilent) {
      if (out.length > 0) {
        foldInto(out[out.length - 1], t)
      } else {
        pendingLeadingWakeups.push(t)
      }
      continue
    }

    const startTs = getTurnStartTs(t)
    const endTs = getTurnEndTs(t)
    const startSeq = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0))
    const seq = Math.max(startSeq, Math.floor(Number(t.seq ?? startSeq) || 0))
    const endSeq = Math.max(seq, Math.floor(Number(t.endSeq ?? seq) || 0))
    const turnNum = Math.max(1, Math.floor(Number(t.turn) || i + 1))

    const seg: MutableSeg = {
      turn: turnNum,
      endTurn: turnNum,
      turnSpan: 1,
      seq,
      startSeq,
      endSeq,
      startTs,
      endTs,
      triggerKind: isScheduled ? rawKind : 'human',
      isScheduled,
      isFallback: !userRaw,
      userPreview: userRaw || sessionTitle || '',
      replyPreview: replyRaw,
      foldedCount: 0,
      foldedKinds: [],
      files: [],
      isInFlight: Boolean(t.isInFlight),
    }
    mergeFiles(seg.files, t.files)

    // Absorb any leading system wakeups that preceded the first visible prompt
    if (pendingLeadingWakeups.length > 0) {
      for (const w of pendingLeadingWakeups) foldInto(seg, w)
      pendingLeadingWakeups = []
    }
    out.push(seg)
  }

  // Cluster had ONLY system wakeups (zero human / scheduled turns): emit a clean fallback row.
  if (out.length === 0 && pendingLeadingWakeups.length > 0) {
    const first = pendingLeadingWakeups[0]
    const startTs = getTurnStartTs(first)
    const endTs = getTurnEndTs(first)
    const startSeq = Math.max(0, Math.floor(Number(first.startSeq ?? first.seq) || 0))
    const seq = Math.max(startSeq, Math.floor(Number(first.seq ?? startSeq) || 0))
    const endSeq = Math.max(seq, Math.floor(Number(first.endSeq ?? seq) || 0))
    const turnNum = Math.max(1, Math.floor(Number(first.turn) || 1))
    const fallbackKind =
      String(first.triggerKind || 'system')
        .trim()
        .toLowerCase() || 'system'
    const fallbackSeg: MutableSeg = {
      turn: turnNum,
      endTurn: turnNum,
      turnSpan: 1,
      seq,
      startSeq,
      endSeq,
      startTs,
      endTs,
      triggerKind: fallbackKind,
      isScheduled: false,
      isFallback: true,
      userPreview: sessionTitle || oneLineTrim(first.userPreview ?? first.userText ?? '', maxUserChars),
      replyPreview: oneLineTrim(first.replyPreview ?? first.fullText ?? '', maxReplyChars),
      foldedCount: pendingLeadingWakeups.length,
      foldedKinds: [fallbackKind],
      files: [],
      isInFlight: Boolean(first.isInFlight),
    }
    mergeFiles(fallbackSeg.files, first.files)
    for (let i = 1; i < pendingLeadingWakeups.length; i += 1) {
      foldInto(fallbackSeg, pendingLeadingWakeups[i])
      // `foldedCount` already started at pendingLeadingWakeups.length; avoid double-counting
      fallbackSeg.foldedCount -= 1
    }
    out.push(fallbackSeg)
  }

  const dayStartMs = options.dayStartMs
  const dayEndMs = options.dayEndMs

  return out.map((seg, idx) => {
    const clampedStartTs = dayStartMs != null ? Math.max(dayStartMs, seg.startTs) : seg.startTs
    const clampedEndTs =
      dayEndMs != null ? Math.min(dayEndMs, Math.max(clampedStartTs, seg.endTs)) : seg.endTs
    const refDayStart =
      dayStartMs != null ? dayStartMs : startOfLocalDayMs(clampedStartTs || seg.startTs, tzOff)
    const startMin = Math.max(0, Math.min(1439, Math.floor((clampedStartTs - refDayStart) / MS_PER_MINUTE)))
    const endMin = Math.max(
      startMin + 1,
      Math.min(1440, Math.ceil((clampedEndTs - refDayStart) / MS_PER_MINUTE)),
    )
    return {
      index: idx + 1,
      turn: seg.turn,
      endTurn: seg.endTurn,
      turnSpan: seg.turnSpan,
      seq: seg.seq,
      startSeq: seg.startSeq,
      endSeq: seg.endSeq,
      startTs: seg.startTs,
      endTs: seg.endTs,
      startMin,
      endMin,
      triggerKind: seg.triggerKind,
      isScheduled: seg.isScheduled,
      isFallback: seg.isFallback,
      userPreview: seg.userPreview,
      replyPreview: seg.replyPreview,
      foldedCount: seg.foldedCount,
      foldedKinds: seg.foldedKinds,
      files: seg.files,
      fileCount: seg.files.length,
      isInFlight: seg.isInFlight,
    }
  })
}

export interface BuildSessionBlocksInput {
  sessionId: string
  sessionTitle?: string
  workspaceId: string
  workspaceName: string
  workspacePath: string
  archived?: boolean
  isLive?: boolean
  isSidechat?: boolean
  isSubagent?: boolean
  isInternal?: boolean
  forkInfo?: ForkInfo | null
  sharedForkCount?: number
  turns: ReadonlyArray<IndexedTurnRow>
  gapMinutes?: number
  tzOffsetMin?: number
  nowMs?: number
  hideShortBlocks?: boolean
}

/**
 * Build pure Stage 0 schedule blocks for one session:
 * 1. Cluster turns by silent gap (`15 | 30 | 60` min);
 * 2. Split any overnight stretch across local midnight (`partIdx / partTotal`);
 * 3. Fold system wakeups into user-message rows per day-part;
 * 4. Optional `hideShortBlocks` filter (1 turn & <= 2 min, never hiding live blocks).
 */
export function buildSessionScheduleBlocks(input: BuildSessionBlocksInput): ScheduleBlock[] {
  const turns = Array.isArray(input.turns) ? input.turns : []
  if (turns.length === 0) return []

  const gapMin = clampGapMinutes(input.gapMinutes)
  const tzOff = resolveTzOffsetMin(input.tzOffsetMin)
  const nowMs = Number(input.nowMs) || Date.now()
  const sessionTitle = oneLineTrim(input.sessionTitle || '', MAX_TITLE_CHARS)

  const clusters = splitTurnsBySilentGap(turns, gapMin)
  const blocks: ScheduleBlock[] = []

  clusters.forEach((cluster, segIdx) => {
    const first = cluster[0]
    const last = cluster[cluster.length - 1]
    const segStartTs = getTurnStartTs(first)
    let segEndTs = segStartTs
    let anyInFlight = false
    for (const t of cluster) {
      const te = getTurnEndTs(t)
      if (te > segEndTs) segEndTs = te
      if (t.isInFlight) anyInFlight = true
    }
    const isLastCluster = segIdx === clusters.length - 1
    const blockIsLive = Boolean(input.isLive && isLastCluster) || anyInFlight
    if (blockIsLive && nowMs > segEndTs && nowMs - segEndTs <= gapMin * MS_PER_MINUTE) {
      segEndTs = nowMs
    }

    const totalRawDurationMin = Math.max(1, Math.round((segEndTs - segStartTs) / MS_PER_MINUTE))
    if (input.hideShortBlocks && !blockIsLive && cluster.length <= 1 && totalRawDurationMin <= 2) {
      return
    }

    const slices = splitOvernightTurn(segStartTs, segEndTs, tzOff)
    const groupKey = `${input.sessionId}:seg:${segIdx}`

    for (const sl of slices) {
      const dayStartMs = startOfLocalDayMs(sl.startTs, tzOff)
      const dayEndMs = dayStartMs + MS_PER_DAY
      // Turns overlapping this calendar day slice (half-open at midnight so 00:00:00.000 never duplicates)
      const dayTurns =
        slices.length === 1
          ? cluster
          : cluster.filter((t) => {
              const ts = getTurnStartTs(t)
              const te = getTurnEndTs(t)
              if (te <= ts) return ts >= sl.startTs && ts < sl.endTs
              return te > sl.startTs && ts < sl.endTs
            })
      const effectiveTurns = dayTurns.length > 0 ? dayTurns : [first]

      const messages = foldSystemWakeupTurns(effectiveTurns, {
        sessionTitle,
        dayStartMs,
        dayEndMs,
        tzOffsetMin: tzOff,
      })

      const startSeq = effectiveTurns.reduce((min, t) => {
        const s = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0))
        return min === 0 || (s > 0 && s < min) ? s : min
      }, 0)
      const endSeq = effectiveTurns.reduce(
        (max, t) => Math.max(max, Math.floor(Number(t.endSeq ?? t.seq) || 0)),
        startSeq,
      )
      const firstSeq = Math.max(
        0,
        Math.floor(Number(effectiveTurns[0].seq ?? effectiveTurns[0].startSeq) || 0),
      )
      const firstTurn = Math.max(1, Math.floor(Number(effectiveTurns[0].turn) || 1))

      const fileSet = new Set<string>()
      for (const m of messages) {
        for (const f of m.files) {
          if (fileSet.size >= MAX_BLOCK_FILES) break
          fileSet.add(f)
        }
      }
      const files = Array.from(fileSet)

      const firstMsg = messages[0]
      const title = oneLineTrim(
        (firstMsg && firstMsg.userPreview) ||
          sessionTitle ||
          input.workspaceName ||
          input.sessionId.slice(0, 8),
        MAX_TITLE_CHARS,
      )
      const snippet = oneLineTrim(
        (firstMsg && firstMsg.replyPreview) || (messages[1] && messages[1].userPreview) || '',
        MAX_SNIPPET_CHARS,
      )
      const foldedWakeupCount = messages.reduce((sum, m) => sum + m.foldedCount, 0)
      const durationMin = Math.max(1, sl.endMin - sl.startMin)

      blocks.push({
        id: `${input.sessionId}:${sl.date}:${startSeq}-${endSeq}`,
        groupKey,
        sessionId: input.sessionId,
        sessionTitle: sessionTitle || title,
        workspaceId: input.workspaceId,
        workspaceName: input.workspaceName,
        workspacePath: input.workspacePath,
        date: sl.date,
        startTs: sl.startTs,
        endTs: sl.endTs,
        startMin: sl.startMin,
        endMin: sl.endMin,
        durationMin,
        partIdx: sl.partIdx,
        partTotal: sl.partTotal,
        startSeq,
        endSeq,
        firstSeq,
        firstTurn,
        turnCount: effectiveTurns.length,
        title,
        snippet,
        messages,
        messageCount: messages.length,
        foldedWakeupCount,
        files,
        fileCount: files.length,
        isLive: blockIsLive && sl.partIdx === sl.partTotal,
        archived: Boolean(input.archived),
        isSidechat: Boolean(input.isSidechat),
        isSubagent: Boolean(input.isSubagent),
        isInternal: Boolean(input.isInternal),
        sharedForkCount: Math.max(0, Math.floor(Number(input.sharedForkCount) || 0)),
        forkInfo: input.forkInfo || null,
      })
    }
  })

  return blocks
}

/**
 * Compute interval-union net duration vs raw cumulative & parallel overlap.
 */
export function computeDurationStats(
  blocks: ReadonlyArray<Pick<ScheduleBlock, 'date' | 'startMin' | 'endMin'>>,
): DurationStats {
  const list = Array.isArray(blocks) ? blocks : []
  if (list.length === 0) return { netMinutes: 0, rawMinutes: 0, overlapMinutes: 0 }

  const byDate = new Map<string, Array<[number, number]>>()
  let rawMinutes = 0

  for (const b of list) {
    if (!b || !b.date) continue
    const s = Math.max(0, Math.min(1440, Number(b.startMin) || 0))
    const e = Math.max(s + 1, Math.min(1440, Number(b.endMin) || s + 1))
    rawMinutes += e - s
    let arr = byDate.get(b.date)
    if (!arr) {
      arr = []
      byDate.set(b.date, arr)
    }
    arr.push([s, e])
  }

  let netMinutes = 0
  for (const intervals of byDate.values()) {
    intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1])
    let curS = intervals[0][0]
    let curE = intervals[0][1]
    for (let i = 1; i < intervals.length; i += 1) {
      const [s, e] = intervals[i]
      if (s <= curE) {
        if (e > curE) curE = e
      } else {
        netMinutes += curE - curS
        curS = s
        curE = e
      }
    }
    netMinutes += curE - curS
  }

  return {
    netMinutes: Math.round(netMinutes),
    rawMinutes: Math.round(rawMinutes),
    overlapMinutes: Math.max(0, Math.round(rawMinutes - netMinutes)),
  }
}

/**
 * Collision-aware column packing for one day column.
 * Accounts for minimum rendered card height (`42px` = ~39.4 visual minutes at `64px/hr`)
 * so consecutive short cards never overlap visually.
 */
export function packDayBlocks(
  blocks: ReadonlyArray<ScheduleBlock>,
  options: { pxPerHour?: number; minBlockPx?: number } = {},
): PackedScheduleBlock[] {
  const list = Array.isArray(blocks) ? blocks.slice() : []
  if (list.length === 0) return []

  const pxPerHour = options.pxPerHour || SCHEDULE_PX_PER_HOUR
  const minBlockPx = options.minBlockPx || SCHEDULE_MIN_BLOCK_PX
  const minVisualMin = (minBlockPx / pxPerHour) * 60

  const visualEnd = (b: ScheduleBlock): number => Math.max(b.endMin, b.startMin + minVisualMin)

  list.sort((a, b) => a.startMin - b.startMin || visualEnd(b) - visualEnd(a) || a.id.localeCompare(b.id))

  // Partition into connected overlap clusters
  const clusters: ScheduleBlock[][] = []
  let curCluster: ScheduleBlock[] = [list[0]]
  let clusterMaxEnd = visualEnd(list[0])

  for (let i = 1; i < list.length; i += 1) {
    const b = list[i]
    if (b.startMin < clusterMaxEnd) {
      curCluster.push(b)
      const ve = visualEnd(b)
      if (ve > clusterMaxEnd) clusterMaxEnd = ve
    } else {
      clusters.push(curCluster)
      curCluster = [b]
      clusterMaxEnd = visualEnd(b)
    }
  }
  clusters.push(curCluster)

  const packed: PackedScheduleBlock[] = []
  for (const cluster of clusters) {
    const colEnds: number[] = []
    const assignments: Array<{ block: ScheduleBlock; col: number }> = []
    for (const b of cluster) {
      let chosen = -1
      for (let c = 0; c < colEnds.length; c += 1) {
        if (colEnds[c] <= b.startMin) {
          chosen = c
          break
        }
      }
      if (chosen === -1) {
        chosen = colEnds.length
        colEnds.push(visualEnd(b))
      } else {
        colEnds[chosen] = visualEnd(b)
      }
      assignments.push({ block: b, col: chosen })
    }
    const totalCols = Math.max(1, colEnds.length)
    for (const a of assignments) {
      packed.push({
        ...a.block,
        col: a.col,
        totalCols,
      })
    }
  }

  return packed
}

/**
 * Build workspace-colored pips per calendar day for the Mini-Month grid
 * (max 3 distinct workspaces per day, sorted by duration descending).
 */
export function buildMonthPips(
  blocks: ReadonlyArray<ScheduleBlock>,
  workspaceSwatchById?: ReadonlyMap<string, WsSwatchKey> | null,
): Record<string, ScheduleMonthPip[]> {
  const byDate = new Map<string, Map<string, number>>()
  for (const b of blocks) {
    if (!b || !b.date || !b.workspaceId) continue
    let wsMap = byDate.get(b.date)
    if (!wsMap) {
      wsMap = new Map<string, number>()
      byDate.set(b.date, wsMap)
    }
    wsMap.set(b.workspaceId, (wsMap.get(b.workspaceId) || 0) + Math.max(1, b.durationMin || 1))
  }

  const out: Record<string, ScheduleMonthPip[]> = {}
  for (const [date, wsMap] of byDate.entries()) {
    const top = Array.from(wsMap.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 3)
      .map(([workspaceId]) => ({
        workspaceId,
        swatch:
          (workspaceSwatchById && workspaceSwatchById.get(workspaceId)) ||
          defaultSwatchForWorkspaceKey(workspaceId),
      }))
    if (top.length > 0) out[date] = top
  }
  return out
}
