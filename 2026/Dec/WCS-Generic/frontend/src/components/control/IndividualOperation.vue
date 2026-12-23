<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  rmsManualMove,
  rmsManualCancel,
  rmsManualLoad,
  rmsManualFetch,
} from '../../services/manageApi'

import BaseButton from '../../components/ui/BaseButton.vue'
import ConfirmDialog from '../../components/shared/ConfirmDialog.vue'

type MapSelection =
  | { type: 'robot'; value: string }
  | { type: 'cell'; value: string }
  | { type: 'kotatsu'; value: string }

type OperationType = 'move' | 'shelf' | 'loaded' | 'cancel'

const props = defineProps<{
  selectedObject: MapSelection | null
  selectedMode: 0 | 1
}>()

const isOpen = ref(false)

const robot = ref('')
const kotatsu = ref('')
const cell = ref('')
const angle = ref('0')

const isProcessing = ref(false)

// Confirmation dialog state
const showConfirmDialog = ref(false)
const confirmTitle = ref('確認')
const confirmMessage = ref('')
const pendingOperation = ref<OperationType | null>(null)

// Global toast event
function showToast(
  message: string,
  type: 'success' | 'error' | 'warning' | 'info' = 'info',
  duration = 3000,
) {
  window.dispatchEvent(
    new CustomEvent('app-toast', {
      detail: { message, type, duration },
    }),
  )
}

// Open confirmation dialog
function requestOperation(operation: OperationType) {
  if (isProcessing.value) return

  if (props.selectedMode !== 0) {
    showToast('個別操作モードで実行してください。', 'warning')
    return
  }

  let message = ''

  switch (operation) {
    case 'move':
      if (
        !validateFields({
          Robot: robot.value,
          Cell: cell.value,
        })
      )
        return

      message = `AMR ${robot.value} をセル ${cell.value} へ単体移動します。よろしいですか？`
      break

    case 'shelf':
      if (
        !validateFields({
          Kotatsu: kotatsu.value,
          Cell: cell.value,
        })
      )
        return

      message = `棚 ${kotatsu.value} をセル ${cell.value} へ搬送します。よろしいですか？`
      break

    case 'loaded':
      if (
        !validateFields({
          Kotatsu: kotatsu.value,
          Cell: cell.value,
        })
      )
        return

      message = `棚 ${kotatsu.value} をセル ${cell.value} へ積載移動します。よろしいですか？`
      break

    case 'cancel':
      if (
        !validateFields({
          Robot: robot.value,
        })
      )
        return

      message = `AMR ${robot.value} の操作をキャンセルします。よろしいですか？`
      break
  }

  pendingOperation.value = operation
  confirmTitle.value = '確認'
  confirmMessage.value = message
  showConfirmDialog.value = true
}

// Map selection
watch(
  () => props.selectedObject,
  (selection) => {
    console.log('[Map selection received]', selection)

    if (props.selectedMode !== 0 || !selection) return

    isOpen.value = true

    switch (selection.type) {
      case 'robot':
        robot.value = selection.value
        break

      case 'cell':
        cell.value = selection.value
        break

      case 'kotatsu':
        kotatsu.value = selection.value
        break
    }

    console.log('[Current form values]', {
      robot: robot.value,
      kotatsu: kotatsu.value,
      cell: cell.value,
    })
  },
)

watch(
  () => props.selectedMode,
  (mode) => {
    if (mode === 1) {
      isOpen.value = false
      showConfirmDialog.value = false
      pendingOperation.value = null
    }
  },
)

// Validate required fields
function validateFields(fields: Record<string, string>): boolean {
  const missing = Object.entries(fields)
    .filter(([, value]) => !value.trim())
    .map(([key]) => key)

  if (missing.length > 0) {
    showToast(`必須項目を入力してください: ${missing.join(', ')}`, 'warning')
    return false
  }

  return true
}

// Execute the confirmed operation
async function handleConfirm() {
  const operation = pendingOperation.value

  showConfirmDialog.value = false
  pendingOperation.value = null

  if (!operation) return

  switch (operation) {
    case 'move':
      await executeManualMove()
      break

    case 'shelf':
      await executeShelfTransport()
      break

    case 'loaded':
      await executeLoadedMove()
      break

    case 'cancel':
      await executeCancel()
      break
  }
}

