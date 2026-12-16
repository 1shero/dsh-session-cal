# 参与贡献（Contributing to `dsh-session-cal`）

感谢你关注并愿意参与 **`dsh-session-cal`** 的开发！无论是修复 Bug、补全 macOS/Linux 实机适配、优化性能还是完善文档，都非常欢迎。

---

## 一、环境准备与本地构建

- **Node.js**：`>= 22.0.0`
- **DeepSeek Harness**：`0.2.2-rc.5` 或 `0.3.0-rc.2`（本地实机联调时）

```bash
git clone https://github.com/1shero/dsh-session-cal.git
cd dsh-session-cal
npm ci
```

常用开发脚本：

| 命令 | 作用 |
| :--- | :--- |
| `npm run typecheck` | 运行 TypeScript 严格类型检查（`tsc --noEmit`） |
| `npm run test` | 运行全部 Vitest 单元测试与契约/生命周期集成测试 |
| `npm run test:watch` | 监听模式运行 Vitest |
| `npm run build` | 使用 `esbuild` 构建 `dist/host/index.js` 与 `dist/client.js` |
| `npm run format` / `npm run format:check` | 使用 Prettier 格式化或检查源码风格 |
| `npm run check:manifests` | 校验仓库内全部 JSON/YAML 清单合法且**不含 UTF-8 BOM** |
| `npm run check:profile` | 同时校验仓库清单与本机 DSH profile 清单 |
| `npm run install:local` | 将当前本地构建安装/更新到本机 DSH desktop profile |
| `npm run release` | 生成自包含离线发行目录（`release/dsh-session-cal-<version>/`） |

---

## 二、修改类型与生效方式（Host vs Client）

DeepSeek Harness 的 Host 进程运行在 Node.js ESM 模块缓存之上，因此不同目录的修改生效方式不同：

| 修改范围 | 构建动作 | 生效方式 |
| :--- | :--- | :--- |
| `src/client/**` 或仅影响前端的 `src/shared/**` | `npm run build` | 刷新 DSH 前端页面（或重载窗口）即可生效 |
| `src/host/**` 或影响 Host 的 `src/shared/**` | `npm run build` | 必须**完整退出并重启 DSH 进程**（仅刷新前端不生效） |
| `package.json` / `cordis.patch.yml` / `locale/*.json` | 无需重新打包，但须运行 `npm run check:manifests` | 必须**完整退出并重启 DSH 进程** |
| `docs/demo/index.html` | 无需构建 | 浏览器直接打开预览并刷新 |

---

## 三、必须遵守的工程纪律

1. **零 UTF-8 BOM（硬性要求）**
   - `package.json`、`cordis.patch.yml`、`locale/*.json`、`.github/**/*.yml` 等所有 JSON / YAML 清单**严禁写入 UTF-8 BOM**（`EF BB BF`）。PowerShell 5.1 的 `Set-Content -Encoding UTF8` 会默认加 BOM，写文件请务必使用无 BOM 的 UTF-8（如 Node `fs.writeFileSync(..., 'utf8')`），提交前运行 `npm run check:manifests`。
2. **零模块级可变状态（Host 侧）**
   - `src/host/**` 中所有有状态对象（SQLite 连接、设置存储、会话列表缓存、RPC 路由等）必须在 `apply(ctx)` 或工厂函数闭包内实例化，并在 `ctx.effect` 清理回调中完整释放，禁止在模块顶层存放可变单例，确保插件热重载/多实例测试无串台。
3. **严格维持 DSH Cordis 宿主契约**
   - `src/host/index.ts` 中 `export const inject = ['webServer']` 必须保持纯字符串数组；其余可选宿主服务一律经 `hostGet(ctx, ...)` 惰性读取。
   - HTTP 路由固定使用 `kind: 'exact'`、`auth: 'required'` 与 `handler(req, res, peer)`，且鉴权必须保持 **Fail-Closed Owner-Only**（不认识的 peer 结构或异常均直接拒绝）。
4. **保持与 `dsh-pinocchio` 完全隔离**
   - 所有新增 CSS 类名统一以 `.sc-` 开头，所有动画作用域限定在 `.sc-root` 下；不得占用 `/api/pinocchio/*`、`.pm-*`、`.ws-*` 或 `dsh.pinocchio.*`。
5. **纯 Stage 0 零 Token 边界**
   - 本插件的核心定位是确定性、零 Token 的本地会话日程表；请勿在核心流程中引入隐式 LLM 调用。
6. **预构建产物 `dist/` 与源码保持同步**
   - 为支持 DSH 直接 `github:1shero/dsh-session-cal` 免编译安装，`dist/host/index.js` 与 `dist/client.js` 随仓库提交。只要改动了 `src/`，提交前务必执行 `npm run build` 并将更新后的 `dist/` 一并提交（CI 会执行 `npm run build` + `git diff --exit-code dist/` 校验新鲜度）。
7. **版本号守恒**
   - 普通功能或修复 PR 请**不要**自行修改 `package.json` 的 `version` 字段，版本发布由维护者通过独立发版提交与 Git Tag 统一管理。

---

## 四、提交 PR 前检查清单

在发起 Pull Request 之前，请确认以下命令全部通过且无报错：

```bash
npm run format:check
npm run typecheck
npm run test
npm run check:manifests
npm run build
git status
```

并确认：
- 未在代码、测试快照、文档或截图中混入个人本机绝对路径、私密工作区名称、真实对话记录或任何凭据。
- 若修改了交互能力或用户可见选项，已同步更新 [`docs/demo/index.html`](docs/demo/index.html) 与相关 [`docs/wiki/`](docs/wiki/Home.md) 文档。
- 新功能或 Bug 修复附带了对应的 Vitest 单元测试。
