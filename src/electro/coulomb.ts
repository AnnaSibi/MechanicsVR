// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { add, length, scale, sub, type Vec3 } from '../lib/vec'

/** Stała Coulomba, N·m²/C². */
export const K_COULOMB = 8.98755e9

/** 1 jednostka sceny = 1 m. */
export const SCENE_METERS = 1

/** Ochrona przed osobliwością r → 0 (metry). */
export const MIN_R = 0.08

export const MICRO = 1e-6

export const MIN_CHARGES = 1
export const MAX_CHARGES = 6

export const Q_MIN_MICRO = -5
export const Q_MAX_MICRO = 5

export type PointCharge = {
  id: string
  /** Ładunek w kulombach. */
  q: number
  position: Vec3
}

export type PairInteraction = {
  r: number
  rSafe: number
  forceOnA: Vec3
  forceOnB: Vec3
  magnitude: number
  kind: 'attract' | 'repel' | 'none'
}

export function microToCoulomb(qMicro: number): number {
  return qMicro * MICRO
}

export function coulombToMicro(q: number): number {
  return q / MICRO
}

export function clampChargeMicro(qMicro: number): number {
  if (!Number.isFinite(qMicro)) return 1
  return Math.min(Q_MAX_MICRO, Math.max(Q_MIN_MICRO, qMicro))
}

export function softenedRadius(r: number, minR = MIN_R): number {
  if (!Number.isFinite(r) || r < 0) return minR
  return Math.max(r, minR)
}

function separation(from: Vec3, to: Vec3): { delta: Vec3; r: number; rSafe: number } {
  const delta = sub(to, from)
  const r = length(delta)
  return { delta, r, rSafe: softenedRadius(r) }
}

/**
 * Siła działająca na `target` ze strony `source`.
 * F = k q₁ q₂ / r² · r̂, gdzie r̂ wskazuje od źródła do celu.
 * Przy q₁q₂ > 0 siła odpycha, przy q₁q₂ < 0 przyciąga.
 */
export function coulombForceOn(target: PointCharge, source: PointCharge): Vec3 {
  const { delta, rSafe } = separation(source.position, target.position)
  if (rSafe < 1e-12) return [0, 0, 0]
  const dir = fallbackDir(delta)
  const mag = (K_COULOMB * target.q * source.q) / (rSafe * rSafe)
  return scale(dir, mag)
}

function fallbackDir(delta: Vec3): Vec3 {
  const n = length(delta)
  if (n > 1e-12) return scale(delta, 1 / n)
  return [1, 0, 0]
}

export function coulombMagnitude(q1: number, q2: number, r: number): number {
  const rSafe = softenedRadius(r)
  return (K_COULOMB * Math.abs(q1 * q2)) / (rSafe * rSafe)
}

export function pairInteraction(a: PointCharge, b: PointCharge): PairInteraction {
  const r = length(sub(a.position, b.position))
  const rSafe = softenedRadius(r)
  const forceOnA = coulombForceOn(a, b)
  const forceOnB = coulombForceOn(b, a)
  const product = a.q * b.q
  const kind: PairInteraction['kind'] = product > 0 ? 'repel' : product < 0 ? 'attract' : 'none'
  return {
    r,
    rSafe,
    forceOnA,
    forceOnB,
    magnitude: coulombMagnitude(a.q, b.q, r),
    kind,
  }
}

export function netForceOn(target: PointCharge, charges: PointCharge[]): Vec3 {
  let force: Vec3 = [0, 0, 0]
  for (const source of charges) {
    if (source.id === target.id) continue
    force = add(force, coulombForceOn(target, source))
  }
  return force
}

export function netForces(charges: PointCharge[]): Record<string, Vec3> {
  const out: Record<string, Vec3> = {}
  for (const charge of charges) out[charge.id] = netForceOn(charge, charges)
  return out
}

/** Natężenie pola E(r) od układu ładunków. Ładunek próbny nie wchodzi do źródła. */
export function electricFieldAt(charges: PointCharge[], point: Vec3, excludeId?: string): Vec3 {
  let field: Vec3 = [0, 0, 0]
  for (const source of charges) {
    if (excludeId && source.id === excludeId) continue
    const { delta, rSafe } = separation(source.position, point)
    const dir = fallbackDir(delta)
    const mag = (K_COULOMB * source.q) / (rSafe * rSafe)
    field = add(field, scale(dir, mag))
  }
  return field
}

export function forceOnProbe(qProbe: number, field: Vec3): Vec3 {
  return scale(field, qProbe)
}

export function interactionLabel(kind: PairInteraction['kind']): string {
  if (kind === 'attract') return 'przyciąganie'
  if (kind === 'repel') return 'odpychanie'
  return 'brak oddziaływania'
}

const SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']

export function chargeLabel(index: number): string {
  const digits = String(index)
    .split('')
    .map((d) => SUB[Number(d)] ?? d)
    .join('')
  return `q${digits}`
}

export function formatSi(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return `— ${unit}`
  const abs = Math.abs(value)
  if (abs === 0) return `0 ${unit}`
  if (abs >= 0.01 && abs < 1000) {
    const rounded = Number(value.toFixed(digits))
    return `${rounded} ${unit}`
  }
  return `${value.toExponential(digits)} ${unit}`
}

/** Długość strzałki w scenie: logarytm, żeby wektory przy ładunku nie zasłaniały widoku. */
export function visualArrowLength(magnitude: number, ref: number, minLen = 0.28, maxLen = 1.55): number {
  if (!Number.isFinite(magnitude) || magnitude <= 0) return 0
  const safeRef = Math.max(ref, 1e-18)
  const t = Math.log10(1 + magnitude / safeRef)
  const len = minLen + (maxLen - minLen) * Math.min(1, t / 2.2)
  return Math.min(maxLen, Math.max(minLen, len))
}

/** Dydaktyczna długość wektora siły: zawsze czytelna, skalowana względem największej siły na scenie. */
export function forceArrowLength(magnitude: number, ref: number): number {
  if (!Number.isFinite(magnitude) || magnitude <= 0) return 0
  const ratio = Math.min(1, magnitude / Math.max(ref, 1e-18))
  return 0.72 + 0.78 * Math.sqrt(ratio)
}

export function fieldColor(magnitude: number, ref: number): string {
  const t = Math.min(1, Math.log10(1 + Math.max(0, magnitude) / Math.max(ref, 1e-18)) / 2.4)
  const r = Math.round(80 + 175 * t)
  const g = Math.round(210 - 70 * t)
  const b = Math.round(255 - 160 * t)
  return `rgb(${r}, ${g}, ${b})`
}

export function clampToLab(p: Vec3, bound = 4.2): Vec3 {
  return [
    Math.min(bound, Math.max(-bound, p[0])),
    Math.min(bound, Math.max(-bound, p[1])),
    Math.min(bound, Math.max(-bound, p[2])),
  ]
}
