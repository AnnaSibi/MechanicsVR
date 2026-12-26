// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { oneDofKinematics, type OneDofPose } from './dynamicsKinematics'
import type { DynamicsParams } from './dynamicsSystem'

export type Vec3 = [number, number, number]

export type VisualRadii = {
  r2: number
  r3: number
  R3: number
  r4: number
  R4: number
  r6: number
  R6: number
  r7: number
  R7: number
  r8: number
  R8: number
  r10: number
}

export type ThreadGeom = {
  id: number
  from: Vec3
  to: Vec3
  bodies: number[]
}

export type BodyPose = {
  id: number
  position: Vec3
  radius?: number
  inner?: number
  /** Obrót wokół Z w konwencji Three.js. */
  rotationZ: number
}

export type InclineGeom = {
  origin: Vec3
  alpha: number
  up: Vec3
  down: Vec3
  normal: Vec3
  length: number
  thickness: number
}

export type DynamicsLayout = {
  radii: VisualRadii
  incline: InclineGeom
  bodies: Record<number, BodyPose>
  threads: ThreadGeom[]
  ceiling: { position: Vec3; size: Vec3 }
  axles: { id: number; position: Vec3 }[]
  zLarge: number
  zSmall: number
  zIncline: number
  pose: OneDofPose
}

export type LayoutMotion = {
  /** Współrzędna uogólniona: przesunięcie klocka 1 w dół równi. */
  s: number
}

export type TravelRange = {
  min: number
  max: number
}

const Z_LARGE = 0
const Z_SMALL = 0.1
const Z_INCLINE = 0.04
const X4 = 0.42
const Y_SHIFT = 1.42
const INCLINE_ORIGIN: Vec3 = [2.42, -0.38 + Y_SHIFT, Z_INCLINE]
const INCLINE_LENGTH = 1.52
const INCLINE_THICKNESS = 0.07
const BLOCK1_HALF_ALONG = 0.16
const MASS_HALF = { w: 0.13, h: 0.16 }
const GAP_34 = 0.5
const GAP_67 = 0.52
const GAP_78 = 0.5
const CYLINDER_ALONG = 1.02
const BLOCK_GAP = 0.42

export const THREAD_BODIES: Record<number, number[]> = {
  1: [1, 2],
  2: [2, 3],
  3: [3, 4],
  4: [4, 5],
  5: [4, 6],
  6: [6, 7],
  7: [7, 8],
  8: [7, 8],
  9: [8, 9],
  10: [8, 10],
  11: [10],
}

function hypot2(x: number, y: number): number {
  return Math.hypot(x, y)
}

/**
 * Promienie wizualne. Domyślne R7+r7 ≠ 2 R8, więc tarcze 7 i 8 są lekko
 * skorygowane: S7 i S8 zostają jednocześnie pionowe i styczne, a jojo jest
 * na tyle szerokie, że S11 mija prawą krawędź bloku 7.
 */
export function visualRadii(p: DynamicsParams): VisualRadii {
  const compatible = Math.abs(p.R7 + p.r7 - 2 * p.R8) < 1e-12
  const R8 = compatible ? p.R8 : 0.20
  const R7 = compatible ? p.R7 : 0.26
  const r7 = compatible ? p.r7 : 2 * R8 - R7
  const r8 = Math.min(Math.max(p.r8, 0.11), R8 * 0.7)
  const r10 = Math.max(p.r10, R7 - 0.5 * (R8 + r8) + 0.09)
  return {
    r2: p.r2,
    r3: p.r3,
    R3: p.R3,
    r4: p.r4,
    R4: p.R4,
    r6: p.r6,
    R6: p.R6,
    r7,
    R7,
    r8,
    R8,
    r10,
  }
}

export function inclineBasis(alpha: number): { up: Vec3; down: Vec3; normal: Vec3 } {
  const c = Math.cos(alpha)
  const s = Math.sin(alpha)
  return {
    up: [-c, s, 0],
    down: [c, -s, 0],
    normal: [s, c, 0],
  }
}

export function pointLineDistance(point: Vec3, a: Vec3, b: Vec3): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = hypot2(dx, dy)
  if (len < 1e-15) return hypot2(point[0] - a[0], point[1] - a[1])
  return Math.abs((point[0] - a[0]) * dy - (point[1] - a[1]) * dx) / len
}

