// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { add, length, scale, type Vec3 } from '../lib/vec'
import { electricFieldAt, MIN_R, type PointCharge } from './coulomb'

export type FieldLine = {
  points: Vec3[]
  fromPositive: boolean
}

const STEP = 0.09
const MAX_STEPS = 220
const BOUND = 5.4
const SEED_R = 0.22

function normalizeSafe(v: Vec3): Vec3 | null {
  const n = length(v)
  if (n < 1e-18) return null
  return scale(v, 1 / n)
}

function rk4Direction(charges: PointCharge[], point: Vec3, sign: 1 | -1): Vec3 | null {
  const e1 = electricFieldAt(charges, point)
  const d1 = normalizeSafe(e1)
  if (!d1) return null
  const p2 = add(point, scale(d1, (sign * STEP) / 2))
  const d2 = normalizeSafe(electricFieldAt(charges, p2)) ?? d1
  const p3 = add(point, scale(d2, (sign * STEP) / 2))
  const d3 = normalizeSafe(electricFieldAt(charges, p3)) ?? d2
  const p4 = add(point, scale(d3, sign * STEP))
  const d4 = normalizeSafe(electricFieldAt(charges, p4)) ?? d3
  const avg: Vec3 = [
    (d1[0] + 2 * d2[0] + 2 * d3[0] + d4[0]) / 6,
    (d1[1] + 2 * d2[1] + 2 * d3[1] + d4[1]) / 6,
    (d1[2] + 2 * d2[2] + 2 * d3[2] + d4[2]) / 6,
  ]
  return normalizeSafe(avg)
}

function hitCharge(charges: PointCharge[], point: Vec3, skipId: string | undefined, wantNegative: boolean): boolean {
  for (const charge of charges) {
    if (charge.id === skipId) continue
    if (wantNegative && charge.q >= 0) continue
    if (!wantNegative && charge.q <= 0) continue
    if (length([point[0] - charge.position[0], point[1] - charge.position[1], point[2] - charge.position[2]]) <= MIN_R + 0.06) {
      return true
    }
  }
  return false
}

export function traceFieldLine(
  charges: PointCharge[],
  start: Vec3,
  sign: 1 | -1,
  seedId?: string,
): Vec3[] {
  const points: Vec3[] = [start]
  let current = start
  for (let i = 0; i < MAX_STEPS; i += 1) {
    const dir = rk4Direction(charges, current, sign)
    if (!dir) break
    current = add(current, scale(dir, sign * STEP))
    if (Math.abs(current[0]) > BOUND || Math.abs(current[1]) > BOUND || Math.abs(current[2]) > BOUND) {
      points.push(current)
      break
    }
    points.push(current)
    if (sign === 1 && hitCharge(charges, current, seedId, true)) break
    if (sign === -1 && hitCharge(charges, current, seedId, false)) break
  }
  return points
}

/** Równomierne kierunki na sferze (siatka Fibonacciego). */
export function sphereSeeds(count: number): Vec3[] {
  const n = Math.max(1, Math.floor(count))
  const out: Vec3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i += 1) {
    const y = 1 - (i / Math.max(n - 1, 1)) * 2
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i
    out.push([Math.cos(theta) * radius, y, Math.sin(theta) * radius])
  }
  return out
}

export function seedCountForCharge(q: number, totalAbs: number): number {
  const weight = Math.abs(q) / Math.max(totalAbs, 1e-18)
  return Math.max(8, Math.min(18, Math.round(10 + 10 * weight)))
}

export function buildFieldLines(charges: PointCharge[]): FieldLine[] {
  const positives = charges.filter((c) => c.q > 0)
  const negatives = charges.filter((c) => c.q < 0)
  const totalAbs = charges.reduce((s, c) => s + Math.abs(c.q), 0)
  const lines: FieldLine[] = []

  for (const charge of positives) {
    const seeds = sphereSeeds(seedCountForCharge(charge.q, totalAbs))
    for (const dir of seeds) {
      const start: Vec3 = [
        charge.position[0] + dir[0] * SEED_R,
        charge.position[1] + dir[1] * SEED_R,
        charge.position[2] + dir[2] * SEED_R,
      ]
      const points = traceFieldLine(charges, start, 1, charge.id)
      if (points.length >= 3) lines.push({ points, fromPositive: true })
    }
  }

  if (positives.length === 0) {
    for (const charge of negatives) {
      const seeds = sphereSeeds(seedCountForCharge(charge.q, totalAbs))
      for (const dir of seeds) {
        const start: Vec3 = [
          charge.position[0] + dir[0] * SEED_R,
          charge.position[1] + dir[1] * SEED_R,
          charge.position[2] + dir[2] * SEED_R,
        ]
        const points = traceFieldLine(charges, start, -1, charge.id)
        if (points.length >= 3) lines.push({ points, fromPositive: false })
      }
    }
  }

  return lines
}

export function arrowSites(points: Vec3[], every = 10): { position: Vec3; direction: Vec3 }[] {
  const sites: { position: Vec3; direction: Vec3 }[] = []
  for (let i = every; i < points.length - 1; i += every) {
    const a = points[i]
    const b = points[Math.min(i + 1, points.length - 1)]
    const direction = normalizeSafe([b[0] - a[0], b[1] - a[1], b[2] - a[2]])
    if (!direction) continue
    sites.push({ position: a, direction })
  }
  return sites
}
