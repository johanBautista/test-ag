import type { Row2SubmitPayload } from '../types2'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface SubmitResult2 {
  ok: true
  received: Row2SubmitPayload
  receivedAt: string
}

/**
 * Simulated POST for Tabla 2. In a real consumer this becomes:
 *   fetch('/api/tabla2', { method: 'POST', body: JSON.stringify(payload) })
 */
export async function submitRow2(
  payload: Row2SubmitPayload,
): Promise<SubmitResult2> {
  await delay(700)
  console.info('[mock API] POST /api/tabla2', payload)
  return { ok: true, received: payload, receivedAt: new Date().toISOString() }
}
