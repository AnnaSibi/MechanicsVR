// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { DYNAMICS_EQUATIONS, equationResidual } from './dynamicsEquationBuilder'
import {
  LESSON6_SUMMARY_PARAMS,
  formatEpsilon3,
  lesson6NumericalSummary,
  solveLesson6System,
} from './dynamicsLessonSummary'
import { UNKNOWN_NAMES, assembleDynamics, solveLinearSystem } from './dynamicsSystem'

describe('podsumowanie liczbowe lekcji 6', () => {
  it('solver 31×31 daje jednoznaczne rozwiązanie z residuum < 1e-9 dla wszystkich 31 równań', () => {
    const { A, b } = assembleDynamics(LESSON6_SUMMARY_PARAMS)
    expect(A).toHaveLength(31)
    expect(UNKNOWN_NAMES).toHaveLength(31)
    const x = solveLinearSystem(A, b)
    expect(x).toHaveLength(31)
    const matrixResidual = Math.max(...A.map((row, i) => Math.abs(row.reduce((sum, value, j) => sum + value * x[j], 0) - b[i])))
    expect(matrixResidual).toBeLessThan(1e-9)

    const solved = solveLesson6System(LESSON6_SUMMARY_PARAMS)
    expect(solved.maxResidual).toBeLessThan(1e-9)
    expect(DYNAMICS_EQUATIONS).toHaveLength(31)
    for (const equation of DYNAMICS_EQUATIONS) {
      expect(Math.abs(equationResidual(equation, LESSON6_SUMMARY_PARAMS, solved.solution)), equation.id).toBeLessThan(1e-9)
    }
  })

  it('naciągi i naciski są dodatnie, a kierunek ruchu zgadza się z tarciem', () => {
    const summary = lesson6NumericalSummary(LESSON6_SUMMARY_PARAMS)
    for (let k = 1; k <= 9; k += 1) {
      expect(summary.solution[`S${k}` as keyof typeof summary.solution], `S${k}`).toBeGreaterThan(0)
    }
    expect(summary.solution.N1).toBeGreaterThan(0)
    expect(summary.solution.N2).toBeGreaterThan(0)
    expect(summary.solution.a1).toBeGreaterThan(0)
    expect(summary.solution.T1).toBeGreaterThan(0)
    expect(summary.solution.T1).toBeCloseTo(LESSON6_SUMMARY_PARAMS.mu * summary.solution.N1, 8)
    expect(summary.solution.e2).toBeGreaterThan(0)
    expect(summary.tensionsPositive).toBe(true)
    expect(summary.normalsPositive).toBe(true)
    expect(summary.motionConsistent).toBe(true)
  })

  it('wynik ε3 bloczka 3 zgadza się z wartością pokazywaną w podsumowaniu kroku 8', () => {
    const summary = lesson6NumericalSummary(LESSON6_SUMMARY_PARAMS)
    const solved = solveLesson6System(LESSON6_SUMMARY_PARAMS)
    expect(summary.epsilon3).toBe(solved.solution.e3)
    expect(summary.epsilon3Text).toBe(formatEpsilon3(solved.solution.e3))
    expect(summary.epsilon3Text).toMatch(/rad\/s²/)
    expect(summary.epsilon3Direction).toMatch(/wskazówek zegara/)
    expect(summary.analysis).toMatch(/31 równań/)
    expect(summary.inputs.some((row) => row.label === 'g')).toBe(true)
  })
})
