// src/host/index.ts
import fs2 from "node:fs";
import os from "node:os";
import path6 from "node:path";

// src/host/host-compat.ts
function normalizeSessionOrigin(raw) {
  if (raw === "subagent" || raw === "side" || raw === "rewind") return raw;
  if (typeof raw === "string") {
    const clean = raw.trim().toLowerCase();
    if (clean === "subagent" || clean === "side" || clean === "rewind") return clean;
  }
  if (raw && typeof raw === "object") {
    const obj = raw;
    const kind = String(obj.kind || obj.type || "").trim().toLowerCase();
    if (kind === "subagent" || kind === "side" || kind === "rewind") return kind;
  }
  return null;
}
function buildSessionAddress(sessionId, parentSessionId, origin, isSubagentFlag) {
  const sid = String(sessionId || "").trim();
  const pid = typeof parentSessionId === "string" ? parentSessionId.trim() : "";
  const normOrigin = normalizeSessionOrigin(origin);
  const isSubagent = normOrigin === "subagent" || isSubagentFlag === true;
  if (isSubagent && pid && sid) {
    return {
      kind: "subagent",
      parentSessionId: pid,
      childSessionId: sid,
      mode: "unknown"
    };
  }
  return { kind: "session", sessionId: sid };
}
function hostGet(ctx, name) {
  if (!ctx || typeof ctx.get !== "function") return null;
  try {
    return ctx.get(name) || null;
  } catch {
    return null;
  }
}
function isValidLocalOpenPath(rawPath) {
  const clean = String(rawPath || "").trim();
  if (!clean) return false;
  if (/[\u0000-\u001f\u007f]/.test(clean)) return false;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(clean)) return false;
  if (/^[a-zA-Z]:[\\/]/.test(clean)) return true;
  if (/^\\\\[^\\/]+[\\/][^\\/]+/.test(clean)) return true;
  if (clean.startsWith("/")) return true;
  return false;
}
async function openPathViaHost(ctx, targetPath, sessionId = "") {
  const clean = String(targetPath || "").trim();
  if (!clean) return { ok: false, error: "Path is empty" };
  if (!isValidLocalOpenPath(clean)) {
    return { ok: false, error: "Invalid or non-absolute local file path" };
  }
  const desktopFiles = hostGet(ctx, "desktopFiles");
  let firstErr = "";
  if (desktopFiles && typeof desktopFiles.open === "function") {
    try {
      const controller = new AbortController();
      await desktopFiles.open({ path: clean }, controller.signal);
      return { ok: true, via: "desktopFiles.open" };
    } catch (err) {
      firstErr = String(err?.message || err || "");
    }
  }
  const sc = hostGet(ctx, "sessionController");
  if (sc && typeof sc.openWorkspacePath === "function") {
    try {
      const controller = new AbortController();
      await sc.openWorkspacePath({ sessionId: sessionId || void 0, path: clean }, controller.signal);
      return { ok: true, via: "sessionController.openWorkspacePath" };
    } catch (err) {
      return { ok: false, error: String(err?.message || err || firstErr || "Failed to open path") };
    }
  }
  return { ok: false, error: firstErr || "Host desktopFiles / sessionController open API unavailable" };
}
function authorizeHostRequest(ctx, req, peer) {
  if (peer !== void 0) {
    if (!peer || typeof peer !== "object") {
      return { allowed: false, status: 403, reason: "Owner permission required" };
    }
    const p = peer;
    if ("principal" in p) {
      const principal = p.principal && typeof p.principal === "object" ? p.principal : null;
      if (principal && principal.kind === "owner") {
        return { allowed: true, status: 200, reason: "" };
      }
      return { allowed: false, status: 403, reason: "Owner principal required" };
    }
    if (p.isOwner === true) {
      return { allowed: true, status: 200, reason: "" };
    }
    if (p.role === "owner" || p.role === "local") {
      return { allowed: true, status: 200, reason: "" };
    }
    return { allowed: false, status: 403, reason: "Owner permission required" };
  }
  const conn = hostGet(ctx, "connection");
  if (conn && typeof conn.requestRejection === "function") {
    try {
      const headers = req && typeof req === "object" ? req.headers : void 0;
      const rejection = conn.requestRejection({ headers });
      if (rejection) {
        const rejObj = typeof rejection === "object" ? rejection : null;
        const status = typeof rejection === "number" ? rejection : Number(rejObj?.status) || 403;
        const reason = String(rejObj?.message || rejObj?.reason || rejection || "Forbidden");
        return { allowed: false, status, reason };
      }
      return { allowed: true, status: 200, reason: "" };
    } catch {
      return { allowed: false, status: 403, reason: "Authorization check failed" };
    }
  }
  return { allowed: false, status: 403, reason: "Host authorization service unavailable" };
}

// src/host/http-routes.ts
var RPC_ROUTE_PATH = "/api/session-cal/rpc";
var MAX_BODY_BYTES = 256 * 1024;
var VALID_RPC_ACTIONS = /* @__PURE__ */ new Set([
  "schedule",
  "scheduleDetail",
  "sessionArchive",
  "sessionUnarchive",
  "settingsGet",
  "settingsSave",
  "cacheStats",
  "cacheReset",
  "openPath"
]);
function sendJson(res, status, body, extraHeaders) {
  if (res.writableEnded) return;
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(payload);
}
async function readJsonBody(req) {
  const chunks = [];
  let total = 0;
  let overflow = false;
  for await (const raw of req) {
    const buf = Buffer.isBuffer(raw) ? raw : Buffer.from(raw);
    total += buf.length;
    if (total > MAX_BODY_BYTES) {
      overflow = true;
      if (typeof req.resume === "function") req.resume();
      break;
    }
    chunks.push(buf);
  }
  if (overflow) {
    throw Object.assign(new Error("Request body exceeds 256 KB limit"), { status: 413 });
  }
  const text = Buffer.concat(chunks).toString("utf8").trim();
  if (!text) return {};
  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw Object.assign(new Error("JSON body must be an object"), { status: 400 });
    }
    return parsed;
  } catch (err) {
    if (err?.status) throw err;
    throw Object.assign(new Error("Invalid JSON payload"), { status: 400 });
  }
}
function createHttpRoutes(options) {
  const onLog = typeof options.onLog === "function" ? options.onLog : () => {
  };
  async function routeHandler(ctx, req, res, peer) {
    if (String(req.method || "").toUpperCase() !== "POST") {
      sendJson(res, 405, { ok: false, error: "Method Not Allowed" });
      return;
    }
    const auth = authorizeHostRequest(ctx, req, peer);
    if (!auth.allowed) {
      sendJson(res, auth.status || 403, { ok: false, error: auth.reason || "Forbidden" });
      return;
    }
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      const status = Number(err?.status) || 400;
      sendJson(
        res,
        status,
        { ok: false, error: String(err?.message || "Bad Request") },
        status === 413 ? { Connection: "close" } : void 0
      );
      return;
    }
    const action = String(body.action || "").trim();
    if (!VALID_RPC_ACTIONS.has(action)) {
      sendJson(res, 400, { ok: false, error: `Unknown RPC action: ${action || "(empty)"}` });
      return;
    }
    const payload = body.payload && typeof body.payload === "object" && !Array.isArray(body.payload) ? body.payload : {};
    try {
      const result = await options.handle(action, payload);
      sendJson(res, 200, result);
    } catch (err) {
      const msg = String(err?.message || err || "Internal error");
      onLog({ event: "rpc-error", action, message: msg.slice(0, 200) });
      sendJson(res, 500, { ok: false, error: msg });
    }
  }
  function register(ctx) {
    const webServer = hostGet(ctx, "webServer");
    if (!webServer || typeof webServer.register !== "function") {
      onLog({ event: "webserver-missing" });
      return () => {
      };
    }
    const dispose = webServer.register({
      kind: "exact",
      auth: "required",
      path: RPC_ROUTE_PATH,
      handler: (req, res, peer) => routeHandler(ctx, req, res, peer)
    });
    return typeof dispose === "function" ? dispose : () => {
    };
  }
  return { register, routeHandler };
}

// src/host/schedule-service.ts
import path5 from "node:path";

// src/shared/ai-events.ts
var SILENT_USER_MESSAGE_KINDS = Object.freeze({
  "runtime-context": true,
  "repeat-tool-reminder": true,
  "goal-continuation": true,
  "background-command-completed": true,
  "team-member-completed": true,
  "session-compaction": true,
  "system-reminder": true
});
var NON_SPLITTABLE_TRIGGER_KINDS = Object.freeze({
  "subagent-settled": true,
  "tool-jobs": true,
  goal: true
});
var EVALUABLE_TRIGGER_KINDS = Object.freeze({
  "agent-message": true,
  cron: true,
  schedule: true,
  webhook: true
});
var SILENT_WAKEUP_FOLD_KINDS = Object.freeze({
  "subagent-settled": true,
  "tool-jobs": true,
  goal: true,
  "agent-message": true
});
var LABELED_SCHEDULE_TRIGGER_KINDS = Object.freeze({
  cron: true,
  schedule: true,
  webhook: true
});
function isSilentWakeupKind(triggerKind) {
  const k = String(triggerKind || "").trim().toLowerCase();
  return Boolean(k && Object.prototype.hasOwnProperty.call(SILENT_WAKEUP_FOLD_KINDS, k));
}
function isLabeledScheduleKind(triggerKind) {
  const k = String(triggerKind || "").trim().toLowerCase();
  return Boolean(k && Object.prototype.hasOwnProperty.call(LABELED_SCHEDULE_TRIGGER_KINDS, k));
}
function isToolResultEvent(evType, data) {
  if (evType === "tool/result") return true;
  const msg = data && data.message && typeof data.message === "object" ? data.message : null;
  if (msg && msg.role === "tool") return true;
  return false;
}
function extractToolCallId(data) {
  if (!data) return "";
  const msg = data.message && typeof data.message === "object" ? data.message : null;
  const src = msg && msg.source && typeof msg.source === "object" ? msg.source : null;
  return String(
    msg && (msg.toolCallId || src && src.callId) || data.callId || data.toolCallId || ""
  ).trim();
}
function parseArgsSafe(raw) {
  if (!raw) return {};
  if (typeof raw === "object" && !Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      return {};
    }
  }
  return {};
}
function createCompactionPruneTracker() {
  let prunedCallIds = /* @__PURE__ */ new Set();
  let pendingPruneCount = 0;
  return {
    shouldSkip(evType, data) {
      const d = data && typeof data === "object" ? data : {};
      if (evType === "compaction/prune") {
        const ids = Array.isArray(d.toolCallIds) ? d.toolCallIds : Array.isArray(d.prunedToolCallIds) ? d.prunedToolCallIds : Array.isArray(d.callIds) ? d.callIds : null;
        if (ids && ids.length > 0) {
          for (const rawId of ids) {
            const id = String(rawId || "").trim();
            if (id) prunedCallIds.add(id);
          }
        } else {
          const cnt = Math.max(0, Math.floor(Number(d.prunedCount ?? d.count ?? 0) || 0));
          if (cnt > 0) pendingPruneCount += cnt;
        }
        return true;
      }
      if (isToolResultEvent(evType, d)) {
        const msg = d.message && typeof d.message === "object" ? d.message : null;
        const callId = extractToolCallId(d);
        if (callId && prunedCallIds.has(callId)) {
          prunedCallIds.delete(callId);
          return true;
        }
        if (d.pruned === true || msg && msg.pruned === true) {
          if (pendingPruneCount > 0) pendingPruneCount -= 1;
          return true;
        }
        if (pendingPruneCount > 0 && prunedCallIds.size === 0) {
          pendingPruneCount -= 1;
          return true;
        }
      } else if (evType === "user/message" || evType === "assistant/message" || evType === "turn/start") {
        pendingPruneCount = 0;
        if (prunedCallIds.size > 512) prunedCallIds = /* @__PURE__ */ new Set();
      }
      return false;
    }
  };
}

