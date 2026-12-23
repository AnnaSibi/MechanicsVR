// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { cross, dot, length } from '../lib/vec'
import {
  MIN_X_DISTANCE,
  completeBasisFromX,
  frameFromThreePoints,
  isOrthonormal,
  isRightHanded,
  previewAxisX,
  previewAxisY,
} from './threePointFrame'

describe('kalibracja 3-punktowa', () => {
  it('buduje prawoskrętny układ z osi świata', () => {
    const result = frameFromThreePoints([0, 0, 0], [0.2, 0, 0], [0, 0.2, 0])
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.frame.x[0]).toBeCloseTo(1)
    expect(result.frame.y[1]).toBeCloseTo(1)
    expect(result.frame.z[2]).toBeCloseTo(1)
    expect(isOrthonormal(result.frame.x, result.frame.y, result.frame.z)).toBe(true)
    expect(isRightHanded(result.frame.x, result.frame.y, result.frame.z)).toBe(true)
    expect(dot(cross(result.frame.x, result.frame.y), result.frame.z)).toBeCloseTo(1)
  })

  it('ortogonalizuje Py metodą Grama–Schmidta', () => {
    const result = frameFromThreePoints([1, 2, 3], [1.3, 2, 3], [1.1, 2.25, 3.05])
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(isOrthonormal(result.frame.x, result.frame.y, result.frame.z)).toBe(true)
    expect(isRightHanded(result.frame.x, result.frame.y, result.frame.z)).toBe(true)
    expect(Math.abs(dot(result.frame.x, result.frame.y))).toBeLessThan(1e-9)
    expect(length(result.frame.z)).toBeCloseTo(1)
  })

  it('odrzuca Px bliżej niż 2 cm od początku', () => {
    const result = frameFromThreePoints([0, 0, 0], [MIN_X_DISTANCE * 0.5, 0, 0], [0, 0.2, 0])
    expect(result).toEqual({ ok: false, reason: 'x-too-close' })
  })

  it('odrzuca Py współliniowy z osią +X', () => {
    const result = frameFromThreePoints([0, 0, 0], [0.25, 0, 0], [0.4, 0.001, 0])
    expect(result).toEqual({ ok: false, reason: 'y-collinear' })
  })

  it('podgląd osi +X obraca X w stronę grotu', () => {
    const preview = previewAxisX([0, 1, 0], [0, 1, 0.3])
    expect(preview).not.toBeNull()
    expect(preview!.x[2]).toBeCloseTo(1)
    expect(isRightHanded(preview!.x, preview!.y, preview!.z)).toBe(true)
  })

  it('podgląd osi +Y obraca płaszczyznę XY wokół zablokowanego X', () => {
    const preview = previewAxisY([0, 0, 0], [1, 0, 0], [0.1, 0, 0.2])
    expect(preview).not.toBeNull()
    expect(preview!.x[0]).toBeCloseTo(1)
    expect(preview!.y[2]).toBeCloseTo(1)
    expect(preview!.z[1]).toBeCloseTo(-1)
    expect(isOrthonormal(preview!.x, preview!.y, preview!.z)).toBe(true)
  })

  it('uzupełnia bazę gdy +X jest równoległe do world up', () => {
    const basis = completeBasisFromX([0, 1, 0])
    expect(basis).not.toBeNull()
    expect(isOrthonormal(basis!.x, basis!.y, basis!.z)).toBe(true)
    expect(isRightHanded(basis!.x, basis!.y, basis!.z)).toBe(true)
  })
})
