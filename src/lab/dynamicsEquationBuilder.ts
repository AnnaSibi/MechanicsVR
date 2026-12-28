// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import {
  DEFAULT_DYNAMICS_PARAMS,
  G,
  pulleyInertia,
  solveDynamics,
  type DynamicsParams,
  type DynamicsSolution,
} from './dynamicsSystem'

export const EQUATION_COUNT = 31
export const NEWTON_EQUATION_COUNT = 21
export const FRICTION_EQUATION_COUNT = 1
export const CONSTRAINT_EQUATION_COUNT = 9

export type EquationKind = 'newton' | 'friction' | 'constraint'

/** Fizycznie analogiczne schematy równań. Quiz 1 z 4 odblokowuje się dopiero po zaliczeniu innego równania tego samego typu. */
export type EquationType =
  | 'incline-translation'
  | 'incline-normal'
  | 'vertical-translation'
  | 'pulley-fx'
  | 'pulley-fy'
  | 'moment-rolling-resistance'
  | 'moment-rotation'
  | 'sliding-friction'
  | 'rolling-no-slip'
  | 'thread-speed-doubled'
  | 'pulley-thread'
  | 'mass-thread'
  | 'yoyo-fixed-thread'

export type TermId = string

export type SignedTerm = {
  id: TermId
  sign: 1 | -1
}

export type EquationSide = SignedTerm[]

export type EquationDistractors = {
  left: TermId[]
  right: TermId[]
}

export type DynamicsEquation = {
  id: string
  body: number
  indexOnBody: number
  indexInKind: number
  kind: EquationKind
  equationType: EquationType
  pair?: [number, number | 'ceiling']
  thread?: number
  prompt: string
  hint: string
  left: EquationSide
  right: EquationSide
  leftDistractors: TermId[]
  rightDistractors: TermId[]
  palette: TermId[]
}

export type TermDef = {
  id: TermId
  label: string
  highlight: string | null
  group: 'left' | 'right'
}

export type CheckKind =
  | 'ok'
  | 'empty'
  | 'missing'
  | 'extra'
  | 'sign'
  | 'rhs'
  | 'mismatch'

export type CheckResult = {
  ok: boolean
  kind: CheckKind
  message: string
}

export type BuilderProgress = {
  solved: Record<string, { left: EquationSide; right: EquationSide }>
}

const t = (id: TermId, sign: 1 | -1 = 1): SignedTerm => ({ id, sign })

