// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { dist, type Vec3 } from '../lib/vec'
import {
  MIN_X_DISTANCE,
  frameFromThreePoints,
  previewAxisX,
  previewAxisY,
  type CalibratedFrame,
} from './threePointFrame'

export type CalibrationPhase = 'idle' | 'origin' | 'axis-x' | 'axis-y' | 'done'

export type CalibrationState = {
  phase: CalibrationPhase
  origin: Vec3 | null
  px: Vec3 | null
  py: Vec3 | null
  xHat: Vec3 | null
  frame: CalibratedFrame | null
  preview: CalibratedFrame | null
  message: string
  warning: string | null
}

export const CALIBRATION_COPY = {
  idle: 'Kalibracja układu: naciśnij X na lewym kontrolerze.',
  origin: '1/3 Początek układu — przyłóż grot i naciśnij spust.',
  axisX: '2/3 Kierunek osi +X — odsuń grot i naciśnij spust.',
  axisY: '3/3 Orientacja osi +Y — wskaż stronę +Y i naciśnij spust.',
  done: 'Układ skalibrowany. Ponowne X zaczyna kalibrację od kroku 1.',
  xTooClose: 'Punkt osi +X jest za blisko początku (minimum 2 cm). Odsuń grot.',
  yCollinear: 'Punkt +Y leży zbyt blisko osi +X. Wskaż punkt bardziej z boku.',
} as const

export function idleCalibration(): CalibrationState {
  return {
    phase: 'idle',
    origin: null,
    px: null,
    py: null,
    xHat: null,
    frame: null,
    preview: null,
    message: CALIBRATION_COPY.idle,
    warning: null,
  }
}

/** X always (re)starts calibration at step 1, including after a finished frame. */
export function startCalibration(): CalibrationState {
  return {
    phase: 'origin',
    origin: null,
    px: null,
    py: null,
    xHat: null,
    frame: null,
    preview: null,
    message: CALIBRATION_COPY.origin,
    warning: null,
  }
}

export function updatePreview(state: CalibrationState, tip: Vec3, tipQuaternion?: CalibratedFrame['quaternion']): CalibrationState {
  if (state.phase === 'origin') {
    const preview: CalibratedFrame = {
      origin: tip,
      x: [1, 0, 0],
      y: [0, 1, 0],
      z: [0, 0, 1],
      quaternion: tipQuaternion ?? [0, 0, 0, 1],
    }
    return { ...state, preview, warning: state.warning }
  }
  if (state.phase === 'axis-x' && state.origin) {
    return { ...state, preview: previewAxisX(state.origin, tip) ?? state.preview }
  }
  if (state.phase === 'axis-y' && state.origin && state.xHat) {
    return { ...state, preview: previewAxisY(state.origin, state.xHat, tip) ?? state.preview }
  }
  if (state.phase === 'done' && state.frame) {
    return { ...state, preview: state.frame }
  }
  return state
}

export function confirmCalibrationPoint(state: CalibrationState, point: Vec3): CalibrationState {
  if (state.phase === 'origin') {
    return {
      ...state,
      phase: 'axis-x',
      origin: [...point],
      preview: previewAxisX(point, [point[0] + 0.05, point[1], point[2]]),
      message: CALIBRATION_COPY.axisX,
      warning: null,
    }
  }

  if (state.phase === 'axis-x' && state.origin) {
    if (dist(state.origin, point) < MIN_X_DISTANCE) {
      return { ...state, warning: CALIBRATION_COPY.xTooClose, message: CALIBRATION_COPY.axisX }
    }
    const dx: Vec3 = [point[0] - state.origin[0], point[1] - state.origin[1], point[2] - state.origin[2]]
    const len = Math.hypot(dx[0], dx[1], dx[2])
    const xHat: Vec3 = [dx[0] / len, dx[1] / len, dx[2] / len]
    return {
      ...state,
      phase: 'axis-y',
      px: [...point],
      xHat,
      preview: previewAxisX(state.origin, point),
      message: CALIBRATION_COPY.axisY,
      warning: null,
    }
  }

  if (state.phase === 'axis-y' && state.origin && state.px) {
    const result = frameFromThreePoints(state.origin, state.px, point)
    if (!result.ok) {
      const warning =
        result.reason === 'x-too-close' ? CALIBRATION_COPY.xTooClose : CALIBRATION_COPY.yCollinear
      return { ...state, warning, message: CALIBRATION_COPY.axisY }
    }
    return {
      phase: 'done',
      origin: result.frame.origin,
      px: state.px,
      py: [...point],
      xHat: result.frame.x,
      frame: result.frame,
      preview: result.frame,
      message: CALIBRATION_COPY.done,
      warning: null,
    }
  }

  return state
}

export function isCalibrating(phase: CalibrationPhase): boolean {
  return phase === 'origin' || phase === 'axis-x' || phase === 'axis-y'
}