export function segmentDirection(from: Vec3, to: Vec3): Vec3 {
  const d: Vec3 = [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
  const len = Math.hypot(d[0], d[1], d[2]) || 1
  return [d[0] / len, d[1] / len, d[2] / len]
}

function computeRawLayout(params: DynamicsParams, motion?: LayoutMotion): DynamicsLayout {
  const radii = visualRadii(params)
  const { up, down, normal } = inclineBasis(params.alpha)
  const pose = oneDofKinematics(motion?.s ?? 0, radii)
  const shift1 = pose.s1
  const shift5 = pose.s5
  const shift7 = pose.s7
  const shift9 = pose.s9
  const shift10 = pose.s10

  const x4 = X4
  const x3 = x4 + radii.R4 - radii.r3
  const x5 = x4 - radii.r4
  const x6 = x4 - radii.R4 - radii.R6
  const x7 = x6 - radii.r6 - radii.r7
  const x8 = x7 - radii.R7 + radii.R8
  const x9 = x8 - radii.r8
  const x10 = x8 + radii.r8 + radii.r10
  const xCeiling = x10 + radii.r10

  const s2Point: Vec3 = [
    INCLINE_ORIGIN[0] + 2 * radii.r2 * normal[0],
    INCLINE_ORIGIN[1] + 2 * radii.r2 * normal[1],
    Z_LARGE,
  ]
  const t3 = (x3 - s2Point[0] + radii.R3 * normal[0]) / up[0]
  const y3 = s2Point[1] + t3 * up[1] - radii.R3 * normal[1]
  const y4 = y3 - (radii.R3 + radii.R4 + GAP_34)
  const y6 = y3
  const y7 = y6 - (radii.R6 + radii.R7 + GAP_67) - shift7
  const y8 = y7 + shift7 - (radii.R7 + radii.R8 + GAP_78)
  const y5 = y4 - radii.R4 - 0.42 - MASS_HALF.h + shift5
  const y9 = y8 - radii.R8 - 0.2 - MASS_HALF.h + shift9
  const y10 = y8 - radii.R8 - 0.58 - radii.r10 - shift10
  const yCeiling = y8 + radii.R8 + 0.34

  const cylAlong = CYLINDER_ALONG - shift1
  const blockAlong = cylAlong - (radii.r2 + BLOCK1_HALF_ALONG + BLOCK_GAP)
  const cylCenter: Vec3 = [
    INCLINE_ORIGIN[0] + cylAlong * up[0] + radii.r2 * normal[0],
    INCLINE_ORIGIN[1] + cylAlong * up[1] + radii.r2 * normal[1],
    Z_INCLINE,
  ]
  const blockCenter: Vec3 = [
    INCLINE_ORIGIN[0] + blockAlong * up[0] + radii.r2 * normal[0],
    INCLINE_ORIGIN[1] + blockAlong * up[1] + radii.r2 * normal[1],
    Z_INCLINE,
  ]
  const s2Depart: Vec3 = [
    cylCenter[0] + radii.r2 * normal[0],
    cylCenter[1] + radii.r2 * normal[1],
    Z_INCLINE,
  ]
  const s2Tangent: Vec3 = [x3 + radii.R3 * normal[0], y3 + radii.R3 * normal[1], Z_LARGE]
  const s1From: Vec3 = [
    blockCenter[0] + BLOCK1_HALF_ALONG * up[0],
    blockCenter[1] + BLOCK1_HALF_ALONG * up[1],
    Z_INCLINE,
  ]

  const bodies: Record<number, BodyPose> = {
    1: { id: 1, position: blockCenter, rotationZ: -params.alpha },
    2: { id: 2, position: cylCenter, radius: radii.r2, rotationZ: pose.phi2 },
    3: { id: 3, position: [x3, y3, Z_LARGE], radius: radii.R3, inner: radii.r3, rotationZ: pose.phi3 },
    4: { id: 4, position: [x4, y4, Z_LARGE], radius: radii.R4, inner: radii.r4, rotationZ: pose.phi4 },
    5: { id: 5, position: [x5, y5, Z_SMALL], rotationZ: 0 },
    6: { id: 6, position: [x6, y6, Z_LARGE], radius: radii.R6, inner: radii.r6, rotationZ: pose.phi6 },
    7: { id: 7, position: [x7, y7, Z_LARGE], radius: radii.R7, inner: radii.r7, rotationZ: pose.phi7 },
    8: { id: 8, position: [x8, y8, Z_LARGE], radius: radii.R8, inner: radii.r8, rotationZ: pose.phi8 },
    9: { id: 9, position: [x9, y9, Z_SMALL], rotationZ: 0 },
    10: { id: 10, position: [x10, y10, Z_SMALL], radius: radii.r10, rotationZ: pose.phi10 },
  }

  const threads: ThreadGeom[] = [
    { id: 1, from: s1From, to: cylCenter, bodies: THREAD_BODIES[1] },
    { id: 2, from: s2Depart, to: s2Tangent, bodies: THREAD_BODIES[2] },
    { id: 3, from: [x3 + radii.r3, y3, Z_SMALL], to: [x4 + radii.R4, y4, Z_LARGE], bodies: THREAD_BODIES[3] },
    { id: 4, from: [x4 - radii.r4, y4, Z_SMALL], to: [x5, y5 + MASS_HALF.h, Z_SMALL], bodies: THREAD_BODIES[4] },
    { id: 5, from: [x4 - radii.R4, y4, Z_LARGE], to: [x6 + radii.R6, y6, Z_LARGE], bodies: THREAD_BODIES[5] },
    { id: 6, from: [x6 - radii.r6, y6, Z_SMALL], to: [x7 + radii.r7, y7, Z_SMALL], bodies: THREAD_BODIES[6] },
    { id: 7, from: [x7 - radii.R7, y7, Z_LARGE], to: [x8 - radii.R8, y8, Z_LARGE], bodies: THREAD_BODIES[7] },
    { id: 8, from: [x7 + radii.r7, y7, Z_SMALL], to: [x8 + radii.R8, y8, Z_LARGE], bodies: THREAD_BODIES[8] },
    { id: 9, from: [x8 - radii.r8, y8, Z_SMALL], to: [x9, y9 + MASS_HALF.h, Z_SMALL], bodies: THREAD_BODIES[9] },
    { id: 10, from: [x8 + radii.r8, y8, Z_SMALL], to: [x10 - radii.r10, y10, Z_SMALL], bodies: THREAD_BODIES[10] },
    { id: 11, from: [x10 + radii.r10, y10, Z_SMALL], to: [xCeiling, yCeiling, Z_SMALL], bodies: THREAD_BODIES[11] },
  ]

  return {
    radii,
    incline: {
      origin: INCLINE_ORIGIN,
      alpha: params.alpha,
      up,
      down,
      normal,
      length: INCLINE_LENGTH,
      thickness: INCLINE_THICKNESS,
    },
    bodies,
    threads,
    ceiling: { position: [xCeiling, yCeiling, Z_SMALL], size: [0.18, 0.045, 0.14] },
    axles: [3, 4, 6, 8].map((id) => ({ id, position: bodies[id].position })),
    zLarge: Z_LARGE,
    zSmall: Z_SMALL,
    zIncline: Z_INCLINE,
    pose,
  }
}

export function computeDynamicsLayout(params: DynamicsParams, motion?: LayoutMotion): DynamicsLayout {
  const rest = computeRawLayout(params)
  const bounds = layoutBounds(rest)
  const dx = -0.5 * (bounds.minX + bounds.maxX)
  const dy = 0.72 - 0.5 * (bounds.minY + bounds.maxY)
  const layout = motion ? computeRawLayout(params, motion) : rest
  return shiftLayout(layout, dx, dy)
}

function translatePoint(point: Vec3, dx: number, dy: number): Vec3 {
  return [point[0] + dx, point[1] + dy, point[2]]
}

function shiftLayout(layout: DynamicsLayout, dx: number, dy: number): DynamicsLayout {
  const bodies = Object.fromEntries(
    Object.entries(layout.bodies).map(([id, body]) => [id, { ...body, position: translatePoint(body.position, dx, dy) }]),
  ) as Record<number, BodyPose>
  return {
    ...layout,
    incline: { ...layout.incline, origin: translatePoint(layout.incline.origin, dx, dy) },
    bodies,
    threads: layout.threads.map((thread) => ({
      ...thread,
      from: translatePoint(thread.from, dx, dy),
      to: translatePoint(thread.to, dx, dy),
    })),
    ceiling: { ...layout.ceiling, position: translatePoint(layout.ceiling.position, dx, dy) },
    axles: layout.axles.map((axle) => ({ ...axle, position: translatePoint(axle.position, dx, dy) })),
    pose: layout.pose,
  }
}

function alongCoord(point: Vec3, layout: DynamicsLayout): number {
  const o = layout.incline.origin
  const up = layout.incline.up
  return (point[0] - o[0]) * up[0] + (point[1] - o[1]) * up[1]
}

function circlesOverlap(a: Vec3, ra: number, b: Vec3, rb: number, gap = 0.012): boolean {
  return hypot2(a[0] - b[0], a[1] - b[1]) < ra + rb + gap
}

function boxHitsCircle(box: Vec3, halfW: number, halfH: number, circle: Vec3, radius: number, gap = 0.012): boolean {
  const dx = Math.max(Math.abs(box[0] - circle[0]) - halfW, 0)
  const dy = Math.max(Math.abs(box[1] - circle[1]) - halfH, 0)
  return hypot2(dx, dy) < radius + gap
}

function layoutFits(layout: DynamicsLayout): boolean {
  const r = layout.radii
  const margin = 0.02
  const blockAlong = alongCoord(layout.bodies[1].position, layout)
  const cylAlong = alongCoord(layout.bodies[2].position, layout)
  if (blockAlong - BLOCK1_HALF_ALONG < margin) return false
  if (blockAlong + BLOCK1_HALF_ALONG > layout.incline.length - margin) return false
  if (cylAlong - r.r2 < margin) return false
  if (cylAlong + r.r2 > layout.incline.length - margin) return false

  const disks: { id: number; radius: number }[] = [
    { id: 2, radius: r.r2 },
    { id: 3, radius: r.R3 },
    { id: 4, radius: r.R4 },
    { id: 6, radius: r.R6 },
    { id: 7, radius: r.R7 },
    { id: 8, radius: r.R8 },
    { id: 10, radius: r.r10 },
  ]
  for (let i = 0; i < disks.length; i += 1) {
    for (let j = i + 1; j < disks.length; j += 1) {
      const a = disks[i]
      const b = disks[j]
      if (circlesOverlap(layout.bodies[a.id].position, a.radius, layout.bodies[b.id].position, b.radius)) return false
    }
  }

  const mass = massSize()
  if (boxHitsCircle(layout.bodies[5].position, mass[0] / 2, mass[1] / 2, layout.bodies[4].position, r.R4)) return false
  if (boxHitsCircle(layout.bodies[9].position, mass[0] / 2, mass[1] / 2, layout.bodies[8].position, r.R8)) return false
  if (boxHitsCircle(layout.bodies[5].position, mass[0] / 2, mass[1] / 2, layout.bodies[3].position, r.R3)) return false
  if (boxHitsCircle(layout.bodies[9].position, mass[0] / 2, mass[1] / 2, layout.bodies[7].position, r.R7)) return false
  if (boxHitsCircle(layout.bodies[9].position, mass[0] / 2, mass[1] / 2, layout.bodies[10].position, r.r10)) return false

  const ceiling = layout.ceiling
  if (layout.bodies[10].position[1] + r.r10 > ceiling.position[1] - ceiling.size[1] / 2 - 0.02) return false
  if (layout.bodies[8].position[1] + r.R8 > ceiling.position[1] - ceiling.size[1] / 2 - 0.04) return false

  for (const thread of layout.threads) {
    const len = Math.hypot(
      thread.to[0] - thread.from[0],
      thread.to[1] - thread.from[1],
      thread.to[2] - thread.from[2],
    )
    if (len < 0.04) return false
  }
  return true
}

function searchLimit(params: DynamicsParams, direction: 1 | -1): number {
  let lo = 0
  let hi = direction * 0.02
  for (let i = 0; i < 18; i += 1) {
    const layout = computeDynamicsLayout(params, { s: hi })
    if (!layoutFits(layout)) break
    lo = hi
    hi += direction * 0.02
  }
  if (layoutFits(computeDynamicsLayout(params, { s: hi }))) return hi
  for (let i = 0; i < 28; i += 1) {
    const mid = 0.5 * (lo + hi)
    if (layoutFits(computeDynamicsLayout(params, { s: mid }))) lo = mid
    else hi = mid
  }
  return lo
}

export function travelRange(params: DynamicsParams): TravelRange {
  const min = searchLimit(params, -1)
  const max = searchLimit(params, 1)
  const pad = 0.002
  return {
    min: Math.min(0, min + pad),
    max: Math.max(0, max - pad),
  }
}

export function layoutIsSafe(params: DynamicsParams, s: number): boolean {
  return layoutFits(computeDynamicsLayout(params, { s }))
}

export function block1Size(radii: VisualRadii): Vec3 {
  return [BLOCK1_HALF_ALONG * 2, radii.r2 * 2, 0.22]
}

export function massSize(): Vec3 {
  return [MASS_HALF.w * 2, MASS_HALF.h * 2, 0.2]
}

export function relatedTo(isolate: number | null, bodies: number[]): boolean {
  if (isolate == null) return true
  return bodies.includes(isolate)
}

export function layoutBounds(layout: DynamicsLayout): { minX: number; maxX: number; minY: number; maxY: number } {
  const xs: number[] = []
  const ys: number[] = []
  for (const body of Object.values(layout.bodies)) {
    const r = body.radius ?? 0.18
    xs.push(body.position[0] - r, body.position[0] + r)
    ys.push(body.position[1] - r, body.position[1] + r)
  }
  xs.push(layout.incline.origin[0], layout.ceiling.position[0])
  ys.push(layout.incline.origin[1], layout.ceiling.position[1])
  return {
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minY: Math.min(...ys),
    maxY: Math.max(...ys),
  }
}