// src/shared/schedule-engine.ts
var SCHEDULE_WS_SWATCH_KEYS = Object.freeze([
  "teal",
  "ochre",
  "indigo",
  "terracotta",
  "moss",
  "plum",
  "umber",
  "steel",
  "coral",
  "jade",
  "cyan",
  "violet",
  "amber",
  "rose",
  "olive",
  "slate"
]);
var DEFAULT_GAP_MINUTES = 30;
var VALID_GAP_MINUTES = Object.freeze([15, 30, 60]);
var FORK_CREATED_GRACE_MS = 2e3;
var DEFAULT_SINGLE_TURN_DURATION_MS = 6e4;
var MS_PER_MINUTE = 6e4;
var MS_PER_DAY = 864e5;
var MAX_BLOCK_FILES = 24;
var MAX_TITLE_CHARS = 72;
var MAX_SNIPPET_CHARS = 140;
function clampGapMinutes(raw) {
  const n = Math.floor(Number(raw) || 0);
  if (n === 15 || n === 30 || n === 60) return n;
  return DEFAULT_GAP_MINUTES;
}
function defaultSwatchForWorkspaceKey(key) {
  const s = String(key || "").trim().toLowerCase();
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const idx = (h >>> 0) % SCHEDULE_WS_SWATCH_KEYS.length;
  return SCHEDULE_WS_SWATCH_KEYS[idx];
}
function assignCollisionFreeSwatches(workspaces) {
  const out = /* @__PURE__ */ new Map();
  if (!Array.isArray(workspaces) || workspaces.length === 0) return out;
  const sorted = workspaces.filter((w) => Boolean(w && w.id)).slice().sort((a, b) => {
    const aTs = Number.isFinite(Number(a.createdAt)) && Number(a.createdAt) > 0 ? Number(a.createdAt) : Number.POSITIVE_INFINITY;
    const bTs = Number.isFinite(Number(b.createdAt)) && Number(b.createdAt) > 0 ? Number(b.createdAt) : Number.POSITIVE_INFINITY;
    if (aTs !== bTs) return aTs - bTs;
    const aKey = String(a.path || a.id).trim().toLowerCase();
    const bKey = String(b.path || b.id).trim().toLowerCase();
    if (aKey !== bKey) return aKey < bKey ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
  for (let i = 0; i < sorted.length; i += 1) {
    out.set(sorted[i].id, SCHEDULE_WS_SWATCH_KEYS[i % SCHEDULE_WS_SWATCH_KEYS.length]);
  }
  return out;
}
function oneLineTrim(text, maxChars) {
  const clean = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const chars = Array.from(clean);
  if (chars.length <= maxChars) return clean;
  return chars.slice(0, Math.max(1, maxChars - 1)).join("") + "\u2026";
}
function resolveTzOffsetMin(tzOffsetMin) {
  if (typeof tzOffsetMin === "number" && Number.isFinite(tzOffsetMin)) {
    return Math.max(-840, Math.min(840, Math.round(tzOffsetMin)));
  }
  return (/* @__PURE__ */ new Date()).getTimezoneOffset();
}
function toLocalIsoDate(tsMs, tzOffsetMin) {
  const off = resolveTzOffsetMin(tzOffsetMin);
  const shifted = new Date(tsMs - off * MS_PER_MINUTE);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(shifted.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function startOfLocalDayMs(tsMs, tzOffsetMin) {
  const off = resolveTzOffsetMin(tzOffsetMin);
  const shifted = new Date(tsMs - off * MS_PER_MINUTE);
  const utcDayStart = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate());
  return utcDayStart + off * MS_PER_MINUTE;
}
function splitOvernightTurn(startTs, endTs, tzOffsetMin) {
  const s = Math.max(0, Math.floor(Number(startTs) || 0));
  const eRaw = Math.max(s, Math.floor(Number(endTs) || s));
  const e = eRaw > s ? eRaw : s + DEFAULT_SINGLE_TURN_DURATION_MS;
  if (s <= 0) return [];
  const off = resolveTzOffsetMin(tzOffsetMin);
  const slices = [];
  let cursor = s;
  let guard = 0;
  while (cursor < e && guard < 16) {
    guard += 1;
    const dayStart = startOfLocalDayMs(cursor, off);
    const nextDayStart = dayStart + MS_PER_DAY;
    const segEnd = Math.min(e, nextDayStart);
    const date = toLocalIsoDate(cursor, off);
    const startMin = Math.max(0, Math.min(1440, Math.floor((cursor - dayStart) / MS_PER_MINUTE)));
    const rawEndMin = (segEnd - dayStart) / MS_PER_MINUTE;
    const endMin = Math.max(startMin + 1, Math.min(1440, Math.ceil(rawEndMin)));
    slices.push({ date, startTs: cursor, endTs: segEnd, startMin, endMin });
    cursor = segEnd;
  }
  const total = slices.length;
  return slices.map((sl, i) => ({
    date: sl.date,
    startTs: sl.startTs,
    endTs: sl.endTs,
    startMin: sl.startMin,
    endMin: sl.endMin,
    partIdx: i + 1,
    partTotal: total
  }));
}
function getTurnStartTs(t) {
  return Math.max(0, Math.floor(Number(t.startTs ?? t.ts) || 0));
}
function getTurnEndTs(t) {
  const s = getTurnStartTs(t);
  const e = Math.max(s, Math.floor(Number(t.endTs ?? s) || s));
  return e > s ? e : s + DEFAULT_SINGLE_TURN_DURATION_MS;
}
function turnDedupFingerprint(turn) {
  if (!turn || typeof turn !== "object") return "";
  const startTs = getTurnStartTs(turn);
  if (startTs <= 0) return "";
  const u = oneLineTrim(turn.userPreview ?? turn.userText ?? "", 64).toLowerCase();
  const r = oneLineTrim(turn.replyPreview ?? turn.fullText ?? "", 64).toLowerCase();
  return `${startTs}|${u}|${r}`;
}
function analyzeCrossSessionTurnOwnership(sessionEntries) {
  const list = Array.isArray(sessionEntries) ? sessionEntries : [];
  const metaBySid = /* @__PURE__ */ new Map();
  const claimantsByFp = /* @__PURE__ */ new Map();
  for (const entry of list) {
    if (!entry || !entry.sessionId) continue;
    const sid = String(entry.sessionId);
    const turns = Array.isArray(entry.turns) ? entry.turns : [];
    const tc = Math.max(turns.length, Math.floor(Number(entry.turnCount) || 0));
    const upd = Math.max(0, Math.floor(Number(entry.updatedAt) || 0));
    metaBySid.set(sid, { sid, turnCount: tc, updatedAt: upd });
    for (const t of turns) {
      const fp = turnDedupFingerprint(t);
      if (!fp) continue;
      let set = claimantsByFp.get(fp);
      if (!set) {
        set = /* @__PURE__ */ new Set();
        claimantsByFp.set(fp, set);
      }
      set.add(sid);
    }
  }
  const ownerByFp = /* @__PURE__ */ new Map();
  const sharedCountByFp = /* @__PURE__ */ new Map();
  for (const [fp, sids] of claimantsByFp.entries()) {
    const arr = Array.from(sids);
    sharedCountByFp.set(fp, arr.length);
    if (arr.length === 1) {
      ownerByFp.set(fp, arr[0]);
      continue;
    }
    arr.sort((a, b) => {
      const ma = metaBySid.get(a) || { sid: a, turnCount: 0, updatedAt: 0 };
      const mb = metaBySid.get(b) || { sid: b, turnCount: 0, updatedAt: 0 };
      if (mb.turnCount !== ma.turnCount) return mb.turnCount - ma.turnCount;
      if (mb.updatedAt !== ma.updatedAt) return mb.updatedAt - ma.updatedAt;
      return a.localeCompare(b);
    });
    ownerByFp.set(fp, arr[0]);
  }
  return { ownerByFp, sharedCountByFp };
}
function filterForkInheritedTurns(turns, options = {}) {
  const list = Array.isArray(turns) ? turns : [];
  if (list.length === 0) return { turns: [], sharedForkCount: 0 };
  const sid = String(options.sessionId || "");
  const ownerByFp = options.ownerByFp || null;
  const sharedCountByFp = options.sharedCountByFp || null;
  const forkInfo = options.forkInfo || null;
  let maxSharedPeers = 0;
  const out = [];
  for (const t of list) {
    const fp = turnDedupFingerprint(t);
    if (fp && ownerByFp && sid) {
      const owner = ownerByFp.get(fp);
      if (owner && owner !== sid) continue;
      const shared = sharedCountByFp ? (sharedCountByFp.get(fp) || 1) - 1 : 0;
      if (shared > maxSharedPeers) maxSharedPeers = shared;
    } else if (forkInfo && forkInfo.parentSessionId) {
      const cutSeq = Number(forkInfo.forkAtSeq);
      const seq = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0));
      if (Number.isFinite(cutSeq) && cutSeq > 0 && seq > 0 && seq <= cutSeq) {
        continue;
      }
      const createdAt = Number(forkInfo.createdAt) || 0;
      const startTs = getTurnStartTs(t);
      if (createdAt > 0 && startTs > 0 && startTs < createdAt - FORK_CREATED_GRACE_MS) {
        continue;
      }
    }
    out.push(t);
  }
  return { turns: out, sharedForkCount: maxSharedPeers };
}
function splitTurnsBySilentGap(turns, gapMinutes = DEFAULT_GAP_MINUTES) {
  const list = Array.isArray(turns) ? turns.filter((t) => t && getTurnStartTs(t) > 0) : [];
  if (list.length === 0) return [];
  const sorted = list.slice().sort(
    (a, b) => getTurnStartTs(a) - getTurnStartTs(b) || (Number(a.startSeq ?? a.seq) || 0) - (Number(b.startSeq ?? b.seq) || 0)
  );
  const gapMs = clampGapMinutes(gapMinutes) * MS_PER_MINUTE;
  const groups = [];
  let current = [sorted[0]];
  let currentEnd = getTurnEndTs(sorted[0]);
  for (let i = 1; i < sorted.length; i += 1) {
    const t = sorted[i];
    const s = getTurnStartTs(t);
    const e = getTurnEndTs(t);
    if (s - currentEnd > gapMs) {
      groups.push(current);
      current = [t];
      currentEnd = e;
    } else {
      current.push(t);
      if (e > currentEnd) currentEnd = e;
    }
  }
  groups.push(current);
  return groups;
}
function foldSystemWakeupTurns(turns, options = {}) {
  const list = Array.isArray(turns) ? turns : [];
  if (list.length === 0) return [];
  const tzOff = resolveTzOffsetMin(options.tzOffsetMin);
  const maxUserChars = Math.max(16, Math.floor(Number(options.maxUserChars) || MAX_TITLE_CHARS * 2));
  const maxReplyChars = Math.max(16, Math.floor(Number(options.maxReplyChars) || MAX_SNIPPET_CHARS));
  const sessionTitle = oneLineTrim(options.sessionTitle || "", Math.max(MAX_TITLE_CHARS, maxUserChars));
  const out = [];
  let pendingLeadingWakeups = [];
  const mergeFiles = (target, incoming) => {
    if (!Array.isArray(incoming)) return;
    for (const f of incoming) {
      const clean = String(f || "").trim();
      if (!clean || target.includes(clean)) continue;
      target.push(clean);
      if (target.length >= MAX_BLOCK_FILES) break;
    }
  };
  const foldInto = (seg, wake) => {
    const kind = String(wake.triggerKind || "system").trim() || "system";
    const ws = getTurnStartTs(wake);
    const we = getTurnEndTs(wake);
    const wStartSeq = Math.max(0, Math.floor(Number(wake.startSeq ?? wake.seq) || 0));
    const wEndSeq = Math.max(wStartSeq, Math.floor(Number(wake.endSeq ?? wake.seq) || 0));
    const wTurn = Math.max(1, Math.floor(Number(wake.turn) || seg.endTurn));
    if (ws > 0 && (seg.startTs === 0 || ws < seg.startTs)) seg.startTs = ws;
    if (we > seg.endTs) seg.endTs = we;
    if (wStartSeq > 0 && (seg.startSeq === 0 || wStartSeq < seg.startSeq)) seg.startSeq = wStartSeq;
    if (wEndSeq > seg.endSeq) seg.endSeq = wEndSeq;
    if (wTurn > seg.endTurn) seg.endTurn = wTurn;
    seg.turnSpan += 1;
    seg.foldedCount += 1;
    if (!seg.foldedKinds.includes(kind)) seg.foldedKinds.push(kind);
    mergeFiles(seg.files, wake.files);
    const wakeReply = oneLineTrim(wake.replyPreview ?? wake.fullText ?? "", maxReplyChars);
    if (wakeReply) seg.replyPreview = wakeReply;
    if (wake.isInFlight) seg.isInFlight = true;
  };
  for (let i = 0; i < list.length; i += 1) {
    const t = list[i];
    const rawKind = String(t.triggerKind || "human").trim().toLowerCase() || "human";
    const userRaw = oneLineTrim(t.userPreview ?? t.userText ?? "", maxUserChars);
    const replyRaw = oneLineTrim(t.replyPreview ?? t.fullText ?? "", maxReplyChars);
    const isSilent = isSilentWakeupKind(rawKind);
    const isScheduled = isLabeledScheduleKind(rawKind);
    if (isSilent) {
      if (out.length > 0) {
        foldInto(out[out.length - 1], t);
      } else {
        pendingLeadingWakeups.push(t);
      }
      continue;
    }
    const startTs = getTurnStartTs(t);
    const endTs = getTurnEndTs(t);
    const startSeq = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0));
    const seq = Math.max(startSeq, Math.floor(Number(t.seq ?? startSeq) || 0));
    const endSeq = Math.max(seq, Math.floor(Number(t.endSeq ?? seq) || 0));
    const turnNum = Math.max(1, Math.floor(Number(t.turn) || i + 1));
    const seg = {
      turn: turnNum,
      endTurn: turnNum,
      turnSpan: 1,
      seq,
      startSeq,
      endSeq,
      startTs,
      endTs,
      triggerKind: isScheduled ? rawKind : "human",
      isScheduled,
      isFallback: !userRaw,
      userPreview: userRaw || sessionTitle || "",
      replyPreview: replyRaw,
      foldedCount: 0,
      foldedKinds: [],
      files: [],
      isInFlight: Boolean(t.isInFlight)
    };
    mergeFiles(seg.files, t.files);
    if (pendingLeadingWakeups.length > 0) {
      for (const w of pendingLeadingWakeups) foldInto(seg, w);
      pendingLeadingWakeups = [];
    }
    out.push(seg);
  }
  if (out.length === 0 && pendingLeadingWakeups.length > 0) {
    const first = pendingLeadingWakeups[0];
    const startTs = getTurnStartTs(first);
    const endTs = getTurnEndTs(first);
    const startSeq = Math.max(0, Math.floor(Number(first.startSeq ?? first.seq) || 0));
    const seq = Math.max(startSeq, Math.floor(Number(first.seq ?? startSeq) || 0));
    const endSeq = Math.max(seq, Math.floor(Number(first.endSeq ?? seq) || 0));
    const turnNum = Math.max(1, Math.floor(Number(first.turn) || 1));
    const fallbackKind = String(first.triggerKind || "system").trim().toLowerCase() || "system";
    const fallbackSeg = {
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
      userPreview: sessionTitle || oneLineTrim(first.userPreview ?? first.userText ?? "", maxUserChars),
      replyPreview: oneLineTrim(first.replyPreview ?? first.fullText ?? "", maxReplyChars),
      foldedCount: pendingLeadingWakeups.length,
      foldedKinds: [fallbackKind],
      files: [],
      isInFlight: Boolean(first.isInFlight)
    };
    mergeFiles(fallbackSeg.files, first.files);
    for (let i = 1; i < pendingLeadingWakeups.length; i += 1) {
      foldInto(fallbackSeg, pendingLeadingWakeups[i]);
      fallbackSeg.foldedCount -= 1;
    }
    out.push(fallbackSeg);
  }
  const dayStartMs = options.dayStartMs;
  const dayEndMs = options.dayEndMs;
  return out.map((seg, idx) => {
    const clampedStartTs = dayStartMs != null ? Math.max(dayStartMs, seg.startTs) : seg.startTs;
    const clampedEndTs = dayEndMs != null ? Math.min(dayEndMs, Math.max(clampedStartTs, seg.endTs)) : seg.endTs;
    const refDayStart = dayStartMs != null ? dayStartMs : startOfLocalDayMs(clampedStartTs || seg.startTs, tzOff);
    const startMin = Math.max(0, Math.min(1439, Math.floor((clampedStartTs - refDayStart) / MS_PER_MINUTE)));
    const endMin = Math.max(
      startMin + 1,
      Math.min(1440, Math.ceil((clampedEndTs - refDayStart) / MS_PER_MINUTE))
    );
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
      isInFlight: seg.isInFlight
    };
  });
}
function buildSessionScheduleBlocks(input) {
  const turns = Array.isArray(input.turns) ? input.turns : [];
  if (turns.length === 0) return [];
  const gapMin = clampGapMinutes(input.gapMinutes);
  const tzOff = resolveTzOffsetMin(input.tzOffsetMin);
  const nowMs = Number(input.nowMs) || Date.now();
  const sessionTitle = oneLineTrim(input.sessionTitle || "", MAX_TITLE_CHARS);
  const clusters = splitTurnsBySilentGap(turns, gapMin);
  const blocks = [];
  clusters.forEach((cluster, segIdx) => {
    const first = cluster[0];
    const last = cluster[cluster.length - 1];
    const segStartTs = getTurnStartTs(first);
    let segEndTs = segStartTs;
    let anyInFlight = false;
    for (const t of cluster) {
      const te = getTurnEndTs(t);
      if (te > segEndTs) segEndTs = te;
      if (t.isInFlight) anyInFlight = true;
    }
    const isLastCluster = segIdx === clusters.length - 1;
    const blockIsLive = Boolean(input.isLive && isLastCluster) || anyInFlight;
    if (blockIsLive && nowMs > segEndTs && nowMs - segEndTs <= gapMin * MS_PER_MINUTE) {
      segEndTs = nowMs;
    }
    const totalRawDurationMin = Math.max(1, Math.round((segEndTs - segStartTs) / MS_PER_MINUTE));
    if (input.hideShortBlocks && !blockIsLive && cluster.length <= 1 && totalRawDurationMin <= 2) {
      return;
    }
    const slices = splitOvernightTurn(segStartTs, segEndTs, tzOff);
    const groupKey = `${input.sessionId}:seg:${segIdx}`;
    for (const sl of slices) {
      const dayStartMs = startOfLocalDayMs(sl.startTs, tzOff);
      const dayEndMs = dayStartMs + MS_PER_DAY;
      const dayTurns = slices.length === 1 ? cluster : cluster.filter((t) => {
        const ts = getTurnStartTs(t);
        const te = getTurnEndTs(t);
        if (te <= ts) return ts >= sl.startTs && ts < sl.endTs;
        return te > sl.startTs && ts < sl.endTs;
      });
      const effectiveTurns = dayTurns.length > 0 ? dayTurns : [first];
      const messages = foldSystemWakeupTurns(effectiveTurns, {
        sessionTitle,
        dayStartMs,
        dayEndMs,
        tzOffsetMin: tzOff
      });
      const startSeq = effectiveTurns.reduce((min, t) => {
        const s = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0));
        return min === 0 || s > 0 && s < min ? s : min;
      }, 0);
      const endSeq = effectiveTurns.reduce(
        (max, t) => Math.max(max, Math.floor(Number(t.endSeq ?? t.seq) || 0)),
        startSeq
      );
      const firstSeq = Math.max(
        0,
        Math.floor(Number(effectiveTurns[0].seq ?? effectiveTurns[0].startSeq) || 0)
      );
      const firstTurn = Math.max(1, Math.floor(Number(effectiveTurns[0].turn) || 1));
      const fileSet = /* @__PURE__ */ new Set();
      for (const m of messages) {
        for (const f of m.files) {
          if (fileSet.size >= MAX_BLOCK_FILES) break;
          fileSet.add(f);
        }
      }
      const files = Array.from(fileSet);
      const firstMsg = messages[0];
      const title = oneLineTrim(
        firstMsg && firstMsg.userPreview || sessionTitle || input.workspaceName || input.sessionId.slice(0, 8),
        MAX_TITLE_CHARS
      );
      const snippet = oneLineTrim(
        firstMsg && firstMsg.replyPreview || messages[1] && messages[1].userPreview || "",
        MAX_SNIPPET_CHARS
      );
      const foldedWakeupCount = messages.reduce((sum, m) => sum + m.foldedCount, 0);
      const durationMin = Math.max(1, sl.endMin - sl.startMin);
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
        forkInfo: input.forkInfo || null
      });
    }
  });
  return blocks;
}
function buildMonthPips(blocks, workspaceSwatchById) {
  const byDate = /* @__PURE__ */ new Map();
  for (const b of blocks) {
    if (!b || !b.date || !b.workspaceId) continue;
    let wsMap = byDate.get(b.date);
    if (!wsMap) {
      wsMap = /* @__PURE__ */ new Map();
      byDate.set(b.date, wsMap);
    }
    wsMap.set(b.workspaceId, (wsMap.get(b.workspaceId) || 0) + Math.max(1, b.durationMin || 1));
  }
  const out = {};
  for (const [date, wsMap] of byDate.entries()) {
    const top = Array.from(wsMap.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3).map(([workspaceId]) => ({
      workspaceId,
      swatch: workspaceSwatchById && workspaceSwatchById.get(workspaceId) || defaultSwatchForWorkspaceKey(workspaceId)
    }));
    if (top.length > 0) out[date] = top;
  }
  return out;
}

