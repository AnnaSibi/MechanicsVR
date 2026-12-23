// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { TIP_OFFSET_GRIP, tipFromGripPose } from './controllerTip'

describe('grot pomiarowy kontrolera', () => {
  it('przesuwa punkt do przodu wzdłuż lokalnego −Z uchwytu', () => {
    const tip = tipFromGripPose({ x: 1, y: 2, z: 3 }, { x: 0, y: 0, z: 0, w: 1 })
    expect(tip.position[0]).toBeCloseTo(1 + TIP_OFFSET_GRIP[0])
    expect(tip.position[1]).toBeCloseTo(2 + TIP_OFFSET_GRIP[1])
    expect(tip.position[2]).toBeCloseTo(3 + TIP_OFFSET_GRIP[2])
    expect(tip.position[2]).toBeLessThan(3)
  })
})
