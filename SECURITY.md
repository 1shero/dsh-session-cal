# 安全声明（Security Policy）

## 支持的版本

当前仅对最新公开发布版本提供安全修复：

| 版本 | 是否维护 |
| :--- | :--- |
| `0.1.x` | 是 |

---

## 权限与安全边界说明

`dsh-session-cal` 作为 DeepSeek Harness 插件运行在宿主进程内部，其数据访问与暴露面被严格收束在以下边界内：

1. **只读会话事件流、零外联、零 Token**
   - 插件仅通过 DSH 宿主提供的本地服务接口读取工作区与会话事件流，用于构建日程时间块与本地检索；**不会修改任何会话日志内容**，也不会发起任何外部网络请求或 LLM API 调用。
   - 唯一的写会话操作是用户主动点击触发的原生 `workspaceController.archiveSession` / `unarchiveSession`。

2. **单一 HTTP RPC 端点与 Fail-Closed Owner-Only 鉴权**
   - 插件仅向宿主注册一个精确路径：`POST /api/session-cal/rpc`（`kind: 'exact'`、`auth: 'required'`），仅接受白名单内的 9 个 RPC action，拒绝非 `POST` 请求（`405`），并对请求体强制设置 **256 KB 上限**（超限返回 `413` 并关闭连接）。
   - 双版本 Fail-Closed 鉴权：
     - **DSH `0.3.0+`**：严格要求 `peer.principal.kind === 'owner'`（或兼容形态 `peer.isOwner === true` / `peer.role === 'owner' | 'local'`），缺失或未知 `peer` 结构一律拒绝（`401` / `403`）。
     - **DSH `0.2.2`**：优先校验 `connection.requestRejection(req)`，若该检查接口不可用则仅放行明确具备 Owner 身份的请求。
   - 所有响应均附带 `Cache-Control: no-store`。

3. **本地文件打开路径校验（`openPath`）**
   - 通过 `openPath` 动作调用宿主 `desktopFiles.open` 前，会经过严格的 `isValidLocalOpenPath` 校验：拒绝非绝对路径、URI Scheme（如 `http://`、`file://`、`javascript:`）、控制字符（NUL / 换行等）以及异常超长路径，防止借由该接口执行任意 URI 或命令注入。

4. **参数化 SQLite 查询与本地明文缓存须知**
   - `schedule-index.db` 中全部 SQL 语句均使用参数绑定（`?`），杜绝 SQL 拼接注入。
   - **本地明文存储提示**：`schedule-index.db`（存放截断后的单轮用户消息预览、回复预览与触及文件列表）、`settings.json` 与 `host-log.jsonl` 均以明文形式存放在当前操作系统用户的数据目录（Windows：`%LOCALAPPDATA%\dsh-session-cal\`；POSIX：`$XDG_DATA_HOME/dsh-session-cal/` 或 `~/.local/share/dsh-session-cal/`），依赖操作系统账户目录权限保护，请勿将其共享或同步至公开目录。

---

## 负责任地报告漏洞

如果你发现了鉴权绕过、路径校验绕过、XSS/注入或其他安全隐患，请**不要**在公开 Issue 中直接披露可利用细节。请通过以下任一方式私密联系维护者：

- 优先使用 GitHub 仓库的 **Security → Advisories → Report a vulnerability**（Private Vulnerability Reporting）提交私密报告。
- 请在报告中尽量提供：受影响的 `dsh-session-cal` 与 DeepSeek Harness 版本、复现步骤或最小 PoC、以及潜在影响评估。

我们会在确认后尽快评估、修复并在发版说明中致谢（除非你希望保持匿名）。

---

## 提交 Bug 报告前的日志脱敏清单

如果你在公开 Issue 中附带 `host-log.jsonl` 或界面截图，请先核查并移除以下敏感信息：

- 本机用户名、完整磁盘绝对路径或内网路径（可用 `<USER>` / `<WORKSPACE>` 替代）
- 私人项目名称、真实会话标题与用户消息文本
- 任何 API Key、Cookie、Authorization Header 或局域网/公网 IP 地址
