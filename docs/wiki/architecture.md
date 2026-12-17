# 架构与增量索引设计（Architecture & Indexing Pipeline）

`dsh-session-cal` 采用严格的 **三层 TypeScript 架构**（`shared` / `host` / `client`），所有有状态模块均通过工厂函数创建、遵循零模块级可变状态原则，并由 `esbuild` 打包为 Host 与 Client 两个轻量产物。

---

## 一、三层代码布局

```text
src/
├── shared/                    # 纯同构逻辑（零 I/O、零 DOM、零模块级状态）
│   ├── types.ts               # 全链路 TypeScript 契约（Turn / Block / RPC / Settings）
│   ├── ai-events.ts           # DSH 会话事件解析、触发源分类与文本归一化
│   ├── turn-extractor.ts      # Stage 0 轮次提取（用户消息、回复预览、改动文件、进行中状态）
│   ├── schedule-engine.ts     # 静默拆段、跨午夜切分、Fork 主干去重、净时长并集、列排布、月历圆点
│   ├── schedule-model.ts      # 日/三天/周窗口、42 格月历、清单范围与 URL/日期工具
│   └── i18n.ts                # 中英文界面文案与格式化函数
├── host/                      # DSH Host 进程侧（Node.js >= 22 + sql.js WASM）
│   ├── index.ts               # Cordis 入口：inject = ['webServer']、lifecycle、workspaceController.follow
│   ├── host-compat.ts         # DSH 0.2.2 / 0.3.0+ 兼容层、Fail-Closed 鉴权、SessionAddress、路径校验
│   ├── http-routes.ts         # POST /api/session-cal/rpc 路由、白名单分发与 256 KB 体积限制
│   ├── shared-session-list.ts # sessionController.list 并发去重与 2.5s TTL 短缓存
│   ├── internal-workspaces.ts # 内部工作区检测、成员真值过滤与后代会话展开
│   ├── settings-store.ts      # <DATA_DIR>/settings.json 持久化与白名单清洗
│   ├── atomic-write.ts        # 原子临时文件替换写入（带 Windows EPERM/EBUSY 退避重试）
│   ├── schedule-store.ts      # <DATA_DIR>/schedule-index.db（SQLite WASM v2 + 事务合并防抖落盘）
│   └── schedule-service.ts    # 增量尾扫调度、可见窗优先、后台补扫、详情快路径与热响应缓存
└── client/                    # DSH Renderer 前端侧（React TSX + 原生 --dsw-alias-* 主题 Token）
    ├── index.tsx              # Cordis 前端槽位注册（sidebar.panellist / main / settings.section）
    ├── bridge.ts              # 封装 POST /api/session-cal/rpc 调用与错误归一化
    ├── host-nav.ts            # 桥接 uiWorkspace.openSession 与 sidebarRight.openResource
    ├── state.ts               # UI 持久化状态（dsh.session-cal.ui.v1）与 16 色预设 / 自定义十六进制色映射
    ├── styles.ts              # 完整 .sc-* CSS 注入与亮暗主题适配
    ├── kit.tsx                # 通用图标、滑动胶囊（Sliding Segmented Control）等基础组件
    ├── ScheduleView.tsx           # 顶栏三栏固定网格、周视图星期过滤、主时间网格与三端联动编排
    ├── ScheduleGridCard.tsx       # 纵列时间块卡片、多消息块内滚动与零重渲染悬浮提示
    ├── ScheduleTransposedView.tsx # 转置分栏水平瀑布流视图（三层树对称折叠、消息级扫视与拖拽分栏）
    ├── transposed-motion.ts       # 转置视图纯 GPU WAAPI FLIP 与 Scheme B 退隐内容幕布动效引擎（零重排、两阶段读写分离）
    ├── ScheduleSidebar.tsx        # 迷你月历、双粒度清单（块 / 逐条消息）与工作区筛选/改色器
    ├── SchedulePopover.tsx    # 定向详情浮窗（可拖拽、文件右键菜单、原生跳转与归档）
    └── SettingsPanel.tsx      # 原生设置页与快捷弹窗（永久隐藏工作区/路径前缀/关键词/缓存管理）
```

