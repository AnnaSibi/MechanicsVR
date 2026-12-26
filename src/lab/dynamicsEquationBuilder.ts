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

export const EQUATION_COUNT = 35

export type TermId = string

export type SignedTerm = {
  id: TermId
  sign: 1 | -1
}

export type EquationSide = SignedTerm[]

export type DynamicsEquation = {
  id: string
  body: number
  indexOnBody: number
  prompt: string
  hint: string
  left: EquationSide
  right: EquationSide
  palette: TermId[]
}

export type TermDef = {
  id: TermId
  label: string
  highlight: string | null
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
  '0': { id: '0', label: '0', highlight: null },
  S1: { id: 'S1', label: 'S1', highlight: 'S1' },
  S2: { id: 'S2', label: 'S2', highlight: 'S2' },
  S3: { id: 'S3', label: 'S3', highlight: 'S3' },
  S4: { id: 'S4', label: 'S4', highlight: 'S4' },
  S5: { id: 'S5', label: 'S5', highlight: 'S5' },
  S6: { id: 'S6', label: 'S6', highlight: 'S6' },
  S7: { id: 'S7', label: 'S7', highlight: 'S7' },
  S8: { id: 'S8', label: 'S8', highlight: 'S8' },
  S9: { id: 'S9', label: 'S9', highlight: 'S9' },
  S10: { id: 'S10', label: 'S10', highlight: 'S10' },
  S11: { id: 'S11', label: 'S11', highlight: 'S11' },
  T1: { id: 'T1', label: 'T1', highlight: 'T1' },
  T2: { id: 'T2', label: 'T2', highlight: 'T2' },
  N1: { id: 'N1', label: 'N1', highlight: 'N1' },
  N2: { id: 'N2', label: 'N2', highlight: 'N2' },
  R3x: { id: 'R3x', label: 'R3x', highlight: 'R3x' },
  R3y: { id: 'R3y', label: 'R3y', highlight: 'R3y' },
  R4x: { id: 'R4x', label: 'R4x', highlight: 'R4x' },
  R4y: { id: 'R4y', label: 'R4y', highlight: 'R4y' },
  R6x: { id: 'R6x', label: 'R6x', highlight: 'R6x' },
  R6y: { id: 'R6y', label: 'R6y', highlight: 'R6y' },
  R8x: { id: 'R8x', label: 'R8x', highlight: 'R8x' },
  R8y: { id: 'R8y', label: 'R8y', highlight: 'R8y' },
  a1: { id: 'a1', label: 'a1', highlight: 'a1' },
  a5: { id: 'a5', label: 'a5', highlight: 'a5' },
  a7: { id: 'a7', label: 'a7', highlight: 'a7' },
  a9: { id: 'a9', label: 'a9', highlight: 'a9' },
  a10: { id: 'a10', label: 'a10', highlight: 'a10' },
  e2r2: { id: 'e2r2', label: 'ε2 r2', highlight: 'e2' },
  e3R3: { id: 'e3R3', label: 'ε3 R3', highlight: 'e2' },
  e3r3: { id: 'e3r3', label: 'ε3 r3', highlight: 'S3' },
  e4R4: { id: 'e4R4', label: 'ε4 R4', highlight: 'S3' },
  e4r4: { id: 'e4r4', label: 'ε4 r4', highlight: 'S4' },
  e6R6: { id: 'e6R6', label: 'ε6 R6', highlight: 'S5' },
  e6r6: { id: 'e6r6', label: 'ε6 r6', highlight: 'S6' },
  e7r7: { id: 'e7r7', label: 'ε7 r7', highlight: 'S6' },
  e7R7: { id: 'e7R7', label: 'ε7 R7', highlight: 'S7' },
  e8R8: { id: 'e8R8', label: 'ε8 R8', highlight: 'S8' },
  e8r8: { id: 'e8r8', label: 'ε8 r8', highlight: 'S9' },
  e10r10: { id: 'e10r10', label: 'ε10 r10', highlight: 'a10' },
  '2e2r2': { id: '2e2r2', label: '2 ε2 r2', highlight: 'S2' },
  '2e10r10': { id: '2e10r10', label: '2 ε10 r10', highlight: 'S10' },
  m1gsin: { id: 'm1gsin', label: 'm1 g sin α', highlight: 'G1' },
  m1gcos: { id: 'm1gcos', label: 'm1 g cos α', highlight: 'G1' },
  m1a1: { id: 'm1a1', label: 'm1 a1', highlight: 'a1' },
  m2gsin: { id: 'm2gsin', label: 'm2 g sin α', highlight: 'G2' },
  m2gcos: { id: 'm2gcos', label: 'm2 g cos α', highlight: 'G2' },
  m2a1: { id: 'm2a1', label: 'm2 a1', highlight: 'a1' },
  muN1: { id: 'muN1', label: 'μ N1', highlight: 'N1' },
  N2f: { id: 'N2f', label: 'N2 f', highlight: 'N2' },
  S2r2: { id: 'S2r2', label: 'S2 r2', highlight: 'S2' },
  T2r2: { id: 'T2r2', label: 'T2 r2', highlight: 'T2' },
  I2e2: { id: 'I2e2', label: '½ m2 r2² ε2', highlight: 'e2' },
  S2cos: { id: 'S2cos', label: 'S2 cos α', highlight: 'S2' },
  S2sin: { id: 'S2sin', label: 'S2 sin α', highlight: 'S2' },
  m3M3g: { id: 'm3M3g', label: '(m3+M3) g', highlight: 'R3y' },
  S2R3: { id: 'S2R3', label: 'S2 R3', highlight: 'S2' },
  S3r3: { id: 'S3r3', label: 'S3 r3', highlight: 'S3' },
  I3e3: { id: 'I3e3', label: 'I3 ε3', highlight: 'S3' },
  m4M4g: { id: 'm4M4g', label: '(m4+M4) g', highlight: 'R4y' },
  S3R4: { id: 'S3R4', label: 'S3 R4', highlight: 'S3' },
  S4r4: { id: 'S4r4', label: 'S4 r4', highlight: 'S4' },
  S5R4: { id: 'S5R4', label: 'S5 R4', highlight: 'S5' },
  I4e4: { id: 'I4e4', label: 'I4 ε4', highlight: 'S4' },
  m5g: { id: 'm5g', label: 'm5 g', highlight: 'G5' },
  m5a5: { id: 'm5a5', label: 'm5 a5', highlight: 'a5' },
  m6M6g: { id: 'm6M6g', label: '(m6+M6) g', highlight: 'R6y' },
  S5R6: { id: 'S5R6', label: 'S5 R6', highlight: 'S5' },
  S6r6: { id: 'S6r6', label: 'S6 r6', highlight: 'S6' },
  I6e6: { id: 'I6e6', label: 'I6 ε6', highlight: 'S6' },
  m7M7g: { id: 'm7M7g', label: '(m7+M7) g', highlight: 'S6' },
  m7M7a7: { id: 'm7M7a7', label: '(m7+M7) a7', highlight: 'a7' },
  S6r7: { id: 'S6r7', label: 'S6 r7', highlight: 'S6' },
  S8r7: { id: 'S8r7', label: 'S8 r7', highlight: 'S8' },
  S7R7: { id: 'S7R7', label: 'S7 R7', highlight: 'S7' },
  I7e7: { id: 'I7e7', label: 'I7 ε7', highlight: 'S7' },
  m8M8g: { id: 'm8M8g', label: '(m8+M8) g', highlight: 'R8y' },
  S7R8: { id: 'S7R8', label: 'S7 R8', highlight: 'S7' },
  S8R8: { id: 'S8R8', label: 'S8 R8', highlight: 'S8' },
  S9r8: { id: 'S9r8', label: 'S9 r8', highlight: 'S9' },
  S10r8: { id: 'S10r8', label: 'S10 r8', highlight: 'S10' },
  I8e8: { id: 'I8e8', label: 'I8 ε8', highlight: 'S9' },
  m9g: { id: 'm9g', label: 'm9 g', highlight: 'G9' },
  m9a9: { id: 'm9a9', label: 'm9 a9', highlight: 'a9' },
  m10g: { id: 'm10g', label: 'm10 g', highlight: 'G10' },
  m10a10: { id: 'm10a10', label: 'm10 a10', highlight: 'a10' },
  S11r10: { id: 'S11r10', label: 'S11 r10', highlight: 'S11' },
  S10r10: { id: 'S10r10', label: 'S10 r10', highlight: 'S10' },
  I10e10: { id: 'I10e10', label: '½ m10 r10² ε10', highlight: 'S11' },
}

