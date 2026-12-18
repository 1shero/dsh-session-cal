/**
 * Shared UI kit for `dsh-session-cal`:
 * - Clean inline SVG icons;
 * - Spring sliding-thumb hook (`useSlidingThumb`) ported from `workspace-schedule-kit.js`
 *   with untransformed `offsetLeft`/`offsetWidth` measurement (Pitfall #57), zero initial
 *   fly-in, and zero spurious re-animation when `activeKey` does not change;
 * - Native DSH Dark/Light theme detector (samples resolved `--dsw-alias-bg-base` luminance
 *   plus `MutationObserver` on `<html>` & `prefers-color-scheme`).
 *
 * Zero module-level mutable state.
 */

import React from 'react'
import type { BlockLabelPair } from '../shared/schedule-model'

export type ScheduleIconName =
  | 'calendar'
  | 'sidebar'
  | 'prev'
  | 'next'
  | 'search'
  | 'sliders'
  | 'list'
  | 'filter'
  | 'check'
  | 'sort'
  | 'external'
  | 'archive'
  | 'unarchive'
  | 'file'
  | 'copy'
  | 'settings'
  | 'refresh'
  | 'clock'
  | 'blocks'
  | 'messages'
  | 'close'
  | 'plus'
  | 'trash'
  | 'transpose'

export function renderIcon(name: ScheduleIconName, size = 14): React.ReactElement | null {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    style: { display: 'block', flex: '0 0 auto' },
  }

  switch (name) {
    case 'calendar':
      return (
        <svg {...p}>
          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
          <path d="M3 9.5H21M8 2.8V6M16 2.8V6" />
          <path d="M7.5 13.5H11.5M7.5 17H14.5" />
        </svg>
      )
    case 'sidebar':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4V20" />
        </svg>
      )
    case 'prev':
      return (
        <svg {...p}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      )
    case 'next':
      return (
        <svg {...p}>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      )
    case 'search':
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="7" />
          <line x1="20.5" y1="20.5" x2="16.2" y2="16.2" />
        </svg>
      )
    case 'sliders':
      return (
        <svg {...p}>
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
          <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
          <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
          <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'list':
      return (
        <svg {...p}>
          <line x1="8" y1="6" x2="20" y2="6" />
          <line x1="8" y1="12" x2="20" y2="12" />
          <line x1="8" y1="18" x2="20" y2="18" />
          <circle cx="4.5" cy="6" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="4.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="4.5" cy="18" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'filter':
      return (
        <svg {...p}>
          <polygon points="3 5 21 5 14 13.5 14 19 10 21 10 13.5 3 5" />
        </svg>
      )
    case 'check':
      return (
        <svg {...p} strokeWidth={2.6}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )
    case 'sort':
      return (
        <svg {...p}>
          <path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />
        </svg>
      )
    case 'external':
      return (
        <svg {...p}>
          <path d="M14 4h6v6M10 14L20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6" />
        </svg>
      )
    case 'archive':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="4.5" rx="1" />
          <path d="M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5" />
          <path d="M10 13h4" />
        </svg>
      )
    case 'unarchive':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="4.5" rx="1" />
          <path d="M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5" />
          <path d="M12 16.5v-5M9.5 14L12 11.5 14.5 14" />
        </svg>
      )
    case 'file':
      return (
        <svg {...p}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <polyline points="14 3 14 8 19 8" />
        </svg>
      )
    case 'copy':
      return (
        <svg {...p}>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )
    case 'settings':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
    case 'refresh':
      return (
        <svg {...p}>
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
      )
    case 'clock':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      )
    case 'blocks':
      return (
        <svg {...p} strokeWidth={1.7}>
          <rect x="4" y="4.5" width="16" height="6" rx="1.5" />
          <rect x="4" y="13.5" width="16" height="6" rx="1.5" />
        </svg>
      )
    case 'messages':
      return (
        <svg {...p} strokeWidth={1.8}>
          <path d="M4 6h16M4 12h16M4 18h11" />
          <circle cx="19" cy="18" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'close':
      return (
        <svg {...p}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      )
    case 'plus':
      return (
        <svg {...p}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      )
    case 'trash':
      return (
        <svg {...p}>
          <polyline points="3 6 5 6 21 6" />
          <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20L5 6" />
        </svg>
      )
    case 'transpose':
      return (
        <svg {...p}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.2" />
          <path d="M9.5 4v16" />
          <path d="M12.5 9h5M12.5 13h3.5M12.5 17h4.2" />
        </svg>
      )
    default:
      return null
  }
}

/**
 * Sliding pill thumb positioned via untransformed `offsetLeft` / `offsetWidth` (Pitfall #57).
 * - First mount or layout visibility change snaps immediately (`transition: none`) so there is
 *   NEVER a fly-in animation on mount or unrelated re-renders.
 * - Animated spring glide ONLY triggers when `activeKey` actually changes!
 */
