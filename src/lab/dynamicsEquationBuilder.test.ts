// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  DYNAMICS_EQUATIONS,
  EQUATION_COUNT,
  EQUATIONS_BY_BODY,
  bodySolvedCount,
  canonicalFormula,
  checkEquation,
  emptyProgress,
  equationResidual,
  equationsEquivalent,
  isBodyComplete,
  markSolved,
  nextOpenEquation,
  resetEquation,
  solvedCount,
  type EquationSide,
} from './dynamicsEquationBuilder'
import { DEFAULT_DYNAMICS_PARAMS, ELEMENT_EQUATIONS, solveDynamics } from './dynamicsSystem'

function flip(side: EquationSide): EquationSide {
  return side.map((item) => ({ ...item, sign: (item.sign * -1) as 1 | -1 }))
}

function reverse(side: EquationSide): EquationSide {
  return [...side].reverse()
}

describe('kreator 35 równań dynamiki', () => {
  it('ma 35 równań zgodnych z układem dynamicsSystem', () => {
    expect(DYNAMICS_EQUATIONS).toHaveLength(EQUATION_COUNT)
    expect(new Set(DYNAMICS_EQUATIONS.map((equation) => equation.id)).size).toBe(EQUATION_COUNT)
    const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((body) => EQUATIONS_BY_BODY[body]?.length ?? 0)
    expect(counts.reduce((sum, n) => sum + n, 0)).toBe(EQUATION_COUNT)
    expect(counts).toEqual(Object.values(ELEMENT_EQUATIONS).map((lines) => lines.length))

    const solved = solveDynamics(DEFAULT_DYNAMICS_PARAMS)
    for (const equation of DYNAMICS_EQUATIONS) {
      expect(Math.abs(equationResidual(equation, solved.params, solved.solution)), equation.id).toBeLessThan(1e-8)
      expect(equation.palette.length, equation.id).toBeGreaterThan(equation.left.length)
      expect(canonicalFormula(equation).includes('='), equation.id).toBe(true)
    }
  })

  it('akceptuje dowolną kolejność składników, zamianę stron i mnożenie przez −1', () => {
    for (const equation of DYNAMICS_EQUATIONS) {
      expect(equationsEquivalent(equation.left, equation.right, reverse(equation.left), reverse(equation.right)), equation.id).toBe(true)
      expect(equationsEquivalent(equation.left, equation.right, equation.right, equation.left), equation.id).toBe(true)
      expect(equationsEquivalent(equation.left, equation.right, flip(equation.left), flip(equation.right)), equation.id).toBe(true)
      expect(checkEquation(equation, reverse(equation.left), equation.right).ok, equation.id).toBe(true)
      expect(checkEquation(equation, equation.right, equation.left).ok, equation.id).toBe(true)
      expect(checkEquation(equation, flip(equation.left), flip(equation.right)).ok, equation.id).toBe(true)
    }

    const sample = DYNAMICS_EQUATIONS[0]
    const shuffled: EquationSide = [sample.left[2], sample.left[0], sample.left[1]]
    expect(checkEquation(sample, shuffled, sample.right).ok).toBe(true)
  })

  it('odrzuca zły znak, brakujący składnik i nadmiarowy składnik', () => {
    const block = DYNAMICS_EQUATIONS[0]
    const wrongSign = block.left.map((item, index) => (index === 1 ? { ...item, sign: 1 as const } : item))
    const signCheck = checkEquation(block, wrongSign, block.right)
    expect(signCheck.ok).toBe(false)
    expect(signCheck.kind).toBe('sign')
    expect(signCheck.message).toMatch(/znak/i)

    const missing = checkEquation(block, block.left.slice(0, 2), block.right)
    expect(missing.ok).toBe(false)
    expect(missing.kind).toBe('missing')
    expect(missing.message).toMatch(/Brakuje/)

    const extra = checkEquation(block, [...block.left, { id: 'N1', sign: 1 }], block.right)
    expect(extra.ok).toBe(false)
    expect(extra.kind).toBe('extra')
    expect(extra.message).toMatch(/Nadmiarowy/)

    const empty = checkEquation(block, [], [])
    expect(empty.ok).toBe(false)
    expect(empty.kind).toBe('empty')
  })

  it('prowadzi postęp od 0 do 35 i oznacza ukończone bryły', () => {
    let progress = emptyProgress()
    expect(solvedCount(progress)).toBe(0)
    expect(isBodyComplete(progress, 1)).toBe(false)
    expect(nextOpenEquation(progress, 1)?.id).toBe('1.1')

    for (const equation of DYNAMICS_EQUATIONS) {
      progress = markSolved(progress, equation, equation.left, equation.right)
      expect(solvedCount(progress)).toBeGreaterThan(0)
      expect(solvedCount(progress)).toBeLessThanOrEqual(EQUATION_COUNT)
    }
    expect(solvedCount(progress)).toBe(35)
    for (let body = 1; body <= 10; body += 1) {
      expect(isBodyComplete(progress, body), String(body)).toBe(true)
      expect(bodySolvedCount(progress, body)).toBe(EQUATIONS_BY_BODY[body].length)
      expect(nextOpenEquation(progress, body)).toBeNull()
    }

    progress = resetEquation(progress, '1.1')
    expect(solvedCount(progress)).toBe(34)
    expect(isBodyComplete(progress, 1)).toBe(false)
    expect(nextOpenEquation(progress, 1)?.id).toBe('1.1')
  })
})
