// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { DYNAMICS_EQUATIONS, equationResidual } from './dynamicsEquationBuilder'
import {
  CONSTRAINT_EQUATION_TOTAL,
  DEFAULT_DYNAMICS_PARAMS,
  FORCE_EQUATION_TOTAL,
  FRICTION_EQUATION_TOTAL,
  G,
  UNKNOWN_TOTAL,
  assembleDynamics,
  pulleyInertia,
  solveDynamics,
  solveLinearSystem,
  type DynamicsParams,
  type DynamicsSolution,
} from './dynamicsSystem'

/** Dane liczbowe podsumowania lekcji 6 — te same wartości, od których startuje laboratorium. */
export const LESSON6_SUMMARY_PARAMS: DynamicsParams = { ...DEFAULT_DYNAMICS_PARAMS }

export type Lesson6InputRow = {
  label: string
  value: string
}

export type Lesson6Ratios = {
  k1: number
  k2: number
  k4: number
  k5: number
  k6: number
  k7: number
  k8: number
  k9a: number
  k9: number
}

export type Lesson6AnalyticalEpsilon3 = {
  ratios: Lesson6Ratios
  load: number
  inertia: number
  epsilon3: number
  rollSign: 1 | -1
  formulaLines: string[]
}

export type Lesson6NumericalSummary = {
  params: DynamicsParams
  solution: DynamicsSolution
  inputs: Lesson6InputRow[]
  maxResidual: number
  tensionsPositive: boolean
  normalsPositive: boolean
  motionConsistent: boolean
  epsilon3: number
  epsilon3Text: string
  epsilon3Direction: string
  analysis: string
  analytical: Lesson6AnalyticalEpsilon3
}

function fmt(value: number, digits = 3): string {
  return value.toFixed(digits)
}

export function formatEpsilon3(value: number): string {
  return `${fmt(value, 3)} rad/s²`
}

export function epsilon3Direction(value: number): string {
  if (value > 1e-9) return 'zgodnie z ruchem wskazówek zegara'
  if (value < -1e-9) return 'przeciwnie do ruchu wskazówek zegara'
  return 'brak obrotu'
}

/** Przełożenia kinematyczne: każde przyspieszenie = k · ε3, z dziewięciu równań więzów. */
export function lesson6KinematicRatios(params: DynamicsParams): Lesson6Ratios {
  const k1 = params.R3 / 2
  const k2 = params.R3 / (2 * params.r2)
  const k4 = params.r3 / params.R4
  const k5 = (params.r3 * params.r4) / params.R4
  const k6 = -params.r3 / params.R6
  const k7 = (params.r3 * params.r6) / (params.R6 * params.R7)
  const k8 = (params.r3 * params.r6 * params.r7) / (params.R6 * params.R7)
  const k9a = k8 / 2
  const k9 = k8 / (2 * params.r9)
  return { k1, k2, k4, k5, k6, k7, k8, k9a, k9 }
}

