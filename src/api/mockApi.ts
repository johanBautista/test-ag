import type { SelectOption, SelectorField, SubmitPayload } from '../types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Simulated per-field options endpoint.
 *
 * - `brand` and `category` return data, simulating selectors whose options
 *   are loaded from an API.
 * - `supplier` returns an empty list on purpose. The cell then shows only the
 *   "selecciona" placeholder, simulating a selector with no API data.
 */
const OPTIONS: Record<SelectorField, SelectOption[]> = {
  brand: [
    { value: 'acme', label: 'ACME' },
    { value: 'globex', label: 'Globex' },
    { value: 'initech', label: 'Initech' },
    { value: 'umbrella', label: 'Umbrella' },
  ],
  category: [
    { value: 'electronics', label: 'Electrónica' },
    { value: 'home', label: 'Hogar' },
    { value: 'office', label: 'Oficina' },
    { value: 'sports', label: 'Deportes' },
  ],
  supplier: [],
}

export async function fetchSelectOptions(
  field: SelectorField,
): Promise<SelectOption[]> {
  await delay(250 + Math.random() * 350)
  return OPTIONS[field].map((option) => ({ ...option }))
}

export interface SubmitResult {
  ok: true
  received: SubmitPayload
  receivedAt: string
}

/**
 * Simulated POST. In a real consumer this becomes:
 *   fetch('/api/rows', { method: 'POST', body: JSON.stringify(payload) })
 */
export async function submitRow(payload: SubmitPayload): Promise<SubmitResult> {
  await delay(700)
  console.info('[mock API] POST /api/rows', payload)
  return { ok: true, received: payload, receivedAt: new Date().toISOString() }
}
