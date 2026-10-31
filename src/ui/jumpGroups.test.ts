import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import { buildPractice } from '../exercises'
import { buildJumpGroups } from './jumpGroups.ts'

describe('lista skoku', () => {
  it('grupuje kroki lekcji według sekcji', () => {
    const steps = getModule(1).steps
    const groups = buildJumpGroups(steps, 'lesson', [])
    expect(groups.length).toBeGreaterThan(1)
    expect(groups[0].items[0].index).toBe(0)
    expect(groups[0].items[0].label.startsWith('Krok 1 · ')).toBe(true)
    const ids = groups.flatMap((g) => g.items.map((i) => i.index))
    expect(ids).toEqual(steps.map((_, i) => i))
  })

  it('w ćwiczeniach rozdziela kolejne ćwiczenia i numeruje każdy krok', () => {
    const bank = buildPractice(1, 42)
    const groups = buildJumpGroups(bank.steps, 'practice', bank.starts)
    expect(groups.length).toBeGreaterThan(1)
    const items = groups.flatMap((group) => group.items)
    expect(items).toHaveLength(bank.steps.length)
    expect(items.map((item) => item.index)).toEqual(bank.steps.map((_, i) => i))
    expect(items[0].label.startsWith('Krok 1 · ')).toBe(true)
    expect(items.at(-1)?.label.startsWith(`Krok ${bank.steps.length} · `)).toBe(true)
  })
})
