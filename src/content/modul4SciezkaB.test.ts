import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul4NarrationClip, modul4SciezkaBClips } from './modul4SciezkaB'

describe('nagrania ścieżki B w module 4', () => {
  const spoken = lessonStepsForPath(getModule(4).steps, 'B').filter((step) => step.narration.B.trim())

  it('zachowuje mapowanie wszystkich wypowiedzi, także suwaka 4.0', () => {
    expect(modul4SciezkaBClips.map(([id]) => id)).toEqual(spoken.map((step) => step.id))
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.0.01')).toBe('/narracja/modul-4/001.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.1.01')).toBe('/narracja/modul-4/007.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.2.03')).toBe('/narracja/modul-4/014.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.3.02')).toBe('/narracja/modul-4/017.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.3.03')).toBe('/narracja/modul-4/018.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.3.04')).toBe('/narracja/modul-4/019.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.3.10')).toBe('/narracja/modul-4/025.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.4.03')).toBe('/narracja/modul-4/031.mp3')
    expect(modul4NarrationClip(4, 'B', 'lesson', '4.c.11')).toBe('/narracja/modul-4/049.mp3')
  })

  it.each([
    '4.i.01',
    '4.c.01',
    '4.c.02',
    '4.c.03',
    '4.c.04',
    '4.c.08',
    '4.c.12',
  ])('używa syntezy aktualnego tekstu w kroku %s', (stepId) => {
    expect(modul4NarrationClip(4, 'B', 'lesson', stepId)).toBeNull()
  })

  it('nie gra na innej ścieżce ani w ćwiczeniach losowanych', () => {
    expect(modul4NarrationClip(4, 'A', 'lesson', '4.1.01')).toBeNull()
    expect(modul4NarrationClip(4, 'C', 'lesson', '4.1.01')).toBeNull()
    expect(modul4NarrationClip(4, 'B', 'practice', '4.1.01')).toBeNull()
    expect(modul4NarrationClip(1, 'B', 'lesson', '4.1.01')).toBeNull()
  })
})
