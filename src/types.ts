export interface SelectOption {
  value: string
  label: string
}

export interface ProductRow {
  id: number
  name: string
  brand: string | null
  category: string | null
  supplier: string | null
  price: number
  stock: number
}

/** The three dropdown ("selector") fields rendered by the dropdown cell. */
export type SelectorField = 'brand' | 'category' | 'supplier'

export const SELECTOR_FIELDS: SelectorField[] = ['brand', 'category', 'supplier']

/** Payload sent to the (simulated) API when the user submits a row. */
export interface SubmitPayload {
  /** Every column value of the selected row, selectors included. */
  row: ProductRow
  /** Current values of the three selector columns. */
  selectors: Record<SelectorField, string | null>
  /** Which selectors differ from their initial value. */
  changedSelectors: SelectorField[]
}
