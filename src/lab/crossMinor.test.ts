import { describe, expect, it } from 'vitest'
import { cross } from '../lib/vec'
import { CROSS_MINORS, crossComponent, highlightColumns, minorDeterminant } from './crossMinor'

const a: [number, number, number] = [1, 2, 0]
const b: [number, number, number] = [0, 1, 2]

describe('minory iloczynu wektorowego', () => {
  it('bierze kolumny cyklicznie i stawia plus przed wyznacznikiem', () => {
    expect(CROSS_MINORS.x.columns).toEqual([1, 2])
    expect(CROSS_MINORS.y.columns).toEqual([2, 0])
    expect(CROSS_MINORS.z.columns).toEqual([0, 1])
    expect(CROSS_MINORS.x.sign).toBe(1)
    expect(CROSS_MINORS.y.sign).toBe(1)
    expect(CROSS_MINORS.z.sign).toBe(1)
    expect(CROSS_MINORS.y.headers).toEqual(['Z', 'X'])
  })

  it('dla y liczy a_z b_x − a_x b_z i nie zmienia liczby', () => {
    expect(minorDeterminant('y', a, b)).toBe(-2)
    expect(crossComponent('y', a, b)).toBe(-2)
    expect(crossComponent('x', a, b)).toBe(4)
    expect(crossComponent('z', a, b)).toBe(1)
    expect([crossComponent('x', a, b), crossComponent('y', a, b), crossComponent('z', a, b)]).toEqual(
      cross(a, b),
    )
  })

  it('podświetla kolumny minora, przy y najpierw z, potem x', () => {
    expect(highlightColumns('yz')).toEqual([1, 2])
    expect(highlightColumns('xz')).toEqual([2, 0])
    expect(highlightColumns('xy')).toEqual([0, 1])
  })
})
