
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// Common API response format
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  const result = await response.json()

  if (result.success === false) {
    throw new Error(result.message || 'API request failed')
  }

  return result.data as T
}

// ----------------------------------
// Error Information types
// ----------------------------------

export type ErrorSource = 'WCS' | 'RMS'

export interface ErrorItem {
  error_id: number
  error_code: string
  error_robot: string | number
  error_task: string | number
  error_summary: string
  error_datetime: string
  error_level: string
  error_category: string
  error_description: string
  error_operation: string
  is_completed: number
  source: ErrorSource
}

export interface ErrorListResponse {
  wcs: ErrorItem[]
  rms: ErrorItem[]
}

// ----------------------------------
// GET /get_error_list
// ----------------------------------

export function getErrorList() {
  return request<ErrorListResponse>('/get_error_list')
}

// ----------------------------------
// POST /error/reset
// ----------------------------------

export function resetError(data: {
  source: ErrorSource
  error_id: number
}) {
  return request<unknown>('/error/reset', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// ----------------------------------
// RMS status
// GET /rms_status
// ----------------------------------
export function getRmsStatus() {
  return request<unknown>('/rms_status')
}

// ----------------------------------
// RMS start / stop
// POST /rms_start_stop
// ----------------------------------
export function rmsStartStop() {
  return request<{ status: unknown }>('/rms_start_stop', {
    method: 'POST',
  })
}

// ----------------------------------
// WCS current state
// GET /get_wcs_state
// ----------------------------------
export function getWcsState() {
  return request<unknown>('/get_wcs_state')
}

// ----------------------------------
// WCS mode
// PUT /wcs_set_mode
// mode: 1 = 自動, 0 = 各個
// ----------------------------------
export function setWcsMode(mode: 0 | 1) {
  return request<{ mode: 0 | 1 }>('/wcs_set_mode', {
    method: 'PUT',
    body: JSON.stringify({ mode }),
  })
}

// ----------------------------------
// WCS auto prepare
// POST /wcs_auto_prepare
// ----------------------------------
export function wcsAutoPrepare() {
  return request<unknown>('/wcs_auto_prepare', {
    method: 'POST',
  })
}

// ----------------------------------
// WCS auto start
// POST /wcs_auto_start
// ----------------------------------
export function wcsAutoStart() {
  return request<unknown>('/wcs_auto_start', {
    method: 'POST',
  })
}


// ----------------------------------
// Warehouse Map types
// ----------------------------------

export interface MapCell {
  cellCode: number
  cellFlag: string
  cellType: string
  color: string
  height: number
  location_x: number
  location_y: number
  width: number
}

export interface Amr {
  id: number
  robotId: number
  angle: number
  color: string
  location_x: number
  location_y: number
  path: Array<{
    x: number
    y: number
  }>
  status: string
}

export interface Kotatsu {
  id: string
  shelfCode: string
  angle: number
  color: string
  height: number
  width: number
  location_x: number
  location_y: number
}

export interface MapData {
  size: [number, number]
  siza?: {
    x: number
    y: number
  }
  cells: MapCell[]
  amrs: Amr[]
  kotatsus: Kotatsu[]
}

// ----------------------------------
// Warehouse Map
// GET /rms_map_monitor
// ----------------------------------

export function getMapData() {
  return request<MapData>('/rms_map_monitor')
}

export function rmsManualMove(data: {
  robot_id: string
  cell_code: string
}) {
  return request('/rms_manual_move', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function rmsManualCancel(data: {
  robot_id: string
}) {
  return request('/rms_manual_cancel', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function rmsManualLoad(data: {
  shelf_id: string
  cell_code: string
}) {
  return request('/rms_manual_load', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function rmsManualFetch(data: {
  shelf_id: string
  cell_code: string
}) {
  return request('/rms_manual_fetch', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
