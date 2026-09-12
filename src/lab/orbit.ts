import type { Vec3 } from '../lib/vec'

export const ORBIT_TARGET: Vec3 = [0, 0.2, 0]
export const ORBIT_EYE_HEIGHT = 1.6
export const ORBIT_RADIUS_MIN = 3.4
export const ORBIT_RADIUS_MAX = 22
export const ORBIT_PHI_MIN = -0.06
export const ORBIT_PHI_MAX = 1.12

export type OrbitState = { radius: number; theta: number; phi: number }

export function initialOrbit(): OrbitState {
  return { radius: 9.2, theta: 0, phi: 0.18 }
}

export function deadzone(v: number, zone = 0.12): number {
  const a = Math.abs(v)
  if (a < zone) return 0
  return Math.sign(v) * ((a - zone) / (1 - zone))
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

/** Prawy X: azymut, prawy Y: odległość, lewy Y: elewacja. */
export function stepOrbit(
  state: OrbitState,
  dt: number,
  rightX: number,
  rightY: number,
  leftY: number,
): OrbitState {
  const t = Math.min(dt, 0.05)
  return {
    theta: state.theta + deadzone(rightX) * 1.4 * t,
    radius: clamp(state.radius + deadzone(rightY) * 6.2 * t, ORBIT_RADIUS_MIN, ORBIT_RADIUS_MAX),
    phi: clamp(state.phi - deadzone(leftY) * 0.9 * t, ORBIT_PHI_MIN, ORBIT_PHI_MAX),
  }
}

export function eyeFromOrbit(state: OrbitState, target: Vec3 = ORBIT_TARGET): Vec3 {
  const c = Math.cos(state.phi)
  return [
    target[0] + state.radius * Math.sin(state.theta) * c,
    target[1] + state.radius * Math.sin(state.phi),
    target[2] + state.radius * Math.cos(state.theta) * c,
  ]
}
