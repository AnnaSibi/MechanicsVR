import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul4NarrationClip, modul4SciezkaBClips } from './modul4SciezkaB'

describe('nagrania ścieżki B w module 4', () => {
  const spoken = lessonStepsForPath(getModule(4).steps, 'B').filter((step) => step.narration.B.trim())

  it('zaczyna od 4.1.01 i pokrywa resztę wypowiedzi', () => {
    const fromCross = spoken.filter((step) => !step.id.startsWith('4.0.')).map((step) => step.id)
    expect(modul4SciezkaBClips.map(([id]) => id)).toEqual(fromCross)
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.1.01')).toBe('/narracja/modul-4/167.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.c.12')).toBe('/narracja/modul-4/210.mp3')
    for (const step of spoken.filter((item) => item.id.startsWith('4.0.'))) {
      expect(modul4NarrationClip(4, 'B', 'lesson', step.id), step.id).toBeNull()
    }
  })

  it('nie gra na innej ścieżce ani w ćwiczeniach losowanych', () => {
    expect(modul4NarrationClip(4, 'A', 'lesson', '4.1.01')).toBeNull()
    expect(modul4NarrationClip(4, 'C', 'lesson', '4.1.01')).toBeNull()
    expect(modul4NarrationClip(4, 'B', 'practice', '4.1.01')).toBeNull()
    expect(modul4NarrationClip(1, 'B', 'lesson', '4.1.01')).toBeNull()
  })
})