---

## 二、Stage 0 轮次提取与系统续跑折叠

`dsh-session-cal` 严格停留在 **Stage 0（零 LLM、确定性提取）**：

1. **事件流还原（`turn-extractor.ts`）**：
   - 将 DSH `sessionController.events` 返回的原始事件按 `seq` 升序扫描，提取每轮的用户输入文本、起止时间戳（`ts` / `endTs`）、触发源（`triggerKind`）、回复预览文本以及由文件编辑/创建工具提取的改动文件列表。
   - 识别当前尚未结束的活跃轮次并标记 `isInFlight = true`。
2. **系统续跑静默折叠（`schedule-engine.ts`）**：
   - `subagent-settled`、`tool-jobs`、`goal`、`agent-message` 等系统自动续跑轮次**静默折叠**到紧邻的前一条人工用户消息段上：累加 `endTs` / `endSeq` / `turnSpan` / `foldedCount` 并合并改动文件，避免日程卡片被大量自动续跑刷屏。
   - `cron`、`schedule`、`webhook` 等外部定时/触发源保留为独立带标签行（如 `[定时]`），便于辨识自动化任务运行轨迹。
   - 当某段时间块完全没有人工输入文本时，回退显示会话标题并标记 `isFallback`。
3. **静默拆段与跨午夜切分**：
   - 按 `gapMinutes`（`15` / `30` / `60` 分钟）将连续轮次聚类为时间块；跨越本地午夜（依据客户端传入的 `tzOffsetMin`）的长块按半开区间 `[00:00, 24:00)` 精确切分到相邻日期，确保跨日边界不丢秒也不重复计入下一天 `00:00`。
4. **净投入时长与重叠列排布**：
   - 顶栏与每日汇总的**净投入时长**采用时间区间并集算法（扣除并行多会话的重叠时段），同时保留原始累计时长与并行重叠时长供悬停查看。
   - 同日并行时间块按视觉底边（包含 `42px` 卡片最小高度）贪心分配列数（`col` / `totalCols`），避免短卡片文字相互遮挡。

---

## 三、Fork 活跃主干优先级去重

当用户从一条长会话中分叉（Fork）出子会话时，子会话的早期事件历史往往继承自父会话。若不做去重，同一段历史工作会在日程表中重复出现并翻倍计入时长：

- `analyzeCrossSessionTurnOwnership` 基于每条轮次的 `(startTs, userPreview)` 指纹跨会话检测共享前缀。
- 按照**活跃主干优先级**（未归档主会话 > 更晚更新/更多轮次主干 > 归档分支/侧栏分叉），将共享轮次的唯一归属权判给主干会话，并记录 `sharedForkCount` 徽章；被分叉出的子会话仅在分叉点之后产生独立时间块，并在详情浮窗中通过 `forkInfo`（含原生 `parentSessionId` 回退）标注「分叉自」。

---

## 四、SQLite v2 增量索引与高性能管线

为避免大量工作区和数万事件超长会话导致打开日程卡顿，Host 侧实现了完整的多级性能优化：

```mermaid
flowchart LR
  Req["Client POST /api/session-cal/rpc"] --> Warm["4-Entry Warm Response Cache"]
  Warm -- "Hit (revision match)" --> Resp["Instant JSON Response"]
  Warm -- "Miss" --> List["SharedSessionList (2.5s TTL)"]
  List --> Filter["Membership Truth + Permanent Exclusions"]
  Filter --> DB["SQLite WASM v2 (schedule-index.db)"]
  DB -- "Stale / Unindexed" --> Sched["Prioritized Scanner (Visible Window First)"]
  Sched --> Tail["Incremental Tail Scan (stopAtSeq)"]
  Tail --> Tx["Batched SQLite Transaction"]
  Tx --> Flush["500ms Debounced Atomic Disk Flush"]
  Flush --> Resp
  Sched -. "Remaining backlog" .-> Bg["Proactive Background Drain"]
```

