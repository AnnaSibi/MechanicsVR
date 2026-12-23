// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  CALIBRATION_COPY,
  confirmCalibrationPoint,
  idleCalibration,
  startCalibration,
  updatePreview,
} from './calibrationMachine'

describe('maszyna stanów kalibracji', () => {
  it('X startuje krok 1 i ponowne X resetuje w dowolnej chwili', () => {
    let state = idleCalibration()
    expect(state.phase).toBe('idle')
    state = startCalibration()
    expect(state.phase).toBe('origin')
    expect(state.message).toBe(CALIBRATION_COPY.origin)
    state = confirmCalibrationPoint(state, [0, 1, 0])
    expect(state.phase).toBe('axis-x')
    state = startCalibration()
    expect(state.phase).toBe('origin')
    expect(state.origin).toBeNull()
    state = confirmCalibrationPoint(state, [0, 1, 0])
    state = confirmCalibrationPoint(state, [0.2, 1, 0])
    state = confirmCalibrationPoint(state, [0, 1.2, 0])
    expect(state.phase).toBe('done')
    state = startCalibration()
    expect(state.phase).toBe('origin')
    expect(state.frame).toBeNull()
  })

  it('przechodzi 1 → 2 → 3 i kończy po poprawnym Py', () => {
    let state = startCalibration()
    state = updatePreview(state, [0.1, 1.0, -0.4], [0, 0, 0, 1])
    expect(state.preview?.origin).toEqual([0.1, 1.0, -0.4])
    state = confirmCalibrationPoint(state, [0, 1, 0])
    expect(state.phase).toBe('axis-x')
    expect(state.message).toBe(CALIBRATION_COPY.axisX)
    state = updatePreview(state, [0.25, 1, 0])
    expect(state.preview?.x[0]).toBeCloseTo(1)
    state = confirmCalibrationPoint(state, [0.25, 1, 0])
    expect(state.phase).toBe('axis-y')
    state = confirmCalibrationPoint(state, [0, 1.2, 0.02])
    expect(state.phase).toBe('done')
    expect(state.frame).not.toBeNull()
    expect(state.message).toBe(CALIBRATION_COPY.done)
  })

  it('nie przechodzi dalej gdy Px jest za blisko O', () => {
    let state = startCalibration()
    state = confirmCalibrationPoint(state, [0, 0, 0])
    state = confirmCalibrationPoint(state, [0.01, 0, 0])
    expect(state.phase).toBe('axis-x')
    expect(state.warning).toBe(CALIBRATION_COPY.xTooClose)
    expect(state.px).toBeNull()
  })

  it('nie kończy kalibracji gdy Py jest współliniowy z +X', () => {
    let state = startCalibration()
    state = confirmCalibrationPoint(state, [0, 0, 0])
    state = confirmCalibrationPoint(state, [0.3, 0, 0])
    state = confirmCalibrationPoint(state, [0.4, 0.002, 0])
    expect(state.phase).toBe('axis-y')
    expect(state.warning).toBe(CALIBRATION_COPY.yCollinear)
    expect(state.frame).toBeNull()
  })
})
