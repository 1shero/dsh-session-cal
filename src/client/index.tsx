/**
 * DSH Client Plugin Entry Point (`src/client/index.tsx`).
 *
 * Strictly adheres to DSH client plugin rules & pitfalls:
 * - `inject: ['slots']` (string array ONLY — Pitfall #10!);
 * - Mounts full-bleed calendar canvas inside `main` slot (`key: 'session-cal'`, Pitfall #3);
 * - Registers left-rail icon in `sidebar.panellist` (`id: 'session-cal'`, `order: 25`, no global hotkey);
 * - Registers native DSH Settings section in `settings.section` (`id: 'session-cal'`, `order: 62`);
 * - Reads DSH `locale`, `uiWorkspace`, and `sidebarRight` lazily via `ctx.get(...)`;
 * - Injects `.sc-*` stylesheet into `<head>` and removes it cleanly on `ctx.effect` dispose;
 * - Wraps views in an ErrorBoundary so plugin render errors never impact the DSH shell.
 */

import React from 'react'
import { createTranslator, normalizeLocale } from '../shared/i18n'
import type { LocaleId } from '../shared/types'
import { createRpcBridge } from './bridge'
import { clientGet, type ClientContextLike } from './host-nav'
import { ScheduleView } from './ScheduleView'
import { SettingsPanel } from './SettingsPanel'
import { SESSION_CAL_CSS, SESSION_CAL_STYLE_ID } from './styles'

interface SlotsServiceLike {
  inject: (slotName: string, fn: () => (() => void) | void) => (() => void) | void
  register: (meta: Record<string, unknown>, component: React.ComponentType<any>) => (() => void) | void
}

interface CordisClientContext extends ClientContextLike {
  slots: SlotsServiceLike
  effect: (fn: () => (() => void) | void) => void
}

interface LocaleServiceLike {
  getLocale?: () => { id?: string; locale?: string } | string | null
  subscribe?: (cb: () => void) => (() => void) | void
}

function readCurrentLocale(ctx: ClientContextLike | null | undefined): LocaleId {
  const locSvc = clientGet<LocaleServiceLike>(ctx, 'locale')
  if (locSvc && typeof locSvc.getLocale === 'function') {
    try {
      const snap = locSvc.getLocale()
      if (typeof snap === 'string') return normalizeLocale(snap)
      if (snap && typeof snap === 'object') return normalizeLocale(snap.id || snap.locale)
    } catch {
      /* fallback below */
    }
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    return normalizeLocale(navigator.language)
  }
  return 'zh'
}

function useDshLocale(ctx: ClientContextLike | null | undefined): LocaleId {
  const [locale, setLocale] = React.useState<LocaleId>(() => readCurrentLocale(ctx))
  React.useEffect(() => {
    const locSvc = clientGet<LocaleServiceLike>(ctx, 'locale')
    setLocale(readCurrentLocale(ctx))
    if (locSvc && typeof locSvc.subscribe === 'function') {
      try {
        const unsub = locSvc.subscribe(() => setLocale(readCurrentLocale(ctx)))
        return typeof unsub === 'function' ? unsub : undefined
      } catch {
        return undefined
      }
    }
    return undefined
  }, [ctx])
  return locale
}

class PluginErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: String(error?.message || error || 'Render error') }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="sc-unavailable">
          <div className="sc-unavailable-card">
            <div className="sc-unavailable-title">Session Calendar Error</div>
            <div className="sc-unavailable-desc">{this.state.message}</div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

function CalendarNavIcon(props: { active?: boolean; size?: number }): React.ReactElement {
  const active = Boolean(props && props.active)
  const size = (props && props.size) || 16
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', flex: '0 0 auto', opacity: active ? 1 : 0.86 }}
    >
      <rect x="3" y="4.5" width="18" height="16.5" rx="3" stroke="currentColor" strokeWidth="1.9" />
      <path d="M3 9.2H21" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 2.8V6.2M16 2.8V6.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <rect x="6.5" y="12" width="4.8" height="2.6" rx="0.8" fill="currentColor" opacity="0.9" />
      <rect x="6.5" y="16" width="8" height="2.6" rx="0.8" fill="currentColor" opacity="0.65" />
      <rect x="13" y="12" width="4.5" height="2.6" rx="0.8" fill="currentColor" opacity="0.75" />
    </svg>
  )
}

function apply(ctx: CordisClientContext): void {
  const rpc = createRpcBridge()
  let settingsListeners = new Set<() => void>()
  let settingsVersion = 0

  const notifySettingsChanged = () => {
    settingsVersion += 1
    for (const fn of settingsListeners) {
      try {
        fn()
      } catch {
        /* ignore */
      }
    }
  }

  // Inject isolated stylesheet into `<head>` and clean up on plugin unload
  ctx.effect(() => {
    if (typeof document === 'undefined') return undefined
    let styleEl = document.getElementById(SESSION_CAL_STYLE_ID) as HTMLStyleElement | null
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = SESSION_CAL_STYLE_ID
      styleEl.setAttribute('data-sc-style', '1')
      document.head.appendChild(styleEl)
    }
    styleEl.textContent = SESSION_CAL_CSS
    return () => {
      const existing = document.getElementById(SESSION_CAL_STYLE_ID)
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing)
      settingsListeners = new Set()
    }
  })

  function MainCalendarMount(): React.ReactElement {
    const locale = useDshLocale(ctx)
    const [refreshSeq, setRefreshSeq] = React.useState(settingsVersion)
    React.useEffect(() => {
      const listener = () => setRefreshSeq(settingsVersion)
      settingsListeners.add(listener)
      return () => {
        settingsListeners.delete(listener)
      }
    }, [])
    return (
      <PluginErrorBoundary>
        <ScheduleView
          ctx={ctx}
          rpc={rpc}
          locale={locale}
          externalRefreshSeq={refreshSeq}
          onSettingsChanged={notifySettingsChanged}
        />
      </PluginErrorBoundary>
    )
  }

  function NativeSettingsMount(): React.ReactElement {
    const locale = useDshLocale(ctx)
    return (
      <PluginErrorBoundary>
        <SettingsPanel rpc={rpc} locale={locale} onSettingsChanged={notifySettingsChanged} />
      </PluginErrorBoundary>
    )
  }

  const labelForSlot = () => {
    const t = createTranslator(readCurrentLocale(ctx))
    return t('pluginTitle')
  }

  const labelForSettings = () => {
    const t = createTranslator(readCurrentLocale(ctx))
    return t('settingsTitle')
  }

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: 'session-cal',
      },
      MainCalendarMount,
    ),
  )

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: 'session-cal',
        order: 25,
        label: labelForSlot,
      },
      CalendarNavIcon,
    ),
  )

  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      {
        name: 'settings.section',
        id: 'session-cal',
        order: 62,
        label: labelForSettings,
        inject: () => ({}),
      },
      NativeSettingsMount,
    ),
  )
}

export default {
  inject: ['slots'],
  apply,
}
