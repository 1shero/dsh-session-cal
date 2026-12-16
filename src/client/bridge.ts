/**
 * Client-to-Host RPC fetch bridge (`POST /api/session-cal/rpc`).
 * Zero module-level mutable state.
 */

import type { RpcAction } from '../shared/types'

export const CLIENT_RPC_PATH = '/api/session-cal/rpc'

export type RpcClient = <T = Record<string, unknown>>(
  action: RpcAction,
  payload?: Record<string, unknown>,
) => Promise<T>

export function createRpcBridge(route = CLIENT_RPC_PATH): RpcClient {
  return async function rpc<T = Record<string, unknown>>(
    action: RpcAction,
    payload: Record<string, unknown> = {},
  ): Promise<T> {
    const res = await fetch(route, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload }),
    })
    let data: unknown = null
    try {
      data = await res.json()
    } catch {
      data = null
    }
    if (!res.ok) {
      const errMsg =
        data && typeof data === 'object' && typeof (data as Record<string, unknown>).error === 'string'
          ? String((data as Record<string, unknown>).error)
          : `HTTP ${res.status}`
      throw new Error(errMsg)
    }
    return data as T
  }
}
