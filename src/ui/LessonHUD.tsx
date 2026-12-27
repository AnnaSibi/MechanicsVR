import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Headphones,
  RotateCcw,
  VolumeX,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { AUTHOR } from '../content/credits'
import { getModule } from '../curriculum'
import { PERMUTATIONS } from '../curriculum/permutations'
import { enterWithEnv } from '../lab/vrEnv'
import { cross, fmt, length, scalarTriple, sub, type Vec3 } from '../lib/vec'
import { useSession } from '../store/session'
import { Button } from './Button'
import { EXAM_DIFFICULTY } from '../exam/difficulty'
import { JumpList } from './JumpList.tsx'
import { tripleCard } from '../lib/tripleCard'
import { dalejEnabled, equationCard, formulaNote, goalLine, lessonText } from './lessonCard'
import { VerdictMark } from './VerdictToast'
import { VolumeSlider } from './VolumeSlider'
import { IndexedText } from './IndexedText'
import { AniaPromptField } from '../assistant/AniaDock'
import { PhoneControls } from './PhoneControls'
import { phoneNow, usePhoneView } from './usePhoneView'
import { DynamicsPanel } from './DynamicsPanel'

const CARD_KEY = 'mechanicsvr-karta'

function clampSize(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function readCardSize(): { w: number; h: number } {
  const fallback = { w: 448, h: 560 }
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(CARD_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as { w?: unknown; h?: unknown }
    const w = typeof parsed.w === 'number' ? parsed.w : fallback.w
    const h = typeof parsed.h === 'number' ? parsed.h : fallback.h
    return { w: clampSize(w, 300, 760), h: clampSize(h, 280, 900) }
  } catch {
    return fallback
  }
}

const HUD_PANEL =
  'border border-cyan-100/50 bg-[#0b1220]/[0.97] shadow-[0_12px_32px_rgba(0,0,0,0.55)]'

export function LessonHUD() {
  const path = useSession((s) => s.path)
  const moduleId = useSession((s) => s.moduleId)
  const track = useSession((s) => s.track)
  const stepIndex = useSession((s) => s.stepIndex)
  const steps = useSession((s) => s.steps)
  const next = useSession((s) => s.next)
  const prev = useSession((s) => s.prev)
  const exitLab = useSession((s) => s.exitLab)
  const chooseMenu = useSession((s) => s.chooseMenu)
  const muted = useSession((s) => s.muted)
  const setMuted = useSession((s) => s.setMuted)
  const feedback = useSession((s) => s.feedback)
  const lambda = useSession((s) => s.lambda)
  const angleDeg = useSession((s) => s.angleDeg)
  const setLambda = useSession((s) => s.setLambda)
  const setAngle = useSession((s) => s.setAngle)
  const matrixNormalized = useSession((s) => s.matrixNormalized)
  const setMatrixNormalized = useSession((s) => s.setMatrixNormalized)
  const answerQuiz = useSession((s) => s.answerQuiz)
  const celebrate = useSession((s) => s.celebrate)
  const reset = useSession((s) => s.resetStepRuntime)
  const touched = useSession((s) => s.touched)
  const poses = useSession((s) => s.poses)
  const antisymOn = useSession((s) => s.antisymOn)
  const setAntisymOn = useSession((s) => s.setAntisymOn)
  const swapCross = useSession((s) => s.swapCross)
  const setSwapCross = useSession((s) => s.setSwapCross)
  const permutation = useSession((s) => s.permutation)
  const tryPermutation = useSession((s) => s.tryPermutation)
  const triedPerms = useSession((s) => s.triedPerms)
  const areaPhase = useSession((s) => s.areaPhase)
  const touch = useSession((s) => s.touch)
  const vrEnv = useSession((s) => s.vrEnv)
  const skipExamQuestion = useSession((s) => s.skipExamQuestion)
  const verdict = useSession((s) => s.verdict)
  const nudge = useSession((s) => s.nudgeVectorComponent)
  const [vrError, setVrError] = useState<string | null>(null)
  const phone = usePhoneView()
  const [taskOpen, setTaskOpen] = useState(() => (typeof window === 'undefined' ? true : !phoneNow() && window.matchMedia('(min-width: 768px)').matches))
  const [cardSize, setCardSize] = useState(readCardSize)
  const step = steps[stepIndex]
  if (!step) return null
  const text = step.narration[path]
  const isMenu = step.goal.type === 'menu'
  const current = stepIndex + 1
  const total = steps.length
  const last = current === total
  const a = poses.ta ?? poses.a
  const b = poses.tb ?? poses.b
  const hideReadouts = Boolean(step.scene.hideReadouts)
  const scalarGoal = step.goal.type === 'dot-zero' || step.goal.type === 'dot-value'
  const showScalar = !hideReadouts && (scalarGoal || step.scene.showScalar === true)
  const liveDot =
    a && b && showScalar
      ? (a.to[0] - a.from[0]) * (b.to[0] - b.from[0]) +
        (a.to[1] - a.from[1]) * (b.to[1] - b.from[1]) +
        (a.to[2] - a.from[2]) * (b.to[2] - b.from[2])
      : null
  const va = poses.a
  const vb = poses.b
  const vc = poses.c
  const liveCross =
    va && vb && !hideReadouts
      ? cross(sub(va.to, va.from), sub(vb.to, vb.from))
      : null
  const liveTriple =
    va && vb && vc && !hideReadouts ? scalarTriple(sub(va.to, va.from), sub(vb.to, vb.from), sub(vc.to, vc.from)) : null
  const liveLen = !hideReadouts && step.goal.type === 'length' && poses[step.goal.objectId]
    ? length(sub(poses[step.goal.objectId].to, poses[step.goal.objectId].from))
    : null
  const practiceLabel =
    track === 'exam'
      ? EXAM_DIFFICULTY[path].label
      : track === 'practice'
        ? 'Ćwiczenia'
        : path === 'A'
          ? 'młodzież'
          : path === 'B'
            ? 'student'
            : 'student+'
  const currentModule = getModule(moduleId)
  const modTitle =
    track === 'exam' ? 'Egzamin' : currentModule.dzial ? `${currentModule.dzial} · ${currentModule.subtitle}` : currentModule.subtitle
  const showFormulas = path !== 'A'
  const tripleText = step.scene.tripleReadout ? tripleCard(poses, step.scene.tripleReadout, permutation) : null
  const hideDynamicsFormulas = Boolean(step.scene.dynamicsLab && (step.scene.dynamicsLab.stage ?? 0) < 8 && step.section !== 'Ćwiczenia')
  const equationText = hideDynamicsFormulas ? null : tripleText ?? equationCard(step, showFormulas, [
    liveLen != null ? `|v| = ${fmt(liveLen, 2)}` : '',
    liveDot != null ? `a · b = ${fmt(liveDot, 2)}` : '',
    liveCross && (moduleId === 4 || moduleId === 5)
      ? `${swapCross ? 'b×a' : 'a×b'} = (${fmt(swapCross ? -liveCross[0] : liveCross[0], 1)}, ${fmt(swapCross ? -liveCross[1] : liveCross[1], 1)}, ${fmt(swapCross ? -liveCross[2] : liveCross[2], 1)})`
      : '',
    liveCross && (moduleId === 4 || moduleId === 5) ? `|a×b| = ${fmt(length(liveCross), 2)}` : '',
    liveTriple != null && moduleId === 5 ? `S = ${fmt(liveTriple, 2)}` : '',
    liveTriple != null && moduleId === 5 ? `V = |${fmt(liveTriple, 2)}|` : '',
  ])
  const canNext = dalejEnabled(step.goal, verdict === 'ok')
  const antisymLabel =
    path === 'A' ? 'Włącz lustrzane odbicie kratki' : path === 'B' ? 'Włącz różnicę tabel (kolejność a, b)' : 'Włącz antysymetrię a⊗b − b⊗a'
  const normalizeLabel = path === 'A' ? 'Wyrównaj kolory kratki' : path === 'B' ? 'Normalizacja tabeli' : 'Normalizacja Frobeniusa'

  const goal = goalLine(step, areaPhase)
  const stepGoal = (
    <div className="mb-2 flex items-start gap-2.5 rounded-xl border border-cyan-200/80 bg-[#083344] px-3 py-2.5">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100">Cel kroku</p>
        <p className="mt-0.5 font-serif text-[1.2rem] font-semibold leading-snug text-white">
          <IndexedText text={goal} />
        </p>
      </div>
      <VerdictMark />
    </div>
  )

  return (
    <>
      <div className={`pointer-events-none absolute inset-0 z-10 ${phone ? 'p-2 pt-[max(0.5rem,env(safe-area-inset-top))]' : 'p-3 sm:p-4'}`}>
        <header className={`pointer-events-auto relative z-40 flex gap-2 ${phone ? 'flex-col' : 'items-center justify-between'}`}>
          <div className={`flex min-w-0 items-center gap-2 rounded-2xl px-3 py-2 ${HUD_PANEL}`}>
            <button type="button" onClick={exitLab} className="rounded-lg p-1 text-slate-100 hover:bg-white/10" aria-label="Wyjście">
              <X size={16} />
            </button>
            <div className="min-w-0">
              <div className="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100">
                {modTitle} · {practiceLabel}
              </div>
              <p className="truncate text-sm text-slate-100">Autor: {AUTHOR}</p>
              {track === 'exam' ? (
                <div className="truncate px-2 py-1 text-sm text-white">
                  Pytanie {current} / {total}
                </div>
              ) : (
                <JumpList />
              )}
            </div>
          </div>
            <div className={phone ? 'flex items-center gap-1 overflow-x-auto' : 'flex flex-col items-end gap-1'}>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className={phone ? 'min-h-11 px-3' : undefined}
                  onClick={() => {
                    setVrError(null)
                    void enterWithEnv(vrEnv).catch(() => {
                      setVrError(
                        vrEnv === 'passthrough'
                          ? 'Passthrough wymaga immersive-ar na Quescie. Otwórz HTTPS w Meta Browser.'
                          : 'WebXR niedostępne na tym urządzeniu. Otwórz HTTPS na goglach Quest.',
                      )
                    })
                  }}
                >
                  {phone ? 'VR' : 'Wejdź do VR'}
                </Button>
                <VolumeSlider compact={phone} />
                <Button variant="ghost" size="icon" className={phone ? 'min-h-11 min-w-11' : undefined} onClick={() => setMuted(!muted)} aria-label="Narracja">
                  {muted ? <VolumeX size={16} /> : <Headphones size={16} />}
                </Button>
                {phone && <PhoneControls />}
              </div>
              {vrError && <p className="max-w-[16rem] text-right text-[11px] leading-snug text-amber-200">{vrError}</p>}
            </div>
        </header>

        {step.scene.vectorTargets && (
          <VectorTargetPad
            targets={step.scene.vectorTargets}
            activeId={step.scene.componentPad}
            poses={poses}
            nudge={nudge}
          />
        )}

        <div
          className={
            phone
              ? 'pointer-events-none absolute inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-20 flex flex-col items-end gap-2'
              : 'pointer-events-none absolute right-3 top-[4.85rem] z-20 flex flex-col items-end gap-2 sm:right-4'
          }
        >
          {!taskOpen ? (
            <div className={`pointer-events-auto w-full rounded-2xl px-3 py-2 text-left ${HUD_PANEL} ${phone ? 'max-w-[16rem]' : 'max-w-[22rem]'}`}>
              <button type="button" onClick={() => setTaskOpen(true)} className="w-full text-left">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100">Cel kroku</span>
                <span className="block truncate font-serif text-base font-semibold text-white">
                  <IndexedText text={goal} />
                </span>
              </button>
              <AniaPromptField />
            </div>
          ) : (
            <article
              className={`pointer-events-auto relative flex w-full flex-col overflow-hidden rounded-2xl p-3 ${HUD_PANEL}`}
              style={
                phone
                  ? {
                      width: 'min(28rem, 100%)',
                      height: 'min(46dvh, 22rem)',
                      maxWidth: '100%',
                      maxHeight: 'min(46dvh, 22rem)',
                    }
                  : {
                      width: step.scene.dynamicsLab ? Math.max(cardSize.w, 500) : cardSize.w,
                      height: step.scene.dynamicsLab ? Math.max(cardSize.h, 800) : cardSize.h,
                      maxWidth: 'calc(100vw - 1.5rem)',
                      maxHeight: 'calc(100dvh - 6.5rem)',
                    }
              }
            >
              <div className="mb-1.5 flex items-start justify-between gap-2 text-[11px] text-slate-200">
                <span className="min-w-0 leading-snug">
                  {track === 'exam' ? `Pytanie ${current} / ${total}` : `Krok ${current} / ${total}`}
                  <span className="ml-1 font-medium text-white">· {step.title}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setTaskOpen(false)}
                  className="shrink-0 rounded-lg p-1 text-slate-300 hover:bg-white/10"
                  aria-label="Zwiń panel zadania"
                >
                  <ChevronDown size={14} className="rotate-180" />
                </button>
              </div>
              <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full bg-cyan-300" style={{ width: `${(current / total) * 100}%` }} />
              </div>
              {!phone && stepGoal}
              {!phone && <AniaPromptField />}
              <div key={phone ? step.id : undefined} className="min-h-0 flex-1 overflow-y-auto hud-scroll pr-1">
              {phone && stepGoal}
              {step.goal.type === 'touch-all' && (
                <p className="mb-2 text-xs text-slate-300">
                  Zaznaczono {touched.length} / {step.goal.ids.length}
                </p>
              )}
              <p className="whitespace-pre-line font-serif text-[15px] leading-relaxed text-white">
                <IndexedText text={lessonText(text, formulaNote(step))} />
              </p>
              {step.scene.lambdaControl && (
                <label className="mt-2 block text-sm">
                  <span className="text-slate-400">λ = {fmt(lambda, 2)}</span>
                  <input
                    type="range"
                    min={-2}
                    max={2.5}
                    step={0.05}
                    value={lambda}
                    onChange={(e) => setLambda(Number(e.target.value))}
                    className="mt-1 w-full accent-cyan-300"
                  />
                </label>
              )}
              {step.scene.dynamicsLab && <DynamicsPanel spec={step.scene.dynamicsLab} />}
              {step.scene.angleControl && (
                <label className="mt-2 block text-sm">
                  <span className="text-slate-400">kąt α = {fmt(angleDeg, 0)}°</span>
                  <input
                    type="range"
                    min={0}
                    max={180}
                    step={1}
                    value={angleDeg}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="mt-1 w-full accent-amber-300"
                  />
                </label>
              )}
              {step.scene.normalizeToggle && step.scene.matrix && (
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={matrixNormalized}
                    onChange={(e) => setMatrixNormalized(e.target.checked)}
                    className="accent-cyan-300"
                  />
                  {normalizeLabel}
                </label>
              )}
              {step.scene.antisymToggle && (
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={antisymOn}
                    onChange={(e) => setAntisymOn(e.target.checked)}
                    className="accent-cyan-300"
                  />
                  {antisymLabel}
                </label>
              )}
              {step.scene.swapCrossToggle && (
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={swapCross}
                    onChange={(e) => setSwapCross(e.target.checked)}
                    className="accent-amber-300"
                  />
                  a×b ↔ b×a
                </label>
              )}
              {step.scene.permutationBoard && (
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {PERMUTATIONS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => tryPermutation(p.id)}
                      className={`rounded-lg border px-2 py-1.5 text-left text-[11px] ${
                        permutation === p.id
                          ? 'border-cyan-300/70 bg-cyan-300/15 text-white'
                          : triedPerms.includes(p.id)
                            ? 'border-white/20 bg-white/10 text-slate-200'
                            : 'border-white/10 bg-white/5 text-slate-300'
                      }`}
                    >
                      <span className={p.even ? 'text-emerald-300' : 'text-rose-300'}>{p.even ? '+' : '−'}</span>{' '}
                      {p.label}
                    </button>
                  ))}
                </div>
              )}
              {equationText && (
                <p className="mt-2 whitespace-pre-line rounded-xl border border-sky-200/70 bg-sky-950/80 px-2.5 py-1.5 font-serif text-sm text-sky-50">
                  <IndexedText text={equationText} />
                </p>
              )}
              {step.scene.chips && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {step.scene.chips.map((chip) => (
                    <Button
                      key={chip.id}
                      size="sm"
                      variant={touched.includes(chip.id) ? 'default' : 'outline'}
                      onClick={() => touch(chip.id)}
                    >
                      <IndexedText text={chip.label} />
                    </Button>
                  ))}
                </div>
              )}
              {feedback && (
                <p className="mt-2 rounded-xl border border-rose-300/70 bg-rose-950/85 px-2.5 py-1.5 text-sm text-rose-50">
                  <IndexedText text={feedback} />
                </p>
              )}
              {step.goal.type === 'quiz' && (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {step.goal.options.map((opt, i) => (
                    <Button
                      key={opt}
                      variant="outline"
                      className="h-auto whitespace-pre-line px-2 py-2 text-left text-xs leading-snug"
                      onClick={() => answerQuiz(i)}
                    >
                      <IndexedText text={opt} />
                    </Button>
                  ))}
                </div>
              )}
              {step.goal.type === 'menu' && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {step.goal.actions.map((item) => (
                    <Button
                      key={item.action}
                      variant={item.action === 'sala' ? 'ghost' : item.action === 'next' ? 'default' : 'outline'}
                      onClick={() => chooseMenu(item.action)}
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {track !== 'exam' && (
                  <Button variant="ghost" size="sm" onClick={prev}>
                    <ChevronLeft size={14} /> Wstecz
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={reset}>
                  <RotateCcw size={14} /> Reset
                </Button>
                {track === 'exam' ? (
                  <>
                    <Button className="ml-auto" variant="outline" size="sm" onClick={skipExamQuestion}>
                      Pomiń
                    </Button>
                    {!isMenu && (
                      <Button
                        className="disabled:border-slate-600 disabled:bg-slate-700 disabled:text-slate-400"
                        size="sm"
                        onClick={next}
                        disabled={!canNext}
                      >
                        {last ? 'Zakończ' : 'Dalej'}
                        <ChevronRight size={14} />
                      </Button>
                    )}
                  </>
                ) : (
                  !isMenu && (
                    <Button
                      className="ml-auto disabled:border-slate-600 disabled:bg-slate-700 disabled:text-slate-400"
                      size="sm"
                      onClick={next}
                      disabled={!canNext}
                    >
                      {last ? 'Zakończ' : 'Dalej'}
                      <ChevronRight size={14} />
                    </Button>
                  )
                )}
              </div>
              {phone && <AniaPromptField />}
              </div>
              {!phone && <button
                type="button"
                aria-label="Zmień wielkość okna z treścią"
                className="absolute bottom-1 left-1 h-4 w-4 cursor-sw-resize rounded-sm border border-cyan-100/80 bg-cyan-300"
                onPointerDown={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  const originX = event.clientX
                  const originY = event.clientY
                  const origin = cardSize
                  const move = (ev: PointerEvent) => {
                    const next = {
                      w: clampSize(origin.w - (ev.clientX - originX), 300, Math.min(760, window.innerWidth - 24)),
                      h: clampSize(origin.h + (ev.clientY - originY), 280, Math.min(900, window.innerHeight - 96)),
                    }
                    setCardSize(next)
                    window.localStorage.setItem(CARD_KEY, JSON.stringify(next))
                  }
                  const stop = () => {
                    window.removeEventListener('pointermove', move)
                    window.removeEventListener('pointerup', stop)
                  }
                  window.addEventListener('pointermove', move)
                  window.addEventListener('pointerup', stop)
                }}
              />}
            </article>
          )}
        </div>
      </div>
      {celebrate && <Confetti />}
    </>
  )
}

function signedCoord(n: number): string {
  const r = Math.round(n)
  return r < 0 ? `−${Math.abs(r)}` : String(r)
}

function VectorTargetPad({
  targets,
  activeId,
  poses,
  nudge,
}: {
  targets: { a: Vec3; b: Vec3; c: Vec3 }
  activeId?: string
  poses: Record<string, { from: Vec3; to: Vec3 }>
  nudge: (id: string, axis: 0 | 1 | 2, delta: number) => void
}) {
  const phone = usePhoneView()
  const rows = ['a', 'b', 'c'] as const
  const colors = { a: '#5dff8a', b: '#5aa7ff', c: '#ff5a5a' }
  const active = activeId ? poses[activeId] : undefined
  const current = active ? sub(active.to, active.from) : null
  const goal = activeId === 'a' || activeId === 'b' || activeId === 'c' ? targets[activeId] : null
  return (
    <aside className={`pointer-events-auto absolute z-20 rounded-2xl border border-cyan-100/50 bg-[#0b1220]/[0.97] text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${phone ? 'left-2 top-28 w-[min(11rem,calc(100vw-1rem))] p-2 text-xs' : 'left-3 top-[4.85rem] w-[15.5rem] p-3 text-sm'}`}>
      {rows.map((id) => (
        <p key={id} className="font-serif leading-snug" style={{ color: activeId === id ? colors[id] : '#cbd5e1' }}>
          {id} = ({signedCoord(targets[id][0])}, {signedCoord(targets[id][1])}, {signedCoord(targets[id][2])})
        </p>
      ))}
      {activeId && current && goal && (
        <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2">
          {([0, 1, 2] as const).map((axis) => {
            const value = Math.round(current[axis])
            const wanted = Math.round(goal[axis])
            const ok = value === wanted
            return (
              <div key={axis} className="flex items-center gap-1.5">
                <span className="w-4 text-xs text-slate-400">{['x', 'y', 'z'][axis]}</span>
                <button
                  type="button"
                  className="rounded-md border border-white/15 px-2 py-0.5 hover:bg-white/10"
                  onClick={() => nudge(activeId, axis, -1)}
                  aria-label={`zmniejsz ${['x', 'y', 'z'][axis]}`}
                >
                  −
                </button>
                <span className={`w-8 text-center font-serif ${ok ? 'text-emerald-300' : 'text-white'}`}>{signedCoord(value)}</span>
                <button
                  type="button"
                  className="rounded-md border border-white/15 px-2 py-0.5 hover:bg-white/10"
                  onClick={() => nudge(activeId, axis, 1)}
                  aria-label={`zwiększ ${['x', 'y', 'z'][axis]}`}
                >
                  +
                </button>
              </div>
            )
          })}
        </div>
      )}
    </aside>
  )
}

function Confetti() {
  const bits = Array.from({ length: 28 }, (_, i) => i)
  const colors = ['#66f0ff', '#ffd166', '#5dff8a', '#ff8ad4', '#5aa7ff']
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {bits.map((i) => (
        <span
          key={i}
          className="absolute top-0 h-2 w-2 rounded-sm"
          style={{
            left: `${(i * 17) % 100}%`,
            background: colors[i % colors.length],
            animation: `confetti-fall ${1.8 + (i % 5) * 0.2}s ease-in ${i * 0.04}s forwards`,
            ['--dx' as string]: `${(i % 7) * 12 - 36}px`,
          }}
        />
      ))}
    </div>
  )
}
