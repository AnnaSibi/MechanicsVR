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
})
