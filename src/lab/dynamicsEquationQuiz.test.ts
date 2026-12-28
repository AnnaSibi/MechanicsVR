// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  DYNAMICS_EQUATIONS,
  EQUATION_TYPE_BY_ID,
  canonicalFormula,
  emptyProgress,
  equationById,
  equationsOfType,
  isAnalogQuizMode,
  markSolved,
  resetEquation,
  type EquationType,
} from './dynamicsEquationBuilder'
import {
  QUIZ_DISTRACTORS,
  equationsMissingQuizDistractors,
  quizHasFourUniqueOptions,
  quizOptionsFor,
} from './dynamicsEquationQuiz'
import { useDynamics } from './dynamicsStore'

function solveIds(ids: string[]) {
  let progress = emptyProgress()
  for (const id of ids) {
    const equation = equationById(id)
    if (!equation) throw new Error(id)
    progress = markSolved(progress, equation, equation.left, equation.right)
  }
  return progress
}

describe('quiz analogicznych równań lekcji 6', () => {
  it('przypisuje każdemu z 31 równań jeden typ i zostawia unikalne zjawiska osobno', () => {
    expect(Object.keys(EQUATION_TYPE_BY_ID)).toHaveLength(31)
    for (const equation of DYNAMICS_EQUATIONS) {
      expect(equation.equationType, equation.id).toBe(EQUATION_TYPE_BY_ID[equation.id])
    }
    expect(equationById('1.3')?.equationType).toBe('sliding-friction')
    expect(equationById('2.3')?.equationType).toBe('moment-rolling-resistance')
    expect(equationById('2.4')?.equationType).toBe('rolling-no-slip')
    expect(equationById('9.3')?.equationType).toBe('yoyo-fixed-thread')
    expect(equationsOfType('sliding-friction')).toHaveLength(1)
    expect(equationsOfType('moment-rolling-resistance')).toHaveLength(1)
    expect(equationsMissingQuizDistractors()).toEqual([])
  })

  it('pierwsze równanie każdego typu wymaga kreatora kafelków', () => {
    const progress = emptyProgress()
    const seen = new Set<EquationType>()
    for (const equation of DYNAMICS_EQUATIONS) {
      if (seen.has(equation.equationType)) continue
      seen.add(equation.equationType)
      expect(isAnalogQuizMode(equation, progress), equation.id).toBe(false)
    }
  })

  it('skok do dalszego równania bez zaliczenia analogicznego nadal wymaga kafelków', () => {
    const progress = emptyProgress()
    expect(isAnalogQuizMode(equationById('2.1')!, progress)).toBe(false)
    expect(isAnalogQuizMode(equationById('8.1')!, progress)).toBe(false)
    expect(isAnalogQuizMode(equationById('6.4')!, progress)).toBe(false)
    expect(isAnalogQuizMode(equationById('9.4')!, progress)).toBe(false)
  })

  it('po zaliczeniu pierwszego równania typu 2. i kolejne analogiczne mają quiz 1 z 4', () => {
    const firstOfType = new Map<EquationType, string>()
    for (const equation of DYNAMICS_EQUATIONS) {
      if (!firstOfType.has(equation.equationType)) firstOfType.set(equation.equationType, equation.id)
    }
    for (const equation of DYNAMICS_EQUATIONS) {
      const firstId = firstOfType.get(equation.equationType)!
      if (equation.id === firstId) continue
      const before = emptyProgress()
      expect(isAnalogQuizMode(equation, before), equation.id).toBe(false)
      const after = solveIds([firstId])
      expect(isAnalogQuizMode(equation, after), equation.id).toBe(true)
      expect(quizHasFourUniqueOptions(equation), equation.id).toBe(true)
      const options = quizOptionsFor(equation)
      expect(options).toHaveLength(4)
      expect(new Set(options.map((option) => option.formula)).size).toBe(4)
      expect(options.filter((option) => option.correct)).toHaveLength(1)
      expect(options.find((option) => option.correct)?.formula).toBe(canonicalFormula(equation))
      expect(options.map((option) => option.formula)).toEqual(quizOptionsFor(equation).map((option) => option.formula))
    }
  })

  it('unikalne typy tarcia, oporu toczenia, toczenia i jojo nigdy nie wchodzą w quiz', () => {
    const progress = solveIds(DYNAMICS_EQUATIONS.filter((equation) => !['1.3', '2.3', '2.4', '9.3'].includes(equation.id)).map((equation) => equation.id))
    for (const id of ['1.3', '2.3', '2.4', '9.3']) {
      expect(isAnalogQuizMode(equationById(id)!, progress), id).toBe(false)
      expect(quizOptionsFor(equationById(id)!)).toEqual([])
    }
    const afterFriction = solveIds(['1.3'])
    expect(isAnalogQuizMode(equationById('2.3')!, afterFriction)).toBe(false)
    const afterRollingMoment = solveIds(['2.3'])
    expect(isAnalogQuizMode(equationById('3.3')!, afterRollingMoment)).toBe(false)
    expect(isAnalogQuizMode(equationById('1.3')!, afterRollingMoment)).toBe(false)
  })

  it('reset lekcji i reset równania przywracają kafelki dla pierwszych równań typu', () => {
    let progress = solveIds(['1.1', '2.1'])
    expect(isAnalogQuizMode(equationById('2.1')!, solveIds(['1.1']))).toBe(true)
    progress = resetEquation(progress, '1.1')
    progress = resetEquation(progress, '2.1')
    expect(isAnalogQuizMode(equationById('1.1')!, progress)).toBe(false)
    expect(isAnalogQuizMode(equationById('2.1')!, progress)).toBe(false)

    useDynamics.getState().reset()
    useDynamics.getState().beginEquationStage('newton')
    useDynamics.getState().setActiveEquation('1.1')
    const first = equationById('1.1')!
    useDynamics.setState({
      progress: markSolved(emptyProgress(), first, first.left, first.right),
    })
    useDynamics.getState().setActiveEquation('2.1')
    expect(isAnalogQuizMode(equationById('2.1')!, useDynamics.getState().progress)).toBe(true)
    const options = quizOptionsFor(equationById('2.1')!)
    const wrong = options.findIndex((option) => !option.correct)
    const wrongResult = useDynamics.getState().answerQuiz(wrong, 'newton')
    expect(wrongResult?.ok).toBe(false)
    expect(wrongResult?.message).toMatch(/nie jest poprawne/)
    expect(useDynamics.getState().progress.solved['2.1']).toBeUndefined()
    const right = options.findIndex((option) => option.correct)
    const ok = useDynamics.getState().answerQuiz(right, 'newton')
    expect(ok?.ok).toBe(true)
    expect(useDynamics.getState().progress.solved['2.1']).toBeTruthy()
    useDynamics.getState().resetBuilder()
    expect(useDynamics.getState().progress.solved).toEqual({})
    expect(isAnalogQuizMode(equationById('2.1')!, useDynamics.getState().progress)).toBe(false)
    useDynamics.getState().reset()
  })

  it('dystraktory nie powtarzają poprawnego wzoru', () => {
    for (const [id, distractors] of Object.entries(QUIZ_DISTRACTORS)) {
      const equation = equationById(id)!
      const correct = canonicalFormula(equation)
      expect(distractors, id).toHaveLength(3)
      expect(new Set(distractors).size, id).toBe(3)
      for (const formula of distractors) {
        expect(formula, id).not.toBe(correct)
      }
    }
  })
})
