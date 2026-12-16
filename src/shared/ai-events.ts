/**
 * Pure event-classification constants and helpers shared by the turn extractor
 * and Stage 0 message folding engine.
 *
 * Ported from `dsh-pinocchio/src/core/ai-events.js` (Pitfalls #44, #46).
 * Zero module-level mutable state.
 */

/**
 * Silent internal `user/message` `source.kind` values that NEVER represent a
 * user prompt or waking task trigger and must be skipped when reconstructing
 * canonical Turn segments.
 */
export const SILENT_USER_MESSAGE_KINDS: Readonly<Record<string, true>> = Object.freeze({
  'runtime-context': true,
  'repeat-tool-reminder': true,
  'goal-continuation': true,
  'background-command-completed': true,
  'team-member-completed': true,
  'session-compaction': true,
  'system-reminder': true,
})

/**
 * Automated waking trigger kinds that may close an earlier turn and produce a
 * model response in raw DSH logs.
 */
export const NON_SPLITTABLE_TRIGGER_KINDS: Readonly<Record<string, true>> = Object.freeze({
  'subagent-settled': true,
  'tool-jobs': true,
  goal: true,
})

/**
 * External/scheduled waking triggers that initiate real user-visible work.
 */
export const EVALUABLE_TRIGGER_KINDS: Readonly<Record<string, true>> = Object.freeze({
  'agent-message': true,
  cron: true,
  schedule: true,
  webhook: true,
})

/**
 * Stage 0 system-wakeup kinds silently folded into the preceding human user
 * message inside a time block (extending endTs/endSeq/files and recording
 * `foldedCount` / `foldedKinds` without creating spurious schedule rows).
 */
export const SILENT_WAKEUP_FOLD_KINDS: Readonly<Record<string, true>> = Object.freeze({
  'subagent-settled': true,
  'tool-jobs': true,
  goal: true,
  'agent-message': true,
})

/**
 * Scheduled / external trigger kinds kept as labeled independent rows
 * (e.g. `[定时]` / `[Cron]`).
 */
export const LABELED_SCHEDULE_TRIGGER_KINDS: Readonly<Record<string, true>> = Object.freeze({
  cron: true,
  schedule: true,
  webhook: true,
})

export function isSilentWakeupKind(triggerKind: string | undefined | null): boolean {
  const k = String(triggerKind || '')
    .trim()
    .toLowerCase()
  return Boolean(k && Object.prototype.hasOwnProperty.call(SILENT_WAKEUP_FOLD_KINDS, k))
}

export function isLabeledScheduleKind(triggerKind: string | undefined | null): boolean {
  const k = String(triggerKind || '')
    .trim()
    .toLowerCase()
  return Boolean(k && Object.prototype.hasOwnProperty.call(LABELED_SCHEDULE_TRIGGER_KINDS, k))
}

/**
 * Recognize a DSH `tool/result` event across native shapes.
 */
export function isToolResultEvent(evType: string, data?: Record<string, unknown> | null): boolean {
  if (evType === 'tool/result') return true
  const msg =
    data && data.message && typeof data.message === 'object'
      ? (data.message as Record<string, unknown>)
      : null
  if (msg && msg.role === 'tool') return true
  return false
}

export function extractToolCallId(data: Record<string, unknown> | null | undefined): string {
  if (!data) return ''
  const msg =
    data.message && typeof data.message === 'object' ? (data.message as Record<string, unknown>) : null
  const src =
    msg && msg.source && typeof msg.source === 'object' ? (msg.source as Record<string, unknown>) : null
  return String(
    (msg && (msg.toolCallId || (src && src.callId))) || data.callId || data.toolCallId || '',
  ).trim()
}

/**
 * Parse a `tool/call` argument payload (JSON string or plain object) safely.
 */
export function parseArgsSafe(raw: unknown): Record<string, unknown> {
  if (!raw) return {}
  if (typeof raw === 'object' && !Array.isArray(raw)) return raw as Record<string, unknown>
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      return {}
    }
  }
  return {}
}

export interface CompactionPruneTracker {
  shouldSkip: (evType: string, data?: Record<string, unknown> | null) => boolean
}

/**
 * Track active `compaction/prune` blocks in a DSH event log.
 *
 * When DSH compacts a session it replays pruned `tool/result` events with
 * brand-new future `seq` numbers. Skipping them keeps historical turns anchored
 * to their original `endSeq` / `endTs` (Pitfall #44).
 */
export function createCompactionPruneTracker(): CompactionPruneTracker {
  let prunedCallIds = new Set<string>()
  let pendingPruneCount = 0

  return {
    shouldSkip(evType: string, data?: Record<string, unknown> | null): boolean {
      const d = data && typeof data === 'object' ? data : {}
      if (evType === 'compaction/prune') {
        const ids = Array.isArray(d.toolCallIds)
          ? d.toolCallIds
          : Array.isArray(d.prunedToolCallIds)
            ? d.prunedToolCallIds
            : Array.isArray(d.callIds)
              ? d.callIds
              : null
        if (ids && ids.length > 0) {
          for (const rawId of ids) {
            const id = String(rawId || '').trim()
            if (id) prunedCallIds.add(id)
          }
        } else {
          const cnt = Math.max(0, Math.floor(Number(d.prunedCount ?? d.count ?? 0) || 0))
          if (cnt > 0) pendingPruneCount += cnt
        }
        return true
      }
      if (isToolResultEvent(evType, d)) {
        const msg = d.message && typeof d.message === 'object' ? (d.message as Record<string, unknown>) : null
        const callId = extractToolCallId(d)
        if (callId && prunedCallIds.has(callId)) {
          prunedCallIds.delete(callId)
          return true
        }
        if (d.pruned === true || (msg && msg.pruned === true)) {
          if (pendingPruneCount > 0) pendingPruneCount -= 1
          return true
        }
        if (pendingPruneCount > 0 && prunedCallIds.size === 0) {
          pendingPruneCount -= 1
          return true
        }
      } else if (evType === 'user/message' || evType === 'assistant/message' || evType === 'turn/start') {
        pendingPruneCount = 0
        if (prunedCallIds.size > 512) prunedCallIds = new Set<string>()
      }
      return false
    },
  }
}
