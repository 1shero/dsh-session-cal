// Safely links `dsh-session-cal` into a local DSH profile (`~/.dsh/profiles/desktop`)
// without touching existing plugins (e.g., `dsh-pinocchio`) and guarantees UTF-8 no-BOM JSON.
//
// Updates:
//   1. `dependencies["dsh-session-cal"] = "link:<repoRoot>"`
//   2. `dsh.profile.bundles` (adds `"dsh-session-cal"` so `cordis.patch.yml` is loaded)
//   3. `node_modules/dsh-session-cal` junction/symlink -> `<repoRoot>`
//
// Usage:
//   node scripts/install-local.mjs [--profile=desktop] [--uninstall]
import { existsSync, lstatSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..')
const pkg = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'))
const pkgName = String(pkg.name || 'dsh-session-cal')

const args = process.argv.slice(2)
const uninstall = args.includes('--uninstall')
const profileArg = args.find((a) => a.startsWith('--profile='))
const profileName = profileArg ? profileArg.slice('--profile='.length).trim() || 'desktop' : 'desktop'

const dshHome = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
const profileDir = path.join(dshHome, 'profiles', profileName)
const profilePkgPath = path.join(profileDir, 'package.json')
const profileNodeModules = path.join(profileDir, 'node_modules')
const linkPath = path.join(profileNodeModules, pkgName)

if (!existsSync(profilePkgPath)) {
  console.error(`[install-local] profile manifest not found: ${profilePkgPath}`)
  process.exit(1)
}

const raw = readFileSync(profilePkgPath, 'utf8').replace(/^\uFEFF/, '')
const manifest = JSON.parse(raw)
manifest.dependencies =
  manifest.dependencies && typeof manifest.dependencies === 'object' ? manifest.dependencies : {}
manifest.dsh = manifest.dsh && typeof manifest.dsh === 'object' ? manifest.dsh : {}
manifest.dsh.profile =
  manifest.dsh.profile && typeof manifest.dsh.profile === 'object' ? manifest.dsh.profile : {}
manifest.dsh.profile.bundles = Array.isArray(manifest.dsh.profile.bundles) ? manifest.dsh.profile.bundles : []

if (uninstall) {
  delete manifest.dependencies[pkgName]
  manifest.dsh.profile.bundles = manifest.dsh.profile.bundles.filter((b) => b !== pkgName)
  writeFileSync(profilePkgPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
  try {
    lstatSync(linkPath)
    rmSync(linkPath, { recursive: true, force: true })
  } catch {
    // link already absent
  }
  console.log(`[install-local] removed ${pkgName} from profile "${profileName}"`)
  process.exit(0)
}

if (
  !existsSync(path.join(repoRoot, 'dist/host/index.js')) ||
  !existsSync(path.join(repoRoot, 'dist/client.js'))
) {
  console.error('[install-local] dist/ artifacts missing — run `npm run build` first.')
  process.exit(1)
}

mkdirSync(profileNodeModules, { recursive: true })
const linkSpec = `link:${repoRoot.replace(/\\/g, '/')}`
manifest.dependencies[pkgName] = linkSpec
if (!manifest.dsh.profile.bundles.includes(pkgName)) {
  manifest.dsh.profile.bundles.push(pkgName)
}
writeFileSync(profilePkgPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8')

try {
  const st = lstatSync(linkPath)
  if (st.isSymbolicLink() || st.isDirectory()) {
    rmSync(linkPath, { recursive: true, force: true })
  }
} catch {
  // link does not exist yet
}

const linkType = process.platform === 'win32' ? 'junction' : 'dir'
symlinkSync(repoRoot, linkPath, linkType)
console.log(`[install-local] linked ${pkgName} -> ${repoRoot}`)
console.log(`[install-local] updated ${profilePkgPath} ("${pkgName}": "${linkSpec}" + dsh.profile.bundles)`)
console.log('[install-local] Restart DSH to load the plugin. Coexists safely with dsh-pinocchio.')
