import type { SelectOption } from './types'

/**
 * Re-exported so the Tabla 2 modules can import everything from `types2`
 * without depending directly on the Tabla 1 module.
 */
export type { SelectOption }

/** The two selector columns rendered by Tabla 2. */
export type DropdownField = 'dropdownColA' | 'dropdownColB'

export const DROPDOWN_FIELDS: DropdownField[] = ['dropdownColA', 'dropdownColB']

/**
 * A Tabla 2 row.
 *
 * Unlike Tabla 1 (where options are fetched from the API keyed by field), here
 * the options travel WITH the row and the original value of each selector is
 * kept in its own `initial*` field. This mirrors the real-world data shape:
 *
 *   dropdownColA: SelectOption[]      // options for selector A
 *   initialDropdownA: string | null   // value it had when the row was loaded
 */
export interface Row2 {
  id: string
  string: string
  list: string
  initialDropdownA: string | null
  dropdownColA: SelectOption[]
  initialDropdownB: string | null
  dropdownColB: SelectOption[]
}

/** Maps each selector column to the field holding its original value. */
export const INITIAL_FIELDS: Record<
  DropdownField,
  'initialDropdownA' | 'initialDropdownB'
> = {
  dropdownColA: 'initialDropdownA',
  dropdownColB: 'initialDropdownB',
}

/**
 * Consumer-owned map of in-progress selections, keyed by row id and then by
 * selector field. A missing entry means "untouched" (fall back to the row's
 * initial value); an explicit `null` means "the user cleared it".
 */
export type SelectedByRowId = Record<
  string,
  Partial<Record<DropdownField, string | null>>
>

/** Emitted by a dropdown cell when the user picks an option. */
export interface DropdownChangePayload {
  rowId: string
  field: DropdownField
  value: string | null
}

/** Payload sent to the (simulated) API when the user submits a Tabla 2 row. */
export interface Row2SubmitPayload {
  /** The row itself (data + the options that travelled with it). */
  row: Row2
  /** Resolved selector values: stored selection, else the row's initial value. */
  selectors: Record<DropdownField, string | null>
  /** Selectors whose resolved value differs from the row's initial value. */
  changedSelectors: DropdownField[]
}
