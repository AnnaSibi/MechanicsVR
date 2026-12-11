import { describe, expect, it } from 'vitest'
import { splitSubscripts } from './subIndex'

describe('indeks dolny na tablicy', () => {
  it('zamienia podkreślenie z na indeks, a x i y zostawia', () => {
    expect(splitSubscripts('a_z=2')).toEqual([
      { text: 'a', sub: false },
      { text: 'z', sub: true },
      { text: '=2', sub: false },
    ])
    expect(splitSubscripts('b_z=−1')).toEqual([
      { text: 'b', sub: false },
      { text: 'z', sub: true },
      { text: '=−1', sub: false },
    ])
    expect(splitSubscripts('aₓ=1')).toEqual([{ text: 'aₓ=1', sub: false }])
    expect(splitSubscripts('pole cienia = (a×b)_z = 4')).toEqual([
      { text: 'pole cienia = (a×b)', sub: false },
      { text: 'z', sub: true },
      { text: ' = 4', sub: false },
    ])
    expect(splitSubscripts('ε_ijk a_j b_k')).toEqual([
      { text: 'ε', sub: false },
      { text: 'ijk', sub: true },
      { text: ' a', sub: false },
      { text: 'j', sub: true },
      { text: ' b', sub: false },
      { text: 'k', sub: true },
    ])
  })
})
