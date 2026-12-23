
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  getMapData,
  type MapData,
  type MapCell,
  type Amr,
  type Kotatsu,
} from '../../services/manageApi'

type MapSelection =
  | { type: 'robot'; value: string }
  | { type: 'cell'; value: string }
  | { type: 'kotatsu'; value: string }

const emit = defineEmits<{
  (event: 'select-object', selection: MapSelection): void
}>()

const USE_DUMMY_DATA = false

const dummyMapData: MapData = {
  "amrs": [
    {
      "angle": 90.0,
      "color": "red",
      "id": 90001,
      "location_x": 914.0,
      "location_y": 968.0,
      "path": [],
      "robotId": 90001,
      "status": "DISCONNECTED"
    },
    {
      "angle": 90.0,
      "color": "red",
      "id": 90003,
      "location_x": 1078.4,
      "location_y": 344.0,
      "path": [],
      "robotId": 90003,
      "status": "DISCONNECTED"
    },
    {
      "angle": 90.0,
      "color": "red",
      "id": 90002,
      "location_x": 984.0,
      "location_y": 1628.0,
      "path": [],
      "robotId": 90002,
      "status": "DISCONNECTED"
    }
  ],
  "cells": [
    {
      "cellCode": 21532030,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 861,
      "location_y": 808,
      "width": 72
    },
    {
      "cellCode": 21532230,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 861,
      "location_y": 888,
      "width": 72
    },
    {
      "cellCode": 21532430,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 861,
      "location_y": 968,
      "width": 72
    },
    {
      "cellCode": 21533138,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 861,
      "location_y": 1255,
      "width": 72
    },
    {
      "cellCode": 21533338,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 861,
      "location_y": 1335,
      "width": 72
    },
    {
      "cellCode": 21533538,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 861,
      "location_y": 1415,
      "width": 72
    },
    {
      "cellCode": 22604448,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 914,
      "location_y": 1779,
      "width": 46
    },
    {
      "cellCode": 22850860,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 914,
      "location_y": 344,
      "width": 46
    },
    {
      "cellCode": 22851000,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 8,
      "location_x": 914,
      "location_y": 400,
      "width": 20
    },
    {
      "cellCode": 22851230,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 488,
      "width": 72
    },
    {
      "cellCode": 22851430,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 568,
      "width": 72
    },
    {
      "cellCode": 22851630,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 648,
      "width": 72
    },
    {
      "cellCode": 22851830,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 728,
      "width": 72
    },
    {
      "cellCode": 22852030,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 808,
      "width": 72
    },
    {
      "cellCode": 22852230,
      "cellFlag": "NORMAL",
      "cellType": "SHELF_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 888,
      "width": 72
    },
    {
      "cellCode": 22852430,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 968,
      "width": 72
    },
    {
      "cellCode": 22852700,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 8,
      "location_x": 914,
      "location_y": 1070,
      "width": 20
    },
    {
      "cellCode": 22852790,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 914,
      "location_y": 1126,
      "width": 46
    },
    {
      "cellCode": 22853030,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 1212,
      "width": 12
    },
    {
      "cellCode": 22853138,
      "cellFlag": "NORMAL",
      "cellType": "SHELF_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 1255,
      "width": 40
    },
    {
      "cellCode": 22853228,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 12,
      "location_x": 914,
      "location_y": 1291,
      "width": 12
    },
    {
      "cellCode": 22853338,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 12,
      "location_x": 914,
      "location_y": 1335,
      "width": 12
    },
    {
      "cellCode": 22853538,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 1415,
      "width": 72
    },
    {
      "cellCode": 22853573,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 12,
      "location_x": 914,
      "location_y": 1349,
      "width": 12
    },
    {
      "cellCode": 22853638,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 1455,
      "width": 12
    },
    {
      "cellCode": 22853769,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 16,
      "location_x": 914,
      "location_y": 1507,
      "width": 6
    },
    {
      "cellCode": 22853904,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 1561,
      "width": 46
    },
    {
      "cellCode": 22854074,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 914,
      "location_y": 1628,
      "width": 72
    },
    {
      "cellCode": 23051000,
      "cellFlag": "NORMAL",
      "cellType": "SHELF_CELL",
      "color": "#ffcc00",
      "height": 6,
      "location_x": 922,
      "location_y": 400,
      "width": 46
    },
    {
      "cellCode": 23102700,
      "cellFlag": "NORMAL",
      "cellType": "SHELF_CELL",
      "color": "#ffcc00",
      "height": 6,
      "location_x": 922,
      "location_y": 1070,
      "width": 46
    },
    {
      "cellCode": 24503170,
      "cellFlag": "NORMAL",
      "cellType": "CHARGER_CELL",
      "color": "#ffcc00",
      "height": 40,
      "location_x": 980,
      "location_y": 1281,
      "width": 8
    },
    {
      "cellCode": 24503190,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 40,
      "location_x": 980,
      "location_y": 1291,
      "width": 8
    },
    {
      "cellCode": 24503335,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 44,
      "location_x": 980,
      "location_y": 1349,
      "width": 44
    },
    {
      "cellCode": 24604074,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 984,
      "location_y": 1628,
      "width": 72
    },
    {
      "cellCode": 25000860,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1000,
      "location_y": 344,
      "width": 46
    },
    {
      "cellCode": 25001000,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1000,
      "location_y": 400,
      "width": 46
    },
    {
      "cellCode": 25002700,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 999,
      "location_y": 1070,
      "width": 46
    },
    {
      "cellCode": 25002790,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1000,
      "location_y": 1126,
      "width": 46
    },
    {
      "cellCode": 26053824,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 1042,
      "location_y": 1532,
      "width": 72
    },
    {
      "cellCode": 26054074,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 1042,
      "location_y": 1628,
      "width": 72
    },
    {
      "cellCode": 26054328,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 1042,
      "location_y": 1723,
      "width": 72
    },
    {
      "cellCode": 27000860,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1078,
      "location_y": 344,
      "width": 46
    },
    {
      "cellCode": 27001000,
      "cellFlag": "NORMAL",
      "cellType": "SHELF_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1078,
      "location_y": 400,
      "width": 46
    },
    {
      "cellCode": 27002700,
      "cellFlag": "NORMAL",
      "cellType": "SHELF_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1078,
      "location_y": 1070,
      "width": 46
    },
    {
      "cellCode": 27002790,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 72,
      "location_x": 1078,
      "location_y": 1126,
      "width": 46
    },
    {
      "cellCode": 28153824,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 1126,
      "location_y": 1532,
      "width": 72
    },
    {
      "cellCode": 28154074,
      "cellFlag": "NORMAL",
      "cellType": "OMNI_DIR_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 1126,
      "location_y": 1628,
      "width": 72
    },
    {
      "cellCode": 28154328,
      "cellFlag": "NORMAL",
      "cellType": "STATION_CELL",
      "color": "#ffcc00",
      "height": 46,
      "location_x": 1126,
      "location_y": 1723,
      "width": 72
    }
  ],
  "kotatsus": [
    {
      "angle": 90,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0012",
      "location_x": 1078.4,
      "location_y": 400.0,
      "shelfCode": "OKE0012",
      "width": 70.0
    },
    {
      "angle": 90,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0010",
      "location_x": 1000.0,
      "location_y": 400.0,
      "shelfCode": "OKE0010",
      "width": 70.0
    },
    {
      "angle": 180,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0011",
      "location_x": 861.2,
      "location_y": 968.0,
      "shelfCode": "OKE0011",
      "width": 70.0
    },
    {
      "angle": 180,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0001",
      "location_x": 861.2,
      "location_y": 1335.2,
      "shelfCode": "OKE0001",
      "width": 70.0
    },
    {
      "angle": 0,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0002",
      "location_x": 1042.0,
      "location_y": 1532.6,
      "shelfCode": "OKE0002",
      "width": 70.0
    },
    {
      "angle": 180,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0005",
      "location_x": 861.2,
      "location_y": 1255.2,
      "shelfCode": "OKE0005",
      "width": 70.0
    },
    {
      "angle": 0,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0006",
      "location_x": 1042.0,
      "location_y": 1723.4,
      "shelfCode": "OKE0006",
      "width": 70.0
    },
    {
      "angle": 180,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0003",
      "location_x": 1126.4,
      "location_y": 1532.6,
      "shelfCode": "OKE0003",
      "width": 70.0
    },
    {
      "angle": 180,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0004",
      "location_x": 1126.4,
      "location_y": 1723.4,
      "shelfCode": "OKE0004",
      "width": 70.0
    },
    {
      "angle": 180,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0009",
      "location_x": 861.2,
      "location_y": 888.0,
      "shelfCode": "OKE0009",
      "width": 70.0
    },
    {
      "angle": -90,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0007",
      "location_x": 1078.44,
      "location_y": 1070.8,
      "shelfCode": "OKE0007",
      "width": 70.0
    },
    {
      "angle": -90,
      "color": "gray",
      "height": 46.0,
      "id": "OKE0008",
      "location_x": 999.8399999999999,
      "location_y": 1070.8,
      "shelfCode": "OKE0008",
      "width": 70.0
    }
  ],
  "siza": {
    "x": 2000,
    "y": 2000
  },
  "size": [
    2000,
    2000
  ]
}


