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
    expect(tensorCellRgb(0)).toEqual([0.1, 0.12, 0.16])
  })

  it('najgłośniejszą komórkę tablicy nasyca mocniej niż komórkę o ułamku tej wartości', () => {
    const peak = 0.64
    const loud = tensorCellRgb(peak, peak)
    const quiet = tensorCellRgb(peak * 0.3, peak)
    expect(loud[0]).toBeGreaterThan(0.9)
    expect(loud[0] - loud[1]).toBeGreaterThan((quiet[0] - quiet[1]) * 3)
  })
})
