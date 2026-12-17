# Host 传输、鉴权与契约（Host & Transport）

本文档说明 `dsh-session-cal` 的 Host RPC 协议、DSH `0.2.2` / `0.3.0+` 双版本兼容层、安全鉴权规则以及客户端原生槽位桥接方式。

---

## 一、HTTP RPC 端点与安全策略

插件仅向 DSH `webServer` 注册 **1 个**精确路径：

- **路径**：`POST /api/session-cal/rpc`
- **注册方式**：`kind: 'exact'`、`auth: 'required'`、`handler(req, res, peer)`
- **方法限制**：仅接受 `POST`，其余方法返回 `405 Method Not Allowed`
- **请求体上限**：`256 KB`，超限返回 `413 Payload Too Large` 并附带 `Connection: close`
- **响应头**：统一返回 `Content-Type: application/json; charset=utf-8` 与 `Cache-Control: no-store`

### Fail-Closed Owner-Only 鉴权（`src/host/host-compat.ts`）

所有请求在解析请求体之前即执行 `authorizeHostRequest(ctx, req, peer)`，采用严格的 **Fail-Closed（默认拒绝）** 策略：

1. **DSH `0.3.0+` 路径**（`peer` 存在）：
   - 仅当 `peer.principal.kind === 'owner'`，或兼容标志 `peer.isOwner === true`，或 `peer.role === 'owner' | 'local'` 时放行。
   - 任何非 Owner 身份、未知结构或伪造空对象一律返回 `403 Forbidden`。
2. **DSH `0.2.2` 回退路径**（`peer` 缺失）：
   - 惰性读取宿主 `connection.requestRejection(req)`；若返回拒绝对象则直接返回其状态码（默认 `401` / `403`）。
   - 若既无有效 Owner `peer` 又无可用 `connection.requestRejection`，则直接 Fail-Closed 拒绝（`401 Unauthorized`）。

---

## 二、9 个白名单 RPC 动作

请求体格式：`{ "action": "<RpcAction>", "payload": { ... } }`（或顶层扁平字段兼容），`action` 必须命中 `VALID_RPC_ACTIONS` 白名单，否则返回 `400`：

| Action | 方向 / 副作用 | 主要输入参数 | 返回内容 |
| :--- | :--- | :--- | :--- |
| `schedule` | 只读查询 + 触发增量索引 | `startDate`, `endDate`, `tzOffsetMin`, `gapMinutes` (`15\|30\|60`), `includeArchived`, `includeSidechat`, `includeSubagent`, `includeInternal`, `hideShortBlocks`, `budgetMs` | `{ ok, available, partial, syncedCount, totalCandidates, revision, workspaces, blocks, monthPips, hideInternalByDefault }` |
| `scheduleDetail` | 只读查询 | `sessionId`, `startSeq`, `endSeq`, `tzOffsetMin` | 块内完整用户消息时间线（用户文本上限 1800 字符、回复摘要上限 600 字符）、`files` 与 `forkInfo` |
| `sessionArchive` | 写会话状态（原生代理） | `sessionId` | 调用宿主 `workspaceController.archiveSession({ sessionId })` 并刷新热缓存 |
| `sessionUnarchive` | 写会话状态（原生代理） | `sessionId` | 调用宿主 `workspaceController.unarchiveSession({ sessionId })` 并刷新热缓存 |
| `settingsGet` | 只读配置 | — | 当前 `settings.json` 与全部已知工作区列表（含隐藏状态与内部工作区标记） |
| `settingsSave` | 写本地配置 | `hiddenWorkspaceIds`, `hiddenPathPrefixes`, `hiddenTitleKeywords`, `hideInternalByDefault` | 清洗校验后原子写入 `settings.json` 并清空响应缓存 |
| `cacheStats` | 只读状态 | — | `{ dbPath, dbBytes, sessionCount, turnCount, schemaVersion }` |
| `cacheReset` | 清空派生缓存 | — | 关闭并重建空 `schedule-index.db`，清空内存冷却表与热缓存 |
| `openPath` | 打开本地文件 | `path` | 先经 `isValidLocalOpenPath` 严格校验，再调用宿主 `desktopFiles.open({ path }, signal)` |

