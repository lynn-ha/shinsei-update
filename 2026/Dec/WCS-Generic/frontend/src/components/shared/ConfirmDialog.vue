
<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    message: string
    confirmText?: string
    cancelText?: string
    confirmColor?: string
  }>(),
  {
    title: '確認',
    confirmText: '実行',
    cancelText: 'キャンセル',
    confirmColor: '#dc3545',
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void
  (event: 'confirm'): void
  (event: 'cancel'): void
}>()

function cancel() {
  emit('update:modelValue', false)
  emit('cancel')
}

function confirm() {
  emit('update:modelValue', false)
  emit('confirm')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="dialog-overlay"
      @click.self="cancel"
      @keydown.esc="cancel"
    >
      <div
        class="confirm-dialog"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <div class="dialog-header">
          <strong>{{ title }}</strong>
          <button
            class="dialog-close"
            aria-label="Close"
            @click="cancel"
          >
            ×
          </button>
        </div>

        <div class="dialog-body">
          {{ message }}
        </div>

        <div class="dialog-footer">
          <button
            class="dialog-button confirm-button"
            :style="{ backgroundColor: confirmColor }"
            @click="confirm"
          >
            {{ confirmText }}
          </button>

          <button
            class="dialog-button cancel-button"
            @click="cancel"
          >
            {{ cancelText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.35);
}

.confirm-dialog {
  width: 100%;
  max-width: 480px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  color: #333;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 10px;
  border-bottom: 1px solid #eee;
  font-size: 20px;
}

.dialog-close {
  border: none;
  background: transparent;
  color: #888;
  font-size: 18px;
  cursor: pointer;
}

.dialog-body {
  padding: 12px 10px;
  font-size: 20px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 4px 10px 10px;
}

.dialog-button {
  border: none;
  border-radius: 4px;
  padding: 7px 12px;
  color: white;
  font-size: 18px;
  cursor: pointer;
}

.confirm-button {
  color: white;
}

.cancel-button {
  background: #6c757d;
}

.dialog-button:hover {
  opacity: 0.9;
}
</style>
