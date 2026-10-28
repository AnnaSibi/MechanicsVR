import { describe, expect, it } from 'vitest'
import { cross, length, sub } from '../lib/vec'
import { buildExam } from './buildExam'
import { EXAM_LENGTH } from './difficulty'

describe('egzamin', () => {
  it('zawsze ma 10 pytań', () => {
    for (const path of ['A', 'B', 'C'] as const) {
      const steps = buildExam(path, 7)
      expect(steps).toHaveLength(EXAM_LENGTH)
      expect(new Set(steps.map((s) => s.id)).size).toBe(EXAM_LENGTH)
      expect(steps.every((s) => s.expectedText)).toBe(true)
    }
  })

  it('ścieżka A jest łagodniejsza niż C', () => {
    const a = buildExam('A', 11)
    const c = buildExam('C', 11)
    const a2d = a.filter((s) => s.scene.dim === 2).length
    const c3d = c.filter((s) => s.scene.dim === 3).length
    expect(a2d).toBeGreaterThanOrEqual(5)
    expect(c3d).toBeGreaterThanOrEqual(5)
    expect(c.some((s) => /iloczyn mieszany|\[a, b, c\]|a⊗b|Sarrus|wersor/i.test(s.narration.C + s.narration.B + s.title + s.section))).toBe(true)
    expect(a.every((s) => !s.narration.A.includes('tensor'))).toBe(true)
    expect(a.every((s) => !s.narration.A.includes('iloczyn mieszany'))).toBe(true)
  })

  it('inne ziarno daje inne liczby', () => {
    const x = buildExam('B', 1)
    const y = buildExam('B', 99)
    expect(x[0].narration.B).not.toEqual(y[0].narration.B)
  })

  it('nie pisze współrzędnych na punktach do wskazania', () => {
    for (const path of ['A', 'B', 'C'] as const) {
      const steps = buildExam(path, 7)
      const q = steps[0]
      expect(q.goal.type).toBe('touch')
      for (const p of q.scene.points) {
        expect(p.label ?? '').not.toMatch(/\d/)
      }
    }
  })

  it('pytanie 7 rysuje wektory z wyrażenia', () => {
    for (const path of ['A', 'B', 'C'] as const) {
      for (const seed of [1, 7, 42]) {
        const step = buildExam(path, seed).find((item) => item.id === 'e7')!
        expect(step.scene.vectors.length, `${path} ${seed}`).toBeGreaterThan(0)
        const text = step.narration.B
        if (text.includes('a + b') || text.includes('strzałka a plus')) expect(step.scene.sumGhost).not.toBe(false)
        if (text.includes('a · b') && !text.includes('+')) expect(step.scene.sumGhost).toBe(false)
      }
    }
  })

  it('pytanie o |a×b| ma dokładne całkowite pole', () => {
    for (const path of ['B', 'C'] as const) {
      for (const seed of [1, 2, 7, 13, 42, 99, 128, 255]) {
        const step = buildExam(path, seed).find((s) => s.id === 'e9')!
        const a = step.scene.vectors.find((v) => v.id === 'a')!
        const b = step.scene.vectors.find((v) => v.id === 'b')!
        const area = length(cross(sub(a.to, a.from), sub(b.to, b.from)))
        expect(Math.abs(area - Math.round(area)), `${path} seed ${seed}`).toBeLessThan(1e-9)
        expect(step.goal.type).toBe('quiz')
        if (step.goal.type === 'quiz') {
          expect(step.goal.options[step.goal.correct]).toBe(String(Math.round(area)))
        }
      }
    }
  })
})
