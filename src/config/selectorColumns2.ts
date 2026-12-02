import type { SelectorColumn } from '../types2'

/**
 * The selector columns rendered by Tabla 2.
 *
 * TO ADD A NEW SELECTOR:
 *   1. Add its options array field (e.g. `dropdownColD`) to every row.
 *   2. Add its initial value field (e.g. `initialDropdownD`) to every row.
 *   3. Add one entry here.
 * Nothing else changes: the cell renderer and the table are generic.
 */
export const selectorColumns2: SelectorColumn[] = [
  { field: 'dropdownColA', header: 'Selector A', initialField: 'initialDropdownA' },
  { field: 'dropdownColB', header: 'Selector B', initialField: 'initialDropdownB' },
  { field: 'dropdownColC', header: 'Selector C', initialField: 'initialDropdownC' },
]
