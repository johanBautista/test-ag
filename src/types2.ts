import type { SelectOption } from './types'

/**
 * Re-exported so the Tabla 2 modules can import everything from `types2`
 * without depending directly on the Tabla 1 module.
 */
export type { SelectOption }

/**
 * Describes ONE selector column. This is the single place that knows the
 * per-column wiring, so supporting N selectors is just adding N entries to
 * `selectorColumns2` — the cell renderer and the table never change.
 */
export interface SelectorColumn {
  /** Column id / data field that exposes the options array (via valueGetter). */
  field: string
  /** Header label shown in the grid. */
  header: string
  /** Row field holding the value the row had when it was loaded. */
  initialField: string
}

/**
 * A Tabla 2 row. The scalar columns are arbitrary; selector columns store
 * their options array under `field` and their original value under
 * `initialField`, exactly as described by `SelectorColumn`.
 */
export interface Row2 {
  id: string
  /** Arbitrary scalar / options columns, keyed by string. */
  [key: string]: unknown
}

/**
 * Consumer-owned map of in-progress selections, keyed by row id and then by
 * selector field. A missing entry means "untouched" (fall back to the row's
 * initial value); an explicit `null` means "the user cleared it".
 */
export type SelectedByRowId = Record<string, Record<string, string | null>>

/** Emitted by a dropdown cell when the user picks an option. */
export interface DropdownChangePayload {
  rowId: string
  field: string
  value: string | null
}

/** Payload sent to the (simulated) API when the user submits a Tabla 2 row. */
export interface Row2SubmitPayload {
  /** The row itself (data + the options that travelled with it). */
  row: Row2
  /** Resolved selector values: stored selection, else the row's initial value. */
  selectors: Record<string, string | null>
  /** Selectors whose resolved value differs from the row's initial value. */
  changedSelectors: string[]
}