// 単体移動
async function executeManualMove() {
  try {
    isProcessing.value = true

    const payload = {
      robot_id: robot.value,
      cell_code: cell.value,
    }

    console.log('[Manual Move API payload]', payload)

    await rmsManualMove(payload)

    showToast('単体移動成功。', 'success')
  } catch (error) {
    showToast(error instanceof Error ? error.message : '単体移動失敗。', 'error')
  } finally {
    isProcessing.value = false
  }
}

// 棚搬送
async function executeShelfTransport() {
  try {
    isProcessing.value = true

    const payload: {
      shelf_id: string
      cell_code: string
      robot_id?: string
    } = {
      shelf_id: kotatsu.value,
      cell_code: cell.value,
    }

    if (robot.value.trim()) {
      payload.robot_id = robot.value
    }

    console.log('[Shelf Transport API payload]', payload)

    await rmsManualLoad(payload)

    showToast('棚搬送成功。', 'success')
  } catch (error) {
    showToast(error instanceof Error ? error.message : '棚搬送失敗。', 'error')
  } finally {
    isProcessing.value = false
  }
}

// 積載移動
async function executeLoadedMove() {
  try {
    isProcessing.value = true

    const payload: {
      shelf_id: string
      cell_code: string
      robot_id?: string
    } = {
      shelf_id: kotatsu.value,
      cell_code: cell.value,
    }

    if (robot.value.trim()) {
      payload.robot_id = robot.value
    }

    console.log('[Loaded Move API payload]', payload)

    await rmsManualFetch(payload)

    showToast('積載移動成功。', 'success')
  } catch (error) {
    showToast(error instanceof Error ? error.message : '積載移動失敗。', 'error')
  } finally {
    isProcessing.value = false
  }
}

// キャンセル
async function executeCancel() {
  try {
    isProcessing.value = true

    const payload = {
      robot_id: robot.value,
    }

    console.log('[Cancel API payload]', payload)

    await rmsManualCancel(payload)

    showToast('キャンセル成功。', 'success')
  } catch (error) {
    showToast(error instanceof Error ? error.message : 'キャンセル失敗。', 'error')
  } finally {
    isProcessing.value = false
  }
}
</script>

<template>
  <section class="individual-operation">
    <!-- Accordion header -->
    <button
      class="accordion-header"
      :disabled="selectedMode === 1"
      :class="{ 'accordion-disabled': selectedMode === 1 }"
      @click="isOpen = !isOpen"
    >
      <span class="header-title">
        <span class="header-icon">⚙</span>
        各個操作
        <span v-if="selectedMode === 1" class="mode-label"> （🔒） </span>
      </span>

      <span class="accordion-arrow">
        {{ isOpen ? '▲' : '▼' }}
      </span>
    </button>

    <!-- Accordion content -->
    <div v-if="isOpen" class="operation-content">
      <!-- <div class="operation-section-title">
        操作対象・移動先
      </div> -->

      <fieldset :disabled="isProcessing">
        <!-- Four input controls -->
        <div class="operation-row">
          <div class="input-group">
            <!-- <label>ロボット</label> -->
            <input v-model="robot" type="text" placeholder="ロボットID" />
          </div>

          <div class="input-group">
            <!-- <label>コタツ</label> -->
            <input v-model="kotatsu" type="text" placeholder="コタツ ID" />
          </div>

          <div class="input-group">
            <!-- <label>セル</label> -->
            <input v-model="cell" type="text" placeholder="セル" />
          </div>

          <div class="input-group">
            <!-- <label>角度</label> -->
            <select v-model="angle">
              <option value="0" disabled>回転角度</option>
              <option value="0">0°</option>
              <option value="90">90°</option>
              <option value="270">270°</option>
              <option value="360">360°</option>
            </select>
          </div>
        </div>

        <div class="operation-divider"></div>

        <!-- <div class="operation-section-title">
          操作コマンド
        </div> -->

        <!-- Four operation buttons -->
        <!-- <div class="operation-row button-row">
          <button
            class="operation-button move-button"
            @click="requestOperation('move')"
          >
            <span class="button-symbol">➜</span>
            単体移動
          </button>

          <button
            class="operation-button shelf-button"
            @click="requestOperation('shelf')"
          >
            <span class="button-symbol">▣</span>
            棚搬送
          </button>

          <button
            class="operation-button fetch-button"
            @click="requestOperation('loaded')"
          >
            <span class="button-symbol">⇧</span>
            積載移動
          </button>

          <button
            class="operation-button cancel-button"
            @click="requestOperation('cancel')"
          >
            <span class="button-symbol">✕</span>
            キャンセル
          </button>
        </div> -->

        <div class="operation-row button-row">
          <BaseButton
            label="単体移動"
            color="primary"
            size="large"
            :disabled="isProcessing || selectedMode !== 0"
            @click="requestOperation('move')"
          >
            <template #icon>➜</template>
          </BaseButton>

          <BaseButton
            label="棚搬送"
            color="success"
            size="large"
            :disabled="isProcessing || selectedMode !== 0"
            @click="requestOperation('shelf')"
          >
            <template #icon>▣</template>
          </BaseButton>

          <BaseButton
            label="積載移動"
            color="teal"
            size="large"
            :disabled="isProcessing || selectedMode !== 0"
            @click="requestOperation('loaded')"
          >
            <template #icon>⇧</template>
          </BaseButton>

          <BaseButton
            label="キャンセル"
            color="danger"
            size="large"
            :disabled="isProcessing || selectedMode !== 0"
            @click="requestOperation('cancel')"
          >
            <template #icon>✕</template>
          </BaseButton>
        </div>
      </fieldset>

      <div v-if="isProcessing" class="processing-message">処理中です...</div>
    </div>

    <!-- Confirmation Dialog -->
    <ConfirmDialog
      v-model="showConfirmDialog"
      :title="confirmTitle"
      :message="confirmMessage"
      confirm-text="実行"
      cancel-text="キャンセル"
      @confirm="handleConfirm"
    />
  </section>
