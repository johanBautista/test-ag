<script setup lang="ts">
import { computed } from 'vue'
import type { ICellRendererParams } from 'ag-grid-community'
import type {
  DropdownChangePayload,
  Row2,
  SelectedByRowId,
  SelectOption,
} from '../../types2'

/**
 * Params injected by ag-grid PLUS our own params. ag-grid merges the object
 * passed via `cellRendererParams` at the TOP LEVEL of `params` — there is no
 * `params.cellRendererParams`. (Reading `params.cellRendererParams.x` is the
 * classic bug that silently yields `undefined`.)
 */
type DropdownCellParams = ICellRendererParams<Row2, SelectOption[]> & {
  /** Row field that holds this selector's original value (from SelectorColumn). */
  initialValueField?: string
  selectedByRowId?: SelectedByRowId
  onDropdownChange?: (payload: DropdownChangePayload) => void
}

const props = defineProps<{ params: DropdownCellParams }>()

const rowId = computed(() => {
  const data = props.params.data
  return data?.id != null ? String(data.id) : ''
})

/** `colDef.field` identifies the selector column this cell belongs to. */
const field = computed(() => props.params.colDef?.field ?? '')

/** The options array comes through the column's `valueGetter` as `params.value`. */
const options = computed<SelectOption[]>(() =>
  Array.isArray(props.params.value) ? props.params.value : [],
)

/**
 * Display value: a stored selection wins; otherwise the row's initial value.
 * We distinguish `undefined` (untouched) from `null` (explicitly cleared), so
 * clearing a selector does NOT fall back to the initial value.
 */
const selected = computed(() => {
  const stored = props.params.selectedByRowId?.[rowId.value]?.[field.value]
  if (stored !== undefined) return stored ?? ''
  const initialField = props.params.initialValueField
  const initial = initialField
    ? (props.params.data?.[initialField] as string | null | undefined)
    : null
  return initial ?? ''
})

function handleChange(event: Event) {
  const raw = (event.target as HTMLSelectElement).value
  const value = raw === '' ? null : raw
  // The parent owns the selection map; we just report the change.
  props.params.onDropdownChange?.({
    rowId: rowId.value,
    field: field.value,
    value,
  })
}
</script>

<template>
  <div class="dropdown-cell2">
    <select
      class="dropdown-cell2__select"
      :value="selected"
      :title="options.length ? 'Seleccioná una opción' : 'Sin opciones disponibles'"
      @change="handleChange"
    >
      <option value="" disabled>selecciona</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <span v-if="options.length === 0" class="dropdown-cell2__hint">sin datos</span>
  </div>
</template>

<style scoped>
.dropdown-cell2 {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}

.dropdown-cell2__select {
  width: 100%;
  padding: 4px 6px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  font-size: 13px;
  color: #0f172a;
}

.dropdown-cell2__hint {
  font-size: 11px;
  color: #94a3b8;
  white-space: nowrap;
}
</style>
