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
