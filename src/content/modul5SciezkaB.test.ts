import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul5NarrationClip, modul5SciezkaBClips } from './modul5SciezkaB'

describe('nagrania ścieżki B w module 5', () => {
  const spoken = lessonStepsForPath(getModule(5).steps, 'B').filter((step) => step.narration.B.trim())

  it('pokrywa każdą wypowiedź lekcji', () => {
    expect(modul5SciezkaBClips.map(([id]) => id)).toEqual(spoken.map((step) => step.id))
    expect(modul5NarrationClip(5, 'B', 'lesson', '5.1.01')).toBe('/narracja/modul-5/001.mp3')
    expect(modul5NarrationClip(5, 'B', 'lesson', '5.c.07')).toBe('/narracja/modul-5/032.mp3')
    expect(modul5NarrationClip(5, 'B', 'lesson', '5.c.01')).toBe('/narracja/modul-5/043.mp3')
    expect(modul5NarrationClip(5, 'B', 'lesson', '5.c.02')).toBe('/narracja/modul-5/043.mp3')
    expect(modul5NarrationClip(5, 'B', 'lesson', '5.t.01')).toBe('/narracja/modul-5/043.mp3')
    expect(modul5NarrationClip(5, 'B', 'lesson', '5.c.04')).toBe('/narracja/modul-5/025.mp3')
  })

  it('nie gra na innej ścieżce ani w ćwiczeniach losowanych', () => {
    expect(modul5NarrationClip(5, 'A', 'lesson', '5.1.01')).toBeNull()
    expect(modul5NarrationClip(5, 'C', 'lesson', '5.1.01')).toBeNull()
    expect(modul5NarrationClip(5, 'B', 'practice', '5.1.01')).toBeNull()
    expect(modul5NarrationClip(4, 'B', 'lesson', '5.1.01')).toBeNull()
  })
})
