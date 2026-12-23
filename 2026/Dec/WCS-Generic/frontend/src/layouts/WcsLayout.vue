
<script setup lang="ts">
import WarehouseMap from '../components/map/WarehouseMap.vue'
import ErrorInformation from '../components/error/ErrorInformation.vue'
import RmsWcsControl from '../components/control/RmsWcsControl.vue'
import IndividualOperation from '../components/control/IndividualOperation.vue'
import { ref } from 'vue'

type MapSelection =
  | { type: 'robot'; value: string }
  | { type: 'cell'; value: string }
  | { type: 'kotatsu'; value: string }

const selectedMapObject = ref<MapSelection | null>(null)

function handleMapSelection(selection: MapSelection) {
  selectedMapObject.value = selection
}

const selectedMode = ref<0 | 1>(0)

function handleModeChange(mode: 0 | 1) {
  selectedMode.value = mode
}

</script>

<template>
  <div class="wcs-layout">
    <!-- Header -->
    <header class="wcs-header">
      <div class="brand">
        FUTABA
        <span class="environment">WCS管理画面</span>
      </div>

      <div class="current-time">
        現在時刻: {{ new Date().toLocaleString('ja-JP') }}
      </div>
    </header>

    <!-- Main layout -->
    <main class="wcs-main">
      <!-- Left panel: Warehouse map + Error information -->
      <section class="left-panel">
        <div class="map-area">
          <WarehouseMap @select-object="handleMapSelection" />
        </div>

        <div class="error-area">
          <ErrorInformation />
        </div>
      </section>

      <!-- Right panel -->
      <section class="right-panel">
        <RmsWcsControl 
          @mode-change="handleModeChange"
        />

        <IndividualOperation
          :selected-object="selectedMapObject"
          :selected-mode="selectedMode"
        />

        <div class="reserved-area">
          <!-- Future development area -->
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>

.wcs-layout {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f8f9fa;
}

.wcs-header {
  height: 50px;
  flex-shrink: 0;
  padding: 4px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #ddd;
  background: #f8f9fa;
}

.brand {
  color: #198754;
  font-size: 22px;
  font-weight: bold;
}

.environment {
  display: inline-block;
  margin-left: 8px;
  padding: 3px 12px;
  border-radius: 20px;
  background: #0d6efd;
  color: white;
  font-size: 15px;
}

.current-time {
  padding: 3px 10px;
  border-radius: 20px;
  background: #6c757d;
  color: white;
  font-weight: bold;
}

.wcs-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 10px;
  padding: 8px;
}

.left-panel,
.right-panel {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.map-area {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.error-area {
  flex: 0 0 160px;
  min-height: 0;
  overflow: hidden;
}

.reserved-area {
  flex: 1;
  min-height: 0;
  background: white;
  border: 1px solid #ddd;
}

@media (max-width: 800px) {
  .wcs-layout {
    height: auto;
    min-height: 100vh;
    overflow: auto;
  }

  .wcs-main {
    grid-template-columns: 1fr;
  }

  .left-panel {
    min-height: 650px;
  }

  .map-area {
    flex: 1;
    min-height: 450px;
  }

  .error-area {
    flex-basis: 160px;
  }

  .right-panel {
    min-height: 500px;
  }

  .current-time {
    font-size: 11px;
  }
}

</style>
