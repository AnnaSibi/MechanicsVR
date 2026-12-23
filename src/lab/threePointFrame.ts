// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Matrix4, Quaternion, Vector3 } from 'three'
import {
  add,
  cross,
  dot,
  length,
  normalize,
  scale,
  sub,
  type Vec3,
} from '../lib/vec'

/** Minimal |Px − O| so the +X axis is numerically stable (2 cm). */
export const MIN_X_DISTANCE = 0.02

/** Minimal distance of Py from the +X axis after Gram–Schmidt. */
export const MIN_Y_PERP = 0.015

export type Quat = [number, number, number, number]

export type CalibratedFrame = {
  origin: Vec3
  x: Vec3
  y: Vec3
  z: Vec3
  quaternion: Quat
}

export type FrameFailReason = 'x-too-close' | 'y-collinear' | 'degenerate'

export type FrameResult =
  | { ok: true; frame: CalibratedFrame }
  | { ok: false; reason: FrameFailReason }

const WORLD_UP: Vec3 = [0, 1, 0]
const WORLD_FORWARD: Vec3 = [0, 0, 1]
const EPS = 1e-9

export function quatFromBasis(x: Vec3, y: Vec3, z: Vec3): Quat {
  const matrix = new Matrix4().makeBasis(new Vector3(...x), new Vector3(...y), new Vector3(...z))
  const q = new Quaternion().setFromRotationMatrix(matrix)
  return [q.x, q.y, q.z, q.w]
}

export function isRightHanded(x: Vec3, y: Vec3, z: Vec3, eps = 1e-6): boolean {
  return dot(cross(x, y), z) > 1 - eps
}

export function isOrthonormal(x: Vec3, y: Vec3, z: Vec3, eps = 1e-6): boolean {
  return (
    Math.abs(length(x) - 1) <= eps &&
    Math.abs(length(y) - 1) <= eps &&
    Math.abs(length(z) - 1) <= eps &&
    Math.abs(dot(x, y)) <= eps &&
    Math.abs(dot(x, z)) <= eps &&
    Math.abs(dot(y, z)) <= eps
  )
}

function tryNormalize(v: Vec3): Vec3 | null {
  const n = length(v)
  if (n < EPS) return null
  return scale(v, 1 / n)
}

/** Completes a right-handed orthonormal basis from a locked +X and a preferred up hint. */
export function completeBasisFromX(xHat: Vec3, upHint: Vec3 = WORLD_UP): { x: Vec3; y: Vec3; z: Vec3 } | null {
  const x = tryNormalize(xHat)
  if (!x) return null
  let y = sub(upHint, scale(x, dot(upHint, x)))
  if (length(y) < 1e-5) {
    y = sub(WORLD_FORWARD, scale(x, dot(WORLD_FORWARD, x)))
  }
  const yHat = tryNormalize(y)
  if (!yHat) return null
  const zHat = tryNormalize(cross(x, yHat))
  if (!zHat) return null
  const yOrtho = tryNormalize(cross(zHat, x))
  if (!yOrtho) return null
  return { x, y: yOrtho, z: zHat }
}

export function previewAxisX(origin: Vec3, tip: Vec3): CalibratedFrame | null {
  const delta = sub(tip, origin)
  if (length(delta) < 1e-5) return null
  const basis = completeBasisFromX(delta)
  if (!basis) return null
  return {
    origin,
    ...basis,
    quaternion: quatFromBasis(basis.x, basis.y, basis.z),
  }
}

export function previewAxisY(origin: Vec3, xHat: Vec3, tip: Vec3): CalibratedFrame | null {
  const x = tryNormalize(xHat)
  if (!x) return null
  const vy = sub(sub(tip, origin), scale(x, dot(sub(tip, origin), x)))
  const y = tryNormalize(vy)
  if (!y) {
    const fallback = completeBasisFromX(x)
    if (!fallback) return null
    return { origin, ...fallback, quaternion: quatFromBasis(fallback.x, fallback.y, fallback.z) }
  }
  const z = tryNormalize(cross(x, y))
  if (!z) return null
  const yOrtho = tryNormalize(cross(z, x))
  if (!yOrtho) return null
  return {
    origin,
    x,
    y: yOrtho,
    z,
    quaternion: quatFromBasis(x, yOrtho, z),
  }
}

/**
 * 3-point frame:
 * x̂ = normalize(Px − O)
 * v_y = (Py − O) − ((Py − O) · x̂) x̂
 * ŷ = normalize(v_y)
 * ẑ = x̂ × ŷ
 */
export function frameFromThreePoints(origin: Vec3, px: Vec3, py: Vec3): FrameResult {
  const dx = sub(px, origin)
  if (length(dx) < MIN_X_DISTANCE) return { ok: false, reason: 'x-too-close' }
  const x = tryNormalize(dx)
  if (!x) return { ok: false, reason: 'x-too-close' }

  const dy = sub(py, origin)
  const vy = sub(dy, scale(x, dot(dy, x)))
  if (length(vy) < MIN_Y_PERP) return { ok: false, reason: 'y-collinear' }
  const y = tryNormalize(vy)
  if (!y) return { ok: false, reason: 'y-collinear' }

  const z = tryNormalize(cross(x, y))
  if (!z) return { ok: false, reason: 'degenerate' }
  const yOrtho = normalize(cross(z, x))

  return {
    ok: true,
    frame: {
      origin: [...origin],
      x,
      y: yOrtho,
      z,
      quaternion: quatFromBasis(x, yOrtho, z),
    },
  }
}

export function frameMatrix(frame: CalibratedFrame): Matrix4 {
  return new Matrix4().compose(
    new Vector3(...frame.origin),
    new Quaternion(...frame.quaternion),
    new Vector3(1, 1, 1),
  )
}

export function applyFramePoint(frame: CalibratedFrame, local: Vec3): Vec3 {
  const p = new Vector3(...local).applyQuaternion(new Quaternion(...frame.quaternion))
  return add(frame.origin, [p.x, p.y, p.z])
}
