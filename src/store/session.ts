import { create } from 'zustand'
import { getModule, type ModuleId, type PathId } from '../curriculum'
import { lessonStepsForPath } from '../curriculum/forPath'
import { shuffleQuizOptions } from '../curriculum/shuffleQuiz'
import type { Goal, SceneSpec, Step, VectorSpec } from '../curriculum/types'
import { buildPractice } from '../exercises'
import { buildExam } from '../exam/buildExam'
import type { ExamAnswer } from '../exam/types'
import { add, angleBetween, cross, dist, dot, length, projectOnDir, rotateFromAxis, scalarTriple, sub, type Vec3 } from '../lib/vec'
import { PRACTICE_VOICE_SEED, practiceNarrationClip } from '../content/cwiczeniaNarracja'
import { modul2NarrationClip } from '../content/modul2SciezkaB'
import { modul3NarrationClip } from '../content/modul3SciezkaB'
import { modul4NarrationClip } from '../content/modul4SciezkaB'
import { modul5NarrationClip } from '../content/modul5SciezkaB'
import { modul6NarrationClip } from '../content/modul6SciezkaB'
import { narrationClip } from '../content/modul1SciezkaB'
import { endAnia } from '../assistant/aniaStore'
import { isAssistantActive } from '../assistant/assistantGate'
import { setSpeechVolume, speakNarration, stopSpeech } from '../lib/speech'
import { readViewChoice, writeViewChoice, type ViewChoice } from '../lab/phoneWindowMath'
import { DEFAULT_HUD_POS, type VrEnv } from '../lab/vrEnv'
import { useElectro } from '../electro/electroStore'

function requestExitVR() {
  void import('../lab/xr').then((m) => m.exitVR()).catch(() => {})
}

export const SUCCEED_MS = 720
export const FINISH_MS = 900

export type Pose = { from: Vec3; to: Vec3 }
export type ScreenId = 'home' | 'lab' | 'report' | 'electro'
export type TrackId = 'lesson' | 'practice' | 'exam'

type SessionState = {
  screen: ScreenId
  track: TrackId
  path: PathId
  moduleId: ModuleId
  steps: Step[]
  stepIndex: number
  practiceSeed: number
  exerciseStarts: number[]
  examLog: ExamAnswer[]
  muted: boolean
  /** 0–1, głośność nagrania i mowy. */
  volume: number
  vrReady: boolean
  feedback: string | null
  verdict: 'ok' | 'err' | null
  touched: string[]
  poses: Record<string, Pose>
  pointPos: Record<string, Vec3>
  lambda: number
  angleDeg: number
  matrixNormalized: boolean
  dragging: boolean
  grabHover: boolean
  vrEnv: VrEnv
  viewChoice: ViewChoice
  phoneRecenter: number
  hudPos: Vec3
  celebrate: boolean
  speechEnded: boolean
  hasInteracted: boolean
  antisymOn: boolean
  swapCross: boolean
  areaPhase: 0 | 1
  permutation: string
  triedPerms: string[]
  movedIds: string[]

  step: () => Step
  scene: () => SceneSpec
  progress: () => { current: number; total: number; section: string }

  setPath: (path: PathId) => void
  enterLab: (moduleId: ModuleId) => void
  enterPractice: (moduleId: ModuleId) => void
  enterExam: () => void
  enterElectro: () => void
  skipExamQuestion: () => void
  chooseMenu: (action: 'retry' | 'next' | 'sala') => void
  gotoStep: (index: number) => void
  exitLab: () => void
  setMuted: (muted: boolean) => void
  setVolume: (volume: number) => void
  setVrReady: (ready: boolean) => void
  setDragging: (v: boolean) => void
  setGrabHover: (v: boolean) => void
  setVrEnv: (env: VrEnv) => void
  setViewChoice: (choice: ViewChoice) => void
  bumpPhoneRecenter: () => void
  setHudPos: (pos: Vec3) => void
  resetHudPos: () => void
  setMatrixNormalized: (v: boolean) => void
  setLambda: (v: number) => void
  setAngle: (deg: number) => void
  speakCurrent: () => void
  next: () => void
  prev: () => void
  resetStepRuntime: () => void
  touch: (id: string) => void
  /** Po animacji cięcia równoległościanu. */
  advanceAfterDivision: () => void
  answerQuiz: (index: number) => void
  updateVectorPose: (id: string, pose: Pose) => void
  nudgeVectorComponent: (id: string, axis: 0 | 1 | 2, delta: number) => void
  updatePoint: (id: string, position: Vec3) => void
  checkSnap: (objectId: string, zoneId: string) => void
  setAntisymOn: (v: boolean) => void
  setSwapCross: (v: boolean) => void
  tryPermutation: (id: string) => void
  setPoseSilent: (id: string, pose: Pose) => void
}