// src/shared/turn-extractor.ts
var SUBAGENT_TOOL_NAMES = Object.freeze({
  subagent: true,
  invoke_subagent: true,
  task: true,
  agent: true,
  spawn_agent: true
});
var MAX_FILES_PER_TURN = 24;
var CONSECUTIVE_USER_MERGE_MAX_GAP_MS = 10 * 6e4;
var CANCEL_END_TS_MAX_GAP_MS = 10 * 6e4;
var ABNORMAL_TURN_END_KINDS = Object.freeze({
  error: true,
  aborted: true,
  canceled: true,
  cancelled: true,
  interrupted: true,
  "max-tokens": true,
  stopped: true
});
function extractBlocksText(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  const parts = [];
  for (const block of content) {
    if (!block) continue;
    if (typeof block === "string") {
      parts.push(block);
    } else if (typeof block === "object") {
      const b = block;
      if ((b.type === "text" || b.type === "input_text" || !b.type) && typeof b.text === "string" && b.text) {
        parts.push(b.text);
      }
    }
  }
  return parts.join("\n");
}
function recordToolFileMutation(entry, toolName, args) {
  if (SUBAGENT_TOOL_NAMES[toolName]) {
    entry.subagentDispatches += 1;
  }
  const fp = String(
    args.path || args.file_path || args.filePath || args.target_file || args.TargetFile || ""
  ).trim();
  if (!fp) return;
  if (toolName === "write" || toolName === "write_file" || toolName === "create_file") {
    if (!entry.createdFiles.includes(fp) && entry.createdFiles.length < MAX_FILES_PER_TURN) {
      entry.createdFiles.push(fp);
    }
  } else if (toolName === "edit" || toolName === "edit_file" || toolName === "apply_patch" || toolName === "multi_edit" || toolName === "replace_file_content" || toolName === "multi_replace_file_content") {
    if (!entry.modifiedFiles.includes(fp) && entry.modifiedFiles.length < MAX_FILES_PER_TURN) {
      entry.modifiedFiles.push(fp);
    }
  }
}
function extractTurnsFromEventRecords(records, opts = {}) {
  const includeInFlight = Boolean(opts && opts.includeInFlight);
  const rawList = Array.isArray(records) ? records : [];
  const indexed = [];
  for (let i = 0; i < rawList.length; i += 1) {
    const rec = rawList[i];
    if (!rec || typeof rec !== "object") continue;
    const recObj = rec;
    const ev = recObj.event && typeof recObj.event === "object" ? recObj.event : recObj;
    const seq = Math.max(0, Math.floor(Number(ev.seq ?? recObj.seq) || 0));
    indexed.push({ rec: recObj, ev, seq, idx: i });
  }
  indexed.sort((a, b) => a.seq > 0 && b.seq > 0 && a.seq !== b.seq ? a.seq - b.seq : a.idx - b.idx);
  const segments = [];
  const settledToolCallIds = /* @__PURE__ */ new Set();
  let active = null;
  const pruneTracker = createCompactionPruneTracker();
  let openHostTurn = 0;
  let turnStartSeq = 0;
  let currentStep = 0;
  let turnHasProcessEvidence = false;
  const inbox = {
    pendingNextTurn: [],
    claimedNextTurn: {},
    nextTurnClaimSeq: -1,
    pendingNextStep: [],
    claimedNextStep: {},
    nextStepClaimSeq: -1,
    firstClaimedHumanNextStep: ""
  };
  const applyInboxSplice = (spliceData, spliceSeq) => {
    const target = spliceData.target === "next-turn" ? "next-turn" : spliceData.target === "next-step" ? "next-step" : "";
    if (!target) return;
    const isNextTurn = target === "next-turn";
    const list = (isNextTurn ? inbox.pendingNextTurn : inbox.pendingNextStep).slice();
    const start = Math.max(0, Number(spliceData.start) || 0);
    const removedCount = Math.max(0, Number(spliceData.removedCount) || 0);
    const inserted = Array.isArray(spliceData.inserted) ? spliceData.inserted.filter(
      (item) => Boolean(item && typeof item === "object" && item.id != null)
    ).map((item) => {
      const src = item.source && typeof item.source === "object" ? item.source : null;
      return {
        id: String(item.id),
        sourceKind: src ? String(src.kind || src.type || "") : ""
      };
    }) : [];
    const removed = list.splice(start, removedCount, ...inserted);
    if (isNextTurn) inbox.pendingNextTurn = list;
    else inbox.pendingNextStep = list;
    if (removedCount > 0 && spliceData.outcome !== "canceled") {
      const claimed = {};
      let firstHuman = "";
      for (const item of removed) {
        claimed[item.id] = true;
        if (!firstHuman && item.sourceKind === "user") firstHuman = item.id;
      }
      if (isNextTurn) {
        inbox.claimedNextTurn = claimed;
        inbox.nextTurnClaimSeq = spliceSeq > 0 ? spliceSeq : 0;
      } else {
        inbox.claimedNextStep = claimed;
        inbox.nextStepClaimSeq = spliceSeq > 0 ? spliceSeq : 0;
        inbox.firstClaimedHumanNextStep = firstHuman;
      }
    } else if (inserted.length > 0) {
      const claimedMap = isNextTurn ? inbox.claimedNextTurn : inbox.claimedNextStep;
      for (const item of inserted) delete claimedMap[item.id];
    }
  };
  const createSegment = (params) => ({
    turn: 0,
    startSeq: Math.max(0, params.startSeq),
    seq: Math.max(0, params.startSeq),
    replySeq: 0,
    endSeq: Math.max(0, params.startSeq),
    ts: params.ts > 0 ? params.ts : 0,
    endTs: params.ts > 0 ? params.ts : 0,
    hostTurn: params.hostTurn > 0 ? params.hostTurn : 0,
    triggerKind: params.triggerKind || "human",
    nonSplittable: Boolean(params.nonSplittable),
    userText: String(params.userText || ""),
    hasVisibleText: false,
    turnEnded: false,
    fullText: "",
    createdFiles: [],
    modifiedFiles: [],
    toolCount: 0,
    subagentDispatches: 0
  });
  const finalizeActive = () => {
    if (!active) return;
    if (active.hasVisibleText || active.toolCount > 0) {
      active.turnEnded = true;
      segments.push(active);
    }
    active = null;
  };
  const ensureActive = (seq, ts, hostTurn) => {
    if (active && active.turnEnded) {
      finalizeActive();
    }
    if (!active) {
      active = createSegment({
        startSeq: seq,
        ts,
        hostTurn: hostTurn || openHostTurn,
        triggerKind: "human",
        nonSplittable: false,
        userText: ""
      });
    }
    if (seq > 0 && (!active.startSeq || seq < active.startSeq)) active.startSeq = seq;
    if (seq > active.endSeq) active.endSeq = seq;
    if (!active.ts && ts > 0) active.ts = ts;
    if (ts > 0 && ts > active.endTs) active.endTs = ts;
    if (hostTurn > 0 && !active.hostTurn) active.hostTurn = hostTurn;
    return active;
  };
  for (const item of indexed) {
    const { rec, ev, seq } = item;
    const evType = String(ev.type || "");
    const data = ev.data && typeof ev.data === "object" ? ev.data : {};
    const ts = Number(ev.time ?? ev.ts ?? rec.time ?? rec.ts ?? data.ts) || 0;
    const explicitTurn = Math.floor(Number(ev.turn ?? data.turn ?? rec.turn) || 0);
    if (pruneTracker.shouldSkip(evType, data)) continue;
    if (evType === "turn/start") {
      if (active && (active.turnEnded || explicitTurn > 0 && active.hostTurn > 0 && explicitTurn !== active.hostTurn)) {
        finalizeActive();
      }
      if (explicitTurn > 0) {
        openHostTurn = explicitTurn;
        turnStartSeq = seq;
        currentStep = 0;
        turnHasProcessEvidence = false;
      }
      continue;
    }
    if (evType === "step/start") {
      const stepNum = Number(data.step) || 0;
      currentStep = stepNum > 0 ? stepNum : currentStep + 1;
      if (explicitTurn > 0) openHostTurn = explicitTurn;
      continue;
    }
    if (evType === "agent/inbox/spliced") {
      applyInboxSplice(data, seq);
      continue;
    }
    if (isToolResultEvent(evType, data)) {
      const callId = extractToolCallId(data);
      if (callId && settledToolCallIds.has(callId)) continue;
      if (callId) settledToolCallIds.add(callId);
      if (openHostTurn > 0) turnHasProcessEvidence = true;
      if (active && !active.turnEnded) {
        active.toolCount += 1;
        if (seq > active.endSeq) active.endSeq = seq;
        if (ts > 0 && ts > active.endTs) active.endTs = ts;
      }
      continue;
    }
    if (evType === "user/message") {
      const src = data.source ?? null;
      const sourceKind = src && typeof src === "object" ? String(src.kind || src.type || "") : String(src || "");
      if (SILENT_USER_MESSAGE_KINDS[sourceKind]) continue;
      const isNonSplittable = Boolean(NON_SPLITTABLE_TRIGGER_KINDS[sourceKind]);
      const isEvaluableTrigger = Boolean(EVALUABLE_TRIGGER_KINDS[sourceKind]);
      const isHuman = !sourceKind || sourceKind === "user";
      if (!isHuman && !isNonSplittable && !isEvaluableTrigger) continue;
      const msgId = data.id != null ? String(data.id) : "";
      if (isHuman) {
        const claimedByStep = Boolean(msgId && inbox.claimedNextStep[msgId]);
        if (!claimedByStep) turnHasProcessEvidence = false;
      } else {
        const claimedByNextTurn = Boolean(msgId && inbox.claimedNextTurn[msgId]);
        const claimedByNextStep = Boolean(msgId && inbox.claimedNextStep[msgId]);
        const hasInboxClaims = inbox.nextTurnClaimSeq >= 0 || inbox.nextStepClaimSeq >= 0;
        const idleSteer = Boolean(
          claimedByNextStep && !inbox.firstClaimedHumanNextStep && currentStep <= 1 && !turnHasProcessEvidence && turnStartSeq > 0 && inbox.nextStepClaimSeq > turnStartSeq && inbox.nextTurnClaimSeq < turnStartSeq
        );
        const isMidTurn = openHostTurn > 0 && (turnHasProcessEvidence || currentStep > 1);
        const waking = claimedByNextTurn || idleSteer || !hasInboxClaims && !isMidTurn;
        if (!waking) {
          if (active && !active.turnEnded && seq > active.endSeq) active.endSeq = seq;
          if (active && !active.turnEnded && ts > 0 && ts > active.endTs) active.endTs = ts;
          continue;
        }
        turnHasProcessEvidence = false;
      }
      const msgObj = data.message && typeof data.message === "object" ? data.message : null;
      const text = extractBlocksText(data.content) || String(data.text || msgObj && msgObj.text || "");
      const trigKind = isHuman ? "human" : sourceKind;
      const effectiveHostTurn = explicitTurn || openHostTurn;
      const canMergeIntoActive = Boolean(
        active && !active.hasVisibleText && !active.turnEnded && !(effectiveHostTurn > 0 && active.hostTurn > 0 && effectiveHostTurn !== active.hostTurn) && !(ts > 0 && active.endTs > 0 && ts - active.endTs > CONSECUTIVE_USER_MERGE_MAX_GAP_MS)
      );
      if (active && canMergeIntoActive) {
        if (isHuman && active.triggerKind === "human") {
          active.userText = [active.userText, text].filter(Boolean).join("\n\n");
        } else if (isHuman) {
          active.triggerKind = "human";
          active.nonSplittable = false;
          active.userText = text || active.userText;
        } else {
          active.triggerKind = trigKind;
          active.nonSplittable = isNonSplittable;
          active.userText = [active.userText, text].filter(Boolean).join("\n\n");
        }
        if (seq > active.endSeq) active.endSeq = seq;
        if (!active.ts && ts > 0) active.ts = ts;
        if (ts > 0 && ts > active.endTs) active.endTs = ts;
      } else {
        finalizeActive();
        active = createSegment({
          startSeq: seq,
          ts,
          hostTurn: effectiveHostTurn,
          triggerKind: trigKind,
          nonSplittable: isNonSplittable,
          userText: text
        });
      }
      continue;
    }
    if (evType === "tool/call") {
      if (openHostTurn > 0) turnHasProcessEvidence = true;
      const entry = ensureActive(seq, ts, explicitTurn);
      entry.toolCount += 1;
      const toolName = String(data.name || data.toolName || "").toLowerCase();
      const args = parseArgsSafe(data.arguments ?? data.input);
      recordToolFileMutation(entry, toolName, args);
      continue;
    }
    const dataMsg = data.message && typeof data.message === "object" ? data.message : null;
    if (evType === "assistant/message" || dataMsg && dataMsg.role === "assistant") {
      if (openHostTurn > 0) turnHasProcessEvidence = true;
      const entry = ensureActive(seq, ts, explicitTurn);
      if (explicitTurn > 0) entry.hostTurn = explicitTurn;
      const msg = dataMsg || data;
      const parts = Array.isArray(msg.content) ? msg.content : [];
      const textChunks = [];
      for (const rawPart of parts) {
        if (!rawPart || typeof rawPart !== "object") continue;
        const part = rawPart;
        if (part.type === "text" && typeof part.text === "string") {
          textChunks.push(part.text);
        } else if (part.type === "tool-call" || part.type === "tool_use") {
          entry.toolCount += 1;
          const toolName = String(part.name || part.toolName || "").toLowerCase();
          const args = parseArgsSafe(part.arguments ?? part.input);
          recordToolFileMutation(entry, toolName, args);
        }
      }
      const joined = textChunks.length > 0 ? textChunks.join("\n\n") : typeof msg.text === "string" ? msg.text : "";
      if (joined.trim()) {
        entry.fullText = (entry.fullText ? entry.fullText + "\n\n" : "") + joined;
        entry.hasVisibleText = true;
        if (seq > entry.replySeq) entry.replySeq = seq;
      }
      continue;
    }
    if (evType === "turn/end") {
      openHostTurn = 0;
      turnStartSeq = 0;
      currentStep = 0;
      turnHasProcessEvidence = false;
      const reason = data.reason && typeof data.reason === "object" ? data.reason : null;
      const reasonKind = reason ? String(reason.kind || "").toLowerCase() : "";
      if (active) {
        if (ABNORMAL_TURN_END_KINDS[reasonKind]) {
          if (seq > active.endSeq) active.endSeq = seq;
          if (ts > 0 && ts > active.endTs && (!active.endTs || ts - active.endTs <= CANCEL_END_TS_MAX_GAP_MS)) {
            active.endTs = ts;
          }
        }
        active.turnEnded = true;
      }
    }
  }
  if (active) {
    if (active.hasVisibleText || active.turnEnded && active.toolCount > 0) {
      segments.push(active);
    } else if (includeInFlight && !active.turnEnded && (active.userText.trim() || active.toolCount > 0)) {
      segments.push(active);
    }
  }
  return segments.map((entry, idx) => {
    const startSeq = entry.startSeq || entry.replySeq || entry.endSeq || 0;
    const replySeq = entry.replySeq || entry.endSeq || startSeq;
    const endSeq = Math.max(entry.endSeq || 0, replySeq, startSeq);
    const startTs = Number(entry.ts) || 0;
    const endTs = Math.max(Number(entry.endTs) || 0, startTs);
    const mergedFiles = Array.from(/* @__PURE__ */ new Set([...entry.createdFiles, ...entry.modifiedFiles])).slice(
      0,
      MAX_FILES_PER_TURN
    );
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
      subagentDispatches: entry.subagentDispatches
    };
  });
}