// --------------------------------------------------
// TYPES
// --------------------------------------------------

interface DisplayAmr extends Amr {
  isUTurn?: boolean
  isMoving?: boolean
}

// --------------------------------------------------
// MAP STATE
// --------------------------------------------------

const mapData = ref<MapData | null>(null)
const loading = ref(true)
const errorMessage = ref('')

const displayAmrs = ref<DisplayAmr[]>([])
const displayKotatsus = ref<Kotatsu[]>([])

const viewBox = ref({
  x: 0,
  y: 0,
  width: 1000,
  height: 1000,
})

const baseViewBox = ref({ ...viewBox.value })
const zoomLevel = ref(1)
const hasInitialFit = ref(false)

let refreshTimer: ReturnType<typeof setInterval> | null = null
let animationFrameId: number | null = null

// Prevent overlapping map API requests
let isFetchingMapData = false

const mapWidth = computed(() => mapData.value?.size?.[0] ?? 1000)
const mapHeight = computed(() => mapData.value?.size?.[1] ?? 1000)

const isFullscreen = ref(false)

const isDragging = ref(false)

let dragStart = {
  x: 0,
  y: 0,
  viewBoxX: 0,
  viewBoxY: 0,
}

const INITIAL_ZOOM_FACTOR = 1.8

// --------------------------------------------------
// FETCH MAP DATA
// --------------------------------------------------

