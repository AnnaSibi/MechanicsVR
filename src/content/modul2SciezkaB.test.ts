import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul2NarrationClip, modul2SciezkaBClips } from './modul2SciezkaB'

describe('nagrania ścieżki B w module 2', () => {
  const spoken = lessonStepsForPath(getModule(2).steps, 'B').filter((step) => step.narration.B.trim())

  it('pokrywa każdą wypowiedź lekcji', () => {
    expect(modul2SciezkaBClips.map(([id]) => id)).toEqual(spoken.map((step) => step.id))
    expect(modul2NarrationClip(2, 'B', 'lesson', '2.1.01')).toBe('/narracja/modul-2/001.mp3')
    expect(modul2NarrationClip(2, 'B', 'lesson', '2.c.12')).toBe('/narracja/modul-2/065.mp3')
  })

  it('nie gra na innej ścieżce ani w ćwiczeniach losowanych', () => {
    expect(modul2NarrationClip(2, 'A', 'lesson', '2.1.01')).toBeNull()
    expect(modul2NarrationClip(2, 'C', 'lesson', '2.1.01')).toBeNull()
    expect(modul2NarrationClip(2, 'B', 'practice', '2.1.01')).toBeNull()
    expect(modul2NarrationClip(3, 'B', 'lesson', '2.1.01')).toBeNull()
  })
})
