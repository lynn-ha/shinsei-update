
<script setup lang="ts">
import { ref, onMounted } from 'vue'

import {
  getRmsStatus,
  rmsStartStop,
  getWcsState,
  setWcsMode,
  wcsAutoPrepare,
  wcsAutoStart,
} from '../../services/manageApi'

// WCS mode: 0 = 各個, 1 = 自動
const selectedMode = ref<0 | 1>(0)

// Event declaration for mode change
const emit = defineEmits<{
  (e: 'mode-change', mode: 0 | 1): void
}>()

// RMS state: true = ONLINE, false = OFFLINE
const rmsIsRunning = ref(false)
const rmsStatus = ref<unknown>(null)

// WCS state
const wcsState = ref<unknown>(null)

// Loading states
const loading = ref(false)
const rmsLoading = ref(false)
const modeLoading = ref(false)
const prepareLoading = ref(false)
const startLoading = ref(false)

// Error message
const errorMessage = ref('')

// WCS automatic operation steps
type AutoStep = 'idle' | 'prepared' | 'running'
const autoStep = ref<AutoStep>('idle')

onMounted(() => {
  loadStatus()
})

// Read RMS system_status from the API response
// Update RMS display color using the RMS status API response
function updateRmsState(response: unknown) {
  console.log('Full RMS response:', response)

  if (!response || typeof response !== 'object') {
    console.error('Invalid RMS response')
    rmsIsRunning.value = false
    return
  }

  const result = response as any

  // Extract RMS data
  const rmsData =
    result?.data?.data ??
    result?.data ??
    result

  const jobStatus = rmsData?.job_status
  const systemStatus = rmsData?.system_status

  console.log('RMS job_status:', jobStatus)
  console.log('RMS system_status:', systemStatus)

  // Successful status: both values must be RUNNING
  rmsIsRunning.value =
    typeof jobStatus === 'string' &&
    typeof systemStatus === 'string' &&
    jobStatus.trim().toUpperCase() === 'RUNNING' &&
    systemStatus.trim().toUpperCase() === 'RUNNING'

  console.log(
    'RMS display color:',
    rmsIsRunning.value ? 'ORANGE' : 'RED',
  )
}

// Get RMS and WCS status
async function loadStatus() {
  try {
    loading.value = true
    errorMessage.value = ''

    const [rms, wcs] = await Promise.all([
      getRmsStatus(),
      getWcsState(),
    ])

    rmsStatus.value = rms
    wcsState.value = wcs

    updateRmsState(rms)

    console.log('WCS State:', wcsState.value)
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'Failed to get status'

    console.error(errorMessage.value)
  } finally {
    loading.value = false
  }
}

// RMS Start / Stop toggle
async function toggleRms() {
  if (rmsLoading.value) return

  try {
    rmsLoading.value = true
    errorMessage.value = ''

    await rmsStartStop()

    // Read the actual status again after the operation
    await loadStatus()
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'RMS operation failed'
  } finally {
    rmsLoading.value = false
  }
}

// Change WCS mode
async function changeWcsMode(mode: 0 | 1) {
  if (modeLoading.value || selectedMode.value === mode) return

  try {
    modeLoading.value = true
    errorMessage.value = ''

    await setWcsMode(mode)

    selectedMode.value = mode
    autoStep.value = 'idle'

    // Notify the parent component
    emit('mode-change', mode)

  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'WCS mode change failed'
  } finally {
    modeLoading.value = false
  }
}

// WCS automatic operation
async function handleWcsAuto() {
  if (prepareLoading.value || startLoading.value) return

  errorMessage.value = ''

  // Step 1: 起動準備
  if (autoStep.value === 'idle') {
    try {
      prepareLoading.value = true
      await wcsAutoPrepare()
      autoStep.value = 'prepared'
    } catch (error) {
      errorMessage.value =
        error instanceof Error
          ? error.message
          : 'WCS start preparation failed'
    } finally {
      prepareLoading.value = false
    }

    return
  }

  // Step 2: 起動
  if (autoStep.value === 'prepared') {
    try {
      startLoading.value = true
      await wcsAutoStart()
      autoStep.value = 'running'
    } catch (error) {
      errorMessage.value =
        error instanceof Error ? error.message : 'WCS start failed'
    } finally {
      startLoading.value = false
    }
  }
}
</script>

