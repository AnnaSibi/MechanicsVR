import { describe, expect, it } from 'vitest'
import { modulesByChapter } from './chapters'
import { lessonStepsForPath } from './forPath'
import { getModule, MODULES } from './index'
import { LESSON_IDS } from './types'

const mechanicsIds = LESSON_IDS.filter((id) => id > 5)

describe('lekcje mechaniki z YAML', () => {
  it('sala ładuje dwadzieścia lekcji mechaniki i 209 kroków', () => {
    expect(mechanicsIds.filter((id) => id < 15 || id > 16)).toHaveLength(20)
    const steps = mechanicsIds
      .filter((id) => id < 15 || id > 16)
      .reduce((n, id) => n + getModule(id).steps.length, 0)
    expect(steps).toBe(209)
    expect(getModule(15).subtitle).toBe('Rzut wektora')
    expect(getModule(16).subtitle).toBe('Rozkład w bazie')
    expect(getModule(6).dzial).toBe('II. Statyka')
    expect(getModule(6).hasPractice).toBe(false)
    expect(getModule(1).hasPractice).toBe(true)
  })

  it('układa działy w kolejności kursu, nie według numeru pliku', () => {
    const chapters = modulesByChapter(MODULES)
    expect(chapters.map((chapter) => chapter.short)).toEqual([
      'Preliminaria',
      'Statyka',
      'Kinematyka',
      'Dynamika',
    ])
    expect(chapters[0]?.modules.map((mod) => mod.id)).toEqual([1, 2, 3, 4, 5, 15, 16])
    expect(chapters[1]?.modules.map((mod) => mod.id)).toEqual([6, 7, 8, 17, 18, 23, 24, 25, 26, 27])
    expect(chapters[2]?.modules.map((mod) => mod.id)).toEqual([9, 10, 11, 19, 20])
    expect(chapters[3]?.modules.map((mod) => mod.id)).toEqual([12, 13, 14, 21, 22])
  })

  it('podmienia gest według ścieżki i zostawia Start laboratorium', () => {
    expect(getModule(10).steps.some((step) => step.goal.type === 'play-motion')).toBe(true)
    const onA = lessonStepsForPath(getModule(6).steps, 'A')
    const onB = lessonStepsForPath(getModule(6).steps, 'B')
    expect(onA.some((step) => step.id === '6.8.01')).toBe(false)
    expect(onB.some((step) => step.id === '6.8.01')).toBe(true)
    expect(onB.find((step) => step.id === '6.0.04')?.goal.type).toBe('quiz')
  })
})