// src/host/internal-workspaces.ts
import fs from "node:fs";
import path from "node:path";
var INTERNAL_WORKSPACE_MARKER = ".dsh-pinocchio-internal.json";
var STRUCTURAL_INTERNAL_SEG_RE = /(^|\/)(internal-workspace|supervisor-router|toaster-runs)(\/|$)/;
function normalizePathKey(value) {
  const raw = String(value == null ? "" : value).trim().replace(/^\\\\\?\\/, "");
  if (!raw) return "";
  let normalized = raw.replace(/\\/g, "/").replace(/\/+/g, "/");
  while (normalized.length > 1 && normalized.endsWith("/")) {
    if (/^[a-zA-Z]:\/$/.test(normalized)) break;
    normalized = normalized.slice(0, -1);
  }
  return normalized.toLowerCase();
}
function isPathUnderPrefix(targetPath, prefixPath) {
  const target = normalizePathKey(targetPath);
  const prefix = normalizePathKey(prefixPath);
  if (!target || !prefix) return false;
  if (target === prefix) return true;
  const withSlash = prefix.endsWith("/") ? prefix : `${prefix}/`;
  return target.startsWith(withSlash);
}
function isStructuralInternalPath(targetPath) {
  const norm = normalizePathKey(targetPath);
  if (!norm) return false;
  return STRUCTURAL_INTERNAL_SEG_RE.test(norm);
}
function hasInternalMarkerInAncestors(targetPath, options = {}) {
  const raw = String(targetPath == null ? "" : targetPath).trim();
  const existsSync = typeof options.existsSync === "function" ? options.existsSync : fs.existsSync;
  const maxDepth = Math.max(0, Math.floor(Number(options.maxDepth ?? 4) || 0));
  const cache = options.cache || null;
  if (!raw || !path.isAbsolute(raw)) return false;
  let cur;
  try {
    cur = path.resolve(raw);
  } catch {
    return false;
  }
  for (let depth = 0; depth <= maxDepth; depth += 1) {
    const key = normalizePathKey(cur);
    if (!key) break;
    let hasDirect = false;
    if (cache && cache.has(key)) {
      hasDirect = cache.get(key) === true;
    } else {
      try {
        hasDirect = Boolean(existsSync(path.join(cur, INTERNAL_WORKSPACE_MARKER)));
      } catch {
        hasDirect = false;
      }
      if (cache) cache.set(key, hasDirect);
    }
    if (hasDirect) return true;
    const parent = path.dirname(cur);
    if (!parent || parent === cur) break;
    cur = parent;
  }
  return false;
}
function classifyInternalWorkspaces(workspaces, options = {}) {
  const list = Array.isArray(workspaces) ? workspaces : [];
  const checkMarker = options.checkMarker !== false;
  const existsSync = typeof options.existsSync === "function" ? options.existsSync : fs.existsSync;
  const maxMarkerDepth = Math.max(0, Math.floor(Number(options.maxMarkerDepth ?? 4) || 0));
  const markerCache = /* @__PURE__ */ new Map();
  const rootKeys = [];
  const seenRoot = /* @__PURE__ */ new Set();
  const pathUnderAnyRoot = (normPath) => {
    if (!normPath) return false;
    for (const r of rootKeys) {
      if (normPath === r || normPath.startsWith(`${r}/`)) return true;
    }
    return false;
  };
  const normalized = list.filter((w) => Boolean(w && typeof w === "object")).map((w) => {
    const id = String(w.workspaceId || w.id || w.path || "").trim();
    const altId = w.workspaceId && w.id && String(w.workspaceId) !== String(w.id) ? String(w.id).trim() : "";
    const parentId = String(w.parentWorkspaceId || w.parentId || "").trim();
    const rawPath = typeof w.path === "string" ? w.path : "";
    const pathKey = normalizePathKey(rawPath);
    return { id, altId, parentId, rawPath, pathKey };
  });
  const internalWorkspaceIds = /* @__PURE__ */ new Set();
  const markInternal = (entry) => {
    let changed2 = false;
    if (entry.id && !internalWorkspaceIds.has(entry.id)) {
      internalWorkspaceIds.add(entry.id);
      changed2 = true;
    }
    if (entry.altId && !internalWorkspaceIds.has(entry.altId)) {
      internalWorkspaceIds.add(entry.altId);
      changed2 = true;
    }
    if (entry.pathKey && !seenRoot.has(entry.pathKey)) {
      seenRoot.add(entry.pathKey);
      rootKeys.push(entry.pathKey);
      changed2 = true;
    }
    return changed2;
  };
  for (const entry of normalized) {
    const byStruct = isStructuralInternalPath(entry.rawPath);
    const byMarker = checkMarker && !byStruct ? hasInternalMarkerInAncestors(entry.rawPath, {
      maxDepth: maxMarkerDepth,
      existsSync,
      cache: markerCache
    }) : false;
    if (byStruct || byMarker) {
      markInternal(entry);
    }
  }
  let changed = true;
  let guard = 0;
  while (changed && guard < 16) {
    changed = false;
    guard += 1;
    for (const entry of normalized) {
      if (entry.id && internalWorkspaceIds.has(entry.id)) continue;
      if (entry.parentId && internalWorkspaceIds.has(entry.parentId) || pathUnderAnyRoot(entry.pathKey)) {
        if (markInternal(entry)) changed = true;
      }
    }
  }
  function isInternalPath(rawPath) {
    if (!rawPath) return false;
    const k = normalizePathKey(rawPath);
    if (!k) return false;
    if (pathUnderAnyRoot(k)) return true;
    if (isStructuralInternalPath(rawPath)) return true;
    if (checkMarker && hasInternalMarkerInAncestors(rawPath, { maxDepth: maxMarkerDepth, existsSync, cache: markerCache })) {
      return true;
    }
    return false;
  }
  return {
    internalWorkspaceIds,
    internalPathKeys: rootKeys,
    isInternalPath
  };
}
function isSideConversationSession(row) {
  return Boolean(row && row.origin === "side");
}
function isSubagentSession(row) {
  if (!row) return false;
  if (row.origin === "subagent") return true;
  if (row.origin === "side" || row.origin === "rewind") return false;
  if (row.workspaceMember === true) return false;
  return Boolean(row.parentSessionId);
}
function expandHiddenWithDescendants(rows, hiddenSessionIds) {
  const hidden = /* @__PURE__ */ new Set();
  for (const id of hiddenSessionIds) {
    if (typeof id === "string" && id) hidden.add(id);
  }
  if (hidden.size === 0 || !Array.isArray(rows) || rows.length === 0) return hidden;
  let grew = true;
  for (let pass = 0; grew && pass <= rows.length; pass += 1) {
    grew = false;
    for (const row of rows) {
      if (!row || !row.sessionId || hidden.has(row.sessionId)) continue;
      const pid = typeof row.parentSessionId === "string" ? row.parentSessionId : "";
      if (pid && hidden.has(pid)) {
        hidden.add(row.sessionId);
        grew = true;
      }
    }
  }
  return hidden;
}
function readProjectionTitle(values) {
  const raw = values && typeof values === "object" ? values : null;
  if (!raw) return null;
  for (const key of ["title", "sessionTitle", "session/title"]) {
    const candidate = raw[key];
    if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
    if (candidate && typeof candidate === "object" && typeof candidate.title === "string" && String(candidate.title).trim()) {
      return String(candidate.title).trim();
    }
  }
  return null;
}

// src/host/schedule-store.ts
import fsp2 from "node:fs/promises";
import { createRequire } from "node:module";
import path3 from "node:path";

// src/host/atomic-write.ts
import crypto from "node:crypto";
import fsp from "node:fs/promises";
import path2 from "node:path";
async function atomicWriteFile(filePath, data, encoding) {
  await fsp.mkdir(path2.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp.${process.pid}.${crypto.randomUUID().slice(0, 12)}`;
  if (typeof data === "string") {
    await fsp.writeFile(tempPath, data, encoding || "utf8");
  } else {
    await fsp.writeFile(tempPath, data);
  }
  let lastError = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      await fsp.rename(tempPath, filePath);
      return;
    } catch (err) {
      lastError = err;
      const code = err?.code;
      if ((code === "EPERM" || code === "EBUSY" || code === "EACCES") && attempt < 3) {
        await new Promise((r) => setTimeout(r, 25 * Math.pow(2, attempt)));
        continue;
      }
      break;
    }
  }
  await fsp.unlink(tempPath).catch(() => {
  });
  if (lastError) throw lastError;
}

// src/host/schedule-store.ts
var DB_FILENAME = "schedule-index.db";
var SCHEDULE_INDEX_SCHEMA_VERSION = 3;
var SUSPECT_LONG_TURN_MS = 30 * 6e4;
var SQL_CHUNK = 200;
var USER_PREVIEW_MAX = 200;
var REPLY_PREVIEW_MAX = 280;
var FILES_MAX = 24;
var FLUSH_DEBOUNCE_MS = 500;
var FLUSH_MAX_WAIT_MS = 2500;
function truncatePreview(text, maxChars) {
  const clean = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const chars = Array.from(clean);
  return chars.length <= maxChars ? clean : chars.slice(0, maxChars).join("");
}
function normalizeFiles(files) {
  const list = Array.isArray(files) ? files : [];
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const item of list) {
    const p = String(item || "").trim();
    if (!p || seen.has(p)) continue;
    seen.add(p);
    out.push(p);
    if (out.length >= FILES_MAX) break;
  }
  return out;
}
function normalizeUniqueIds(ids) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const raw of Array.isArray(ids) ? ids : []) {
    const id = String(raw || "").trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}
function queryAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  try {
    if (params.length > 0) stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    return rows;
  } finally {
    stmt.free();
  }
}
function queryOne(db, sql, params = []) {
  const rows = queryAll(db, sql, params);
  return rows.length > 0 ? rows[0] : null;
}
function initSchema(db) {
  let migrated = false;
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
  `);
  const cols = queryAll(db, "PRAGMA table_info(schedule_turn_index)");
  if (cols.length > 0 && !cols.some((c) => String(c.name || "") === "trigger_kind")) {
    db.run("ALTER TABLE schedule_turn_index ADD COLUMN trigger_kind TEXT NOT NULL DEFAULT 'human'");
    migrated = true;
  }
  const metaCols = queryAll(db, "PRAGMA table_info(schedule_session_meta)");
  if (metaCols.length > 0 && !metaCols.some((c) => String(c.name || "") === "opening_prompt")) {
    db.run("ALTER TABLE schedule_session_meta ADD COLUMN opening_prompt TEXT NOT NULL DEFAULT ''");
    migrated = true;
  }
  const legacyRow = queryOne(
    db,
    "SELECT COUNT(*) AS cnt FROM schedule_session_meta WHERE schema_version < ?",
    [SCHEDULE_INDEX_SCHEMA_VERSION]
  );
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
      [SUSPECT_LONG_TURN_MS, SCHEDULE_INDEX_SCHEMA_VERSION, SCHEDULE_INDEX_SCHEMA_VERSION]
    );
    migrated = true;
  }
  return migrated;
}
async function defaultLoadSqlJs() {
  const mod = await import("sql.js");
  if (typeof mod === "function") return mod;
  if (mod && typeof mod.default === "function") return mod.default;
  throw new Error("sql.js initializer unavailable");
}
function defaultResolveSqlWasmDir() {
  try {
    const req = createRequire(import.meta.url);
    return path3.dirname(req.resolve("sql.js/dist/sql-wasm.wasm"));
  } catch {
    return "";
  }
}
function createScheduleStore(options) {
  const dbPath = path3.join(options.dataDir, DB_FILENAME);
  const now = typeof options.now === "function" ? options.now : () => Date.now();
  const onLog = typeof options.onLog === "function" ? options.onLog : () => {
  };
  const loadSql = typeof options.sqlLoader === "function" ? options.sqlLoader : defaultLoadSqlJs;
  const resolveWasmDir = typeof options.wasmDirResolver === "function" ? options.wasmDirResolver : defaultResolveSqlWasmDir;
  const flushDebounceMs = Math.max(
    0,
    Math.floor(
      options.flushDebounceMs === void 0 ? FLUSH_DEBOUNCE_MS : Number(options.flushDebounceMs) || 0
    )
  );
  let sqlEngine = null;
  let sqlEnginePromise = null;
  let db = null;
  let initPromise = null;
  let resetInFlight = null;
  let closed = false;
  let writeChain = Promise.resolve();
  let dirty = false;
  let dirtySince = 0;
  let flushTimer = null;
  function clearFlushTimer() {
    if (flushTimer !== null) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
  }
  async function flush() {
    clearFlushTimer();
    await runSerializedWrite(async () => {
      if (!dirty || !db) return;
      dirty = false;
      dirtySince = 0;
      try {
        await atomicWriteDb(db, dbPath);
      } catch (err) {
        dirty = true;
        dirtySince = now();
        onLog({
          event: "schedule-db-flush-error",
          message: String(err?.message || err).slice(0, 160)
        });
        throw err;
      }
    });
  }
  function scheduleDiskFlush() {
    if (closed) return;
    const ts = now();
    if (!dirty) dirtySince = ts;
    dirty = true;
    if (flushDebounceMs === 0 || ts - dirtySince >= FLUSH_MAX_WAIT_MS) {
      clearFlushTimer();
      void flush().catch(() => {
      });
      return;
    }
    if (flushTimer !== null) return;
    flushTimer = setTimeout(() => {
      flushTimer = null;
      void flush().catch(() => {
      });
    }, flushDebounceMs);
    if (typeof flushTimer.unref === "function") flushTimer.unref();
  }
  async function ensureSqlEngine() {
    if (sqlEngine) return sqlEngine;
    if (!sqlEnginePromise) {
      sqlEnginePromise = (async () => {
        const initSqlJs = await loadSql();
        const wasmDir = resolveWasmDir();
        sqlEngine = await initSqlJs(wasmDir ? { locateFile: (file) => path3.join(wasmDir, file) } : void 0);
        return sqlEngine;
      })().catch((err) => {
        sqlEnginePromise = null;
        throw err;
      });
    }
    return sqlEnginePromise;
  }
  async function atomicWriteDb(database, filePath) {
    const bytes = Buffer.from(database.export());
    await atomicWriteFile(filePath, bytes);
  }
  async function openDatabase(SQL, filePath) {
    await fsp2.mkdir(path3.dirname(filePath), { recursive: true });
    let existing = null;
    try {
      existing = await fsp2.readFile(filePath);
    } catch (err) {
      if (err?.code !== "ENOENT") throw err;
    }
    if (existing && existing.length > 0) {
      let handle = null;
      try {
        handle = new SQL.Database(existing);
        const check = queryOne(handle, "PRAGMA quick_check");
        const checkVal = check ? Object.values(check)[0] : "";
        if (String(checkVal).toLowerCase() !== "ok") {
          throw new Error(`quick_check failed: ${String(checkVal)}`);
        }
        const migrated = initSchema(handle);
        if (migrated) scheduleDiskFlush();
        return handle;
      } catch (err) {
        if (handle) {
          try {
            handle.close();
          } catch {
          }
        }
        const backup = `${filePath}.corrupt.${now()}`;
        await fsp2.rename(filePath, backup).catch(() => {
        });
        onLog({
          event: "schedule-db-corrupt-rebuilt",
          backup,
          message: String(err?.message || err).slice(0, 160)
        });
      }
    }
    const fresh = new SQL.Database();
    initSchema(fresh);
    await atomicWriteDb(fresh, filePath);
    return fresh;
  }
  async function ensureReady() {
    if (resetInFlight) {
      await resetInFlight.catch(() => {
      });
    }
    if (closed) throw new Error("ScheduleStore is closed");
    if (db) return db;
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const SQL = await ensureSqlEngine();
      db = await openDatabase(SQL, dbPath);
      return db;
    })();
    try {
      return await initPromise;
    } catch (err) {
      initPromise = null;
      throw err;
    }
  }
  function runSerializedWrite(task) {
    const next = writeChain.then(task, task);
    writeChain = next.catch(() => {
    });
    return next;
  }
  function mapTurnRow(r) {
    let files = [];
    try {
      const parsed = JSON.parse(String(r.files_json || "[]"));
      if (Array.isArray(parsed)) files = parsed.map((f) => String(f || "")).filter(Boolean);
    } catch {
      files = [];
    }
    return {
      sessionId: String(r.session_id || ""),
      seq: Math.max(0, Math.floor(Number(r.seq) || 0)),
      startSeq: Math.max(0, Math.floor(Number(r.start_seq) || 0)),
      endSeq: Math.max(0, Math.floor(Number(r.end_seq) || 0)),
      turn: Math.max(1, Math.floor(Number(r.turn) || 1)),
      startTs: Math.max(0, Math.floor(Number(r.start_ts) || 0)),
      endTs: Math.max(0, Math.floor(Number(r.end_ts) || 0)),
      triggerKind: String(r.trigger_kind || "human") || "human",
      userPreview: String(r.user_preview || ""),
      replyPreview: String(r.reply_preview || ""),
      fileCount: Math.max(0, Math.floor(Number(r.file_count) || 0)),
      files,
      isInFlight: Number(r.is_in_flight) === 1
    };
  }
  async function getSessionMetas(sessionIds) {
    const ids = normalizeUniqueIds(sessionIds);
    const out = /* @__PURE__ */ new Map();
    if (ids.length === 0) return out;
    const handle = await ensureReady();
    for (let i = 0; i < ids.length; i += SQL_CHUNK) {
      const chunk = ids.slice(i, i + SQL_CHUNK);
      const placeholders = chunk.map(() => "?").join(", ");
      const rows = queryAll(
        handle,
        `SELECT session_id, workspace_key, as_of_seq, turn_count, min_ts, max_ts, opening_prompt, has_in_flight, schema_version, updated_at
         FROM schedule_session_meta
         WHERE session_id IN (${placeholders})`,
        chunk
      );
      for (const r of rows) {
        const sid = String(r.session_id || "");
        if (!sid) continue;
        out.set(sid, {
          sessionId: sid,
          workspaceKey: String(r.workspace_key || ""),
          asOfSeq: Math.max(0, Math.floor(Number(r.as_of_seq) || 0)),
          turnCount: Math.max(0, Math.floor(Number(r.turn_count) || 0)),
          minTs: Math.max(0, Math.floor(Number(r.min_ts) || 0)),
          maxTs: Math.max(0, Math.floor(Number(r.max_ts) || 0)),
          openingPrompt: String(r.opening_prompt || ""),
          hasInFlight: Number(r.has_in_flight) === 1,
          schemaVersion: Math.max(1, Math.floor(Number(r.schema_version) || 1)),
          updatedAt: Math.max(0, Math.floor(Number(r.updated_at) || 0))
        });
      }
    }
    return out;
  }
  async function getSessionLastTurns(sessionIds) {
    const ids = normalizeUniqueIds(sessionIds);
    const out = /* @__PURE__ */ new Map();
    if (ids.length === 0) return out;
    const handle = await ensureReady();
    for (const sid of ids) {
      const r = queryOne(
        handle,
        `SELECT turn, start_seq, end_seq
         FROM schedule_turn_index
         WHERE session_id = ?
         ORDER BY start_seq DESC, seq DESC
         LIMIT 1`,
        [sid]
      );
      if (!r) continue;
      out.set(sid, {
        turn: Math.max(1, Math.floor(Number(r.turn) || 1)),
        startSeq: Math.max(0, Math.floor(Number(r.start_seq) || 0)),
        endSeq: Math.max(0, Math.floor(Number(r.end_seq) || 0))
      });
    }
    return out;
  }
  function prepareWriteRows(turns) {
    let minTs = 0;
    let maxTs = 0;
    let anyInFlight = false;
    const list = Array.isArray(turns) ? turns : [];
    const rows = list.map((t, idx) => {
      const startSeq = Math.max(0, Math.floor(Number(t.startSeq ?? t.seq) || 0));
      const seq = Math.max(startSeq, Math.floor(Number(t.seq ?? t.endSeq ?? startSeq) || 0));
      const endSeq = Math.max(seq, Math.floor(Number(t.endSeq ?? seq) || 0));
      const turn = Math.max(1, Math.floor(Number(t.turn) || idx + 1));
      const startTs = Math.max(0, Math.floor(Number(t.startTs ?? t.ts) || 0));
      const endTs = Math.max(startTs, Math.floor(Number(t.endTs ?? startTs) || 0));
      if (startTs > 0 && (minTs === 0 || startTs < minTs)) minTs = startTs;
      if (endTs > maxTs) maxTs = endTs;
      const inFlight = Boolean(t.isInFlight);
      if (inFlight) anyInFlight = true;
      const files = normalizeFiles(t.files);
      const fileCount = Math.max(Math.floor(Number(t.fileCount) || 0), files.length);
      return {
        seq,
        startSeq,
        endSeq,
        turn,
        startTs,
        endTs,
        triggerKind: String(t.triggerKind || "human").trim() || "human",
        userPreview: truncatePreview(t.userPreview ?? t.userText ?? "", USER_PREVIEW_MAX),
        replyPreview: truncatePreview(t.replyPreview ?? t.fullText ?? "", REPLY_PREVIEW_MAX),
        fileCount,
        filesJson: JSON.stringify(files),
        isInFlight: inFlight ? 1 : 0
      };
    });
    return { minTs, maxTs, anyInFlight, rows };
  }
  async function replaceSessionsBatch(entries) {
    const preparedItems = entries.filter((e) => e && String(e.sessionId || "").trim()).map((entry) => {
      const sid = String(entry.sessionId).trim();
      const wsKey = String(entry.workspaceKey || "");
      const asOfSeq = Math.max(0, Math.floor(Number(entry.asOfSeq) || 0));
      const { minTs, maxTs, anyInFlight: turnsInFlight, rows } = prepareWriteRows(entry.turns);
      const anyInFlight = entry.hasInFlight === true || turnsInFlight;
      const openingPrompt = rows.find((r) => r.userPreview && r.triggerKind === "human")?.userPreview || rows.find((r) => r.userPreview)?.userPreview || "";
      return { sid, wsKey, asOfSeq, minTs, maxTs, openingPrompt, anyInFlight, rows };
    });
    if (preparedItems.length === 0) return;
    await runSerializedWrite(async () => {
      const handle = await ensureReady();
      const ts = now();
      handle.run("BEGIN");
      try {
        for (const item of preparedItems) {
          handle.run("DELETE FROM schedule_turn_index WHERE session_id = ?", [item.sid]);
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
                row.isInFlight
              ]
            );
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
              ts
            ]
          );
        }
        handle.run("COMMIT");
      } catch (err) {
        try {
          handle.run("ROLLBACK");
        } catch {
        }
        throw err;
      }
      scheduleDiskFlush();
    });
  }
  async function upsertSessionsTailBatch(entries) {
    const preparedItems = entries.filter((e) => e && String(e.sessionId || "").trim()).map((entry) => {
      const sid = String(entry.sessionId).trim();
      const wsKey = String(entry.workspaceKey || "");
      const asOfSeq = Math.max(0, Math.floor(Number(entry.asOfSeq) || 0));
      const floorStartSeq = Math.max(1, Math.floor(Number(entry.floorStartSeq) || 1));
      const { anyInFlight: turnsInFlight, rows } = prepareWriteRows(entry.turns);
      const anyInFlight = entry.hasInFlight === true || turnsInFlight;
      return { sid, wsKey, asOfSeq, floorStartSeq, anyInFlight, rows };
    });
    if (preparedItems.length === 0) return;
    await runSerializedWrite(async () => {
      const handle = await ensureReady();
      const ts = now();
      handle.run("BEGIN");
      try {
        for (const item of preparedItems) {
          handle.run("DELETE FROM schedule_turn_index WHERE session_id = ? AND start_seq >= ?", [
            item.sid,
            item.floorStartSeq
          ]);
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
                row.isInFlight
              ]
            );
          }
          const agg = queryOne(
            handle,
            `SELECT COUNT(*) AS cnt,
                    COALESCE(MIN(CASE WHEN start_ts > 0 THEN start_ts END), 0) AS min_ts,
                    COALESCE(MAX(end_ts), 0) AS max_ts,
                    COALESCE(MAX(is_in_flight), 0) AS any_inf
             FROM schedule_turn_index
             WHERE session_id = ?`,
            [item.sid]
          );
          const existingMeta = queryOne(
            handle,
            "SELECT opening_prompt FROM schedule_session_meta WHERE session_id = ?",
            [item.sid]
          );
          let openingPrompt = String(existingMeta?.opening_prompt || "");
          if (!openingPrompt) {
            const firstRow = queryOne(
              handle,
              `SELECT user_preview FROM schedule_turn_index
               WHERE session_id = ? AND user_preview <> ''
               ORDER BY CASE WHEN trigger_kind = 'human' THEN 0 ELSE 1 END, start_seq ASC, seq ASC
               LIMIT 1`,
              [item.sid]
            );
            openingPrompt = String(firstRow?.user_preview || "");
          }
          const hasInFlightFlag = item.anyInFlight || Number(agg?.any_inf) === 1 ? 1 : 0;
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
              ts
            ]
          );
        }
        handle.run("COMMIT");
      } catch (err) {
        try {
          handle.run("ROLLBACK");
        } catch {
        }
        throw err;
      }
      scheduleDiskFlush();
    });
  }
  async function replaceSessionTurns(entry) {
    await replaceSessionsBatch([entry]);
  }
  async function getTurnsInWindow(params) {
    const ids = normalizeUniqueIds(params.sessionIds);
    if (ids.length === 0) return [];
    const lo = Math.max(0, Math.floor(Number(params.startMs) || 0));
    const hi = Math.max(lo, Math.floor(Number(params.endMs) || Number.MAX_SAFE_INTEGER));
    const handle = await ensureReady();
    const out = [];
    for (let i = 0; i < ids.length; i += SQL_CHUNK) {
      const chunk = ids.slice(i, i + SQL_CHUNK);
      const placeholders = chunk.map(() => "?").join(", ");
      const rows = queryAll(
        handle,
        `SELECT session_id, seq, start_seq, end_seq, turn, start_ts, end_ts,
                trigger_kind, user_preview, reply_preview, file_count, files_json, is_in_flight
         FROM schedule_turn_index
         WHERE session_id IN (${placeholders}) AND end_ts >= ? AND start_ts <= ?
         ORDER BY session_id ASC, start_seq ASC, seq ASC`,
        [...chunk, lo, hi]
      );
      for (const r of rows) out.push(mapTurnRow(r));
    }
    return out;
  }
  async function getSessionTurns(sessionId) {
    const sid = String(sessionId || "").trim();
    if (!sid) return [];
    const handle = await ensureReady();
    const rows = queryAll(
      handle,
      `SELECT session_id, seq, start_seq, end_seq, turn, start_ts, end_ts,
              trigger_kind, user_preview, reply_preview, file_count, files_json, is_in_flight
       FROM schedule_turn_index
       WHERE session_id = ?
       ORDER BY start_seq ASC, seq ASC`,
      [sid]
    );
    return rows.map(mapTurnRow);
  }
  async function pruneOrphanedSessions(liveSessionIds) {
    if (!liveSessionIds || liveSessionIds.size === 0) return 0;
    return runSerializedWrite(async () => {
      const handle = await ensureReady();
      const metaRows = queryAll(handle, "SELECT session_id FROM schedule_session_meta");
      const deadIds = [];
      for (const r of metaRows) {
        const sid = String(r.session_id || "");
        if (sid && !liveSessionIds.has(sid)) deadIds.push(sid);
      }
      if (deadIds.length < 20) return 0;
      handle.run("BEGIN");
      try {
        for (let i = 0; i < deadIds.length; i += SQL_CHUNK) {
          const chunk = deadIds.slice(i, i + SQL_CHUNK);
          const placeholders = chunk.map(() => "?").join(", ");
          handle.run(`DELETE FROM schedule_turn_index WHERE session_id IN (${placeholders})`, chunk);
          handle.run(`DELETE FROM schedule_session_meta WHERE session_id IN (${placeholders})`, chunk);
        }
        handle.run("COMMIT");
      } catch (err) {
        try {
          handle.run("ROLLBACK");
        } catch {
        }
        throw err;
      }
      if (deadIds.length >= 50) {
        try {
          handle.run("VACUUM");
        } catch {
        }
      }
      scheduleDiskFlush();
      return deadIds.length;
    });
  }
  async function getStats() {
    if (dirty) {
      await flush().catch(() => {
      });
    }
    const handle = await ensureReady();
    const sRow = queryOne(
      handle,
      "SELECT COUNT(*) AS cnt, MAX(updated_at) AS max_upd FROM schedule_session_meta"
    );
    const tRow = queryOne(handle, "SELECT COUNT(*) AS cnt FROM schedule_turn_index");
    let dbBytes = 0;
    try {
      const st = await fsp2.stat(dbPath);
      dbBytes = Number(st.size) || 0;
    } catch {
      dbBytes = 0;
    }
    return {
      dbPath,
      dbBytes,
      sessionCount: Math.max(0, Math.floor(Number(sRow?.cnt) || 0)),
      turnCount: Math.max(0, Math.floor(Number(tRow?.cnt) || 0)),
      updatedAt: Math.max(0, Math.floor(Number(sRow?.max_upd) || 0))
    };
  }
  async function reset() {
    clearFlushTimer();
    const task = runSerializedWrite(async () => {
      if (closed) throw new Error("ScheduleStore is closed");
      if (initPromise) {
        await initPromise.catch(() => {
        });
      }
      const SQL = await ensureSqlEngine();
      const fresh = new SQL.Database();
      try {
        initSchema(fresh);
        await atomicWriteDb(fresh, dbPath);
      } catch (err) {
        try {
          fresh.close();
        } catch {
        }
        throw err;
      }
      const prev = db;
      db = fresh;
      initPromise = null;
      dirty = false;
      dirtySince = 0;
      if (prev) {
        try {
          prev.close();
        } catch {
        }
      }
    });
    resetInFlight = task;
    try {
      await task;
    } finally {
      if (resetInFlight === task) resetInFlight = null;
    }
  }
  async function close() {
    clearFlushTimer();
    if (dirty && db) {
      await flush().catch(() => {
      });
    }
    closed = true;
    await writeChain.catch(() => {
    });
    if (db) {
      try {
        db.close();
      } catch {
      }
      db = null;
      initPromise = null;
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
    close
  };
}

