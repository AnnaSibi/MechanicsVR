import { describe, expect, it } from 'vitest'
import { tripleCard } from './tripleCard'

const pose = (to: [number, number, number]) => ({ from: [0, 0, 0] as [number, number, number], to })

describe('tripleCard', () => {
  const poses = {
    a: pose([2, 0, 1]),
    b: pose([3, 0, -1]),
    c: pose([-1, 3, 0]),
  }

  it('rozpisuje składowe i objętość 15', () => {
    expect(tripleCard(poses, 'components')).toBe(
      ['a = (2, 0, 1)', 'b = (3, 0, -1)', 'a×b = (0, 5, 0)', 'c = (-1, 3, 0)', '(a×b) · c = 0 + 15 + 0 = 15', 'V = |15|'].join('\n'),
    )
  })

  it('rozpisuje połowę i szóstą objętości', () => {
    expect(tripleCard(poses, 'half')).toBe('V = |(a×b) · c| = |15|\nV\' = V/2 = 7.5')
    expect(tripleCard(poses, 'sixth')).toBe('V = |(a×b) · c| = |15|\nV\' = V/2 = 7.5\nV\'\' = V\'/3 = V/6 = 2.5')
    expect(tripleCard(poses, 'vectors')).toContain('V = |15|')
    expect(tripleCard(poses, 'perm', 'bac')).toBe('(b×a)·c = -15\nV = |-15|')
  })

  it('liczy kąt między c a a×b', () => {
    const card = tripleCard(poses, 'angle') ?? ''
    expect(card).toMatch(/\|a×b\| = 5/)
    expect(card).toMatch(/V = \|15\|/)
    expect(card).toMatch(/cos\(alpha\) = 0\.95/)
  })
})
