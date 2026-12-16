/**
 * Canonical seq-anchored Turn reconstruction from raw DSH Host session events.
 *
 * Ported directly from `dsh-pinocchio/lib/ai-phase-service.js`
 * (`extractTurnsFromEventRecords`) and trimmed strictly to Stage 0 needs:
 * - Processes events in ascending `seq` order (never trusts Host `data.turn` for splitting);
 * - Skips `compaction/prune` re-emitted `tool/result` records (Pitfall #44);
 * - Ignores silent internal `user/message` kinds (`runtime-context`, etc.) and metadata events;
 * - Mirrors native `agent/inbox/spliced` claiming rules so mid-turn non-human context
 *   injections do not split an open human turn (Pitfall #46);
 * - Joins multi-part assistant text with `'\n\n'`, records `endTs`, `triggerKind`,
 *   touched `files[]`, and optional trailing `isInFlight` turn.
 */

import {
  EVALUABLE_TRIGGER_KINDS,
  NON_SPLITTABLE_TRIGGER_KINDS,
  SILENT_USER_MESSAGE_KINDS,
  createCompactionPruneTracker,
  extractToolCallId,
  isToolResultEvent,
  parseArgsSafe,
} from './ai-events'
import type { ExtractedTurn } from './types'

const SUBAGENT_TOOL_NAMES: Readonly<Record<string, true>> = Object.freeze({
  subagent: true,
  invoke_subagent: true,
  task: true,
  agent: true,
  spawn_agent: true,
})

const MAX_FILES_PER_TURN = 24
/**
 * Maximum silent gap allowed when merging two consecutive `user/message` events
 * into the same un-replied turn (for logs that omit `turn/end` / `turn/start`).
 */
const CONSECUTIVE_USER_MERGE_MAX_GAP_MS = 10 * 60_000
/**
 * Maximum silent gap allowed for an abnormal `turn/end` (abort/cancel/error)
 * to extend `active.endTs`, avoiding multi-hour idle sleep stretches when a user
 * cancels a long-paused prompt hours later.
 */
const CANCEL_END_TS_MAX_GAP_MS = 10 * 60_000

const ABNORMAL_TURN_END_KINDS: Readonly<Record<string, true>> = Object.freeze({
  error: true,
  aborted: true,
  canceled: true,
  cancelled: true,
  interrupted: true,
  'max-tokens': true,
  stopped: true,
})

function extractBlocksText(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  const parts: string[] = []
  for (const block of content) {
    if (!block) continue
    if (typeof block === 'string') {
      parts.push(block)
    } else if (typeof block === 'object') {
      const b = block as Record<string, unknown>
      if ((b.type === 'text' || b.type === 'input_text' || !b.type) && typeof b.text === 'string' && b.text) {
        parts.push(b.text)
      }
    }
  }
  return parts.join('\n')
}

interface InternalSegment {
  turn: number
  startSeq: number
  seq: number
  replySeq: number
  endSeq: number
  ts: number
  endTs: number
  hostTurn: number
  triggerKind: string
  nonSplittable: boolean
  userText: string
  hasVisibleText: boolean
  turnEnded: boolean
  fullText: string
  createdFiles: string[]
  modifiedFiles: string[]
  toolCount: number
  subagentDispatches: number
}

function recordToolFileMutation(
  entry: InternalSegment,
  toolName: string,
  args: Record<string, unknown>,
): void {
  if (SUBAGENT_TOOL_NAMES[toolName]) {
    entry.subagentDispatches += 1
  }
  const fp = String(
    args.path || args.file_path || args.filePath || args.target_file || args.TargetFile || '',
  ).trim()
  if (!fp) return
  if (toolName === 'write' || toolName === 'write_file' || toolName === 'create_file') {
    if (!entry.createdFiles.includes(fp) && entry.createdFiles.length < MAX_FILES_PER_TURN) {
      entry.createdFiles.push(fp)
    }
  } else if (
    toolName === 'edit' ||
    toolName === 'edit_file' ||
    toolName === 'apply_patch' ||
    toolName === 'multi_edit' ||
    toolName === 'replace_file_content' ||
    toolName === 'multi_replace_file_content'
  ) {
    if (!entry.modifiedFiles.includes(fp) && entry.modifiedFiles.length < MAX_FILES_PER_TURN) {
      entry.modifiedFiles.push(fp)
    }
  }
}

