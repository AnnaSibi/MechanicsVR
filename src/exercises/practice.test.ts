import { describe, expect, it } from 'vitest'
import { buildPractice, exerciseCount } from './index'
import type { ModuleId } from '../curriculum/types'

describe('bank ćwiczeń', () => {
  const modules: ModuleId[] = [1, 2, 3, 4, 5]

  it('buduje pełny zestaw dla każdego modułu', () => {
    for (const id of modules) {
      const bank = buildPractice(id, 42)
      expect(bank.starts.length).toBe(exerciseCount(id))
      expect(bank.steps.length).toBeGreaterThan(bank.starts.length)
      for (const start of bank.starts) {
        expect(bank.steps[start]).toBeTruthy()
        expect(bank.steps[start].exerciseIndex).toBeTypeOf('number')
      }
      const menus = bank.steps.filter((s) => s.goal.type === 'menu')
      expect(menus).toHaveLength(exerciseCount(id))
      const last = menus[menus.length - 1]
      if (last.goal.type === 'menu') {
        expect(last.goal.actions.some((a) => a.action === 'next')).toBe(false)
        expect(last.goal.actions.some((a) => a.action === 'sala')).toBe(true)
      }
    }
  })

  it('zmienia liczby przy innym ziarnie', () => {
    const a = buildPractice(1, 1)
    const b = buildPractice(1, 99)
    expect(a.steps[0].narration.B).not.toEqual(b.steps[0].narration.B)
  })

  it('trzyma narrację w drugiej osobie', () => {
    const bank = buildPractice(3, 7)
    const spoken = bank.steps.map((s) => s.narration.B).join(' ')
    expect(spoken).toMatch(/Ustaw|Dotknij|Wskaż|Obejrzyj|Sklasyfikuj|Wybierz|Odgadnij/)
  })

  it('nie pisze współrzędnych na punktach do wskazania', () => {
    for (const id of modules) {
      const bank = buildPractice(id, 3)
      for (const step of bank.steps) {
        const goal = step.goal
        const ids =
          goal.type === 'touch'
            ? [goal.id]
            : goal.type === 'touch-any' || goal.type === 'touch-all'
              ? goal.ids
              : []
        if (!step.scene.points.some((p) => ids.includes(p.id))) continue
        for (const p of step.scene.points) {
          expect(p.label ?? '', `${step.id} ${p.id}`).not.toMatch(/\d/)
        }
      }
    }
  })
})
