// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { beforeEach, describe, expect, it } from 'vitest'
import { MAX_CHARGES, MIN_CHARGES, coulombToMicro } from './coulomb'
import { useElectro } from './electroStore'

describe('stan modułu elektrostatyki', () => {
  beforeEach(() => {
    useElectro.getState().resetAll()
  })

  it('startuje od presetu pary Coulomba z dwoma ładunkami', () => {
    const state = useElectro.getState()
    expect(state.presetId).toBe('coulomb')
    expect(state.charges).toHaveLength(2)
    expect(coulombToMicro(state.charges[0].q)).toBeCloseTo(2)
    expect(coulombToMicro(state.charges[1].q)).toBeCloseTo(-2)
  })

  it('nie schodzi poniżej 1 i nie przekracza 6 ładunków', () => {
    const store = useElectro.getState()
    store.removeCharge()
    expect(useElectro.getState().charges).toHaveLength(MIN_CHARGES)
    for (let i = 0; i < 10; i += 1) useElectro.getState().addCharge()
    expect(useElectro.getState().charges).toHaveLength(MAX_CHARGES)
  })

  it('reset symulacji przywraca pozycje ze zrzutu', () => {
    const start = useElectro.getState().charges[0].position
    useElectro.getState().setChargePosition('q1', [2, 1, 0])
    useElectro.getState().startSim()
    useElectro.getState().stepSim(0.02)
    useElectro.getState().resetSim()
    expect(useElectro.getState().charges[0].position).toEqual(start)
    expect(useElectro.getState().simulating).toBe(false)
  })

  it('preset dipola włącza linie pola i ładunek próbny', () => {
    useElectro.getState().applyPreset('dipole')
    const state = useElectro.getState()
    expect(state.charges).toHaveLength(2)
    expect(state.showFieldLines).toBe(true)
    expect(state.probeOn).toBe(true)
    expect(state.charges[0].q).toBeGreaterThan(0)
    expect(state.charges[1].q).toBeLessThan(0)
  })
})
