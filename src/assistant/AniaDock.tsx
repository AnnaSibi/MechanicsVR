import { useEffect } from 'react'
import { getModule } from '../curriculum'
import { goalLine } from '../ui/lessonCard'
import { usePhoneView } from '../ui/usePhoneView'
import { useSession } from '../store/session'
import { ANIA_DISCLAIMER, aniaVariables } from './aniaCopy'
import { endAnia, setAniaOutputVolume, startAnia, syncAniaStep, useAnia } from './aniaStore'

function useAniaLesson(): void {
  const phase = useAnia().phase
  const volume = useSession((s) => s.volume)
  const muted = useSession((s) => s.muted)
  const path = useSession((s) => s.path)
  const moduleId = useSession((s) => s.moduleId)
  const stepIndex = useSession((s) => s.stepIndex)
  const steps = useSession((s) => s.steps)
  const areaPhase = useSession((s) => s.areaPhase)
  const step = steps[stepIndex]

  useEffect(() => {
    setAniaOutputVolume(muted || volume <= 0 ? 0 : volume)
  }, [muted, volume])

  useEffect(() => {
    if (!step || phase === 'idle' || phase === 'error' || phase === 'connecting') return
    const module = getModule(moduleId)
    syncAniaStep(
      aniaVariables({
        modul: module.dzial ?? module.title,
        lekcja: module.subtitle,
        krok: step.id,
        cel: goalLine(step, areaPhase),
        sciezka: path,
        tekst: step.narration[path] ?? '',
      }),
    )
  }, [areaPhase, moduleId, path, phase, step])
}

export function useAniaControls() {
  const phase = useAnia().phase
  const message = useAnia().message
  const path = useSession((s) => s.path)
  const moduleId = useSession((s) => s.moduleId)
  const stepIndex = useSession((s) => s.stepIndex)
  const steps = useSession((s) => s.steps)
  const areaPhase = useSession((s) => s.areaPhase)
  useAniaLesson()
  const step = steps[stepIndex]
  const live = phase === 'listening' || phase === 'speaking'
  const label = phase === 'connecting' ? 'Łączenie…' : live ? 'Zakończ' : 'Porozmawiaj z Anią'
  const status = phase === 'speaking' ? 'Ania mówi' : phase === 'listening' ? 'Ania słucha' : null
  const vrLabel = phase === 'connecting' ? 'Łączenie' : live ? 'Koniec' : 'Ania'

  function toggle() {
    if (!step) return
    if (live || phase === 'connecting') {
      void endAnia()
      return
    }
    const module = getModule(moduleId)
    void startAnia(
      aniaVariables({
        modul: module.dzial ?? module.title,
        lekcja: module.subtitle,
        krok: step.id,
        cel: goalLine(step, areaPhase),
        sciezka: path,
        tekst: step.narration[path] ?? '',
      }),
    )
  }

  return { phase, message, label, status, vrLabel, toggle }
}

export function AniaDock() {
  const phone = usePhoneView()
  const { message, label, status, toggle, phase } = useAniaControls()

  return (
    <div
      className={`pointer-events-auto absolute z-30 flex flex-col items-start gap-1 rounded-2xl border border-white/10 bg-[#0b1220]/92 p-2 ${
        phone
          ? 'bottom-[max(0.5rem,env(safe-area-inset-bottom))] left-2 max-w-[11.5rem]'
          : 'bottom-3 left-3 max-w-[18rem]'
      }`}
    >
      <button
        type="button"
        onClick={toggle}
        disabled={phase === 'connecting'}
        className="min-h-11 rounded-full border border-cyan-300/70 bg-cyan-300/15 px-3 py-2 text-sm text-white disabled:opacity-60"
      >
        {label}
      </button>
      {status && <p className="text-xs text-cyan-100">{status}</p>}
      {message && <p className="text-xs leading-snug text-amber-200">{message}</p>}
      <p className="text-[11px] leading-snug text-slate-300">{ANIA_DISCLAIMER}</p>
    </div>
  )
}