export const TERMS: Record<TermId, TermDef> = {
  '0': { id: '0', label: '0', highlight: null, group: 'right' },
  S1: { id: 'S1', label: 'S1', highlight: 'S1', group: 'left' },
  S2: { id: 'S2', label: 'S2', highlight: 'S2', group: 'left' },
  S3: { id: 'S3', label: 'S3', highlight: 'S3', group: 'left' },
  S4: { id: 'S4', label: 'S4', highlight: 'S4', group: 'left' },
  S5: { id: 'S5', label: 'S5', highlight: 'S5', group: 'left' },
  S6: { id: 'S6', label: 'S6', highlight: 'S6', group: 'left' },
  S7: { id: 'S7', label: 'S7', highlight: 'S7', group: 'left' },
  S8: { id: 'S8', label: 'S8', highlight: 'S8', group: 'left' },
  S9: { id: 'S9', label: 'S9', highlight: 'S9', group: 'left' },
  T1: { id: 'T1', label: 'T1', highlight: 'T1', group: 'left' },
  T2: { id: 'T2', label: 'T2', highlight: 'T2', group: 'left' },
  N1: { id: 'N1', label: 'N1', highlight: 'N1', group: 'left' },
  N2: { id: 'N2', label: 'N2', highlight: 'N2', group: 'left' },
  R3x: { id: 'R3x', label: 'R3x', highlight: 'R3x', group: 'left' },
  R3y: { id: 'R3y', label: 'R3y', highlight: 'R3y', group: 'left' },
  R4x: { id: 'R4x', label: 'R4x', highlight: 'R4x', group: 'left' },
  R4y: { id: 'R4y', label: 'R4y', highlight: 'R4y', group: 'left' },
  R6x: { id: 'R6x', label: 'R6x', highlight: 'R6x', group: 'left' },
  R6y: { id: 'R6y', label: 'R6y', highlight: 'R6y', group: 'left' },
  R7x: { id: 'R7x', label: 'R7x', highlight: 'R7x', group: 'left' },
  R7y: { id: 'R7y', label: 'R7y', highlight: 'R7y', group: 'left' },
  a1: { id: 'a1', label: 'a1', highlight: 'a1', group: 'right' },
  a5: { id: 'a5', label: 'a5', highlight: 'a5', group: 'right' },
  a8: { id: 'a8', label: 'a8', highlight: 'a8', group: 'right' },
  a9: { id: 'a9', label: 'a9', highlight: 'a9', group: 'right' },
  e2r2: { id: 'e2r2', label: 'ε2 r2', highlight: 'e2', group: 'right' },
  e3R3: { id: 'e3R3', label: 'ε3 R3', highlight: 'e2', group: 'right' },
  e3r3: { id: 'e3r3', label: 'ε3 r3', highlight: 'S3', group: 'right' },
  e4R4: { id: 'e4R4', label: 'ε4 R4', highlight: 'S3', group: 'right' },
  e4r4: { id: 'e4r4', label: 'ε4 r4', highlight: 'S4', group: 'right' },
  e6R6: { id: 'e6R6', label: 'ε6 R6', highlight: 'S5', group: 'right' },
  e6r6: { id: 'e6r6', label: 'ε6 r6', highlight: 'S6', group: 'right' },
  e7R7: { id: 'e7R7', label: 'ε7 R7', highlight: 'S6', group: 'right' },
  e7r7: { id: 'e7r7', label: 'ε7 r7', highlight: 'S7', group: 'right' },
  e9r9: { id: 'e9r9', label: 'ε9 r9', highlight: 'a9', group: 'right' },
  '2e2r2': { id: '2e2r2', label: '2 ε2 r2', highlight: 'S2', group: 'right' },
  '2e9r9': { id: '2e9r9', label: '2 ε9 r9', highlight: 'S8', group: 'right' },
  m1gsin: { id: 'm1gsin', label: 'm1 g sin α', highlight: 'G1', group: 'left' },
  m1gcos: { id: 'm1gcos', label: 'm1 g cos α', highlight: 'G1', group: 'right' },
  m1a1: { id: 'm1a1', label: 'm1 a1', highlight: 'a1', group: 'right' },
  m2gsin: { id: 'm2gsin', label: 'm2 g sin α', highlight: 'G2', group: 'left' },
  m2gcos: { id: 'm2gcos', label: 'm2 g cos α', highlight: 'G2', group: 'right' },
  m2a1: { id: 'm2a1', label: 'm2 a1', highlight: 'a1', group: 'right' },
  muN1: { id: 'muN1', label: 'μ N1', highlight: 'N1', group: 'right' },
  N2f: { id: 'N2f', label: 'f N2', highlight: 'N2', group: 'left' },
  S2r2: { id: 'S2r2', label: 'S2 r2', highlight: 'S2', group: 'left' },
  T2r2: { id: 'T2r2', label: 'T2 r2', highlight: 'T2', group: 'left' },
  I2e2: { id: 'I2e2', label: '½ m2 r2² ε2', highlight: 'e2', group: 'right' },
  S2cos: { id: 'S2cos', label: 'S2 cos α', highlight: 'S2', group: 'left' },
  S2sin: { id: 'S2sin', label: 'S2 sin α', highlight: 'S2', group: 'left' },
  m3M3g: { id: 'm3M3g', label: '(m3+M3) g', highlight: 'G3', group: 'left' },
  S2R3: { id: 'S2R3', label: 'S2 R3', highlight: 'S2', group: 'left' },
  S3r3: { id: 'S3r3', label: 'S3 r3', highlight: 'S3', group: 'left' },
  I3e3: { id: 'I3e3', label: 'I3 ε3', highlight: 'e3', group: 'right' },
  m4M4g: { id: 'm4M4g', label: '(m4+M4) g', highlight: 'G4', group: 'left' },
  S3R4: { id: 'S3R4', label: 'S3 R4', highlight: 'S3', group: 'left' },
  S4r4: { id: 'S4r4', label: 'S4 r4', highlight: 'S4', group: 'left' },
  S5R4: { id: 'S5R4', label: 'S5 R4', highlight: 'S5', group: 'left' },
  I4e4: { id: 'I4e4', label: 'I4 ε4', highlight: 'e4', group: 'right' },
  m5g: { id: 'm5g', label: 'm5 g', highlight: 'G5', group: 'left' },
  m5a5: { id: 'm5a5', label: 'm5 a5', highlight: 'a5', group: 'right' },
  m6M6g: { id: 'm6M6g', label: '(m6+M6) g', highlight: 'G6', group: 'left' },
  S5R6: { id: 'S5R6', label: 'S5 R6', highlight: 'S5', group: 'left' },
  S6r6: { id: 'S6r6', label: 'S6 r6', highlight: 'S6', group: 'left' },
  I6e6: { id: 'I6e6', label: 'I6 ε6', highlight: 'e6', group: 'right' },
  m7M7g: { id: 'm7M7g', label: '(m7+M7) g', highlight: 'G7', group: 'left' },
  S6R7: { id: 'S6R7', label: 'S6 R7', highlight: 'S6', group: 'left' },
  S7r7: { id: 'S7r7', label: 'S7 r7', highlight: 'S7', group: 'left' },
  S8r7: { id: 'S8r7', label: 'S8 r7', highlight: 'S8', group: 'left' },
  I7e7: { id: 'I7e7', label: 'I7 ε7', highlight: 'e7', group: 'right' },
  m8g: { id: 'm8g', label: 'm8 g', highlight: 'G8', group: 'left' },
  m8a8: { id: 'm8a8', label: 'm8 a8', highlight: 'a8', group: 'right' },
  m9g: { id: 'm9g', label: 'm9 g', highlight: 'G9', group: 'left' },
  m9a9: { id: 'm9a9', label: 'm9 a9', highlight: 'a9', group: 'right' },
  S9r9: { id: 'S9r9', label: 'S9 r9', highlight: 'S9', group: 'left' },
  S8r9: { id: 'S8r9', label: 'S8 r9', highlight: 'S8', group: 'left' },
  I9e9: { id: 'I9e9', label: '½ m9 r9² ε9', highlight: 'e9', group: 'right' },
  m3a1: { id: 'm3a1', label: 'm3 a1', highlight: 'a1', group: 'right' },
  m4a1: { id: 'm4a1', label: 'm4 a1', highlight: 'a1', group: 'right' },
  m6a1: { id: 'm6a1', label: 'm6 a1', highlight: 'a1', group: 'right' },
  m7a1: { id: 'm7a1', label: 'm7 a1', highlight: 'a1', group: 'right' },
  m8a5: { id: 'm8a5', label: 'm8 a5', highlight: 'a5', group: 'right' },
  m5a8: { id: 'm5a8', label: 'm5 a8', highlight: 'a8', group: 'right' },
  m9a8: { id: 'm9a8', label: 'm9 a8', highlight: 'a8', group: 'right' },
  muN2: { id: 'muN2', label: 'μ N2', highlight: 'N2', group: 'right' },
  musN2: { id: 'musN2', label: 'μs N2', highlight: 'N2', group: 'right' },
  muN1cos: { id: 'muN1cos', label: 'μ N1 cos α', highlight: 'N1', group: 'right' },
  r2N2: { id: 'r2N2', label: 'r2 N2', highlight: 'N2', group: 'left' },
  S2r3: { id: 'S2r3', label: 'S2 r3', highlight: 'S2', group: 'left' },
  S3R3: { id: 'S3R3', label: 'S3 R3', highlight: 'S3', group: 'left' },
  S5r4: { id: 'S5r4', label: 'S5 r4', highlight: 'S5', group: 'left' },
  S3r4: { id: 'S3r4', label: 'S3 r4', highlight: 'S3', group: 'left' },
  S4R4: { id: 'S4R4', label: 'S4 R4', highlight: 'S4', group: 'left' },
  S6R6: { id: 'S6R6', label: 'S6 R6', highlight: 'S6', group: 'left' },
  S5r6: { id: 'S5r6', label: 'S5 r6', highlight: 'S5', group: 'left' },
  S6r7: { id: 'S6r7', label: 'S6 r7', highlight: 'S6', group: 'left' },
  S7R7: { id: 'S7R7', label: 'S7 R7', highlight: 'S7', group: 'left' },
  S8R7: { id: 'S8R7', label: 'S8 R7', highlight: 'S8', group: 'left' },
}

