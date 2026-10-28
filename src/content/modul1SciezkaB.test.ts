import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { modul1SciezkaBClips, narrationClip } from './modul1SciezkaB'

describe('nagrania ścieżki B w module 1', () => {
  const spoken = lessonStepsForPath(getModule(1).steps, 'B').filter((step) => step.narration.B.trim())

  it('podkłada plik pod każdą wypowiedź poza brakującym 047', () => {
    const covered = spoken.filter((step) => step.id !== '1.e.15').map((step) => step.id)
    expect(modul1SciezkaBClips.map(([id]) => id)).toEqual(covered)
    expect(narrationClip(1, 'B', 'lesson', '1.e.15')).toBeNull()
    expect(modul1SciezkaBClips).toHaveLength(49)
  })

  it('zostawia inne ścieżki, moduły i ćwiczenia losowane przy syntezie', () => {
    expect(narrationClip(1, 'A', 'lesson', '1.1.02')).toBeNull()
    expect(narrationClip(1, 'C', 'lesson', '1.1.02')).toBeNull()
    expect(narrationClip(2, 'B', 'lesson', '1.1.02')).toBeNull()
    expect(narrationClip(1, 'B', 'practice', '1.1.02')).toBeNull()
    expect(narrationClip(1, 'B', 'lesson', '1.1.02')).toBe('/narracja/modul-1/001.mp3')
    expect(narrationClip(1, 'B', 'lesson', '1.e.18')).toBe('/narracja/modul-1/050.mp3')
  })
})
