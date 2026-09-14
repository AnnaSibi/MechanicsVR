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
    const ids = groups.flatMap((g) => g.items.map((i) => i.index))
    expect(ids).toEqual(steps.map((_, i) => i))
  })

  it('w ćwiczeniach pokazuje start każdego zadania', () => {
    const bank = buildPractice(1, 42)
    const groups = buildJumpGroups(bank.steps, 'practice', bank.starts)
    expect(groups).toHaveLength(1)
    expect(groups[0].items).toHaveLength(bank.starts.length)
    expect(groups[0].items.map((i) => i.index)).toEqual(bank.starts)
  })
})
