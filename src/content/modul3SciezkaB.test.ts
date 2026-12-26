import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul3NarrationClip, modul3SciezkaBClips } from './modul3SciezkaB'

describe('nagrania ścieżki B w module 3', () => {
  const spoken = lessonStepsForPath(getModule(3).steps, 'B').filter((step) => step.narration.B.trim())

  it('pokrywa każdą wypowiedź lekcji', () => {
    expect(modul3SciezkaBClips.map(([id]) => id)).toEqual(spoken.map((step) => step.id))
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.1.01')).toBe('/narracja/modul-3/001.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.1.06')).toBe('/narracja/modul-3/006.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.2.03')).toBe('/narracja/modul-3/013.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.2.04')).toBe('/narracja/modul-3/014.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.2.05')).toBe('/narracja/modul-3/015.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.4.01')).toBe('/narracja/modul-3/021.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.4.02')).toBe('/narracja/modul-3/022.mp3')
    expect(modul3NarrationClip(3, 'B', 'lesson', '3.i.06')).toBe('/narracja/modul-3/043.mp3')
  })

  it.each([
    '3.c.02',
    '3.c.03',
    '3.c.04',
    '3.c.08',
    '3.i.05',
    '3.c.09',
    '3.c.10',
    '3.c.11',
    '3.c.12',
  ])('używa syntezy aktualnego tekstu w kroku %s', (stepId) => {
    expect(modul3NarrationClip(3, 'B', 'lesson', stepId)).toBeNull()
  })

  it('nie gra na innej ścieżce ani w ćwiczeniach losowanych', () => {
    expect(modul3NarrationClip(3, 'A', 'lesson', '3.1.01')).toBeNull()
    expect(modul3NarrationClip(3, 'C', 'lesson', '3.1.01')).toBeNull()
    expect(modul3NarrationClip(3, 'B', 'practice', '3.1.01')).toBeNull()
    expect(modul3NarrationClip(2, 'B', 'lesson', '3.1.01')).toBeNull()
  })
})
