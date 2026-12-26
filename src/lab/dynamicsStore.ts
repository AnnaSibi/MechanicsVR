// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { create } from 'zustand'
import {
  checkEquation,
  emptyProgress,
  markSolved,
  nextOpenEquation,
  resetEquation,
  termHighlight,
  type BuilderProgress,
  type CheckResult,
  type DynamicsEquation,
  type EquationSide,
  type SignedTerm,
  type TermId,
} from './dynamicsEquationBuilder'
import {
  DEFAULT_DYNAMICS_PARAMS,
  solveDynamics,
  type DynamicsParams,
  type DynamicsResult,
} from './dynamicsSystem'

type Draft = {
  equationId: string | null
  left: EquationSide
  right: EquationSide
  side: 'left' | 'right'
  sign: 1 | -1
  failed: boolean
  hint: boolean
  reveal: boolean
  feedback: CheckResult | null
}

type DynamicsUi = {
  params: DynamicsParams
  result: DynamicsResult
  selected: number | null
  selectionPinned: boolean
  highlight: string | null
  cutMode: boolean
  progress: BuilderProgress
  draft: Draft
  setParam: (key: keyof DynamicsParams, value: number) => void
  setSelected: (id: number | null) => void
  resetSelection: () => void
  setHighlight: (id: string | null) => void
  setCutMode: (on: boolean) => void
  setDraftSide: (side: 'left' | 'right') => void
  setDraftSign: (sign: 1 | -1) => void
  addDraftTerm: (id: TermId) => void
  removeDraftTerm: (side: 'left' | 'right', index: number) => void
  clearDraft: () => void
  checkDraft: () => CheckResult | null
  showHint: () => void
  revealFormula: () => void
  resetEquationProgress: (equationId: string) => void
  resetBuilder: () => void
  reset: () => void
}

function solve(params: DynamicsParams): DynamicsResult {
  return solveDynamics(params)
}

function blankDraft(equation: DynamicsEquation | null): Draft {
  return {
    equationId: equation?.id ?? null,
    left: [],
    right: [],
    side: 'left',
    sign: 1,
    failed: false,
    hint: false,
    reveal: false,
    feedback: null,
  }
}

function draftFor(progress: BuilderProgress, body: number | null): Draft {
  if (body == null) return blankDraft(null)
  return blankDraft(nextOpenEquation(progress, body))
}

export const useDynamics = create<DynamicsUi>((set, get) => ({
  params: { ...DEFAULT_DYNAMICS_PARAMS },
  result: solve(DEFAULT_DYNAMICS_PARAMS),
  selected: null,
  selectionPinned: false,
  highlight: null,
  cutMode: false,
  progress: emptyProgress(),
  draft: blankDraft(null),
  setParam: (key, value) => {
    const params = { ...get().params, [key]: value }
    set({ params, result: solve(params) })
  },
  setSelected: (selected) =>
    set({
      selected,
      selectionPinned: true,
      cutMode: selected != null,
      highlight: null,
      draft: draftFor(get().progress, selected),
    }),
  resetSelection: () =>
    set({
      selected: null,
      selectionPinned: false,
      cutMode: false,
      highlight: null,
      draft: blankDraft(null),
    }),
  setHighlight: (highlight) => set({ highlight }),
  setCutMode: (cutMode) => set({ cutMode, selected: cutMode ? get().selected : null }),
  setDraftSide: (side) => set({ draft: { ...get().draft, side } }),
  setDraftSign: (sign) => set({ draft: { ...get().draft, sign } }),
  addDraftTerm: (id) => {
    const draft = get().draft
    if (!draft.equationId) return
    const term: SignedTerm = { id, sign: id === '0' ? 1 : draft.sign }
    const next = {
      ...draft,
      [draft.side]: [...draft[draft.side], term],
      feedback: null,
    }
    set({ draft: next, highlight: termHighlight(id) })
  },
  removeDraftTerm: (side, index) => {
    const draft = get().draft
    const list = draft[side].filter((_, i) => i !== index)
    set({ draft: { ...draft, [side]: list, feedback: null } })
  },
  clearDraft: () => {
    const current = get().selected != null ? nextOpenEquation(get().progress, get().selected!) : null
    set({ draft: blankDraft(current), highlight: null })
  },
  checkDraft: () => {
    const { draft, progress, selected } = get()
    if (!draft.equationId || selected == null) return null
    const equation = nextOpenEquation(progress, selected)
    if (!equation || equation.id !== draft.equationId) return null
    const result = checkEquation(equation, draft.left, draft.right)
    if (result.ok) {
      const nextProgress = markSolved(progress, equation, draft.left, draft.right)
      set({
        progress: nextProgress,
        draft: { ...draftFor(nextProgress, selected), feedback: result },
      })
    } else {
      set({ draft: { ...draft, failed: true, feedback: result } })
    }
    return result
  },
  showHint: () => set({ draft: { ...get().draft, hint: true } }),
  revealFormula: () => {
    if (!get().draft.failed) return
    set({ draft: { ...get().draft, reveal: true } })
  },
  resetEquationProgress: (equationId) => {
    const progress = resetEquation(get().progress, equationId)
    set({ progress, draft: draftFor(progress, get().selected) })
  },
  resetBuilder: () => set({ progress: emptyProgress(), draft: draftFor(emptyProgress(), get().selected), highlight: null }),
  reset: () =>
    set({
      params: { ...DEFAULT_DYNAMICS_PARAMS },
      result: solve(DEFAULT_DYNAMICS_PARAMS),
      selected: null,
      selectionPinned: false,
      highlight: null,
      cutMode: false,
      progress: emptyProgress(),
      draft: blankDraft(null),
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
