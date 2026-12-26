// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useEffect } from 'react'
import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import {
  EQUATIONS_BY_BODY,
  TERMS,
  bodySolvedCount,
  canonicalFormula,
  formatEquation,
  formatSide,
  isBodyComplete,
  nextOpenEquation,
  shufflePalette,
  solvedCount,
  termHighlight,
} from '../lab/dynamicsEquationBuilder'
import { isolatedElement, useDynamics } from '../lab/dynamicsStore'
import { type DynamicsParams, type UnknownName } from '../lab/dynamicsSystem'

const SLIDERS: { key: keyof DynamicsParams; label: string; min: number; max: number; step: number; deg?: boolean }[] = [
  { key: 'alpha', label: 'α', min: 15, max: 55, step: 1, deg: true },
  { key: 'mu', label: 'μ', min: 0.05, max: 0.9, step: 0.01 },
  { key: 'f', label: 'f', min: 0, max: 0.02, step: 0.001 },
  { key: 'm1', label: 'm1', min: 0.4, max: 4, step: 0.1 },
  { key: 'm5', label: 'm5', min: 0.4, max: 6, step: 0.1 },
  { key: 'm9', label: 'm9', min: 0.2, max: 4, step: 0.1 },
  { key: 'm10', label: 'm10', min: 1, max: 16, step: 0.2 },
]