// src/host/settings-store.ts
import fsp3 from "node:fs/promises";
import path4 from "node:path";
var SETTINGS_FILENAME = "settings.json";
var MAX_HIDDEN_IDS = 500;
var MAX_HIDDEN_PREFIXES = 200;
var MAX_HIDDEN_KEYWORDS = 200;
var MAX_KEYWORD_LEN = 120;
var DEFAULT_SESSION_CAL_SETTINGS = Object.freeze({
  hiddenWorkspaceIds: Object.freeze([]),
  hiddenPathPrefixes: Object.freeze([]),
  hiddenTitleKeywords: Object.freeze([]),
  hideInternalByDefault: true
});
function sanitizeSessionCalSettings(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const hiddenWorkspaceIds = [];
  const seenIds = /* @__PURE__ */ new Set();
  if (Array.isArray(src.hiddenWorkspaceIds)) {
    for (const item of src.hiddenWorkspaceIds) {
      if (hiddenWorkspaceIds.length >= MAX_HIDDEN_IDS) break;
      const clean = String(item || "").trim();
      if (!clean || seenIds.has(clean)) continue;
      seenIds.add(clean);
      hiddenWorkspaceIds.push(clean);
    }
  }
  const hiddenPathPrefixes = [];
  const seenPrefixes = /* @__PURE__ */ new Set();
  if (Array.isArray(src.hiddenPathPrefixes)) {
    for (const item of src.hiddenPathPrefixes) {
      if (hiddenPathPrefixes.length >= MAX_HIDDEN_PREFIXES) break;
      const clean = String(item || "").trim();
      const norm = normalizePathKey(clean);
      if (!clean || !norm || seenPrefixes.has(norm)) continue;
      seenPrefixes.add(norm);
      hiddenPathPrefixes.push(clean);
    }
  }
  const hiddenTitleKeywords = [];
  const seenKeywords = /* @__PURE__ */ new Set();
  if (Array.isArray(src.hiddenTitleKeywords)) {
    for (const item of src.hiddenTitleKeywords) {
      if (hiddenTitleKeywords.length >= MAX_HIDDEN_KEYWORDS) break;
      const clean = String(item || "").replace(/\s+/g, " ").trim().slice(0, MAX_KEYWORD_LEN);
      const norm = clean.toLowerCase();
      if (!clean || seenKeywords.has(norm)) continue;
      seenKeywords.add(norm);
      hiddenTitleKeywords.push(clean);
    }
  }
  return {
    hiddenWorkspaceIds,
    hiddenPathPrefixes,
    hiddenTitleKeywords,
    hideInternalByDefault: src.hideInternalByDefault !== false
  };
}
function isWorkspacePermanentlyExcluded(ws, settings) {
  if (!ws || !settings) return { excluded: false, byId: false, byPrefix: false };
  const id = String(ws.id || "").trim();
  const altId = String(ws.altId || "").trim();
  const byId = Boolean(
    id && settings.hiddenWorkspaceIds.includes(id) || altId && settings.hiddenWorkspaceIds.includes(altId)
  );
  let byPrefix = false;
  if (ws.path && settings.hiddenPathPrefixes.length > 0) {
    for (const prefix of settings.hiddenPathPrefixes) {
      if (isPathUnderPrefix(ws.path, prefix)) {
        byPrefix = true;
        break;
      }
    }
  }
  return { excluded: byId || byPrefix, byId, byPrefix };
}
function matchesHiddenTitleKeyword(candidates, settings) {
  const keywords = settings?.hiddenTitleKeywords;
  if (!Array.isArray(keywords) || keywords.length === 0) return false;
  const lowers = [];
  for (const raw of candidates) {
    const s = String(raw || "").trim().toLowerCase();
    if (s) lowers.push(s);
  }
  if (lowers.length === 0) return false;
  for (const kw of keywords) {
    const needle = kw.toLowerCase();
    if (!needle) continue;
    for (const hay of lowers) {
      if (hay.includes(needle)) return true;
    }
  }
  return false;
}
function createSettingsStore(dataDir) {
  const filePath = path4.join(dataDir, SETTINGS_FILENAME);
  let cached = null;
  let writeChain = Promise.resolve();
  async function load() {
    if (cached) return cached;
    try {
      const raw = await fsp3.readFile(filePath, "utf8");
      const clean = raw.replace(/^\uFEFF/, "");
      cached = sanitizeSessionCalSettings(JSON.parse(clean));
    } catch {
      cached = sanitizeSessionCalSettings(DEFAULT_SESSION_CAL_SETTINGS);
    }
    return cached;
  }
  async function save(next) {
    const task = async () => {
      const current = await load();
      const merged = sanitizeSessionCalSettings({ ...current, ...next });
      await atomicWriteFile(filePath, JSON.stringify(merged, null, 2) + "\n", "utf8");
      cached = merged;
      return merged;
    };
    const run = writeChain.then(task, task);
    writeChain = run.catch(() => {
    });
    return run;
  }
  return {
    getFilePath: () => filePath,
    load,
    save
  };
}

