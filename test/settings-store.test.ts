import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import {
  createSettingsStore,
  isWorkspacePermanentlyExcluded,
  matchesHiddenTitleKeyword,
} from '../src/host/settings-store'

const tempDirs: string[] = []

async function makeTempDir(): Promise<string> {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'dsh-sc-settings-'))
  tempDirs.push(dir)
  return dir
}

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!
    await fsp.rm(dir, { recursive: true, force: true }).catch(() => {})
  }
})

describe('settings-store', () => {
  it('loads defaults when settings.json does not exist and persists atomically including title keywords', async () => {
    const dir = await makeTempDir()
    const store = createSettingsStore(dir)
    const initial = await store.load()
    expect(initial).toEqual({
      hiddenWorkspaceIds: [],
      hiddenPathPrefixes: [],
      hiddenTitleKeywords: [],
      hideInternalByDefault: true,
    })

    const saved = await store.save({
      hiddenWorkspaceIds: ['ws-secret', 'ws-secret', ''],
      hiddenPathPrefixes: ['D:\\scratch\\', 'd:/SCRATCH'],
      hiddenTitleKeywords: ['  摘要器 ', '摘要器', 'Smoke Test', 'smoke test', ''],
      hideInternalByDefault: false,
    })
    expect(saved.hiddenWorkspaceIds).toEqual(['ws-secret'])
    expect(saved.hiddenPathPrefixes).toEqual(['D:\\scratch\\'])
    expect(saved.hiddenTitleKeywords).toEqual(['摘要器', 'Smoke Test'])
    expect(saved.hideInternalByDefault).toBe(false)

    // Re-read from fresh instance to verify atomic disk persistence
    const store2 = createSettingsStore(dir)
    expect(await store2.load()).toEqual(saved)
  })

  it('matches permanently excluded workspaces by ID or case/slash-insensitive path prefix', () => {
    const settings = {
      hiddenWorkspaceIds: ['ws-hidden'],
      hiddenPathPrefixes: ['D:\\Scratch\\Demos'],
      hiddenTitleKeywords: [],
      hideInternalByDefault: true,
    }
    expect(isWorkspacePermanentlyExcluded({ id: 'ws-hidden', path: 'd:/work/a' }, settings)).toEqual({
      excluded: true,
      byId: true,
      byPrefix: false,
    })
    expect(
      isWorkspacePermanentlyExcluded({ id: 'ws-2', path: 'd:/scratch/demos/sub/proj' }, settings),
    ).toEqual({
      excluded: true,
      byId: false,
      byPrefix: true,
    })
    expect(isWorkspacePermanentlyExcluded({ id: 'ws-3', path: 'd:/scratch/demos-other' }, settings)).toEqual({
      excluded: false,
      byId: false,
      byPrefix: false,
    })
  })

  it('matches session title / prompt keywords case-insensitively', () => {
    const settings = {
      hiddenWorkspaceIds: [],
      hiddenPathPrefixes: [],
      hiddenTitleKeywords: ['每日巡检', 'Smoke Test'],
      hideInternalByDefault: true,
    }
    expect(matchesHiddenTitleKeyword(['自动触发：每日巡检报告'], settings)).toBe(true)
    expect(matchesHiddenTitleKeyword(['', 'Running smoke test on CI'], settings)).toBe(true)
    expect(matchesHiddenTitleKeyword(['Implement calendar view'], settings)).toBe(false)
    expect(matchesHiddenTitleKeyword([], settings)).toBe(false)
  })
})