function reducedEpsilon3(params: DynamicsParams, rollSign: 1 | -1): Lesson6AnalyticalEpsilon3 {
  const k = lesson6KinematicRatios(params)
  const s = Math.sin(params.alpha)
  const c = Math.cos(params.alpha)
  const I2 = 0.5 * params.m2 * params.r2 * params.r2
  const I3 = pulleyInertia(params.m3, params.r3, params.M3, params.R3)
  const I4 = pulleyInertia(params.m4, params.r4, params.M4, params.R4)
  const I6 = pulleyInertia(params.m6, params.r6, params.M6, params.R6)
  const I7 = pulleyInertia(params.m7, params.r7, params.M7, params.R7)
  const I9 = 0.5 * params.m9 * params.r9 * params.r9
  const N1 = params.m1 * G * c
  const N2 = params.m2 * G * c
  const load =
    (params.m1 + params.m2) * G * s * k.k1 -
    params.mu * N1 * k.k1 -
    rollSign * params.f * N2 * k.k2 -
    params.m5 * G * k.k5 -
    params.m8 * G * k.k8 +
    params.m9 * G * k.k9a
  const inertia =
    params.m1 * k.k1 * k.k1 +
    params.m2 * k.k1 * k.k1 +
    I2 * k.k2 * k.k2 +
    I3 +
    I4 * k.k4 * k.k4 +
    params.m5 * k.k5 * k.k5 +
    I6 * k.k6 * k.k6 +
    I7 * k.k7 * k.k7 +
    params.m8 * k.k8 * k.k8 +
    params.m9 * k.k9a * k.k9a +
    I9 * k.k9 * k.k9
  const rollTerm = rollSign > 0 ? '− f N2 · k2' : '+ f N2 · k2'
  return {
    ratios: k,
    load,
    inertia,
    epsilon3: load / inertia,
    rollSign,
    formulaLines: [
      'ε₃ = L / M',
      `L = [(m1 + m2) g sin α − μ N1] · k1 ${rollTerm} − m5 g · k5 − m8 g · k8 + m9 g · k9`,
      'M = m1 k1² + m2 k1² + I2 k2² + I3 + I4 k4² + m5 k5² + I6 k6² + I7 k7² + m8 k8² + m9 k9² + I9 kε9²',
      'k1 = a1/ε3 = R3/2,  k2 = ε2/ε3 = R3/(2 r2),  k4 = ε4/ε3 = r3/R4',
      'k5 = a5/ε3 = r3 r4/R4,  k6 = ε6/ε3 = −r3/R6,  k7 = ε7/ε3 = r3 r6/(R6 R7)',
      'k8 = a8/ε3 = r3 r6 r7/(R6 R7),  k9 = a9/ε3 = k8/2,  kε9 = ε9/ε3 = k8/(2 r9)',
      'N1 = m1 g cos α,  N2 = m2 g cos α',
    ],
  }
}

/**
 * Wzór Newtona–Eulera na ε3: siły i bezwładności zredukowane przełożeniami k z równań więzów.
 * Znak oporu toczenia jest zgodny z kierunkiem ε2, tak jak w solverze 31×31.
 */
export function epsilon3FromFormula(params: DynamicsParams = LESSON6_SUMMARY_PARAMS): Lesson6AnalyticalEpsilon3 {
  const forward = reducedEpsilon3(params, 1)
  if (forward.ratios.k2 * forward.epsilon3 < -1e-6) return reducedEpsilon3(params, -1)
  return forward
}

export function lesson6InputRows(params: DynamicsParams): Lesson6InputRow[] {
  const I2 = 0.5 * params.m2 * params.r2 * params.r2
  const I3 = pulleyInertia(params.m3, params.r3, params.M3, params.R3)
  const I4 = pulleyInertia(params.m4, params.r4, params.M4, params.R4)
  const I6 = pulleyInertia(params.m6, params.r6, params.M6, params.R6)
  const I7 = pulleyInertia(params.m7, params.r7, params.M7, params.R7)
  const I9 = 0.5 * params.m9 * params.r9 * params.r9
  return [
    { label: 'g', value: `${fmt(G, 2)} m/s²` },
    { label: 'α', value: `${fmt((params.alpha * 180) / Math.PI, 0)}°` },
    { label: 'μ', value: fmt(params.mu, 2) },
    { label: 'μs', value: fmt(params.mus, 2) },
    { label: 'f', value: `${fmt(params.f, 3)} m` },
    { label: 'm1 … m9', value: [params.m1, params.m2, params.m3, params.m4, params.m5, params.m6, params.m7, params.m8, params.m9].map((m) => fmt(m, 1)).join(' · ') + ' kg' },
    { label: 'M3, M4, M6, M7', value: [params.M3, params.M4, params.M6, params.M7].map((m) => fmt(m, 1)).join(' · ') + ' kg' },
    { label: 'r2 (walec)', value: `${fmt(params.r2, 2)} m` },
    { label: 'r3 / R3', value: `${fmt(params.r3, 2)} / ${fmt(params.R3, 2)} m` },
    { label: 'r4 / R4', value: `${fmt(params.r4, 2)} / ${fmt(params.R4, 2)} m` },
    { label: 'r6 / R6', value: `${fmt(params.r6, 2)} / ${fmt(params.R6, 2)} m` },
    { label: 'r7 / R7', value: `${fmt(params.r7, 2)} / ${fmt(params.R7, 2)} m` },
    { label: 'r9 (jojo)', value: `${fmt(params.r9, 2)} m` },
    { label: 'I2 = ½ m2 r2²', value: `${fmt(I2, 4)} kg·m²` },
    { label: 'I3 = ½ (m3 r3² + M3 R3²)', value: `${fmt(I3, 4)} kg·m²` },
    { label: 'I4, I6, I7', value: [I4, I6, I7].map((I) => fmt(I, 4)).join(' · ') + ' kg·m²' },
    { label: 'I9 = ½ m9 r9²', value: `${fmt(I9, 4)} kg·m²` },
  ]
}

