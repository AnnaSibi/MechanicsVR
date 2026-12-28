// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useEffect } from 'react'
import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import { BODY_ACCELERATIONS } from '../lab/dynamicsCatalog'
import {
  CONSTRAINT_DISCOVERY_COUNT,
  CONSTRAINT_KIND_OPTIONS,
  DISCOVERABLE_CONSTRAINTS,
  allConstraintsDiscovered,
  anchorLabel,
  constraintsReady,
  discoveredCount,
  findConstraintForPicks,
} from '../lab/dynamicsConstraints'
import {
  FORCE_COUNT_FIELDS,
  SYSTEM_FORCE_COUNT,
  allForcesIdentified,
  bodyForcesComplete,
  identifiedForceCount,
  identifiedOnBody,
  paletteForBody,
} from '../lab/dynamicsForces'
import {
  CONSTRAINT_EQUATION_COUNT,
  DYNAMICS_EQUATIONS,
  FRICTION_EQUATION_COUNT,
  NEWTON_EQUATION_COUNT,
  TERMS,
  canonicalFormula,
  equationById,
  equationCursorLabel,
  equationTouchId,
  equationsOfKind,
  formatEquation,
  formatSide,
  isAnalogQuizMode,
  isBodyComplete,
  paletteGroups,
  shufflePalette,
  solvedCount,
  termHighlight,
} from '../lab/dynamicsEquationBuilder'
import { quizOptionsFor } from '../lab/dynamicsEquationQuiz'
import { equationKindForStage, isolatedElement, useDynamics } from '../lab/dynamicsStore'
import { lesson6NumericalSummary } from '../lab/dynamicsLessonSummary'
import {
  FORCE_EQUATION_COUNTS,
  FORCE_EQUATION_TOTAL,
  UNKNOWN_TOTAL,
  type DynamicsParams,
  type UnknownName,
} from '../lab/dynamicsSystem'

const SLIDERS: { key: keyof DynamicsParams; label: string; min: number; max: number; step: number; deg?: boolean }[] = [
  { key: 'alpha', label: 'α', min: 15, max: 55, step: 1, deg: true },
  { key: 'mu', label: 'μ', min: 0.05, max: 0.9, step: 0.01 },
  { key: 'mus', label: 'μs', min: 0.05, max: 0.9, step: 0.01 },
  { key: 'f', label: 'f', min: 0, max: 0.02, step: 0.001 },
  { key: 'm1', label: 'm1', min: 0.4, max: 4, step: 0.1 },
  { key: 'm5', label: 'm5', min: 0.4, max: 6, step: 0.1 },
  { key: 'm8', label: 'm8', min: 0.2, max: 4, step: 0.1 },
  { key: 'm9', label: 'm9', min: 1, max: 16, step: 0.2 },
]

const STAGE_TITLE: Record<number, string> = {
  1: 'Etap 1 · Lokalizacja sił',
  2: 'Etap 2 · Lokalizacja przyspieszeń',
  3: 'Etap 3 · Zliczenie równań sił',
  4: 'Etap 4 · Równania sił i momentów',
  5: 'Etap 5 · Równania tarcia',
  6: 'Etap 6 · Zliczenie równań więzów',
  7: 'Etap 7 · Równania więzów',
  8: 'Etap 8 · Bilans równań i rozwiązanie',
}

