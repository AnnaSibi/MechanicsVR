// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import type { VisualRadii } from './dynamicsLayout'

export type Vec3 = [number, number, number]

/** Dodatni obrót w płaszczyźnie XY przy dodatnim `s` (Three.js: `rotation.z`). */
export type OneDofPose = {
  s: number
  s1: number
  s2: number
  s5: number
  s7: number
  s9: number
  s10: number
  phi2: number
  phi3: number
  phi4: number
  phi6: number
  phi7: number
  phi8: number
  phi10: number
  threads: Record<number, number>
}

function add(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

function scale(a: Vec3, k: number): Vec3 {
  return [a[0] * k, a[1] * k, a[2] * k]
}

function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

/** Prędkość punktu bryły: v = v_C + ω × r, ω = (0, 0, ωz). */
export function rigidVelocity(centerVel: Vec3, omegaZ: number, point: Vec3, center: Vec3): Vec3 {
  const rx = point[0] - center[0]
  const ry = point[1] - center[1]
  return [centerVel[0] - omegaZ * ry, centerVel[1] + omegaZ * rx, centerVel[2]]
}

/**
 * Kinematyka układu o jednym stopniu swobody.
 * `s` to przesunięcie klocka 1 w dół równi. Promienie bierzemy z `layout.radii`,
 * żeby wizualne tarcze 7/8/10 spełniały te same więzy bez poślizgu.
 *
 * Znaki `phi*` są zgodne z Three.js (`rotation.z` dodatnie przeciwnie do wskazówek).
 */
export function oneDofKinematics(s: number, radii: VisualRadii): OneDofPose {
  const {
    r2, r3, R3, r4, R4, r6, R6, r7, R7, r8, R8, r10,
  } = radii

  const s1 = s
  const s2 = s
  const phi2 = -s / r2
  const sS2 = 2 * s
  const phi3 = -sS2 / R3
  const sS3 = -phi3 * r3
  const phi4 = -sS3 / R4
  const s5 = -phi4 * r4
  const sS5 = -phi4 * R4
  const phi6 = sS5 / R6
  const sS6 = phi6 * r6
  const s7 = (sS6 * (R7 - r7)) / (R7 + r7)
  const phi7 = (2 * s7) / (r7 - R7)
  const phi8 = (s7 * (R7 + r7)) / ((r7 - R7) * R8)
  const s9 = -phi8 * r8
  const s10 = (-phi8 * r8) / 2
  const phi10 = s10 / r10

  return {
    s,
    s1,
    s2,
    s5,
    s7,
    s9,
    s10,
    phi2,
    phi3,
    phi4,
    phi6,
    phi7,
    phi8,
    phi10,
    threads: {
      1: s1,
      2: sS2,
      3: sS3,
      4: s5,
      5: sS5,
      6: sS6,
      7: -s7 - phi7 * R7,
      8: -s7 + phi7 * r7,
      9: s9,
      10: 2 * s10,
      11: 0,
    },
  }
}

/** Punkt styku walca 2 z równią. */
export function inclineContact(center: Vec3, radius: number, normal: Vec3): Vec3 {
  return [center[0] - radius * normal[0], center[1] - radius * normal[1], center[2] - radius * normal[2]]
}

export function topContact(center: Vec3, radius: number, normal: Vec3): Vec3 {
  return [center[0] + radius * normal[0], center[1] + radius * normal[1], center[2] + radius * normal[2]]
}

export function sidePoint(center: Vec3, radius: number, side: 1 | -1): Vec3 {
  return [center[0] + side * radius, center[1], center[2]]
}

export function threadMarkerMotion(threadId: number, pose: OneDofPose, down: Vec3): Vec3 {
  if (threadId === 11) return [0, 0, 0]
  if (threadId === 1 || threadId === 2) {
    const travel = pose.threads[threadId] ?? 0
    return [travel * down[0], travel * down[1], 0]
  }
  const signedUp =
    threadId === 3 || threadId === 6 || threadId === 10
      ? -Math.abs(pose.threads[threadId] ?? 0)
      : (pose.threads[threadId] ?? 0)
  return [0, signedUp, 0]
}

export function markerOnThread(
  restFrom: Vec3,
  restTo: Vec3,
  from: Vec3,
  to: Vec3,
  motion: Vec3,
  restU = 0.42,
): Vec3 {
  const restSpan = sub(restTo, restFrom)
  const restPoint = add(restFrom, scale(restSpan, restU))
  const target = add(restPoint, motion)
  const span = sub(to, from)
  const len2 = dot(span, span)
  if (len2 < 1e-12) return from
  const u = Math.min(1, Math.max(0, dot(sub(target, from), span) / len2))
  return add(from, scale(span, u))
}