</template>

<style scoped>
.individual-operation {
  width: 100%;
  border: 1px solid #d8dee5;
  border-radius: 6px;
  background: #ffffff;
  overflow: hidden;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.06);
}

/* Accordion header */
.accordion-header {
  width: 100%;
  min-height: 43px;
  padding: 9px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #e9edf2;
  border: none;
  cursor: pointer;
  font-size: 15px;
  font-weight: bold;
  text-align: left;
  color: #303943;
  transition: background 0.2s;
}

.accordion-header:hover:not(:disabled) {
  background: #dce4ec;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 9px;
}

.header-icon {
  font-size: 17px;
  color: #495d70;
}

.accordion-arrow {
  font-size: 12px;
  color: #596775;
}

.accordion-header:disabled {
  background: #d5d9de;
  color: #888;
  cursor: not-allowed;
}

/* Accordion content */
.operation-content {
  padding: 16px;
  background: #ffffff;
}

/* Remove default fieldset styling */
.operation-content fieldset {
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: none;
}

/* Section title */
.operation-section-title {
  margin-bottom: 10px;
  color: #495563;
  font-size: 13px;
  font-weight: bold;
}

/* Input and button layout */
.operation-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

/* Input groups */
.input-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.input-group label {
  color: #596675;
  font-size: 12px;
  font-weight: 600;
}

.input-group input,
.input-group select {
  width: 100%;
  min-width: 0;
  height: 38px;
  padding: 5px 9px;
  box-sizing: border-box;
  border: 1px solid #cbd2da;
  border-radius: 5px;
  background: #ffffff;
  color: #303943;
  font-size: 13px;
  outline: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.input-group input:focus,
.input-group select:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.12);
}

.input-group input::placeholder {
  color: #a5adb6;
  font-size: 12px;
}

/* Divider */
.operation-divider {
  height: 1px;
  margin: 16px 0;
  background: #e8ebef;
}

/* Operation buttons */
.button-row {
  margin-top: 2px;
}

/* Disabled state */
.operation-content fieldset:disabled {
  opacity: 0.45;
}

.operation-content fieldset:disabled button {
  cursor: not-allowed;
}

/* Warning */
.mode-warning {
  margin-top: 12px;
  padding: 9px;
  background: #fff3cd;
  border: 1px solid #ffecb5;
  border-radius: 5px;
  color: #856404;
  font-size: 13px;
  text-align: center;
}

.processing-message {
  margin-top: 10px;
  color: #0d6efd;
  font-size: 12px;
  text-align: center;
}

/* Responsive */
@media (max-width: 700px) {
  .operation-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 380px) {
  .operation-content {
    padding: 10px;
  }

  .operation-row {
    gap: 8px;
  }

  .operation-button {
    font-size: 12px;
  }
}
</style>