function posesFrom(scene: SceneSpec): Record<string, Pose> {
  const poses: Record<string, Pose> = {}
  for (const v of scene.vectors) poses[v.id] = { from: v.from, to: v.to }
  return poses
}

function pointsFrom(scene: SceneSpec): Record<string, Vec3> {
  const pts: Record<string, Vec3> = {}
  for (const p of scene.points) pts[p.id] = p.position
  return pts
}

function goalIds(goal: Goal): string[] {
  if (goal.type === 'touch') return [goal.id]
  if (goal.type === 'touch-any' || goal.type === 'touch-all') return goal.ids
  return []
}

function vectorById(scene: SceneSpec, id: string): VectorSpec | undefined {
  return scene.vectors.find((v) => v.id === id)
}

type SetState = (partial: Partial<SessionState> | ((s: SessionState) => Partial<SessionState>)) => void

let liveLock = false
let epoch = 0

function cancelPending() {
  epoch += 1
  liveLock = false
}

function later(fn: () => void, ms: number) {
  const my = epoch
  setTimeout(() => {
    if (my !== epoch) return
    fn()
  }, ms)
}

function scheduleNext(get: () => SessionState, ms = SUCCEED_MS) {
  if (liveLock) return
  liveLock = true
  later(() => {
    liveLock = false
    if (get().screen !== 'lab') return
    get().next()
  }, ms)
}

function succeed(get: () => SessionState, set: SetState) {
  if (get().verdict === 'ok') return
  noteExam(get, set, true)
  set({ verdict: 'ok', feedback: null })
}

function fail(get: () => SessionState, set: SetState, text: string, extra?: { chosen?: string }) {
  noteExam(get, set, false, { note: text, chosen: extra?.chosen })
  set({ verdict: 'err', feedback: text })
  if (get().track === 'exam') {
    scheduleNext(get)
    return
  }
  later(() => {
    if (get().verdict === 'err') set({ verdict: null })
  }, 1600)
}

function noteExam(
  get: () => SessionState,
  set: SetState,
  ok: boolean,
  extra?: { chosen?: string; note?: string },
) {
  if (get().track !== 'exam') return
  const index = get().stepIndex
  if (get().examLog.some((e) => e.index === index)) return
  const step = get().step()
  const path = get().path
  set({
    examLog: [
      ...get().examLog,
      {
        index,
        id: step.id,
        title: step.title,
        prompt: step.narration[path],
        ok,
        expected: step.expectedText,
        chosen: extra?.chosen,
        note: extra?.note ?? (ok ? undefined : step.wrongText),
      },
    ],
  })
}

function pairPoses(poses: Record<string, Pose>): { a: Pose; b: Pose; bId: string } | null {
  const a = poses.ta ?? poses.a
  const b = poses.tb ?? poses.b
  const bId = poses.tb ? 'tb' : poses.b ? 'b' : null
  if (!a || !b || !bId) return null
  return { a, b, bId }
}

function angleFromPoses(poses: Record<string, Pose>, fallback = 45): number {
  const pair = pairPoses(poses)
  if (!pair) return fallback
  const da = sub(pair.a.to, pair.a.from)
  const db = sub(pair.b.to, pair.b.from)
  if (length(da) < 1e-9 || length(db) < 1e-9) return fallback
  return (angleBetween(da, db) * 180) / Math.PI
}