function eq(
  body: number,
  indexOnBody: number,
  prompt: string,
  hint: string,
  left: EquationSide,
  right: EquationSide,
  distractors: TermId[],
): DynamicsEquation {
  const used = [...left, ...right].map((item) => item.id).filter((id) => id !== '0')
  const palette = unique([...used, ...distractors, '0'])
  return {
    id: `${body}.${indexOnBody}`,
    body,
    indexOnBody,
    prompt,
    hint,
    left,
    right,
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
  eq(1, 1, 'Zbierz siły klocka 1 wzdłuż równi. Dodatnie a1 jest w dół deski.', 'Patrz na G1, T1, S1 i zieloną strzałkę a1. Ciężar wzdłuż równi zależy od sin α.', [t('m1gsin'), t('T1', -1), t('S1', -1)], [t('m1a1')], ['m1gcos', 'N1', 'T2', 'S2', 'm2a1']),
  eq(1, 2, 'Zbierz siły klocka 1 prostopadle do równi. Klocek nie odrywa się od deski.', 'N1 równoważy składową ciężaru prostopadłą do równi, czyli m1 g cos α.', [t('N1')], [t('m1gcos')], ['m1gsin', 'T1', 'S1', 'N2', 'm1a1']),
  eq(1, 3, 'Jak tarcie klocka 1 wiąże się z dociskiem do równi?', 'Na klocku tarcie jest kinetyczne: T1 zależy od μ i N1.', [t('T1')], [t('muN1')], ['T2', 'N2', 'S1', 'm1gsin', 'N1']),

  eq(2, 1, 'Zbierz siły walca 2 wzdłuż równi. Obie nici i tarcie są na schemacie.', 'S1 ciągnie walec w górę równi, S2 i T2 w dół. Składowa ciężaru to m2 g sin α.', [t('S1'), t('S2', -1), t('m2gsin'), t('T2', -1)], [t('m2a1')], ['S3', 'T1', 'N2', 'm1a1', 'm2gcos']),
  eq(2, 2, 'Zbierz siły walca 2 prostopadle do równi.', 'N2 równoważy m2 g cos α. Walec zostaje na desce.', [t('N2')], [t('m2gcos')], ['N1', 'T2', 'm2gsin', 'S1', 'm2a1']),
  eq(2, 3, 'Zbierz momenty walca 2 względem środka. Uwzględnij opór toczenia.', 'N2 f, S2 r2 i T2 r2 kręcą walcem. Prawa strona to moment bezwładności razy ε2, ze znakiem z rysunku.', [t('N2f'), t('S2r2'), t('T2r2', -1)], [t('I2e2', -1)], ['S1', 'T1', 'N2', 'e2r2', 'm2a1']),
  eq(2, 4, 'Jaki więź toczenia łączy a1 z obrotem walca 2?', 'Bez poślizgu przyspieszenie środka i ε2 r2 opisują ten sam ruch.', [t('a1')], [t('e2r2')], ['2e2r2', 'e3R3', 'a5', 'S2', 'T2']),

  eq(3, 1, 'Zbierz siły koła 3 w poziomie. Nić S2 schodzi z równi pod kątem α.', 'W poziomie zostaje składowa S2 cos α oraz reakcja R3x.', [t('S2cos'), t('R3x')], [t('0')], ['S2sin', 'S3', 'R3y', 'S2', 'R4x']),
  eq(3, 2, 'Zbierz siły koła 3 w pionie. Uwzględnij ciężar obu stopni.', 'S2 sin α, S3, R3y i ciężar (m3+M3) g muszą się złożyć do zera.', [t('S2sin', -1), t('S3', -1), t('R3y'), t('m3M3g', -1)], [t('0')], ['S2cos', 'R3x', 'S4', 'm4M4g', 'N2']),
  eq(3, 3, 'Zbierz momenty koła 3. Obie nici mają różne ramiona.', 'S2 działa na ramieniu R3, S3 na ramieniu r3. Po drugiej stronie jest I3 ε3.', [t('S2R3'), t('S3r3')], [t('I3e3')], ['S2', 'S3', 'I4e4', 'e3R3', 'R3y']),
  eq(3, 4, 'Porównaj prędkość nici S2 z obrotem koła 3.', 'Punkt zejścia nici z toczącego się walca 2 biegnie szybciej niż środek walca.', [t('2e2r2')], [t('e3R3')], ['e2r2', 'e3r3', 'e4R4', 'a1', 'S2']),

  eq(4, 1, 'Czy oś koła 4 przenosi siłę poziomą?', 'Na schemacie koła 4 nie ma poziomej nici. Zostaje reakcja R4x.', [t('R4x')], [t('0')], ['R4y', 'R3x', 'S3', 'S5', 'S4']),
  eq(4, 2, 'Zbierz siły koła 4 w pionie.', 'S3, S4, S5, R4y i ciężar (m4+M4) g. Sprawdź zwroty nici na rysunku.', [t('S3'), t('S4', -1), t('S5'), t('R4y'), t('m4M4g', -1)], [t('0')], ['S2', 'S6', 'R3y', 'm3M3g', 'R4x']),
  eq(4, 3, 'Zbierz momenty koła 4 względem osi.', 'S3 i S5 mają ramię R4, S4 ma ramię r4. Znak prawej strony wynika z dodatniego ε4.', [t('S3R4'), t('S4r4'), t('S5R4', -1)], [t('I4e4', -1)], ['S3', 'S4', 'I3e3', 'I6e6', 'R4y']),
  eq(4, 4, 'Jak nić S3 wiąże obroty kół 3 i 4?', 'Ta sama nić schodzi z małego stopnia 3 i wchodzi na duży stopień 4.', [t('e3r3')], [t('e4R4')], ['e3R3', 'e4r4', 'e6R6', '2e2r2', 'S3']),

  eq(5, 1, 'Zbierz siły klocka 5. Dodatnie a5 jest w górę.', 'W górę ciągnie S4, w dół działa m5 g.', [t('S4'), t('m5g', -1)], [t('m5a5')], ['S3', 'S5', 'm9g', 'a9', 'm5g']),
  eq(5, 2, 'Jak ruch klocka 5 wiąże się z obrotem koła 4?', 'Nić S4 nawija się na mały stopień r4.', [t('a5')], [t('e4r4')], ['e4R4', 'a9', 'e8r8', 'S4', 'a1']),

  eq(6, 1, 'Czy oś koła 6 przenosi siłę poziomą?', 'Nici S5 i S6 są pionowe. Zostaje R6x.', [t('R6x')], [t('0')], ['R6y', 'R4x', 'S5', 'S6', 'R8x']),
  eq(6, 2, 'Zbierz siły koła 6 w pionie.', 'Obie nici ciągną w dół. R6y i ciężar (m6+M6) g zamykają bilans.', [t('S5', -1), t('S6', -1), t('R6y'), t('m6M6g', -1)], [t('0')], ['S4', 'S7', 'R4y', 'm4M4g', 'R6x']),
  eq(6, 3, 'Zbierz momenty koła 6. Zwróć uwagę na nawinięcie S5 i S6.', 'S5 ma ramię R6, S6 ma ramię r6. Dodatnie ε6 jest zgodne z ruchem wskazówek.', [t('S5R6'), t('S6r6', -1)], [t('I6e6')], ['S5', 'S6', 'I4e4', 'I7e7', 'R6y']),
  eq(6, 4, 'Jak nić S5 wiąże obroty kół 4 i 6?', 'Przy zgodnych rysunkach obrotu znaki ε4 i ε6 są przeciwne.', [t('e4R4')], [t('e6R6', -1)], ['e4r4', 'e6r6', 'e3r3', 'S5', 'e8R8']),

  eq(7, 1, 'Zbierz siły bloku 7. Dodatnie a7 jest w dół.', 'S6 ciągnie w górę, S7 i S8 w dół. Ciężar bloku to (m7+M7) g.', [t('S6'), t('S7', -1), t('S8', -1), t('m7M7g', -1)], [t('m7M7a7', -1)], ['S5', 'S9', 'm8M8g', 'a5', 'R6y']),
  eq(7, 2, 'Zbierz momenty bloku 7. Blok ma dwa promienie.', 'S6 i S8 mają ramię r7, S7 ma ramię R7.', [t('S6r7'), t('S8r7'), t('S7R7', -1)], [t('I7e7')], ['S6', 'S7', 'I6e6', 'I8e8', 'e7r7']),
  eq(7, 3, 'Jak zjazd bloku 7 wiąże się z obrotem kół 6 i 7?', 'Nić S6 zbiega z małego stopnia koła 6 i owija blok 7.', [t('a7')], [t('e7r7'), t('e6r6', -1)], ['e7R7', 'e6R6', 'a9', 'S6', 'e8R8']),

  eq(8, 1, 'Czy oś koła 8 przenosi siłę poziomą?', 'Wszystkie nici koła 8 są pionowe. Zostaje R8x.', [t('R8x')], [t('0')], ['R8y', 'R6x', 'S7', 'S9', 'S10']),
  eq(8, 2, 'Zbierz siły koła 8 w pionie.', 'S7 i S8 przychodzą z bloku 7, S9 i S10 odchodzą w dół.', [t('S7'), t('S8'), t('S9', -1), t('S10', -1), t('R8y'), t('m8M8g', -1)], [t('0')], ['S6', 'S11', 'R6y', 'm6M6g', 'R8x']),
  eq(8, 3, 'Zbierz momenty koła 8. Duży i mały stopień mają różne ramiona.', 'S7 i S8 działają na R8, S9 i S10 na r8. Znak prawej strony wynika z dodatniego ε8.', [t('S7R8'), t('S8R8', -1), t('S9r8'), t('S10r8', -1)], [t('I8e8', -1)], ['S7', 'S8', 'I7e7', 'I10e10', 'R8y']),
  eq(8, 4, 'Jak nić S8 wiąże koło 8 z ruchem bloku 7?', 'Przy a7 w dół nić S8 schodzi z dużego stopnia R8 i z małego stopnia r7.', [t('e8R8')], [t('a7', -1), t('e7r7', -1)], ['e7R7', 'e8r8', 'a9', 'S8', 'e6r6']),
  eq(8, 5, 'Jak nić S7 wiąże koło 8 z ruchem bloku 7?', 'Druga nić bloku 7 schodzi z dużego stopnia R7.', [t('e8R8')], [t('a7'), t('e7R7', -1)], ['e7r7', 'e8r8', 'a5', 'S7', '2e10r10']),

  eq(9, 1, 'Zbierz siły klocka 9. Dodatnie a9 jest w górę.', 'W górę ciągnie S9, w dół działa m9 g.', [t('S9'), t('m9g', -1)], [t('m9a9')], ['S8', 'S10', 'm5g', 'a5', 'm10g']),
  eq(9, 2, 'Jak ruch klocka 9 wiąże się z obrotem koła 8?', 'Nić S9 nawija się na mały stopień r8.', [t('a9')], [t('e8r8')], ['e8R8', 'a5', 'e4r4', 'S9', 'a10']),

  eq(10, 1, 'Zbierz siły jojo 10. Dodatnie a10 jest w dół.', 'S10 i S11 ciągną w górę, ciężar m10 g w dół.', [t('S10'), t('S11'), t('m10g', -1)], [t('m10a10', -1)], ['S9', 'm9g', 'a9', 'S8', 'm10a10']),
  eq(10, 2, 'Zbierz momenty jojo 10 względem środka.', 'S11 i S10 mają to samo ramię r10, ale przeciwne zwroty momentu.', [t('S11r10'), t('S10r10', -1)], [t('I10e10')], ['S10', 'S11', 'I8e8', 'e10r10', 'm10g']),
  eq(10, 3, 'Jak zjazd jojo 10 wiąże się z jego obrotem?', 'Środek jojo i odwijanie nici S11 opisują ten sam ruch.', [t('a10')], [t('e10r10')], ['2e10r10', 'e8r8', 'a9', 'S11', 'a7']),
  eq(10, 4, 'Porównaj prędkość nici S10 z obrotem koła 8.', 'Jojo wisi na nici nieruchomej S11, więc swobodna nić S10 biegnie szybciej niż środek.', [t('2e10r10')], [t('e8r8')], ['e10r10', 'e8R8', '2e2r2', 'a10', 'S10']),
]

export const EQUATIONS_BY_BODY: Record<number, DynamicsEquation[]> = DYNAMICS_EQUATIONS.reduce(
  (acc, equation) => {
    acc[equation.body] = [...(acc[equation.body] ?? []), equation]
    return acc
  },
  {} as Record<number, DynamicsEquation[]>,
)

export function emptyProgress(): BuilderProgress {
  return { solved: {} }
}

export function solvedCount(progress: BuilderProgress): number {
  return DYNAMICS_EQUATIONS.filter((equation) => progress.solved[equation.id]).length
}

export function bodySolvedCount(progress: BuilderProgress, body: number): number {
  return (EQUATIONS_BY_BODY[body] ?? []).filter((equation) => progress.solved[equation.id]).length
}

export function isBodyComplete(progress: BuilderProgress, body: number): boolean {
  const list = EQUATIONS_BY_BODY[body] ?? []
  return list.length > 0 && list.every((equation) => progress.solved[equation.id])
}

export function nextOpenEquation(progress: BuilderProgress, body: number): DynamicsEquation | null {
  return (EQUATIONS_BY_BODY[body] ?? []).find((equation) => !progress.solved[equation.id]) ?? null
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
  const I8 = pulleyInertia(params.m8, params.r8, params.M8, params.R8)
  const I10 = 0.5 * params.m10 * params.r10 * params.r10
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
    case 'S10':
      return q.S10
    case 'S11':
      return q.S11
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
    case 'R8x':
      return q.R8x
    case 'R8y':
      return q.R8y
    case 'a1':
      return q.a1
    case 'a5':
      return q.a5
    case 'a7':
      return q.a7
    case 'a9':
      return q.a9
    case 'a10':
      return q.a10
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
    case 'e7r7':
      return q.e7 * params.r7
    case 'e7R7':
      return q.e7 * params.R7
    case 'e8R8':
      return q.e8 * params.R8
    case 'e8r8':
      return q.e8 * params.r8
    case 'e10r10':
      return q.e10 * params.r10
    case '2e2r2':
      return 2 * q.e2 * params.r2
    case '2e10r10':
      return 2 * q.e10 * params.r10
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
      return q.N2 * params.f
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
    case 'm7M7a7':
      return (params.m7 + params.M7) * q.a7
    case 'S6r7':
      return q.S6 * params.r7
    case 'S8r7':
      return q.S8 * params.r7
    case 'S7R7':
      return q.S7 * params.R7
    case 'I7e7':
      return I7 * q.e7
    case 'm8M8g':
      return (params.m8 + params.M8) * G
    case 'S7R8':
      return q.S7 * params.R8
    case 'S8R8':
      return q.S8 * params.R8
    case 'S9r8':
      return q.S9 * params.r8
    case 'S10r8':
      return q.S10 * params.r8
    case 'I8e8':
      return I8 * q.e8
    case 'm9g':
      return params.m9 * G
    case 'm9a9':
      return params.m9 * q.a9
    case 'm10g':
      return params.m10 * G
    case 'm10a10':
      return params.m10 * q.a10
    case 'S11r10':
      return q.S11 * params.r10
    case 'S10r10':
      return q.S10 * params.r10
    case 'I10e10':
      return I10 * q.e10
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