async function loadMapData() {
  // Skip this request if the previous request is still running
  if (isFetchingMapData) return

  isFetchingMapData = true

  try {
    // const newData = USE_DUMMY_DATA
    //   ? dummyMapData
    //   : await getMapData()

    const newData = await getMapData()

    if (!newData) {
      throw new Error('Map data is empty')
    }

    mapData.value = newData

    // Animate robots and kotatsus using the latest API positions
    animateObjects(
      newData.amrs ?? [],
      newData.kotatsus ?? [],
    )

    errorMessage.value = ''

    if (!hasInitialFit.value) {
      fitMapToContent()
      hasInitialFit.value = true
    }
  } catch (error) {
    console.error('Failed to load warehouse map:', error)

    errorMessage.value =
      error instanceof Error ? error.message : 'Unknown map API error'
  } finally {
    loading.value = false
    isFetchingMapData = false
  }
}

// --------------------------------------------------
// MAP SIZE HELPERS
// --------------------------------------------------

// function cellDrawWidth(height: number): number {
//   return Math.max(height + 8, 18) // - 7, 10
// }

// function cellDrawHeight(width: number): number {
//   return Math.max(width - 8, 18) // - 7, 10
// }

function cellDrawWidth(height: number): number {
  return Math.max(height * 0.65, 12)
}

function cellDrawHeight(width: number): number {
  return Math.max(width * 0.85, 18)
}

function amrLabel(robotId: number): string {
  return String(robotId).slice(-3)
}

function getAmrColor(amr: DisplayAmr): string {
  // Not connected
  if (amr.status !== 'NORMAL') {
    return '#f44336'
  }

  // Connected and moving
  if (amr.isMoving) {
    return '#2196f3'
  }

  // Connected but stopped
  return '#4caf50'
}

// --------------------------------------------------
// FIT MAP TO CONTENT
// --------------------------------------------------

function fitMapToContent() {
  if (!mapData.value) return

  const height = mapHeight.value
  const points: Array<{ x: number; y: number }> = []

  // Cell boundaries
  for (const cell of mapData.value.cells) {
    const width = cellDrawWidth(cell.height)
    const cellHeight = cellDrawHeight(cell.width)

    points.push(
      {
        x: cell.location_x - width / 2,
        y: height - (cell.location_y + cellHeight / 2),
      },
      {
        x: cell.location_x + width / 2,
        y: height - (cell.location_y - cellHeight / 2),
      },
    )
  }

  // Kotatsu boundaries
  for (const kotatsu of mapData.value.kotatsus) {
    points.push(
      {
        x: kotatsu.location_x - kotatsu.width / 2,
        y: height - (kotatsu.location_y + kotatsu.height / 2),
      },
      {
        x: kotatsu.location_x + kotatsu.width / 2,
        y: height - (kotatsu.location_y - kotatsu.height / 2),
      },
    )
  }

  // AMR positions
  for (const amr of mapData.value.amrs) {
    points.push(
      {
        x: amr.location_x - 12,
        y: height - amr.location_y - 12,
      },
      {
        x: amr.location_x + 12,
        y: height - amr.location_y + 12,
      },
    )
  }

  if (points.length === 0) return

  const minX = Math.min(...points.map(point => point.x))
  const maxX = Math.max(...points.map(point => point.x))
  const minY = Math.min(...points.map(point => point.y))
  const maxY = Math.max(...points.map(point => point.y))

  const padding = 40

  const width = Math.max(maxX - minX + padding * 2, 100)
  const boxHeight = Math.max(maxY - minY + padding * 2, 100)

  viewBox.value = {
    x: minX - padding,
    y: minY - padding,
    width,
    height: boxHeight,
  }

  baseViewBox.value = { ...viewBox.value }
  zoomLevel.value = 1
}