function eq(
  body: number,
  indexOnBody: number,
  kind: EquationKind,
  prompt: string,
  hint: string,
  left: EquationSide,
  right: EquationSide,
  distractors: EquationDistractors,
  pair?: [number, number | 'ceiling'],
  thread?: number,
): DynamicsEquation {
  const leftRequired = left.map((item) => item.id).filter((id) => id !== '0')
  const rightRequired = right.map((item) => item.id)
  const leftDistractors = unique(distractors.left.filter((id) => !leftRequired.includes(id) && !rightRequired.includes(id)))
  const rightDistractors = unique(distractors.right.filter((id) => !leftRequired.includes(id) && !rightRequired.includes(id)))
  const palette = unique([...leftRequired, ...rightRequired, ...leftDistractors, ...rightDistractors, '0'])
  return {
    id: `${body}.${indexOnBody}`,
    body,
    indexOnBody,
    indexInKind: 0,
    kind,
    equationType: 'incline-translation',
    pair,
    thread,
    prompt,
    hint,
    left,
    right,
    leftDistractors,
    rightDistractors,
    palette,
  }
}

function unique(ids: TermId[]): TermId[] {
  const seen = new Set<TermId>()
  const out: TermId[] = []
  for (const id of ids) {
    if (seen.has(id) || !TERMS[id]) continue
    seen.add(id)
    out.push(id)
  }
  return out
}

