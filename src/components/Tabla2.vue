<script setup lang="ts">
import { shallowRef } from 'vue'
import { AgGridVue } from 'ag-grid-vue3'
import {
  themeQuartz,
  type ColDef,
  type GetRowIdParams,
  type GridApi,
  type GridReadyEvent,
  type RowSelectionOptions,
} from 'ag-grid-community'
import type {
  DropdownChangePayload,
  Row2,
  SelectedByRowId,
  SelectorColumn,
} from '../types2'
import DropdownCell2 from './cells/DropdownCell2.vue'

const props = defineProps<{
  rows: Row2[]
  /** The selector columns to render. Add entries here to render more selectors. */
  selectorColumns: SelectorColumn[]
  /**
   * Consumer-owned, REACTIVE map of in-progress selections. The parent must
   * keep the SAME object instance and mutate nested keys in place; replacing
   * the object would leave the cells holding a stale reference.
   */
  selectedByRowId: SelectedByRowId
}>()

const emit = defineEmits<{
  (e: 'select', row: Row2 | null): void
  (e: 'dropdown-change', payload: DropdownChangePayload): void
}>()

const gridApi = shallowRef<GridApi<Row2> | null>(null)
const theme = themeQuartz

const rowSelection: RowSelectionOptions = {
  mode: 'singleRow',
  enableClickSelection: true,
}

const defaultColDef: ColDef<Row2> = {
  sortable: true,
  resizable: true,
}

function handleDropdownChange(payload: DropdownChangePayload) {
  emit('dropdown-change', payload)
  // Selecting a selector should also mark its row as the active row.
  gridApi.value?.getRowNode(payload.rowId)?.setSelected(true)
}

/**
 * Build one selector column from its descriptor. Works for any number of
 * selectors: the cell gets `field` from `colDef.field`, the options from the
 * `valueGetter`, and the initial value field from `cellRendererParams`.
 */
function selectorColumn(col: SelectorColumn): ColDef<Row2> {
  return {
    field: col.field,
    headerName: col.header,
    flex: 1,
    minWidth: 170,
    // Options travel with the row; expose the array as the cell value.
    valueGetter: (params) => {
      const value = params.data?.[col.field]
      return Array.isArray(value) ? value : []
    },
    // Options are arrays, not scalars: sorting/filtering them is meaningless.
    sortable: false,
    filter: false,
    cellRenderer: DropdownCell2,
    cellRendererParams: {
      initialValueField: col.initialField,
      selectedByRowId: props.selectedByRowId,
      onDropdownChange: handleDropdownChange,
    },
  }
}

/**
 * IMPORTANT: this array is built ONCE and must NOT depend on `selectedByRowId`.
 * Rebuilding `columnDefs` on every selection (a common bug) resets the grid on
 * each click. Instead, every cell reads the selections reactively from the map
 * passed in its `cellRendererParams`.
 */
const columnDefs: ColDef<Row2>[] = [
  { field: 'id', headerName: 'ID', width: 100 },
  { field: 'string', headerName: 'Texto', flex: 1, minWidth: 150 },
  { field: 'list', headerName: 'Lista', flex: 1, minWidth: 120 },
  ...props.selectorColumns.map(selectorColumn),
]

const getRowId = (params: GetRowIdParams<Row2>) => String(params.data.id)

function onGridReady(params: GridReadyEvent<Row2>) {
  gridApi.value = params.api
}

function onSelectionChanged() {
  const rows = gridApi.value?.getSelectedRows() ?? []
  emit('select', rows[0] ?? null)
}
</script>

<template>
  <div class="tabla2">
    <AgGridVue
      class="tabla2__grid"
      :theme="theme"
      :row-data="props.rows"
      :column-defs="columnDefs"
      :default-col-def="defaultColDef"
      :row-selection="rowSelection"
      :get-row-id="getRowId"
      @grid-ready="onGridReady"
      @selection-changed="onSelectionChanged"
    />
  </div>
</template>

<style scoped>
.tabla2 {
  height: 420px;
  width: 100%;
}

.tabla2__grid {
  height: 100%;
  width: 100%;
}
</style>
