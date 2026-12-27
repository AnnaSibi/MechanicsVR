// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { create } from 'zustand'
import {
  checkEquation,
  emptyProgress,
  equationById,
  firstUnsolvedOfKind,
  markSolved,
  neighborEquation,
  nextOpenEquation,
  nextUnsolvedOfKind,
  resetEquation,
  termHighlight,
  type BuilderProgress,
  type CheckResult,
  type DynamicsEquation,
  type EquationKind,
  type EquationSide,
  type SignedTerm,
  type TermId,
} from './dynamicsEquationBuilder'
import { travelRange, type TravelRange } from './dynamicsLayout'
import {
  EMPTY_FORCE_COUNTS,
  allForcesIdentified,
  checkForceCounts,
  forceInstanceId,
  isForceOnBody,
  type ForceCountCheck,
  type ForceCountGuess,
  type ForceCountKey,
} from './dynamicsForces'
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
  activeEquationId: string | null
  draft: Draft
  s: number
  playing: boolean
  playDir: 1 | -1
  range: TravelRange
  fbdOk: Record<number, boolean>
  accelOk: Record<number, boolean>
  forceCounts: ForceCountGuess
  forceCountCheck: ForceCountCheck | null
  forceCountsOk: boolean
  identifiedForces: Record<string, boolean>
  identifyHint: string | null
  setParam: (key: keyof DynamicsParams, value: number) => void
  setTravel: (s: number) => void
  togglePlay: () => void
  tickMotion: (dt: number) => void
  setSelected: (id: number | null) => void
  resetSelection: () => void
  showAll: () => void
  setHighlight: (id: string | null) => void
  setCutMode: (on: boolean) => void
  setDraftSide: (side: 'left' | 'right') => void
  setDraftSign: (sign: 1 | -1) => void
  addDraftTerm: (id: TermId, side?: 'left' | 'right') => void
  removeDraftTerm: (side: 'left' | 'right', index: number) => void
  clearDraft: () => void
  checkDraft: (kind?: EquationKind) => CheckResult | null
  showHint: () => void
  revealFormula: () => void
  resetEquationProgress: (equationId: string) => void
  resetBuilder: () => void
  approveFbd: (body: number) => void
  approveAccel: (body: number) => void
  setForceCount: (key: ForceCountKey, value: number | null) => void
  submitForceCounts: () => ForceCountCheck
  identifyForce: (body: number, force: string) => 'ok' | 'wrong' | 'repeat'
  syncDraft: (kind?: EquationKind) => void
  setActiveEquation: (id: string | null) => void
  stepEquation: (kind: EquationKind, dir: -1 | 1) => void
  beginEquationStage: (kind: EquationKind) => void
  reset: () => void
}

function solve(params: DynamicsParams): DynamicsResult {
  return solveDynamics(params)
}

