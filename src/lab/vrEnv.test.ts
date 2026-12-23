// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { sessionModeForEnv } from './vrEnv'

describe('wejście WebXR według otoczenia', () => {
  it('Pokój otwiera immersive-ar, pozostałe tryby zostają w immersive-vr', () => {
    expect(sessionModeForEnv('passthrough')).toBe('immersive-ar')
    expect(sessionModeForEnv('black')).toBe('immersive-vr')
    expect(sessionModeForEnv('story')).toBe('immersive-vr')
  })
})
