/**
 * Shared TypeScript contracts for `dsh-session-cal` (Host + Client + Tests).
 * Pure Stage 0 (zero-Token) data model — no LLM phases, no turn LLM summaries.
 */

export type WsSwatchKey =
  | 'teal'
  | 'ochre'
  | 'indigo'
  | 'terracotta'
  | 'moss'
  | 'plum'
  | 'umber'
  | 'steel'
  | 'coral'
  | 'jade'
  | 'cyan'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'olive'
  | 'slate'

export type WsCustomHexColor = `#${string}`
export type WsColorValue = WsSwatchKey | WsCustomHexColor
export type ThemeMode = 'dark' | 'light'

export type ScheduleSpan = 'day' | '3day' | 'week'
export type ScheduleLayoutMode = 'vertical' | 'transposed'
export type BlockLabelMode = 'session' | 'workspace'
export type SideTab = 'agenda' | 'filter'
export type AgendaGranularity = 'block' | 'message'
export type WsSortKey = 'updatedAt' | 'createdAt' | 'name'
export type WsSortDir = 'asc' | 'desc'
export type LocaleId = 'zh' | 'en'
export type GapMinutes = 15 | 30 | 60
export type KnownTriggerKind =
  | 'human'
  | 'cron'
  | 'schedule'
  | 'webhook'
  | 'subagent-settled'
  | 'tool-jobs'
  | 'goal'
  | 'agent-message'
  | 'system'
export type TriggerKind = KnownTriggerKind | (string & {})

export interface ExtractedTurn {
  turn: number
  startSeq: number
  seq: number
  endSeq: number
  ts: number
  endTs: number
  hostTurn: number
  triggerKind: TriggerKind
  nonSplittable: boolean
  userText: string
  fullText: string
  createdFiles: string[]
  modifiedFiles: string[]
  files: string[]
  fileCount: number
  isInFlight: boolean
  subagentDispatches: number
}

export interface IndexedTurnRow {
  sessionId: string
  seq: number
  startSeq: number
  endSeq: number
  turn: number
  startTs: number
  endTs: number
  triggerKind: TriggerKind
  userPreview: string
  replyPreview: string
  fileCount: number
  files: string[]
  isInFlight: boolean
}

export interface ScheduleSessionMeta {
  sessionId: string
  workspaceKey: string
  asOfSeq: number
  turnCount: number
  minTs: number
  maxTs: number
  openingPrompt: string
  hasInFlight: boolean
  schemaVersion: number
  updatedAt: number
}

/** One visible user-message (or labeled scheduled trigger) row inside a time block. */
export interface FoldedMessageSegment {
  /** 1-based ordinal inside the block (`#1`, `#2`, ...). */
  index: number
  turn: number
  endTurn: number
  turnSpan: number
  seq: number
  startSeq: number
  endSeq: number
  startTs: number
  endTs: number
  startMin: number
  endMin: number
  triggerKind: TriggerKind
  isScheduled: boolean
  isFallback: boolean
  userPreview: string
  replyPreview: string
  foldedCount: number
  foldedKinds: string[]
  files: string[]
  fileCount: number
  isInFlight: boolean
}

export interface ForkInfo {
  parentSessionId: string
  isSidechat: boolean
}

export interface ScheduleBlock {
  id: string
  groupKey: string
  sessionId: string
  sessionTitle: string
  workspaceId: string
  workspaceName: string
  workspacePath: string
  date: string
  startTs: number
  endTs: number
  startMin: number
  endMin: number
  durationMin: number
  partIdx: number
  partTotal: number
  startSeq: number
  endSeq: number
  firstSeq: number
  firstTurn: number
  turnCount: number
  title: string
  snippet: string
  messages: FoldedMessageSegment[]
  messageCount: number
  foldedWakeupCount: number
  files: string[]
  fileCount: number
  isLive: boolean
  archived: boolean
  isSidechat: boolean
  isSubagent: boolean
  isInternal: boolean
  sharedForkCount: number
  forkInfo: ForkInfo | null
}

export interface PackedScheduleBlock extends ScheduleBlock {
  col: number
  totalCols: number
}

export interface ScheduleWorkspaceInfo {
  id: string
  name: string
  path: string
  createdAt: number
  updatedAt: number
  isInternal: boolean
  defaultSwatch: WsSwatchKey
}

