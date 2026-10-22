import { describe, expect, it } from 'vitest'
import { cross, dot, sub } from '../lib/vec'
import { getModule } from './index'
import { parseKursDocument } from './parseKurs'
import type { ModuleId, VectorSpec } from './types'

describe('kroki z docs/kurs', () => {
  it('moduł 1 zaczyna się od aktywacji i dotknięcia O', () => {
    const steps = getModule(1).steps
    expect(steps.length).toBeGreaterThan(10)
    expect(steps[0]?.id).toBe('1.1.01')
    expect(steps[0]?.goal).toEqual({ type: 'none' })
    expect(steps[1]?.goal).toEqual({ type: 'touch', id: 'origin' })
    expect(steps[1]?.narration.A).toMatch(/Dotknij/)
    expect(steps[1]?.narration.A).toMatch(/punkt, od którego mierzymy/)
    expect(steps[1]?.narration.A).not.toBe(steps[1]?.narration.C)
    expect(steps[1]?.narration.B).toMatch(/dwuwymiarowego układu współrzędnych/)
    expect(steps[1]?.narration.C).toMatch(/wirtualnym laboratorium/)
    const skladowe = steps.find((s) => s.section === 'Ćwiczenia' && s.title === 'Składowe')
    expect(skladowe?.narration.A).toMatch(/zaczyna się w \(1, 2\)/)
    expect(skladowe?.narration.C).toMatch(/x_Q − x_P/)
    const para = steps.find((s) => s.id === '1.4.02b')
    const b = para?.scene.vectors.find((v) => v.id === 'b')
    expect(b?.from).toEqual([0, 0, 0])
    expect(b?.to).toEqual([1, 2, 0])
    const practice = steps.filter((s) => s.section === 'Ćwiczenia')
    expect(practice.map((s) => s.goal.type)).toEqual([
      'touch', 'quiz', 'quiz',
      'touch', 'quiz', 'quiz',
      'snap', 'quiz', 'quiz',
      'snap', 'quiz', 'quiz',
      'touch', 'quiz', 'quiz',
      'snap', 'quiz', 'quiz',
    ])
  })

  it('skrót narracji kopiuje ten sam tekst na A, B i C', () => {
    const step = parseKursDocument(
      `
id: 1
title: Moduł 1
subtitle: próba
color: "#fff"
kroki:
  - id: t.1
    section: próba
    title: Jeden tekst
    narration: Wspólne zdanie.
    scene: { dim: 2 }
    goal: { type: continue }
`,
      'proba.yaml',
    ).steps[0]
    expect(step?.narration).toEqual({ A: 'Wspólne zdanie.', B: 'Wspólne zdanie.', C: 'Wspólne zdanie.' })
    expect(step?.mode).toBe('explore')
    expect(step?.scene.points).toEqual([])
  })

  it('quizy preliminariów rysują wektory z pytania', () => {
    const dummy = (vectors: VectorSpec[]) =>
      vectors.some((vector) => Math.abs(vector.to[0] - 1.8) < 1e-6 && Math.abs(vector.to[1] - 0.9) < 1e-6)

    for (const id of [1, 2, 3, 4, 5, 29] as const satisfies readonly ModuleId[]) {
      const quizzes = getModule(id).steps.filter((step) => step.section === 'Ćwiczenia' && step.goal.type === 'quiz')
      expect(quizzes.length).toBeGreaterThanOrEqual(12)
      for (const quiz of quizzes) {
        expect(dummy(quiz.scene.vectors), quiz.id).toBe(false)
        expect(quiz.scene.hideReadouts, quiz.id).toBe(true)
        const drawn = quiz.scene.vectors.length + quiz.scene.points.length + (quiz.scene.cube ? 1 : 0)
        expect(drawn, quiz.id).toBeGreaterThan(0)
      }
    }

    for (const id of [2, 3, 4, 5] as const) {
      const practice = getModule(id).steps.filter((step) => step.section === 'Ćwiczenia')
      expect(practice, `moduł ${id}`).toHaveLength(18)
      const types = practice.map((step) => step.goal.type)
      for (let i = 0; i < types.length; i += 3) {
        expect(types[i], `moduł ${id}, krok ${i}`).not.toBe('quiz')
        expect(types[i + 1]).toBe('quiz')
        expect(types[i + 2]).toBe('quiz')
      }
      for (const step of practice) {
        if (step.goal.type !== 'touch') continue
        if (step.goal.id === 'origin') continue
        const target = step.goal.id
        const vector = step.scene.vectors.find((item) => item.id === target)
        const point = step.scene.points.find((item) => item.id === target)
        expect(vector ?? point, step.id).toBeTruthy()
        expect((vector ?? point)?.label, step.id).toBeUndefined()
      }
    }

    expect(getModule(2).steps.find((step) => step.id === '2.c.02')?.scene.vectors[0]?.to).toEqual([1, 2, 2])
    expect(getModule(3).steps.find((step) => step.id === '3.c.02')?.scene.vectors.map((vector) => vector.to)).toEqual([
      [1, 2, 0],
      [3, 4, 0],
    ])
    expect(getModule(4).steps.find((step) => step.id === '4.c.11')?.scene.vectors.map((vector) => vector.to)).toEqual([
      [2, 0, 0],
      [0, 3, 0],
    ])
    expect(getModule(4).steps.find((step) => step.id === '4.c.05')?.scene.parallelogram).toMatchObject({ aId: 'i', bId: 'j' })

    const box = getModule(5).steps.find((step) => step.id === '5.c.01')!
    const [a, b, c] = box.scene.vectors.map((vector) => sub(vector.to, vector.from))
    expect(dot(a, cross(b, c))).toBeCloseTo(6)
    expect(getModule(5).steps.find((step) => step.id === '5.c.08')?.scene.parallelepiped).toMatchObject({
      aId: 'i',
      bId: 'j',
      cId: 'k',
    })

    const flat = getModule(5).steps.find((step) => step.id === '5.i.04')!
    const edge = (name: string) => {
      const vector = flat.scene.vectors.find((item) => item.id === name)!
      return sub(vector.to, vector.from)
    }
    expect(Math.abs(dot(edge('a'), cross(edge('b'), edge('cel'))))).toBeLessThan(1e-9)
    expect(Math.abs(dot(edge('a'), cross(edge('b'), edge('wys'))))).toBeGreaterThan(1)
  })

  it('moduł 2 czyta narrację z dokumentacji, a każdy quiz ma własne zdania', () => {
    const steps = getModule(2).steps
    expect(steps.find((s) => s.id === '2.1.01')?.narration.B).toMatch(/trzeciej współrzędnej/)
    expect(steps.find((s) => s.id === '2.2.03')?.narration.B).toMatch(/dualna zorientowana płaszczyzna/)
    expect(steps.find((s) => s.id === '2.6.06')?.narration.C).not.toMatch(/Tekst objaśniający/)
    const quizzes = steps.filter((s) => /^2\.c\.\d+$/.test(s.id))
    expect(quizzes).toHaveLength(12)
    for (const quiz of quizzes) {
      expect(quiz.narration.A.trim(), quiz.id).not.toBe('')
      expect(quiz.narration.B.trim(), quiz.id).not.toBe('')
      expect(quiz.narration.C.trim(), quiz.id).not.toBe('')
      expect(quiz.narration.A, quiz.id).not.toBe(quiz.narration.B)
    }
    expect(quizzes[0]?.narration.A).toMatch(/od \(1, 0, 2\) do \(4, 2, 2\)/)
    expect(quizzes[0]?.narration.B).toMatch(/Q − P/)
  })

  it('moduły 3–5 czytają narrację z dokumentacji, a każdy quiz ma własne zdania', () => {
    const filled = (id: ModuleId, prefix: string) => {
      const quizzes = getModule(id).steps.filter((step) => new RegExp(`^${prefix}\\.c\\.\\d+$`).test(step.id))
      expect(quizzes, `moduł ${id}`).toHaveLength(12)
      for (const quiz of quizzes) {
        expect(quiz.narration.A.trim(), quiz.id).not.toBe('')
        expect(quiz.narration.B.trim(), quiz.id).not.toBe('')
        expect(quiz.narration.C.trim(), quiz.id).not.toBe('')
      }
      return quizzes
    }

    expect(getModule(3).steps.find((s) => s.id === '3.2.05')?.narration.C).toMatch(/część antysymetryczna/)
    expect(filled(3, '3')[0]?.narration.A).toMatch(/kąt prosty/)
    expect(getModule(4).steps.find((s) => s.id === '4.1.01')?.narration.A).toMatch(/skosie kratki/)
    expect(filled(4, '4')[0]?.narration.A).toMatch(/rozpięta ramka/)
    expect(getModule(5).steps.find((s) => s.id === '5.2.01')?.narration.A).toMatch(/dnem pudełka/)
    expect(filled(5, '5')[0]?.narration.A).toMatch(/Jaka jest objętość/)
  })
})
