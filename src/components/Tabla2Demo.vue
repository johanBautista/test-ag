<script setup lang="ts">
import { reactive, ref } from 'vue'
import AppButton from './AppButton.vue'
import Tabla2 from './Tabla2.vue'
import { mockRows2 } from '../data/mockRows2'
import { selectorColumns2 } from '../config/selectorColumns2'
import { submitRow2 } from '../api/mockApi2'
import type {
  DropdownChangePayload,
  Row2,
  Row2SubmitPayload,
  SelectedByRowId,
} from '../types2'

// Work on shallow copies; the originals keep the "initial" values.
const rows = ref<Row2[]>(mockRows2.map((row) => ({ ...row })))

/**
 * Single source of truth for the user's selections.
 * REACTIVE and mutated in place so the cells (which receive this same
 * reference) update automatically. Never reassign it.
 */
const selectedByRowId = reactive<SelectedByRowId>({})

const selectedRow = ref<Row2 | null>(null)
const submitting = ref(false)
const result = ref<string | null>(null)
const error = ref<string | null>(null)

/** The initial value a row carried when it was loaded. */
function initialValue(row: Row2, initialField: string): string | null {
  const value = row[initialField]
  return typeof value === 'string' ? value : null
}

/**
 * Resolve every selector: stored selection (including an explicit `null`)
 * wins; otherwise the row's initial value. Generic over N selectors.
 */
function resolveSelectors(row: Row2): Record<string, string | null> {
  const stored = selectedByRowId[row.id] ?? {}
  const resolved: Record<string, string | null> = {}
  for (const col of selectorColumns2) {
    const storedValue = stored[col.field]
    resolved[col.field] =
      storedValue !== undefined ? storedValue : initialValue(row, col.initialField)
  }
  return resolved
}

function onDropdownChange(payload: DropdownChangePayload) {
  const rowMap =
    selectedByRowId[payload.rowId] ??
    (selectedByRowId[payload.rowId] = {})
  rowMap[payload.field] = payload.value
  result.value = null
  error.value = null
}

function onSelect(row: Row2 | null) {
  selectedRow.value = row
  result.value = null
  error.value = null
}

function buildPayload(row: Row2): Row2SubmitPayload {
  const selectors = resolveSelectors(row)
  const changedSelectors = selectorColumns2
    .filter((col) => selectors[col.field] !== initialValue(row, col.initialField))
    .map((col) => col.field)
  return { row: { ...row }, selectors, changedSelectors }
}

async function onSubmit() {
  if (!selectedRow.value) return
  submitting.value = true
  error.value = null
  result.value = null
  try {
    const response = await submitRow2(buildPayload(selectedRow.value))
    result.value = JSON.stringify(response.received, null, 2)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Error inesperado al enviar'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="tabla2-demo">
    <header class="tabla2-demo__header">
      <h2>Tabla 2 — N selectores, opciones dentro de la fila</h2>
      <p>
        Cada fila trae sus propias <strong>opciones</strong> y su
        <strong>valor inicial</strong>. Las columnas con selector se generan a
        partir de <code>selectorColumns2</code>: agregá una entrada y su campo en
        los datos y aparece sola. Las selecciones viven en un mapa reactivo fuera
        de la grilla y el botón envía la fila con sus selectores resueltos.
      </p>
    </header>

    <div class="tabla2-demo__table">
      <Tabla2
        :rows="rows"
        :selector-columns="selectorColumns2"
        :selected-by-row-id="selectedByRowId"
        @select="onSelect"
        @dropdown-change="onDropdownChange"
      />
    </div>

    <footer class="tabla2-demo__actions">
      <div class="tabla2-demo__status">
        <span v-if="selectedRow">
          Fila seleccionada: <strong>#{{ selectedRow.id }}</strong>
        </span>
        <span v-else>Seleccioná una fila para habilitar el envío.</span>
      </div>

      <!-- Reused: the button is its own component, outside the table. -->
      <AppButton
        label="Enviar a la API"
        :loading="submitting"
        :disabled="!selectedRow"
        @click="onSubmit"
      />
    </footer>

    <section v-if="result" class="tabla2-demo__result">
      <h3>Respuesta de la API (simulada)</h3>
      <pre>{{ result }}</pre>
    </section>

    <p v-if="error" class="tabla2-demo__error">{{ error }}</p>
  </section>
</template>

<style scoped>
.tabla2-demo {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  color: #0f172a;
}

.tabla2-demo__header h2 {
  margin: 0 0 6px;
  font-size: 22px;
}

.tabla2-demo__header p {
  margin: 0 0 20px;
  color: #475569;
  line-height: 1.5;
}

.tabla2-demo__header code {
  padding: 1px 5px;
  border-radius: 4px;
  background: #eef2ff;
  color: #3730a3;
  font-size: 13px;
}

.tabla2-demo__table {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.tabla2-demo__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  flex-wrap: wrap;
}

.tabla2-demo__status {
  color: #334155;
  font-size: 14px;
}

.tabla2-demo__result {
  margin-top: 24px;
}

.tabla2-demo__result h3 {
  font-size: 15px;
  margin: 0 0 8px;
}

.tabla2-demo__result pre {
  margin: 0;
  padding: 16px;
  border-radius: 10px;
  background: #0f172a;
  color: #e2e8f0;
  font-size: 12px;
  line-height: 1.5;
  overflow: auto;
  max-height: 360px;
}

.tabla2-demo__error {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 8px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 14px;
}
</style>
