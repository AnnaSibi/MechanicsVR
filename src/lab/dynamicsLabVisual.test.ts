// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import lab from './DynamicsLab.tsx?raw'

describe('wizualizacja układu lekcji 6', () => {
  it('nie rysuje obręczy wokół krążków przy podświetleniu brył', () => {
    expect(lab).not.toMatch(/radius \+ 0\.035/)
    expect(lab).not.toMatch(/r9 \+ 0\.03/)
    expect(lab).not.toMatch(/selected && \([\s\S]*torusGeometry/)
  })

  it('rysuje dwukolorowe nici zamiast kulek-znaczników', () => {
    expect(lab).toMatch(/CanvasTexture/)
    expect(lab).toMatch(/threadPatternShift/)
    expect(lab).not.toMatch(/sphereGeometry args=\{\[0\.032/)
    expect(lab).not.toMatch(/showMarker/)
  })
})
