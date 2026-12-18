# `dsh-session-cal` 技术文档首页（Wiki Home）

> **当前版本**：`0.2.1` · **定位**：DeepSeek Harness 独立、纯 Stage 0（零 Token）、TypeScript 构建的工作区会话日程表插件。
>
> **验证平台**：Windows 10/11 × DeepSeek Harness `0.2.2-rc.5` & `0.3.0-rc.2`（代码已兼容 POSIX 路径与 `$XDG_DATA_HOME`，待社区在 macOS / Linux 实机验证）。

---

## 文档导航

| 文档 | 内容摘要 | 适合读者 |
| :--- | :--- | :--- |
| [架构与增量索引设计](architecture.md) | 三层 TypeScript 目录划分、Stage 0 轮次提取与系统续跑折叠、Fork 活跃主干优先级、SQLite v2 增量尾扫与防抖落盘管线、esbuild 构建产物 | 开发者 / 贡献者 |
| [Host 传输与安全边界](host-and-transport.md) | `POST /api/session-cal/rpc` 9 个动作契约、DSH 0.2.2 / 0.3.0+ Fail-Closed Owner-Only 鉴权、工作区成员真值（`workspace.sessionIds[]`）、`settings.json` 与原生客户端桥接 | 开发者 / 安全审计 |
| [使用指南与常见问题](user-guide.md) | 日/三天/周网格、转置视图、三端联动、按时间块 vs 逐条用户消息清单、16 色矿物色板与自定义颜色、永久排除规则、缓存重建与排查 FAQ | 终端用户 / 进阶用户 |
| [交互式试玩页（本地）](../demo/index.html) | 零后端单文件交互试玩页（在线版：[GitHub Pages](https://1shero.github.io/dsh-session-cal/demo/)） | 所有用户 |

---

## 与 `dsh-pinocchio` 共存隔离矩阵

`dsh-session-cal` 从 [`dsh-pinocchio`](https://github.com/1shero/dsh-pinocchio) 的工作区日程表独立提取并重构，两者在所有运行时命名空间上完全隔离，**支持在同一 DSH 实例中同时启用**：

| 维度 | `dsh-pinocchio` | `dsh-session-cal` |
| :--- | :--- | :--- |
| npm 包名 / Cordis ID | `dsh-pinocchio` / `pinocchio*` | `dsh-session-cal` / `session-cal` |
| HTTP RPC 路径 | `/api/pinocchio/*` | `POST /api/session-cal/rpc`（`kind: 'exact'`） |
| Client 侧栏 / 主视图槽位 | 桌面入口 & 工作区总管 | `sidebar.panellist` (`id: 'session-cal'`, `order: 25`)、`main` (`key: 'session-cal'`) |
| Client 设置页槽位 | Pinocchio 控制中心 | `settings.section` (`id: 'session-cal'`, `order: 62`) |
| CSS 作用域与动画 | `.pm-*` / `.ws-*` | `.sc-*`（全部动画限定于 `.sc-root`） |
| `localStorage` 键名 | `dsh.pinocchio.*` | `dsh.session-cal.ui.v1` |
| Host 数据目录 | `%LOCALAPPDATA%\dsh-pinocchio\` | `%LOCALAPPDATA%\dsh-session-cal\`（或 `DSH_SESSION_CAL_DATA_DIR`） |
| 运行时依赖 | `sql.js`、`@hyzyla/pdfium` 等 | 仅 `sql.js`（纯 WASM SQLite） |

---

## 项目工程状态快照

- **测试套件**：9 个 Vitest 测试文件 / 79 项自动化测试（涵盖轮次提取、时间块引擎、日期模型、SQLite 持久化与增量尾扫、设置存储、HTTP 路由鉴权、Host 生命周期与客户端状态/导航）。
- **构建产物**：`dist/host/index.js`（Host ESM 包，external `sql.js`）与 `dist/client.js`（Client React/TSX 包，external `react` / `cordis`），随仓库提交并通过 CI 校验新鲜度。
- **相关仓库文档**：[README](../../README.md) · [CHANGELOG](../../CHANGELOG.md) · [CONTRIBUTING](../../CONTRIBUTING.md) · [SECURITY](../../SECURITY.md) · [THIRD_PARTY_NOTICES](../../THIRD_PARTY_NOTICES.md)。
