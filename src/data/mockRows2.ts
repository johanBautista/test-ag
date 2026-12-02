import type { Row2, SelectOption } from '../types2'

/*
 * Options travel with the row (they are not fetched per field like in Tabla 1).
 * The arrays are read-only as far as the grid is concerned; cells never mutate
 * them, so sharing the same reference across rows is safe.
 */
const colorOptions: SelectOption[] = [
  { value: 'red', label: 'Rojo' },
  { value: 'green', label: 'Verde' },
  { value: 'blue', label: 'Azul' },
]

const testOptions: SelectOption[] = [
  { value: 't-1', label: 'test1' },
  { value: 't-2', label: 'test2' },
  { value: 't-3', label: 'test3' },
]

const sizeOptions: SelectOption[] = [
  { value: 's', label: 'Chico' },
  { value: 'm', label: 'Mediano' },
  { value: 'l', label: 'Grande' },
]

export const mockRows2: Row2[] = [
  {
    id: 'row-1',
    string: 'Fila con valores iniciales',
    list: 'A, B, C',
    initialDropdownA: 'green',
    dropdownColA: colorOptions,
    initialDropdownB: 'm',
    dropdownColB: sizeOptions,
    initialDropdownC: 't-2',
    dropdownColC: testOptions,
  },
  {
    id: 'row-2',
    string: 'Fila sin valores iniciales',
    list: 'X, Y',
    initialDropdownA: null,
    dropdownColA: colorOptions,
    initialDropdownB: null,
    dropdownColB: sizeOptions,
    initialDropdownC: null,
    dropdownColC: testOptions,
  },
  {
    id: 'row-3',
    string: 'Fila con opciones vacías',
    list: '—',
    initialDropdownA: null,
    dropdownColA: [],
    initialDropdownB: null,
    dropdownColB: [],
    initialDropdownC: null,
    dropdownColC: [],
  },
]
