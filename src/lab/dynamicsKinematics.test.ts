// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  inclineContact,
  markerOnThread,
  oneDofKinematics,
  rigidVelocity,
  sidePoint,
  threadMarkerMotion,
  threadPatternShift,
  topContact,
  type Vec3,
} from './dynamicsKinematics'
import {
  computeDynamicsLayout,
  layoutIsSafe,
  travelRange,
  visualRadii,
} from './dynamicsLayout'
import { DEFAULT_DYNAMICS_PARAMS, type DynamicsParams } from './dynamicsSystem'

function withAlpha(deg: number): DynamicsParams {
  return { ...DEFAULT_DYNAMICS_PARAMS, alpha: (deg * Math.PI) / 180 }
}

function thread(layout: ReturnType<typeof computeDynamicsLayout>, id: number) {
  const found = layout.threads.find((item) => item.id === id)
  if (!found) throw new Error(`brak nici S${id}`)
  return found
}

function speed(v: Vec3): number {
  return Math.hypot(v[0], v[1], v[2])
}

function slip(a: Vec3, b: Vec3): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

describe('kinematyka 1-DoF układu 9 brył', () => {
  it('wiąże klocek 1 i walec 2 z jedną współrzędną s', () => {
    const radii = visualRadii(DEFAULT_DYNAMICS_PARAMS)
    const pose = oneDofKinematics(0.08, radii)
    expect(pose.s1).toBeCloseTo(0.08, 12)
    expect(pose.s2).toBeCloseTo(0.08, 12)
    expect(pose.phi2).toBeCloseTo(-0.08 / radii.r2, 12)
    expect(pose.threads[2]).toBeCloseTo(0.16, 12)
    expect(pose.threads[9]).toBe(0)
  })

  it('daje zerowy poślizg walca 2: styk z równią stoi, górny punkt S2 jedzie o 2s', () => {
    const params = DEFAULT_DYNAMICS_PARAMS
    const layout = computeDynamicsLayout(params)
    const r = layout.radii
    const n = layout.incline.normal
    const down = layout.incline.down
    const pose = oneDofKinematics(1, r)
    const center = layout.bodies[2].position
    const centerVel: Vec3 = [down[0], down[1], 0]
    const contact = inclineContact(center, r.r2, n)
    const top = topContact(center, r.r2, n)
    const contactVel = rigidVelocity(centerVel, pose.phi2, contact, center)
    const topVel = rigidVelocity(centerVel, pose.phi2, top, center)
    expect(speed(contactVel)).toBeLessThan(1e-9)
    expect(topVel[0]).toBeCloseTo(2 * down[0], 12)
    expect(topVel[1]).toBeCloseTo(2 * down[1], 12)
  })

  for (const deg of [25, 40, 55]) {
    it(`dla α=${deg}° każdy styk ma |v_tarczy − v_nici| < 1e-9`, () => {
      const params = withAlpha(deg)
      const layout = computeDynamicsLayout(params)
      const r = layout.radii
      const pose = oneDofKinematics(1, r)
      const down = layout.incline.down
      const n = layout.incline.normal
      const zero: Vec3 = [0, 0, 0]
      const contacts: { id: string; slip: number }[] = []

      const c2 = layout.bodies[2].position
      const v2: Vec3 = [down[0], down[1], 0]
      const inclineVel = rigidVelocity(v2, pose.phi2, inclineContact(c2, r.r2, n), c2)
      contacts.push({ id: 'równia–walec 2', slip: speed(inclineVel) })

      const s2Vel: Vec3 = [2 * down[0], 2 * down[1], 0]
      const top2 = rigidVelocity(v2, pose.phi2, topContact(c2, r.r2, n), c2)
      const c3 = layout.bodies[3].position
      const top3 = rigidVelocity(zero, pose.phi3, topContact(c3, r.R3, n), c3)
      contacts.push({ id: 'S2–walec 2', slip: slip(top2, s2Vel) })
      contacts.push({ id: 'S2–koło 3', slip: slip(top3, s2Vel) })

      const disk = (id: number, omega: number, radius: number, side: 1 | -1) => {
        const center = layout.bodies[id].position
        const translating = id === 9 ? ([0, -pose.s9, 0] as Vec3) : zero
        return rigidVelocity(translating, omega, sidePoint(center, radius, side), center)
      }

      const s3: Vec3 = [0, -pose.threads[3], 0]
      const s4: Vec3 = [0, pose.threads[4], 0]
      const s5: Vec3 = [0, pose.threads[5], 0]
      const s6: Vec3 = [0, -pose.threads[6], 0]
      const s7: Vec3 = [0, pose.threads[7], 0]
      const s8: Vec3 = [0, -pose.threads[8], 0]
      const s9: Vec3 = [0, 0, 0]

      contacts.push({ id: 'S3–koło 3', slip: slip(disk(3, pose.phi3, r.r3, 1), s3) })
      contacts.push({ id: 'S3–koło 4', slip: slip(disk(4, pose.phi4, r.R4, 1), s3) })
      contacts.push({ id: 'S4–koło 4', slip: slip(disk(4, pose.phi4, r.r4, -1), s4) })
      contacts.push({ id: 'S4–klocek 5', slip: slip([0, pose.s5, 0], s4) })
      contacts.push({ id: 'S5–koło 4', slip: slip(disk(4, pose.phi4, r.R4, -1), s5) })
      contacts.push({ id: 'S5–koło 6', slip: slip(disk(6, pose.phi6, r.R6, 1), s5) })
      contacts.push({ id: 'S6–koło 6', slip: slip(disk(6, pose.phi6, r.r6, -1), s6) })
      contacts.push({ id: 'S6–koło 7', slip: slip(disk(7, pose.phi7, r.R7, 1), s6) })
      contacts.push({ id: 'S7–koło 7', slip: slip(disk(7, pose.phi7, r.r7, -1), s7) })
      contacts.push({ id: 'S7–klocek 8', slip: slip([0, pose.s8, 0], s7) })
      contacts.push({ id: 'S8–koło 7', slip: slip(disk(7, pose.phi7, r.r7, 1), s8) })
      contacts.push({ id: 'S8–jojo 9', slip: slip(disk(9, pose.phi9, r.r9, -1), s8) })
      contacts.push({ id: 'S9–jojo 9', slip: slip(disk(9, pose.phi9, r.r9, 1), s9) })
      contacts.push({ id: 'S9–sufit', slip: speed(s9) })

      const v1: Vec3 = [down[0], down[1], 0]
      contacts.push({ id: 'S1–klocek 1', slip: slip(v1, v2) })

      for (const contact of contacts) {
        expect(contact.slip, contact.id).toBeLessThan(1e-9)
      }
    })
  }

  it('w całym zakresie [s_min, s_max] nie ma kolizji, a nici zostają styczne', () => {
    const params = DEFAULT_DYNAMICS_PARAMS
    const range = travelRange(params)
    expect(range.max).toBeGreaterThanOrEqual(0.25)
    expect(range.min).toBeLessThanOrEqual(-0.25)

    const samples = 41
    for (let i = 0; i < samples; i += 1) {
      const s = range.min + ((range.max - range.min) * i) / (samples - 1)
      expect(layoutIsSafe(params, s), `s=${s}`).toBe(true)
      const layout = computeDynamicsLayout(params, { s })
      for (let id = 3; id <= 9; id += 1) {
        const item = thread(layout, id)
        expect(Math.abs(item.to[0] - item.from[0]), `S${id} pion`).toBeLessThan(1e-6)
      }
      const s2 = thread(layout, 2)
      const dx = s2.to[0] - s2.from[0]
      const dy = s2.to[1] - s2.from[1]
      expect(Math.abs(dx * layout.incline.up[1] - dy * layout.incline.up[0])).toBeLessThan(1e-6)
    }

    expect(layoutIsSafe(params, range.min - 0.02)).toBe(false)
    expect(layoutIsSafe(params, range.max + 0.02)).toBe(false)
  })

  it('dla każdej nici S1–S8 znacznik przesuwa się z nicią i odwraca kierunek dla s < 0', () => {
    const params = DEFAULT_DYNAMICS_PARAMS
    const rest = computeDynamicsLayout(params)
    const ds = 0.08
    for (const sign of [1, -1] as const) {
      const moved = computeDynamicsLayout(params, { s: sign * ds })
      for (let id = 1; id <= 8; id += 1) {
        const restThread = thread(rest, id)
        const movedThread = thread(moved, id)
        const motion = threadMarkerMotion(id, moved.pose, moved.incline.down)
        const before = markerOnThread(restThread.from, restThread.to, restThread.from, restThread.to, [0, 0, 0])
        const after = markerOnThread(restThread.from, restThread.to, movedThread.from, movedThread.to, motion)
        const delta: Vec3 = [after[0] - before[0], after[1] - before[1], after[2] - before[2]]
        const expected = Math.hypot(motion[0], motion[1], motion[2])
        expect(expected, `S${id} ruch nici`).toBeGreaterThan(1e-4)
        expect(speed(delta), `S${id} przesuw znacznika`).toBeGreaterThan(expected * 0.45)
        if (id >= 3) expect(speed(delta), `S${id} przesuw znacznika`).toBeCloseTo(expected, 3)
        const reverse = computeDynamicsLayout(params, { s: -sign * ds })
        const reverseMotion = threadMarkerMotion(id, reverse.pose, reverse.incline.down)
        expect(motion[0] * reverseMotion[0] + motion[1] * reverseMotion[1], `S${id} zwrot`).toBeLessThan(0)
      }
    }
    const still = threadMarkerMotion(9, oneDofKinematics(0.08, visualRadii(params)), rest.incline.down)
    expect(speed(still)).toBe(0)
  })

  it('przesunięcie wzoru dwukolorowej nici zgadza się ze znakiem ruchu i jest antysymetryczne', () => {
    const params = DEFAULT_DYNAMICS_PARAMS
    const rest = computeDynamicsLayout(params)
    const ds = 0.08
    for (const sign of [1, -1] as const) {
      const moved = computeDynamicsLayout(params, { s: sign * ds })
      const reverse = computeDynamicsLayout(params, { s: -sign * ds })
      for (let id = 1; id <= 8; id += 1) {
        const restThread = thread(rest, id)
        const shift = threadPatternShift(id, moved.pose, moved.incline.down, restThread.from, restThread.to)
        const reverseShift = threadPatternShift(id, reverse.pose, reverse.incline.down, restThread.from, restThread.to)
        const travel = Math.abs(moved.pose.threads[id] ?? 0)
        expect(Math.abs(shift), `S${id} wzór`).toBeGreaterThan(1e-4)
        expect(Math.abs(shift), `S${id} metry`).toBeCloseTo(travel, 6)
        expect(shift * reverseShift, `S${id} antysymetria`).toBeLessThan(0)
        expect(shift + reverseShift, `S${id} suma`).toBeCloseTo(0, 9)
      }
    }
    const still = threadPatternShift(9, oneDofKinematics(0.08, visualRadii(params)), rest.incline.down, thread(rest, 9).from, thread(rest, 9).to)
    expect(still).toBe(0)
    const stillNeg = threadPatternShift(9, oneDofKinematics(-0.08, visualRadii(params)), rest.incline.down, thread(rest, 9).from, thread(rest, 9).to)
    expect(stillNeg).toBe(0)
  })

  it('jojo 9 obraca się bez poślizgu po nieruchomej S9, a klocek 1 jedzie dokładnie o s', () => {
    const params = DEFAULT_DYNAMICS_PARAMS
    const rest = computeDynamicsLayout(params)
    const moved = computeDynamicsLayout(params, { s: 0.06 })
    const down = rest.incline.down
    const ds1: Vec3 = [
      moved.bodies[1].position[0] - rest.bodies[1].position[0],
      moved.bodies[1].position[1] - rest.bodies[1].position[1],
      moved.bodies[1].position[2] - rest.bodies[1].position[2],
    ]
    expect(ds1[0]).toBeCloseTo(0.06 * down[0], 8)
    expect(ds1[1]).toBeCloseTo(0.06 * down[1], 8)
    expect(moved.bodies[9].rotationZ).toBeCloseTo(moved.pose.phi9, 12)
    expect(Math.abs(moved.pose.phi9)).toBeGreaterThan(0.01)
    expect(moved.bodies[9].position[1]).toBeLessThan(rest.bodies[9].position[1])
    expect(moved.pose.threads[9]).toBe(0)
  })
})
