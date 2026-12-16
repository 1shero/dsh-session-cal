// Builds Host ESM (`dist/host/index.js`) and Client IIFE (`dist/client.js`)
// using esbuild with strict TypeScript sources.
import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const pluginId = process.env.SC_PLUGIN_ID || pkg.name || 'dsh-session-cal'
const minify = process.env.SC_MINIFY !== '0'

const hostEntry = resolve(root, 'src/host/index.ts')
const clientEntry = resolve(root, 'src/client/index.tsx')
const distHostDir = resolve(root, 'dist/host')
const distHostOut = resolve(distHostDir, 'index.js')
const distClientOut = resolve(root, 'dist/client.js')

if (!existsSync(hostEntry)) {
  console.error(`[build] missing host entry: ${hostEntry}`)
  process.exit(1)
}
if (!existsSync(clientEntry)) {
  console.error(`[build] missing client entry: ${clientEntry}`)
  process.exit(1)
}

mkdirSync(distHostDir, { recursive: true })

// 1. Host ESM bundle (externalize `sql.js` so its WASM asset resolves natively via node_modules)
await build({
  entryPoints: [hostEntry],
  outfile: distHostOut,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  external: ['sql.js'],
  legalComments: 'none',
  minify: false,
  logLevel: 'warning',
})
const hostBytes = readFileSync(distHostOut).length
console.log(`[build] wrote dist/host/index.js (${(hostBytes / 1024).toFixed(1)} KB)`)

// 2. Client IIFE bundle wrapped inside `window.__ModuleLoader__.load(...)`
// Uses classic JSX (`React.createElement` / `React.Fragment`) and keeps
// `react` / `react-dom` external so the bundle resolves them through the
// loader factory's `require` parameter instead of bundling a second React copy.
const clientResult = await build({
  entryPoints: [clientEntry],
  bundle: true,
  write: false,
  format: 'iife',
  globalName: '__scModule',
  platform: 'browser',
  target: 'es2020',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  external: ['react', 'react-dom'],
  legalComments: 'none',
  minify,
  logLevel: 'warning',
})

const bundled = clientResult.outputFiles[0].text
const wrapped = [
  'window.__ModuleLoader__.load({',
  `  id: ${JSON.stringify(pluginId)},`,
  '  factory: function (require) {',
  bundled,
  '    const mod = __scModule && (__scModule.default || __scModule)',
  "    if (mod && typeof mod.__factory === 'function') return mod.__factory(require)",
  '    return mod',
  '  },',
  '})',
  '',
].join('\n')

writeFileSync(distClientOut, wrapped, 'utf8')
console.log(`[build] wrote dist/client.js (${(Buffer.byteLength(wrapped, 'utf8') / 1024).toFixed(1)} KB)`)
