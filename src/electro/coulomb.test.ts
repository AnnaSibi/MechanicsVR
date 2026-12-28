// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { add, length, scale, sub } from '../lib/vec'
import {
  K_COULOMB,
  MIN_R,
  coulombForceOn,
  coulombMagnitude,
  electricFieldAt,
  forceOnProbe,
  microToCoulomb,
  netForceOn,
  pairInteraction,
  softenedRadius,
  forceArrowLength,
  visualArrowLength,
  type PointCharge,
} from './coulomb'
import { buildFieldLines, traceFieldLine } from './fieldLines'

const q1u = microToCoulomb(1)

function charge(id: string, qMicro: number, position: PointCharge['position']): PointCharge {
  return { id, q: microToCoulomb(qMicro), position }
}

describe('prawo Coulomba', () => {
  it('daje F = k |q1 q2| / r² dla ładunków 1 μC w odległości 1 m', () => {
    const a = charge('q1', 1, [0, 0, 0])
    const b = charge('q2', 1, [1, 0, 0])
    const expected = K_COULOMB * q1u * q1u
    expect(coulombMagnitude(a.q, b.q, 1)).toBeCloseTo(expected, 12)
    expect(length(coulombForceOn(a, b))).toBeCloseTo(expected, 12)
  })

  it('zachowuje III zasadę Newtona: F12 = −F21', () => {
    const a = charge('q1', 2.4, [-0.8, 0.3, 0.1])
    const b = charge('q2', -1.7, [1.1, -0.2, 0.4])
    const pair = pairInteraction(a, b)
    expect(pair.forceOnA[0] + pair.forceOnB[0]).toBeCloseTo(0, 12)
    expect(pair.forceOnA[1] + pair.forceOnB[1]).toBeCloseTo(0, 12)
    expect(pair.forceOnA[2] + pair.forceOnB[2]).toBeCloseTo(0, 12)
    expect(pair.kind).toBe('attract')
  })

  it('odpycha ładunki jednoimienne i przyciąga różnoimienne', () => {
    const plusA = charge('a', 2, [0, 0, 0])
    const plusB = charge('b', 3, [2, 0, 0])
    const minusB = charge('c', -3, [2, 0, 0])
    expect(coulombForceOn(plusA, plusB)[0]).toBeLessThan(0)
    expect(pairInteraction(plusA, plusB).kind).toBe('repel')
    expect(coulombForceOn(plusA, minusB)[0]).toBeGreaterThan(0)
    expect(pairInteraction(plusA, minusB).kind).toBe('attract')
  })
})

describe('pole elektryczne i superpozycja', () => {
  it('składa natężenia: E układu = E1 + E2', () => {
    const a = charge('q1', 2, [-1, 0, 0])
    const b = charge('q2', -1.5, [1, 0.2, 0])
    const point: [number, number, number] = [0.1, 0.8, 0.3]
    const together = electricFieldAt([a, b], point)
    const separate = add(electricFieldAt([a], point), electricFieldAt([b], point))
    expect(together[0]).toBeCloseTo(separate[0], 9)
    expect(together[1]).toBeCloseTo(separate[1], 9)
    expect(together[2]).toBeCloseTo(separate[2], 9)
  })

  it('dla dipola w środku odcinka E wskazuje od plusa do minusa', () => {
    const plus = charge('q1', 2, [-1, 0, 0])
    const minus = charge('q2', -2, [1, 0, 0])
    const field = electricFieldAt([plus, minus], [0, 0, 0])
    expect(field[0]).toBeGreaterThan(0)
    expect(Math.abs(field[1])).toBeLessThan(1e-9)
    expect(Math.abs(field[2])).toBeLessThan(1e-9)
  })

  it('dla dwóch jednakowych plusów w środku E ≈ 0', () => {
    const a = charge('q1', 2, [-1, 0, 0])
    const b = charge('q2', 2, [1, 0, 0])
    const field = electricFieldAt([a, b], [0, 0, 0])
    expect(length(field)).toBeLessThan(1e-6)
  })

  it('siła na ładunek próbny spełnia F = q0 E', () => {
    const source = charge('q1', 3, [0, 0, 0])
    const point: [number, number, number] = [0, 1.2, 0]
    const field = electricFieldAt([source], point)
    const q0 = microToCoulomb(-0.8)
    const force = forceOnProbe(q0, field)
    expect(force[0]).toBeCloseTo(q0 * field[0], 12)
    expect(force[1]).toBeCloseTo(q0 * field[1], 12)
    expect(force[2]).toBeCloseTo(q0 * field[2], 12)
    expect(length(force)).toBeCloseTo(Math.abs(q0) * length(field), 12)
  })

  it('superpozycja sił: wypadkowa to suma sił od pozostałych ładunków', () => {
    const a = charge('q1', 1, [0, 0, 0])
    const b = charge('q2', -2, [1.4, 0, 0])
    const c = charge('q3', 1.5, [0, 1.3, 0.2])
    const net = netForceOn(a, [a, b, c])
    const sum = add(coulombForceOn(a, b), coulombForceOn(a, c))
    expect(net[0]).toBeCloseTo(sum[0], 12)
    expect(net[1]).toBeCloseTo(sum[1], 12)
    expect(net[2]).toBeCloseTo(sum[2], 12)
  })
})

describe('ochrona przed osobliwością r → 0', () => {
  it('nie zwraca NaN ani nieskończoności przy pokrywających się ładunkach', () => {
    const a = charge('q1', 2, [0.2, 0.1, 0])
    const b = charge('q2', -2, [0.2, 0.1, 0])
    const force = coulombForceOn(a, b)
    const field = electricFieldAt([a, b], [0.2, 0.1, 0])
    expect(force.every(Number.isFinite)).toBe(true)
    expect(field.every(Number.isFinite)).toBe(true)
    expect(length(force)).toBeLessThan(coulombMagnitude(a.q, b.q, MIN_R) + 1e-6)
    expect(softenedRadius(0)).toBe(MIN_R)
  })

  it('skalowanie strzałki zostaje skończone przy dużym |E|', () => {
    expect(visualArrowLength(1e12, 1e3)).toBeLessThanOrEqual(1.55)
    expect(visualArrowLength(0, 1)).toBe(0)
    expect(forceArrowLength(0.005, 0.005)).toBeGreaterThan(1)
    expect(forceArrowLength(0, 1)).toBe(0)
  })
})

describe('linie pola', () => {
  it('startuje na zewnątrz ładunku dodatniego zgodnie z kierunkiem E', () => {
    const source = charge('q1', 2, [0, 0, 0])
    const start: [number, number, number] = [0.22, 0, 0]
    const line = traceFieldLine([source], start, 1, 'q1')
    expect(line.length).toBeGreaterThan(4)
    expect(line[1][0]).toBeGreaterThan(start[0])
  })

  it('dla dipola buduje linie wychodzące z plusa', () => {
    const lines = buildFieldLines([charge('q1', 2, [-1, 0, 0]), charge('q2', -2, [1, 0, 0])])
    expect(lines.length).toBeGreaterThan(6)
    expect(lines.every((line) => line.fromPositive)).toBe(true)
    const first = lines[0].points[0]
    expect(length(sub(first, [-1, 0, 0]))).toBeGreaterThan(0.15)
  })
})

describe('skala wizualna', () => {
  it('wektor F = qE zachowuje zwrot względem E dla q0 > 0', () => {
    const field: [number, number, number] = [10, -4, 2]
    const force = forceOnProbe(microToCoulomb(1), field)
    const aligned = scale(field, microToCoulomb(1))
    expect(force).toEqual(aligned)
  })
})
