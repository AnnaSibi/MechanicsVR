// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Text } from '@react-three/drei'
import { useState } from 'react'
import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import {
  FORCE_COUNT_FIELDS,
  SYSTEM_FORCE_COUNT,
  allForcesIdentified,
  identifiedForceCount,
  paletteForBody,
} from './dynamicsForces'
import {
  TERMS,
  canonicalFormula,
  equationById,
  equationCursorLabel,
  formatSide,
  isAnalogQuizMode,
  isBodyComplete,
  paletteGroups,
  shufflePalette,
  solvedCount,
  termHighlight,
} from './dynamicsEquationBuilder'
import { quizOptionsFor } from './dynamicsEquationQuiz'
import {
  CONSTRAINT_DISCOVERY_COUNT,
  CONSTRAINT_KIND_OPTIONS,
  discoveredCount,
} from './dynamicsConstraints'
import { equationKindForStage, isolatedElement, useDynamics } from './dynamicsStore'
import { lesson6NumericalSummary } from './dynamicsLessonSummary'
import { FONT } from './font'

function Tile({
  position,
  w,
  h,
  label,
  active,
  onClick,
  onHover,
}: {
  position: [number, number, number]
  w: number
  h: number
  label: string
  active?: boolean
  onClick?: () => void
  onHover?: () => void
}) {
  const [hov, setHov] = useState(false)
  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          onClick?.()
        }}
        onPointerDown={(e) => e.stopPropagation()}
        pointerEventsType={{ deny: 'grab' }}
        onPointerOver={() => {
          setHov(true)
          onHover?.()
        }}
        onPointerOut={() => setHov(false)}
      >
        <boxGeometry args={[w, h, 0.03]} />
        <meshBasicMaterial color={active ? '#0e7490' : hov ? '#1e4976' : '#1e293b'} toneMapped={false} />
      </mesh>
      <Text
        position={[0, 0, 0.02]}
        font={FONT}
        fontSize={Math.min(0.034, w / Math.max(label.length * 0.42, 3.2))}
        color="#f8fafc"
        anchorX="center"
        anchorY="middle"
        maxWidth={w - 0.03}
      >
        {label}
      </Text>
    </group>
  )
}