export function useSlidingThumb(
  segRef: React.RefObject<HTMLElement | null>,
  thumbRef: React.RefObject<HTMLElement | null>,
  activeKey: string,
  layoutKey = '',
): void {
  const prevActiveRef = React.useRef<string>('')
  const prevLayoutRef = React.useRef<string>('')
  const initializedRef = React.useRef<boolean>(false)
  const useIsoLayout = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect

  useIsoLayout(() => {
    const seg = segRef.current
    const thumb = thumbRef.current
    if (!seg || !thumb) return

    const activeBtn = seg.querySelector('button.on') as HTMLElement | null
    if (!activeBtn) {
      thumb.style.opacity = '0'
      return
    }
    const left = activeBtn.offsetLeft
    const width = activeBtn.offsetWidth
    if (width <= 0) return

    const keyChanged =
      initializedRef.current && prevActiveRef.current !== activeKey && prevLayoutRef.current === layoutKey
    prevActiveRef.current = activeKey
    prevLayoutRef.current = layoutKey
    initializedRef.current = true

    if (!keyChanged) {
      const prevTrans = thumb.style.transition
      thumb.style.transition = 'none'
      thumb.style.transform = `translate3d(${left}px, 0, 0)`
      thumb.style.width = `${width}px`
      thumb.style.opacity = '1'
      // Force style flush once so subsequent real key changes animate cleanly
      void thumb.offsetWidth
      thumb.style.transition = prevTrans
    } else {
      thumb.style.transform = `translate3d(${left}px, 0, 0)`
      thumb.style.width = `${width}px`
      thumb.style.opacity = '1'
    }
  }, [activeKey, layoutKey])
}

export interface AnimState {
  dir: '' | 'next' | 'prev' | 'fade'
  seq: number
}

export function animToggleClass(prefix: string, anim: AnimState | null | undefined): string {
  if (!anim || !anim.dir || !anim.seq) return ''
  const parity = anim.seq % 2 === 0 ? 'a' : 'b'
  return `${prefix}-${anim.dir}-${parity}`
}

function parseRgbLuminance(colorStr: string): number | null {
  const m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(String(colorStr || ''))
  if (m) {
    return 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])
  }
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(colorStr || '').trim())
  if (hex) {
    let h = hex[1]
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]
    const r = parseInt(h.slice(0, 2), 16)
    const g = parseInt(h.slice(2, 4), 16)
    const b = parseInt(h.slice(4, 6), 16)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  return null
}

/**
 * Detect whether the native DSH Host UI is currently in `'light'` or `'dark'` mode.
 */
export function detectDshTheme(anchorEl?: HTMLElement | null): 'dark' | 'light' {
  if (typeof document === 'undefined' || typeof window === 'undefined') return 'dark'
  const root = document.documentElement
  const body = document.body

  // 1. Explicit theme attribute or class on <html> / <body>
  const attr = (
    root.getAttribute('data-theme') ||
    root.getAttribute('data-color-mode') ||
    body?.getAttribute('data-theme') ||
    ''
  ).toLowerCase()
  if (attr.includes('light')) return 'light'
  if (attr.includes('dark')) return 'dark'

  // 2. Sample DSH's `--dsw-alias-bg-base` token or resolved body background luminance
  try {
    const target = anchorEl || body || root
    const cs = window.getComputedStyle(target)
    const dswBg = cs.getPropertyValue('--dsw-alias-bg-base').trim()
    const lumFromVar = parseRgbLuminance(dswBg)
    if (lumFromVar !== null) return lumFromVar >= 145 ? 'light' : 'dark'

    const bodyBg = body ? window.getComputedStyle(body).backgroundColor : ''
    const lumFromBody = parseRgbLuminance(bodyBg)
    if (lumFromBody !== null && bodyBg !== 'rgba(0, 0, 0, 0)') {
      return lumFromBody >= 145 ? 'light' : 'dark'
    }
  } catch {
    /* fallback below */
  }

  // 3. OS prefers-color-scheme fallback
  if (typeof window.matchMedia === 'function') {
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
  }
  return 'dark'
}

export function useDshTheme(anchorRef?: React.RefObject<HTMLElement | null>): 'dark' | 'light' {
  const [theme, setTheme] = React.useState<'dark' | 'light'>(() => detectDshTheme(anchorRef?.current))

  React.useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined
    const sync = () => {
      const next = detectDshTheme(anchorRef?.current)
      setTheme((prev) => (prev === next ? prev : next))
    }
    sync()
    const mo = typeof MutationObserver === 'function' ? new MutationObserver(sync) : null
    if (mo) {
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-color-mode'],
      })
      if (document.body) {
        mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
      }
    }
    const mql =
      typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: light)') : null
    if (mql && typeof mql.addEventListener === 'function') mql.addEventListener('change', sync)
    return () => {
      if (mo) mo.disconnect()
      if (mql && typeof mql.removeEventListener === 'function') mql.removeEventListener('change', sync)
    }
  }, [])

  return theme
}

/**
 * Render a colored block/agenda header label that smoothly cross-fades between
 * `primary` and `alternate` on CSS `:hover` (zero React re-renders, zero layout shift).
 */
export function renderSwapLabel(
  pair: BlockLabelPair,
  className: string,
  style?: React.CSSProperties,
): React.ReactElement {
  if (!pair.canSwap) {
    return (
      <span className={className} style={style}>
        {pair.primary}
      </span>
    )
  }
  return (
    <span className={`${className} sc-swap-lbl`} style={style}>
      <span className="sc-swap-primary">{pair.primary}</span>
      <span className="sc-swap-alt" aria-hidden="true">
        {pair.alternate}
      </span>
    </span>
  )
}
