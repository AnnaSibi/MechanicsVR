import { useEffect, useState } from 'react'
import { getModule } from '../curriculum'
import type { ModuleId, PathId, Step } from '../curriculum/types'
import { goalLine } from '../ui/lessonCard'
import { useSession } from '../store/session'
import { ANIA_DISCLAIMER, ANIA_ENABLED, ANIA_PAUSED, aniaVariables } from './aniaCopy'
import { askAnia, endAnia, setAniaOutputVolume, startAnia, syncAniaStep, useAnia } from './aniaStore'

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
    if (!ANIA_ENABLED || !step) return
    if (live || phase === 'connecting') {
      void endAnia()
      return
    }
    void startAnia(lessonVariables(moduleId, step, path, areaPhase))
  }

  function ask(question: string) {
    if (!ANIA_ENABLED || !step) return
    void askAnia(lessonVariables(moduleId, step, path, areaPhase), question)
  }

  return { phase, message, label, status, vrLabel, toggle, ask }
}

function lessonVariables(moduleId: ModuleId, step: Step, path: PathId, areaPhase: 0 | 1) {
  const module = getModule(moduleId)
  return aniaVariables({
    modul: module.dzial ?? module.title,
    lekcja: module.subtitle,
    krok: step.id,
    cel: goalLine(step, areaPhase),
    sciezka: path,
    tekst: step.narration[path] ?? '',
  })
}

export function AniaPromptField() {
  if (!ANIA_ENABLED) return <AniaPromptPlace />
  return <AniaPromptFieldLive />
}

function AniaPromptPlace() {
  return (
    <form onSubmit={(event) => event.preventDefault()} className="pointer-events-auto mt-2 w-full">
      <label htmlFor="ania-prompt" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
        Pytanie do Ani
      </label>
      <div className="mt-1 flex gap-1.5">
        <input
          id="ania-prompt"
          value=""
          disabled
          placeholder="Matematyka i STEM"
          aria-label="Pytanie do Ani, na razie wyłączone"
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-[#070b14] px-3 text-sm text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-70"
        />
        <button
          type="submit"
          disabled
          className="min-h-11 shrink-0 rounded-xl bg-cyan-300 px-3 text-sm font-medium text-slate-950 disabled:opacity-50"
        >
          Zapytaj
        </button>
      </div>
      <p className="mt-1 text-[11px] leading-snug text-slate-400">{ANIA_PAUSED}</p>
    </form>
  )
}

function AniaPromptFieldLive() {
  const [draft, setDraft] = useState('')
  const { message, status, phase, toggle, ask } = useAniaControls()
  const live = phase === 'listening' || phase === 'speaking'

  function submit(event: { preventDefault: () => void }) {
    event.preventDefault()
    if (!draft.trim() || phase === 'connecting') return
    const question = draft
    setDraft('')
    ask(question)
  }

  return (
    <form onSubmit={submit} className="pointer-events-auto mt-2 w-full">
      <label htmlFor="ania-prompt" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
        Pytanie do Ani
      </label>
      <div className="mt-1 flex gap-1.5">
        <input
          id="ania-prompt"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Matematyka i STEM"
          aria-label="Pytanie do Ani z matematyki lub STEM"
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-[#070b14] px-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/70"
        />
        <button
          type="submit"
          disabled={phase === 'connecting' || !draft.trim()}
          className="min-h-11 shrink-0 rounded-xl bg-cyan-300 px-3 text-sm font-medium text-slate-950 disabled:opacity-50"
        >
          Zapytaj
        </button>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-2">
        {status && <p className="text-xs text-cyan-100">{status}</p>}
        {live && (
          <button type="button" onClick={toggle} className="text-xs text-slate-300 underline">
            Zakończ
          </button>
        )}
      </div>
      {message && <p className="mt-1 text-xs leading-snug text-amber-200">{message}</p>}
      <p className="mt-1 text-[11px] leading-snug text-slate-400">{ANIA_DISCLAIMER}</p>
    </form>
  )
}