// src/host/schedule-service.ts
var MAX_SCAN_CONCURRENCY = 4;
var EVENT_PAGE_MAX_MESSAGES = 2e3;
var MAX_EVENT_PAGES_PER_SESSION = 60;
var HEAVY_SESSION_SEQ_THRESHOLD = 3e3;
var DEFAULT_BUDGET_MS = 1500;
var MAX_BUDGET_MS = 8e3;
var LIST_CALL_TIMEOUT_MS = 15e3;
var EVENT_CALL_TIMEOUT_MS = 25e3;
var SCAN_ERROR_COOLDOWN_MS = 3e4;
var PERMANENT_ERROR_COOLDOWN_MS = 10 * 6e4;
var MAX_COOLDOWN_ENTRIES = 1e3;
var ORPHAN_PRUNE_INTERVAL_MS = 10 * 6e4;
var BG_PERSIST_BATCH_DELAY_MS = 40;
var DETAIL_USER_MAX_CHARS = 1800;
var DETAIL_REPLY_MAX_CHARS = 600;
var PERMANENT_SCAN_ERROR_RE = /corrupt|zstandard|invalid.*log/i;
function makeTimeoutSignal(ms) {
  const timeout = Math.max(500, Math.floor(Number(ms) || EVENT_CALL_TIMEOUT_MS));
  try {
    if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
      return AbortSignal.timeout(timeout);
    }
  } catch {
  }
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeout);
  if (typeof timer.unref === "function") timer.unref();
  return ac.signal;
}
function asTimestampMs(val) {
  if (typeof val === "number" && Number.isFinite(val) && val >= 0) return val;
  if (typeof val === "string" && val.trim()) {
    const num = Number(val);
    if (Number.isFinite(num) && num >= 0) return num;
    const parsed = Date.parse(val);
    if (Number.isFinite(parsed) && parsed >= 0) return parsed;
  }
  return null;
}
function asNonNegNum(val) {
  if (val === null || val === void 0 || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) && n >= 0 ? n : null;
}
function baseFolderName(p) {
  const clean = String(p || "").replace(/[\\/]+$/, "");
  if (!clean) return "";
  return path5.win32.basename(clean) || path5.basename(clean) || clean;
}
function extractListArray(raw) {
  if (Array.isArray(raw))
    return raw.filter((x) => Boolean(x && typeof x === "object"));
  if (raw && typeof raw === "object") {
    const obj = raw;
    for (const key of ["sessions", "items", "list", "data"]) {
      if (Array.isArray(obj[key])) {
        return obj[key].filter(
          (x) => Boolean(x && typeof x === "object")
        );
      }
    }
  }
  return [];
}
function recordSeq(rec) {
  if (!rec || typeof rec !== "object") return 0;
  const r = rec;
  const ev = r.event && typeof r.event === "object" ? r.event : null;
  const raw = r.seq ?? (ev ? ev.seq : 0);
  return Math.max(0, Math.floor(Number(raw) || 0));
}
function createScheduleService(deps) {
  const now = typeof deps.now === "function" ? deps.now : () => Date.now();
  const onLog = typeof deps.onLog === "function" ? deps.onLog : () => {
  };
  let disposed = false;
  let revision = 1;
  const inFlightScans = /* @__PURE__ */ new Map();
  const scanErrorCooldown = /* @__PURE__ */ new Map();
  let activeScanCount = 0;
  let heavyInFlight = false;
  const scanWaiters = [];
  let bgDrainActive = false;
  let bgQueue = [];
  const bgPendingFull = [];
  const bgPendingTail = [];
  let bgPersistTimer = null;
  let lastOrphanPruneAt = 0;
  const warmResultCache = [];
  const MAX_WARM_CACHE_ENTRIES = 4;
  function sessionFingerprint(row) {
    return `${row.asOfSeq ?? 0}:${row.updatedAt || 0}:${row.running ? 1 : 0}`;
  }
  function isInErrorCooldown(row, nowMs) {
    const rec = scanErrorCooldown.get(row.sessionId);
    if (!rec) return false;
    if (rec.fingerprint !== sessionFingerprint(row)) {
      scanErrorCooldown.delete(row.sessionId);
      return false;
    }
    if (rec.untilTs <= nowMs) {
      scanErrorCooldown.delete(row.sessionId);
      return false;
    }
    return true;
  }
  function recordScanCooldown(row, errMsg) {
    if (scanErrorCooldown.size >= MAX_COOLDOWN_ENTRIES) {
      const oldest = scanErrorCooldown.keys().next().value;
      if (oldest !== void 0) scanErrorCooldown.delete(oldest);
    }
    const isPermanent = PERMANENT_SCAN_ERROR_RE.test(errMsg);
    scanErrorCooldown.set(row.sessionId, {
      fingerprint: sessionFingerprint(row),
      untilTs: now() + (isPermanent ? PERMANENT_ERROR_COOLDOWN_MS : SCAN_ERROR_COOLDOWN_MS)
    });
  }
  function pumpWaiters() {
    if (scanWaiters.length === 0) return;
    let idx = 0;
    while (idx < scanWaiters.length && activeScanCount < MAX_SCAN_CONCURRENCY) {
      const w = scanWaiters[idx];
      if (w.isHeavy && heavyInFlight) {
        idx += 1;
        continue;
      }
      scanWaiters.splice(idx, 1);
      w.resolve();
    }
  }
  async function acquireScanSlot(isHeavy) {
    while (activeScanCount >= MAX_SCAN_CONCURRENCY || isHeavy && heavyInFlight) {
      if (disposed) throw new Error("ScheduleService disposed");
      await new Promise((resolve) => {
        scanWaiters.push({ isHeavy, resolve });
      });
    }
    if (disposed) throw new Error("ScheduleService disposed");
    activeScanCount += 1;
    if (isHeavy) heavyInFlight = true;
  }
  function releaseScanSlot(isHeavy) {
    activeScanCount = Math.max(0, activeScanCount - 1);
    if (isHeavy) heavyInFlight = false;
    pumpWaiters();
  }
  async function persistOutcomesBatch(outcomes) {
    const fullEntries = [];
    const tailEntries = [];
    const toMark = [];
    const pendingPromises = [];
    for (const o of outcomes) {
      if (!o || !o.ok) continue;
      if (o.persisted) continue;
      if (o.persistPromise) {
        pendingPromises.push(o.persistPromise);
        continue;
      }
      if (o.fullEntry) {
        fullEntries.push(o.fullEntry);
        toMark.push(o);
      } else if (o.tailEntry) {
        tailEntries.push(o.tailEntry);
        toMark.push(o);
      }
    }
    if (toMark.length > 0) {
      const batchPromise = (async () => {
        if (fullEntries.length > 0) await deps.store.replaceSessionsBatch(fullEntries);
        if (tailEntries.length > 0) await deps.store.upsertSessionsTailBatch(tailEntries);
        for (const o of toMark) {
          o.persisted = true;
          o.persistPromise = null;
        }
        revision += 1;
      })().catch((err) => {
        for (const o of toMark) {
          if (o.persistPromise === batchPromise) o.persistPromise = null;
        }
        throw err;
      });
      for (const o of toMark) o.persistPromise = batchPromise;
      pendingPromises.push(batchPromise);
    }
    if (pendingPromises.length > 0) {
      await Promise.all(pendingPromises);
    }
    return toMark.length;
  }
  function flushBgPersistQueue() {
    if (bgPersistTimer !== null) {
      clearTimeout(bgPersistTimer);
      bgPersistTimer = null;
    }
    if (disposed) {
      bgPendingFull.length = 0;
      bgPendingTail.length = 0;
      return;
    }
    const full = bgPendingFull.splice(0, bgPendingFull.length);
    const tail = bgPendingTail.splice(0, bgPendingTail.length);
    if (full.length === 0 && tail.length === 0) return;
    void (async () => {
      try {
        if (full.length > 0) await deps.store.replaceSessionsBatch(full);
        if (tail.length > 0) await deps.store.upsertSessionsTailBatch(tail);
        revision += 1;
      } catch (err) {
        onLog({
          event: "schedule-bg-persist-error",
          message: String(err?.message || err).slice(0, 160)
        });
      }
    })();
  }
  function enqueueBgPersist(outcome) {
    if (disposed || !outcome || !outcome.ok || outcome.persisted || outcome.persistPromise) return;
    outcome.persisted = true;
    if (outcome.fullEntry) bgPendingFull.push(outcome.fullEntry);
    else if (outcome.tailEntry) bgPendingTail.push(outcome.tailEntry);
    else return;
    if (bgPendingFull.length + bgPendingTail.length >= 12) {
      flushBgPersistQueue();
      return;
    }
    if (bgPersistTimer === null) {
      bgPersistTimer = setTimeout(flushBgPersistQueue, BG_PERSIST_BATCH_DELAY_MS);
      if (typeof bgPersistTimer.unref === "function") bgPersistTimer.unref();
    }
  }
  async function readAllSessionEvents(sc, row, options = {}) {
    if (!sc || typeof sc.events !== "function") {
      return { records: [], maxSeq: 0, minSeq: 0, complete: false, reachedFloor: false };
    }
    const stopAtSeq = typeof options.stopAtSeq === "number" && options.stopAtSeq > 1 ? Math.floor(options.stopAtSeq) : 0;
    const address = buildSessionAddress(row.sessionId, row.parentSessionId, row.origin, row.isSubagent);
    const collected = [];
    const seenSeqs = /* @__PURE__ */ new Set();
    let beforeSeq = void 0;
    let maxSeq = 0;
    let overallMinSeq = Infinity;
    let complete = false;
    let reachedFloor = false;
    for (let page = 0; page < MAX_EVENT_PAGES_PER_SESSION; page += 1) {
      if (disposed) {
        return {
          records: collected,
          maxSeq,
          minSeq: Number.isFinite(overallMinSeq) ? overallMinSeq : 0,
          complete: false,
          reachedFloor: false
        };
      }
      const req = {
        address,
        maxMessages: EVENT_PAGE_MAX_MESSAGES
      };
      if (beforeSeq !== void 0) req.beforeSeq = beforeSeq;
      const res = await sc.events(req, makeTimeoutSignal(EVENT_CALL_TIMEOUT_MS));
      const records = Array.isArray(res) ? res : Array.isArray(res?.records) ? res.records : Array.isArray(res?.events) ? res.events : [];
      if (!Array.isArray(res) && Number(res?.asOfSeq) > maxSeq) {
        maxSeq = Math.floor(Number(res.asOfSeq) || 0);
      }
      if (records.length === 0) {
        complete = true;
        break;
      }
      let pageMinSeq = Infinity;
      for (const rec of records) {
        const s = recordSeq(rec);
        if (s > 0 && s < pageMinSeq) pageMinSeq = s;
        if (s > 0 && s < overallMinSeq) overallMinSeq = s;
        if (s > maxSeq) maxSeq = s;
        if (s > 0 && seenSeqs.has(s)) continue;
        if (s > 0) seenSeqs.add(s);
        collected.push(rec);
      }
      if (stopAtSeq > 0 && Number.isFinite(pageMinSeq) && pageMinSeq <= stopAtSeq) {
        reachedFloor = true;
        complete = true;
        break;
      }
      const hasMore = Boolean(res && !Array.isArray(res) && res.hasMore);
      if (!hasMore || !Number.isFinite(pageMinSeq) || pageMinSeq <= 1 || beforeSeq !== void 0 && pageMinSeq >= beforeSeq) {
        complete = true;
        if (stopAtSeq > 0 && Number.isFinite(overallMinSeq) && overallMinSeq <= stopAtSeq) {
          reachedFloor = true;
        }
        break;
      }
      beforeSeq = pageMinSeq;
    }
    collected.sort((a, b) => recordSeq(a) - recordSeq(b));
    return {
      records: collected,
      maxSeq,
      minSeq: Number.isFinite(overallMinSeq) ? overallMinSeq : 0,
      complete,
      reachedFloor
    };
  }
  function mapExtractedTurnsForStore(turns, running, turnOffset = 0) {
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
      isInFlight: Boolean(running && t.isInFlight)
    }));
  }
  function startOrJoinSessionScan(sc, row, tailAnchor) {
    const existing = inFlightScans.get(row.sessionId);
    if (existing) return existing;
    const canTryTail = Boolean(tailAnchor && tailAnchor.startSeq > 1);
    const isHeavy = !canTryTail && (row.asOfSeq || 0) > HEAVY_SESSION_SEQ_THRESHOLD;
    const promise = (async () => {
      let slotAcquired = false;
      try {
        await acquireScanSlot(isHeavy);
        slotAcquired = true;
        if (canTryTail && tailAnchor) {
          const tailRead = await readAllSessionEvents(sc, row, { stopAtSeq: tailAnchor.startSeq });
          if (tailRead.complete && tailRead.reachedFloor && tailRead.records.length > 0) {
            const tailRecords = tailRead.records.filter((rec) => recordSeq(rec) >= tailAnchor.startSeq);
            const tailTurns = extractTurnsFromEventRecords(tailRecords, { includeInFlight: true });
            if (tailTurns.length > 0) {
              const effectiveAsOfSeq2 = Math.max(row.asOfSeq || 0, tailRead.maxSeq || 0);
              scanErrorCooldown.delete(row.sessionId);
              return {
                ok: true,
                complete: true,
                tailEntry: {
                  sessionId: row.sessionId,
                  workspaceKey: row.cwdKey || row.workspaceId,
                  asOfSeq: effectiveAsOfSeq2,
                  hasInFlight: row.running === true,
                  floorStartSeq: tailAnchor.startSeq,
                  turns: mapExtractedTurnsForStore(tailTurns, row.running === true, tailAnchor.turn)
                }
              };
            }
          }
        }
        const read = await readAllSessionEvents(sc, row);
        if (!read.complete) {
          onLog({ event: "schedule-scan-incomplete", sessionId: row.sessionId, count: read.records.length });
          return { ok: false, complete: false };
        }
        const turns = extractTurnsFromEventRecords(read.records, { includeInFlight: true });
        const effectiveAsOfSeq = Math.max(row.asOfSeq || 0, read.maxSeq || 0);
        scanErrorCooldown.delete(row.sessionId);
        return {
          ok: true,
          complete: true,
          fullEntry: {
            sessionId: row.sessionId,
            workspaceKey: row.cwdKey || row.workspaceId,
            asOfSeq: effectiveAsOfSeq,
            hasInFlight: row.running === true,
            turns: mapExtractedTurnsForStore(turns, row.running === true)
          }
        };
      } catch (err) {
        if (!disposed) {
          const msg = String(err?.message || err).slice(0, 200);
          recordScanCooldown(row, msg);
          onLog({
            event: "schedule-scan-error",
            sessionId: row.sessionId,
            message: msg
          });
        }
        return { ok: false, complete: false };
      } finally {
        if (slotAcquired) releaseScanSlot(isHeavy);
        inFlightScans.delete(row.sessionId);
      }
    })();
    inFlightScans.set(row.sessionId, promise);
    return promise;
  }
  function scheduleBackgroundDrain(sc, remaining, anchors) {
    if (disposed || remaining.length === 0) return;
    bgQueue = remaining.map((row) => ({ sc, row, anchor: anchors.get(row.sessionId) }));
    if (bgDrainActive) return;
    bgDrainActive = true;
    const runWorker = async () => {
      while (!disposed && bgQueue.length > 0) {
        const next = bgQueue.shift();
        if (!next) break;
        if (isInErrorCooldown(next.row, now())) continue;
        const outcome = await startOrJoinSessionScan(next.sc, next.row, next.anchor);
        enqueueBgPersist(outcome);
      }
    };
    void Promise.all(Array.from({ length: MAX_SCAN_CONCURRENCY }, () => runWorker())).finally(() => {
      bgDrainActive = false;
      flushBgPersistQueue();
    });
  }
  function matchWorkspaceForPath(rawPath, byPathKey, list) {
    const key = normalizePathKey(rawPath);
    if (!key) return null;
    const exact = byPathKey.get(key);
    if (exact) return exact;
    let best = null;
    let bestLen = 0;
    for (const w of list) {
      if (w.pathKey && key.startsWith(`${w.pathKey}/`) && w.pathKey.length > bestLen) {
        best = w;
        bestLen = w.pathKey.length;
      }
    }
    return best;
  }
  async function resolveCatalog(includeInternalEffective) {
    if (typeof deps.ensureWorkspaces === "function") {
      await deps.ensureWorkspaces().catch(() => {
      });
    }
    const settings = await deps.settingsStore.load();
    const rawWorkspaces = deps.getWorkspaces() || [];
    const internalClass = classifyInternalWorkspaces(rawWorkspaces);
    const archivedSet = new Set(deps.getArchivedSessionIds() || []);
    const wsById = /* @__PURE__ */ new Map();
    const wsByPathKey = /* @__PURE__ */ new Map();
    const sessionMemberWs = /* @__PURE__ */ new Map();
    const allWorkspaces = [];
    for (const raw of rawWorkspaces) {
      if (!raw || typeof raw !== "object") continue;
      const id = String(raw.workspaceId || raw.id || raw.path || "").trim();
      if (!id) continue;
      const altId = raw.workspaceId && raw.id && String(raw.workspaceId) !== String(raw.id) ? String(raw.id).trim() : "";
      const wsPath = typeof raw.path === "string" ? raw.path : "";
      const pathKey = normalizePathKey(wsPath);
      const name = String(raw.title || raw.name || baseFolderName(wsPath) || id).trim();
      const isInternal = internalClass.internalWorkspaceIds.has(id) || altId !== "" && internalClass.internalWorkspaceIds.has(altId) || internalClass.isInternalPath(wsPath);
      const excl = isWorkspacePermanentlyExcluded({ id, altId, path: wsPath }, settings);
      const entry = {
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
        hiddenByPrefix: excl.byPrefix
      };
      allWorkspaces.push(entry);
      wsById.set(id, entry);
      if (altId) wsById.set(altId, entry);
      if (pathKey && !wsByPathKey.has(pathKey)) wsByPathKey.set(pathKey, entry);
      if (Array.isArray(raw.sessionIds)) {
        for (const sid of raw.sessionIds) {
          if (typeof sid === "string" && sid) sessionMemberWs.set(sid, entry);
        }
      }
    }
    const sc = deps.getSessionController();
    let rawSessions = [];
    if (sc && typeof sc.list === "function") {
      try {
        const res = await sc.list(
          { includeArchived: true, includeBlank: false },
          makeTimeoutSignal(LIST_CALL_TIMEOUT_MS)
        );
        rawSessions = extractListArray(res);
      } catch (err) {
        onLog({
          event: "schedule-session-list-error",
          message: String(err?.message || err).slice(0, 200)
        });
      }
    }
    const hasWorkspaceMembershipTruth = rawWorkspaces.some((w) => w && Array.isArray(w.sessionIds));
    const parentBySessionId = /* @__PURE__ */ new Map();
    for (const item of rawSessions) {
      const sid = String(item.sessionId || item.id || "").trim();
      const pid = typeof item.parentSessionId === "string" ? item.parentSessionId.trim() : "";
      if (sid && pid && pid !== sid) parentBySessionId.set(sid, pid);
    }
    const resolveAncestorMemberWs = (startParentId) => {
      let cur = startParentId;
      const visited = /* @__PURE__ */ new Set();
      for (let depth = 0; depth < 16 && cur; depth += 1) {
        if (visited.has(cur)) break;
        visited.add(cur);
        const hit = sessionMemberWs.get(cur);
        if (hit) return hit;
        cur = parentBySessionId.get(cur) || "";
      }
      return null;
    };
    const sessions = [];
    for (const item of rawSessions) {
      const sessionId = String(item.sessionId || item.id || "").trim();
      if (!sessionId) continue;
      const cwd = typeof item.cwd === "string" ? item.cwd : "";
      const cwdKey = normalizePathKey(cwd);
      const projections = item.projections && typeof item.projections === "object" ? item.projections : null;
      const values = projections && projections.values && typeof projections.values === "object" ? projections.values : null;
      const meta = values && values.sessionListMetadata && typeof values.sessionListMetadata === "object" ? values.sessionListMetadata : null;
      const parentSessionId = typeof item.parentSessionId === "string" ? item.parentSessionId.trim() : "";
      const origin = normalizeSessionOrigin(item.origin);
      const memberWs = sessionMemberWs.get(sessionId) || null;
      let ws = memberWs;
      if (!ws && hasWorkspaceMembershipTruth) {
        if (parentSessionId && (origin === "side" || origin === "subagent" || origin === null)) {
          ws = resolveAncestorMemberWs(parentSessionId);
        }
        if (!ws) continue;
      } else if (!ws) {
        ws = cwd ? matchWorkspaceForPath(cwd, wsByPathKey, allWorkspaces) : null;
        if (!ws) continue;
      }
      const createdAt = asTimestampMs(item.createdAt);
      const lastPromptAt = asTimestampMs(meta?.lastPromptAt);
      const updatedAt = asTimestampMs(item.updatedAt) ?? lastPromptAt ?? createdAt ?? 0;
      const wsId = ws.id;
      const wsName = ws.name;
      const wsPath = ws.path;
      const title = readProjectionTitle(values) || String(item.title || "").trim();
      const isInternal = Boolean(ws.isInternal || internalClass.isInternalPath(cwd));
      const exclCheck = ws.permanentlyExcluded || matchesHiddenTitleKeyword([title], settings);
      if (updatedAt > ws.updatedAt) ws.updatedAt = updatedAt;
      if (createdAt && (ws.createdAt === 0 || createdAt < ws.createdAt)) ws.createdAt = createdAt;
      const row = {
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
        isSidechat: isSideConversationSession({ origin: origin || void 0 }),
        isSubagent: isSubagentSession({
          origin: origin || void 0,
          parentSessionId,
          workspaceMember: Boolean(memberWs)
        }),
        isInternal,
        archived: archivedSet.has(sessionId),
        permanentlyExcluded: exclCheck
      };
      sessions.push(row);
    }
    const excludedRootIds = new Set(sessions.filter((s) => s.permanentlyExcluded).map((s) => s.sessionId));
    if (excludedRootIds.size > 0) {
      const expandedExcluded = expandHiddenWithDescendants(sessions, excludedRootIds);
      for (const s of sessions) {
        if (expandedExcluded.has(s.sessionId)) s.permanentlyExcluded = true;
      }
    }
    const defaultSwatchById = assignCollisionFreeSwatches(allWorkspaces);
    const visibleWorkspaces = allWorkspaces.filter((w) => !w.permanentlyExcluded && (includeInternalEffective || !w.isInternal)).map((w) => ({
      id: w.id,
      name: w.name,
      path: w.path,
      createdAt: w.createdAt,
      updatedAt: w.updatedAt,
      isInternal: w.isInternal,
      defaultSwatch: defaultSwatchById.get(w.id) || defaultSwatchForWorkspaceKey(w.path || w.id)
    }));
    return { settings, allWorkspaces, visibleWorkspaces, sessions };
  }
  async function listKnownWorkspaces() {
    const catalog = await resolveCatalog(true);
    return catalog.allWorkspaces.slice().sort((a, b) => b.updatedAt - a.updatedAt || a.name.localeCompare(b.name)).map((w) => ({
      id: w.id,
      name: w.name,
      path: w.path,
      isInternal: w.isInternal,
      hiddenById: w.hiddenById,
      hiddenByPrefix: w.hiddenByPrefix
    }));
  }
  async function getSchedule(rawParams = {}) {
    const sc = deps.getSessionController();
    if (!sc || typeof sc.list !== "function") {
      return {
        ok: true,
        available: false,
        partial: false,
        syncedCount: 0,
        totalCandidates: 0,
        revision,
        workspaces: [],
        blocks: [],
        monthPips: {}
      };
    }
    const nowMs = now();
    const tzOffsetMin = resolveTzOffsetMin(rawParams.tzOffsetMin);
    const gapMinutes = clampGapMinutes(rawParams.gapMinutes);
    const includeArchived = rawParams.includeArchived !== false;
    const hideShortBlocks = rawParams.hideShortBlocks === true;
    const includeSidechat = rawParams.includeSidechat === true;
    const includeSubagent = rawParams.includeSubagent === true;
    const budgetMs = Math.max(
      200,
      Math.min(MAX_BUDGET_MS, Math.floor(Number(rawParams.budgetMs) || DEFAULT_BUDGET_MS))
    );
    const rangeStartMs = Math.max(0, Math.floor(Number(rawParams.rangeStartMs) || nowMs - 30 * 864e5));
    const rangeEndMs = Math.max(
      rangeStartMs,
      Math.floor(Number(rawParams.rangeEndMs) || nowMs + 7 * 864e5)
    );
    const monthStartMs = Math.max(0, Math.floor(Number(rawParams.monthStartMs) || rangeStartMs));
    const monthEndMs = Math.max(monthStartMs, Math.floor(Number(rawParams.monthEndMs) || rangeEndMs));
    const visibleStartMs = Math.max(0, Math.floor(Number(rawParams.visibleStartMs) || rangeStartMs));
    const visibleEndMs = Math.max(visibleStartMs, Math.floor(Number(rawParams.visibleEndMs) || rangeEndMs));
    const queryMinMs = Math.min(rangeStartMs, monthStartMs);
    const queryMaxMs = Math.max(rangeEndMs, monthEndMs);
    const settings = await deps.settingsStore.load();
    const includeInternalEffective = typeof rawParams.includeInternal === "boolean" ? rawParams.includeInternal : settings.hideInternalByDefault === false;
    const catalog = await resolveCatalog(includeInternalEffective);
    if (!disposed && catalog.sessions.length > 0 && nowMs - lastOrphanPruneAt >= ORPHAN_PRUNE_INTERVAL_MS) {
      lastOrphanPruneAt = nowMs;
      const liveIds = new Set(catalog.sessions.map((s) => s.sessionId));
      void deps.store.pruneOrphanedSessions(liveIds).catch(() => {
      });
    }
    const eligibleSessions = catalog.sessions.filter((s) => {
      if (s.permanentlyExcluded) return false;
      if (s.blank && !s.running) return false;
      if (!includeInternalEffective && s.isInternal) return false;
      if (!includeArchived && s.archived) return false;
      if (!includeSidechat && s.isSidechat) return false;
      if (!includeSubagent && s.isSubagent) return false;
      return true;
    });
    const candidates = eligibleSessions.filter((s) => {
      if (s.running) return true;
      const inWindow = (s.updatedAt === 0 || s.updatedAt >= queryMinMs) && (s.createdAt === null || s.createdAt <= queryMaxMs);
      return inWindow;
    });
    const candidateIds = candidates.map((s) => s.sessionId);
    const metas = await deps.store.getSessionMetas(candidateIds);
    const stale = [];
    const incrementalCandidateIds = [];
    let syncedCount = 0;
    for (const s of candidates) {
      const m = metas.get(s.sessionId);
      const isFresh = Boolean(m) && m.schemaVersion >= SCHEDULE_INDEX_SCHEMA_VERSION && !m.hasInFlight && !s.running && (s.asOfSeq !== null && s.asOfSeq > 0 ? m.asOfSeq >= s.asOfSeq : m.updatedAt >= s.updatedAt);
      if (isFresh) {
        syncedCount += 1;
      } else if (isInErrorCooldown(s, nowMs)) {
        syncedCount += 1;
      } else {
        stale.push(s);
        if (m && m.schemaVersion >= SCHEDULE_INDEX_SCHEMA_VERSION && m.turnCount > 0 && m.asOfSeq > 0 && (s.asOfSeq === null || s.asOfSeq >= m.asOfSeq)) {
          incrementalCandidateIds.push(s.sessionId);
        }
      }
    }
    const lastTurnAnchors = incrementalCandidateIds.length > 0 ? await deps.store.getSessionLastTurns(incrementalCandidateIds) : /* @__PURE__ */ new Map();
    const isInVisibleWindow = (s) => s.running || (s.updatedAt === 0 || s.updatedAt >= visibleStartMs) && (s.createdAt === null || s.createdAt <= visibleEndMs);
    stale.sort((a, b) => {
      const aVis = isInVisibleWindow(a) ? 0 : 1;
      const bVis = isInVisibleWindow(b) ? 0 : 1;
      if (aVis !== bVis) return aVis - bVis;
      const aInFlight = inFlightScans.has(a.sessionId) ? 1 : 0;
      const bInFlight = inFlightScans.has(b.sessionId) ? 1 : 0;
      if (aInFlight !== bInFlight) return aInFlight - bInFlight;
      const aHeavy = !lastTurnAnchors.has(a.sessionId) && (a.asOfSeq || 0) > HEAVY_SESSION_SEQ_THRESHOLD ? 1 : 0;
      const bHeavy = !lastTurnAnchors.has(b.sessionId) && (b.asOfSeq || 0) > HEAVY_SESSION_SEQ_THRESHOLD ? 1 : 0;
      if (aHeavy !== bHeavy) return aHeavy - bHeavy;
      return b.updatedAt - a.updatedAt;
    });
    let partial = false;
    let persistedCount = 0;
    if (stale.length > 0) {
      const deadline = now() + budgetMs;
      let nextIdx = 0;
      const settledOutcomes = [];
      let budgetExpired = false;
      const launchNext = () => {
        if (disposed || nextIdx >= stale.length || now() >= deadline) return null;
        const target = stale[nextIdx++];
        const anchor = lastTurnAnchors.get(target.sessionId);
        return startOrJoinSessionScan(sc, target, anchor).then((res) => {
          if (res.ok) {
            if (budgetExpired) {
              enqueueBgPersist(res);
            } else {
              syncedCount += 1;
              settledOutcomes.push(res);
            }
          }
        });
      };
      const activePromises = /* @__PURE__ */ new Set();
      const fillSlots = () => {
        while (activePromises.size < MAX_SCAN_CONCURRENCY && nextIdx < stale.length && now() < deadline) {
          const p = launchNext();
          if (!p) break;
          const tracked = p.finally(() => {
            activePromises.delete(tracked);
          });
          activePromises.add(tracked);
        }
      };
      fillSlots();
      while (!disposed && activePromises.size > 0 && now() < deadline) {
        const remaining = Math.max(10, deadline - now());
        let timerId = null;
        let raceResult;
        try {
          raceResult = await Promise.race([
            Promise.race(Array.from(activePromises)).then(() => "settled"),
            new Promise((resolve) => {
              timerId = setTimeout(() => resolve("timeout"), remaining);
            })
          ]);
        } finally {
          if (timerId !== null) clearTimeout(timerId);
        }
        if (raceResult === "timeout") break;
        fillSlots();
      }
      budgetExpired = true;
      if (settledOutcomes.length > 0) {
        persistedCount = await persistOutcomesBatch(settledOutcomes);
      }
      if (nextIdx < stale.length || activePromises.size > 0) {
        partial = true;
        if (!disposed && nextIdx < stale.length) {
          scheduleBackgroundDrain(sc, stale.slice(nextIdx), lastTurnAnchors);
        }
      }
    }
    const hasRunningCandidate = candidates.some((s) => s.running);
    const canUseWarmCache = !partial && persistedCount === 0 && !hasRunningCandidate;
    let warmCacheKey = "";
    if (canUseWarmCache) {
      const candSig = candidates.map((s) => `${s.sessionId}:${s.archived ? 1 : 0}:${s.workspaceId}:${s.title}`).join("\n");
      const kwSig = (settings.hiddenTitleKeywords || []).join("");
      warmCacheKey = `${revision}|${queryMinMs}:${queryMaxMs}|${gapMinutes}|${tzOffsetMin}|${hideShortBlocks ? 1 : 0}|${kwSig}|${candSig}`;
      const hitIdx = warmResultCache.findIndex((c) => c.key === warmCacheKey);
      if (hitIdx >= 0) {
        const hit = warmResultCache[hitIdx];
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
          hideInternalByDefault: settings.hideInternalByDefault
        };
      }
    }
    const allWindowTurns = await deps.store.getTurnsInWindow({
      sessionIds: candidateIds,
      startMs: queryMinMs,
      endMs: queryMaxMs
    });
    const turnsBySid = /* @__PURE__ */ new Map();
    for (const t of allWindowTurns) {
      let arr = turnsBySid.get(t.sessionId);
      if (!arr) {
        arr = [];
        turnsBySid.set(t.sessionId, arr);
      }
      arr.push(t);
    }
    const freshMetas = persistedCount > 0 ? await deps.store.getSessionMetas(Array.from(turnsBySid.keys())) : metas;
    const sessionById = new Map(candidates.map((s) => [s.sessionId, s]));
    const visibleTurnsBySid = /* @__PURE__ */ new Map();
    for (const [sid, turns] of turnsBySid.entries()) {
      const s = sessionById.get(sid);
      if (!s) continue;
      const meta = freshMetas.get(sid);
      if (matchesHiddenTitleKeyword([s.title, meta?.openingPrompt, turns[0]?.userPreview], settings)) {
        continue;
      }
      visibleTurnsBySid.set(sid, turns);
    }
    const ownershipEntries = Array.from(visibleTurnsBySid.entries()).map(([sid, turns]) => {
      const s = sessionById.get(sid);
      const meta = freshMetas.get(sid);
      return {
        sessionId: sid,
        turnCount: Math.max(turns.length, meta?.turnCount || 0),
        updatedAt: Math.max(s?.updatedAt || 0, meta?.maxTs || 0),
        turns
      };
    });
    const { ownerByFp, sharedCountByFp } = analyzeCrossSessionTurnOwnership(ownershipEntries);
    const blocks = [];
    for (const [sid, rawTurns] of visibleTurnsBySid.entries()) {
      const s = sessionById.get(sid);
      if (!s) continue;
      const forkInfo = s.parentSessionId ? { parentSessionId: s.parentSessionId, isSidechat: s.isSidechat } : null;
      const deduped = filterForkInheritedTurns(rawTurns, {
        sessionId: sid,
        forkInfo: s.parentSessionId ? { parentSessionId: s.parentSessionId, createdAt: s.createdAt || 0 } : null,
        ownerByFp,
        sharedCountByFp
      });
      if (deduped.turns.length === 0) continue;
      if (matchesHiddenTitleKeyword([s.title, deduped.turns[0]?.userPreview], settings)) continue;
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
        hideShortBlocks
      });
      for (const b of sessionBlocks) {
        if (matchesHiddenTitleKeyword([b.sessionTitle, b.title], settings)) continue;
        blocks.push(b);
      }
    }
    blocks.sort((a, b) => a.startTs - b.startTs || a.sessionId.localeCompare(b.sessionId));
    const wsSwatchMap = /* @__PURE__ */ new Map();
    for (const w of catalog.visibleWorkspaces) wsSwatchMap.set(w.id, w.defaultSwatch);
    const monthPips = buildMonthPips(blocks, wsSwatchMap);
    if (canUseWarmCache && warmCacheKey) {
      warmResultCache.push({ key: warmCacheKey, blocks, monthPips });
      if (warmResultCache.length > MAX_WARM_CACHE_ENTRIES) warmResultCache.shift();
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
      hideInternalByDefault: settings.hideInternalByDefault
    };
  }
  async function getScheduleDetail(params) {
    const sid = String(params?.sessionId || "").trim();
    if (!sid) return { ok: false, error: "Missing sessionId" };
    const catalog = await resolveCatalog(true);
    const row = catalog.sessions.find((s) => s.sessionId === sid);
    if (!row || row.permanentlyExcluded) {
      return { ok: false, error: "Session not found or excluded" };
    }
    const lo = Math.max(0, Math.floor(Number(params.startSeq) || 0));
    const hi = Math.max(0, Math.floor(Number(params.endSeq) || 0));
    const storedMeta = (await deps.store.getSessionMetas([sid])).get(sid);
    if (matchesHiddenTitleKeyword([row.title, storedMeta?.openingPrompt], catalog.settings)) {
      return { ok: false, error: "Session not found or excluded" };
    }
    const cachedTurns = await deps.store.getSessionTurns(sid);
    const cachedSliced = lo > 0 && hi >= lo ? cachedTurns.filter((t) => t.endSeq >= lo && t.startSeq <= hi) : cachedTurns;
    const metaIsFresh = Boolean(storedMeta) && storedMeta.schemaVersion >= SCHEDULE_INDEX_SCHEMA_VERSION && !storedMeta.hasInFlight && !row.running && (row.asOfSeq !== null && row.asOfSeq > 0 ? storedMeta.asOfSeq >= row.asOfSeq : storedMeta.updatedAt >= row.updatedAt);
    const hasTruncatedPreview = cachedSliced.some(
      (t) => t.userPreview.length >= USER_PREVIEW_MAX - 2 || t.replyPreview.length >= REPLY_PREVIEW_MAX - 2
    );
    const sc = deps.getSessionController();
    let rawTurns = [];
    if (metaIsFresh && cachedSliced.length > 0 && !hasTruncatedPreview) {
      rawTurns = cachedTurns;
    } else if (!disposed && sc && typeof sc.events === "function") {
      let slotAcquired = false;
      try {
        await acquireScanSlot(false);
        slotAcquired = true;
        const canBoundRead = lo > 1 && (catalog.settings.hiddenTitleKeywords.length === 0 || Boolean(storedMeta?.openingPrompt));
        const read = await readAllSessionEvents(sc, row, canBoundRead ? { stopAtSeq: lo } : {});
        if (read.records.length > 0) {
          const extracted = extractTurnsFromEventRecords(read.records, { includeInFlight: true });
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
            isInFlight: Boolean(row.running && t.isInFlight)
          }));
        }
      } catch (err) {
        onLog({
          event: "schedule-detail-events-fallback",
          sessionId: sid,
          message: String(err?.message || err).slice(0, 160)
        });
      } finally {
        if (slotAcquired) releaseScanSlot(false);
      }
    }
    if (rawTurns.length === 0) {
      rawTurns = cachedTurns;
    }
    const sessionOpeningPrompt = storedMeta?.openingPrompt || rawTurns.find((t) => t.userPreview && t.triggerKind === "human")?.userPreview || rawTurns[0]?.userPreview || "";
    if (matchesHiddenTitleKeyword([row.title, sessionOpeningPrompt], catalog.settings)) {
      return { ok: false, error: "Session not found or excluded" };
    }
    const sliced = lo > 0 && hi >= lo ? rawTurns.filter((t) => t.endSeq >= lo && t.startSeq <= hi) : rawTurns;
    const folded = foldSystemWakeupTurns(sliced, {
      sessionTitle: row.title,
      maxUserChars: DETAIL_USER_MAX_CHARS,
      maxReplyChars: DETAIL_REPLY_MAX_CHARS
    });
    if (matchesHiddenTitleKeyword([row.title, folded[0]?.userPreview], catalog.settings)) {
      return { ok: false, error: "Session not found or excluded" };
    }
    const fileSet = /* @__PURE__ */ new Set();
    const detailTurns = folded.map((m) => {
      for (const f of m.files) fileSet.add(f);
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
        isInFlight: m.isInFlight
      };
    });
    const files = Array.from(fileSet);
    const foldedWakeupCount = folded.reduce((sum, m) => sum + m.foldedCount, 0);
    return {
      ok: true,
      session: {
        id: row.sessionId,
        title: row.title || folded[0] && folded[0].userPreview || row.sessionId.slice(0, 8),
        workspaceId: row.workspaceId,
        workspaceName: row.workspaceName,
        workspacePath: row.workspacePath,
        archived: row.archived,
        isLive: row.running,
        isSidechat: row.isSidechat,
        isSubagent: row.isSubagent,
        isInternal: row.isInternal,
        forkInfo: row.parentSessionId ? { parentSessionId: row.parentSessionId, isSidechat: row.isSidechat } : null
      },
      block: {
        startSeq: sliced[0]?.startSeq || lo,
        endSeq: sliced[sliced.length - 1]?.endSeq || hi,
        turnCount: sliced.length,
        messageCount: detailTurns.length,
        foldedWakeupCount
      },
      turns: detailTurns,
      files
    };
  }
  return {
    getSchedule,
    getScheduleDetail,
    listKnownWorkspaces,
    invalidateRevision() {
      revision += 1;
      warmResultCache.length = 0;
    },
    dispose() {
      disposed = true;
      warmResultCache.length = 0;
      bgQueue = [];
      if (bgPersistTimer !== null) {
        clearTimeout(bgPersistTimer);
        bgPersistTimer = null;
      }
      bgPendingFull.length = 0;
      bgPendingTail.length = 0;
      inFlightScans.clear();
      while (scanWaiters.length > 0) {
        const w = scanWaiters.shift();
        if (w) w.resolve();
      }
    }
  };
}

