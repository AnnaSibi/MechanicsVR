import { describe, expect, it } from 'vitest'

const teoriaFiles = Object.keys(
  import.meta.glob('../../docs/lekcje/*-teoria.yaml', { eager: true, query: '?raw', import: 'default' }),
)
const cwiczeniaFiles = Object.keys(
  import.meta.glob('../../docs/lekcje/*-cwiczenia.yaml', { eager: true, query: '?raw', import: 'default' }),
)
const DOC_NAME = /^\d{2}-[a-z0-9-]+-\d{2}-[a-z0-9-]+$/
import { modulesByChapter } from './chapters'
import { lessonStepsForPath } from './forPath'
import { getModule, MODULES } from './index'
import { LESSON_IDS } from './types'

const mechanicsIds = LESSON_IDS.filter((id) => id > 5)

describe('numeracja plików dokumentacji', () => {
  it('każda teoria ma bliźniaczy plik ćwiczeń, a nazwa niesie rozdział i lekcję', () => {
    expect(teoriaFiles).toHaveLength(28)
    const twins = cwiczeniaFiles.filter((file) => !file.endsWith('/00-egzamin-cwiczenia.yaml'))
    expect(twins).toHaveLength(28)
    expect(cwiczeniaFiles.some((file) => file.endsWith('/00-egzamin-cwiczenia.yaml'))).toBe(true)
    for (const file of teoriaFiles) {
      const base = file.slice(file.lastIndexOf('/') + 1).replace(/-teoria\.yaml$/, '')
      expect(base).toMatch(DOC_NAME)
      expect(twins.some((twin) => twin.endsWith(`/${base}-cwiczenia.yaml`))).toBe(true)
    }
  })
})

describe('lekcje mechaniki z YAML', () => {
  it('sala ładuje mechanikę, a zasady Newtona są w preliminariach fizycznych', () => {
    const mechanics = mechanicsIds.filter((id) => id < 15 || (id > 16 && id < 28))
    expect(mechanics).toHaveLength(20)
    const steps = mechanics.reduce((n, id) => n + getModule(id).steps.length, 0)
    expect(steps).toBe(201)
    expect(getModule(15).subtitle).toBe('Rzut wektora')
    expect(getModule(16).subtitle).toBe('Rozkład w bazie')
    expect(getModule(6).dzial).toBe('II. Statyka')
    expect(getModule(6).steps.some((step) => /Newton|zasada dynamiki/i.test(step.section))).toBe(false)
    expect(getModule(6).steps.some((step) => step.id === '6.1.01' && step.scene.points.some((p) => p.id === 'mass-handle'))).toBe(false)
    const stress = getModule(6).steps.find((step) => step.id === '6.0.03')
    const cube = stress?.scene.cube
    const normal = stress?.scene.vectors.find((vector) => vector.id === 'Tn')
    expect(cube).toBeTruthy()
    expect(normal).toBeTruthy()
    if (cube && normal) {
      expect(normal.from[0]).toBeCloseTo(cube.origin[0] + cube.size / 2, 2)
      expect(normal.from[1]).toBeCloseTo(cube.origin[1], 2)
      expect(normal.from[2]).toBeCloseTo(cube.origin[2], 2)
    }
    const fiz = getModule(28)
    expect(fiz.dzial).toBe('Preliminaria fizyczne')
    expect(fiz.steps.some((step) => step.section === 'I zasada dynamiki')).toBe(true)
    expect(fiz.steps.some((step) => step.section === 'Definicja momentu')).toBe(true)
    expect(fiz.steps.some((step) => step.section === 'Stopnie swobody')).toBe(true)
    expect(getModule(6).hasPractice).toBe(false)
    expect(getModule(1).hasPractice).toBe(true)
  })

  it('układa działy w kolejności kursu, nie według numeru pliku', () => {
    const chapters = modulesByChapter(MODULES)
    expect(chapters.map((chapter) => chapter.short)).toEqual([
      'Matematyczne',
      'Fizyczne',
      'Statyka',
      'Kinematyka',
      'Dynamika',
    ])
    expect(chapters[0]?.modules.map((mod) => mod.id)).toEqual([1, 2, 3, 4, 5, 15, 16])
    expect(chapters[1]?.modules.map((mod) => mod.id)).toEqual([28])
    expect(chapters[2]?.modules.map((mod) => mod.id)).toEqual([6, 7, 8, 17, 18, 23, 24, 25, 26, 27])
    expect(chapters[3]?.modules.map((mod) => mod.id)).toEqual([9, 10, 11, 19, 20])
    expect(chapters[4]?.modules.map((mod) => mod.id)).toEqual([12, 13, 14, 21, 22])
  })

  it('podmienia gest według ścieżki i zostawia Start laboratorium', () => {
    expect(getModule(10).steps.some((step) => step.goal.type === 'play-motion')).toBe(true)
    const onA = lessonStepsForPath(getModule(28).steps, 'A')
    const onB = lessonStepsForPath(getModule(28).steps, 'B')
    expect(onA.some((step) => step.id === '28.4.01')).toBe(false)
    expect(onB.some((step) => step.id === '28.4.01')).toBe(true)
    expect(lessonStepsForPath(getModule(6).steps, 'B').find((step) => step.id === '6.0.04')?.goal.type).toBe('quiz')
  })
})
