
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  getErrorList,
  resetError,
  type ErrorItem,
  type ErrorSource,
} from '../../services/manageApi'

const columns = [
  '#',
  'エラーコード',
  'AMR',
  'タスクID',
  'エラー内容',
  '発生時刻',
]

interface DisplayError extends ErrorItem {
  source: ErrorSource
}

const errors = ref<DisplayError[]>([])
const selectedError = ref<DisplayError | null>(null)

const isLoading = ref(false)
const isResetting = ref(false)
const errorMessage = ref('')

// Show only errors that have not been completed
const activeErrors = computed(() =>
  errors.value.filter(error => Number(error.is_completed) !== 1),
)

// ----------------------------------
// Load error list
// ----------------------------------

async function loadErrors() {
  try {
    isLoading.value = true
    errorMessage.value = ''

    const response = await getErrorList()

    const wcsErrors: DisplayError[] = (response.wcs ?? []).map(error => ({
      ...error,
      source: 'WCS',
    }))

    const rmsErrors: DisplayError[] = (response.rms ?? []).map(error => ({
      ...error,
      source: 'RMS',
    }))

    errors.value = [...wcsErrors, ...rmsErrors]
      .filter(error => Number(error.is_completed) !== 1)
      .sort((a, b) =>
        String(b.error_datetime).localeCompare(String(a.error_datetime)),
      )

    console.log('[Error list]', errors.value)
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'エラー情報の取得に失敗しました'

    console.error('[Error list error]', error)
  } finally {
    isLoading.value = false
  }
}

// ----------------------------------
// Open error detail popup
// ----------------------------------

function openDetail(error: DisplayError) {
  selectedError.value = error

  console.log('[Selected error]', error)
}

// ----------------------------------
// Close error detail popup
// ----------------------------------

function closeDetail() {
  if (isResetting.value) return
  selectedError.value = null
}

// ----------------------------------
// Reset selected error
// ----------------------------------

async function handleReset() {
  if (!selectedError.value || isResetting.value) return

  const error = selectedError.value

  const confirmed = window.confirm(
    `エラー ${error.error_code} をリセットしますか？`,
  )

  if (!confirmed) return

  try {
    isResetting.value = true

    await resetError({
      source: error.source,
      error_id: Number(error.error_id),
    })

    alert('エラーをリセットしました。')

    selectedError.value = null

    // Reload after backend changes is_completed to 1
    await loadErrors()
  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : 'エラーのリセットに失敗しました。',
    )

    console.error('[Error reset failed]', error)
  } finally {
    isResetting.value = false
  }
}

onMounted(() => {
  loadErrors()
})
</script>