export const DYNAMICS_EQUATIONS: DynamicsEquation[] = [
  eq(1, 1, 'newton', 'Zbierz siły klocka 1 wzdłuż równi. Dodatnie a1 jest w dół deski.', 'Patrz na G1, T1, S1 i zieloną strzałkę a1. Ciężar wzdłuż równi zależy od sin α.', [t('m1gsin'), t('T1', -1), t('S1', -1)], [t('m1a1')], { left: ['m1gcos', 'N1', 'T2', 'S2'], right: ['m1gcos', 'm2a1', '0', 'I2e2'] }),
  eq(1, 2, 'newton', 'Zbierz siły klocka 1 prostopadle do równi. Klocek nie odrywa się od deski.', 'N1 równoważy składową ciężaru prostopadłą do równi, czyli m1 g cos α.', [t('N1')], [t('m1gcos')], { left: ['m1gsin', 'T1', 'S1', 'N2'], right: ['m1gsin', 'm1a1', '0', 'm2gcos'] }),
  eq(1, 3, 'friction', 'Jak tarcie ślizgowe klocka 1 wiąże się z dociskiem do równi?', 'Klocek ślizga się po równi, więc T1 = μ N1. Siła T1 jest przeciwna do poślizgu klocka.', [t('T1')], [t('muN1')], { left: ['T2', 'N1', 'S1', 'N2f'], right: ['muN2', 'N2f', 'muN1cos', 'm1gsin'] }),

  eq(2, 1, 'newton', 'Zbierz siły walca 2 wzdłuż równi. Obie nici i tarcie są na schemacie.', 'S1 ciągnie walec w dół równi, S2 i T2 w górę. Składowa ciężaru to m2 g sin α.', [t('S1'), t('S2', -1), t('m2gsin'), t('T2', -1)], [t('m2a1')], { left: ['S3', 'T1', 'N2', 'm2gcos'], right: ['m1a1', 'm2gcos', '0', 'I2e2'] }),
  eq(2, 2, 'newton', 'Zbierz siły walca 2 prostopadle do równi.', 'N2 równoważy m2 g cos α. Walec zostaje na desce.', [t('N2')], [t('m2gcos')], { left: ['N1', 'T2', 'm2gsin', 'S1'], right: ['m2gsin', 'm2a1', '0', 'm1gcos'] }),
  eq(2, 3, 'newton', 'Zbierz momenty walca 2 względem środka. Uwzględnij opór toczenia z ramieniem f.', 'N2 jest przesunięte o f w stronę toczenia i daje moment −f N2 przeciwny do ε2. S2 r2 i T2 r2 też kręcą walcem. T2 to tarcie przyczepności z więzu, nie μs N2.', [t('N2f', -1), t('S2r2', -1), t('T2r2')], [t('I2e2')], { left: ['r2N2', 'muN2', 'T2', 'N2'], right: ['0', 'm2a1', 'e2r2', 'I3e3'] }),
  eq(2, 4, 'constraint', 'Który więz toczenia łączy a1 z obrotem walca 2?', 'Bez poślizgu przyspieszenie środka i ε2 r2 opisują ten sam ruch. T2 wynika z tego więzu. Warunek |T2| ≤ μs N2 sprawdza przyczepność, a opór toczenia to osobny moment f N2.', [t('a1')], [t('e2r2')], { left: ['a5', '2e2r2', 'S2'], right: ['2e2r2', 'e3R3', 'a5'] }, [1, 2], 1),

  eq(3, 1, 'newton', 'Zbierz siły koła 3 w poziomie. Nić S2 schodzi z równi pod kątem α.', 'S2 ciągnie koło 3 w dół równi, więc w poziomie zostaje składowa S2 cos α oraz reakcja R3x.', [t('S2cos'), t('R3x')], [t('0')], { left: ['S2sin', 'S3', 'R3y', 'S2'], right: ['m3a1', 'I3e3', 'R4x', 'S2cos'] }),
  eq(3, 2, 'newton', 'Zbierz siły koła 3 w pionie. Uwzględnij ciężar obu stopni.', 'S2 ciągnie koło 3 w dół, więc składowa S2 sin α wchodzi ze znakiem minus. S3, R3y i ciężar (m3+M3) g zamykają bilans.', [t('S2sin', -1), t('S3', -1), t('R3y'), t('m3M3g', -1)], [t('0')], { left: ['S2cos', 'R3x', 'S4', 'm4M4g'], right: ['m3a1', 'I3e3', 'N2', 'S2sin'] }),
  eq(3, 3, 'newton', 'Zbierz momenty koła 3. Obie nici mają różne ramiona.', 'S2 działa na ramieniu R3, S3 na ramieniu r3. Po drugiej stronie jest I3 ε3.', [t('S2R3'), t('S3r3')], [t('I3e3')], { left: ['S2r3', 'S3R3', 'S2', 'S3'], right: ['0', 'm3a1', 'I4e4', 'e3R3'] }),
  eq(3, 4, 'constraint', 'Porównaj prędkość nici S2 z obrotem koła 3.', 'Punkt zejścia nici z toczącego się walca 2 biegnie szybciej niż środek walca.', [t('2e2r2')], [t('e3R3')], { left: ['e2r2', 'e3r3', 'a1'], right: ['e3r3', 'e4R4', 'e2r2'] }, [2, 3], 2),

  eq(4, 1, 'newton', 'Czy oś koła 4 przenosi siłę poziomą?', 'Na schemacie koła 4 nie ma poziomej nici. Zostaje reakcja R4x.', [t('R4x')], [t('0')], { left: ['R4y', 'R3x', 'S3', 'S5'], right: ['m4a1', 'I4e4', 'R3x', 'S4'] }),
  eq(4, 2, 'newton', 'Zbierz siły koła 4 w pionie.', 'S3, S4, S5, R4y i ciężar (m4+M4) g. Sprawdź zwroty nici na rysunku.', [t('S3'), t('S4', -1), t('S5'), t('R4y'), t('m4M4g', -1)], [t('0')], { left: ['S2', 'S6', 'R3y', 'm3M3g'], right: ['m4a1', 'I4e4', 'R4x', 'S4'] }),
  eq(4, 3, 'newton', 'Zbierz momenty koła 4 względem osi.', 'S3 i S5 mają ramię R4, S4 ma ramię r4. Znak prawej strony wynika z dodatniego ε4.', [t('S3R4'), t('S4r4'), t('S5R4', -1)], [t('I4e4', -1)], { left: ['S3r4', 'S4R4', 'S5r4', 'S3'], right: ['0', 'm4a1', 'I3e3', 'I6e6'] }),
  eq(4, 4, 'constraint', 'Jak nić S3 wiąże obroty kół 3 i 4?', 'Ta sama nić schodzi z małego stopnia 3 i wchodzi na duży stopień 4.', [t('e3r3')], [t('e4R4')], { left: ['e3R3', 'e4r4', '2e2r2'], right: ['e4r4', 'e6R6', 'e3R3'] }, [3, 4], 3),

  eq(5, 1, 'newton', 'Zbierz siły klocka 5. Dodatnie a5 jest w górę.', 'W górę ciągnie S4, w dół działa m5 g.', [t('S4'), t('m5g', -1)], [t('m5a5')], { left: ['S3', 'S5', 'm8g', 'S4'], right: ['m8a8', '0', 'I4e4', 'm8a5'] }),
  eq(5, 2, 'constraint', 'Jak ruch klocka 5 wiąże się z obrotem koła 4?', 'Nić S4 nawija się na mały stopień r4.', [t('a5')], [t('e4r4')], { left: ['a8', 'a1', 'e4R4'], right: ['e4R4', 'e7r7', 'a8'] }, [4, 5], 4),

  eq(6, 1, 'newton', 'Czy oś koła 6 przenosi siłę poziomą?', 'Nici S5 i S6 są pionowe. Zostaje R6x.', [t('R6x')], [t('0')], { left: ['R6y', 'R4x', 'S5', 'S6'], right: ['m6a1', 'I6e6', 'R7x', 'R6y'] }),
  eq(6, 2, 'newton', 'Zbierz siły koła 6 w pionie.', 'Obie nici ciągną w dół. R6y i ciężar (m6+M6) g zamykają bilans.', [t('S5', -1), t('S6', -1), t('R6y'), t('m6M6g', -1)], [t('0')], { left: ['S4', 'S7', 'R4y', 'm4M4g'], right: ['m6a1', 'I6e6', 'R6x', 'S7'] }),
  eq(6, 3, 'newton', 'Zbierz momenty koła 6. Zwróć uwagę na nawinięcie S5 i S6.', 'S5 ma ramię R6, S6 ma ramię r6. Dodatnie ε6 jest zgodne z ruchem wskazówek.', [t('S5R6'), t('S6r6', -1)], [t('I6e6')], { left: ['S5r6', 'S6R6', 'S5', 'S6'], right: ['0', 'm6a1', 'I4e4', 'I7e7'] }),
  eq(6, 4, 'constraint', 'Jak nić S5 wiąże obroty kół 4 i 6?', 'Przy zgodnych rysunkach obrotu znaki ε4 i ε6 są przeciwne.', [t('e4R4')], [t('e6R6', -1)], { left: ['e4r4', 'e6r6', 'e3r3'], right: ['e6r6', 'e7R7', 'e4r4'] }, [4, 6], 5),

  eq(7, 1, 'newton', 'Czy oś koła 7 przenosi siłę poziomą?', 'Nici S6, S7 i S8 są pionowe. Zostaje R7x.', [t('R7x')], [t('0')], { left: ['R7y', 'R6x', 'S6', 'S7'], right: ['m7a1', 'I7e7', 'S8', 'R7y'] }),
  eq(7, 2, 'newton', 'Zbierz siły koła 7 w pionie.', 'S6 przychodzi z góry, S7 i S8 odchodzą w dół. R7y i ciężar (m7+M7) g zamykają bilans.', [t('S6'), t('S7', -1), t('S8', -1), t('R7y'), t('m7M7g', -1)], [t('0')], { left: ['S5', 'S9', 'R6y', 'm6M6g'], right: ['m7a1', 'I7e7', 'R7x', 'S9'] }),
  eq(7, 3, 'newton', 'Zbierz momenty koła 7. Duży i mały stopień mają różne ramiona.', 'S6 na prawym brzegu R7 i S7 na lewym brzegu r7 dają moment przeciwny do dodatniego ε7, a S8 na prawym brzegu r7 moment zgodny z ε7.', [t('S6R7', -1), t('S7r7', -1), t('S8r7')], [t('I7e7')], { left: ['S6r7', 'S7R7', 'S8R7', 'S6'], right: ['0', 'm7a1', 'I6e6', 'I9e9'] }),
  eq(7, 4, 'constraint', 'Jak nić S6 wiąże obroty kół 6 i 7?', 'S6 schodzi z lewego brzegu r6 i wchodzi na prawy brzeg R7.', [t('e6r6')], [t('e7R7', -1)], { left: ['e6R6', 'e7r7', 'e4R4'], right: ['e7r7', 'e6R6', '2e9r9'] }, [6, 7], 6),

  eq(8, 1, 'newton', 'Zbierz siły klocka 8. Dodatnie a8 jest w górę.', 'W górę ciągnie S7, w dół działa m8 g.', [t('S7'), t('m8g', -1)], [t('m8a8')], { left: ['S6', 'S8', 'm5g', 'm9g'], right: ['m5a5', '0', 'I7e7', 'm5a8'] }),
  eq(8, 2, 'constraint', 'Jak ruch klocka 8 wiąże się z obrotem koła 7?', 'Nić S7 nawija się na lewy brzeg małego stopnia r7.', [t('a8')], [t('e7r7')], { left: ['a5', 'a9', 'e7R7'], right: ['e7R7', 'e4r4', 'a9'] }, [7, 8], 7),

  eq(9, 1, 'newton', 'Zbierz siły jojo 9. Dodatnie a9 jest w dół.', 'S8 i S9 ciągną w górę, ciężar m9 g w dół.', [t('S8'), t('S9'), t('m9g', -1)], [t('m9a9', -1)], { left: ['S7', 'm8g', 'S6', 'S8'], right: ['m8a8', '0', 'I9e9', 'm9a8'] }),
  eq(9, 2, 'newton', 'Zbierz momenty jojo 9 względem środka.', 'S9 i S8 mają to samo ramię r9, ale przeciwne zwroty momentu.', [t('S9r9'), t('S8r9', -1)], [t('I9e9')], { left: ['S8', 'S9', 'm9g', 'S7r7'], right: ['0', 'm9a9', 'I7e7', 'e9r9'] }),
  eq(9, 3, 'constraint', 'Jak zjazd jojo 9 wiąże się z jego obrotem?', 'Środek jojo i odwijanie nici S9 opisują ten sam ruch.', [t('a9')], [t('e9r9')], { left: ['a8', 'a1', '2e9r9'], right: ['2e9r9', 'e7r7', 'a8'] }, [9, 'ceiling'], 9),
  eq(9, 4, 'constraint', 'Porównaj prędkość nici S8 z obrotem koła 7.', 'Jojo wisi na nici nieruchomej S9, więc swobodna nić S8 biegnie szybciej niż środek.', [t('2e9r9')], [t('e7r7')], { left: ['e9r9', 'e7R7', 'a9'], right: ['e9r9', 'e7R7', '2e2r2'] }, [7, 9], 8),
]