export function DynamicsXrBuilder({ spec }: { spec: NonNullable<SceneSpec['dynamicsLab']> }) {
  const params = useDynamics((s) => s.params)
  const selected = useDynamics((s) => s.selected)
  const selectionPinned = useDynamics((s) => s.selectionPinned)
  const progress = useDynamics((s) => s.progress)
  const draft = useDynamics((s) => s.draft)
  const forceCounts = useDynamics((s) => s.forceCounts)
  const forceCountCheck = useDynamics((s) => s.forceCountCheck)
  const identifiedForces = useDynamics((s) => s.identifiedForces)
  const identifyHint = useDynamics((s) => s.identifyHint)
  const setSelected = useDynamics((s) => s.setSelected)
  const showAll = useDynamics((s) => s.showAll)
  const activeEquationId = useDynamics((s) => s.activeEquationId)
  const stepEquation = useDynamics((s) => s.stepEquation)
  const setForceCount = useDynamics((s) => s.setForceCount)
  const submitForceCounts = useDynamics((s) => s.submitForceCounts)
  const identifyForce = useDynamics((s) => s.identifyForce)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const setDraftSide = useDynamics((s) => s.setDraftSide)
  const setDraftSign = useDynamics((s) => s.setDraftSign)
  const addDraftTerm = useDynamics((s) => s.addDraftTerm)
  const checkDraft = useDynamics((s) => s.checkDraft)
  const answerQuiz = useDynamics((s) => s.answerQuiz)
  const showHint = useDynamics((s) => s.showHint)
  const revealFormula = useDynamics((s) => s.revealFormula)
  const clearDraft = useDynamics((s) => s.clearDraft)
  const resetBuilder = useDynamics((s) => s.resetBuilder)
  const constraintPicks = useDynamics((s) => s.constraintPicks)
  const constraintKind = useDynamics((s) => s.constraintKind)
  const discoveredConstraints = useDynamics((s) => s.discoveredConstraints)
  const pickConstraintAnchor = useDynamics((s) => s.pickConstraintAnchor)
  const setConstraintKind = useDynamics((s) => s.setConstraintKind)
  const confirmConstraint = useDynamics((s) => s.confirmConstraint)
  const startPairPreview = useDynamics((s) => s.startPairPreview)
  const previewing = useDynamics((s) => s.previewing)
  const touch = useSession((s) => s.touch)
  const focus = spec.focus
  const stage = spec.stage
  const element = isolatedElement(selected, selectionPinned, focus)
  const kind = equationKindForStage(stage)
  const open = equationById(activeEquationId)
  const quizMode = Boolean(open && isAnalogQuizMode(open, progress))
  const quizOptions = open && quizMode ? quizOptionsFor(open) : []
  const groups = open && !quizMode ? paletteGroups(open) : { left: [], right: [] }
  const palette = open && !quizMode ? shufflePalette([...groups.left, ...groups.right], open.body * 17 + open.indexOnBody) : []
  const done = solvedCount(progress, kind)
  const showingAll = element == null
  const identifyCount = identifiedForceCount(identifiedForces)
  const identifyDone = allForcesIdentified(identifiedForces)
  const early = (stage ?? 0) <= 3
  const equationStage = stage === 4 || stage === 5 || stage === 7
  const discoveryStage = stage === 6
  const summaryStage = stage === 8
  const summary = summaryStage ? lesson6NumericalSummary(params) : null
  const discoveredN = discoveredCount(discoveredConstraints)

  return (
    <group position={[-1.62, 1.18, -1.28]} rotation={[0, 0.42, 0]}>
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[1.18, 1.52, 0.04]} />
        <meshBasicMaterial color="#0b1220" toneMapped={false} />
      </mesh>
      <Text position={[0, 0.7, 0.01]} font={FONT} fontSize={0.038} color="#67e8f9" anchorX="center" anchorY="middle">
        {discoveryStage
          ? `Odkryte więzy: ${discoveredN} / ${CONSTRAINT_DISCOVERY_COUNT}`
          : early
            ? spec.task === 'identify'
              ? `Wskazane siły: ${identifyCount} / ${SYSTEM_FORCE_COUNT}`
              : spec.task === 'count'
                ? 'Policz siły i reakcje'
                : 'Układ dziewięciu brył'
            : summaryStage
              ? 'Podsumowanie liczbowe'
              : `Ułożone równania: ${done} / 31`}
      </Text>
      {!discoveryStage && (
        <Tile
          position={[-0.44, 0.58, 0]}
          w={0.3}
          h={0.08}
          label="Wszystkie"
          active={showingAll}
          onClick={() => showAll()}
        />
      )}
      {discoveryStage ? (
        <>
          {Array.from({ length: 9 }, (_, i) => i + 1).map((id) => (
            <Tile
              key={id}
              position={id <= 5 ? [-0.44 + (id - 1) * 0.2, 0.58, 0] : [-0.44 + (id - 6) * 0.22, 0.48, 0]}
              w={0.18}
              h={0.08}
              label={String(id)}
              active={constraintPicks.includes(id)}
              onClick={() => {
                pickConstraintAnchor(id)
                touch(`body-${id}`)
              }}
            />
          ))}
          <Tile position={[-0.28, 0.36, 0]} w={0.32} h={0.07} label="podłoże" active={constraintPicks.includes('ground')} onClick={() => pickConstraintAnchor('ground')} />
          <Tile position={[0.12, 0.36, 0]} w={0.28} h={0.07} label="sufit" active={constraintPicks.includes('ceiling')} onClick={() => pickConstraintAnchor('ceiling')} />
          {CONSTRAINT_KIND_OPTIONS.map((option, index) => (
            <Tile
              key={option.id}
              position={[0, 0.24 - index * 0.1, 0]}
              w={1.05}
              h={0.08}
              label={option.label}
              active={constraintKind === option.id}
              onClick={() => setConstraintKind(option.id)}
            />
          ))}
          <Tile position={[-0.26, -0.12, 0]} w={0.48} h={0.08} label="Zatwierdź więz" onClick={() => confirmConstraint()} />
          <Tile
            position={[0.28, -0.12, 0]}
            w={0.48}
            h={0.08}
            label={previewing ? 'Stop' : 'Porusz parę'}
            onClick={() => startPairPreview()}
          />
        </>
      ) : equationStage ? (
        <>
          <Tile position={[-0.08, 0.58, 0]} w={0.28} h={0.08} label="← równ." onClick={() => kind && stepEquation(kind, -1)} />
          <Tile position={[0.24, 0.58, 0]} w={0.28} h={0.08} label="równ. →" onClick={() => kind && stepEquation(kind, 1)} />
          {open && (
            <Text position={[0, 0.46, 0.01]} font={FONT} fontSize={0.026} color="#fde68a" anchorX="center">
              {`${equationCursorLabel(open)}${progress.solved[open.id] ? ' ✓' : ''}`}
            </Text>
          )}
        </>
      ) : (
        Array.from({ length: 9 }, (_, i) => i + 1).map((id) => (
          <Tile
            key={id}
            position={id <= 4 ? [-0.16 + (id - 1) * 0.2, 0.58, 0] : [-0.44 + (id - 5) * 0.22, 0.48, 0]}
            w={0.18}
            h={0.08}
            label={isBodyComplete(progress, id) ? `${id} ✓` : String(id)}
            active={element === id}
            onClick={() => {
              setSelected(id)
              touch(`body-${id}`)
            }}
          />
        ))
      )}
      {spec.task === 'count' && (
        <>
          {FORCE_COUNT_FIELDS.map((field, index) => {
            const value = forceCounts[field.key]
            return (
              <group key={field.key}>
                <Text position={[0, 0.32 - index * 0.16, 0.01]} font={FONT} fontSize={0.024} color="#e2e8f0" maxWidth={1.08} anchorX="center">
                  {field.label}
                </Text>
                <Tile
                  position={[-0.28, 0.24 - index * 0.16, 0]}
                  w={0.16}
                  h={0.07}
                  label="−"
                  onClick={() => setForceCount(field.key, Math.max(0, (value ?? 0) - 1))}
                />
                <Tile position={[0, 0.24 - index * 0.16, 0]} w={0.2} h={0.07} label={value == null ? '—' : String(value)} />
                <Tile
                  position={[0.28, 0.24 - index * 0.16, 0]}
                  w={0.16}
                  h={0.07}
                  label="+"
                  onClick={() => setForceCount(field.key, (value ?? 0) + 1)}
                />
              </group>
            )
          })}
          <Tile
            position={[0, -0.42, 0]}
            w={0.4}
            h={0.08}
            label="Sprawdź"
            onClick={() => {
              const result = submitForceCounts()
              if (result.ok) touch('force-counts-ok')
            }}
          />
          {forceCountCheck && (
            <Text position={[0, -0.56, 0.01]} font={FONT} fontSize={0.022} color={forceCountCheck.ok ? '#86efac' : '#fda4af'} maxWidth={1.08} anchorX="center">
              {forceCountCheck.message}
            </Text>
          )}
        </>
      )}
      {spec.task === 'identify' && (
        <>
          <Text position={[0, 0.3, 0.01]} font={FONT} fontSize={0.024} color="#e2e8f0" maxWidth={1.08} anchorX="center">
            {identifyDone
              ? 'Zaliczono: wskazano wszystkie siły układu.'
              : element == null
                ? 'Wybierz bryłę i wskaż działające na nią siły.'
                : `Bryła ${element}: wskaż kolejne siły.`}
          </Text>
          {element != null &&
            paletteForBody(element).map((force, index) => {
              const col = index % 3
              const row = Math.floor(index / 3)
              return (
                <Tile
                  key={`${element}-${force}`}
                  position={[-0.36 + col * 0.36, 0.16 - row * 0.1, 0]}
                  w={0.33}
                  h={0.085}
                  label={force}
                  onClick={() => {
                    const outcome = identifyForce(element, force)
                    if (outcome === 'ok') {
                      touch(`f-${element}-${force}`)
                      if (allForcesIdentified(useDynamics.getState().identifiedForces)) touch('forces-identified')
                    }
                  }}
                />
              )
            })}
          {identifyHint && (
            <Text position={[0, -0.56, 0.01]} font={FONT} fontSize={0.022} color={identifyDone ? '#86efac' : '#fde68a'} maxWidth={1.08} anchorX="center">
              {identifyHint}
            </Text>
          )}
        </>
      )}
      {stage === 7 && (
        <Tile
          position={[0, -0.62, 0]}
          w={0.7}
          h={0.07}
          label={previewing ? 'Zatrzymaj podgląd' : 'Porusz tę parę'}
          onClick={() => startPairPreview()}
        />
      )}
      {summaryStage && summary && (
        <>
          <Text position={[0, 0.42, 0.01]} font={FONT} fontSize={0.022} color="#e2e8f0" maxWidth={1.08} anchorX="center">
            {`m1=${params.m1.toFixed(1)} kg · α=${((params.alpha * 180) / Math.PI).toFixed(0)}° · μ=${params.mu.toFixed(2)} · f=${params.f.toFixed(3)} m`}
          </Text>
          <Text position={[0, 0.28, 0.01]} font={FONT} fontSize={0.02} color="#e2e8f0" maxWidth={1.08} anchorX="center">
            {summary.analysis}
          </Text>
          <Text position={[0, 0.12, 0.01]} font={FONT} fontSize={0.022} color="#a5f3fc" maxWidth={1.08} anchorX="center">
            {`ε3 = L/M, L=${summary.analytical.load.toFixed(3)}, M=${summary.analytical.inertia.toFixed(3)}`}
          </Text>
          <Text position={[0, 0.0, 0.01]} font={FONT} fontSize={0.028} color="#fde68a" maxWidth={1.08} anchorX="center">
            {`Bloczek 3 (S3): ε3 = ${summary.epsilon3Text}`}
          </Text>
          <Text position={[0, -0.04, 0.01]} font={FONT} fontSize={0.022} color="#fde68a" maxWidth={1.08} anchorX="center">
            {summary.epsilon3Direction}
          </Text>
          <Text position={[0, -0.22, 0.01]} font={FONT} fontSize={0.02} color="#a5f3fc" maxWidth={1.08} anchorX="center">
            {`a1=${summary.solution.a1.toFixed(2)}  S1=${summary.solution.S1.toFixed(2)}  S3=${summary.solution.S3.toFixed(2)}  S9=${summary.solution.S9.toFixed(2)}`}
          </Text>
        </>
      )}
      {!summaryStage && !early && !discoveryStage && open && !progress.solved[open.id] && quizMode && (
        <>
          <Text position={[0, 0.38, 0.01]} font={FONT} fontSize={0.022} color="#fde68a" maxWidth={1.08} anchorX="center">
            Quiz · analogiczne równanie
          </Text>
          <Text position={[0, 0.3, 0.01]} font={FONT} fontSize={0.024} color="#e2e8f0" maxWidth={1.08} anchorX="center" anchorY="middle">
            {open.prompt}
          </Text>
          {quizOptions.map((option, index) => (
            <Tile
              key={`${open.id}-quiz-${index}`}
              position={[0, 0.16 - index * 0.12, 0]}
              w={1.08}
              h={0.1}
              label={`${String.fromCharCode(65 + index)}  ${option.formula}`}
              onClick={() => answerQuiz(index, kind)}
            />
          ))}
          <Tile position={[0, -0.36, 0]} w={0.4} h={0.07} label="Podpowiedź" onClick={showHint} />
        </>
      )}
      {!summaryStage && !early && !discoveryStage && open && !progress.solved[open.id] && !quizMode && (
        <>
          <Text position={[0, 0.34, 0.01]} font={FONT} fontSize={0.028} color="#e2e8f0" maxWidth={1.08} anchorX="center" anchorY="middle">
            {open.prompt}
          </Text>
          <Tile position={[-0.28, 0.22, 0]} w={0.5} h={0.08} label={`L: ${formatSide(draft.left)}`} active={draft.side === 'left'} onClick={() => setDraftSide('left')} />
          <Tile position={[0.28, 0.22, 0]} w={0.5} h={0.08} label={`P: ${formatSide(draft.right)}`} active={draft.side === 'right'} onClick={() => setDraftSide('right')} />
          <Tile position={[-0.42, 0.1, 0]} w={0.16} h={0.08} label="+" active={draft.sign > 0} onClick={() => setDraftSign(1)} />
          <Tile position={[-0.22, 0.1, 0]} w={0.16} h={0.08} label="−" active={draft.sign < 0} onClick={() => setDraftSign(-1)} />
          <Tile position={[0.02, 0.1, 0]} w={0.24} h={0.08} label="Wyczyść" onClick={clearDraft} />
          <Tile position={[0.34, 0.1, 0]} w={0.28} h={0.08} label="Sprawdź" onClick={() => checkDraft(kind)} />
          {palette.map((id, index) => {
            const col = index % 3
            const row = Math.floor(index / 3)
            return (
              <Tile
                key={id}
                position={[-0.36 + col * 0.36, -0.04 - row * 0.1, 0]}
                w={0.33}
                h={0.085}
                label={TERMS[id]?.label ?? id}
                onClick={() => addDraftTerm(id)}
                onHover={() => setHighlight(termHighlight(id))}
              />
            )
          })}
          <Tile position={[-0.28, -0.66, 0]} w={0.4} h={0.07} label="Podpowiedź" onClick={showHint} />
          {draft.failed && <Tile position={[0.22, -0.66, 0]} w={0.4} h={0.07} label="Pokaż wzór" onClick={revealFormula} />}
        </>
      )}
      {!summaryStage && !early && !discoveryStage && draft.hint && open && (
        <Text position={[0, -0.56, 0.01]} font={FONT} fontSize={0.024} color="#fde68a" maxWidth={1.08} anchorX="center">
          {open.hint}
        </Text>
      )}
      {!summaryStage && !early && !discoveryStage && draft.reveal && open && (
        <Text position={[0, -0.48, 0.01]} font={FONT} fontSize={0.024} color="#e2e8f0" maxWidth={1.08} anchorX="center">
          {canonicalFormula(open)}
        </Text>
      )}
      {!summaryStage && !early && !discoveryStage && draft.feedback && (
        <Text position={[0, 0.42, 0.01]} font={FONT} fontSize={0.024} color={draft.feedback.ok ? '#86efac' : '#fda4af'} maxWidth={1.08} anchorX="center">
          {draft.feedback.message}
        </Text>
      )}
      {!summaryStage && !early && !discoveryStage && open && progress.solved[open.id] && (
        <Text position={[0, 0.2, 0.01]} font={FONT} fontSize={0.03} color="#86efac" maxWidth={1.08} anchorX="center">
          {`${equationCursorLabel(open)} jest ułożone.`}
        </Text>
      )}
      {!summaryStage && !early && !discoveryStage && <Tile position={[0, -0.72, 0]} w={0.7} h={0.06} label="Wyzeruj postęp" onClick={resetBuilder} />}
    </group>
  )
}
