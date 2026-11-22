import type { VectorSpec } from '../curriculum/types'
import type { Vec3 } from '../lib/vec'

/** Gruby, prawie niewidoczny walec trafień wzdłuż trzonu. */
export const SHAFT_HIT_RADIUS = 0.34

/** Promień kulki na grocie (scale / tip / orbit oraz grabAnchor tip). */
export const TIP_HIT_RADIUS = 0.28
export const TIP_HIT_RADIUS_HOT = 0.3

/** Wysunięcie uchwytu przed wektor tła, w stronę obserwatora (+Z). */
export const TIP_Z_BIAS = 0.01

/** Poniżej tej długości grot znika. Uchwyt skalowania zostaje. */
export const ZERO_LEN = 0.08
export const ZERO_HANDLE_RADIUS = 0.24

/** Wyżej niż złota kula początku układu (renderOrder 0). */
export const ZERO_HANDLE_ORDER = 8

type GrabSpec = Pick<VectorSpec, 'constraint' | 'grabAnchor' | 'pick'>

export function isGrabbable(spec: Pick<VectorSpec, 'constraint'>): boolean {
  return Boolean(spec.constraint && spec.constraint !== 'none')
}

/** Grot: skalowanie, obrót grota, długość swobodna albo chwyt za koniec. */
export function isTipGrab(spec: Pick<VectorSpec, 'constraint' | 'grabAnchor'>): boolean {
  return (
    spec.constraint === 'scale' ||
    spec.constraint === 'tip' ||
    spec.constraint === 'orbit' ||
    spec.grabAnchor === 'tip'
  )
}

/**
 * Promień na widocznym trzonie i grocie.
 * `pick: false` gasi kliknięcie. Brak tego pola zostawia klik (cel „dotknij wektor”).
 */
export function vectorMeshRaycast(spec: Pick<VectorSpec, 'pick'>): boolean {
  return spec.pick !== false
}

/**
 * Gruby walec o promieniu 0.34 tylko przy chwycie albo jawnym `pick: true`.
 * Wektor tła (bez więzu i bez `pick: true`) nie zasłania sąsiada tym walcem.
 */
export function showFatHitCylinder(spec: GrabSpec): boolean {
  if (spec.pick === true) return true
  return isGrabbable(spec) && spec.pick !== false
}

export function grabHandlePoint(
  spec: Pick<VectorSpec, 'constraint' | 'grabAnchor'>,
  from: Vec3,
  to: Vec3,
  shaftCenter: Vec3,
  tailAim: boolean,
  mid: Vec3,
): Vec3 {
  if (spec.constraint === 'spin' || spec.constraint === 'pivot') return shaftCenter
  if (isTipGrab(spec)) return [to[0], to[1], to[2] + TIP_Z_BIAS]
  if (tailAim) return from
  return mid
}

/** Przy przejściu λ przez zero zostaje kulka na końcu, nie pod początkiem układu. */
export function showZeroTipHandle(spec: GrabSpec, length: number): boolean {
  return isGrabbable(spec) && isTipGrab(spec) && length < ZERO_LEN
}
