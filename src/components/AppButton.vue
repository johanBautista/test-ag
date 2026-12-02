<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    loading?: boolean
    disabled?: boolean
  }>(),
  { label: 'Enviar a la API', loading: false, disabled: false },
)

const emit = defineEmits<{ (e: 'click'): void }>()

function handleClick() {
  emit('click')
}
</script>

<template>
  <button
    type="button"
    class="app-button"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <span v-if="loading" class="app-button__spinner" aria-hidden="true" />
    <span>{{ loading ? 'Enviando…' : label }}</span>
  </button>
</template>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, opacity 0.15s ease;
}

.app-button:hover:not(:disabled) {
  background: #1d4ed8;
}

.app-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.app-button__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.45);
  border-top-color: #fff;
  border-radius: 50%;
  animation: app-button-spin 0.7s linear infinite;
}

@keyframes app-button-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
