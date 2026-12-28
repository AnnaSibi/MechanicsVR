// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import {
  DYNAMICS_EQUATIONS,
  canonicalFormula,
  shufflePalette,
  type DynamicsEquation,
} from './dynamicsEquationBuilder'

export type QuizOption = {
  formula: string
  correct: boolean
}

/** Trzy dydaktyczne dystraktory dla równań, które mogą wejść w quiz analogicznego typu. */
export const QUIZ_DISTRACTORS: Record<string, [string, string, string]> = {
  '1.1': [
    'm1 g sin α + T1 − S1 = m1 a1',
    'm1 g cos α − T1 − S1 = m1 a1',
    'm1 g sin α − T1 − S1 = m2 a1',
  ],
  '1.2': [
    'N1 = m1 g sin α',
    'N1 = m2 g cos α',
    'N1 = m1 a1',
  ],
  '2.1': [
    'S1 + S2 + m2 g sin α − T2 = m2 a1',
    'S1 − S2 + m2 g cos α − T2 = m2 a1',
    'S1 − S2 + m2 g sin α = m2 a1',
  ],
  '2.2': [
    'N2 = m2 g sin α',
    'N1 = m2 g cos α',
    'N2 = m2 a1',
  ],
  '3.1': [
    'S2 sin α + R3x = 0',
    'S2 cos α + R3y = 0',
    'S2 cos α + R3x = m3 a1',
  ],
  '3.2': [
    'S2 sin α − S3 + R3y − (m3+M3) g = 0',
    '−S2 cos α − S3 + R3y − (m3+M3) g = 0',
    '−S2 sin α − S3 + R3y − (m3+M3) g = m3 a1',
  ],
  '3.3': [
    'S2 r3 + S3 R3 = I3 ε3',
    'S2 R3 − S3 r3 = I3 ε3',
    'S2 R3 + S3 r3 = ½ m3 R3² ε3',
  ],
  '3.4': [
    'ε2 r2 = ε3 R3',
    '2 ε2 r2 = ε3 r3',
    '2 ε2 r2 = ε4 R4',
  ],
  '4.1': [
    'R4x = m4 a1',
    'R4y = 0',
    'R3x = 0',
  ],
  '4.2': [
    'S3 + S4 + S5 + R4y − (m4+M4) g = 0',
    'S3 − S4 + S5 + R4y − (m3+M3) g = 0',
    'S3 − S4 + S5 + R4y − (m4+M4) g = m4 a1',
  ],
  '4.3': [
    'S3 r4 + S4 R4 − S5 R4 = −I4 ε4',
    'S3 R4 + S4 r4 + S5 R4 = −I4 ε4',
    'S3 R4 + S4 r4 − S5 R4 = I4 ε4',
  ],
  '4.4': [
    'ε3 R3 = ε4 R4',
    'ε3 r3 = ε4 r4',
    'ε3 r3 = ε6 R6',
  ],
  '5.1': [
    'S4 + m5 g = m5 a5',
    'S3 − m5 g = m5 a5',
    'S4 − m5 g = m8 a8',
  ],
  '5.2': [
    'a5 = ε4 R4',
    'a8 = ε4 r4',
    'a5 = 2 ε4 r4',
  ],
  '6.1': [
    'R6x = m6 a1',
    'R6y = 0',
    'R4x = 0',
  ],
  '6.2': [
    'S5 − S6 + R6y − (m6+M6) g = 0',
    '−S5 − S6 + R6y − (m4+M4) g = 0',
    '−S5 − S6 + R6y − (m6+M6) g = m6 a1',
  ],
  '6.3': [
    'S5 r6 − S6 R6 = I6 ε6',
    'S5 R6 + S6 r6 = I6 ε6',
    'S5 R6 − S6 r6 = −I6 ε6',
  ],
  '6.4': [
    'ε4 R4 = ε6 R6',
    'ε4 r4 = −ε6 R6',
    'ε4 R4 = −ε6 r6',
  ],
  '7.1': [
    'R7x = m7 a1',
    'R7y = 0',
    'R6x = 0',
  ],
  '7.2': [
    'S6 + S7 − S8 + R7y − (m7+M7) g = 0',
    'S6 − S7 − S8 + R7y − (m6+M6) g = 0',
    'S6 − S7 − S8 + R7y − (m7+M7) g = m7 a1',
  ],
  '7.3': [
    'S6 R7 − S7 r7 + S8 r7 = I7 ε7',
    '−S6 r7 − S7 R7 + S8 r7 = I7 ε7',
    '−S6 R7 − S7 r7 + S8 r7 = −I7 ε7',
  ],
  '7.4': [
    'ε6 r6 = ε7 R7',
    'ε6 R6 = −ε7 R7',
    'ε6 r6 = −ε7 r7',
  ],
  '8.1': [
    'S7 + m8 g = m8 a8',
    'S6 − m8 g = m8 a8',
    'S7 − m8 g = m5 a5',
  ],
  '8.2': [
    'a8 = ε7 R7',
    'a5 = ε7 r7',
    'a8 = 2 ε7 r7',
  ],
  '9.1': [
    'S8 + S9 − m9 g = m9 a9',
    'S8 − S9 − m9 g = −m9 a9',
    'S7 + S9 − m9 g = −m9 a9',
  ],
  '9.2': [
    'S9 r9 + S8 r9 = ½ m9 r9² ε9',
    'S8 r9 − S9 r9 = ½ m9 r9² ε9',
    'S9 r9 − S8 r9 = I7 ε7',
  ],
  '9.4': [
    'ε9 r9 = ε7 r7',
    '2 ε9 r9 = ε7 R7',
    '2 ε2 r2 = ε7 r7',
  ],
}

export const QUIZ_WRONG_MESSAGE =
  'To nie jest poprawne równanie. Sprawdź znaki, ramiona i człony na schemacie 3D i wybierz inną odpowiedź.'

export const QUIZ_OK_MESSAGE = 'Równanie jest poprawne. Możesz przejść do następnego.'

function equationSeed(equation: DynamicsEquation): number {
  return equation.body * 97 + equation.indexOnBody * 13 + equation.indexInKind * 7 + 11
}

export function quizOptionsFor(equation: DynamicsEquation): QuizOption[] {
  const distractors = QUIZ_DISTRACTORS[equation.id]
  if (!distractors) return []
  const correct = canonicalFormula(equation)
  const raw: QuizOption[] = [
    { formula: correct, correct: true },
    ...distractors.map((formula) => ({ formula, correct: false })),
  ]
  const order = shufflePalette(
    raw.map((_, index) => String(index)),
    equationSeed(equation),
  )
  return order.map((id) => raw[Number(id)])
}

export function quizHasFourUniqueOptions(equation: DynamicsEquation): boolean {
  const options = quizOptionsFor(equation)
  if (options.length !== 4) return false
  const formulas = options.map((option) => option.formula)
  if (new Set(formulas).size !== 4) return false
  return options.filter((option) => option.correct).length === 1 && options.some((option) => option.formula === canonicalFormula(equation))
}

export function equationsMissingQuizDistractors(): string[] {
  return DYNAMICS_EQUATIONS.filter((equation) => {
    const peers = DYNAMICS_EQUATIONS.filter((other) => other.equationType === equation.equationType)
    return peers.length > 1 && !QUIZ_DISTRACTORS[equation.id]
  }).map((equation) => equation.id)
}