<template>
  <section class="control-panel">
    <div class="panel-title">
      RMS/WCS 制御パネル
    </div>

    <div class="control-content">
      <!-- Left side: RMS and WCS buttons -->
      <div class="buttons">

        <!-- Top RMS lamp and RMS start button -->
        <div class="rms-main-area">
          <!-- Electrical power indicator -->
          <div
            class="rms-lamp"
            :class="rmsIsRunning ? 'lamp-orange' : 'lamp-red'"
            :title="rmsIsRunning ? 'RMS運転中' : 'RMS停止中'"
          >
            <div class="lamp-light"></div>
            <div class="lamp-sector"></div>
          </div>

          <!-- RMS status display only (no API call) -->
          <div
            class="rms-main-start-button"
            :class="rmsIsRunning ? 'rms-online' : 'rms-offline'"
            :title="rmsIsRunning ? 'RMS運転中' : 'RMS停止中'"
          >
            RMS<br />状態
          </div>
        </div>

        <!-- Lower RMS status button -->
        <div class="rms-toggle-area">
          <button
            class="rms-toggle-button"
            :class="rmsIsRunning ? 'rms-stop' : 'rms-start'"
            :disabled="rmsLoading"
            @click="toggleRms"
          >
          {{ rmsLoading ? '処理中...' : rmsIsRunning ? 'RMS停止' : 'RMS開始' }}
          </button>
        </div>

        <!-- WCS Auto button -->
        <button
          v-if="selectedMode === 1"
          class="stop-button"
          :class="{
            'prepare-button': autoStep === 'idle',
            'auto-start-button': autoStep === 'prepared',
            'running-button': autoStep === 'running'
          }"
          :disabled="
            autoStep === 'running' ||
            prepareLoading ||
            startLoading
          "
          @click="handleWcsAuto"
        >
          <span v-if="prepareLoading || startLoading">
            処理中...
          </span>

          <span v-else-if="autoStep === 'idle'">
            WCS<br />起動準備
          </span>

          <span v-else-if="autoStep === 'prepared'">
            WCS<br />起動
          </span>

          <span v-else>
            WCS<br />運転中
          </span>
        </button>

        <!-- Individual mode WCS Stop -->
        <button
          v-else
          class="stop-button"
          disabled
        >
          WCS<br />停止
        </button>
      </div>

      <!-- Right side: WCS mode and meter -->
      <div class="mode-area">
        <div class="mode-labels">
          <button
            class="auto-label"
            :class="{ active: selectedMode === 1 }"
            :disabled="modeLoading"
            @click="changeWcsMode(1)"
          >
            自動
          </button>

          <button
            class="individual-label"
            :class="{ active: selectedMode === 0 }"
            :disabled="modeLoading"
            @click="changeWcsMode(0)"
          >
            各個
          </button>
        </div>

        <!-- Semicircle meter -->
        <div
          class="speed-meter"
          :class="{
            'auto-mode': selectedMode === 1,
            'individual-mode': selectedMode === 0
          }"
        >
          <div
            class="meter-needle"
            :class="{
              'needle-auto': selectedMode === 1,
              'needle-individual': selectedMode === 0
            }"
          ></div>

          <div class="meter-center"></div>
        </div>
      </div>
    </div>

    <!-- Initial status loading -->
    <div v-if="loading" class="status-message">
      ステータス取得中...
    </div>

    <!-- Error message -->
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}

      <button
        class="retry-button"
        @click="loadStatus"
      >
        再取得
      </button>
    </div>
  </section>
</template>

<style scoped>
/* Main card */
.control-panel {
  width: 100%;
  min-height: 135px;
  padding: 8px 10px;
  box-sizing: border-box;
  background: #ffffff;
  border: 1px solid #dedede;
  border-radius: 5px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.10);
  font-family: Arial, "Noto Sans JP", sans-serif;
}

/* Card title */
.panel-title {
  width: 100%;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  padding-bottom: 7px;
  border-bottom: 1px solid #eeeeee;
  margin-bottom: 7px;
}

/* Main content layout */
.control-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

/* Left side buttons */
.buttons {
  display: grid;
  grid-template-columns: 110px 110px;
  grid-template-rows: 66px 32px;
  column-gap: 14px;
  row-gap: 7px;
  align-items: center;
}

/* Top RMS lamp and button container */
.rms-main-area {
  grid-column: 1;
  grid-row: 1;
  width: 110px;
  height: 66px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
}

