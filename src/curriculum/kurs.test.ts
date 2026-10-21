import { describe, expect, it } from 'vitest'
import { getModule } from './index'
import { parseKursDocument } from './parseKurs'

describe('kroki z docs/kurs', () => {
  it('moduł 1 zaczyna się od aktywacji i dotknięcia O', () => {
    const steps = getModule(1).steps
    expect(steps.length).toBeGreaterThan(10)
    expect(steps[0]?.id).toBe('1.1.01')
    expect(steps[0]?.goal).toEqual({ type: 'none' })
    expect(steps[1]?.goal).toEqual({ type: 'touch', id: 'origin' })
    expect(steps[1]?.narration.A).toMatch(/Dotknij/)
    expect(steps[1]?.narration.A).not.toBe(steps[1]?.narration.C)
    expect(steps[1]?.narration.B).toMatch(/dwuwymiarowego układu współrzędnych/)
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
})