export function DynamicsPanel({ spec }: { spec: NonNullable<SceneSpec['dynamicsLab']> }) {
  const params = useDynamics((s) => s.params)
  const result = useDynamics((s) => s.result)
  const selected = useDynamics((s) => s.selected)
  const selectionPinned = useDynamics((s) => s.selectionPinned)
  const highlight = useDynamics((s) => s.highlight)
  const progress = useDynamics((s) => s.progress)
  const draft = useDynamics((s) => s.draft)
  const setParam = useDynamics((s) => s.setParam)
  const setSelected = useDynamics((s) => s.setSelected)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const setDraftSide = useDynamics((s) => s.setDraftSide)
  const setDraftSign = useDynamics((s) => s.setDraftSign)
  const addDraftTerm = useDynamics((s) => s.addDraftTerm)
  const removeDraftTerm = useDynamics((s) => s.removeDraftTerm)
  const clearDraft = useDynamics((s) => s.clearDraft)
  const checkDraft = useDynamics((s) => s.checkDraft)
  const showHint = useDynamics((s) => s.showHint)
  const revealFormula = useDynamics((s) => s.revealFormula)
  const resetEquationProgress = useDynamics((s) => s.resetEquationProgress)
  const resetBuilder = useDynamics((s) => s.resetBuilder)
  const travel = useDynamics((s) => s.s)
  const playing = useDynamics((s) => s.playing)
  const setTravel = useDynamics((s) => s.setTravel)
  const togglePlay = useDynamics((s) => s.togglePlay)
  const range = useDynamics((s) => s.range)
  const touch = useSession((s) => s.touch)
  const element = isolatedElement(selected, selectionPinned, spec.focus)
  useEffect(() => {
    if (element != null && selected !== element) setSelected(element)
  }, [element, selected, setSelected])
  const q = result.solution
  const done = solvedCount(progress)
  const open = element == null ? null : nextOpenEquation(progress, element)
  const built = element == null ? [] : (EQUATIONS_BY_BODY[element] ?? []).filter((equation) => progress.solved[equation.id])
  const palette = open ? shufflePalette(open.palette, open.body * 17 + open.indexOnBody) : []
  const canPlay = result.status === 'moving'

  return (
    <div className="mt-2 space-y-2 text-sm text-slate-100">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-2">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!canPlay && !playing}
          className="min-h-9 rounded-lg bg-cyan-300 px-3 text-xs font-semibold text-slate-950 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
        >
          {playing ? 'Pauza' : 'Start'}
        </button>
        <label className="min-w-[12rem] flex-1 text-xs">
          <span className="text-slate-300">s = {travel.toFixed(3)} m</span>
          <input
            type="range"
            min={range.min}
            max={range.max}
            step={0.001}
            value={travel}
            onChange={(e) => setTravel(Number(e.target.value))}
            className="w-full accent-cyan-300"
            aria-label="Ręczne przesunięcie s"
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-1">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((id) => {
          const complete = isBodyComplete(progress, id)
          return (
            <button
              key={id}
              type="button"
              aria-pressed={element === id}
              onClick={() => {
                setSelected(id)
                touch(`body-${id}`)
              }}
              className={`relative min-w-8 rounded-md border px-2 py-1 text-xs font-semibold transition ${
                element === id
                  ? 'border-amber-300 bg-amber-300 text-slate-950 shadow-[0_0_14px_rgba(252,211,77,0.85)]'
                  : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
              }`}
            >
              {id}
              {complete && (
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400" aria-label={`bryła ${id} ukończona`} />
              )}
            </button>
          )
        })}
      </div>
      <p className="text-xs text-slate-300">
        Ułożone równania: {done} / 35
        {element != null ? ` · bryła ${element}: ${bodySolvedCount(progress, element)} / ${(EQUATIONS_BY_BODY[element] ?? []).length}` : ''}
      </p>
      <p className="text-xs text-slate-300">
        Stan: {result.status === 'moving' ? 'ruch' : result.status === 'slack' ? 'luz nici' : result.status === 'slip' ? 'poślizg walca' : 'zatrzymanie'}
        {result.slackThreads.length ? ` · luz: ${result.slackThreads.map((k) => `S${k}`).join(', ')}` : ''}
      </p>
      {element == null && (
        <p className="rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-300">
          Wybierz bryłę 1–10. Potem ułóż jej równania z kafelków, patrząc na wektory w scenie 3D.
        </p>
      )}
      {built.length > 0 && (
        <div className="space-y-1 rounded-lg border border-emerald-200/30 bg-emerald-300/5 p-2">
          <p className="text-[11px] uppercase tracking-wide text-emerald-200">Ułożone równania tej bryły</p>
          {built.map((equation) => {
            const saved = progress.solved[equation.id]
            return (
              <div key={equation.id} className="flex items-start justify-between gap-2 font-mono text-[12px] leading-relaxed">
                <span>{formatEquation(saved.left, saved.right)}</span>
                <button
                  type="button"
                  className="shrink-0 text-[11px] text-slate-400 underline"
                  onClick={() => resetEquationProgress(equation.id)}
                >
                  ćwicz od nowa
                </button>
              </div>
            )
          })}
        </div>
      )}
      {open && (
        <div className="space-y-2 rounded-lg border border-cyan-200/30 bg-cyan-300/5 p-2">
          <p className="text-xs leading-relaxed text-cyan-50">{open.prompt}</p>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setDraftSide('left')}
              className={`flex-1 rounded-md border px-2 py-1 text-xs ${draft.side === 'left' ? 'border-amber-300 bg-amber-300/20' : 'border-white/15'}`}
            >
              Lewa: {formatSide(draft.left)}
            </button>
            <span className="self-center font-mono">=</span>
            <button
              type="button"
              onClick={() => setDraftSide('right')}
              className={`flex-1 rounded-md border px-2 py-1 text-xs ${draft.side === 'right' ? 'border-amber-300 bg-amber-300/20' : 'border-white/15'}`}
            >
              Prawa: {formatSide(draft.right)}
            </button>
          </div>
          <div className="flex flex-wrap gap-1">
            {draft.left.map((item, index) => (
              <button
                key={`L-${item.id}-${index}`}
                type="button"
                className="rounded-md border border-white/20 bg-white/10 px-2 py-1 font-mono text-xs"
                onClick={() => removeDraftTerm('left', index)}
                onPointerEnter={() => setHighlight(termHighlight(item.id))}
              >
                {item.sign < 0 ? '−' : '+'}
                {TERMS[item.id]?.label ?? item.id}
              </button>
            ))}
            {draft.right.map((item, index) => (
              <button
                key={`R-${item.id}-${index}`}
                type="button"
                className="rounded-md border border-sky-200/30 bg-sky-300/10 px-2 py-1 font-mono text-xs"
                onClick={() => removeDraftTerm('right', index)}
                onPointerEnter={() => setHighlight(termHighlight(item.id))}
              >
                {item.sign < 0 ? '−' : '+'}
                {TERMS[item.id]?.label ?? item.id}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setDraftSign(1)}
              className={`min-h-10 min-w-12 rounded-lg border px-3 text-lg font-semibold ${draft.sign > 0 ? 'border-emerald-300 bg-emerald-300 text-slate-950' : 'border-white/20'}`}
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setDraftSign(-1)}
              className={`min-h-10 min-w-12 rounded-lg border px-3 text-lg font-semibold ${draft.sign < 0 ? 'border-rose-300 bg-rose-300 text-slate-950' : 'border-white/20'}`}
            >
              −
            </button>
            <button type="button" onClick={clearDraft} className="ml-auto rounded-lg border border-white/15 px-2 text-xs text-slate-300">
              Wyczyść
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {palette.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => addDraftTerm(id)}
                onPointerEnter={() => setHighlight(termHighlight(id))}
                onFocus={() => setHighlight(termHighlight(id))}
                className={`min-h-10 rounded-lg border px-2.5 py-1.5 font-mono text-sm ${
                  highlight && termHighlight(id) === highlight
                    ? 'border-amber-300 bg-amber-300/25 text-white'
                    : 'border-white/20 bg-white/10 text-slate-50 hover:border-cyan-200/60'
                }`}
              >
                {TERMS[id]?.label ?? id}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => checkDraft()}
              className="min-h-10 rounded-lg bg-cyan-300 px-3 text-sm font-semibold text-slate-950"
            >
              Sprawdź
            </button>
            <button type="button" onClick={showHint} className="text-xs text-slate-400 underline">
              Podpowiedź
            </button>
            {draft.failed && (
              <button type="button" onClick={revealFormula} className="text-xs text-slate-500 underline">
                Pokaż wzór
              </button>
            )}
          </div>
          {draft.hint && <p className="text-xs leading-relaxed text-amber-100">{open.hint}</p>}
          {draft.reveal && <p className="font-mono text-xs text-slate-200">{canonicalFormula(open)}</p>}
          {draft.feedback && (
            <p className={`text-xs leading-relaxed ${draft.feedback.ok ? 'text-emerald-200' : 'text-rose-200'}`}>{draft.feedback.message}</p>
          )}
        </div>
      )}
      {element != null && !open && (
        <p className="text-xs text-emerald-200">Wszystkie równania bryły {element} są ułożone.</p>
      )}
      <button type="button" onClick={resetBuilder} className="text-[11px] text-slate-500 underline">
        Wyzeruj postęp równań
      </button>
      {spec.sliders && (
        <div className="space-y-1">
          {SLIDERS.map((slider) => {
            const raw = params[slider.key]
            const shown = slider.deg ? (raw * 180) / Math.PI : raw
            return (
              <label key={slider.key} className="block text-xs">
                <span className="text-slate-300">
                  {slider.label} = {shown.toFixed(slider.deg ? 0 : 3)}
                </span>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={shown}
                  onChange={(e) => {
                    const value = Number(e.target.value)
                    setParam(slider.key, slider.deg ? (value * Math.PI) / 180 : value)
                  }}
                  className="w-full accent-cyan-300"
                />
              </label>
            )
          })}
          <p className="font-mono text-[11px] leading-snug text-cyan-100">
            {(['a1', 'a5', 'a7', 'a9', 'a10', 'S1', 'S6', 'S11'] as UnknownName[])
              .map((name) => `${name}=${q[name].toFixed(2)}`)
              .join('  ')}
          </p>
        </div>
      )}
    </div>
  )
}
