<script setup lang="ts">
import { ref } from 'vue'
import AppButton from './components/AppButton.vue'
import ConfigTable from './components/ConfigTable.vue'
import Tabla2Demo from './components/Tabla2Demo.vue'
import { mockRows } from './data/mockRows'
import { submitRow } from './api/mockApi'
import {
  SELECTOR_FIELDS,
  type ProductRow,
  type SelectorField,
  type SubmitPayload,
} from './types'

// Work on copies so the "original" snapshot stays untouched.
const rows = ref<ProductRow[]>(mockRows.map((row) => ({ ...row })))

const originalSelectors = new Map<
  number,
  Record<SelectorField, string | null>
>(
  rows.value.map((row) => [
    row.id,
    { brand: row.brand, category: row.category, supplier: row.supplier },
  ] as [number, Record<SelectorField, string | null>]),
)

const selectedRow = ref<ProductRow | null>(null)
const submitting = ref(false)
const result = ref<string | null>(null)
const error = ref<string | null>(null)

function onSelect(row: ProductRow | null) {
  selectedRow.value = row
  result.value = null
  error.value = null
}

function buildPayload(row: ProductRow): SubmitPayload {
  const original = originalSelectors.get(row.id)
  const changedSelectors = SELECTOR_FIELDS.filter(
    (field) => !original || original[field] !== row[field],
  )
  return {
    row: { ...row },
    selectors: {
      brand: row.brand,
      category: row.category,
      supplier: row.supplier,
    },
    changedSelectors,
  }
}

async function onSubmit() {
  if (!selectedRow.value) return
  submitting.value = true
  error.value = null
  result.value = null
  try {
    const payload = buildPayload(selectedRow.value)
    const response = await submitRow(payload)
    result.value = JSON.stringify(response.received, null, 2)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Error inesperado al enviar'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="app">
    <header class="app__header">
      <h1>Selector config — MVP</h1>
      <p>
        Editá los <strong>selectores</strong> dentro de la tabla y enviá la fila
        seleccionada a la API simulada. El botón vive fuera de la tabla.
      </p>
    </header>

    <section class="app__table">
      <ConfigTable :rows="rows" @select="onSelect" />
    </section>

    <footer class="app__actions">
      <div class="app__status">
        <span v-if="selectedRow">
          Fila seleccionada:
          <strong>#{{ selectedRow.id }} — {{ selectedRow.name }}</strong>
        </span>
        <span v-else>Seleccioná una fila para habilitar el envío.</span>
      </div>

      <!-- Button is its own component, outside the table. -->
      <AppButton
        label="Enviar a la API"
        :loading="submitting"
        :disabled="!selectedRow"
        @click="onSubmit"
      />
    </footer>

    <section v-if="result" class="app__result">
      <h2>Respuesta de la API (simulada)</h2>
      <pre>{{ result }}</pre>
    </section>

    <p v-if="error" class="app__error">{{ error }}</p>

    <hr class="app__divider" />

    <Tabla2Demo />
  </main>
</template>

<style scoped>
.app {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px 64px;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  color: #0f172a;
}

.app__header h1 {
  margin: 0 0 6px;
  font-size: 26px;
}

.app__header p {
  margin: 0 0 24px;
  color: #475569;
  line-height: 1.5;
}

.app__table {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.app__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  flex-wrap: wrap;
}

.app__status {
  color: #334155;
  font-size: 14px;
}

.app__result {
  margin-top: 24px;
}

.app__result h2 {
  font-size: 16px;
  margin: 0 0 8px;
}

.app__result pre {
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

.app__error {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 8px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 14px;
}

.app__divider {
  margin: 48px 0;
  border: none;
  border-top: 1px solid #e2e8f0;
}
</style>