function withLiveProjection(poses: Record<string, Pose>): Record<string, Pose> {
  if (!poses.proj) return poses
  const pair = pairPoses(poses)
  if (!pair) return poses
  const da = sub(pair.a.to, pair.a.from)
  const db = sub(pair.b.to, pair.b.from)
  const projected = projectOnDir(db, da)
  return {
    ...poses,
    proj: { from: pair.a.from, to: add(pair.a.from, projected) },
  }
}

function runtimeFrom(step: Step, index: number, extra: Partial<SessionState> = {}): Partial<SessionState> {
  const poses = withLiveProjection(posesFrom(step.scene))
  return {
    stepIndex: index,
    feedback: null,
    verdict: null,
    touched: [],
    poses,
    pointPos: pointsFrom(step.scene),
    lambda: 1,
    angleDeg: step.scene.angleControl ? angleFromPoses(poses) : 45,
    matrixNormalized: Boolean(step.scene.matrix?.normalized),
    celebrate: Boolean(step.celebrate),
    speechEnded: false,
    hasInteracted: false,
    antisymOn: step.scene.matrix?.mode === 'antisym',
    swapCross: false,
    areaPhase: 0,
    permutation: 'abc',
    triedPerms: [],
    movedIds: [],
    grabHover: false,
    dragging: false,
    ...extra,
  }
}

function maybeAdvanceFromLive(
  get: () => SessionState,
  set: (partial: Partial<SessionState> | ((s: SessionState) => Partial<SessionState>)) => void,
) {
  if (liveLock || !get().hasInteracted) return
  const goal = get().step().goal
  const poses = get().poses

  if (goal.type === 'lambda') {
    if (Math.abs(get().lambda - goal.value) <= goal.tolerance) succeed(get, set)
    return
  }
  if (goal.type === 'product-xx') {
    const a = poses.ta
    const b = poses.tb
    if (!a || !b) return
    const row = goal.row ?? 0
    const col = goal.col ?? 0
    const ai = a.to[row] - a.from[row]
    const bj = b.to[col] - b.from[col]
    if (Math.abs(ai * bj - goal.value) <= 0.75) succeed(get, set)
    return
  }
  if (goal.type === 'dot-zero' || goal.type === 'orientation') {
    const a = poses[goal.aId]
    const b = poses[goal.bId]
    if (!a || !b) return
    const da = sub(a.to, a.from)
    const db = sub(b.to, b.from)
    const d = dot(da, db)
    if (goal.type === 'dot-zero' && Math.abs(d) <= goal.tolerance) succeed(get, set)
    if (goal.type === 'orientation' && goal.mode === 'perpendicular' && Math.abs(d) <= 0.25) {
      succeed(get, set)
    }
    if (goal.type === 'orientation' && goal.mode === 'parallel') {
      const la = length(da)
      const lb = length(db)
      if (la > 0.2 && lb > 0.2 && Math.abs(Math.abs(d) / (la * lb) - 1) < 0.08) {
        succeed(get, set)
      }
    }
    return
  }
  if (goal.type === 'angle' && Math.abs(get().angleDeg - goal.value) <= goal.tolerance) {
    succeed(get, set)
    return
  }
  if (goal.type === 'moved-both') {
    if (goal.ids.every((id) => get().movedIds.includes(id))) succeed(get, set)
    return
  }
  if (goal.type === 'moved-any') {
    if (goal.ids.some((id) => get().movedIds.includes(id))) succeed(get, set)
    return
  }
  if (goal.type === 'area-extrema') {
    const a = poses.a
    const b = poses.b
    if (!a || !b) return
    const da = sub(a.to, a.from)
    const db = sub(b.to, b.from)
    const la = length(da)
    const lb = length(db)
    if (la < 0.2 || lb < 0.2) return
    const sin = length(cross(da, db)) / (la * lb)
    const phase = get().areaPhase
    if (phase === 0 && sin >= 0.82) {
      set({ areaPhase: 1, feedback: 'Duże pole jest. Teraz zbliż wektory, aż równoległobok zgaśnie.' })
      return
    }
    if (phase === 1 && sin <= 0.18) succeed(get, set)
    return
  }
  if (goal.type === 'triple-volume') {
    const a = poses.a
    const b = poses.b
    const c = poses.c
    if (!a || !b || !c) return
    const da = sub(a.to, a.from)
    const db = sub(b.to, b.from)
    const dc = sub(c.to, c.from)
    const S = scalarTriple(da, db, dc)
    if (goal.mode === 'abs' && goal.value !== undefined) {
      if (Math.abs(Math.abs(S) - goal.value) <= 0.4) succeed(get, set)
      return
    }
    if (goal.mode === 'band' && goal.min != null && goal.max != null) {
      const volume = Math.abs(S)
      const inside = goal.closed
        ? volume >= goal.min - 1e-6 && volume <= goal.max + 1e-6
        : volume > goal.min && volume < goal.max
      if (inside) succeed(get, set)
      return
    }
    const vmax = length(cross(da, db)) * length(dc)
    if (vmax < 0.4) return
    const ratio = Math.abs(S) / vmax
    if (goal.mode === 'max') {
      if (get().movedIds.includes('c') && ratio >= 0.995) succeed(get, set)
      return
    }
    if (goal.mode === 'half' && Math.abs(ratio - 0.5) <= 0.12) succeed(get, set)
    if (goal.mode === 'zero' && ratio <= 0.08) succeed(get, set)
    if (goal.mode === 'negative' && S < -0.12 * vmax) succeed(get, set)
    return
  }
  if (goal.type === 'length') {
    const p = poses[goal.objectId]
    if (!p) return
    if (Math.abs(length(sub(p.to, p.from)) - goal.value) <= goal.tolerance) succeed(get, set)
    return
  }
  if (goal.type === 'components') {
    const p = poses[goal.objectId]
    if (!p) return
    if (goal.from && dist(p.from, goal.from) > goal.tolerance) return
    if (dist(p.to, goal.to) > goal.tolerance) return
    succeed(get, set)
    return
  }
  if (goal.type === 'dot-value') {
    const a = poses[goal.aId]
    const b = poses[goal.bId]
    if (!a || !b) return
    const d = dot(sub(a.to, a.from), sub(b.to, b.from))
    if (Math.abs(d - goal.value) <= goal.tolerance) succeed(get, set)
    return
  }
  if (goal.type === 'area-value') {
    const a = poses[goal.aId]
    const b = poses[goal.bId]
    if (!a || !b) return
    const area = length(cross(sub(a.to, a.from), sub(b.to, b.from)))
    if (Math.abs(area - goal.value) <= goal.tolerance) succeed(get, set)
    return
  }
  if (goal.type === 'place') {
    const p = poses[goal.objectId]
    if (p && dist(p.to, goal.position) <= goal.tolerance) succeed(get, set)
  }
}