/**
 * Typy dobrane dydaktycznie:
 * - moment walca 2 zostaje osobno, bo zawiera opór toczenia −f N2;
 * - tarcie ślizgowe T1 = μ N1 nie dzieli typu z oporem toczenia;
 * - więzy toczenia, jojo na nieruchomej nici i podwojona prędkość nici są osobne od zwykłych więzów nici.
 */
export const EQUATION_TYPE_BY_ID: Record<string, EquationType> = {
  '1.1': 'incline-translation',
  '1.2': 'incline-normal',
  '1.3': 'sliding-friction',
  '2.1': 'incline-translation',
  '2.2': 'incline-normal',
  '2.3': 'moment-rolling-resistance',
  '2.4': 'rolling-no-slip',
  '3.1': 'pulley-fx',
  '3.2': 'pulley-fy',
  '3.3': 'moment-rotation',
  '3.4': 'thread-speed-doubled',
  '4.1': 'pulley-fx',
  '4.2': 'pulley-fy',
  '4.3': 'moment-rotation',
  '4.4': 'pulley-thread',
  '5.1': 'vertical-translation',
  '5.2': 'mass-thread',
  '6.1': 'pulley-fx',
  '6.2': 'pulley-fy',
  '6.3': 'moment-rotation',
  '6.4': 'pulley-thread',
  '7.1': 'pulley-fx',
  '7.2': 'pulley-fy',
  '7.3': 'moment-rotation',
  '7.4': 'pulley-thread',
  '8.1': 'vertical-translation',
  '8.2': 'mass-thread',
  '9.1': 'vertical-translation',
  '9.2': 'moment-rotation',
  '9.3': 'yoyo-fixed-thread',
  '9.4': 'thread-speed-doubled',
}

