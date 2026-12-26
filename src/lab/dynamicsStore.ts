// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { create } from 'zustand'
import {
  DEFAULT_DYNAMICS_PARAMS,
  solveDynamics,
  type DynamicsParams,
  type DynamicsResult,
} from './dynamicsSystem'

type DynamicsUi = {
  params: DynamicsParams
  result: DynamicsResult
  selected: number | null
  selectionPinned: boolean
  highlight: string | null
  cutMode: boolean
  setParam: (key: keyof DynamicsParams, value: number) => void
  setSelected: (id: number | null) => void
  resetSelection: () => void
  setHighlight: (id: string | null) => void
  setCutMode: (on: boolean) => void
  reset: () => void
}

function solve(params: DynamicsParams): DynamicsResult {
  return solveDynamics(params)
}

export const useDynamics = create<DynamicsUi>((set, get) => ({
  params: { ...DEFAULT_DYNAMICS_PARAMS },
  result: solve(DEFAULT_DYNAMICS_PARAMS),
  selected: null,
  selectionPinned: false,
  highlight: null,
  cutMode: false,
  setParam: (key, value) => {
    const params = { ...get().params, [key]: value }
    set({ params, result: solve(params) })
  },
  setSelected: (selected) => set({ selected, selectionPinned: true, cutMode: selected != null }),
  resetSelection: () => set({ selected: null, selectionPinned: false, cutMode: false, highlight: null }),
  setHighlight: (highlight) => set({ highlight }),
  setCutMode: (cutMode) => set({ cutMode, selected: cutMode ? get().selected : null }),
  reset: () =>
    set({
      params: { ...DEFAULT_DYNAMICS_PARAMS },
      result: solve(DEFAULT_DYNAMICS_PARAMS),
      selected: null,
      selectionPinned: false,
      highlight: null,
      cutMode: false,
    }),
}))

export function isolatedElement(
  selected: number | null,
  selectionPinned: boolean,
  focus?: number,
): number | null {
  if (selectionPinned) return selected
  return focus ?? selected
}