// --------------------------------------------------
// ZOOM
// --------------------------------------------------

function zoomMap(factor: number) {
  const nextZoom = Math.max(0.2, Math.min(10, zoomLevel.value * factor))

  const centerX = viewBox.value.x + viewBox.value.width / 2
  const centerY = viewBox.value.y + viewBox.value.height / 2

  zoomLevel.value = nextZoom

  const width = baseViewBox.value.width * nextZoom
  const height = baseViewBox.value.height * nextZoom

  viewBox.value = {
    x: centerX - width / 2,
    y: centerY - height / 2,
    width,
    height,
  }
}

function resetZoom() {
  viewBox.value = { ...baseViewBox.value }
  zoomLevel.value = 1
}

function onMapWheel(event: WheelEvent) {
  event.preventDefault()

  const svg = event.currentTarget as SVGSVGElement
  const rect = svg.getBoundingClientRect()

  if (!rect.width || !rect.height) return

  const oldBox = viewBox.value

  const mouseX =
    oldBox.x + ((event.clientX - rect.left) / rect.width) * oldBox.width

  const mouseY =
    oldBox.y + ((event.clientY - rect.top) / rect.height) * oldBox.height

  const factor = event.deltaY < 0 ? 0.9 : 1.1
  const nextZoom = Math.max(0.2, Math.min(10, zoomLevel.value * factor))

  const newWidth = baseViewBox.value.width * nextZoom
  const newHeight = baseViewBox.value.height * nextZoom

  const ratioX = (mouseX - oldBox.x) / oldBox.width
  const ratioY = (mouseY - oldBox.y) / oldBox.height

  viewBox.value = {
    x: mouseX - ratioX * newWidth,
    y: mouseY - ratioY * newHeight,
    width: newWidth,
    height: newHeight,
  }

  zoomLevel.value = nextZoom
}

function onMapPointerDown(event: PointerEvent) {
  if (event.button !== 0) return

  const svg = event.currentTarget as SVGSVGElement
  const rect = svg.getBoundingClientRect()

  if (!rect.width || !rect.height) return

  isDragging.value = true

  dragStart = {
    x: event.clientX,
    y: event.clientY,
    viewBoxX: viewBox.value.x,
    viewBoxY: viewBox.value.y,
  }
}

function onMapPointerMove(event: PointerEvent) {
  if (!isDragging.value) return

  const svg = event.currentTarget as SVGSVGElement
  const rect = svg.getBoundingClientRect()

  if (!rect.width || !rect.height) return

  const deltaX =
    (event.clientX - dragStart.x) * (viewBox.value.width / rect.width)

  const deltaY =
    (event.clientY - dragStart.y) * (viewBox.value.height / rect.height)

  viewBox.value = {
    ...viewBox.value,
    x: dragStart.viewBoxX - deltaX,
    y: dragStart.viewBoxY - deltaY,
  }
}

function onMapPointerUp() {
  isDragging.value = false
}

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

// --------------------------------------------------
// AMR PATH HELPERS
// --------------------------------------------------

function getPathCells(
  path: Array<{ x: number; y: number }>,
  cells: MapCell[],
): MapCell[] {
  if (!Array.isArray(path) || path.length === 0) return []

  const CELL_SCALE = 40
  const result: MapCell[] = []

  for (const point of path) {
    const worldX = point.x * CELL_SCALE
    const worldY = point.y * CELL_SCALE

    let nearest: MapCell | null = null
    let minDistance = Infinity

    for (const cell of cells) {
      const dx = cell.location_x - worldX
      const dy = cell.location_y - worldY
      const distance = dx * dx + dy * dy

      if (distance < minDistance) {
        minDistance = distance
        nearest = cell
      }
    }

    if (nearest) {
      const previous = result[result.length - 1]

      if (!previous || previous.cellCode !== nearest.cellCode) {
        result.push(nearest)
      }
    }
  }

  return result
}

