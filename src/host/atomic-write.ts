/**
 * Atomic temp-file + rename persistence with Windows EPERM/EBUSY/EACCES retry.
 * Shared by `schedule-store.ts` and `settings-store.ts`.
 * Zero module-level mutable state.
 */

import crypto from 'node:crypto'
import fsp from 'node:fs/promises'
import path from 'node:path'

export async function atomicWriteFile(
  filePath: string,
  data: Buffer | string,
  encoding?: BufferEncoding,
): Promise<void> {
  await fsp.mkdir(path.dirname(filePath), { recursive: true })
  const tempPath = `${filePath}.tmp.${process.pid}.${crypto.randomUUID().slice(0, 12)}`
  if (typeof data === 'string') {
    await fsp.writeFile(tempPath, data, encoding || 'utf8')
  } else {
    await fsp.writeFile(tempPath, data)
  }

  let lastError: unknown = null
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      await fsp.rename(tempPath, filePath)
      return
    } catch (err) {
      lastError = err
      const code = (err as NodeJS.ErrnoException)?.code
      if ((code === 'EPERM' || code === 'EBUSY' || code === 'EACCES') && attempt < 3) {
        await new Promise((r) => setTimeout(r, 25 * Math.pow(2, attempt)))
        continue
      }
      break
    }
  }

  await fsp.unlink(tempPath).catch(() => {})
  if (lastError) throw lastError
}