/* RMS status display */
.rms-main-start-button {
  width: 110px;
  height: 43px;
  flex-shrink: 0;
  border: none;
  border-radius: 22px;
  color: #ffffff;
  font-size: 15px;
  font-weight: bold;
  line-height: 1.15;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: default;
  opacity: 1;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

/* ONLINE = Orange */
.rms-main-start-button.rms-online {
  background: #f56b13;
}

/* OFFLINE = Red */
.rms-main-start-button.rms-offline {
  background: #e63745;
}

/* RMS lower button area */
.rms-toggle-area {
  grid-column: 1;
  grid-row: 2;
  width: 110px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* RMS status button */
.rms-toggle-button {
  width: 110px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

/* ONLINE = Red RMS停止 */
.rms-toggle-button.rms-stop {
  background: #e63745;
}

/* OFFLINE = Green RMS開始 */
.rms-toggle-button.rms-start {
  background: #198754;
}

/* Electrical indicator lamp */
.rms-lamp {
  width: 34px;
  height: 17px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 1px;
  pointer-events: none;
}

/* Glowing LED */
.lamp-light {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.25);
  background: currentColor;
  box-shadow:
    0 0 3px currentColor,
    0 0 7px currentColor,
    0 0 12px currentColor;
}

/* Sector-shaped lamp base */
.lamp-sector {
  width: 24px;
  height: 5px;
  background: #555555;
  clip-path: polygon(15% 0, 85% 0, 100% 100%, 0 100%);
  border-radius: 1px;
}

/* ONLINE = Orange light */
.lamp-orange {
  color: #ff9800;
}

/* OFFLINE = Red light */
.lamp-red {
  color: #ef2222;
}

/* WCS button aligned with RMS status button */
.stop-button {
  grid-column: 2;
  grid-row: 1;
  width: 110px;
  height: 43px;
  align-self: center;
  margin-top: 18px;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  background: #707b83;
  font-size: 15px;
  font-weight: bold;
  line-height: 1.15;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
}

/* WCS Auto Step 1 */
.prepare-button {
  background: #ffc107;
  color: #333333;
}

/* WCS Auto Step 2 */
.auto-start-button {
  background: #198754;
  color: #ffffff;
}

/* WCS Auto Step 3 */
.running-button {
  background: #f56b13;
  color: #ffffff;
  cursor: default;
}

/* Right side: mode and meter */
.mode-area {
  flex: 1;
  min-width: 125px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
}

/* Mode buttons */
.mode-labels {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
  margin-bottom: 3px;
}

.mode-labels button {
  width: 55px;
  height: 30px;
  padding: 2px 5px;
  border: none;
  border-radius:4px;
  color: #ffffff;
  background: #707b83;
  font-family: inherit;
  font-size: 17px;
  font-weight: bold;
  line-height: 1;
  cursor: pointer;
}

.mode-labels button.active {
  background: #198754;
  color: #ffffff;
}

/* Semicircle meter */
.speed-meter {
  position: relative;
  width: 90px;
  height: 42px;
  margin-top: 0;
  border-radius: 90px 90px 0 0;
  overflow: hidden;
}

/* Auto mode gradient */
.speed-meter.auto-mode {
  background: linear-gradient(
    to right,
    #198754 0%,
    #70b99b 40%,
    #c4d4d8 100%
  );
}

/* Individual mode gradient */
.speed-meter.individual-mode {
  background: linear-gradient(
    to right,
    #c4d4d8 0%,
    #70b99b 60%,
    #198754 100%
  );
}

/* Red meter needle */
.meter-needle {
  position: absolute;
  width: 38px;
  height: 3px;
  left: 50%;
  bottom: 8px;
  background: #ff1717;
  border-radius: 5px;
  transform-origin: left center;
  z-index: 2;
  transition: transform 0.3s ease;
}

.needle-auto {
  transform: rotate(225deg);
}

.needle-individual {
  transform: rotate(315deg);
}

/* Needle center */
.meter-center {
  position: absolute;
  width: 12px;
  height: 12px;
  left: calc(50% - 6px);
  bottom: 3px;
  background: #ffffff;
  border: 1px solid #555555;
  border-radius: 50%;
  z-index: 3;
}

/* Status */
.status-message {
  margin-top: 5px;
  color: #666666;
  font-size: 12px;
}

.error-message {
  margin-top: 6px;
  padding: 6px 8px;
  color: #b02a37;
  background: #f8d7da;
  border-radius: 4px;
  font-size: 12px;
}

.retry-button {
  margin-left: 8px;
  padding: 3px 8px;
  border: 1px solid #b02a37;
  border-radius: 3px;
  background: #ffffff;
  color: #b02a37;
  cursor: pointer;
}

/* Disabled buttons stay visible */
button:disabled {
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 380px) {
  .control-content {
    gap: 5px;
  }

  .buttons {
    grid-template-columns: 95px 95px;
    column-gap: 6px;
  }

  .rms-main-area {
    width: 95px;
  }

  .rms-main-start-button,
  .stop-button {
    width: 95px;
  }

  .rms-toggle-area {
    width: 95px;
  }

  .mode-area {
    min-width: 105px;
  }
}
</style>
