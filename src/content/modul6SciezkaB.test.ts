// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { formulaNote } from '../ui/lessonCard'
import { MODUL6_STEP_IDS, modul6NarrationClip, modul6SciezkaBClips } from './modul6SciezkaB'

describe('moduł 6, ścieżka B', () => {
  const steps = lessonStepsForPath(getModule(6).steps, 'B')

  it('jest lekcją 6 w dziale Dynamika i ma pięć części', () => {
    const mod = getModule(6)
    expect(mod.dzial).toBe('IV. Dynamika')
    expect(mod.subtitle).toBe('Dynamika układu brył sztywnych')
    expect(mod.title).toBe('Lekcja 6')
    const sections = [...new Set(steps.map((step) => step.section))]
    expect(sections).toEqual([
      '6.1 Cały układ w ruchu',
      '6.2 Więzy kinematyczne w 3D',
      '6.3 Równia i koła stałe',
      '6.4 Blok ruchomy i zwisy',
      '6.5 Laboratorium parametrów',
      'Ćwiczenia',
    ])
  })

  it('ma cel przy każdym kroku, czysty wzór i syntezę zamiast nagrania', () => {
    expect(steps.map((step) => step.id)).toEqual([...MODUL6_STEP_IDS])
    expect(modul6SciezkaBClips.map(([id]) => id)).toEqual(steps.map((step) => step.id))
    for (const step of steps) {
      expect(step.goalLabel?.trim(), step.id).toBeTruthy()
      expect(step.narration.B.trim(), step.id).not.toBe('')
      expect(formulaNote(step), step.id).toBeNull()
      expect(modul6NarrationClip(6, 'B', 'lesson', step.id)).toBeNull()
    }
  })

  it('nie gra nagrania na innej ścieżce', () => {
    expect(modul6NarrationClip(6, 'A', 'lesson', '6.1.01')).toBeNull()
    expect(modul6NarrationClip(6, 'C', 'lesson', '6.1.01')).toBeNull()
    expect(modul6NarrationClip(1, 'B', 'lesson', '6.1.01')).toBeNull()
  })
})
