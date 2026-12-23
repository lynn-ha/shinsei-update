
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const toasts = ref([])
let nextId = 0

function addToast(event) {
  const { message, type = 'info', duration = 3000 } = event.detail || {}

  if (!message) return

  const id = ++nextId

  toasts.value.push({
    id,
    message,
    type,
  })

  if (duration > 0) {
    window.setTimeout(() => {
      removeToast(id)
    }, duration)
  }
}

function removeToast(id) {
  toasts.value = toasts.value.filter((toast) => toast.id !== id)
}

onMounted(() => {
  window.addEventListener('app-toast', addToast)
})

onUnmounted(() => {
  window.removeEventListener('app-toast', addToast)
})
</script>

<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast-message"
        :class="`toast-${toast.type}`"
        role="status"
      >
        <span class="toast-icon">
          {{
            toast.type === 'success' ? '✓' :
            toast.type === 'error' ? '✕' :
            toast.type === 'warning' ? '⚠' : 'ⓘ'
          }}
        </span>

        <span class="toast-text">{{ toast.message }}</span>

        <button
          class="toast-close"
          aria-label="Close"
          @click="removeToast(toast.id)"
        >
          ×
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: min(360px, calc(100vw - 40px));
}

.toast-message {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.2);
  border-left: 5px solid;
  font-size: 14px;
}

.toast-success { border-left-color: #28a745; }
.toast-error { border-left-color: #dc3545; }
.toast-warning { border-left-color: #ffc107; }
.toast-info { border-left-color: #2196f3; }

.toast-icon {
  font-size: 18px;
  font-weight: bold;
}

.toast-success .toast-icon { color: #28a745; }
.toast-error .toast-icon { color: #dc3545; }
.toast-warning .toast-icon { color: #d39e00; }
.toast-info .toast-icon { color: #2196f3; }

.toast-text {
  flex: 1;
  overflow-wrap: anywhere;
}

.toast-close {
  border: none;
  background: transparent;
  color: #888;
  font-size: 20px;
  cursor: pointer;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
