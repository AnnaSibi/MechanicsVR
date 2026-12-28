// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import type { Vec3 } from '../lib/vec'
import { microToCoulomb } from './coulomb'

export type PresetId = 'coulomb' | 'single' | 'dipole' | 'same' | 'quadrupole'

export type ChargeSeed = {
  id: string
  qMicro: number
  position: Vec3
}

export type ElectroPreset = {
  id: PresetId
  title: string
  blurb: string
  charges: ChargeSeed[]
  showFieldLines: boolean
  gridMode: 'off' | 'plane' | 'space'
  testChargeOn: boolean
}

export const PRESETS: ElectroPreset[] = [
  {
    id: 'coulomb',
    title: 'Para ładunków (Prawo Coulomba)',
    blurb: 'Dwa ładunki, wektory F₁₂ i F₂₁ oraz odczyt F = k |q₁ q₂| / r².',
    charges: [
      { id: 'q1', qMicro: 2, position: [-1.3, 0.15, 0] },
      { id: 'q2', qMicro: -2, position: [1.3, 0.15, 0] },
    ],
    showFieldLines: false,
    gridMode: 'off',
    testChargeOn: false,
  },
  {
    id: 'single',
    title: 'Pojedynczy ładunek',
    blurb: 'Pole wychodzi z ładunku dodatniego. Ładunek próbny pokazuje E i F = q₀ E.',
    charges: [{ id: 'q1', qMicro: 3, position: [0, 0.2, 0] }],
    showFieldLines: true,
    gridMode: 'plane',
    testChargeOn: true,
  },
  {
    id: 'dipole',
    title: 'Dipol elektryczny (+ i −)',
    blurb: 'Linie pola biegną od plusa do minusa. W środku natężenia się wzmacniają.',
    charges: [
      { id: 'q1', qMicro: 2.5, position: [-1.1, 0.15, 0] },
      { id: 'q2', qMicro: -2.5, position: [1.1, 0.15, 0] },
    ],
    showFieldLines: true,
    gridMode: 'plane',
    testChargeOn: true,
  },
  {
    id: 'same',
    title: 'Dwa ładunki jednoimienne (+ i +)',
    blurb: 'Linie pola rozchodzą się na boki. W punkcie środkowym E ≈ 0.',
    charges: [
      { id: 'q1', qMicro: 2.5, position: [-1.2, 0.15, 0] },
      { id: 'q2', qMicro: 2.5, position: [1.2, 0.15, 0] },
    ],
    showFieldLines: true,
    gridMode: 'plane',
    testChargeOn: false,
  },
  {
    id: 'quadrupole',
    title: 'Kwadrupol',
    blurb: 'Cztery ładunki naprzemienne w narożach kwadratu.',
    charges: [
      { id: 'q1', qMicro: 2, position: [-1.15, 0.15, -1.15] },
      { id: 'q2', qMicro: -2, position: [1.15, 0.15, -1.15] },
      { id: 'q3', qMicro: 2, position: [1.15, 0.15, 1.15] },
      { id: 'q4', qMicro: -2, position: [-1.15, 0.15, 1.15] },
    ],
    showFieldLines: true,
    gridMode: 'space',
    testChargeOn: false,
  },
]

export function presetById(id: PresetId): ElectroPreset {
  return PRESETS.find((item) => item.id === id) ?? PRESETS[0]
}

export function chargesFromPreset(preset: ElectroPreset) {
  return preset.charges.map((seed) => ({
    id: seed.id,
    q: microToCoulomb(seed.qMicro),
    position: [...seed.position] as Vec3,
  }))
}