for (const equation of DYNAMICS_EQUATIONS) {
  const equationType = EQUATION_TYPE_BY_ID[equation.id]
  if (!equationType) throw new Error(`Brak typu równania: ${equation.id}`)
  equation.equationType = equationType
}

for (const kind of ['newton', 'friction', 'constraint'] as const) {
  equationsOfKind(kind).forEach((equation, index) => {
    equation.indexInKind = index + 1
  })
}

export const EQUATIONS_BY_BODY: Record<number, DynamicsEquation[]> = DYNAMICS_EQUATIONS.reduce(
  (acc, equation) => {
    acc[equation.body] = [...(acc[equation.body] ?? []), equation]
    return acc
  },
  {} as Record<number, DynamicsEquation[]>,
)

export function equationsOfKind(kind: EquationKind): DynamicsEquation[] {
  return DYNAMICS_EQUATIONS.filter((equation) => equation.kind === kind)
}

export function equationsOfType(equationType: EquationType): DynamicsEquation[] {
  return DYNAMICS_EQUATIONS.filter((equation) => equation.equationType === equationType)
}

/** Quiz tylko wtedy, gdy inne równanie tego samego typu jest już zaliczone. Sam skok do dalszego równania nie wystarcza. */
export function isAnalogQuizMode(equation: DynamicsEquation, progress: BuilderProgress): boolean {
  if (progress.solved[equation.id]) return false
  return equationsOfType(equation.equationType).some((other) => other.id !== equation.id && Boolean(progress.solved[other.id]))
}

export function emptyProgress(): BuilderProgress {
  return { solved: {} }
}

export function solvedCount(progress: BuilderProgress, kind?: EquationKind): number {
  const list = kind ? equationsOfKind(kind) : DYNAMICS_EQUATIONS
  return list.filter((equation) => progress.solved[equation.id]).length
}

export function bodySolvedCount(progress: BuilderProgress, body: number, kind?: EquationKind): number {
  return (EQUATIONS_BY_BODY[body] ?? [])
    .filter((equation) => (kind ? equation.kind === kind : true))
    .filter((equation) => progress.solved[equation.id]).length
}

export function isBodyComplete(progress: BuilderProgress, body: number, kind?: EquationKind): boolean {
  const list = (EQUATIONS_BY_BODY[body] ?? []).filter((equation) => (kind ? equation.kind === kind : true))
  return list.length > 0 && list.every((equation) => progress.solved[equation.id])
}

export function nextOpenEquation(progress: BuilderProgress, body: number, kind?: EquationKind): DynamicsEquation | null {
  return (EQUATIONS_BY_BODY[body] ?? []).find((equation) => (kind ? equation.kind === kind : true) && !progress.solved[equation.id]) ?? null
}

export function equationById(id: string | null | undefined): DynamicsEquation | null {
  if (!id) return null
  return DYNAMICS_EQUATIONS.find((equation) => equation.id === id) ?? null
}

export function equationTouchId(id: string): string {
  return `eq-${id}`
}

export function kindCount(kind: EquationKind): number {
  return equationsOfKind(kind).length
}

export function equationCursorLabel(equation: DynamicsEquation): string {
  if (equation.kind === 'constraint') return `Więz ${equation.indexInKind} / ${CONSTRAINT_EQUATION_COUNT}`
  if (equation.kind === 'friction') return `Równanie tarcia ${equation.indexInKind} / ${FRICTION_EQUATION_COUNT}`
  return `Równanie ${equation.indexInKind} / ${NEWTON_EQUATION_COUNT}`
}

export function firstUnsolvedOfKind(progress: BuilderProgress, kind: EquationKind): DynamicsEquation | null {
  return equationsOfKind(kind).find((equation) => !progress.solved[equation.id]) ?? equationsOfKind(kind)[0] ?? null
}

export function nextUnsolvedOfKind(
  progress: BuilderProgress,
  kind: EquationKind,
  afterId?: string | null,
): DynamicsEquation | null {
  const list = equationsOfKind(kind)
  if (!list.length) return null
  const start = afterId ? Math.max(0, list.findIndex((equation) => equation.id === afterId) + 1) : 0
  for (let offset = 0; offset < list.length; offset += 1) {
    const equation = list[(start + offset) % list.length]
    if (!progress.solved[equation.id]) return equation
  }
  return list[Math.min(start, list.length - 1)] ?? list[0]
}

export function neighborEquation(kind: EquationKind, currentId: string | null, dir: -1 | 1): DynamicsEquation | null {
  const list = equationsOfKind(kind)
  if (!list.length) return null
  const index = currentId ? list.findIndex((equation) => equation.id === currentId) : 0
  const next = Math.min(list.length - 1, Math.max(0, (index < 0 ? 0 : index) + dir))
  return list[next] ?? null
}

export function distractorIds(equation: DynamicsEquation): { left: TermId[]; right: TermId[] } {
  return { left: [...equation.leftDistractors], right: [...equation.rightDistractors] }
}

export function formatSide(side: EquationSide): string {
  const visible = side.filter((item) => item.id !== '0' || side.length === 1)
  if (!visible.length) return '…'
  return visible
    .map((item, index) => {
      const label = TERMS[item.id]?.label ?? item.id
      if (index === 0) return item.sign < 0 ? `−${label}` : label
      return item.sign < 0 ? ` − ${label}` : ` + ${label}`
    })
    .join('')
}

export function formatEquation(left: EquationSide, right: EquationSide): string {
  return `${formatSide(left)} = ${formatSide(right)}`
}

export function canonicalFormula(equation: DynamicsEquation): string {
  return formatEquation(equation.left, equation.right)
}

export function termHighlight(id: TermId): string | null {
  return TERMS[id]?.highlight ?? null
}

