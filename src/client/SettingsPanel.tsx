/**
 * Shared Settings Panel rendered in BOTH:
 * 1. Native DSH `settings.section` (`id: 'session-cal'`);
 * 2. The shortcut modal triggered from toolbar Options ("管理永久隐藏的工作区…").
 *
 * Reads/writes Host `settings.json` via `settingsGet` / `settingsSave` RPCs,
 * and exposes SQLite derived cache stats + "Rebuild Index Cache" (`cacheReset`).
 * Zero module-level mutable state.
 */

import React from 'react'
import { createTranslator, formatBytesCompact } from '../shared/i18n'
import type {
  CacheStats,
  KnownWorkspaceSettingEntry,
  LocaleId,
  SessionCalSettings,
  SettingsResponse,
} from '../shared/types'
import type { RpcClient } from './bridge'
import { renderIcon, useDshTheme } from './kit'

export interface SettingsPanelProps {
  rpc: RpcClient
  locale: LocaleId
  theme?: 'dark' | 'light'
  onSettingsChanged?: () => void
}

export function SettingsPanel(props: SettingsPanelProps): React.ReactElement {
  const { rpc, locale, onSettingsChanged } = props
  const autoTheme = useDshTheme()
  const theme = props.theme || autoTheme
  const t = React.useMemo(() => createTranslator(locale), [locale])

  const [loading, setLoading] = React.useState(true)
  const [saving, setSaving] = React.useState(false)
  const [rebuilding, setRebuilding] = React.useState(false)
  const [statusMsg, setStatusMsg] = React.useState('')
  const [errorMsg, setErrorMsg] = React.useState('')
  const [prefixInput, setPrefixInput] = React.useState('')
  const [keywordInput, setKeywordInput] = React.useState('')

  const [settings, setSettings] = React.useState<SessionCalSettings>({
    hiddenWorkspaceIds: [],
    hiddenPathPrefixes: [],
    hiddenTitleKeywords: [],
    hideInternalByDefault: true,
  })
  const [knownWorkspaces, setKnownWorkspaces] = React.useState<KnownWorkspaceSettingEntry[]>([])
  const [cacheStats, setCacheStats] = React.useState<CacheStats | null>(null)
  const mountedRef = React.useRef(true)
  const savingRef = React.useRef(false)

  React.useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const loadSettings = React.useCallback(() => {
    setLoading(true)
    setErrorMsg('')
    rpc<SettingsResponse>('settingsGet', {})
      .then((res) => {
        if (!mountedRef.current) return
        setLoading(false)
        if (res && res.ok) {
          setSettings(res.settings)
          setKnownWorkspaces(Array.isArray(res.knownWorkspaces) ? res.knownWorkspaces : [])
          setCacheStats(res.cacheStats || null)
        } else {
          setErrorMsg(res?.error || 'Failed to load settings')
        }
      })
      .catch((err) => {
        if (!mountedRef.current) return
        setLoading(false)
        setErrorMsg(String((err as Error)?.message || err))
      })
  }, [rpc])

  React.useEffect(() => {
    loadSettings()
  }, [loadSettings])

  const commitSettings = (next: SessionCalSettings) => {
    if (savingRef.current) return
    savingRef.current = true
    setSaving(true)
    setErrorMsg('')
    setStatusMsg('')
    setSettings(next)
    rpc<SettingsResponse>('settingsSave', { settings: next })
      .then((res) => {
        savingRef.current = false
        if (!mountedRef.current) return
        setSaving(false)
        if (res && res.ok) {
          setSettings(res.settings)
          setKnownWorkspaces(Array.isArray(res.knownWorkspaces) ? res.knownWorkspaces : [])
          setCacheStats(res.cacheStats || null)
          setStatusMsg(t('settingsSaved'))
          if (onSettingsChanged) onSettingsChanged()
        } else {
          setErrorMsg(res?.error || 'Failed to save settings')
        }
      })
      .catch((err) => {
        savingRef.current = false
        if (!mountedRef.current) return
        setSaving(false)
        setErrorMsg(String((err as Error)?.message || err))
      })
  }

  const toggleHiddenWorkspace = (wsId: string) => {
    if (savingRef.current) return
    const cur = new Set(settings.hiddenWorkspaceIds)
    if (cur.has(wsId)) cur.delete(wsId)
    else cur.add(wsId)
    commitSettings({ ...settings, hiddenWorkspaceIds: Array.from(cur) })
  }

  const addPrefixRule = () => {
    if (savingRef.current) return
    const val = prefixInput.trim()
    if (!val) return
    setPrefixInput('')
    commitSettings({
      ...settings,
      hiddenPathPrefixes: [...settings.hiddenPathPrefixes, val],
    })
  }

  const removePrefixRule = (target: string) => {
    if (savingRef.current) return
    commitSettings({
      ...settings,
      hiddenPathPrefixes: settings.hiddenPathPrefixes.filter((p) => p !== target),
    })
  }

  const addKeywordRule = () => {
    if (savingRef.current) return
    const val = keywordInput.trim()
    if (!val) return
    setKeywordInput('')
    commitSettings({
      ...settings,
      hiddenTitleKeywords: [...(settings.hiddenTitleKeywords || []), val],
    })
  }

  const removeKeywordRule = (target: string) => {
    if (savingRef.current) return
    commitSettings({
      ...settings,
      hiddenTitleKeywords: (settings.hiddenTitleKeywords || []).filter((k) => k !== target),
    })
  }

  const handleRebuildCache = () => {
    setRebuilding(true)
    setErrorMsg('')
    setStatusMsg('')
    rpc<{ ok: boolean; cacheStats?: CacheStats; error?: string }>('cacheReset', {})
      .then((res) => {
        if (!mountedRef.current) return
        setRebuilding(false)
        if (res && res.ok) {
          if (res.cacheStats) setCacheStats(res.cacheStats)
          setStatusMsg(t('settingsRebuildDone'))
          if (onSettingsChanged) onSettingsChanged()
        } else {
          setErrorMsg(res?.error || 'Cache reset failed')
        }
      })
      .catch((err) => {
        if (!mountedRef.current) return
        setRebuilding(false)
        setErrorMsg(String((err as Error)?.message || err))
      })
  }

  return (
    <div className="sc-settings-root" data-sc-theme={theme}>
      <p className="sc-settings-desc">{t('settingsSubtitle')}</p>

      {errorMsg ? <div className="sc-err-bar">{errorMsg}</div> : null}
      {statusMsg ? <div className="sc-settings-status">{statusMsg}</div> : null}

      {/* Known Workspaces permanent hide list */}
      <div className="sc-settings-section">
        <div className="sc-settings-sec-title">{t('settingsKnownTitle')}</div>
        {loading ? (
          <div className="sc-settings-desc">{t('syncBannerLoading')}</div>
        ) : knownWorkspaces.length === 0 ? (
          <div className="sc-settings-desc">{t('settingsNoKnownWorkspaces')}</div>
        ) : (
          <div className="sc-settings-ws-list">
            {knownWorkspaces.map((ws) => {
              const checked = settings.hiddenWorkspaceIds.includes(ws.id)
              return (
                <label key={ws.id} className="sc-settings-ws-item">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={saving}
                    onChange={() => toggleHiddenWorkspace(ws.id)}
                  />
                  <div className="sc-settings-ws-info">
                    <div className="sc-settings-ws-name">
                      <span>{ws.name}</span>
                      {ws.isInternal ? <span className="sc-badge">{t('internalBadge')}</span> : null}
                      {ws.hiddenByPrefix ? (
                        <span className="sc-badge is-warn">{t('settingsHiddenByPrefixTag')}</span>
                      ) : null}
                    </div>
                    {ws.path ? <div className="sc-settings-ws-path">{ws.path}</div> : null}
                  </div>
                </label>
              )
            })}
          </div>
        )}
      </div>

      {/* Custom directory path prefixes */}
      <div className="sc-settings-section">
        <div className="sc-settings-sec-title">{t('settingsPrefixTitle')}</div>
        <div className="sc-settings-desc">{t('settingsPrefixDesc')}</div>
        <div className="sc-prefix-form">
          <input
            type="text"
            className="sc-input"
            placeholder={t('settingsPrefixPlaceholder')}
            value={prefixInput}
            onChange={(e) => setPrefixInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addPrefixRule()
              }
            }}
          />
          <button
            type="button"
            className="sc-btn sc-btn-primary"
            disabled={saving || !prefixInput.trim()}
            onClick={addPrefixRule}
          >
            {renderIcon('plus', 13)}
            <span>{t('settingsAddPrefix')}</span>
          </button>
        </div>
        {settings.hiddenPathPrefixes.length === 0 ? (
          <div className="sc-settings-desc">{t('settingsNoPrefixes')}</div>
        ) : (
          <div className="sc-prefix-list">
            {settings.hiddenPathPrefixes.map((prefix) => (
              <div key={prefix} className="sc-prefix-row">
                <span>{prefix}</span>
                <button
                  type="button"
                  className="sc-micro-btn"
                  disabled={saving}
                  onClick={() => removePrefixRule(prefix)}
                >
                  {renderIcon('trash', 11)}
                  <span>{t('settingsRemovePrefix')}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Custom session title keyword exclusion rules */}
      <div className="sc-settings-section">
        <div className="sc-settings-sec-title">{t('settingsKeywordTitle')}</div>
        <div className="sc-settings-desc">{t('settingsKeywordDesc')}</div>
        <div className="sc-prefix-form">
          <input
            type="text"
            className="sc-input"
            placeholder={t('settingsKeywordPlaceholder')}
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addKeywordRule()
              }
            }}
          />
          <button
            type="button"
            className="sc-btn sc-btn-primary"
            disabled={saving || !keywordInput.trim()}
            onClick={addKeywordRule}
          >
            {renderIcon('plus', 13)}
            <span>{t('settingsAddKeyword')}</span>
          </button>
        </div>
        {(settings.hiddenTitleKeywords || []).length === 0 ? (
          <div className="sc-settings-desc">{t('settingsNoKeywords')}</div>
        ) : (
          <div className="sc-prefix-list">
            {(settings.hiddenTitleKeywords || []).map((kw) => (
              <div key={kw} className="sc-prefix-row">
                <span>{kw}</span>
                <button
                  type="button"
                  className="sc-micro-btn"
                  disabled={saving}
                  onClick={() => removeKeywordRule(kw)}
                >
                  {renderIcon('trash', 11)}
                  <span>{t('settingsRemovePrefix')}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Internal workspace default toggle */}
      <div className="sc-settings-section">
        <div className="sc-settings-sec-title">{t('settingsInternalTitle')}</div>
        <label className="sc-opts-check">
          <span>{t('settingsInternalToggle')}</span>
          <input
            type="checkbox"
            checked={settings.hideInternalByDefault}
            disabled={saving}
            onChange={() =>
              commitSettings({ ...settings, hideInternalByDefault: !settings.hideInternalByDefault })
            }
          />
        </label>
      </div>

      {/* SQLite derived index cache stats + rebuild */}
      <div className="sc-settings-section">
        <div className="sc-settings-sec-title">{t('settingsCacheTitle')}</div>
        <div className="sc-settings-desc">
          {cacheStats
            ? t('settingsCacheMeta', {
                sessions: cacheStats.sessionCount,
                turns: cacheStats.turnCount,
                size: formatBytesCompact(cacheStats.dbBytes),
              })
            : '—'}
        </div>
        {cacheStats?.dbPath ? <div className="sc-settings-ws-path">{cacheStats.dbPath}</div> : null}
        <div>
          <button
            type="button"
            className="sc-btn sc-btn-danger"
            disabled={rebuilding}
            onClick={handleRebuildCache}
          >
            {renderIcon('refresh', 13)}
            <span>{rebuilding ? t('settingsRebuildingCache') : t('settingsRebuildCache')}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
