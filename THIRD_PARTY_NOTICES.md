# 第三方代码与开源许可声明（Third-Party Notices）

本仓库部分设计、兼容层与核心算法衍生或移植自以下开源项目，并在运行时依赖及离线发行包中包含 `sql.js`（纯 WebAssembly SQLite）。按照各自许可证要求，本文件保留全部相关项目的来源说明、版权声明与许可全文，并随源代码仓库与每次离线发行包一并分发。

---

## 1. DeepSeek Harness

- **项目**：DeepSeek Harness
- **仓库**：https://github.com/deepseek-ai/deepseek-harness
- **许可**：MIT
- **使用范围**：本插件基于 DeepSeek Harness 的 Cordis 插件规范、宿主服务接口（`webServer`、`sessionController`、`workspaceController`、`workspaceRegistry`、`desktopFiles`）与前端原生主题 Token（`--dsw-alias-*`）构建。

### 许可全文

```text
MIT License

Copyright (c) DeepSeek

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 2. dsh-pinocchio

- **项目**：DSH Pinocchio (`dsh-pinocchio`)
- **仓库**：https://github.com/1shero/dsh-pinocchio
- **许可**：MIT
- **使用范围**：本插件独立提取并 TypeScript 重构自 `dsh-pinocchio` 的「工作区会话日程表（Workspace Schedule）」子模块及相关基础设施，参考与复用了以下模块的设计与实现模式：
  - `lib/http-routes.js` → `src/host/http-routes.ts`、`src/host/host-compat.ts`（双版本 Fail-Closed RPC 路由与宿主兼容层）
  - `lib/ai-turn-summary-store.js`（`schedule_*` 派生表）→ `src/host/schedule-store.ts`（WASM SQLite 派生轮次索引与原子落盘）
  - `lib/workspace-schedule.js` → `src/shared/turn-extractor.ts`、`src/shared/schedule-engine.ts`、`src/host/schedule-service.ts`（Stage 0 轮次提取、静默拆段、Fork 活跃主干去重与后台扫描调度）
  - `src/workspace-manager/schedule-*` → `src/client/*`（Fantastical 风格时间网格、双粒度清单、迷你月历三端联动与定向详情浮窗）

### 许可全文

```text
MIT License

Copyright (c) 2026 1shero and dsh-pinocchio contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 3. sql.js（运行时依赖）

- **项目**：sql.js（SQLite 的纯 WebAssembly 构建）
- **仓库**：https://github.com/sql-js/sql.js
- **npm**：`sql.js`（版本见 `package.json`）
- **许可**：MIT（底层 SQLite 引擎为 Public Domain）
- **使用范围**：`src/host/schedule-store.ts` 通过 `sql.js` 在 Host 进程内读写 `<DATA_DIR>/schedule-index.db`；离线发行包内随 `node_modules/sql.js/` 最小化分发（包含 `package.json`、`LICENSE`、`dist/sql-wasm.js`、`dist/sql-wasm.wasm`）。

### 许可全文

```text
MIT license

Copyright (c) 2017 sql.js authors (see AUTHORS)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
