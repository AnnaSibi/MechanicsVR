import { createXRStore } from '@react-three/xr'
import { useEffect, useState } from 'react'

const laser = {
  rayModel: { color: '#66f0ff', maxLength: 18, opacity: 0.72, size: 0.012 },
  cursorModel: { color: '#66f0ff', size: 0.09 },
} as const

export const CONTROLLER_CONFIG = {
  rayPointer: laser,
  grabPointer: { cursorModel: { color: '#ffd166', size: 0.07 } },
  teleportPointer: false,
} as const

export const xrStore = createXRStore({
  offerSession: false,
  emulate: false,
  handTracking: true,
  layers: false,
  meshDetection: false,
  planeDetection: false,
  anchors: true,
  hitTest: false,
  bodyTracking: false,
  depthSensing: false,
  domOverlay: false,
  controller: CONTROLLER_CONFIG,
  hand: {
    rayPointer: laser,
    grabPointer: true,
    touchPointer: true,
    teleportPointer: false,
  },
  transientPointer: {
    cursorModel: { color: '#66f0ff' },
  },
})

export function exitVR() {
  const session = xrStore.getState().session
  if (session) void session.end()
}

export function useXrImmersed() {
  const [immersed, setImmersed] = useState(() => xrStore.getState().session != null)
  useEffect(() => xrStore.subscribe((s) => setImmersed(s.session != null)), [])
  return immersed
}

export function useXrSessionMode() {
  const [mode, setMode] = useState(() => xrStore.getState().mode)
  useEffect(() => xrStore.subscribe((s) => setMode(s.mode)), [])
  return mode
}