/** Rozwiązuje układ 31×31 eliminacją Gaussa i sprawdza residua 31 równań kreatora. */
export function solveLesson6System(params: DynamicsParams = LESSON6_SUMMARY_PARAMS): {
  solution: DynamicsSolution
  maxResidual: number
} {
  const { A, b } = assembleDynamics(params)
  solveLinearSystem(A, b)
  const solution = solveDynamics(params).solution
  const maxResidual = Math.max(...DYNAMICS_EQUATIONS.map((equation) => Math.abs(equationResidual(equation, params, solution))))
  return { solution, maxResidual }
}

export function lesson6NumericalSummary(params: DynamicsParams = LESSON6_SUMMARY_PARAMS): Lesson6NumericalSummary {
  const { solution, maxResidual } = solveLesson6System(params)
  const tensionsPositive = [1, 2, 3, 4, 5, 6, 7, 8, 9].every((k) => solution[`S${k}` as keyof DynamicsSolution] > 0)
  const normalsPositive = solution.N1 > 0 && solution.N2 > 0
  const atRest = Math.max(Math.abs(solution.a1), Math.abs(solution.a5), Math.abs(solution.a8), Math.abs(solution.a9)) < 1e-3
  const motionConsistent =
    solution.a1 > 0 &&
    solution.T1 > 0 &&
    Math.abs(solution.T1 - params.mu * solution.N1) < 1e-8 &&
    solution.e2 > 0
  const slack = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((k) => solution[`S${k}` as keyof DynamicsSolution] <= 0)
  const analysis = [
    `${FORCE_EQUATION_TOTAL} równań sił i momentów + ${FRICTION_EQUATION_TOTAL} równanie tarcia + ${CONSTRAINT_EQUATION_TOTAL} równań więzów = ${UNKNOWN_TOTAL} równań na ${UNKNOWN_TOTAL} niewiadomych.`,
    tensionsPositive ? 'Wszystkie naciągi S1…S9 są dodatnie.' : `Zmienił się znak naciągu: ${slack.map((k) => `S${k}`).join(', ')} nie jest dodatni.`,
    normalsPositive ? 'Naciski N1 i N2 są dodatnie.' : 'Któryś nacisk nie jest dodatni.',
    atRest
      ? 'Przy tych parametrach układ pozostaje w spoczynku: przyspieszenia są praktycznie zerowe.'
      : motionConsistent
        ? 'Układ rusza w dół równi (a1 > 0); tarcie T1 = μ N1 i moment oporu toczenia −f N2 są zgodne z tym kierunkiem.'
        : solution.a1 < 0
          ? 'Przy tych parametrach przyspieszenie a1 zmienia znak: mechanizm rusza w górę równi.'
          : 'Kierunek ruchu wymaga sprawdzenia znaków tarcia i oporu toczenia.',
  ].join(' ')
  return {
    params,
    solution,
    inputs: lesson6InputRows(params),
    maxResidual,
    tensionsPositive,
    normalsPositive,
    motionConsistent,
    epsilon3: solution.e3,
    epsilon3Text: formatEpsilon3(solution.e3),
    epsilon3Direction: epsilon3Direction(solution.e3),
    analysis,
    analytical: epsilon3FromFormula(params),
  }
}
