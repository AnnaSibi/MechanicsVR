import { describe, expect, it } from 'vitest'
import { acceptDragHit, keepMinLength, MIN_TIP_LEN, offsetOnPlane, snapIntegerTip } from './dragPose'
import { dist, length, sub } from './vec'

describe('keepMinLength', () => {
  it('nie rusza dostatecznie długiego wektora', () => {
    expect(keepMinLength([0, 0, 0], [2, 0, 0], [1, 0, 0])).toEqual([2, 0, 0])
  })

  it('nie pozwala grota zapaść się do początku', () => {
    const to = keepMinLength([0, 0, 0], [0.01, 0, 0], [0, 1, 0])
    expect(length(sub(to, [0, 0, 0]))).toBeCloseTo(MIN_TIP_LEN)
    expect(to[0]).toBeGreaterThan(0)
  })

  it('przy zerowym hitcie bierze kierunek zapasowy', () => {
    const to = keepMinLength([1, 2, 0], [1, 2, 0], [0, 0, 2])
    expect(dist(to, [1, 2, 0])).toBeCloseTo(MIN_TIP_LEN)
    expect(to[2]).toBeCloseTo(MIN_TIP_LEN)
  })
})

describe('snapIntegerTip', () => {
  it('zaokrągla do kratki, gdy wynik nie jest zerem', () => {
    expect(snapIntegerTip([0, 0, 0], [1.6, 0.2, -0.4], 3)).toEqual([2, 0, 0])
  })

  it('nie składa wektora do (0,0,0) — skacze na ±1 w stronę przeciągania', () => {
    expect(snapIntegerTip([0, 0, 0], [0.2, 0.05, 0], 3)).toEqual([1, 0, 0])
    expect(snapIntegerTip([0, 0, 0], [-0.3, 0.1, 0], 3)).toEqual([-1, 0, 0])
  })

  it('pozwala przejść przez początek na przeciwną kratkę', () => {
    expect(snapIntegerTip([0, 0, 0], [-0.6, 0, 0], 3)).toEqual([-1, 0, 0])
  })

  it('w 2D zostawia z = z początku', () => {
    expect(snapIntegerTip([0, 0, 0], [0.2, 1.4, 9], 2)).toEqual([0, 1, 0])
  })
})

describe('offsetOnPlane', () => {
  it('usuwa składową wzdłuż normalnej, żeby kotwica została na płaszczyźnie celu', () => {
    const offset = offsetOnPlane([2, -1, 4], [0, 0, 1])
    expect(offset[0]).toBeCloseTo(2)
    expect(offset[1]).toBeCloseTo(-1)
    expect(offset[2]).toBeCloseTo(0)
  })
})

describe('acceptDragHit', () => {
  it('odrzuca NaN i skok telesportu', () => {
    expect(acceptDragHit([Number.NaN, 0, 0], [0, 0, 0])).toBeNull()
    expect(acceptDragHit([80, 0, 0], [0, 0, 0])).toBeNull()
    expect(acceptDragHit([1, 0, 0], [0, 0, 0])).toEqual([1, 0, 0])
  })
})
