import { describe, expect, it } from 'vitest'
import { axisXSample, hudBlocksWorldPoint } from './hudFit'
import { DEFAULT_HUD_POS, DEFAULT_HUD_SCALE } from './vrEnv'

describe('domyślny panel VR i oś X', () => {
  it('stoi na prawo od środka i jest mniejszy niż pełna karta', () => {
    expect(DEFAULT_HUD_POS[0]).toBeGreaterThan(0.8)
    expect(DEFAULT_HUD_POS[1]).toBeGreaterThan(1)
    expect(DEFAULT_HUD_POS[2]).toBeLessThan(-1.4)
    expect(DEFAULT_HUD_SCALE).toBeLessThan(0.9)
    expect(DEFAULT_HUD_SCALE).toBeGreaterThan(0.6)
  })

  it('nie zasłania osi X od −4 do 4', () => {
    const blocked = axisXSample(4, 0.25).filter((point) => hudBlocksWorldPoint(point))
    expect(blocked).toEqual([])
  })

  it('stara pozycja po lewej nachodzi na oś — sprawdzian geometrii', () => {
    const blocked = axisXSample(4, 0.5).filter((point) =>
      hudBlocksWorldPoint(point, [-0.68, 1.22, -1.52], 1),
    )
    expect(blocked.length).toBeGreaterThan(0)
  })
})
