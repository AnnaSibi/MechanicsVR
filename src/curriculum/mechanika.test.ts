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
import type { ModuleId } from './types'

const listedIds: ModuleId[] = [1, 2, 3, 4, 5, 29, 30, 31, 28, 32, 33, 34, 35, 36, 37, 8, 17, 18, 23, 24, 25, 26, 27]

describe('numeracja plików dokumentacji', () => {
  it('każda teoria ma bliźniaczy plik ćwiczeń, a nazwa niesie rozdział i lekcję', () => {
    expect(teoriaFiles).toHaveLength(36)
    const twins = cwiczeniaFiles.filter((file) => !file.endsWith('/00-egzamin-cwiczenia.yaml'))
    expect(twins).toHaveLength(36)
    expect(cwiczeniaFiles.some((file) => file.endsWith('/00-egzamin-cwiczenia.yaml'))).toBe(true)
    for (const file of teoriaFiles) {
      const base = file.slice(file.lastIndexOf('/') + 1).replace(/-teoria\.yaml$/, '')
      expect(base).toMatch(DOC_NAME)
      expect(twins.some((twin) => twin.endsWith(`/${base}-cwiczenia.yaml`))).toBe(true)
    }
  })
})

describe('lekcje mechaniki z YAML', () => {
  it('sala układa wykaz: dziesięć lekcji matematyki, pięć fizyki, dziesięć statyki', () => {
    expect(getModule(15).subtitle).toBe('Rzut wektora')
    expect(getModule(16).subtitle).toBe('Rozkład w bazie')
    expect(getModule(29).dzial).toBe('I. Preliminaria matematyczne')
    expect(getModule(28).dzial).toBe('Preliminaria fizyczne')
    expect(getModule(28).steps.some((step) => step.section === 'I zasada dynamiki')).toBe(true)
    expect(getModule(28).steps.some((step) => step.section === 'Definicja momentu')).toBe(false)
    expect(getModule(28).steps.some((step) => step.section === 'Stopnie swobody')).toBe(false)
    expect(getModule(32).steps.some((step) => /Moment/i.test(step.section))).toBe(true)
    expect(getModule(36).steps.some((step) => step.section === 'Stopnie swobody')).toBe(true)
    expect(getModule(28).steps.some((step) => step.id === '6.1.01' && step.scene.points.some((p) => p.id === 'mass-handle'))).toBe(false)
    const stress = getModule(29).steps.find((step) => step.id === '6.0.03')
    const cube = stress?.scene.cube
    const normal = stress?.scene.vectors.find((vector) => vector.id === 'Tn')
    expect(cube).toBeTruthy()
    expect(normal).toBeTruthy()
    if (cube && normal) {
      expect(normal.from[0]).toBeCloseTo(cube.origin[0] + cube.size / 2, 2)
      expect(normal.from[1]).toBeCloseTo(cube.origin[1], 2)
      expect(normal.from[2]).toBeCloseTo(cube.origin[2], 2)
    }
    for (const id of listedIds) {
      const exercises = getModule(id).steps.filter((step) => step.section === 'Ćwiczenia')
      if (id === 5) {
        expect(exercises.map((step) => step.id)).toEqual(['5.c.01', '5.c.02', '5.t.01', '5.c.04', '5.t.02', '5.t.03', '5.t.04', '5.c.07'])
      } else {
        expect(exercises.length).toBeGreaterThanOrEqual(12)
      }
    }
    expect(getModule(29).hasPractice).toBe(true)
    expect(getModule(36).hasPractice).toBe(true)
    expect(getModule(1).hasPractice).toBe(true)
    expect(getModule(9).hasPractice).toBe(false)
    expect(getModule(12).hasPractice).toBe(false)
    expect(getModule(9).steps).toHaveLength(6)
    expect(getModule(10).steps).toHaveLength(13)
    expect(getModule(11).steps).toHaveLength(6)
    expect(getModule(19).steps).toHaveLength(8)
    expect(getModule(20).steps).toHaveLength(7)
    expect(getModule(12).steps).toHaveLength(5)
    expect(getModule(13).steps).toHaveLength(5)
    expect(getModule(14).steps).toHaveLength(6)
    expect(getModule(21).steps).toHaveLength(7)
    expect(getModule(22).steps).toHaveLength(6)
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
    expect(chapters[0]?.modules.map((mod) => mod.id)).toEqual([1, 2, 3, 4, 5, 29, 30, 31, 15, 16])
    expect(chapters[1]?.modules.map((mod) => mod.id)).toEqual([28, 32, 33, 34, 35])
    expect(chapters[2]?.modules.map((mod) => mod.id)).toEqual([36, 37, 8, 17, 18, 23, 24, 25, 26, 27])
    expect(chapters[3]?.modules.map((mod) => mod.id)).toEqual([9, 10, 11, 19, 20])
    expect(chapters[4]?.modules.map((mod) => mod.id)).toEqual([12, 13, 14, 21, 22, 6])
  })

  it('podmienia gest według ścieżki i zostawia Start laboratorium', () => {
    expect(getModule(10).steps.some((step) => step.goal.type === 'play-motion')).toBe(true)
    const onA = lessonStepsForPath(getModule(35).steps, 'A')
    const onB = lessonStepsForPath(getModule(35).steps, 'B')
    expect(onA.some((step) => step.id === '28.4.01')).toBe(false)
    expect(onB.some((step) => step.id === '28.4.01')).toBe(true)
    const vectorStep = lessonStepsForPath(getModule(29).steps, 'B').find((step) => step.id === '6.0.04')
    expect(vectorStep?.goal.type).toBe('touch')
    expect(vectorStep?.narration.B).toContain('Proszę go dotknąć')
    expect(getModule(29).steps.some((step) => step.id === '6.0.05')).toBe(true)
    expect(getModule(29).steps.some((step) => step.id === '6.c.01')).toBe(true)
  })

  it('lekcje 7 i 8 idą krokami z dokumentacji modułów 1–8', () => {
    const field = getModule(30)
    const div = getModule(31)
    expect(field.steps.slice(0, 8).map((step) => step.id)).toEqual([
      '7.1.01',
      '7.1.02',
      '7.1.03',
      '7.2.01',
      '7.2.02',
      '7.2.03',
      '7.2.04',
      '7.2.05',
    ])
    expect(div.steps.slice(0, 8).map((step) => step.id)).toEqual([
      '8.1.01',
      '8.1.02',
      '8.1.03',
      '8.1.04',
      '8.2.01',
      '8.2.02',
      '8.2.03',
      '8.2.04',
    ])
    const gridB = lessonStepsForPath(field.steps, 'B').find((step) => step.id === '7.1.01')
    const gridA = lessonStepsForPath(field.steps, 'A').find((step) => step.id === '7.1.01')
    expect(gridB?.goal).toEqual({ type: 'touch', id: 'n_200' })
    expect(gridA?.goal.type).toBe('touch-any')
    expect(gridB?.narration.A).toContain('czerwonego węzła')
    expect(gridB?.narration.B).toContain('n_200')
    const n200 = gridB?.scene.points.find((point) => point.id === 'n_200')
    expect(n200?.position).toEqual([2, 0, 0])
    expect(n200?.color).toBe('#ff3b3b')
    expect(gridB?.scene.points).toHaveLength(125)
    const arrow = field.steps.find((step) => step.id === '7.2.01')?.scene.vectors.find((vector) => vector.id === 'F_10')
    expect(arrow?.from).toEqual([1, 0, 0])
    expect(arrow?.to).toEqual([1, 1, 0])
    expect(field.steps.find((step) => step.id === '7.2.02')?.goal).toEqual({
      type: 'snap',
      objectId: 'sample',
      zoneId: 'tip-010',
    })
    expect(field.steps.find((step) => step.id === '7.2.05')?.goal).toMatchObject({
      type: 'snap',
      objectId: 'grad',
      zoneId: 'normal-x',
    })
    const source = div.steps.find((step) => step.id === '8.1.01')
    expect(source?.scene.vectors.find((vector) => vector.id === 'F_10')?.to).toEqual([2, 0, 0])
    expect(source?.narration.B).toContain('div F = 2')
    expect(div.steps.find((step) => step.id === '8.1.02')?.goal.type).toBe('components')
    expect(div.steps.find((step) => step.id === '8.2.01')?.scene.vectors.find((vector) => vector.id === 'rot')?.to).toEqual([
      0, 0, 2,
    ])
    expect(lessonStepsForPath(div.steps, 'B').find((step) => step.id === '8.2.01')?.goal).toEqual({
      type: 'touch',
      id: 'Ft',
    })
    expect(div.steps.find((step) => step.id === '8.2.04')?.goal).toEqual({ type: 'touch', id: 'n_10' })
    expect(field.steps.some((step) => step.id === '7.c.12')).toBe(true)
    expect(div.steps.some((step) => step.id === '8.c.12')).toBe(true)
    expect(field.steps.some((step) => step.id === '30.1.01')).toBe(false)
    expect(div.steps.some((step) => step.id === '31.1.01')).toBe(false)
    expect(field.hasPractice).toBe(true)
    expect(div.hasPractice).toBe(true)
  })
})
