// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  DYNAMICS_EQUATIONS,
  TERMS,
  distractorIds,
  equationResidual,
  paletteGroups,
  sideValue,
} from './dynamicsEquationBuilder'
import { clockwiseMoment, disk2NormalApplication, disk2NormalDirection } from './dynamicsFbd'
import { computeDynamicsLayout } from './dynamicsLayout'
import {
  DEFAULT_DYNAMICS_PARAMS,
  DEFAULT_PARAMS,
  UNKNOWN_NAMES,
  assembleDynamics,
  solveDynamicsSystem,
  type DynamicsParams,
} from './dynamicsSystem'

const SECOND_PARAMS: DynamicsParams = {
  ...DEFAULT_DYNAMICS_PARAMS,
  f: 0.006,
  mu: 0.28,
  mus: 0.62,
  alpha: (32 * Math.PI) / 180,
  m1: 1.8,
  m5: 1.1,
  m8: 0.55,
  m9: 11.5,
}

function assertAllEquationsHold(params: DynamicsParams) {
  const solved = solveDynamicsSystem(params)
  expect(solved.params.f).toBeGreaterThan(0)
  expect(solved.params.mu).toBeGreaterThan(0)
  for (const equation of DYNAMICS_EQUATIONS) {
    const lhs = sideValue(equation.left, solved.params, solved.solution)
    const rhs = sideValue(equation.right, solved.params, solved.solution)
    expect(Math.abs(lhs - rhs), equation.id).toBeLessThan(1e-8)
    expect(Math.abs(equationResidual(equation, solved.params, solved.solution)), equation.id).toBeLessThan(1e-8)
  }
}

describe('audyt 31 równań dynamiki', () => {
  it('podstawia rozwiązanie DEFAULT_PARAMS do każdego z 31 równań kreatora', () => {
    expect(DYNAMICS_EQUATIONS).toHaveLength(31)
    assertAllEquationsHold(DEFAULT_PARAMS)
  })

  it('podstawia drugi nietrywialny zestaw z f > 0 i μ > 0 do każdego z 31 równań', () => {
    expect(SECOND_PARAMS.f).toBeGreaterThan(0)
    expect(SECOND_PARAMS.mu).toBeGreaterThan(0)
    assertAllEquationsHold(SECOND_PARAMS)
  })

  it('w macierzy moment tarczy 2 ma +f N2, czyli −f N2 po stronie momentów przeciwny do ε2', () => {
    const { A } = assembleDynamics(DEFAULT_PARAMS)
    const n2Index = UNKNOWN_NAMES.indexOf('N2')
    expect(A[5][n2Index]).toBeCloseTo(DEFAULT_PARAMS.f, 12)
    const moment = DYNAMICS_EQUATIONS.find((equation) => equation.id === '2.3')
    expect(moment?.left.some((term) => term.id === 'N2f' && term.sign === -1)).toBe(true)
    expect(moment?.left.map((term) => term.id)).toContain('N2f')
  })

  it('przesunięcie N2 o f w dół równi na FBD daje moment przeciwny do dodatniego ε2', () => {
    const layout = computeDynamicsLayout(DEFAULT_PARAMS)
    const from = disk2NormalApplication(layout)
    const dir = disk2NormalDirection(layout)
    const shifted = clockwiseMoment(from, dir)
    const centered = clockwiseMoment([-0.2 * dir[0], -0.2 * dir[1], 0.03], dir)
    expect(Math.abs(centered)).toBeLessThan(1e-12)
    expect(shifted).toBeLessThan(0)
    expect(from[0] * layout.incline.down[0] + from[1] * layout.incline.down[1]).toBeGreaterThan(
      -0.2 * dir[0] * layout.incline.down[0] + -0.2 * dir[1] * layout.incline.down[1],
    )
  })

  it('każde z 31 równań ma bogate zmyłki po obu stronach bez duplikowania wymaganych członów', () => {
    for (const equation of DYNAMICS_EQUATIONS) {
      const distractors = distractorIds(equation)
      const required = new Set([...equation.left, ...equation.right].map((term) => term.id))
      expect(distractors.left.length, `${equation.id} L`).toBeGreaterThanOrEqual(2)
      expect(distractors.right.length, `${equation.id} P`).toBeGreaterThanOrEqual(2)
      expect(distractors.left.length + distractors.right.length, equation.id).toBeGreaterThanOrEqual(4)
      for (const id of [...distractors.left, ...distractors.right]) {
        expect(required.has(id), `${equation.id} ${id}`).toBe(false)
        expect(TERMS[id], id).toBeTruthy()
      }
      const groups = paletteGroups(equation)
      expect(new Set(groups.left).size).toBe(groups.left.length)
      expect(new Set(groups.right).size).toBe(groups.right.length)
    }
  })

  it('kreator momentu tarczy 2 zawiera f N2 oraz zmyłki r2 N2 i μ N2', () => {
    const moment = DYNAMICS_EQUATIONS.find((equation) => equation.id === '2.3')
    expect(moment).toBeTruthy()
    const groups = paletteGroups(moment!)
    expect(groups.left).toContain('N2f')
    expect(TERMS.N2f.label).toBe('f N2')
    expect(groups.left).toContain('r2N2')
    expect(groups.left).toContain('muN2')
    expect(moment!.leftDistractors).toEqual(expect.arrayContaining(['r2N2', 'muN2']))
  })
})
