// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { DEFAULT_DYNAMICS_PARAMS, solveDynamics, type DynamicsParams } from './dynamicsSystem'
import {
  computeDynamicsLayout,
  inclineBasis,
  pointLineDistance,
  visualRadii,
  type DynamicsLayout,
  type Vec3,
} from './dynamicsLayout'

const ANGLES = [25, 40, 55]

function withAlpha(deg: number): DynamicsParams {
  return { ...DEFAULT_DYNAMICS_PARAMS, alpha: (deg * Math.PI) / 180 }
}

function dir(from: Vec3, to: Vec3): Vec3 {
  return [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
}

function cross2(a: Vec3, b: Vec3): number {
  return a[0] * b[1] - a[1] * b[0]
}

function thread(layout: DynamicsLayout, id: number) {
  const found = layout.threads.find((item) => item.id === id)
  if (!found) throw new Error(`brak nici S${id}`)
  return found
}

function expectTangent(layout: DynamicsLayout, threadId: number, bodyId: number, radius: number) {
  const item = thread(layout, threadId)
  const center = layout.bodies[bodyId].position
  expect(Math.abs(pointLineDistance(center, item.from, item.to) - radius), `S${threadId} vs ${bodyId}`).toBeLessThan(1e-6)
}

describe('geometria układu 10 brył', () => {
  it('skaluje wizualne tarcze bloku 7 tak, aby S7 i S8 mogły być pionowe i styczne', () => {
    const radii = visualRadii(DEFAULT_DYNAMICS_PARAMS)
    expect(Math.abs(radii.R7 + radii.r7 - 2 * radii.R8)).toBeLessThan(1e-12)
    expect(radii.r7).toBeGreaterThan(0.08)
    expect(radii.r7).toBeLessThan(radii.R7)
  })

  for (const deg of ANGLES) {
    it(`dla α=${deg}° nici S3…S11 są pionowe, a S1 i S2 równoległe do równi`, () => {
      const params = withAlpha(deg)
      const layout = computeDynamicsLayout(params)
      const { up } = inclineBasis(params.alpha)

      for (let id = 3; id <= 11; id += 1) {
        const item = thread(layout, id)
        expect(Math.abs(item.to[0] - item.from[0]), `S${id} Δx`).toBeLessThan(1e-6)
      }

      for (const id of [1, 2]) {
        const item = thread(layout, id)
        expect(Math.abs(cross2(dir(item.from, item.to), up)), `S${id} ∥ równia`).toBeLessThan(1e-6)
      }
    })

    it(`dla α=${deg}° każda nić jest styczna do właściwego promienia wizualnego`, () => {
      const params = withAlpha(deg)
      const layout = computeDynamicsLayout(params)
      const r = layout.radii

      expectTangent(layout, 2, 2, r.r2)
      expectTangent(layout, 2, 3, r.R3)
      expectTangent(layout, 3, 3, r.r3)
      expectTangent(layout, 3, 4, r.R4)
      expectTangent(layout, 4, 4, r.r4)
      expectTangent(layout, 5, 4, r.R4)
      expectTangent(layout, 5, 6, r.R6)
      expectTangent(layout, 6, 6, r.r6)
      expectTangent(layout, 6, 7, r.r7)
      expectTangent(layout, 7, 7, r.R7)
      expectTangent(layout, 7, 8, r.R8)
      expectTangent(layout, 8, 7, r.r7)
      expectTangent(layout, 8, 8, r.R8)
      expectTangent(layout, 9, 8, r.r8)
      expectTangent(layout, 10, 8, r.r8)
      expectTangent(layout, 10, 10, r.r10)
      expectTangent(layout, 11, 10, r.r10)
    })
  }

  it('trzyma walec 2 i klocek 1 na równi, a S2 styczną także w ruchu', () => {
    const params = DEFAULT_DYNAMICS_PARAMS
    const solution = solveDynamics(params).solution
    const rest = computeDynamicsLayout(params)
    const moved = computeDynamicsLayout(params, { travel: 0.1, solution })
    const r = rest.radii
    const n = rest.incline.normal
    const o = rest.incline.origin

    const height = (point: Vec3, origin: Vec3) => (point[0] - origin[0]) * n[0] + (point[1] - origin[1]) * n[1]
    expect(Math.abs(height(rest.bodies[2].position, o) - r.r2)).toBeLessThan(1e-6)
    expect(Math.abs(height(rest.bodies[1].position, o) - r.r2)).toBeLessThan(1e-6)
    expect(Math.abs(height(thread(rest, 2).from, o) - 2 * r.r2)).toBeLessThan(1e-6)

    expect(Math.abs(pointLineDistance(moved.bodies[3].position, thread(moved, 2).from, thread(moved, 2).to) - r.R3)).toBeLessThan(1e-6)
    expect(Math.abs(cross2(dir(thread(moved, 2).from, thread(moved, 2).to), moved.incline.up))).toBeLessThan(1e-6)
    for (let id = 3; id <= 11; id += 1) {
      const item = thread(moved, id)
      expect(Math.abs(item.to[0] - item.from[0]), `ruch S${id}`).toBeLessThan(1e-6)
    }
    expect(moved.bodies[3].position[0]).toBeCloseTo(rest.bodies[3].position[0], 12)
    expect(moved.bodies[3].position[1]).toBeCloseTo(rest.bodies[3].position[1], 12)
  })

  it('zachowuje strony zaczepienia zgodne z rysunkiem', () => {
    const layout = computeDynamicsLayout(DEFAULT_DYNAMICS_PARAMS)
    const r = layout.radii
    const x = (id: number) => layout.bodies[id].position[0]
    expect(x(3) + r.r3).toBeCloseTo(x(4) + r.R4, 12)
    expect(x(5)).toBeCloseTo(x(4) - r.r4, 12)
    expect(x(4) - r.R4).toBeCloseTo(x(6) + r.R6, 12)
    expect(x(6) - r.r6).toBeCloseTo(x(7) + r.r7, 12)
    expect(x(7) - r.R7).toBeCloseTo(x(8) - r.R8, 12)
    expect(x(7) + r.r7).toBeCloseTo(x(8) + r.R8, 12)
    expect(x(9)).toBeCloseTo(x(8) - r.r8, 12)
    expect(x(8) + r.r8).toBeCloseTo(x(10) - r.r10, 12)
    expect(layout.ceiling.position[0]).toBeCloseTo(x(10) + r.r10, 12)
  })
})
