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
import type { ProductRow, SelectorField } from '../types'
import DropdownCell from './cells/DropdownCell.vue'

const props = defineProps<{ rows: ProductRow[] }>()

const emit = defineEmits<{
  (e: 'select', row: ProductRow | null): void
}>()

const gridApi = shallowRef<GridApi<ProductRow> | null>(null)
const theme = themeQuartz

const rowSelection: RowSelectionOptions = {
  mode: 'singleRow',
  enableClickSelection: true,
}

const defaultColDef: ColDef<ProductRow> = {
  sortable: true,
  resizable: true,
}

const currency = (value: number | null | undefined) =>
  value == null
    ? ''
    : new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 2,
      }).format(value)

/** Called by every dropdown cell after the user picks an option. */
function handleCellChange(
  field: SelectorField,
  value: string | null,
  row: ProductRow,
) {
  row[field] = value
  gridApi.value?.getRowNode(String(row.id))?.setSelected(true)
  emit('select', row)
}

const columnDefs: ColDef<ProductRow>[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'name', headerName: 'Producto', flex: 1, minWidth: 170 },
  {
    field: 'brand',
    headerName: 'Marca',
    flex: 1,
    minWidth: 160,
    cellRenderer: DropdownCell,
    cellRendererParams: { onChange: handleCellChange },
  },
  {
    field: 'category',
    headerName: 'Categoría',
    flex: 1,
    minWidth: 160,
    cellRenderer: DropdownCell,
    cellRendererParams: { onChange: handleCellChange },
  },
  {
    field: 'supplier',
    headerName: 'Proveedor',
    flex: 1,
    minWidth: 160,
    cellRenderer: DropdownCell,
    cellRendererParams: { onChange: handleCellChange },
  },
  {
    field: 'price',
    headerName: 'Precio',
    width: 130,
    valueFormatter: (params) => currency(params.value),
  },
  { field: 'stock', headerName: 'Stock', width: 100 },
]

const getRowId = (params: GetRowIdParams<ProductRow>) => String(params.data.id)

function onGridReady(params: GridReadyEvent<ProductRow>) {
  gridApi.value = params.api
}

function onSelectionChanged() {
  const rows = gridApi.value?.getSelectedRows() ?? []
  emit('select', rows[0] ?? null)
}
</script>

<template>
  <div class="config-table">
    <AgGridVue
      class="config-table__grid"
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
.config-table {
  height: 460px;
  width: 100%;
}

.config-table__grid {
  height: 100%;
  width: 100%;
}
</style>
