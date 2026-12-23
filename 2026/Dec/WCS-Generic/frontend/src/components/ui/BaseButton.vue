<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    color?: 'primary' | 'success' | 'teal' | 'danger' | 'secondary'
    size?: 'small' | 'medium' | 'large'
    disabled?: boolean
  }>(),
  {
    color: 'primary',
    size: 'medium',
    disabled: false,
  },
)

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    class="base-button"
    :class="[`is-${color}`, `size-${size}`]"
    :disabled="disabled"
    @click="emit('click')"
  >
    <slot name="icon" />
    <span>{{ label }}</span>
  </button>
</template>

<style scoped>
.base-button {
  width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  border: none;
  border-radius: 5px;
  color: #ffffff;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  transition:
    filter 0.2s,
    transform 0.1s;
}

.base-button:hover:not(:disabled) {
  filter: brightness(1.08);
}

.base-button:active:not(:disabled) {
  transform: translateY(1px);
}

.base-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Colors */
.is-primary {
  background: #0d6efd;
}
.is-success {
  background: #198754;
}
.is-teal {
  background: #0d9488;
}
.is-danger {
  background: #dc3545;
}
.is-secondary {
  background: #6c757d;
}

/* Sizes */
.size-small {
  height: 32px;
  padding: 4px 8px;
  font-size: 12px;
}

.size-medium {
  height: 38px;
  padding: 5px 10px;
  font-size: 13px;
}

.size-large {
  height: 42px;
  padding: 5px 10px;
  font-size: 14px;
}
</style>
