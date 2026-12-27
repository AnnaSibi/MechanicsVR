// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import type { DynamicsLayout, Vec3 } from './dynamicsLayout'

/** Punkt zaczepienia N2 na planszy FBD tarczy 2: styk przesunięty o f w dół równi. */
export function disk2NormalApplication(layout: DynamicsLayout, visualF = 0.08): Vec3 {
  const n = layout.incline.normal
  const down = layout.incline.down
  return [-0.2 * n[0] + visualF * down[0], -0.2 * n[1] + visualF * down[1], 0.03]
}

export function disk2NormalDirection(layout: DynamicsLayout): Vec3 {
  const n = layout.incline.normal
  return [n[0], n[1], 0]
}

/**
 * Moment siły względem środka, dodatni zgodnie z ruchem wskazówek.
 * M_cw = y Fx − x Fy.
 */
export function clockwiseMoment(from: Vec3, dir: Vec3): number {
  return from[1] * dir[0] - from[0] * dir[1]
}
