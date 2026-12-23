// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { create } from 'zustand'
import {
  idleCalibration,
  isCalibrating,
  type CalibrationState,
} from './calibrationMachine'
import type { AnchorPose } from './xrAnchor'

type CalibrationStore = {
  state: CalibrationState
  orbitFrozen: boolean
  worldPose: AnchorPose | null
  setState: (state: CalibrationState) => void
  setOrbitFrozen: (frozen: boolean) => void
  setWorldPose: (pose: AnchorPose | null) => void
  resetRuntime: () => void
}

export const useCalibration = create<CalibrationStore>((set) => ({
  state: idleCalibration(),
  orbitFrozen: false,
  worldPose: null,
  setState: (state) => set({ state }),
  setOrbitFrozen: (orbitFrozen) => set({ orbitFrozen }),
  setWorldPose: (worldPose) => set({ worldPose }),
  resetRuntime: () =>
    set({
      state: idleCalibration(),
      orbitFrozen: false,
      worldPose: null,
    }),
}))

export function calibrationLocksPointers(state: CalibrationState): boolean {
  return isCalibrating(state.phase)
}