---

## 三、宿主工作区成员真值与内部工作区过滤

为保证日程表与 DSH 左侧边栏的会话可见范围完全一致，Host 侧建立了三层协同过滤：

1. **实时镜像泵（`workspaceController.follow`）**：
   - `apply(ctx)` 启动时订阅 `workspaceController.follow(abortController.signal)`，持续同步最新的 `workspaces` 列表、`archivedSessionIds` 以及每个工作区声明的 `sessionIds[]` 成员集合。
   - 若首次请求早于 `follow` 首帧到达，则等待首帧同步信号（带短超时兜底）并结合 `workspaceRegistry.list()` 补全工作区元信息。
2. **成员真值过滤（排除游离后台会话）**：
   - 当宿主提供了 `workspace.sessionIds[]` 集合时，仅保留明确归属于某个有效工作区的主会话，自动剔除其他插件或自动化流程产生的、未挂载在任何工作区侧栏中的游离会话。
   - 当用户开启「包含原生 Sidechat」或「包含子智能体」时，通过父子血缘指针自动放行属于已归属主会话的后代会话。
3. **永久排除（`settings.json`）**：
   - 在拉取任何会话事件流之前，优先剔除命中 `hiddenWorkspaceIds`（上限 500）、`hiddenPathPrefixes`（上限 200，规范化大小写与斜杠并匹配目录及全部子目录）以及 `hiddenTitleKeywords`（上限 200，每条最多 120 字符，不区分大小写匹配会话标题或已索引的 `openingPrompt`）的候选会话。
   - `classifyInternalWorkspaces` 自动识别诸如 `internal-workspace/*` 的内部插件目录，默认受 `hideInternalByDefault` 控制隐藏。

---

## 四、客户端原生槽位与跳转桥接

`src/client/index.tsx` 通过 Cordis 前端插件机制注册以下 3 个原生槽位：

- **`sidebar.panellist`**：`id: 'session-cal'`、`order: 25`，在 DSH 左侧导航栏挂载日历入口图标。
- **`main`**：`key: 'session-cal'`，渲染 `<ScheduleView />` 全屏日程视图。
- **`settings.section`**：`id: 'session-cal'`、`order: 62`，在原生 DSH 设置页挂载 `<SettingsPanel />`。

跨面板导航（`src/client/host-nav.ts`）：
- **关闭并返回原对话**：点击顶栏最右侧 `×` 按钮（或在无浮窗、未聚焦输入框时按 `Esc`）调用 `closeSchedulePanelInHost(ctx)` —— 优先执行 DSH `0.3.0+` 原生 `layout.selectPanel(null)` 切回对话页且保持打开插件前的活跃会话、右侧栏与窗口标题完好无损（DSH `0.2.2` 自动兼容回退 `layout.selectPanel('conversation')`）。
- **跳转对话页**：调用宿主 `uiWorkspace.openSession(sessionId)`（带版本兼容方法签名检测）。
- **右侧栏文件预览**：先切换到对应 `sessionId` 上下文，再调用宿主 `sidebarRight.openResource(filePath)` 在原生右侧预览栏打开文档；若当前宿主版本未暴露右侧栏预览接口，则优雅回退提示用户通过右键菜单调用 `desktopFiles.open` 在系统中打开。
- **主题同步**：样式表全部基于 DSH 原生语义 Token（`--dsw-alias-bg-*`、`--dsw-alias-border-*`、`--dsw-alias-label-*`、`--dsw-alias-brand`），自动跟随 DSH 亮/暗主题切换且无需硬编码覆盖宿主样式。
