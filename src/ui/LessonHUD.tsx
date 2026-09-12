import {
  ChevronLeft,
  ChevronRight,
  Headphones,
  RotateCcw,
  VolumeX,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { getModule } from '../curriculum'
import { PERMUTATIONS } from '../curriculum/permutations'
import { xrStore } from '../lab/xr'
import { VR_ENVS, enterWithEnv } from '../lab/vrEnv'
import { cross, fmt, length, scalarTriple, sub } from '../lib/vec'
import { useSession } from '../store/session'
import { Button } from './Button'
import { EXAM_DIFFICULTY } from '../exam/difficulty'
import { JumpList } from './JumpList'
import { goalCaption } from './goalCopy'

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
  const setVrEnv = useSession((s) => s.setVrEnv)
  const skipExamQuestion = useSession((s) => s.skipExamQuestion)
  const [vrError, setVrError] = useState<string | null>(null)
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
  const liveDot =
    a && b && !hideReadouts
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
          ? 'dzieci'
          : path === 'B'
            ? 'student'
            : 'student+'
  const modTitle = track === 'exam' ? 'Egzamin' : getModule(moduleId).title
  const showFormulas = path !== 'A'
  const antisymLabel =
    path === 'A' ? 'Włącz lustrzane odbicie kratki' : path === 'B' ? 'Włącz różnicę tabel (kolejność a, b)' : 'Włącz antysymetrię a⊗b − b⊗a'
  const normalizeLabel = path === 'A' ? 'Wyrównaj kolory kratki' : path === 'B' ? 'Normalizacja tabeli' : 'Normalizacja Frobeniusa'

  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-10 p-3 sm:p-4">
        <header className="pointer-events-auto relative z-40 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-white/10 bg-[#0c1422]/80 px-3 py-2 backdrop-blur">
            <button type="button" onClick={exitLab} className="rounded-lg p-1 text-slate-300 hover:bg-white/10" aria-label="Wyjście">
              <X size={16} />
            </button>
            <div className="min-w-0">
              <div className="truncate text-[11px] uppercase tracking-[0.18em] text-cyan-200/80">
                {modTitle} · {practiceLabel}
              </div>
              {track === 'exam' ? (
                <div className="truncate px-2 py-1 text-sm text-white">
                  Pytanie {current} / {total}
                </div>
              ) : (
                <JumpList />
              )}
            </div>
          </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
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
                  Wejdź do VR
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setMuted(!muted)}>
                  {muted ? <VolumeX size={16} /> : <Headphones size={16} />}
                </Button>
              </div>
              <div className="flex gap-1">
                {VR_ENVS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setVrEnv(item.id)
                      if (xrStore.getState().session) void enterWithEnv(item.id).catch(() => undefined)
                    }}
                    className={`rounded-lg px-2 py-1 text-[11px] ${
                      vrEnv === item.id ? 'bg-cyan-400/20 text-cyan-100' : 'text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {vrError && <p className="max-w-[16rem] text-right text-[11px] leading-snug text-amber-200">{vrError}</p>}
            </div>
        </header>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 top-[4.75rem] flex justify-end sm:bottom-4 sm:left-4 sm:right-4 sm:top-[5.25rem]">
          <div className="flex h-full min-h-0 w-full max-w-md flex-col items-stretch gap-3 lg:max-w-[28rem]">
          <article className="pointer-events-auto max-h-[min(42vh,26rem)] w-full overflow-y-auto hud-scroll rounded-2xl border border-white/10 bg-[#0c1422]/88 p-4 backdrop-blur">
            <div className="mb-2 flex items-center justify-between gap-3 text-xs text-slate-400">
              <span>
                {track === 'exam' ? `Pytanie ${current} / ${total}` : `Krok ${current} / ${total} · ${step.id}`}
              </span>
              <span>{step.title}</span>
            </div>
            <div className="mb-3 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-cyan-300"
                style={{ width: `${(current / total) * 100}%` }}
              />
            </div>
            {step.goal.type === 'touch-all' && (
              <p className="mb-2 text-xs text-cyan-200">
                Zaznaczono {touched.length} / {step.goal.ids.length}
              </p>
            )}
            <p className="max-h-36 overflow-y-auto font-serif text-[15px] leading-relaxed text-slate-100 hud-scroll sm:max-h-44 sm:text-base">
              {text || '—'}
            </p>
            {step.hint && <p className="mt-2 text-xs text-cyan-200/90">{step.hint}</p>}
            {step.scene.antisymToggle && (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-200 lg:hidden">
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
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-200 lg:hidden">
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
              <div className="mt-3 grid grid-cols-2 gap-1.5 lg:hidden">
                {PERMUTATIONS.map((p) => (
                  <button
                    key={`m-${p.id}`}
                    type="button"
                    onClick={() => tryPermutation(p.id)}
                    className={`rounded-lg border px-2 py-1.5 text-left text-[11px] ${
                      permutation === p.id
                        ? 'border-cyan-300/70 bg-cyan-300/15 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            {step.scene.formula && showFormulas && (
              <p className="mt-3 whitespace-pre-line rounded-xl border border-cyan-300/20 bg-cyan-300/5 px-3 py-2 font-serif text-sm text-cyan-100">
                {step.scene.formulaTitle ? `${step.scene.formulaTitle}: ` : ''}
                {step.scene.formula}
              </p>
            )}
            {step.scene.board && (
              <div className="mt-3 whitespace-pre-line rounded-xl border border-amber-300/25 bg-amber-300/8 px-3 py-2 text-sm text-amber-50">
                <div className="text-[11px] uppercase tracking-[0.16em] text-amber-200/80">{step.scene.board.title}</div>
                {step.scene.board.text}
              </div>
            )}
            {step.scene.chips && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {step.scene.chips.map((chip) => (
                  <Button
                    key={chip.id}
                    size="sm"
                    variant={touched.includes(chip.id) ? 'default' : 'outline'}
                    onClick={() => touch(chip.id)}
                  >
                    {chip.label}
                  </Button>
                ))}
              </div>
            )}
            {feedback && (
              <p className="mt-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-100">
                {feedback}
              </p>
            )}
            {step.goal.type === 'quiz' && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {step.goal.options.map((opt, i) => (
                  <Button key={opt} variant="outline" onClick={() => answerQuiz(i)}>
                    {opt}
                  </Button>
                ))}
              </div>
            )}
            {step.goal.type === 'menu' && (
              <div className="mt-3 flex flex-wrap gap-2">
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
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {track !== 'exam' && (
                <Button variant="ghost" size="sm" onClick={prev}>
                  <ChevronLeft size={14} /> Wstecz
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcw size={14} /> Reset
              </Button>
              {track === 'exam' ? (
                <Button className="ml-auto" variant="outline" size="sm" onClick={skipExamQuestion}>
                  Pomiń
                </Button>
              ) : (
                !isMenu && (
                  <Button className="ml-auto" size="sm" onClick={next}>
                    {last ? 'Zakończ' : 'Dalej'}
                    <ChevronRight size={14} />
                  </Button>
                )
              )}
            </div>
          </article>

          <aside className="pointer-events-auto hidden max-h-[min(36vh,22rem)] w-full shrink-0 overflow-y-auto hud-scroll rounded-2xl border border-white/10 bg-[#0c1422]/88 p-4 backdrop-blur lg:block">
            {step.scene.lambdaControl && (
              <label className="block text-sm">
                <span className="text-slate-400">λ = {fmt(lambda, 2)}</span>
                <input
                  type="range"
                  min={-2}
                  max={2.5}
                  step={0.05}
                  value={lambda}
                  onChange={(e) => setLambda(Number(e.target.value))}
                  className="mt-2 w-full accent-cyan-300"
                />
              </label>
            )}
            {step.scene.angleControl && (
              <label className="mt-3 block text-sm">
                <span className="text-slate-400">kąt α = {fmt(angleDeg, 0)}°</span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  step={1}
                  value={angleDeg}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="mt-2 w-full accent-amber-300"
                />
              </label>
            )}
            {step.scene.matrix && (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={matrixNormalized}
                  onChange={(e) => setMatrixNormalized(e.target.checked)}
                  className="accent-cyan-300"
                />
                {normalizeLabel}
              </label>
            )}
            {liveLen != null && showFormulas && (
              <p className="mt-3 font-serif text-sm text-cyan-100">|v| = {fmt(liveLen, 2)}</p>
            )}
            {liveDot != null && showFormulas && (
              <p className="mt-3 font-serif text-sm text-cyan-100">a · b = {fmt(liveDot, 2)}</p>
            )}
            {liveCross && showFormulas && (moduleId === 4 || moduleId === 5) && (
              <p className="mt-3 font-serif text-sm text-amber-100">
                {swapCross ? 'b×a' : 'a×b'} = ({fmt(swapCross ? -liveCross[0] : liveCross[0], 1)},{' '}
                {fmt(swapCross ? -liveCross[1] : liveCross[1], 1)}, {fmt(swapCross ? -liveCross[2] : liveCross[2], 1)})
                <br />
                |a×b| = {fmt(length(liveCross), 2)}
              </p>
            )}
            {liveTriple != null && showFormulas && moduleId === 5 && (
              <p className="mt-2 font-serif text-sm text-pink-100">
                S = (a×b)·c = {fmt(liveTriple, 2)}
                <br />
                V = |S| = {fmt(Math.abs(liveTriple), 2)}
              </p>
            )}
            {step.scene.antisymToggle && (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-300">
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
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-300">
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
              <div className="mt-3 grid grid-cols-2 gap-1.5">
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
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Cel kroku: {goalCaption(step.goal, areaPhase)}
            </p>
          </aside>
          </div>
        </div>
      </div>
      {celebrate && <Confetti />}
    </>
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