export function DynamicsPanel({ spec }: { spec: NonNullable<SceneSpec['dynamicsLab']> }) {
  const params = useDynamics((s) => s.params)
  const result = useDynamics((s) => s.result)
  const selected = useDynamics((s) => s.selected)
  const selectionPinned = useDynamics((s) => s.selectionPinned)
  const highlight = useDynamics((s) => s.highlight)
  const progress = useDynamics((s) => s.progress)
  const draft = useDynamics((s) => s.draft)
  const accelOk = useDynamics((s) => s.accelOk)
  const forceCounts = useDynamics((s) => s.forceCounts)
  const forceCountCheck = useDynamics((s) => s.forceCountCheck)
  const forceCountsOk = useDynamics((s) => s.forceCountsOk)
  const identifiedForces = useDynamics((s) => s.identifiedForces)
  const identifyHint = useDynamics((s) => s.identifyHint)
  const setParam = useDynamics((s) => s.setParam)
  const restoreDefaultParams = useDynamics((s) => s.restoreDefaultParams)
  const setSelected = useDynamics((s) => s.setSelected)
  const showAll = useDynamics((s) => s.showAll)
  const activeEquationId = useDynamics((s) => s.activeEquationId)
  const setActiveEquation = useDynamics((s) => s.setActiveEquation)
  const stepEquation = useDynamics((s) => s.stepEquation)
  const beginEquationStage = useDynamics((s) => s.beginEquationStage)
  const setForceCount = useDynamics((s) => s.setForceCount)
  const submitForceCounts = useDynamics((s) => s.submitForceCounts)
  const identifyForce = useDynamics((s) => s.identifyForce)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const setDraftSign = useDynamics((s) => s.setDraftSign)
  const addDraftTerm = useDynamics((s) => s.addDraftTerm)
  const removeDraftTerm = useDynamics((s) => s.removeDraftTerm)
  const clearDraft = useDynamics((s) => s.clearDraft)
  const checkDraft = useDynamics((s) => s.checkDraft)
  const answerQuiz = useDynamics((s) => s.answerQuiz)
  const showHint = useDynamics((s) => s.showHint)
  const revealFormula = useDynamics((s) => s.revealFormula)
  const resetEquationProgress = useDynamics((s) => s.resetEquationProgress)
  const resetBuilder = useDynamics((s) => s.resetBuilder)
  const approveAccel = useDynamics((s) => s.approveAccel)
  const syncDraft = useDynamics((s) => s.syncDraft)
  const travel = useDynamics((s) => s.s)
  const playing = useDynamics((s) => s.playing)
  const setTravel = useDynamics((s) => s.setTravel)
  const togglePlay = useDynamics((s) => s.togglePlay)
  const range = useDynamics((s) => s.range)
  const constraintPicks = useDynamics((s) => s.constraintPicks)
  const constraintKind = useDynamics((s) => s.constraintKind)
  const discoveredConstraints = useDynamics((s) => s.discoveredConstraints)
  const constraintHint = useDynamics((s) => s.constraintHint)
  const constraintCountGuess = useDynamics((s) => s.constraintCountGuess)
  const constraintCountCheck = useDynamics((s) => s.constraintCountCheck)
  const constraintCountOk = useDynamics((s) => s.constraintCountOk)
  const previewing = useDynamics((s) => s.previewing)
  const pickConstraintAnchor = useDynamics((s) => s.pickConstraintAnchor)
  const setConstraintKind = useDynamics((s) => s.setConstraintKind)
  const confirmConstraint = useDynamics((s) => s.confirmConstraint)
  const setConstraintCountGuess = useDynamics((s) => s.setConstraintCountGuess)
  const submitConstraintCount = useDynamics((s) => s.submitConstraintCount)
  const startPairPreview = useDynamics((s) => s.startPairPreview)
  const touch = useSession((s) => s.touch)
  const element = isolatedElement(selected, selectionPinned, spec.focus)
  const stage = spec.stage ?? (spec.mode === 'fbd' ? 1 : spec.mode === 'accel' ? 2 : spec.mode === 'summary' ? 8 : spec.mode === 'lab' ? 8 : 4)
  const kind = equationKindForStage(stage)
  const identifyDone = allForcesIdentified(identifiedForces)
  const identifyCount = identifiedForceCount(identifiedForces)
  const showBuilder = stage === 4 || stage === 5 || stage === 7
  useEffect(() => {
    if (showBuilder && kind) {
      beginEquationStage(kind)
      return
    }
    if (element != null && selected !== element) setSelected(element)
  }, [showBuilder, kind, element, selected, setSelected, beginEquationStage])
  useEffect(() => {
    syncDraft(kind)
  }, [kind, element, progress, activeEquationId, syncDraft])
  useEffect(() => {
    if (spec.task === 'count' && forceCountsOk) touch('force-counts-ok')
    if (spec.task === 'identify' && identifyDone) touch('forces-identified')
  }, [spec.task, forceCountsOk, identifyDone, touch])
  useEffect(() => {
    for (const equation of DYNAMICS_EQUATIONS) {
      if (progress.solved[equation.id]) touch(equationTouchId(equation.id))
    }
    if (solvedCount(progress, 'newton') === NEWTON_EQUATION_COUNT) touch('newton-equations-done')
    if (solvedCount(progress, 'friction') === FRICTION_EQUATION_COUNT) touch('friction-equation-done')
    if (solvedCount(progress, 'constraint') === CONSTRAINT_EQUATION_COUNT) touch('constraint-equations-done')
  }, [progress, touch])
  useEffect(() => {
    if (stage === 6 && constraintsReady(discoveredConstraints, constraintCountOk)) touch('constraints-discovered')
  }, [stage, discoveredConstraints, constraintCountOk, touch])
  const done = solvedCount(progress, kind)
  const total = kind === 'newton' ? NEWTON_EQUATION_COUNT : kind === 'friction' ? FRICTION_EQUATION_COUNT : kind === 'constraint' ? CONSTRAINT_EQUATION_COUNT : 31
  const open = equationById(activeEquationId)
  const kindEquations = kind ? equationsOfKind(kind) : []
  const solvedActive = Boolean(open && progress.solved[open.id])
  const quizMode = Boolean(open && isAnalogQuizMode(open, progress))
  const quizOptions = open && quizMode ? quizOptionsFor(open) : []
  const groups = open && !solvedActive && !quizMode ? paletteGroups(open) : { left: [], right: [] }
  const leftPalette = open && !solvedActive ? shufflePalette(groups.left, open.body * 17 + open.indexOnBody) : []
  const rightPalette = open && !solvedActive ? shufflePalette(groups.right, open.body * 31 + open.indexOnBody + 3) : []
  const canPlay = result.status === 'moving'
  const showingAll = element == null
  const atFirst = !open || open.indexInKind <= 1
  const atLast = !open || open.indexInKind >= total
  const discoveredN = discoveredCount(discoveredConstraints)
  const discoveryDone = allConstraintsDiscovered(discoveredConstraints)
  const canPreviewPair =
    (stage === 6 && Boolean(findConstraintForPicks(constraintPicks))) || (stage === 7 && Boolean(open?.pair))

  return (
    <div className="mt-2 space-y-2 text-sm text-slate-100">
      <p className="rounded-lg border border-cyan-200/30 bg-cyan-300/10 px-2 py-1 text-xs font-semibold text-cyan-50">
        {STAGE_TITLE[stage]}
      </p>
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
          <span className="text-slate-300">s = {travel.toFixed(3)} m · zakres {range.min.toFixed(2)} … {range.max.toFixed(2)}</span>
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
      {showBuilder ? (
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              title="Pokaż wszystkie elementy układu"
              aria-pressed={showingAll}
              aria-label="Wszystkie — pokaż wszystkie elementy układu"
              onClick={() => showAll()}
              className={`min-h-8 rounded-md border px-2 py-1 text-xs font-semibold transition ${
                showingAll
                  ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-[0_0_14px_rgba(103,232,249,0.7)]'
                  : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
              }`}
            >
              Wszystkie
            </button>
            <button
              type="button"
              disabled={atFirst || !kind}
              onClick={() => kind && stepEquation(kind, -1)}
              className="min-h-8 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-xs font-semibold text-slate-100 disabled:opacity-40"
            >
              ← Poprzednie równanie
            </button>
            <button
              type="button"
              disabled={atLast || !kind}
              onClick={() => kind && stepEquation(kind, 1)}
              className="min-h-8 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-xs font-semibold text-slate-100 disabled:opacity-40"
            >
              Następne równanie →
            </button>
          </div>
          {open && <p className="text-xs font-semibold text-cyan-50">{equationCursorLabel(open)}</p>}
          {stage === 7 && (
            <button
              type="button"
              disabled={!canPreviewPair}
              className="min-h-9 rounded-lg border border-amber-200/40 bg-amber-300/15 px-3 text-xs font-semibold text-amber-50 disabled:opacity-40"
              onClick={() => startPairPreview()}
            >
              {previewing ? 'Zatrzymaj podgląd' : 'Porusz tę parę'}
            </button>
          )}
          <div className="flex flex-wrap gap-1">
            {kindEquations.map((equation) => {
              const solved = Boolean(progress.solved[equation.id])
              const active = open?.id === equation.id
              return (
                <button
                  key={equation.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${equationCursorLabel(equation)}${solved ? ', zaliczone' : ''}`}
                  onClick={() => setActiveEquation(equation.id)}
                  className={`min-w-7 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'border-amber-300 bg-amber-300 text-slate-950 shadow-[0_0_14px_rgba(252,211,77,0.85)]'
                      : solved
                        ? 'border-emerald-300/50 bg-emerald-300/15 text-emerald-50'
                        : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
                  }`}
                >
                  {equation.indexInKind}
                  {solved ? ' ✓' : ''}
                </button>
              )
            })}
          </div>
        </div>
      ) : stage === 6 ? (
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: 9 }, (_, i) => i + 1).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={constraintPicks.includes(id)}
              onClick={() => {
                pickConstraintAnchor(id)
                touch(`body-${id}`)
              }}
              className={`min-w-8 rounded-md border px-2 py-1 text-xs font-semibold transition ${
                constraintPicks.includes(id)
                  ? 'border-amber-300 bg-amber-300 text-slate-950 shadow-[0_0_14px_rgba(252,211,77,0.85)]'
                  : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
              }`}
            >
              {id}
            </button>
          ))}
          {(['ground', 'ceiling'] as const).map((anchor) => (
            <button
              key={anchor}
              type="button"
              aria-pressed={constraintPicks.includes(anchor)}
              onClick={() => pickConstraintAnchor(anchor)}
              className={`rounded-md border px-2 py-1 text-xs font-semibold transition ${
                constraintPicks.includes(anchor)
                  ? 'border-amber-300 bg-amber-300 text-slate-950'
                  : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
              }`}
            >
              {anchorLabel(anchor)}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            title="Pokaż wszystkie elementy układu"
            aria-pressed={showingAll}
            aria-label="Wszystkie — pokaż wszystkie elementy układu"
            onClick={() => showAll()}
            className={`min-h-8 rounded-md border px-2 py-1 text-xs font-semibold transition ${
              showingAll
                ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-[0_0_14px_rgba(103,232,249,0.7)]'
                : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
            }`}
          >
            Wszystkie
          </button>
          {Array.from({ length: 9 }, (_, i) => i + 1).map((id) => {
            const complete =
              spec.task === 'identify'
                ? bodyForcesComplete(identifiedForces, id)
                : stage === 2
                  ? Boolean(accelOk[id])
                  : isBodyComplete(progress, id, kind)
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
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400" aria-label={`bryła ${id} oznaczona`} />
                )}
              </button>
            )
          })}
        </div>
      )}

      {stage === 1 && spec.task === 'count' && (
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-200">
          <p>Policz kategorie sił w całym układzie. Wpisz liczby i naciśnij Sprawdź.</p>
          <div className="grid grid-cols-2 gap-2">
            {FORCE_COUNT_FIELDS.map((field) => (
              <label key={field.key} className="block">
                <span className="text-slate-300">{field.label}</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  inputMode="numeric"
                  value={forceCounts[field.key] ?? ''}
                  onChange={(e) => {
                    const raw = e.target.value
                    setForceCount(field.key, raw === '' ? null : Number(raw))
                  }}
                  className="mt-1 w-full rounded-md border border-white/15 bg-slate-950/60 px-2 py-1 text-sm text-white"
                  aria-label={field.label}
                />
              </label>
            ))}
          </div>
          <button
            type="button"
            className="min-h-9 rounded-lg bg-cyan-300 px-3 text-xs font-semibold text-slate-950"
            onClick={() => {
              const result = submitForceCounts()
              if (result.ok) touch('force-counts-ok')
            }}
          >
            Sprawdź
          </button>
          {forceCountCheck && (
            <p className={forceCountCheck.ok ? 'text-emerald-200' : 'text-rose-200'}>{forceCountCheck.message}</p>
          )}
          {forceCountsOk && <p className="text-emerald-200">✓ Liczby sił i reakcji są poprawne.</p>}
        </div>
      )}

      {stage === 1 && spec.task === 'identify' && (
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-200">
          <p>Wskazane siły: {identifyCount} / {SYSTEM_FORCE_COUNT}</p>
          {identifyDone ? (
            <p className="text-emerald-200">✓ Zaliczono: wskazano wszystkie siły układu.</p>
          ) : (
            <p>Wybierz bryłę 1–9 i wskaż po kolei siły, które na nią działają. Błędna pozycja z listy nie zalicza wskazania.</p>
          )}
          {element == null ? (
            <p>Najpierw wybierz bryłę. Przycisk Wszystkie przywraca widok całego układu.</p>
          ) : (
            <>
              <p>Bryła {element}: wskaż siły działające na tę bryłę.</p>
              {identifiedOnBody(identifiedForces, element).length > 0 && (
                <p className="text-emerald-200">Już wskazane: {identifiedOnBody(identifiedForces, element).join(', ')}</p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {paletteForBody(element).map((force) => {
                  const done = identifiedOnBody(identifiedForces, element).includes(force)
                  return (
                    <button
                      key={`${element}-${force}`}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        const outcome = identifyForce(element, force)
                        if (outcome === 'ok') {
                          touch(`f-${element}-${force}`)
                          if (allForcesIdentified(useDynamics.getState().identifiedForces)) touch('forces-identified')
                        }
                      }}
                      className={`min-h-9 rounded-lg border px-2.5 py-1 font-mono text-sm ${
                        done
                          ? 'border-emerald-300 bg-emerald-300/20 text-emerald-50'
                          : 'border-white/20 bg-white/10 text-slate-50'
                      }`}
                    >
                      {force}
                    </button>
                  )
                })}
              </div>
            </>
          )}
          {identifyHint && <p className={identifyDone ? 'text-emerald-200' : 'text-amber-100'}>{identifyHint}</p>}
        </div>
      )}

      {stage === 1 && spec.task == null && spec.mode !== 'fbd' && (
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-200">
          <p>Obejrzyj dziewięć brył i nici. Przycisk Wszystkie pokazuje cały układ. Kliknięcie 1–9 podświetla jedną bryłę.</p>
        </div>
      )}

      {stage === 2 && (
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-200">
          <p>Wybierz bryłę 1–9 i sprawdź strzałki przyspieszeń na mechanizmie. Plansza FBD pojawi się przy równaniach.</p>
          {element == null ? (
            <p>Przycisk Wszystkie przywraca widok całego układu.</p>
          ) : (
            <>
              <p>Bryła {element}: {(BODY_ACCELERATIONS[element] ?? []).join(', ')}.</p>
              <button
                type="button"
                className="min-h-9 rounded-lg bg-emerald-300 px-3 text-xs font-semibold text-slate-950"
                onClick={() => {
                  approveAccel(element)
                  touch(`accel-${element}`)
                }}
              >
                {accelOk[element] ? '✓ Poprawne przyspieszenia' : 'Zatwierdź przyspieszenia'}
              </button>
            </>
          )}
        </div>
      )}

      {stage === 3 && (
        <div className="space-y-1 rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-200">
          <p>Równania sił i momentów kolejnych brył:</p>
          <p className="font-mono">{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((id) => `${id}: ${FORCE_EQUATION_COUNTS[id]}`).join(' · ')}</p>
          <p>Razem {FORCE_EQUATION_TOTAL} równań dynamiki. Tarcie i więzy liczymy osobno.</p>
        </div>
      )}

      {stage === 5 && (
        <div className="space-y-1 rounded-lg border border-amber-200/30 bg-amber-300/10 p-2 text-xs text-amber-50">
          <p>Klocek 1 ślizga się: T1 = μ N1, a T1 jest przeciwne do poślizgu.</p>
          <p>Walec 2 toczy się bez poślizgu. T2 jest tarciem przyczepności i wynika z więzu a1 = ε2 r2. Toczenie utrzyma się, gdy |T2| ≤ μs N2.</p>
          <p>Opór toczenia to osobne zjawisko: odkształcenie przesuwa N2 o ramię f w stronę ruchu i daje moment Mf = f N2 przeciwny do ε2.</p>
        </div>
      )}

      {stage === 6 && (
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-200">
          <p>Odkryte więzy: {discoveredN} / {CONSTRAINT_DISCOVERY_COUNT}</p>
          <p>Kliknij bryły na scenie albo w panelu. Dla toczenia walca 2 możesz wskazać walec i podłoże, dla joja 9 — jojo i sufit. Potem wybierz typ więzu i zatwierdź.</p>
          <p>
            Wybrane:{' '}
            {constraintPicks.length
              ? constraintPicks.map((item) => anchorLabel(item)).join(' · ')
              : 'nic'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {CONSTRAINT_KIND_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={constraintKind === option.id}
                onClick={() => setConstraintKind(option.id)}
                className={`min-h-9 rounded-lg border px-2.5 py-1 text-xs ${
                  constraintKind === option.id
                    ? 'border-cyan-300 bg-cyan-300 text-slate-950'
                    : 'border-white/20 bg-white/10 text-slate-50'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="min-h-9 rounded-lg bg-cyan-300 px-3 text-xs font-semibold text-slate-950"
              onClick={() => {
                const result = confirmConstraint()
                if (result.ok && result.constraint) touch(result.constraint.id)
              }}
            >
              Zatwierdź więz
            </button>
            <button
              type="button"
              disabled={!canPreviewPair}
              className="min-h-9 rounded-lg border border-amber-200/40 bg-amber-300/15 px-3 text-xs font-semibold text-amber-50 disabled:opacity-40"
              onClick={() => startPairPreview()}
            >
              {previewing ? 'Zatrzymaj podgląd' : 'Porusz tę parę'}
            </button>
          </div>
          {constraintHint && (
            <p className={constraintHint.startsWith('Więz odkryty') ? 'text-emerald-200' : 'text-amber-100'}>{constraintHint}</p>
          )}
          <div className="space-y-0.5">
            {DISCOVERABLE_CONSTRAINTS.map((item, index) => (
              <p key={item.id} className={discoveredConstraints[item.id] ? 'text-emerald-200' : 'text-slate-400'}>
                {discoveredConstraints[item.id] ? '✓' : '○'} Więz {index + 1}
                {discoveredConstraints[item.id] ? ` · ${item.label}` : ''}
              </p>
            ))}
          </div>
          {discoveryDone && (
            <div className="space-y-1">
              <p>Wszystkie sprzężenia są odkryte. Ile jest równań więzów?</p>
              <input
                type="number"
                min={0}
                max={20}
                inputMode="numeric"
                value={constraintCountGuess ?? ''}
                onChange={(e) => {
                  const raw = e.target.value
                  setConstraintCountGuess(raw === '' ? null : Number(raw))
                }}
                className="w-full rounded-md border border-white/15 bg-slate-950/60 px-2 py-1 text-sm text-white"
                aria-label="Liczba równań więzów"
              />
              <button
                type="button"
                className="min-h-9 rounded-lg bg-cyan-300 px-3 text-xs font-semibold text-slate-950"
                onClick={() => {
                  const result = submitConstraintCount()
                  if (result.ok) touch('constraints-discovered')
                }}
              >
                Sprawdź
              </button>
              {constraintCountCheck && (
                <p className={constraintCountCheck.ok ? 'text-emerald-200' : 'text-rose-200'}>{constraintCountCheck.message}</p>
              )}
            </div>
          )}
        </div>
      )}

      {showBuilder && (
        <>
          <p className="text-xs text-slate-300">
            Ułożone równania: {done} / {total}
            {open ? ` · ${equationCursorLabel(open)}` : ''}
          </p>
          {showingAll && (
            <p className="rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-slate-300">
              Podgląd całego mechanizmu. Wybór równania ponownie podświetli właściwą bryłę albo parę więzu.
            </p>
          )}
          {open && solvedActive && progress.solved[open.id] && (
            <div className="space-y-1 rounded-lg border border-emerald-200/30 bg-emerald-300/5 p-2">
              <p className="text-[11px] uppercase tracking-wide text-emerald-200">Ułożone równanie</p>
              <div className="flex items-start justify-between gap-2 font-mono text-[12px] leading-relaxed">
                <span>{formatEquation(progress.solved[open.id].left, progress.solved[open.id].right)}</span>
                <button type="button" className="shrink-0 text-[11px] text-slate-400 underline" onClick={() => resetEquationProgress(open.id)}>
                  ćwicz od nowa
                </button>
              </div>
            </div>
          )}
          {open && !solvedActive && quizMode && (
            <div className="space-y-2 rounded-lg border border-cyan-200/30 bg-cyan-300/5 p-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-100">Quiz · analogiczne równanie</p>
              <p className="text-xs leading-relaxed text-cyan-50">{open.prompt}</p>
              <p className="text-xs text-slate-300">To równanie jest analogiczne do już ułożonego. Wybierz poprawny wzór z czterech możliwości.</p>
              <div className="space-y-1.5">
                {quizOptions.map((option, index) => (
                  <button
                    key={`${open.id}-quiz-${option.formula}`}
                    type="button"
                    onClick={() => answerQuiz(index, kind)}
                    className="flex min-h-10 w-full items-start gap-2 rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-left font-mono text-xs text-slate-50 hover:border-cyan-200/50"
                  >
                    <span className="shrink-0 font-semibold text-cyan-100">{String.fromCharCode(65 + index)}</span>
                    <span>{option.formula}</span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={showHint} className="text-xs text-slate-400 underline">Podpowiedź</button>
              {draft.hint && <p className="text-xs leading-relaxed text-amber-100">{open.hint}</p>}
              {draft.feedback && <p className={`text-xs leading-relaxed ${draft.feedback.ok ? 'text-emerald-200' : 'text-rose-200'}`}>{draft.feedback.message}</p>}
            </div>
          )}
          {open && !solvedActive && !quizMode && (
            <div className="space-y-2 rounded-lg border border-cyan-200/30 bg-cyan-300/5 p-2">
              <p className="text-xs leading-relaxed text-cyan-50">{open.prompt}</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-md border border-white/15 p-1">
                  <p className="mb-1 text-[11px] uppercase tracking-wide text-slate-300">Lewa strona</p>
                  <p className="mb-1 font-mono text-xs">{formatSide(draft.left)}</p>
                  {draft.left.map((item, index) => (
                    <button key={`L-${item.id}-${index}`} type="button" className="mb-1 mr-1 rounded-md border border-white/20 bg-white/10 px-2 py-1 font-mono text-xs" onClick={() => removeDraftTerm('left', index)}>
                      {item.sign < 0 ? '−' : '+'}{TERMS[item.id]?.label ?? item.id}
                    </button>
                  ))}
                </div>
                <div className="rounded-md border border-sky-200/30 p-1">
                  <p className="mb-1 text-[11px] uppercase tracking-wide text-sky-100">Prawa strona</p>
                  <p className="mb-1 font-mono text-xs">{formatSide(draft.right)}</p>
                  {draft.right.map((item, index) => (
                    <button key={`R-${item.id}-${index}`} type="button" className="mb-1 mr-1 rounded-md border border-sky-200/30 bg-sky-300/10 px-2 py-1 font-mono text-xs" onClick={() => removeDraftTerm('right', index)}>
                      {item.sign < 0 ? '−' : '+'}{TERMS[item.id]?.label ?? item.id}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => setDraftSign(1)} className={`min-h-10 min-w-12 rounded-lg border px-3 text-lg font-semibold ${draft.sign > 0 ? 'border-emerald-300 bg-emerald-300 text-slate-950' : 'border-white/20'}`}>+</button>
                <button type="button" onClick={() => setDraftSign(-1)} className={`min-h-10 min-w-12 rounded-lg border px-3 text-lg font-semibold ${draft.sign < 0 ? 'border-rose-300 bg-rose-300 text-slate-950' : 'border-white/20'}`}>−</button>
                <button type="button" onClick={clearDraft} className="ml-auto rounded-lg border border-white/15 px-2 text-xs text-slate-300">Wyczyść</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-wide text-slate-300">Kafelki do lewej strony</p>
                  <div className="flex flex-wrap gap-1.5">
                    {leftPalette.map((id) => (
                      <button
                        key={`pl-${id}`}
                        type="button"
                        onClick={() => addDraftTerm(id, 'left')}
                        onPointerEnter={() => setHighlight(termHighlight(id))}
                        className={`min-h-10 rounded-lg border px-2.5 py-1.5 font-mono text-sm ${highlight && termHighlight(id) === highlight ? 'border-amber-300 bg-amber-300/25 text-white' : 'border-white/20 bg-white/10 text-slate-50'}`}
                      >
                        {TERMS[id]?.label ?? id}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-wide text-sky-100">Kafelki do prawej strony</p>
                  <div className="flex flex-wrap gap-1.5">
                    {rightPalette.map((id) => (
                      <button
                        key={`pr-${id}`}
                        type="button"
                        onClick={() => addDraftTerm(id, 'right')}
                        onPointerEnter={() => setHighlight(termHighlight(id))}
                        className={`min-h-10 rounded-lg border px-2.5 py-1.5 font-mono text-sm ${highlight && termHighlight(id) === highlight ? 'border-amber-300 bg-amber-300/25 text-white' : 'border-sky-200/30 bg-sky-300/10 text-slate-50'}`}
                      >
                        {TERMS[id]?.label ?? id}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => checkDraft(kind)} className="min-h-10 rounded-lg bg-cyan-300 px-3 text-sm font-semibold text-slate-950">Sprawdź</button>
                <button type="button" onClick={showHint} className="text-xs text-slate-400 underline">Podpowiedź</button>
                {draft.failed && <button type="button" onClick={revealFormula} className="text-xs text-slate-500 underline">Pokaż wzór</button>}
              </div>
              {draft.hint && <p className="text-xs leading-relaxed text-amber-100">{open.hint}</p>}
              {draft.reveal && <p className="font-mono text-xs text-slate-200">{canonicalFormula(open)}</p>}
              {draft.feedback && <p className={`text-xs leading-relaxed ${draft.feedback.ok ? 'text-emerald-200' : 'text-rose-200'}`}>{draft.feedback.message}</p>}
            </div>
          )}
          {done === total && total > 0 && <p className="text-xs text-emerald-200">Wszystkie równania tego etapu są ułożone.</p>}
          <button type="button" onClick={resetBuilder} className="text-[11px] text-slate-500 underline">Wyzeruj postęp równań</button>
        </>
      )}

      {stage === 8 && (() => {
        const summary = lesson6NumericalSummary(params)
        const qSummary = summary.solution
        const fields: { key: keyof typeof params; label: string; min: number; max: number; step: number; deg?: boolean }[] = [
          { key: 'alpha', label: 'α [°]', min: 15, max: 55, step: 1, deg: true },
          { key: 'mu', label: 'μ', min: 0.05, max: 0.9, step: 0.01 },
          { key: 'f', label: 'f [m]', min: 0, max: 0.02, step: 0.001 },
          { key: 'm1', label: 'm1', min: 0.2, max: 8, step: 0.1 },
          { key: 'm2', label: 'm2', min: 0.2, max: 8, step: 0.1 },
          { key: 'm3', label: 'm3', min: 0.2, max: 8, step: 0.1 },
          { key: 'M3', label: 'M3', min: 0.2, max: 8, step: 0.1 },
          { key: 'm4', label: 'm4', min: 0.2, max: 8, step: 0.1 },
          { key: 'M4', label: 'M4', min: 0.2, max: 8, step: 0.1 },
          { key: 'm5', label: 'm5', min: 0.2, max: 10, step: 0.1 },
          { key: 'm6', label: 'm6', min: 0.2, max: 8, step: 0.1 },
          { key: 'M6', label: 'M6', min: 0.2, max: 8, step: 0.1 },
          { key: 'm7', label: 'm7', min: 0.2, max: 8, step: 0.1 },
          { key: 'M7', label: 'M7', min: 0.2, max: 8, step: 0.1 },
          { key: 'm8', label: 'm8', min: 0.2, max: 8, step: 0.1 },
          { key: 'm9', label: 'm9', min: 0.4, max: 16, step: 0.1 },
          { key: 'r2', label: 'r2', min: 0.06, max: 0.3, step: 0.01 },
          { key: 'r3', label: 'r3', min: 0.04, max: 0.2, step: 0.01 },
          { key: 'R3', label: 'R3', min: 0.12, max: 0.4, step: 0.01 },
          { key: 'r4', label: 'r4', min: 0.04, max: 0.2, step: 0.01 },
          { key: 'R4', label: 'R4', min: 0.12, max: 0.4, step: 0.01 },
          { key: 'r6', label: 'r6', min: 0.04, max: 0.2, step: 0.01 },
          { key: 'R6', label: 'R6', min: 0.12, max: 0.4, step: 0.01 },
          { key: 'r7', label: 'r7', min: 0.04, max: 0.2, step: 0.01 },
          { key: 'R7', label: 'R7', min: 0.12, max: 0.4, step: 0.01 },
          { key: 'r9', label: 'r9', min: 0.05, max: 0.25, step: 0.01 },
        ]
        return (
          <div className="space-y-2 rounded-lg border border-emerald-200/30 bg-emerald-300/10 p-2 text-xs text-emerald-50">
            <p className="font-semibold text-emerald-100">Analiza i podsumowanie liczbowe</p>
            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-wide text-emerald-200">Parametry układu</p>
                <button type="button" className="rounded-md border border-white/20 px-2 py-0.5 text-[11px] text-cyan-50" onClick={() => restoreDefaultParams()}>
                  Przywróć domyślne
                </button>
              </div>
              <div className="grid max-h-44 grid-cols-3 gap-1 overflow-y-auto pr-1">
                {fields.map((field) => {
                  const raw = params[field.key]
                  const shown = field.deg ? (raw * 180) / Math.PI : raw
                  return (
                    <label key={field.key} className="block text-[11px] text-slate-200">
                      {field.label}
                      <input
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={Number(shown.toFixed(field.deg ? 0 : 3))}
                        onChange={(e) => {
                          const value = Number(e.target.value)
                          if (!Number.isFinite(value)) return
                          const clamped = Math.min(field.max, Math.max(field.min, value))
                          setParam(field.key, field.deg ? (clamped * Math.PI) / 180 : clamped)
                        }}
                        className="mt-0.5 w-full rounded border border-white/15 bg-slate-950/60 px-1 py-0.5 font-mono text-[11px] text-white"
                        aria-label={field.label}
                      />
                    </label>
                  )
                })}
              </div>
              <p className="mt-1 font-mono text-[11px] text-cyan-100">g = 9.81 m/s² · masy w kg · promienie w m</p>
            </div>
            <div>
              <p className="mb-1 text-[11px] uppercase tracking-wide text-emerald-200">Wzór analityczny</p>
              <div className="space-y-0.5 font-mono text-[11px] leading-snug text-cyan-50">
                {summary.analytical.formulaLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p>
                  L = {summary.analytical.load.toFixed(4)} N·m · M = {summary.analytical.inertia.toFixed(4)} kg·m²
                </p>
              </div>
            </div>
            <div>
              <p className="mb-1 text-[11px] uppercase tracking-wide text-emerald-200">Analiza układu</p>
              <p>{summary.analysis}</p>
              <p>Niewiadome: 9 naciągów, 8 reakcji osi, N1, N2, T1, T2, a1, a5, a8, a9 oraz ε2, ε3, ε4, ε6, ε7, ε9. Razem {UNKNOWN_TOTAL}.</p>
              <p>Największe residuum 31 równań: {summary.maxResidual.toExponential(2)}.</p>
            </div>
            <div className="rounded-lg border border-amber-200/50 bg-amber-300/15 p-2 text-amber-50">
              <p className="text-[11px] uppercase tracking-wide text-amber-100">Główny wynik zadania</p>
              <p className="mt-1 text-sm font-semibold">
                Przyspieszenie kątowe bloczka 3 (S3): ε₃ = {summary.epsilon3Text}
              </p>
              <p>Kierunek: {summary.epsilon3Direction}.</p>
            </div>
            <details className="rounded-md border border-white/10 bg-white/5 p-2" open>
              <summary className="cursor-pointer text-[11px] font-semibold text-cyan-100">Pozostałe przyspieszenia i naciągi</summary>
              <div className="mt-1 max-h-40 space-y-0.5 overflow-y-auto font-mono text-[11px] text-cyan-50">
                <p>a1={qSummary.a1.toFixed(3)} · a5={qSummary.a5.toFixed(3)} · a8={qSummary.a8.toFixed(3)} · a9={qSummary.a9.toFixed(3)} m/s²</p>
                <p>ε2={qSummary.e2.toFixed(3)} · ε3={qSummary.e3.toFixed(3)} · ε4={qSummary.e4.toFixed(3)} rad/s²</p>
                <p>ε6={qSummary.e6.toFixed(3)} · ε7={qSummary.e7.toFixed(3)} · ε9={qSummary.e9.toFixed(3)} rad/s²</p>
                <p>{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `S${k}=${qSummary[`S${k}` as UnknownName].toFixed(2)}`).join(' · ')} N</p>
              </div>
            </details>
          </div>
        )
      })()}

      <p className="text-xs text-slate-300">
        Stan: {result.status === 'moving' ? 'ruch' : result.status === 'slack' ? 'luz nici' : result.status === 'slip' ? 'poślizg walca' : 'zatrzymanie'}
        {result.slackThreads.length ? ` · luz: ${result.slackThreads.map((k) => `S${k}`).join(', ')}` : ''}
      </p>

      {spec.sliders && stage !== 8 && (
        <div className="space-y-1">
          {SLIDERS.map((slider) => {
            const raw = params[slider.key]
            const shown = slider.deg ? (raw * 180) / Math.PI : raw
            return (
              <label key={slider.key} className="block text-xs">
                <span className="text-slate-300">{slider.label} = {shown.toFixed(slider.deg ? 0 : 3)}</span>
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
        </div>
      )}
    </div>
  )
}