<template>
  <section class="error-panel">
    <div class="error-title">
      異常情報 (エラー表示)
    </div>

    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
      <button @click="loadErrors">再読み込み</button>
    </div>

    <table>
      <thead>
        <tr>
          <th v-for="column in columns" :key="column">
            {{ column }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(error, index) in activeErrors" :key="`${error.source}-${error.error_id}`">
          <td>
            <button
              class="detail-button"
              @click="openDetail(error)"
            >
              詳細
            </button>
          </td>

          <td class="error-code">
            {{ error.error_code }}
          </td>

          <td>
            {{ error.error_robot || '-' }}
          </td>

          <td>
            {{ error.error_task || '-' }}
          </td>

          <td class="error-summary">
            <span class="source-label" :class="error.source.toLowerCase()">
              {{ error.source }}
            </span>

            <span class="summary-label">
              {{ error.error_summary }}
            </span>
          </td>

          <td class="datetime">
            {{ error.error_datetime || '-' }}
          </td>
        </tr>

        <tr v-if="activeErrors.length === 0">
          <td colspan="6" class="empty-message">
            {{
              isLoading
                ? '読み込み中...'
                : '現在、表示できるエラーはありません'
            }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Error detail popup -->
    <div
      v-if="selectedError"
      class="modal-overlay"
      @click.self="closeDetail"
    >
      <div class="error-modal">
        <div class="modal-title">
          エラー詳細
        </div>

        <div class="detail-table">
          <div class="detail-row">
            <div class="detail-label">エラーNo.</div>
            <div class="detail-value">
              {{ selectedError.error_id }}
            </div>

            <div class="detail-label">エラーコード</div>
            <div class="detail-value">
              {{ selectedError.error_code }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">レベル</div>
            <div class="detail-value">
              {{ selectedError.error_level || '-' }}
            </div>

            <div class="detail-label">種別</div>
            <div class="detail-value">
              {{ selectedError.error_category || '-' }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">エラー内容</div>
            <div class="detail-text">
              {{ selectedError.error_summary || '-' }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">エラー詳細</div>
            <div class="detail-text">
              {{ selectedError.error_description || '-' }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">エラー対応</div>
            <div class="detail-text">
              {{ selectedError.error_operation || '-' }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">エラー時刻</div>
            <div class="detail-value datetime-value">
              {{ selectedError.error_datetime || '-' }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">AMR</div>
            <div class="detail-value">
              {{ selectedError.error_robot || '-' }}
            </div>

            <div class="detail-label">タスクID</div>
            <div class="detail-value">
              {{ selectedError.error_task || '-' }}
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-label">エラー元</div>
            <div class="detail-value">
              {{ selectedError.source.toUpperCase() }}
            </div>
          </div>
        </div>

        <div class="modal-actions">
          <button
            class="reset-button"
            :disabled="isResetting"
            @click="handleReset"
          >
            {{ isResetting ? '処理中...' : 'リセット' }}
          </button>

          <button
            class="close-button"
            :disabled="isResetting"
            @click="closeDetail"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.error-panel {
  height: 200px;
  flex-shrink: 0;
  background: white;
  border: 1px solid #ddd;
  overflow: auto;
}

.error-title {
  background: white;
  color: black;
  text-align: center;
  padding: 9px;
  font-size: 16px;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;
  white-space: nowrap;
}

th,
td {
  border: 1px solid #e5e5e5;
  padding: 7px;
}

th {
  background: #f7f7f7;
  font-weight: bold;
}

.detail-button {
  padding: 3px 12px;
  border: 1px solid #adb5bd;
  border-radius: 3px;
  background: white;
  cursor: pointer;
}

.detail-button:hover {
  background: #e9ecef;
}

.error-code {
  color: #e91e63;
}

.error-summary {
  white-space: normal;
}

.source-label {
  display: inline-block;
  padding: 3px 8px;
  margin-right: 5px;
  border-radius: 4px;
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.source-label.wcs {
  background: #0d6efd;
}

.source-label.rms {
  background: #dc3545;
}

.summary-label {
  font-weight: 500;
}

.datetime {
  font-family: monospace;
}

.empty-message {
  color: #777;
  padding: 15px;
}

.error-message {
  padding: 8px;
  color: #dc3545;
}

/* Popup */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.35);
}

.error-modal {
  width: 100%;
  max-width: 650px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 10px;
  background: white;
  border: 1px solid #ccc;
  border-radius: 3px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
}

.modal-title {
  padding: 10px;
  margin-bottom: 8px;
  background: #c9f0f8;
  text-align: center;
  font-size: 20px;
  font-weight: bold;
}

.detail-table {
  display: flex;
  flex-direction: column;
}

.detail-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr);
  border-bottom: 1px solid #e5e5e5;
}

.detail-row:has(.detail-label:nth-child(3)) {
  grid-template-columns: 130px minmax(0, 1fr) 110px minmax(0, 1fr);
}

.detail-label {
  white-space: nowrap;
  word-break: keep-all;
}

.detail-label,
.detail-value,
.detail-text {
  padding: 10px 8px;
  border-right: 1px solid #e5e5e5;
  overflow-wrap: anywhere;
}

.detail-label {
  background: #fafafa;
  font-weight: 500;
  display: flex;
  align-items: center;
  white-space: nowrap;
  word-break: keep-all;
}

.detail-text {
  grid-column: span 1;
  white-space: pre-wrap;
  min-height: 55px;
}

.datetime-value {
  font-family: monospace;
}

.modal-actions {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: 12px;
}

.reset-button,
.close-button {
  min-width: 100px;
  padding: 8px 18px;
  border: none;
  border-radius: 4px;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.reset-button {
  margin-left: auto;
  background: #ffbd00;
  color: #222;
}

.close-button {
  background: #0d6efd;
}

.reset-button:disabled,
.close-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .detail-row,
  .detail-row:has(.detail-label:nth-child(3)) {
    grid-template-columns: 100px minmax(0, 1fr);
  }

  .detail-row:has(.detail-label:nth-child(3)) .detail-label:nth-child(3) {
    border-top: 1px solid #ddd;
  }
}
</style>
