import { describe, expect, it, vi } from 'vitest'
import {
  buildDshSessionFileUri,
  openFileInDshSidebarPreview,
  resolveAbsoluteFilePath,
} from '../src/client/host-nav'
import clientPlugin from '../src/client/index'
import {
  DEFAULT_SCHEDULE_UI,
  SESSION_CAL_UI_KEY,
  loadScheduleUi,
  sanitizeScheduleUi,
  saveScheduleUi,
} from '../src/client/state'
import { SESSION_CAL_CSS } from '../src/client/styles'

describe('client state persistence', () => {
  it('sanitizes and persists UI preferences under dsh.session-cal.ui.v1', () => {
    const bag = new Map<string, string>()
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v)
      },
    }

    expect(loadScheduleUi(storage)).toEqual(DEFAULT_SCHEDULE_UI)

    const saved = saveScheduleUi(storage, {
      ...DEFAULT_SCHEDULE_UI,
      span: 'week',
      gapMinutes: 60,
      agendaGranularity: 'message',
      wsColorMap: { ws1: 'indigo', ws2: 'invalid' as unknown as 'teal' },
      hiddenWorkspaceIds: ['ws-a', 'ws-a', ''],
    })
    expect(saved.span).toBe('week')
    expect(saved.gapMinutes).toBe(60)
    expect(saved.agendaGranularity).toBe('message')
    expect(saved.wsColorMap).toEqual({ ws1: 'indigo' })
    expect(saved.hiddenWorkspaceIds).toEqual(['ws-a'])
    expect(bag.has(SESSION_CAL_UI_KEY)).toBe(true)

    const reloaded = loadScheduleUi(storage)
    expect(reloaded).toEqual(saved)

    expect(sanitizeScheduleUi({ span: 'bad', gapMinutes: 99, agendaGranularity: 'bad' })).toMatchObject({
      span: '3day',
      gapMinutes: 30,
      agendaGranularity: 'block',
      includeInternal: null,
    })
    expect(sanitizeScheduleUi({ includeInternal: true }).includeInternal).toBe(true)
    expect(sanitizeScheduleUi({ includeInternal: false }).includeInternal).toBe(false)
  })

  it('scopes slide animation classes under .sc-root with distinct A/B keyframes, keeps .sc-pop caret unclipped, and pins toolbar view switcher in CSS grid', () => {
    expect(SESSION_CAL_CSS).not.toMatch(/^\.is-slide-/m)
    expect(SESSION_CAL_CSS).toContain('.sc-root .sc-slide-next-a')
    expect(SESSION_CAL_CSS).toContain('@keyframes scSlideNextA')
    expect(SESSION_CAL_CSS).toContain('@keyframes scSlideNextB')
    expect(SESSION_CAL_CSS).toMatch(/\.sc-pop\s*\{[^}]*overflow:\s*visible/)
    expect(SESSION_CAL_CSS).toMatch(
      /\.sc-bar\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s+auto\s+minmax\(0,\s*1fr\)/,
    )
    expect(SESSION_CAL_CSS).toContain('@container scmain (max-width: 900px)')
  })
})

describe('client host navigation & sidebarRight file preview', () => {
  it('builds clean dsh-resource session URIs and resolves relative paths', () => {
    expect(buildDshSessionFileUri('sess-1', 'D:\\proj\\src\\a b.ts', 'D:\\proj')).toBe(
      'dsh-resource://file/session/sess-1/src/a%20b.ts',
    )
    expect(buildDshSessionFileUri('sess-1', 'src/index.ts', 'D:\\proj')).toBe(
      'dsh-resource://file/session/sess-1/src/index.ts',
    )
    expect(resolveAbsoluteFilePath('src/index.ts', 'D:\\proj')).toBe('D:\\proj\\src\\index.ts')
    expect(resolveAbsoluteFilePath('D:\\other\\x.ts', 'D:\\proj')).toBe('D:\\other\\x.ts')
  })

  it('switches session, waits for sidebarRight.mounted, and calls sidebarRight.openResource', async () => {
    let currentMounted = 'other-session'
    let listener: (() => void) | null = null
    const openSession = vi.fn(() => {
      setTimeout(() => {
        currentMounted = 'sess-42'
        if (listener) listener()
      }, 15)
    })
    const openResource = vi.fn()
    const fallbackOpenPath = vi.fn(async () => {})

    const ctx = {
      get: (name: string) => {
        if (name === 'uiWorkspace') return { openSession }
        if (name === 'sidebarRight') {
          return {
            mounted: {
              getSnapshot: () => currentMounted,
              subscribe: (cb: () => void) => {
                listener = cb
                return () => {
                  listener = null
                }
              },
            },
            openResource,
          }
        }
        return null
      },
    }

    const res = await openFileInDshSidebarPreview(ctx, {
      sessionId: 'sess-42',
      filePath: 'src/client/ScheduleView.tsx',
      workspacePath: 'D:\\dsh-session-cal',
      fallbackOpenPath,
    })

    expect(res).toEqual({ ok: true, via: 'sidebarRight' })
    expect(openSession).toHaveBeenCalledWith('sess-42')
    expect(openResource).toHaveBeenCalledWith(
      'dsh-resource://file/session/sess-42/src/client/ScheduleView.tsx',
    )
    expect(fallbackOpenPath).not.toHaveBeenCalled()
  })

  it('falls back to Host openPath when sidebarRight is unavailable', async () => {
    const fallbackOpenPath = vi.fn(async () => {})
    const ctx = { get: () => null }
    const res = await openFileInDshSidebarPreview(ctx, {
      sessionId: 'sess-1',
      filePath: 'README.md',
      workspacePath: 'D:\\dsh-session-cal',
      fallbackOpenPath,
    })
    expect(res).toEqual({ ok: true, via: 'hostOpenPath' })
    expect(fallbackOpenPath).toHaveBeenCalledWith('D:\\dsh-session-cal\\README.md')
  })
})

describe('client plugin registration contract', () => {
  it('declares inject as strict string array ["slots"] and registers main, panellist, and settings.section (Pitfall #10)', () => {
    expect(clientPlugin.inject).toEqual(['slots'])
    const registered: Record<string, unknown>[] = []
    const ctx = {
      slots: {
        inject: (_name: string, fn: () => void) => fn(),
        register: (meta: Record<string, unknown>) => {
          registered.push(meta)
          return () => {}
        },
      },
      effect: (fn: () => void) => fn(),
      get: () => null,
    }

    clientPlugin.apply(ctx as unknown as Parameters<typeof clientPlugin.apply>[0])
    expect(registered.find((m) => m.name === 'main' && m.key === 'session-cal')).toBeTruthy()
    expect(registered.find((m) => m.name === 'sidebar.panellist' && m.id === 'session-cal')).toBeTruthy()
    expect(registered.find((m) => m.name === 'settings.section' && m.id === 'session-cal')).toBeTruthy()
  })
})