function getRobotPathPoints(path: Amr['path']): string {
  const cells = getPathCells(path, mapData.value?.cells ?? [])

  if (cells.length < 2) return ''

  return cells
    .map(cell => `${cell.location_x},${cell.location_y}`)
    .join(' ')
}

function getPathEndpointCell(
  path: Amr['path'],
  endpoint: 'start' | 'end',
): MapCell | null {
  const cells = getPathCells(path, mapData.value?.cells ?? [])

  if (cells.length === 0) return null

  return endpoint === 'start' ? (cells[0] ?? null) : (cells[cells.length - 1] ?? null)
}

// --------------------------------------------------
// AMR ANGLE
// --------------------------------------------------

function angleDifference(from: number, to: number): number {
  return ((to - from + 540) % 360) - 180
}

// --------------------------------------------------
// ANIMATE AMRS AND KOTATSUS
// --------------------------------------------------

function animateObjects(
  targetAmrs: Amr[],
  targetKotatsus: Kotatsu[],
) {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }

  const currentAmrs = displayAmrs.value
  const currentKotatsus = displayKotatsus.value

  // First API response: show objects immediately.
  if (currentAmrs.length === 0 && currentKotatsus.length === 0) {
    displayAmrs.value = targetAmrs.map(amr => ({
      ...amr,
      isUTurn: false,
    }))

    displayKotatsus.value = targetKotatsus.map(item => ({ ...item }))
    return
  }

  const startAmrs = new Map(
    currentAmrs.map(amr => [
      amr.robotId,
      {
        x: amr.location_x,
        y: amr.location_y,
        angle: amr.angle,
      },
    ]),
  )

  const startKotatsus = new Map(
    currentKotatsus.map(item => [
      item.id,
      {
        x: item.location_x,
        y: item.location_y,
      },
    ]),
  )

  const startTime = performance.now()
  const duration = 460

  const animate = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = progress * progress * (3 - 2 * progress)

    displayAmrs.value = targetAmrs.map(target => {
      const start = startAmrs.get(target.robotId)

      // First time this robot appears
      if (!start) {
        return {
          ...target,
          isMoving: false,
        }
      }

      const angleChange = angleDifference(start.angle, target.angle)

      // Check whether the robot position changed since the previous API response
      const distance = Math.sqrt(
        Math.pow(target.location_x - start.x, 2) +
        Math.pow(target.location_y - start.y, 2)
      )

      const isMoving = distance > 1

      return {
        ...target,
        isMoving,
        location_x: start.x + (target.location_x - start.x) * eased,
        location_y: start.y + (target.location_y - start.y) * eased,
        angle: start.angle + angleChange * eased,
      }
    })

    displayKotatsus.value = targetKotatsus.map(target => {
      const start = startKotatsus.get(target.id)

      if (!start) return { ...target }

      return {
        ...target,
        location_x: start.x + (target.location_x - start.x) * eased,
        location_y: start.y + (target.location_y - start.y) * eased,
      }
    })

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(animate)
    } else {
      animationFrameId = null
    }
  }

  animationFrameId = requestAnimationFrame(animate)
}

function selectRobot(amr: Amr) {
  emit('select-object', {
    type: 'robot',
    value: String(amr.robotId),
  })
}

function selectCell(cell: MapCell) {
  emit('select-object', {
    type: 'cell',
    value: String(cell.cellCode),
  })
}

function selectKotatsu(kotatsu: Kotatsu) {
  emit('select-object', {
    type: 'kotatsu',
    value: kotatsu.shelfCode,
  })
}

// --------------------------------------------------
// LIFECYCLE
// --------------------------------------------------

onMounted(() => {
  // Load map data immediately
  loadMapData()

  // Refresh map data every 500 milliseconds
  refreshTimer = setInterval(() => {
    loadMapData()
  }, 500)
})