export interface ExtractTurnsOptions {
  includeInFlight?: boolean
}

export function extractTurnsFromEventRecords(
  records: ReadonlyArray<unknown>,
  opts: ExtractTurnsOptions = {},
): ExtractedTurn[] {
  const includeInFlight = Boolean(opts && opts.includeInFlight)
  const rawList = Array.isArray(records) ? records : []

  interface IndexedRecord {
    rec: Record<string, unknown>
    ev: Record<string, unknown>
    seq: number
    idx: number
  }
  const indexed: IndexedRecord[] = []
  for (let i = 0; i < rawList.length; i += 1) {
    const rec = rawList[i]
    if (!rec || typeof rec !== 'object') continue
    const recObj = rec as Record<string, unknown>
    const ev =
      recObj.event && typeof recObj.event === 'object' ? (recObj.event as Record<string, unknown>) : recObj
    const seq = Math.max(0, Math.floor(Number(ev.seq ?? recObj.seq) || 0))
    indexed.push({ rec: recObj, ev, seq, idx: i })
  }
  indexed.sort((a, b) => (a.seq > 0 && b.seq > 0 && a.seq !== b.seq ? a.seq - b.seq : a.idx - b.idx))

  const segments: InternalSegment[] = []
  const settledToolCallIds = new Set<string>()
  let active: InternalSegment | null = null
  const pruneTracker = createCompactionPruneTracker()

  let openHostTurn = 0
  let turnStartSeq = 0
  let currentStep = 0
  let turnHasProcessEvidence = false

  interface InboxEntry {
    id: string
    sourceKind: string
  }
  const inbox: {
    pendingNextTurn: InboxEntry[]
    claimedNextTurn: Record<string, true>
    nextTurnClaimSeq: number
    pendingNextStep: InboxEntry[]
    claimedNextStep: Record<string, true>
    nextStepClaimSeq: number
    firstClaimedHumanNextStep: string
  } = {
    pendingNextTurn: [],
    claimedNextTurn: {},
    nextTurnClaimSeq: -1,
    pendingNextStep: [],
    claimedNextStep: {},
    nextStepClaimSeq: -1,
    firstClaimedHumanNextStep: '',
  }

  const applyInboxSplice = (spliceData: Record<string, unknown>, spliceSeq: number): void => {
    const target =
      spliceData.target === 'next-turn' ? 'next-turn' : spliceData.target === 'next-step' ? 'next-step' : ''
    if (!target) return
    const isNextTurn = target === 'next-turn'
    const list = (isNextTurn ? inbox.pendingNextTurn : inbox.pendingNextStep).slice()
    const start = Math.max(0, Number(spliceData.start) || 0)
    const removedCount = Math.max(0, Number(spliceData.removedCount) || 0)
    const inserted: InboxEntry[] = Array.isArray(spliceData.inserted)
      ? spliceData.inserted
          .filter((item): item is Record<string, unknown> =>
            Boolean(item && typeof item === 'object' && (item as Record<string, unknown>).id != null),
          )
          .map((item) => {
            const src =
              item.source && typeof item.source === 'object' ? (item.source as Record<string, unknown>) : null
            return {
              id: String(item.id),
              sourceKind: src ? String(src.kind || src.type || '') : '',
            }
          })
      : []
    const removed = list.splice(start, removedCount, ...inserted)
    if (isNextTurn) inbox.pendingNextTurn = list
    else inbox.pendingNextStep = list

    if (removedCount > 0 && spliceData.outcome !== 'canceled') {
      const claimed: Record<string, true> = {}
      let firstHuman = ''
      for (const item of removed) {
        claimed[item.id] = true
        if (!firstHuman && item.sourceKind === 'user') firstHuman = item.id
      }
      if (isNextTurn) {
        inbox.claimedNextTurn = claimed
        inbox.nextTurnClaimSeq = spliceSeq > 0 ? spliceSeq : 0
      } else {
        inbox.claimedNextStep = claimed
        inbox.nextStepClaimSeq = spliceSeq > 0 ? spliceSeq : 0
        inbox.firstClaimedHumanNextStep = firstHuman
      }
    } else if (inserted.length > 0) {
      const claimedMap = isNextTurn ? inbox.claimedNextTurn : inbox.claimedNextStep
      for (const item of inserted) delete claimedMap[item.id]
    }
  }

  const createSegment = (params: {
    startSeq: number
    ts: number
    hostTurn: number
    triggerKind: string
    nonSplittable: boolean
    userText: string
  }): InternalSegment => ({
    turn: 0,
    startSeq: Math.max(0, params.startSeq),
    seq: Math.max(0, params.startSeq),
    replySeq: 0,
    endSeq: Math.max(0, params.startSeq),
    ts: params.ts > 0 ? params.ts : 0,
    endTs: params.ts > 0 ? params.ts : 0,
    hostTurn: params.hostTurn > 0 ? params.hostTurn : 0,
    triggerKind: params.triggerKind || 'human',
    nonSplittable: Boolean(params.nonSplittable),
    userText: String(params.userText || ''),
    hasVisibleText: false,
    turnEnded: false,
    fullText: '',
    createdFiles: [],
    modifiedFiles: [],
    toolCount: 0,
    subagentDispatches: 0,
  })

  const finalizeActive = (): void => {
    if (!active) return
    if (active.hasVisibleText || active.toolCount > 0) {
      active.turnEnded = true
      segments.push(active)
    }
    active = null
  }

  const ensureActive = (seq: number, ts: number, hostTurn: number): InternalSegment => {
    if (active && active.turnEnded) {
      finalizeActive()
    }
    if (!active) {
      active = createSegment({
        startSeq: seq,
        ts,
        hostTurn: hostTurn || openHostTurn,
        triggerKind: 'human',
        nonSplittable: false,
        userText: '',
      })
    }
    if (seq > 0 && (!active.startSeq || seq < active.startSeq)) active.startSeq = seq
    if (seq > active.endSeq) active.endSeq = seq
    if (!active.ts && ts > 0) active.ts = ts
    if (ts > 0 && ts > active.endTs) active.endTs = ts
    if (hostTurn > 0 && !active.hostTurn) active.hostTurn = hostTurn
    return active
  }

  for (const item of indexed) {
    const { rec, ev, seq } = item
    const evType = String(ev.type || '')
    const data = ev.data && typeof ev.data === 'object' ? (ev.data as Record<string, unknown>) : {}
    const ts = Number(ev.time ?? ev.ts ?? rec.time ?? rec.ts ?? data.ts) || 0
    const explicitTurn = Math.floor(Number(ev.turn ?? data.turn ?? rec.turn) || 0)

    if (pruneTracker.shouldSkip(evType, data)) continue

    if (evType === 'turn/start') {
      if (
        active &&
        (active.turnEnded || (explicitTurn > 0 && active.hostTurn > 0 && explicitTurn !== active.hostTurn))
      ) {
        finalizeActive()
      }
      if (explicitTurn > 0) {
        openHostTurn = explicitTurn
        turnStartSeq = seq
        currentStep = 0
        turnHasProcessEvidence = false
      }
      continue
    }

    if (evType === 'step/start') {
      const stepNum = Number(data.step) || 0
      currentStep = stepNum > 0 ? stepNum : currentStep + 1
      if (explicitTurn > 0) openHostTurn = explicitTurn
      continue
    }

    if (evType === 'agent/inbox/spliced') {
      applyInboxSplice(data, seq)
      continue
    }

    if (isToolResultEvent(evType, data)) {
      const callId = extractToolCallId(data)
      if (callId && settledToolCallIds.has(callId)) continue
      if (callId) settledToolCallIds.add(callId)
      if (openHostTurn > 0) turnHasProcessEvidence = true
      if (active && !active.turnEnded) {
        active.toolCount += 1
        if (seq > active.endSeq) active.endSeq = seq
        if (ts > 0 && ts > active.endTs) active.endTs = ts
      }
      continue
    }

    if (evType === 'user/message') {
      const src = data.source ?? null
      const sourceKind =
        src && typeof src === 'object'
          ? String((src as Record<string, unknown>).kind || (src as Record<string, unknown>).type || '')
          : String(src || '')
      if (SILENT_USER_MESSAGE_KINDS[sourceKind]) continue
      const isNonSplittable = Boolean(NON_SPLITTABLE_TRIGGER_KINDS[sourceKind])
      const isEvaluableTrigger = Boolean(EVALUABLE_TRIGGER_KINDS[sourceKind])
      const isHuman = !sourceKind || sourceKind === 'user'
      if (!isHuman && !isNonSplittable && !isEvaluableTrigger) continue

      const msgId = data.id != null ? String(data.id) : ''
      if (isHuman) {
        const claimedByStep = Boolean(msgId && inbox.claimedNextStep[msgId])
        if (!claimedByStep) turnHasProcessEvidence = false
      } else {
        const claimedByNextTurn = Boolean(msgId && inbox.claimedNextTurn[msgId])
        const claimedByNextStep = Boolean(msgId && inbox.claimedNextStep[msgId])
        const hasInboxClaims = inbox.nextTurnClaimSeq >= 0 || inbox.nextStepClaimSeq >= 0
        const idleSteer = Boolean(
          claimedByNextStep &&
          !inbox.firstClaimedHumanNextStep &&
          currentStep <= 1 &&
          !turnHasProcessEvidence &&
          turnStartSeq > 0 &&
          inbox.nextStepClaimSeq > turnStartSeq &&
          inbox.nextTurnClaimSeq < turnStartSeq,
        )
        const isMidTurn = openHostTurn > 0 && (turnHasProcessEvidence || currentStep > 1)
        const waking = claimedByNextTurn || idleSteer || (!hasInboxClaims && !isMidTurn)
        if (!waking) {
          if (active && !active.turnEnded && seq > active.endSeq) active.endSeq = seq
          if (active && !active.turnEnded && ts > 0 && ts > active.endTs) active.endTs = ts
          continue
        }
        turnHasProcessEvidence = false
      }

      const msgObj =
        data.message && typeof data.message === 'object' ? (data.message as Record<string, unknown>) : null
      const text = extractBlocksText(data.content) || String(data.text || (msgObj && msgObj.text) || '')
      const trigKind = isHuman ? 'human' : sourceKind
      const effectiveHostTurn = explicitTurn || openHostTurn
      const canMergeIntoActive = Boolean(
        active &&
        !active.hasVisibleText &&
        !active.turnEnded &&
        !(effectiveHostTurn > 0 && active.hostTurn > 0 && effectiveHostTurn !== active.hostTurn) &&
        !(ts > 0 && active.endTs > 0 && ts - active.endTs > CONSECUTIVE_USER_MERGE_MAX_GAP_MS),
      )

      if (active && canMergeIntoActive) {
        if (isHuman && active.triggerKind === 'human') {
          active.userText = [active.userText, text].filter(Boolean).join('\n\n')
        } else if (isHuman) {
          active.triggerKind = 'human'
          active.nonSplittable = false
          active.userText = text || active.userText
        } else {
          active.triggerKind = trigKind
          active.nonSplittable = isNonSplittable
          active.userText = [active.userText, text].filter(Boolean).join('\n\n')
        }
        if (seq > active.endSeq) active.endSeq = seq
        if (!active.ts && ts > 0) active.ts = ts
        if (ts > 0 && ts > active.endTs) active.endTs = ts
      } else {
        finalizeActive()
        active = createSegment({
          startSeq: seq,
          ts,
          hostTurn: effectiveHostTurn,
          triggerKind: trigKind,
          nonSplittable: isNonSplittable,
          userText: text,
        })
      }
      continue
    }

    if (evType === 'tool/call') {
      if (openHostTurn > 0) turnHasProcessEvidence = true
      const entry = ensureActive(seq, ts, explicitTurn)
      entry.toolCount += 1
      const toolName = String(data.name || data.toolName || '').toLowerCase()
      const args = parseArgsSafe(data.arguments ?? data.input)
      recordToolFileMutation(entry, toolName, args)
      continue
    }

    const dataMsg =
      data.message && typeof data.message === 'object' ? (data.message as Record<string, unknown>) : null
    if (evType === 'assistant/message' || (dataMsg && dataMsg.role === 'assistant')) {
      if (openHostTurn > 0) turnHasProcessEvidence = true
      const entry = ensureActive(seq, ts, explicitTurn)
      if (explicitTurn > 0) entry.hostTurn = explicitTurn
      const msg = dataMsg || data
      const parts = Array.isArray(msg.content) ? msg.content : []
      const textChunks: string[] = []
      for (const rawPart of parts) {
        if (!rawPart || typeof rawPart !== 'object') continue
        const part = rawPart as Record<string, unknown>
        if (part.type === 'text' && typeof part.text === 'string') {
          textChunks.push(part.text)
        } else if (part.type === 'tool-call' || part.type === 'tool_use') {
          entry.toolCount += 1
          const toolName = String(part.name || part.toolName || '').toLowerCase()
          const args = parseArgsSafe(part.arguments ?? part.input)
          recordToolFileMutation(entry, toolName, args)
        }
      }
      const joined =
        textChunks.length > 0 ? textChunks.join('\n\n') : typeof msg.text === 'string' ? msg.text : ''
      if (joined.trim()) {
        entry.fullText = (entry.fullText ? entry.fullText + '\n\n' : '') + joined
        entry.hasVisibleText = true
        if (seq > entry.replySeq) entry.replySeq = seq
      }
      continue
    }

    if (evType === 'turn/end') {
      openHostTurn = 0
      turnStartSeq = 0
      currentStep = 0
      turnHasProcessEvidence = false
      const reason =
        data.reason && typeof data.reason === 'object' ? (data.reason as Record<string, unknown>) : null
      const reasonKind = reason ? String(reason.kind || '').toLowerCase() : ''
      if (active) {
        if (ABNORMAL_TURN_END_KINDS[reasonKind]) {
          if (seq > active.endSeq) active.endSeq = seq
          if (
            ts > 0 &&
            ts > active.endTs &&
            (!active.endTs || ts - active.endTs <= CANCEL_END_TS_MAX_GAP_MS)
          ) {
            active.endTs = ts
          }
        }
        active.turnEnded = true
      }
    }
  }

  if (active) {
    if (active.hasVisibleText || (active.turnEnded && active.toolCount > 0)) {
      segments.push(active)
    } else if (includeInFlight && !active.turnEnded && (active.userText.trim() || active.toolCount > 0)) {
      segments.push(active)
    }
  }

  return segments.map((entry, idx) => {
    const startSeq = entry.startSeq || entry.replySeq || entry.endSeq || 0
    const replySeq = entry.replySeq || entry.endSeq || startSeq
    const endSeq = Math.max(entry.endSeq || 0, replySeq, startSeq)
    const startTs = Number(entry.ts) || 0
    const endTs = Math.max(Number(entry.endTs) || 0, startTs)
    const mergedFiles = Array.from(new Set([...entry.createdFiles, ...entry.modifiedFiles])).slice(
      0,
      MAX_FILES_PER_TURN,
    )
    return {
      turn: idx + 1,
      startSeq,
      seq: replySeq,
      endSeq,
      ts: startTs,
      endTs,
      hostTurn: entry.hostTurn,
      triggerKind: entry.triggerKind,
      nonSplittable: entry.nonSplittable,
      userText: entry.userText,
      fullText: entry.fullText,
      createdFiles: entry.createdFiles,
      modifiedFiles: entry.modifiedFiles,
      files: mergedFiles,
      fileCount: mergedFiles.length,
      isInFlight: !entry.hasVisibleText && !entry.turnEnded,
      subagentDispatches: entry.subagentDispatches,
    }
  })
}
