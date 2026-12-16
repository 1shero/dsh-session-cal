/**
 * Short-TTL coalescing cache for `sessionController.list()` so concurrent
 * schedule/detail/settings RPCs share one Host list round-trip.
 *
 * Ported from `dsh-pinocchio/lib/shared-session-list.js`.
 * Zero module-level mutable state.
 */

export interface SharedSessionListOptions<T> {
  ttlMs?: number
  now?: () => number
  listFn: () => Promise<T>
}

export interface SharedSessionList<T> {
  get: (options?: { force?: boolean }) => Promise<T>
  invalidate: () => void
}

export function createSharedSessionList<T = unknown>(
  options: SharedSessionListOptions<T>,
): SharedSessionList<T> {
  const ttlMs = Math.max(0, Math.floor(Number(options.ttlMs ?? 800) || 0))
  const now = typeof options.now === 'function' ? options.now : () => Date.now()
  const listFn = options.listFn

  let cachedValue: T | undefined
  let hasCache = false
  let cachedAt = 0
  let inFlight: Promise<T> | null = null

  async function get(opts: { force?: boolean } = {}): Promise<T> {
    if (!opts.force && hasCache && now() - cachedAt <= ttlMs) {
      return cachedValue as T
    }
    if (inFlight) return inFlight
    inFlight = Promise.resolve()
      .then(() => listFn())
      .then((value) => {
        cachedValue = value
        hasCache = true
        cachedAt = now()
        inFlight = null
        return value
      })
      .catch((err) => {
        inFlight = null
        throw err
      })
    return inFlight
  }

  function invalidate(): void {
    hasCache = false
    cachedAt = 0
  }

  return { get, invalidate }
}