export const useSession = create<SessionState>((set, get) => ({
  screen: 'home',
  track: 'lesson',
  path: 'B',
  moduleId: 1,
  steps: getModule(1).steps,
  stepIndex: 0,
  practiceSeed: 1,
  exerciseStarts: [],
  examLog: [],
  muted: false,
  volume: 1,
  vrReady: false,
  feedback: null,
  verdict: null,
  touched: [],
  poses: {},
  pointPos: {},
  lambda: 1,
  angleDeg: 45,
  matrixNormalized: false,
  dragging: false,
  grabHover: false,
  vrEnv: 'black',
  viewChoice: readViewChoice(),
  phoneRecenter: 0,
  hudPos: DEFAULT_HUD_POS,
  celebrate: false,
  speechEnded: false,
  hasInteracted: false,
  antisymOn: false,
  swapCross: false,
  areaPhase: 0,
  permutation: 'abc',
  triedPerms: [],
  movedIds: [],

  step: () => {
    const steps = get().steps
    return steps[get().stepIndex] ?? getModule(get().moduleId).steps[0]
  },
  scene: () => get().step().scene,
  progress: () => {
    const steps = get().steps
    const step = steps[get().stepIndex] ?? steps[0]
    return { current: get().stepIndex + 1, total: steps.length, section: step?.section ?? '' }
  },

  setPath: (path) => {
    const { screen, track, moduleId, stepIndex, steps } = get()
    if (screen === 'lab' && track === 'lesson') {
      const currentId = steps[stepIndex]?.id
      const newSteps = lessonStepsForPath(getModule(moduleId).steps, path)
      const matchedIndex = currentId ? newSteps.findIndex((s) => s.id === currentId) : -1
      const nextIndex = matchedIndex >= 0 ? matchedIndex : Math.min(stepIndex, Math.max(0, newSteps.length - 1))
      const step = newSteps[nextIndex] ?? newSteps[0]
      cancelPending()
      stopSpeech()
      set({
        path,
        steps: newSteps,
        ...runtimeFrom(step, nextIndex, { celebrate: false }),
      })
      queueMicrotask(() => get().speakCurrent())
      if (step?.goal?.type === 'none') later(() => get().next(), 400)
      return
    }
    set({ path })
  },

  enterLab: (moduleId) => {
    const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0
    const steps = shuffleQuizOptions(lessonStepsForPath(getModule(moduleId).steps, get().path), seed)
    const first = steps[0]
    cancelPending()
    stopSpeech()
    set({
      screen: 'lab',
      track: 'lesson',
      moduleId,
      steps,
      exerciseStarts: [],
      ...runtimeFrom(first, 0),
    })
    queueMicrotask(() => get().speakCurrent())
    if (first.goal.type === 'none') later(() => get().next(), 400)
  },

  enterPractice: (moduleId) => {
    const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0
    const voiceSeed = moduleId <= 4 ? PRACTICE_VOICE_SEED : seed
    const bank = buildPractice(moduleId, voiceSeed)
    const steps = shuffleQuizOptions(bank.steps, seed)
    const first = steps[0]
    cancelPending()
    stopSpeech()
    set({
      screen: 'lab',
      track: 'practice',
      moduleId,
      steps,
      practiceSeed: seed,
      exerciseStarts: bank.starts,
      ...runtimeFrom(first, 0),
    })
    queueMicrotask(() => get().speakCurrent())
  },

  enterExam: () => {
    const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0
    const steps = shuffleQuizOptions(buildExam(get().path, seed), seed)
    const first = steps[0]
    cancelPending()
    stopSpeech()
    set({
      screen: 'lab',
      track: 'exam',
      moduleId: 1,
      steps,
      practiceSeed: seed,
      exerciseStarts: steps.map((_, i) => i),
      examLog: [],
      ...runtimeFrom(first, 0),
    })
    queueMicrotask(() => get().speakCurrent())
  },

  enterElectro: () => {
    cancelPending()
    stopSpeech()
    useElectro.getState().resetAll()
    set({
      screen: 'electro',
      dragging: false,
      grabHover: false,
      celebrate: false,
      feedback: null,
      verdict: null,
    })
  },

  skipExamQuestion: () => {
    if (get().track !== 'exam') return
    if (get().examLog.some((e) => e.index === get().stepIndex)) return
    fail(get, set, 'Pytanie pominięte.', { chosen: 'pominięte' })
  },

  chooseMenu: (action) => {
    if (action === 'sala') {
      get().exitLab()
      return
    }
    const { moduleId, stepIndex, steps, exerciseStarts, practiceSeed } = get()
    const current = steps[stepIndex]?.exerciseIndex ?? 0
    if (action === 'next') {
      const nextStart = exerciseStarts.find((s) => s > stepIndex)
      if (nextStart == null) {
        get().exitLab()
        return
      }
      const nextStep = steps[nextStart]
      cancelPending()
      stopSpeech()
      set(runtimeFrom(nextStep, nextStart))
      queueMicrotask(() => get().speakCurrent())
      return
    }
    const seed = practiceSeed + 17 + current * 997
    const voiceSeed = moduleId <= 4 ? PRACTICE_VOICE_SEED : seed
    const bank = buildPractice(moduleId, voiceSeed)
    const shuffled = shuffleQuizOptions(bank.steps, seed)
    const start = bank.starts[current] ?? 0
    const first = shuffled[start]
    cancelPending()
    stopSpeech()
    set({
      steps: shuffled,
      practiceSeed: seed,
      exerciseStarts: bank.starts,
      ...runtimeFrom(first, start),
    })
    queueMicrotask(() => get().speakCurrent())
  },

  gotoStep: (index) => {
    if (get().track === 'exam') return
    const { steps, screen } = get()
    if (index < 0 || index >= steps.length) return
    const step = steps[index]
    if (!step) return
    cancelPending()
    stopSpeech()
    set({
      screen: screen === 'home' ? 'lab' : screen,
      ...runtimeFrom(step, index, { celebrate: false }),
    })
    queueMicrotask(() => get().speakCurrent())
  },

  exitLab: () => {
    cancelPending()
    void endAnia()
    stopSpeech()
    requestExitVR()
    later(() => {
      set({
        screen: 'home',
        celebrate: false,
        feedback: null,
        verdict: null,
        dragging: false,
        grabHover: false,
        speechEnded: true,
        hasInteracted: false,
      })
    }, 80)
  },

  setMuted: (muted) => {
    if (muted) {
      set({ muted: true })
      stopSpeech()
      return
    }
    const volume = get().volume > 0 ? get().volume : 0.8
    set({ muted: false, volume })
    setSpeechVolume(volume)
  },

  setVolume: (volume) => {
    const next = Math.min(1, Math.max(0, Math.round(volume * 20) / 20))
    set({ volume: next, muted: next === 0 })
    setSpeechVolume(next)
    if (next === 0) stopSpeech()
  },

  setVrReady: (vrReady) => set({ vrReady }),
  setDragging: (dragging) => set({ dragging }),
  setGrabHover: (grabHover) => set({ grabHover }),
  setVrEnv: (vrEnv) => set({ vrEnv }),
  setViewChoice: (viewChoice) => {
    writeViewChoice(viewChoice)
    set({ viewChoice })
  },
  bumpPhoneRecenter: () => set({ phoneRecenter: get().phoneRecenter + 1 }),
  setHudPos: (hudPos) => set({ hudPos }),
  resetHudPos: () => set({ hudPos: DEFAULT_HUD_POS }),
  setMatrixNormalized: (matrixNormalized) => {
    set({ matrixNormalized, hasInteracted: true })
    if (matrixNormalized && get().step().goal.type === 'toggle-normalize') succeed(get, set)
  },

  setLambda: (lambda) => {
    const scene = get().scene()
    const scaled = vectorById(scene, 'scaled-a')
    if (scaled) {
      const orig = scene.vectors.find((v) => v.id === 'original-a') ?? scaled
      const dir = sub(orig.to, orig.from)
      const to: Vec3 = [
        orig.from[0] + dir[0] * lambda,
        orig.from[1] + dir[1] * lambda,
        orig.from[2] + dir[2] * lambda,
      ]
      set({
        lambda,
        hasInteracted: true,
        poses: { ...get().poses, 'scaled-a': { from: orig.from, to } },
      })
    } else {
      set({ lambda, hasInteracted: true })
    }
    maybeAdvanceFromLive(get, set)
  },

  setAngle: (deg) => {
    const poses = get().poses
    const pair = pairPoses(poses)
    if (pair) {
      const scene = get().scene()
      const initialB = vectorById(scene, pair.bId)
      const da = sub(pair.a.to, pair.a.from)
      const planeHint = initialB ? sub(initialB.to, initialB.from) : sub(pair.b.to, pair.b.from)
      const len = length(sub(pair.b.to, pair.b.from)) || 2.2
      const dir = rotateFromAxis(da, planeHint, deg, len)
      const next = withLiveProjection({
        ...poses,
        [pair.bId]: { from: pair.a.from, to: add(pair.a.from, dir) },
      })
      set({
        angleDeg: deg,
        hasInteracted: true,
        poses: next,
      })
    } else {
      set({ angleDeg: deg, hasInteracted: true })
    }
    maybeAdvanceFromLive(get, set)
  },

  speakCurrent: () => {
    const { path, muted, volume, moduleId, track } = get()
    const step = get().step()
    const text = step.narration[path]
    set({ speechEnded: false })
    setSpeechVolume(volume)
    if (isAssistantActive()) {
      stopSpeech()
      set({ speechEnded: true })
      return
    }
    if (muted || volume <= 0 || !text) {
      set({ speechEnded: true })
      return
    }
    const clip =
      narrationClip(moduleId, path, track, step.id) ??
      modul2NarrationClip(moduleId, path, track, step.id) ??
      modul3NarrationClip(moduleId, path, track, step.id) ??
      modul4NarrationClip(moduleId, path, track, step.id) ??
      modul5NarrationClip(moduleId, path, track, step.id) ??
      modul6NarrationClip(moduleId, path, track, step.id) ??
      practiceNarrationClip(moduleId, track, step.id)
    speakNarration(text, clip, () => {
      if (get().screen !== 'lab') return
      set({ speechEnded: true })
    })
  },

  next: () => {
    if (get().screen !== 'lab') return
    const { stepIndex, steps, track } = get()
    if (stepIndex >= steps.length - 1) {
      if (track === 'exam') {
        cancelPending()
        later(() => {
          requestExitVR()
          set({ screen: 'report', verdict: null, feedback: null, celebrate: false, dragging: false, grabHover: false })
        }, SUCCEED_MS)
        return
      }
      cancelPending()
      set({ celebrate: true, verdict: 'ok' })
      later(() => get().exitLab(), FINISH_MS)
      return
    }
    const nextIndex = stepIndex + 1
    const nextStep = steps[nextIndex]
    cancelPending()
    stopSpeech()
    set(runtimeFrom(nextStep, nextIndex))
    queueMicrotask(() => {
      get().speakCurrent()
      if (nextStep.goal.type === 'none') later(() => get().next(), 350)
    })
  },

  prev: () => {
    if (get().track === 'exam') return
    const { stepIndex, steps } = get()
    if (stepIndex <= 0) return
    const prevIndex = stepIndex - 1
    const prevStep = steps[prevIndex]
    cancelPending()
    stopSpeech()
    set(runtimeFrom(prevStep, prevIndex, { celebrate: false }))
    queueMicrotask(() => get().speakCurrent())
  },

  resetStepRuntime: () => {
    const step = get().step()
    cancelPending()
    set({
      feedback: null,
      verdict: null,
      touched: [],
      poses: withLiveProjection(posesFrom(step.scene)),
      pointPos: pointsFrom(step.scene),
      lambda: 1,
      angleDeg: step.scene.angleControl ? angleFromPoses(withLiveProjection(posesFrom(step.scene))) : 45,
      hasInteracted: false,
      antisymOn: step.scene.matrix?.mode === 'antisym',
      swapCross: false,
      areaPhase: 0,
      permutation: 'abc',
      triedPerms: [],
      movedIds: [],
    })
  },

  advanceAfterDivision: () => {
    const step = get().step()
    if (step.scene.division !== 'cut') return
    if (get().verdict === 'ok') return
    const goal = step.goal
    if (goal.type !== 'touch-all') return
    if (!goal.ids.every((id) => get().touched.includes(id))) return
    succeed(get, set)
  },

  touch: (id) => {
    const step = get().step()
    const goal = step.goal
    const ids = goalIds(goal)
    const chipIds = step.scene.chips?.map((c) => c.id) ?? []
    const isCandidate =
      ids.includes(id) ||
      chipIds.includes(id) ||
      step.scene.points.some((p) => p.id === id) ||
      step.scene.vectors.some((v) => v.id === id) ||
      id.startsWith('cell-') ||
      id.startsWith('axis-') ||
      id === 'origin' ||
      id.startsWith('bivector-') ||
      id.startsWith('line-') ||
      id.startsWith('comp-') ||
      id.startsWith('solid-') ||
      id.startsWith('shadow-') ||
      id.startsWith('board-')

    if (goal.type === 'play-motion') {
      const playId = step.scene.motionLab?.playId ?? 'play'
      if (id === playId) succeed(get, set)
      return
    }
    if (goal.type === 'touch') {
      if (id === goal.id) succeed(get, set)
      else if (isCandidate) fail(get, set, step.wrongText ?? 'To nie jest właściwy obiekt.')
      return
    }
    if (goal.type === 'touch-any') {
      if (goal.ids.includes(id)) succeed(get, set)
      else if (isCandidate) fail(get, set, step.wrongText ?? 'To nie jest poprawny punkt.')
      return
    }
    if (goal.type === 'touch-all') {
      if (!goal.ids.includes(id)) {
        if (isCandidate) fail(get, set, step.wrongText ?? 'Inna kolejność / inny obiekt.')
        return
      }
      if (goal.ordered) {
        const expected = goal.ids[get().touched.length]
        if (id !== expected) {
          fail(get, set, step.wrongText ?? 'Inna kolejność / inny obiekt.')
          return
        }
      }
      const nextTouched = get().touched.includes(id) ? get().touched : [...get().touched, id]
      set({ touched: nextTouched, feedback: null })
      if (goal.ids.every((x) => nextTouched.includes(x))) {
        if (step.scene.division === 'cut') return
        succeed(get, set)
      }
    }
  },

  answerQuiz: (index) => {
    const step = get().step()
    const goal = step.goal
    if (goal.type !== 'quiz') return
    const chosen = goal.options[index]
    if (index === goal.correct) {
      noteExam(get, set, true, { chosen })
      succeed(get, set)
    } else {
      fail(get, set, step.wrongText ?? 'To nie ta wartość. Dodaj jeszcze raz wyrazy z przekątnej.', { chosen })
    }
  },

  nudgeVectorComponent: (id, axis, delta) => {
    const pose = get().poses[id]
    if (!pose) return
    const to: Vec3 = [pose.to[0], pose.to[1], pose.to[2]]
    let next = Math.round(to[axis]) + delta
    next = Math.max(-6, Math.min(6, next))
    to[axis] = next
    if (to[0] === 0 && to[1] === 0 && to[2] === 0) to[axis] = delta > 0 ? 1 : -1
    get().updateVectorPose(id, { from: [pose.from[0], pose.from[1], pose.from[2]], to })
  },

  updateVectorPose: (id, pose) => {
    const poses = withLiveProjection({ ...get().poses, [id]: pose })
    const scene = get().scene()
    const orig = scene.vectors.find((v) => v.id === 'original-a') ?? scene.vectors.find((v) => v.id === id)
    let lambda = get().lambda
    if (id === 'scaled-a' && orig) {
      const base = length(sub(orig.to, orig.from)) || 1
      const cur = sub(pose.to, pose.from)
      const dir = sub(orig.to, orig.from)
      lambda = dot(cur, dir) / (base * base)
    }
    let angleDeg = get().angleDeg
    const a = poses.ta ?? poses.a
    const b = poses.tb ?? poses.b
    if (a && b && (id === 'tb' || id === 'b' || id === 'ta' || id === 'a')) {
      angleDeg = (angleBetween(sub(a.to, a.from), sub(b.to, b.from)) * 180) / Math.PI
    }
    const movedIds = get().movedIds.includes(id) ? get().movedIds : [...get().movedIds, id]
    set({ poses, lambda, angleDeg, feedback: null, hasInteracted: true, movedIds })
    maybeAdvanceFromLive(get, set)
  },

  updatePoint: (id, position) => {
    set({ pointPos: { ...get().pointPos, [id]: position }, hasInteracted: true })
    const goal = get().step().goal
    if (goal.type === 'place' && id === goal.objectId && dist(position, goal.position) <= goal.tolerance) {
      set({ pointPos: { ...get().pointPos, [id]: goal.position } })
      succeed(get, set)
    }
  },

  checkSnap: (objectId, zoneId) => {
    const step = get().step()
    const goal = step.goal
    if (goal.type !== 'snap' || goal.objectId !== objectId) return
    if (goal.zoneId === zoneId) succeed(get, set)
    else fail(get, set, step.wrongText ?? 'To inny punkt.')
  },

  setAntisymOn: (antisymOn) => {
    set({ antisymOn, hasInteracted: true })
    if (antisymOn && get().step().goal.type === 'toggle-antisym') succeed(get, set)
  },

  setSwapCross: (swapCross) => {
    set({ swapCross, hasInteracted: true })
    if (swapCross && get().step().goal.type === 'swap-cross') succeed(get, set)
  },

  tryPermutation: (id) => {
    const tried = get().triedPerms.includes(id) ? get().triedPerms : [...get().triedPerms, id]
    set({ permutation: id, triedPerms: tried, hasInteracted: true })
    const goal = get().step().goal
    if (goal.type === 'permutation' && tried.length >= goal.count) succeed(get, set)
  },

  setPoseSilent: (id, pose) => {
    set({ poses: { ...get().poses, [id]: pose } })
  },
}))
