<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { ICellRendererParams } from 'ag-grid-community'
import type { ProductRow, SelectOption, SelectorField } from '../../types'
import { fetchSelectOptions } from '../../api/mockApi'

/**
 * Params injected by ag-grid plus the callback we pass through
 * `cellRendererParams` so the table can react to a selector change.
 */
type DropdownParams = ICellRendererParams<ProductRow, string | null> & {
  onChange?: (field: SelectorField, value: string | null, row: ProductRow) => void
}

const props = defineProps<{ params: DropdownParams }>()

const field = computed(() => props.params.colDef?.field as SelectorField)
const options = ref<SelectOption[]>([])
const loading = ref(false)

/** Local mirror of the row value so the native <select> stays in sync. */
const selected = ref('')

function syncFromData() {
  selected.value = props.params.data?.[field.value] ?? ''
}

function handleChange(event: Event) {
  const raw = (event.target as HTMLSelectElement).value
  selected.value = raw
  const value = raw === '' ? null : raw
  const row = props.params.data
  if (!row) return
  // Keep the row object current: this same reference is what the consumer submits.
  row[field.value] = value
  props.params.onChange?.(field.value, value, row)
}

onMounted(async () => {
  syncFromData()
  loading.value = true
  try {
    // Options come from the (simulated) API. An empty list means "no data":
    // the cell keeps only the "selecciona" placeholder.
    options.value = await fetchSelectOptions(field.value)
  } catch {
    options.value = []
  } finally {
    loading.value = false
  }
})

// Resync if ag-grid recycles this cell for another row.
watch(() => props.params.data?.[field.value], syncFromData)
</script>

<template>
  <div class="dropdown-cell">
    <select
      class="dropdown-cell__select"
      :value="selected"
      :disabled="loading"
      :title="loading ? 'Cargando opciones…' : 'Seleccioná una opción'"
      @change="handleChange"
    >
      <option value="" disabled>selecciona</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <span v-if="loading" class="dropdown-cell__hint">…</span>
    <span v-else-if="options.length === 0" class="dropdown-cell__hint">sin datos</span>
  </div>
</template>

<style scoped>
.dropdown-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}

.dropdown-cell__select {
  width: 100%;
  padding: 4px 6px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  font-size: 13px;
  color: #0f172a;
}

.dropdown-cell__select:disabled {
  opacity: 0.6;
}

.dropdown-cell__hint {
  font-size: 11px;
  color: #94a3b8;
  white-space: nowrap;
}
</style>