export function paletteGroups(equation: DynamicsEquation): { left: TermId[]; right: TermId[] } {
  const leftRequired = equation.left.map((item) => item.id).filter((id) => id !== '0')
  const rightRequired = equation.right.map((item) => item.id)
  return {
    left: unique([...leftRequired, ...equation.leftDistractors]),
    right: unique([...rightRequired, ...equation.rightDistractors]),
  }
}

function addCoeff(map: Map<TermId, number>, id: TermId, value: number) {
  if (id === '0' || Math.abs(value) < 1e-12) return
  map.set(id, (map.get(id) ?? 0) + value)
  if (Math.abs(map.get(id) ?? 0) < 1e-12) map.delete(id)
}

export function residualOf(left: EquationSide, right: EquationSide): Map<TermId, number> {
  const map = new Map<TermId, number>()
  for (const item of left) addCoeff(map, item.id, item.sign)
  for (const item of right) addCoeff(map, item.id, -item.sign)
  return map
}

function scaleResidual(map: Map<TermId, number>, factor: number): Map<TermId, number> {
  const out = new Map<TermId, number>()
  for (const [id, value] of map) addCoeff(out, id, value * factor)
  return out
}

function residualsEqual(a: Map<TermId, number>, b: Map<TermId, number>): boolean {
  if (a.size !== b.size) return false
  for (const [id, value] of a) {
    if (Math.abs((b.get(id) ?? 0) - value) > 1e-9) return false
  }
  return true
}

export function equationsEquivalent(
  leftA: EquationSide,
  rightA: EquationSide,
  leftB: EquationSide,
  rightB: EquationSide,
): boolean {
  const a = residualOf(leftA, rightA)
  const b = residualOf(leftB, rightB)
  if (a.size === 0 || b.size === 0) return a.size === 0 && b.size === 0 && leftA.length + rightA.length > 0
  if (residualsEqual(a, b)) return true
  const first = [...a.keys()][0]
  const scale = (b.get(first) ?? 0) / (a.get(first) ?? 1)
  if (!Number.isFinite(scale) || Math.abs(scale) < 1e-12) return false
  return residualsEqual(scaleResidual(a, scale), b)
}

function idsOf(side: EquationSide): Set<TermId> {
  return new Set(side.filter((item) => item.id !== '0').map((item) => item.id))
}

function allIds(left: EquationSide, right: EquationSide): Set<TermId> {
  return new Set([...idsOf(left), ...idsOf(right)])
}

function labelList(ids: TermId[]): string {
  return ids.map((id) => TERMS[id]?.label ?? id).join(', ')
}

export function checkEquation(equation: DynamicsEquation, left: EquationSide, right: EquationSide): CheckResult {
  if (!left.length || !right.length) {
    return { ok: false, kind: 'empty', message: 'Ułóż lewą i prawą stronę równania, potem naciśnij Sprawdź.' }
  }
  if (equationsEquivalent(left, right, equation.left, equation.right)) {
    return { ok: true, kind: 'ok', message: 'Równanie jest poprawne. Możesz przejść do następnego.' }
  }

  const expected = allIds(equation.left, equation.right)
  const got = allIds(left, right)
  const missing = [...expected].filter((id) => !got.has(id))
  const extra = [...got].filter((id) => !expected.has(id))
  if (missing.length) {
    return {
      ok: false,
      kind: 'missing',
      message: `Brakuje składnika: ${labelList(missing)}. Sprawdź wektory na schemacie 3D.`,
    }
  }
  if (extra.length) {
    return {
      ok: false,
      kind: 'extra',
      message: `Nadmiarowy składnik: ${labelList(extra)}. Ta bryła go nie potrzebuje w tym równaniu.`,
    }
  }

  const expectedRight = idsOf(equation.right)
  const gotRight = idsOf(right)
  const rhsMoved =
    [...expectedRight].some((id) => !gotRight.has(id) && idsOf(left).has(id)) ||
    [...gotRight].some((id) => expected.has(id) && !expectedRight.has(id) && idsOf(equation.left).has(id))
  if (rhsMoved && ![...expectedRight].every((id) => gotRight.has(id) || idsOf(left).has(id))) {
    return {
      ok: false,
      kind: 'rhs',
      message: 'Prawa strona nie zgadza się z ruchem albo z zerem po drugiej stronie. Porównaj ze strzałką przyspieszenia.',
    }
  }

  const flipped = residualOf(
    left.map((item) => ({ ...item, sign: (item.sign * -1) as 1 | -1 })),
    right.map((item) => ({ ...item, sign: (item.sign * -1) as 1 | -1 })),
  )
  const expectedResidual = residualOf(equation.left, equation.right)
  const sameAbs =
    flipped.size === expectedResidual.size &&
    [...expectedResidual.keys()].every((id) => Math.abs(Math.abs(flipped.get(id) ?? 0) - Math.abs(expectedResidual.get(id) ?? 0)) < 1e-9)
  if (sameAbs || [...expected].some((id) => Math.abs((residualOf(left, right).get(id) ?? 0) + (expectedResidual.get(id) ?? 0)) < 1e-9 && (residualOf(left, right).get(id) ?? 0) !== (expectedResidual.get(id) ?? 0))) {
    return {
      ok: false,
      kind: 'sign',
      message: 'Składniki są właściwe, ale któryś znak jest przeciwny. Sprawdź zwrot wektora na schemacie.',
    }
  }

  if (rhsMoved) {
    return {
      ok: false,
      kind: 'rhs',
      message: 'Błędna prawa strona. Składniki ruchu albo zero powinny stać po właściwej stronie równania.',
    }
  }

  return {
    ok: false,
    kind: 'mismatch',
    message: 'To jeszcze nie jest równanie tej bryły. Porównaj znaki i strony z wektorami w 3D.',
  }
}

export function markSolved(
  progress: BuilderProgress,
  equation: DynamicsEquation,
  left: EquationSide,
  right: EquationSide,
): BuilderProgress {
  return {
    solved: {
      ...progress.solved,
      [equation.id]: { left: left.map((item) => ({ ...item })), right: right.map((item) => ({ ...item })) },
    },
  }
}

