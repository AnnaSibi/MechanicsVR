// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { formulaNote } from '../ui/lessonCard'
import { MODUL6_STEP_IDS, modul6NarrationClip, modul6SciezkaBClips } from './modul6SciezkaB'

describe('moduł 6, ścieżka B', () => {
  const steps = lessonStepsForPath(getModule(6).steps, 'B')

  it('jest lekcją 6 w dziale Dynamika i prowadzi osiem etapów', () => {
    const mod = getModule(6)
    expect(mod.dzial).toBe('IV. Dynamika')
    expect(mod.subtitle).toBe('Dynamika układu brył sztywnych')
    expect(mod.title).toBe('Lekcja 6')
    const sections = [...new Set(steps.map((step) => step.section))]
    expect(sections).toEqual([
      '6.1 Lokalizacja sił',
      '6.2 Lokalizacja przyspieszeń',
      '6.3 Zliczenie równań sił',
      '6.4 Równania brył',
      '6.5 Równania tarcia',
      '6.6 Zliczenie równań więzów',
      '6.7 Równania więzów',
      '6.8 Podsumowanie',
      'Ćwiczenia',
    ])
  })

  it('ma cel przy każdym kroku, czysty wzór i syntezę zamiast nagrania', () => {
    expect(steps.map((step) => step.id)).toEqual([...MODUL6_STEP_IDS])
    expect(modul6SciezkaBClips.map(([id]) => id)).toEqual(steps.map((step) => step.id))
    for (const step of steps) {
      expect(step.goalLabel?.trim(), step.id).toBeTruthy()
      expect(step.narration.B.trim(), step.id).not.toBe('')
      expect(modul6NarrationClip(6, 'B', 'lesson', step.id)).toBeNull()
      if (step.section !== 'Ćwiczenia') expect(formulaNote(step), step.id).toBeNull()
    }
  })

  it('nie gra nagrania na innej ścieżce', () => {
    expect(modul6NarrationClip(6, 'A', 'lesson', '6.1.01')).toBeNull()
    expect(modul6NarrationClip(6, 'C', 'lesson', '6.1.01')).toBeNull()
    expect(modul6NarrationClip(1, 'B', 'lesson', '6.1.01')).toBeNull()
  })

  it('w etapach lokalizacji i zliczania nie podaje gotowych równań ruchu', () => {
    const early = steps.filter((step) => /^6\.[1236]\./.test(step.id))
    expect(early.length).toBeGreaterThan(6)
    for (const step of early) {
      const blob = `${step.narration.A}\n${step.narration.B}\n${step.narration.C}\n${step.scene.formula ?? ''}`
      expect(blob, step.id).not.toMatch(/m1 g sin|2 ε2 r2|S4 − m5 g|S8 \+ S9/)
    }
  })

  it('przy liczeniu sił nie spoileruje gotowych liczb, a lokalizacja wymaga wskazania sił', () => {
    const count = steps.find((step) => step.id === '6.1.02')
    const identify = steps.find((step) => step.id === '6.1.03')
    const welcome = steps.find((step) => step.id === '6.1.01')
    expect(count?.scene.dynamicsLab?.task).toBe('count')
    expect(count?.goal).toEqual({ type: 'touch', id: 'force-counts-ok' })
    expect(identify?.scene.dynamicsLab?.task).toBe('identify')
    expect(identify?.goal).toEqual({ type: 'touch', id: 'forces-identified' })
    const early = [welcome, count, identify]
    for (const step of early) {
      const blob = `${step?.narration.A}\n${step?.narration.B}\n${step?.narration.C}\n${step?.goalLabel ?? ''}`
      expect(blob, step?.id).not.toMatch(/Nici S1–S9:\s*9|Reakcje osi:\s*8|Siły normalne:\s*2|Tarcia: T1 i T2/)
      expect(blob, step?.id).not.toMatch(/G1, N1, tarcie|G2, N2|planszy FBD po lewej|Diagram sił pojawi się/)
    }
    expect(`${welcome?.narration.B}`).not.toMatch(/kliknięciu bryły.*FBD|FBD pojawi się na osobnej planszy/)
  })

  it('pokazuje FBD dopiero na etapach równań', () => {
    const intro = steps.filter((step) => /^6\.[123]\./.test(step.id))
    for (const step of intro) {
      expect(step.scene.dynamicsLab?.mode, step.id).not.toBe('fbd')
      expect((step.scene.dynamicsLab?.stage ?? 0) < 4, step.id).toBe(true)
    }
    const equations = steps.filter((step) => /^6\.[457]\./.test(step.id) || step.id === '6.8.01')
    expect(equations.some((step) => (step.scene.dynamicsLab?.stage ?? 0) >= 4)).toBe(true)
  })

  it('na etapach równań GUI iteruje równania, a cele wymagają ich ułożenia', () => {
    const first = steps.find((step) => step.id === '6.4.01')
    const cylinder = steps.find((step) => step.id === '6.4.02')
    const rest = steps.find((step) => step.id === '6.4.03')
    const friction = steps.find((step) => step.id === '6.5.01')
    const constraints = steps.find((step) => step.id === '6.7.01')
    expect(first?.goal).toEqual({ type: 'touch-all', ids: ['eq-1.1', 'eq-1.2'] })
    expect(cylinder?.goal).toEqual({ type: 'touch-all', ids: ['eq-2.1', 'eq-2.2', 'eq-2.3'] })
    expect(rest?.goal).toEqual({ type: 'touch', id: 'newton-equations-done' })
    expect(friction?.goal).toEqual({ type: 'touch', id: 'friction-equation-done' })
    expect(constraints?.goal).toEqual({ type: 'touch', id: 'constraint-equations-done' })
    expect(`${first?.narration.B}`).toMatch(/1 \/ 21/)
    expect(`${constraints?.narration.B}`).toMatch(/1 \/ 9/)
    expect(`${constraints?.narration.B}`).toMatch(/Porusz tę parę/)
    expect(`${cylinder?.narration.B}`).toMatch(/f N2/)
  })

  it('na etapie 6 wymaga odkrycia więzów bez listy par i bez kulek na niciach', () => {
    const count = steps.find((step) => step.id === '6.6.01')
    const s3 = steps.find((step) => step.id === '6.6.02')
    expect(count?.goal).toEqual({ type: 'touch', id: 'constraints-discovered' })
    expect(count?.scene.dynamicsLab?.pair).toBeUndefined()
    const blob = `${count?.narration.A}\n${count?.narration.B}\n${count?.narration.C}`
    expect(blob).toMatch(/Zatwierdź więz/)
    expect(blob).not.toMatch(/1 z 2, 2 z 3/)
    expect(`${s3?.narration.B}`).toMatch(/Dwukolorowy wzór/)
    expect(`${s3?.narration.B}`).not.toMatch(/Kropka/)
  })
})