onUnmounted(() => {
  if (refreshTimer !== null) {
    clearInterval(refreshTimer)
  }

  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<template>
  <section class="map-panel" :class="{ 'fullscreen-map': isFullscreen }">
    <div v-if="loading && !mapData" class="map-message">
      Loading warehouse map...
    </div>

    <div v-if="errorMessage" class="map-error">
      Map API error: {{ errorMessage }}
    </div>

    <svg
      v-if="mapData"
      class="warehouse-svg"
      :viewBox="`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`"
      preserveAspectRatio="xMidYMid meet"
      @wheel.prevent="onMapWheel"
      @pointerdown="onMapPointerDown"
      @pointermove="onMapPointerMove"
      @pointerup="onMapPointerUp"
      @pointercancel="onMapPointerUp"
    >
      <!-- Invert Y axis to match the original Flask map -->
      <g :transform="`translate(0, ${mapHeight}) scale(1, -1)`">

        <!-- CELLS -->
        <g
          v-for="cell in mapData.cells"
          :key="cell.cellCode"
          class="cell-item"
          @click.stop="selectCell(cell)"
        >
          <!-- Temporary charger station display -->
          <template
            v-if="
              String(cell.cellCode) === '10551005' ||
              cell.cellType === 'CHARGER_CELL'
            "
          >
            <!-- Keep charger upright despite the map's inverted Y axis -->
            <g
              :transform="`translate(${cell.location_x}, ${cell.location_y}) scale(1, -1)`"
            >
              <!-- Cabinet shadow/base -->
              <rect
                x="-10"
                y="-13"
                width="20"
                height="26"
                rx="2"
                fill="#263238"
                opacity="0.25"
                transform="translate(1, 1)"
              />

              <!-- Main grey cabinet -->
              <rect
                x="-9"
                y="-13"
                width="18"
                height="26"
                rx="2"
                fill="#b0b8bd"
                stroke="#45515a"
                stroke-width="1"
              />

              <!-- Left side panel -->
              <path
                d="M -9,-11 L -6,-13 L -6,13 L -9,11 Z"
                fill="#68747c"
                stroke="#45515a"
                stroke-width="0.5"
              />

              <!-- Top control/display panel -->
              <rect
                x="-5"
                y="7"
                width="11"
                height="3"
                rx="0.5"
                fill="#263238"
              />

              <!-- Electrical warning triangle -->
              <path
                d="M 0,3 L -3,8 L 3,8 Z"
                fill="#ffeb3b"
                stroke="#292929"
                stroke-width="0.5"
                stroke-linejoin="round"
              />

              <!-- Warning lightning mark -->
              <path
                d="M 0,4 L -1,6 L 0,6 L -1,7"
                fill="none"
                stroke="#222222"
                stroke-width="0.7"
                stroke-linecap="round"
                stroke-linejoin="round"
              />

              <!-- Orange charging-port frame -->
              <rect
                x="-6"
                y="-10"
                width="12"
                height="8"
                rx="2"
                fill="#f57c28"
                stroke="#d85b13"
                stroke-width="0.6"
              />

              <!-- Black charging-port opening -->
              <rect
                x="-4.5"
                y="-8.8"
                width="9"
                height="5.8"
                rx="1"
                fill="#15191c"
                stroke="#333333"
                stroke-width="0.4"
              />

              <!-- Charging connector -->
              <rect
                x="-2"
                y="-7.5"
                width="5"
                height="2"
                rx="0.5"
                fill="#42494e"
                stroke="#15191c"
                stroke-width="0.4"
              />

              <!-- Connector cable -->
              <path
                d="M 2,-6.5 L 5,-5.5 L 7,-7"
                fill="none"
                stroke="#252a2e"
                stroke-width="1.2"
                stroke-linecap="round"
              />

              <!-- Small status light -->
              <circle
                cx="6"
                cy="11"
                r="0.8"
                fill="#4caf50"
                stroke="#263238"
                stroke-width="0.3"
              />
            </g>
          </template>


          <!-- Normal cell display -->
          <template v-else>
            <rect
              :x="cell.location_x - cellDrawWidth(cell.height) / 2"
              :y="cell.location_y - cellDrawHeight(cell.width) / 2"
              :width="cellDrawWidth(cell.height)"
              :height="cellDrawHeight(cell.width)"
              :fill="cell.color || '#b2ebf2'"
              stroke="#555"
              stroke-width="1"
            />

            <text
              :x="cell.location_x"
              :y="cell.location_y"
              :transform="`scale(1, -1) translate(0, ${-2 * cell.location_y})`"
              text-anchor="middle"
              dominant-baseline="middle"
              font-size="5.5"
              font-weight="bold"
              fill="#111111"
              stroke="#ffffff"
              stroke-width="1.8"
              paint-order="stroke"
              pointer-events="none"
            >
              {{ cell.cellCode }}
            </text>
          </template>
        </g>

        <!-- AMR PATHS AND START/END HIGHLIGHTS -->
        <g
          v-for="amr in displayAmrs"
          :key="`path-${amr.robotId}`"
        >
          <template v-if="getRobotPathPoints(amr.path)">
            <!-- Start cell -->
            <rect
              v-if="getPathEndpointCell(amr.path, 'start')"
              :x="getPathEndpointCell(amr.path, 'start')!.location_x - cellDrawWidth(getPathEndpointCell(amr.path, 'start')!.height) / 2"
              :y="getPathEndpointCell(amr.path, 'start')!.location_y - cellDrawHeight(getPathEndpointCell(amr.path, 'start')!.width) / 2"
              :width="cellDrawWidth(getPathEndpointCell(amr.path, 'start')!.height)"
              :height="cellDrawHeight(getPathEndpointCell(amr.path, 'start')!.width)"
              fill="#00e676"
              fill-opacity="0.35"
              stroke="#00a152"
              stroke-width="3"
            />

            <!-- Destination cell -->
            <rect
              v-if="getPathEndpointCell(amr.path, 'end')"
              :x="getPathEndpointCell(amr.path, 'end')!.location_x - cellDrawWidth(getPathEndpointCell(amr.path, 'end')!.height) / 2"
              :y="getPathEndpointCell(amr.path, 'end')!.location_y - cellDrawHeight(getPathEndpointCell(amr.path, 'end')!.width) / 2"
              :width="cellDrawWidth(getPathEndpointCell(amr.path, 'end')!.height)"
              :height="cellDrawHeight(getPathEndpointCell(amr.path, 'end')!.width)"
              fill="#ff9800"
              fill-opacity="0.35"
              stroke="#f57c00"
              stroke-width="3"
            />

            <!-- Route glow -->
            <polyline
              :points="getRobotPathPoints(amr.path)"
              fill="none"
              stroke="#00cfff"
              stroke-width="12"
              stroke-linecap="round"
              stroke-linejoin="round"
              opacity="0.25"
            />

            <!-- Main dashed route -->
            <polyline
              :points="getRobotPathPoints(amr.path)"
              fill="none"
              stroke="#2196f3"
              stroke-width="4"
              stroke-dasharray="8,6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Route endpoint -->
            <circle
              v-if="getPathEndpointCell(amr.path, 'end')"
              :cx="getPathEndpointCell(amr.path, 'end')!.location_x"
              :cy="getPathEndpointCell(amr.path, 'end')!.location_y"
              r="8"
              fill="#ff1744"
              opacity="0.7"
            />
          </template>
        </g>

        <!-- AMRs -->
        <g
          v-for="amr in displayAmrs"
          :key="`amr-${amr.robotId}`"
          class="amr-item"
          @click.stop="selectRobot(amr)"
        >
          <!-- Rotate the complete AMR according to its angle -->
          <g
            :transform="`translate(${amr.location_x}, ${amr.location_y}) rotate(${-amr.angle})`"
          >
            <!-- Scale down the AMR and its flashlight together -->
            <g transform="scale(0.7)">

              <!-- Outer silver body -->
              <rect
                x="-19"
                y="-15"
                width="38"
                height="30"
                rx="11"
                ry="11"
                fill="#dce1e5"
                stroke="#555d63"
                stroke-width="1.5"
              />

              <!-- Black top platform -->
              <rect
                x="-15"
                y="-11"
                width="30"
                height="22"
                rx="9"
                ry="9"
                fill="#25292c"
                stroke="#111111"
                stroke-width="1"
              />

              <!-- Circular top detail -->
              <circle
                cx="0"
                cy="0"
                r="5"
                fill="#41474c"
                stroke="#111111"
                stroke-width="1"
              />

              <!-- Top platform segments -->
              <path
                d="M -10,-7 L -4,-3 M 10,-7 L 4,-3 M -10,7 L -4,3 M 10,7 L 4,3"
                stroke="#555b60"
                stroke-width="1"
                fill="none"
              />

              <!-- Front bumper -->
              <rect
                x="-14"
                y="-15"
                width="28"
                height="3"
                rx="1.5"
                fill="#33383c"
              />

              <!-- Status indicator -->
              <rect
                x="-8"
                y="-14"
                width="16"
                height="2"
                rx="1"
                :fill="getAmrColor(amr)"
              />

              <!-- Side indicator -->
              <circle
                cx="16"
                cy="5"
                r="2"
                :fill="getAmrColor(amr)"
                stroke="#333333"
                stroke-width="0.5"
              />

              <!-- Front sensors -->
              <circle cx="-7" cy="-10" r="1.5" fill="#00e5ff" />
              <circle cx="7" cy="-10" r="1.5" fill="#00e5ff" />

            </g>
          </g>

          <!-- Robot ID: remains upright -->
          <text
            :x="amr.location_x"
            :y="amr.location_y"
            :transform="`scale(1, -1) translate(0, ${-2 * amr.location_y})`"
            text-anchor="middle"
            dominant-baseline="middle"
            font-size="7"
            font-weight="bold"
            fill="#ffffff"
            pointer-events="none"
          >
            {{ amrLabel(amr.robotId) }}
          </text>
        </g>

        <!-- KOTATSUS -->
        <g
          v-for="kotatsu in displayKotatsus"
          :key="kotatsu.id"
          class="kotatsu-item"
          :transform="`translate(${kotatsu.location_x}, ${kotatsu.location_y}) scale(0.55)`"
          @click.stop="selectKotatsu(kotatsu)"
        >
          <template v-if="kotatsu.angle === 90 || kotatsu.angle === -90">
            <!-- Horizontal I-shape -->
            <rect x="-20" y="-4" width="40" height="8" class="kotatsu-outline" />
            <rect x="-20" y="-12" width="8" height="24" class="kotatsu-outline" />
            <rect x="12" y="-12" width="8" height="24" class="kotatsu-outline" />
          </template>

          <template v-else>
            <!-- Vertical I-shape -->
            <rect x="-4" y="-20" width="8" height="40" class="kotatsu-outline" />
            <rect x="-12" y="12" width="24" height="8" class="kotatsu-outline" />
            <rect x="-12" y="-20" width="24" height="8" class="kotatsu-outline" />
          </template>

          <!-- Shelf label on the lower bar of I-shape -->
          <text
            x="0"
            y="16"
            transform="scale(1, -1)"
            text-anchor="middle"
            dominant-baseline="middle"
            font-size="7"
            font-weight="bold"
            fill="#ffffff"
            stroke="#4b0082"
            stroke-width="0.8"
            paint-order="stroke"
            pointer-events="none"
          >
            {{ kotatsu.shelfCode }}
          </text>
        </g>
      </g>
    </svg>

    <div class="map-actions">
      <button
        class="zoom-button"
        type="button"
        title="Zoom in"
        @click="zoomMap(0.8)"
      >
        ＋
      </button>

      <button
        class="zoom-button"
        type="button"
        title="Zoom out"
        @click="zoomMap(1.25)"
      >
        －
      </button>

      <button
        class="reset-button"
        type="button"
        title="Reset map position and zoom"
        @click="resetZoom"
      >
        リセット
      </button>

      <button
        class="fullscreen-button"
        type="button"
        @click="toggleFullscreen"
      >
        {{ isFullscreen ? '縮小' : '全画面' }}
      </button>
    </div>
  </section>
</template>

<style scoped>

.map-panel {
  width: 100%;
  height: 100%;
  flex: 1;
  min-width: 0;
  min-height: 0;
  position: relative;
  background: #f1f5f9;
  border: 1px solid #dddddd;
  overflow: hidden;
}

.warehouse-svg {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  background: transparent;
  touch-action: none;
  cursor: grab;
}

.warehouse-svg.dragging {
  cursor: grabbing;
}

/* Floating map popup */
.map-panel.fullscreen-map {
  position: fixed;
  inset: 5vh 5vw;
  z-index: 9999;

  width: auto;
  height: auto;
  min-height: 0;

  border: 1px solid rgba(100, 116, 139, 0.4);
  border-radius: 12px;

  background: rgba(234, 240, 245, 0.88);
  backdrop-filter: blur(3px);

  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.fullscreen-map .warehouse-svg {
  width: 100%;
  height: 100%;
  background: transparent;
}

.fullscreen-map .warehouse-svg {
  width: 100%;
  height: 100%;
  background: transparent;
}

.map-message,
.map-error {
  position: absolute;
  z-index: 2;
  top: 12px;
  left: 12px;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.map-message {
  color: #333333;
  background: #eeeeee;
}

.map-error {
  color: #842029;
  background: #f8d7da;
}

.kotatsu-outline {
  fill: blue;
  stroke: blue;
  stroke-width: 1.5;
}

.kotatsu-label {
  fill: #ffffff;
  font-weight: bold;
  paint-order: stroke;
  stroke: #6a1b9a;
  stroke-width: 0.5px;
}

.map-actions {
  position: absolute;
  z-index: 3;
  bottom: 8px;
  right: 8px;
  display: flex;
  gap: 4px;
}

.map-actions button {
  border: 0;
  color: #ffffff;
  font-size: 14px;
  padding: 7px 12px;
  cursor: pointer;
  border-radius: 4px;
}

.zoom-button {
  background: #198754;
}

.reset-button {
  background: #dc3545;
}

.fullscreen-button {
  background: #0d6efd;
}

.map-actions button:hover {
  opacity: 0.85;
}

.cell-item,
.amr-item,
.kotatsu-item {
  cursor: pointer;
}

</style>