export function resetEquation(progress: BuilderProgress, equationId: string): BuilderProgress {
  const solved = { ...progress.solved }
  delete solved[equationId]
  return { solved }
}

export function termValue(id: TermId, params: DynamicsParams, q: DynamicsSolution): number {
  const s = Math.sin(params.alpha)
  const c = Math.cos(params.alpha)
  const I2 = 0.5 * params.m2 * params.r2 * params.r2
  const I3 = pulleyInertia(params.m3, params.r3, params.M3, params.R3)
  const I4 = pulleyInertia(params.m4, params.r4, params.M4, params.R4)
  const I6 = pulleyInertia(params.m6, params.r6, params.M6, params.R6)
  const I7 = pulleyInertia(params.m7, params.r7, params.M7, params.R7)
  const I9 = 0.5 * params.m9 * params.r9 * params.r9
  switch (id) {
    case '0':
      return 0
    case 'S1':
      return q.S1
    case 'S2':
      return q.S2
    case 'S3':
      return q.S3
    case 'S4':
      return q.S4
    case 'S5':
      return q.S5
    case 'S6':
      return q.S6
    case 'S7':
      return q.S7
    case 'S8':
      return q.S8
    case 'S9':
      return q.S9
    case 'T1':
      return q.T1
    case 'T2':
      return q.T2
    case 'N1':
      return q.N1
    case 'N2':
      return q.N2
    case 'R3x':
      return q.R3x
    case 'R3y':
      return q.R3y
    case 'R4x':
      return q.R4x
    case 'R4y':
      return q.R4y
    case 'R6x':
      return q.R6x
    case 'R6y':
      return q.R6y
    case 'R7x':
      return q.R7x
    case 'R7y':
      return q.R7y
    case 'a1':
      return q.a1
    case 'a5':
      return q.a5
    case 'a8':
      return q.a8
    case 'a9':
      return q.a9
    case 'e2r2':
      return q.e2 * params.r2
    case 'e3R3':
      return q.e3 * params.R3
    case 'e3r3':
      return q.e3 * params.r3
    case 'e4R4':
      return q.e4 * params.R4
    case 'e4r4':
      return q.e4 * params.r4
    case 'e6R6':
      return q.e6 * params.R6
    case 'e6r6':
      return q.e6 * params.r6
    case 'e7R7':
      return q.e7 * params.R7
    case 'e7r7':
      return q.e7 * params.r7
    case 'e9r9':
      return q.e9 * params.r9
    case '2e2r2':
      return 2 * q.e2 * params.r2
    case '2e9r9':
      return 2 * q.e9 * params.r9
    case 'm1gsin':
      return params.m1 * G * s
    case 'm1gcos':
      return params.m1 * G * c
    case 'm1a1':
      return params.m1 * q.a1
    case 'm2gsin':
      return params.m2 * G * s
    case 'm2gcos':
      return params.m2 * G * c
    case 'm2a1':
      return params.m2 * q.a1
    case 'muN1':
      return params.mu * q.N1
    case 'N2f':
      return params.f * q.N2
    case 'S2r2':
      return q.S2 * params.r2
    case 'T2r2':
      return q.T2 * params.r2
    case 'I2e2':
      return I2 * q.e2
    case 'S2cos':
      return q.S2 * c
    case 'S2sin':
      return q.S2 * s
    case 'm3M3g':
      return (params.m3 + params.M3) * G
    case 'S2R3':
      return q.S2 * params.R3
    case 'S3r3':
      return q.S3 * params.r3
    case 'I3e3':
      return I3 * q.e3
    case 'm4M4g':
      return (params.m4 + params.M4) * G
    case 'S3R4':
      return q.S3 * params.R4
    case 'S4r4':
      return q.S4 * params.r4
    case 'S5R4':
      return q.S5 * params.R4
    case 'I4e4':
      return I4 * q.e4
    case 'm5g':
      return params.m5 * G
    case 'm5a5':
      return params.m5 * q.a5
    case 'm6M6g':
      return (params.m6 + params.M6) * G
    case 'S5R6':
      return q.S5 * params.R6
    case 'S6r6':
      return q.S6 * params.r6
    case 'I6e6':
      return I6 * q.e6
    case 'm7M7g':
      return (params.m7 + params.M7) * G
    case 'S6R7':
      return q.S6 * params.R7
    case 'S7r7':
      return q.S7 * params.r7
    case 'S8r7':
      return q.S8 * params.r7
    case 'I7e7':
      return I7 * q.e7
    case 'm8g':
      return params.m8 * G
    case 'm8a8':
      return params.m8 * q.a8
    case 'm9g':
      return params.m9 * G
    case 'm9a9':
      return params.m9 * q.a9
    case 'S9r9':
      return q.S9 * params.r9
    case 'S8r9':
      return q.S8 * params.r9
    case 'I9e9':
      return I9 * q.e9
    default:
      throw new Error(`Nieznany składnik równania: ${id}`)
  }
}

export function sideValue(side: EquationSide, params: DynamicsParams, q: DynamicsSolution): number {
  return side.reduce((sum, item) => sum + item.sign * termValue(item.id, params, q), 0)
}

export function equationResidual(
  equation: DynamicsEquation,
  params: DynamicsParams = DEFAULT_DYNAMICS_PARAMS,
  q: DynamicsSolution = solveDynamics(params).solution,
): number {
  return sideValue(equation.left, params, q) - sideValue(equation.right, params, q)
}

export function shufflePalette(ids: TermId[], seed: number): TermId[] {
  const out = [...ids]
  let state = seed % 2147483647
  if (state <= 0) state += 2147483646
  for (let i = out.length - 1; i > 0; i -= 1) {
    state = (state * 16807) % 2147483647
    const j = state % (i + 1)
    const swap = out[i]
    out[i] = out[j]
    out[j] = swap
  }
  return out
}
