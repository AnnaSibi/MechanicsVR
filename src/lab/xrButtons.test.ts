// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  consumeRisingEdge,
  createEdgeDetector,
  leftXPressed,
  triggerPressed,
} from './xrButtons'

describe('przyciski WebXR xr-standard', () => {
  it('czyta X tylko z lewego kontrolera, buttons[4]', () => {
    const buttons = [{ pressed: false }, { pressed: false }, { pressed: false }, { pressed: false }, { pressed: true }]
    expect(leftXPressed('left', { buttons })).toBe(true)
    expect(leftXPressed('right', { buttons })).toBe(false)
    expect(leftXPressed('left', { buttons }, false)).toBe(true)
  })

  it('wykrywa spust buttons[0]', () => {
    expect(triggerPressed({ buttons: [{ pressed: true }] })).toBe(true)
    expect(triggerPressed({ buttons: [{ pressed: false }] })).toBe(false)
  })

  it('łapie tylko zbocze narastające i debounce', () => {
    const edge = createEdgeDetector()
    expect(consumeRisingEdge(edge, false, 0)).toBe(false)
    expect(consumeRisingEdge(edge, true, 10)).toBe(true)
    expect(consumeRisingEdge(edge, true, 20)).toBe(false)
    expect(consumeRisingEdge(edge, false, 30)).toBe(false)
    expect(consumeRisingEdge(edge, true, 40)).toBe(false)
    expect(consumeRisingEdge(edge, false, 50)).toBe(false)
    expect(consumeRisingEdge(edge, true, 400)).toBe(true)
  })
})
