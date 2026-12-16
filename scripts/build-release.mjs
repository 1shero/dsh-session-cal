// Packages a self-contained offline release directory for DeepSeek Harness.
//
//   node scripts/build-release.mjs            -> release/dsh-session-cal-<version>/
//   node scripts/build-release.mjs --coexist  -> release/dsh-session-cal-<version>-release/
//
// Zero-BOM UTF-8 output on every JSON/YAML manifest.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..')
const flags = new Set(process.argv.slice(2))
const coexist = flags.has('--coexist')

const pkgRaw = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'))
const version = String(pkgRaw.version || '0.0.0')
const folderName = coexist ? `dsh-session-cal-${version}-release` : `dsh-session-cal-${version}`
const outDir = path.join(repoRoot, 'release', folderName)

const requiredFiles = [
  'dist/host/index.js',
  'dist/client.js',
  'cordis.patch.yml',
  'icon.svg',
  'locale/zh.json',
  'locale/en.json',
  'LICENSE',
  'README.md',
  'CHANGELOG.md',
  'THIRD_PARTY_NOTICES.md',
]

for (const rel of requiredFiles) {
  const src = path.join(repoRoot, rel)
  if (!existsSync(src)) {
    console.error(`[release] missing required file: ${rel} (run "npm run build" first)`)
    process.exit(1)
  }
}

const sqlJsSrc = path.join(repoRoot, 'node_modules', 'sql.js')
const sqlJsFiles = ['package.json', 'LICENSE', 'dist/sql-wasm.js', 'dist/sql-wasm.wasm']
for (const rel of sqlJsFiles) {
  const src = path.join(sqlJsSrc, rel)
  if (!existsSync(src)) {
    console.error(`[release] missing sql.js runtime file: node_modules/sql.js/${rel}`)
    process.exit(1)
  }
}

rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })

for (const rel of requiredFiles) {
  const dest = path.join(outDir, rel)
  mkdirSync(path.dirname(dest), { recursive: true })
  cpSync(path.join(repoRoot, rel), dest)
}

const sqlJsDest = path.join(outDir, 'node_modules', 'sql.js')
for (const rel of sqlJsFiles) {
  const dest = path.join(sqlJsDest, rel)
  mkdirSync(path.dirname(dest), { recursive: true })
  cpSync(path.join(sqlJsSrc, rel), dest)
}

const pkgName = coexist ? 'dsh-session-cal-release' : pkgRaw.name
const releasePkg = {
  name: pkgName,
  version,
  private: false,
  type: pkgRaw.type,
  description: pkgRaw.description,
  author: pkgRaw.author,
  license: pkgRaw.license,
  homepage: pkgRaw.homepage,
  repository: pkgRaw.repository,
  bugs: pkgRaw.bugs,
  keywords: pkgRaw.keywords,
  engines: pkgRaw.engines,
  exports: pkgRaw.exports,
  dsh: pkgRaw.dsh,
  dependencies: pkgRaw.dependencies,
}
writeFileSync(path.join(outDir, 'package.json'), JSON.stringify(releasePkg, null, 2) + '\n', 'utf8')

if (coexist) {
  const patchText = [
    '- insert:',
    '    - id: session-cal-release',
    "      name: 'dsh-session-cal-release'",
    '      config: {}',
    '',
  ].join('\n')
  writeFileSync(path.join(outDir, 'cordis.patch.yml'), patchText, 'utf8')
}

const installDoc = `# dsh-session-cal v${version} 离线安装说明

本目录为自包含离线发行包（已内置预构建 \`dist/\` 与最小化 \`node_modules/sql.js/\`），无需联网编译即可安装到 DeepSeek Harness。

## 方式一：交给 DSH 内的 AI 助手安装（推荐 · Electron 桌面版）

1. 确保本目录是直接包含 \`package.json\` 的文件夹（例如 \`D:\\Plugins\\${folderName}\`）。
2. 若此前已安装旧版 \`dsh-session-cal\`，请先在插件管理器中**禁用旧版本**。
3. 在 DeepSeek Harness 对话中发送：
   > 请用 \`plugin_manager\` 的 \`install_bundle\` 安装本地插件目录 \`<本目录绝对路径>\`，完成后提醒我重启。
4. **完整退出并重新启动 DeepSeek Harness**。

## 方式二：DSH Web 命令行安装

\`\`\`bash
dsh plugin --profile web add "<本目录绝对路径>"
\`\`\`

安装完成后，重启 DSH Web 实例。

## 使用与卸载

- 重启后点击 DSH 左侧边栏的**会话日程（日历）**图标即可使用。
- 永久隐藏工作区、路径前缀与标题关键词规则可在 **DSH 设置 → 会话日程** 中配置。
- 卸载后如需清理本地缓存与配置，删除 \`%LOCALAPPDATA%\\dsh-session-cal\\\`（或 \`~/.local/share/dsh-session-cal/\`）即可。
`
writeFileSync(path.join(outDir, 'INSTALL.md'), installDoc, 'utf8')

console.log(`[release] built ${path.relative(repoRoot, outDir)} (${pkgName}@${version})`)