function clampToRange(range: TravelRange, s: number): number {
  return Math.min(range.max, Math.max(range.min, s))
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

function draftFor(progress: BuilderProgress, body: number | null, kind?: EquationKind): Draft {
  if (body == null) return blankDraft(null)
  return blankDraft(nextOpenEquation(progress, body, kind))
}

function draftForEquation(equation: DynamicsEquation | null): Draft {
  return blankDraft(equation)
}

function applyEquation(equation: DynamicsEquation | null) {
  return {
    activeEquationId: equation?.id ?? null,
    selected: equation?.body ?? null,
    selectionPinned: true,
    cutMode: equation != null,
    highlight: null,
    draft: draftForEquation(equation),
  }
}

export function equationKindForStage(stage?: number): EquationKind | undefined {
  if (stage === 4) return 'newton'
  if (stage === 5) return 'friction'
  if (stage === 7) return 'constraint'
  return undefined
}

export const useDynamics = create<DynamicsUi>((set, get) => ({
  params: { ...DEFAULT_DYNAMICS_PARAMS },
  result: solve(DEFAULT_DYNAMICS_PARAMS),
  selected: null,
  selectionPinned: false,
  highlight: null,
  cutMode: false,
  progress: emptyProgress(),
  activeEquationId: null,
  draft: blankDraft(null),
  s: 0,
  playing: false,
  playDir: 1,
  range: travelRange(DEFAULT_DYNAMICS_PARAMS),
  fbdOk: {},
  accelOk: {},
  forceCounts: { ...EMPTY_FORCE_COUNTS },
  forceCountCheck: null,
  forceCountsOk: false,
  identifiedForces: {},
  identifyHint: null,
  setParam: (key, value) => {
    const params = { ...get().params, [key]: value }
    const result = solve(params)
    const range = travelRange(params)
    const s = clampToRange(range, get().s)
    const playing = result.status === 'moving' ? get().playing : false
    set({ params, result, s, playing, range })
  },
  setTravel: (value) => {
    const s = clampToRange(get().range, value)
    set({ s, playing: false })
  },
  togglePlay: () => {
    const { playing, result, s, range } = get()
    if (playing) {
      set({ playing: false })
      return
    }
    if (result.status !== 'moving') return
    const dir: 1 | -1 = result.solution.a1 >= 0 ? 1 : -1
    let playDir = dir
    if (dir > 0 && s >= range.max - 1e-6) playDir = -1
    if (dir < 0 && s <= range.min + 1e-6) playDir = 1
    set({ playing: true, playDir })
  },
  tickMotion: (dt) => {
    const { playing, result, s, playDir, range } = get()
    if (!playing) return
    if (result.status !== 'moving') {
      set({ playing: false })
      return
    }
    const speed = Math.max(0.035, Math.min(0.16, 0.07 * Math.abs(result.solution.a1)))
    let next = s + playDir * speed * dt
    let nextDir = playDir
    if (next >= range.max) {
      next = range.max
      nextDir = -1
    } else if (next <= range.min) {
      next = range.min
      nextDir = 1
    }
    set({ s: next, playDir: nextDir })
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
      activeEquationId: null,
      draft: blankDraft(null),
    }),
  showAll: () =>
    set({
      selected: null,
      selectionPinned: true,
      cutMode: false,
      highlight: null,
      identifyHint: null,
    }),
  setHighlight: (highlight) => set({ highlight }),
  setCutMode: (cutMode) => set({ cutMode, selected: cutMode ? get().selected : null }),
  setDraftSide: (side) => set({ draft: { ...get().draft, side } }),
  setDraftSign: (sign) => set({ draft: { ...get().draft, sign } }),
  addDraftTerm: (id, side) => {
    const draft = get().draft
    if (!draft.equationId) return
    const target = side ?? draft.side
    const term: SignedTerm = { id, sign: id === '0' ? 1 : draft.sign }
    const next = {
      ...draft,
      side: target,
      [target]: [...draft[target], term],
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
    const current = equationById(get().activeEquationId) ?? (get().selected != null ? nextOpenEquation(get().progress, get().selected!) : null)
    set({ draft: blankDraft(current), highlight: null })
  },
  checkDraft: (kind) => {
    const { draft, progress, selected, activeEquationId } = get()
    if (!draft.equationId) return null
    const equation =
      equationById(activeEquationId) ??
      (selected == null ? null : nextOpenEquation(progress, selected, kind))
    if (!equation || equation.id !== draft.equationId) return null
    if (kind && equation.kind !== kind) return null
    const result = checkEquation(equation, draft.left, draft.right)
    if (result.ok) {
      const nextProgress = markSolved(progress, equation, draft.left, draft.right)
      const next = kind ? nextUnsolvedOfKind(nextProgress, kind, equation.id) : nextOpenEquation(nextProgress, equation.body, kind)
      set({
        progress: nextProgress,
        ...applyEquation(next && next.id !== equation.id ? next : equation),
        draft: { ...draftForEquation(next && next.id !== equation.id ? next : equation), feedback: result },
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
    const equation = equationById(equationId)
    set({
      progress,
      ...(equation ? applyEquation(equation) : { draft: draftFor(progress, get().selected) }),
    })
  },
  resetBuilder: () => {
    const kind = equationById(get().activeEquationId)?.kind
    const progress = emptyProgress()
    if (kind) {
      set({ progress, ...applyEquation(firstUnsolvedOfKind(progress, kind)) })
      return
    }
    set({ progress, draft: draftFor(progress, get().selected), highlight: null })
  },
  approveFbd: (body) => set({ fbdOk: { ...get().fbdOk, [body]: true } }),
  approveAccel: (body) => set({ accelOk: { ...get().accelOk, [body]: true } }),
  setForceCount: (key, value) =>
    set({
      forceCounts: { ...get().forceCounts, [key]: value },
      forceCountCheck: null,
    }),
  submitForceCounts: () => {
    const result = checkForceCounts(get().forceCounts)
    set({ forceCountCheck: result, forceCountsOk: result.ok || get().forceCountsOk })
    return result
  },
  identifyForce: (body, force) => {
    if (!isForceOnBody(body, force)) {
      set({ identifyHint: 'Ta siła nie działa na wybraną bryłę. Wskaż inną siłę z listy.' })
      return 'wrong'
    }
    const id = forceInstanceId(body, force)
    if (get().identifiedForces[id]) {
      set({ identifyHint: 'Ta siła jest już wskazana. Wybierz kolejną.' })
      return 'repeat'
    }
    const identifiedForces = { ...get().identifiedForces, [id]: true }
    set({
      identifiedForces,
      identifyHint: allForcesIdentified(identifiedForces)
        ? 'Wskazano wszystkie siły układu. Krok lokalizacji sił jest zaliczony.'
        : `Wskazano siłę na bryle ${body}. Wskaż kolejną siłę.`,
    })
    return 'ok'
  },
  syncDraft: (kind) => {
    const { progress, selected, draft, activeEquationId } = get()
    if (kind) {
      const active = equationById(activeEquationId)
      if (active && active.kind === kind) {
        if (draft.equationId !== active.id) set({ draft: blankDraft(active) })
        return
      }
      const open = firstUnsolvedOfKind(progress, kind)
      set(applyEquation(open))
      return
    }
    const open = selected == null ? null : nextOpenEquation(progress, selected, kind)
    if ((open?.id ?? null) !== draft.equationId) set({ draft: blankDraft(open) })
  },
  setActiveEquation: (id) => {
    const equation = equationById(id)
    if (!equation) return
    set(applyEquation(equation))
  },
  stepEquation: (kind, dir) => {
    const next = neighborEquation(kind, get().activeEquationId, dir)
    if (next) set(applyEquation(next))
  },
  beginEquationStage: (kind) => {
    const { progress, activeEquationId } = get()
    const active = equationById(activeEquationId)
    if (active && active.kind === kind) {
      set(applyEquation(active))
      return
    }
    set(applyEquation(firstUnsolvedOfKind(progress, kind)))
  },
  reset: () =>
    set({
      params: { ...DEFAULT_DYNAMICS_PARAMS },
      result: solve(DEFAULT_DYNAMICS_PARAMS),
      selected: null,
      selectionPinned: false,
      highlight: null,
      cutMode: false,
      progress: emptyProgress(),
      activeEquationId: null,
      draft: blankDraft(null),
      s: 0,
      playing: false,
      playDir: 1,
      range: travelRange(DEFAULT_DYNAMICS_PARAMS),
      fbdOk: {},
      accelOk: {},
      forceCounts: { ...EMPTY_FORCE_COUNTS },
      forceCountCheck: null,
      forceCountsOk: false,
      identifiedForces: {},
      identifyHint: null,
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