export interface ScheduleMonthPip {
  workspaceId: string
  swatch: WsSwatchKey
}

export interface ScheduleResponse {
  ok: boolean
  available: boolean
  partial: boolean
  syncedCount: number
  totalCandidates: number
  revision: number
  workspaces: ScheduleWorkspaceInfo[]
  blocks: ScheduleBlock[]
  monthPips: Record<string, ScheduleMonthPip[]>
  hideInternalByDefault?: boolean
  error?: string
}

export interface ScheduleDetailTurn {
  index: number
  turn: number
  endTurn: number
  turnSpan: number
  seq: number
  startSeq: number
  endSeq: number
  ts: number
  endTs: number
  triggerKind: TriggerKind
  isScheduled: boolean
  isFallback: boolean
  userText: string
  replyPreview: string
  files: string[]
  fileCount: number
  foldedCount: number
  foldedKinds: string[]
  isInFlight: boolean
}

export interface ScheduleDetailResponse {
  ok: boolean
  error?: string
  session?: {
    id: string
    title: string
    workspaceId: string
    workspaceName: string
    workspacePath: string
    archived: boolean
    isLive: boolean
    isSidechat: boolean
    isSubagent: boolean
    isInternal: boolean
    forkInfo: ForkInfo | null
  }
  block?: {
    startSeq: number
    endSeq: number
    turnCount: number
    messageCount: number
    foldedWakeupCount: number
  }
  turns?: ScheduleDetailTurn[]
  files?: string[]
}

export interface SessionCalSettings {
  hiddenWorkspaceIds: string[]
  hiddenPathPrefixes: string[]
  hiddenTitleKeywords: string[]
  hideInternalByDefault: boolean
}

export interface KnownWorkspaceSettingEntry {
  id: string
  name: string
  path: string
  isInternal: boolean
  hiddenById: boolean
  hiddenByPrefix: boolean
}

export interface CacheStats {
  dbPath: string
  dbBytes: number
  sessionCount: number
  turnCount: number
  updatedAt: number
}

export interface SettingsResponse {
  ok: boolean
  settings: SessionCalSettings
  knownWorkspaces: KnownWorkspaceSettingEntry[]
  cacheStats: CacheStats
  error?: string
}

export interface ScheduleUiState {
  span: ScheduleSpan
  layoutMode: ScheduleLayoutMode
  transposedTableWidth: number
  /** Week-view hidden JS weekdays (`0=Sun..6=Sat`), max 6 entries (always >=1 visible day). */
  hiddenWeekdays: number[]
  gapMinutes: GapMinutes
  showNight: boolean
  includeArchived: boolean
  hideShortBlocks: boolean
  showMessageBadge: boolean
  hideWeekMsgTime: boolean
  /** Preferred default text in block/agenda colored header slots (`'session'` swaps to workspace on hover). */
  blockLabelMode: BlockLabelMode
  includeSidechat: boolean
  includeSubagent: boolean
  /** `null` follows Host `settings.hideInternalByDefault`; explicit `true`/`false` overrides it. */
  includeInternal: boolean | null
  sideCollapsed: boolean | null
  sideTab: SideTab
  agendaGranularity: AgendaGranularity
  wsSectionCollapsed: boolean
  wsSortKey: WsSortKey
  wsSortDir: WsSortDir
  wsShowAll: boolean
  wsColorMap: Record<string, WsColorValue>
  hiddenWorkspaceIds: string[]
}

export interface DurationStats {
  netMinutes: number
  rawMinutes: number
  overlapMinutes: number
}

export interface ScheduleQueryParams {
  rangeStartMs: number
  rangeEndMs: number
  monthStartMs: number
  monthEndMs: number
  visibleStartMs?: number
  visibleEndMs?: number
  tzOffsetMin: number
  gapMinutes: GapMinutes
  includeArchived: boolean
  hideShortBlocks: boolean
  includeSidechat: boolean
  includeSubagent: boolean
  includeInternal?: boolean | null
  budgetMs?: number
}

export interface ScheduleDetailParams {
  sessionId: string
  startSeq?: number
  endSeq?: number
}

export type RpcAction =
  | 'schedule'
  | 'scheduleDetail'
  | 'sessionArchive'
  | 'sessionUnarchive'
  | 'settingsGet'
  | 'settingsSave'
  | 'cacheStats'
  | 'cacheReset'
  | 'openPath'