// src/host/shared-session-list.ts
function createSharedSessionList(options) {
  const ttlMs = Math.max(0, Math.floor(Number(options.ttlMs ?? 800) || 0));
  const now = typeof options.now === "function" ? options.now : () => Date.now();
  const listFn = options.listFn;
  let cachedValue;
  let hasCache = false;
  let cachedAt = 0;
  let inFlight = null;
  async function get(opts = {}) {
    if (!opts.force && hasCache && now() - cachedAt <= ttlMs) {
      return cachedValue;
    }
    if (inFlight) return inFlight;
    inFlight = Promise.resolve().then(() => listFn()).then((value) => {
      cachedValue = value;
      hasCache = true;
      cachedAt = now();
      inFlight = null;
      return value;
    }).catch((err) => {
      inFlight = null;
      throw err;
    });
    return inFlight;
  }
  function invalidate() {
    hasCache = false;
    cachedAt = 0;
  }
  return { get, invalidate };
}

// src/host/index.ts
var inject = ["webServer"];
var MAX_LOG_BYTES = 200 * 1024;
function defaultDataDirectory(env = process.env) {
  const override = env.DSH_SESSION_CAL_DATA_DIR;
  if (override && override.trim()) return path6.resolve(override.trim());
  const base = env.LOCALAPPDATA || env.XDG_DATA_HOME || env.APPDATA || path6.join(os.homedir(), ".local", "share");
  return path6.join(base, "dsh-session-cal");
}
function apply(ctx) {
  const dataDir = defaultDataDirectory();
  const logFile = path6.join(dataDir, "host-log.jsonl");
  const log = (entry) => {
    try {
      if (ctx.logger && typeof ctx.logger.warn === "function" && String(entry.event || "").includes("error")) {
        ctx.logger.warn("[dsh-session-cal]", entry);
      }
      fs2.mkdirSync(dataDir, { recursive: true });
      try {
        const st = fs2.statSync(logFile);
        if (st.size > MAX_LOG_BYTES) {
          fs2.renameSync(logFile, `${logFile}.1`);
        }
      } catch {
      }
      fs2.appendFileSync(logFile, JSON.stringify({ ts: Date.now(), ...entry }) + "\n", "utf8");
    } catch {
    }
  };
  const settingsStore = createSettingsStore(dataDir);
  const scheduleStore = createScheduleStore({ dataDir, onLog: log });
  let workspaceSnapshot = {
    items: [],
    archivedSessionIds: []
  };
  let workspaceReady = false;
  let workspacePump = null;
  let disposed = false;
  const baselineWaiters = [];
  function wakeBaselineWaiters() {
    while (baselineWaiters.length > 0) {
      const fn = baselineWaiters.shift();
      if (fn) fn();
    }
  }
  function applyWorkspaceFrame(frame) {
    if (!frame || typeof frame !== "object" || !frame.type) return;
    const type = String(frame.type);
    if (type === "baseline" || type === "replace") {
      const value = frame.value && typeof frame.value === "object" ? frame.value : {};
      workspaceSnapshot = {
        items: Array.isArray(value.items) ? value.items : [],
        archivedSessionIds: Array.isArray(value.archivedSessionIds) ? value.archivedSessionIds.map((id) => String(id)).filter(Boolean) : []
      };
      workspaceReady = true;
      wakeBaselineWaiters();
      sharedSessionList.invalidate();
      return;
    }
    if (type === "archived") {
      workspaceSnapshot.archivedSessionIds = Array.isArray(frame.archivedSessionIds) ? frame.archivedSessionIds.map((id) => String(id)).filter(Boolean) : [];
      workspaceReady = true;
      wakeBaselineWaiters();
      sharedSessionList.invalidate();
      return;
    }
    if (type === "upsert") {
      const view = frame.workspace;
      if (!view) return;
      const wid = String(view.workspaceId || view.id || "");
      workspaceSnapshot.items = workspaceSnapshot.items.filter((item) => String(item.workspaceId || item.id || "") !== wid).concat([view]);
      sharedSessionList.invalidate();
      return;
    }
    if (type === "remove") {
      const wid = String(frame.workspaceId || "");
      workspaceSnapshot.items = workspaceSnapshot.items.filter(
        (item) => String(item.workspaceId || item.id || "") !== wid
      );
      sharedSessionList.invalidate();
      return;
    }
    if (type === "order" && Array.isArray(frame.workspaceIds)) {
      const byId = new Map(
        workspaceSnapshot.items.map((item) => [String(item.workspaceId || item.id || ""), item])
      );
      workspaceSnapshot.items = frame.workspaceIds.map((id) => byId.get(String(id))).filter((x) => Boolean(x));
    }
  }
  function startWorkspacePump() {
    if (disposed) return false;
    if (workspacePump) return true;
    const controller = hostGet(ctx, "workspaceController");
    if (!controller || typeof controller.follow !== "function") {
      return false;
    }
    const ac = new AbortController();
    workspacePump = ac;
    let iterable;
    try {
      iterable = controller.follow(ac.signal);
    } catch (err) {
      workspacePump = null;
      log({ event: "workspace-pump-error", message: String(err?.message || err) });
      wakeBaselineWaiters();
      return false;
    }
    ;
    (async () => {
      try {
        for await (const frame of iterable) {
          if (ac.signal.aborted || disposed) break;
          applyWorkspaceFrame(frame);
        }
      } catch (err) {
        if (!ac.signal.aborted && !disposed) {
          log({ event: "workspace-pump-error", message: String(err?.message || err) });
        }
      } finally {
        if (workspacePump === ac) workspacePump = null;
        wakeBaselineWaiters();
      }
    })();
    return true;
  }
  async function waitWorkspaceBaseline(ms = 1200) {
    if (disposed) return false;
    if (!workspacePump) startWorkspacePump();
    if (workspaceReady) return true;
    if (!workspacePump) return false;
    await new Promise((resolve) => {
      let timer = null;
      const finish = () => {
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
        }
        const idx = baselineWaiters.indexOf(finish);
        if (idx >= 0) baselineWaiters.splice(idx, 1);
        resolve();
      };
      baselineWaiters.push(finish);
      timer = setTimeout(finish, Math.max(20, ms));
      if (typeof timer.unref === "function") timer.unref();
    });
    return workspaceReady;
  }
  function getMergedWorkspaces() {
    const registry = hostGet(ctx, "workspaceRegistry");
    let registryList = [];
    if (registry && typeof registry.list === "function") {
      try {
        const list = registry.list();
        if (Array.isArray(list)) registryList = list;
      } catch {
      }
    }
    if (workspaceSnapshot.items.length === 0) return registryList.slice();
    const merged = /* @__PURE__ */ new Map();
    for (const item of workspaceSnapshot.items) {
      const id = String(item?.workspaceId || item?.id || item?.path || "");
      if (id) merged.set(id, item);
    }
    for (const item of registryList) {
      const id = String(item?.workspaceId || item?.id || item?.path || "");
      if (id && !merged.has(id)) merged.set(id, item);
    }
    return Array.from(merged.values());
  }
  const sharedSessionList = createSharedSessionList({
    ttlMs: 2500,
    listFn: async () => {
      const sc = hostGet(ctx, "sessionController");
      if (!sc || typeof sc.list !== "function") return [];
      const signal = typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(15e3) : void 0;
      return sc.list({ includeArchived: true, includeBlank: false }, signal);
    }
  });
  function getProxiedSessionController() {
    const raw = hostGet(ctx, "sessionController");
    if (!raw) return null;
    return {
      list: () => sharedSessionList.get(),
      events: raw.events ? (req, sig) => raw.events(req, sig) : void 0
    };
  }
  const scheduleService = createScheduleService({
    getSessionController: getProxiedSessionController,
    getWorkspaces: getMergedWorkspaces,
    getArchivedSessionIds: () => workspaceSnapshot.archivedSessionIds,
    ensureWorkspaces: () => waitWorkspaceBaseline(1200),
    store: scheduleStore,
    settingsStore,
    onLog: log
  });
  async function setSessionArchived(sessionId, archived) {
    if (!sessionId) return { ok: false, error: "Missing sessionId" };
    const wc = hostGet(ctx, "workspaceController");
    const fn = archived ? wc?.archiveSession : wc?.unarchiveSession;
    if (typeof fn !== "function") {
      return {
        ok: false,
        error: `Host workspaceController.${archived ? "archiveSession" : "unarchiveSession"} unavailable`
      };
    }
    const value = await fn.call(wc, { sessionId });
    if (value && Array.isArray(value.archivedSessionIds)) {
      workspaceSnapshot.archivedSessionIds = value.archivedSessionIds.map((id) => String(id)).filter(Boolean);
    } else if (archived) {
      if (!workspaceSnapshot.archivedSessionIds.includes(sessionId)) {
        workspaceSnapshot.archivedSessionIds = workspaceSnapshot.archivedSessionIds.concat([sessionId]);
      }
    } else {
      workspaceSnapshot.archivedSessionIds = workspaceSnapshot.archivedSessionIds.filter(
        (id) => id !== sessionId
      );
    }
    sharedSessionList.invalidate();
    scheduleService.invalidateRevision();
    return { ok: true, sessionId, archived };
  }
  async function handleRpc(action, payload) {
    switch (action) {
      case "schedule":
        return scheduleService.getSchedule(payload);
      case "scheduleDetail":
        return scheduleService.getScheduleDetail(payload);
      case "sessionArchive":
        return setSessionArchived(String(payload.sessionId || "").trim(), true);
      case "sessionUnarchive":
        return setSessionArchived(String(payload.sessionId || "").trim(), false);
      case "settingsGet": {
        const [settings, knownWorkspaces, cacheStats] = await Promise.all([
          settingsStore.load(),
          scheduleService.listKnownWorkspaces(),
          scheduleStore.getStats()
        ]);
        return { ok: true, settings, knownWorkspaces, cacheStats };
      }
      case "settingsSave": {
        const next = payload.settings && typeof payload.settings === "object" ? payload.settings : payload;
        const settings = await settingsStore.save(next);
        scheduleService.invalidateRevision();
        const [knownWorkspaces, cacheStats] = await Promise.all([
          scheduleService.listKnownWorkspaces(),
          scheduleStore.getStats()
        ]);
        return { ok: true, settings, knownWorkspaces, cacheStats };
      }
      case "cacheStats": {
        const cacheStats = await scheduleStore.getStats();
        return { ok: true, cacheStats };
      }
      case "cacheReset": {
        await scheduleStore.reset();
        sharedSessionList.invalidate();
        scheduleService.invalidateRevision();
        const cacheStats = await scheduleStore.getStats();
        return { ok: true, cacheStats };
      }
      case "openPath": {
        const targetPath = String(payload.path || "").trim();
        const sessionId = String(payload.sessionId || "").trim();
        return openPathViaHost(ctx, targetPath, sessionId);
      }
      default:
        return { ok: false, error: `Unsupported action: ${String(action)}` };
    }
  }
  startWorkspacePump();
  const routes = createHttpRoutes({ handle: handleRpc, onLog: log });
  ctx.effect(() => routes.register(ctx));
  ctx.effect(() => () => {
    disposed = true;
    wakeBaselineWaiters();
    if (workspacePump) {
      try {
        workspacePump.abort();
      } catch {
      }
      workspacePump = null;
    }
    scheduleService.dispose();
    scheduleStore.close().catch(() => {
    });
  });
}
export {
  apply,
  defaultDataDirectory,
  inject
};