核心机制一览：

1. **SQLite Schema v3（`schedule-store.ts`）**：
   - 仅维护两张派生表：`schedule_session_meta`（含 `as_of_seq`、`opening_prompt`、`has_in_flight`、`schema_version`）与 `schedule_turn_index`（含单轮起止 `seq` / 时间戳、`trigger_kind`、截断至 200/280 字符的预览与最多 24 个触及文件）。
   - 启动时自动执行 `v1 → v2` 原地回填与 `v2 → v3` 选择性迁移（正常会话零 IPC 升级，仅对含异常 >30 分钟单轮的会话自动触发重新提取），并经 `PRAGMA quick_check` 健康校验；若文件损坏则 Fail-Closed 备份旧库并重建空库。
2. **增量尾扫（`stopAtSeq`）**：
   - 会话追加新消息（`liveAsOfSeq > meta.asOfSeq`）时，仅从最新事件反向分页至已知最后一个轮次的起始 `seq`（`stopAtSeq`），将数万事件会话的 40+ 页全量扫描缩减为 **1 页**增量合并。
   - 严格守卫：仅当事件分页返回 `complete === true`（未被截断或超时）时才写入索引，绝不持久化半截数据。
3. **事务合并 + 500ms 防抖原子落盘**：
   - 批量扫描结果通过 `upsertSessionsBatch` / `appendSessionTailsBatch` 在单个 SQLite 事务内写入内存数据库，再经 **500ms 防抖（最长 2500ms 封顶）** 合并为一次 `atomicWriteFile` 磁盘替换，彻底消除数百 MB 级的逐会话写放大。
   - 仅在有新写入或清理时落盘，插件销毁（`dispose`）时主动刷新未落盘脏数据。
4. **分级并发、可见窗优先与错误退避**：
   - 常规轻量会话允许 **4 路并发**；`asOfSeq > 3000` 的超长重会话限制为 **1 路独立槽位**，避免巨型会话阻塞队头。
   - 每次查询按 `budgetMs`（默认 `1500ms`）优先扫描时间落在当前可见窗口的候选会话，超时立即返回已就绪数据（`partial: true`）并启动后台静默补扫队列，补扫完成后推进 `revision` 触发前端无感刷新。
   - 对包含 `corrupt` / `zstandard` / `invalid log` 的损坏事件日志，采用**指纹感知 10 分钟退避**（仅当会话 `updatedAt` 或 `asOfSeq` 发生变化时才提前重试），常规瞬态错误冷却 `30s`。
   - 每 10 分钟惰性清理已删除会话的孤儿 SQLite 记录。
5. **详情快路径与客户端零 RPC 视图切换**：
   - 点击卡片查看详情时优先直接从 SQLite 索引组装响应（`0` 次宿主 IPC）；当用户消息或回复超出截断长度需要完整原文时，使用带 `stopAtSeq` 边界的有限分页回读原文。
   - 前端按 `reqWindowKey` 缓存已覆盖区间的数据：在已加载窗口内切换「日 / 三天 / 周」或相邻翻页实现 **0 次网络请求**瞬时切换。

---

## 五、构建管线（`scripts/build.mjs`）

- `dist/host/index.js`：`esbuild` 打包 `src/host/index.ts`，输出 Node ESM（`platform: 'node'`, `target: 'node22'`, `external: ['sql.js']`）。
- `dist/client.js`：`esbuild` 打包 `src/client/index.tsx`，输出 Browser ESM（`platform: 'browser'`, `jsx: 'automatic'`, `external: ['react', 'react-dom', 'react/jsx-runtime', 'cordis', '@cordisjs/*', '@deepseek-ai/*']`）。
- 构建产物直接提交至仓库并在 CI 中通过 `npm run build` + `git diff --exit-code dist/` 校验一致性，确保用户通过 `github:1shero/dsh-session-cal` 免编译安装即可运行。
