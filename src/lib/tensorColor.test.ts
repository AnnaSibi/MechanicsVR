import { describe, expect, it } from 'vitest'
import { tensorCellRgb } from './tensorColor'

describe('kolor komórki a⊗b', () => {
  it('maluje plus na czerwono, a minus na niebiesko', () => {
    const plus = tensorCellRgb(0.8)
    const minus = tensorCellRgb(-0.8)
    expect(plus[0]).toBeGreaterThan(plus[1])
    expect(plus[0]).toBeGreaterThan(plus[2])
    expect(minus[2]).toBeGreaterThan(minus[0])
    expect(minus[2]).toBeGreaterThan(minus[1])
  })

  it('mocniej nasyca większą wartość bezwzględną znormalizowanej komórki', () => {
    const quiet = tensorCellRgb(0.15)
    const loud = tensorCellRgb(0.9)
    expect(loud[0] - loud[1]).toBeGreaterThan(quiet[0] - quiet[1])
    expect(tensorCellRgb(0)).toEqual([0.13, 0.15, 0.2])
  })
})
