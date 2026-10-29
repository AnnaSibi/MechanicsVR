import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul3NarrationClip, modul3SciezkaBClips } from './modul3SciezkaB'

describe('nagrania ścieżki B w module 3', () => {
  const spoken = lessonStepsForPath(getModule(3).steps, 'B').filter((step) => step.narration.B.trim())

  it('pokrywa każdą wypowiedź lekcji', () => {
    expect(modul3SciezkaBClips.map(([id]) => id)).toEqual(spoken.map((step) => step.id))
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.1.01')).toBe('/narracja/modul-3/001.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.c.12')).toBe('/narracja/modul-3/045.mp3')
  })

  it('nie gra na innej ścieżce ani w ćwiczeniach losowanych', () => {
    expect(modul3NarrationClip(3, 'A', 'lesson', '3.1.01')).toBeNull()
    expect(modul3NarrationClip(3, 'C', 'lesson', '3.1.01')).toBeNull()
    expect(modul3NarrationClip(3, 'B', 'practice', '3.1.01')).toBeNull()
    expect(modul3NarrationClip(2, 'B', 'lesson', '3.1.01')).toBeNull()
  })
})
