import { Text } from '@react-three/drei'
import { type ThreeEvent, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DoubleSide, Group, Quaternion, Vector3 } from 'three'
import { ANIA_DISCLAIMER, ANIA_ENABLED, ANIA_PAUSED } from '../assistant/aniaCopy'
import { useAniaControls } from '../assistant/AniaDock'
import { AUTHOR } from '../content/credits'
import { getModule, PATHS } from '../curriculum'
import { PERMUTATIONS } from '../curriculum/permutations'
import { cross, fmt, length, scalarTriple, sub } from '../lib/vec'
import { useSession } from '../store/session'
import { DragPlane } from './dragPlane'
import { FONT } from './font'
import {
  HUD_BODY_FONT,
  HUD_GOAL_FONT,
  HUD_HINT_FONT,
  HUD_INNER,
  HUD_KICKER_FONT,
  HUD_META_FONT,
  HUD_TITLE_FONT,
  VERDICT_BADGE_FONT,
  layoutHud,
  verdictBadgeCenter,
} from './hudLayout'
import { toVec3, yawTowardXZ } from './math3'
import { nudgeLambda } from './lambdaStep'
import { DEFAULT_HUD_POS, DEFAULT_HUD_SCALE, HUD_PANEL_H, HUD_PANEL_W } from './vrEnv'
import { AxisGlyphs } from './AxisGlyphs'
import { hasAxisSubscript } from './subIndex'
import { useCalibration } from './calibrationStore'
import { exitVR } from './xr'
import { buildJumpGroups } from '../ui/jumpGroups.ts'
import { tripleCard } from '../lib/tripleCard'
import { dalejEnabled, equationCard, formulaNote, goalLine, lessonText } from '../ui/lessonCard'

const PANEL_W = HUD_PANEL_W
const PANEL_H = HUD_PANEL_H
const INNER = HUD_INNER
const _camWorld = new Vector3()
const _camLocal = new Vector3()
const _toQ = new Quaternion()
const _yAxis = new Vector3(0, 1, 0)

function useHudDrag() {
  const hudPos = useSession((s) => s.hudPos)
  const setHudPos = useSession((s) => s.setHudPos)
  const setDragging = useSession((s) => s.setDragging)
  const group = useRef<Group>(null)
  const plane = useMemo(() => new DragPlane(), [])
  const offset = useRef(new Vector3())
  const drag = useRef(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (!group.current || drag.current) return
    group.current.position.set(hudPos[0], hudPos[1], hudPos[2])
  }, [hudPos])

  useFrame(({ camera }) => {
    const g = group.current
    const parent = g?.parent
    if (!g || !parent) return
    camera.getWorldPosition(_camWorld)
    if (!Number.isFinite(_camWorld.x) || !Number.isFinite(_camWorld.z)) return
    _camLocal.copy(_camWorld)
    parent.worldToLocal(_camLocal)
    const yaw = yawTowardXZ(g.position.x, g.position.z, _camLocal.x, _camLocal.z)
    if (yaw == null) return
    _toQ.setFromAxisAngle(_yAxis, yaw)
    g.quaternion.slerp(_toQ, drag.current ? 0.06 : 0.1)
  })

  function applyHit(world: [number, number, number]) {
    const g = group.current
    if (!g?.parent) return
    const local = g.parent.worldToLocal(new Vector3(world[0], world[1], world[2]))
    local.add(offset.current)
    local.x = Math.max(-1.85, Math.min(1.85, local.x))
    local.y = Math.max(0.5, Math.min(2.25, local.y))
    local.z = Math.max(-2.9, Math.min(-0.65, local.z))
    g.position.copy(local)
  }

  function stop(e?: ThreeEvent<PointerEvent>) {
    if (!drag.current) return
    if (e) {
      try {
        e.object.releasePointerCapture(e.pointerId)
      } catch {
        /* already released */
      }
    }
    drag.current = false
    setHeld(false)
    setDragging(false)
    if (group.current) setHudPos(toVec3(group.current.position))
  }

  const handlers = {
    onPointerDown: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation()
      e.object.setPointerCapture(e.pointerId)
      const g = group.current
      if (!g?.parent) return
      if (e.ray) plane.capture(e.ray, 3, [e.point.x, e.point.y, e.point.z])
      const hit = g.parent.worldToLocal(e.point.clone())
      offset.current.copy(g.position).sub(hit)
      drag.current = true
      setHeld(true)
      setDragging(true)
    },
    onPointerMove: (e: ThreeEvent<PointerEvent>) => {
      if (!drag.current) return
      e.stopPropagation()
      const w = e.ray ? plane.intersect(e.ray) : null
      if (w) applyHit(w)
    },
    onPointerUp: (e: ThreeEvent<PointerEvent>) => stop(e),
    onPointerCancel: (e: ThreeEvent<PointerEvent>) => stop(e),
    onLostPointerCapture: () => stop(),
  }

  return { group, held, handlers }
}

export function XrHud() {
  const { group, held, handlers } = useHudDrag()
  const hudReset = useSession((s) => s.resetHudPos)
  const gotoStep = useSession((s) => s.gotoStep)
  const exerciseStarts = useSession((s) => s.exerciseStarts)
  const verdict = useSession((s) => s.verdict)
  const [listOpen, setListOpen] = useState(false)
  const path = useSession((s) => s.path)
  const setPath = useSession((s) => s.setPath)
  const moduleId = useSession((s) => s.moduleId)
  const track = useSession((s) => s.track)
  const stepIndex = useSession((s) => s.stepIndex)
  const steps = useSession((s) => s.steps)
  const next = useSession((s) => s.next)
  const prev = useSession((s) => s.prev)
  const chooseMenu = useSession((s) => s.chooseMenu)
  const muted = useSession((s) => s.muted)
  const setMuted = useSession((s) => s.setMuted)
  const volume = useSession((s) => s.volume)
  const setVolume = useSession((s) => s.setVolume)
  const feedback = useSession((s) => s.feedback)
  const lambda = useSession((s) => s.lambda)
  const angleDeg = useSession((s) => s.angleDeg)
  const setLambda = useSession((s) => s.setLambda)
  const setAngle = useSession((s) => s.setAngle)
  const matrixNormalized = useSession((s) => s.matrixNormalized)
  const setMatrixNormalized = useSession((s) => s.setMatrixNormalized)
  const answerQuiz = useSession((s) => s.answerQuiz)
  const reset = useSession((s) => s.resetStepRuntime)
  const touched = useSession((s) => s.touched)
  const poses = useSession((s) => s.poses)
  const antisymOn = useSession((s) => s.antisymOn)
  const setAntisymOn = useSession((s) => s.setAntisymOn)
  const swapCross = useSession((s) => s.swapCross)
  const setSwapCross = useSession((s) => s.setSwapCross)
  const permutation = useSession((s) => s.permutation)
  const tryPermutation = useSession((s) => s.tryPermutation)
  const areaPhase = useSession((s) => s.areaPhase)
  const touch = useSession((s) => s.touch)
  const skipExamQuestion = useSession((s) => s.skipExamQuestion)
  const step = steps[stepIndex]
  const ania = useAniaControls()
  const calibration = useCalibration((s) => s.state)
  if (!step) return null

  const text = lessonText(step.narration[path], formulaNote(step))
  const isMenu = step.goal.type === 'menu'
  const current = stepIndex + 1
  const total = steps.length
  const last = current === total
  const jumpGroups = buildJumpGroups(steps, track, exerciseStarts)
  const jumpRows =
    track === 'practice'
      ? (jumpGroups[0]?.items ?? [])
      : jumpGroups.map((g) => ({
          index: g.items[0].index,
          id: g.items[0].id,
          label: g.title,
        }))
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
    va && vb && !hideReadouts ? cross(sub(va.to, va.from), sub(vb.to, vb.from)) : null
  const liveTriple =
    va && vb && vc && !hideReadouts
      ? scalarTriple(sub(va.to, va.from), sub(vb.to, vb.from), sub(vc.to, vc.from))
      : null
  const liveLen =
    !hideReadouts && step.goal.type === 'length' && poses[step.goal.objectId]
      ? length(sub(poses[step.goal.objectId].to, poses[step.goal.objectId].from))
      : null
  const practiceLabel =
    track === 'exam'
      ? path === 'A'
        ? 'łagodny'
        : path === 'B'
          ? 'standard'
          : 'wymagający'
      : track === 'practice'
        ? 'ćwiczenia'
        : path === 'A'
          ? 'młodzież'
          : path === 'B'
            ? 'student'
            : 'student+'
  const mod = getModule(moduleId)
  const showFormulas = path !== 'A'
  const tripleText = step.scene.tripleReadout ? tripleCard(poses, step.scene.tripleReadout, permutation) : null
  const hideDynamicsFormulas = Boolean(step.scene.dynamicsLab && (step.scene.dynamicsLab.stage ?? 0) < 8 && step.section !== 'Ćwiczenia')
  const equationText = hideDynamicsFormulas ? null : tripleText ?? equationCard(step, showFormulas, [
    liveLen != null ? `|v| = ${fmt(liveLen, 2)}` : '',
    liveDot != null ? `a · b = ${fmt(liveDot, 2)}` : '',
    liveCross && (moduleId === 4 || moduleId === 5)
      ? `${swapCross ? 'b×a' : 'a×b'} = (${fmt(swapCross ? -liveCross[0] : liveCross[0], 1)}, ${fmt(swapCross ? -liveCross[1] : liveCross[1], 1)}, ${fmt(swapCross ? -liveCross[2] : liveCross[2], 1)})`
      : '',
    liveTriple != null && moduleId === 5 ? `S = ${fmt(liveTriple, 2)}` : '',
    liveTriple != null && moduleId === 5 ? `V = |${fmt(liveTriple, 2)}|` : '',
  ])
  const canNext = dalejEnabled(step.goal, verdict === 'ok')
  const antisymLabel = path === 'A' ? 'Lustro kratki' : path === 'B' ? 'Różnica tabel' : 'Antysymetria'
  const normalizeLabel = path === 'A' ? 'Wyrównaj kolory' : 'Normalizacja'

  const equationLines = equationText ? equationText.split('\n').length : 0
  const layout = layoutHud({
    exam: track === 'exam',
    textLen: text.length,
    equationLines,
    feedback: Boolean(feedback),
    chips: Boolean(step.scene.chips?.length),
    quiz: step.goal.type === 'quiz',
    menu: isMenu,
    lambda: Boolean(step.scene.lambdaControl),
    angle: Boolean(step.scene.angleControl),
    toggles: Boolean(
      step.scene.antisymToggle || step.scene.swapCrossToggle || (step.scene.normalizeToggle && step.scene.matrix),
    ),
    perm: Boolean(step.scene.permutationBoard),
  })
  const headerY = layout.header.y
  const pathY = layout.path?.y ?? null
  const narrH = layout.narr.h
  const narrY = layout.narr.y
  const formulaY = layout.formula?.y ?? null
  const feedbackY = layout.feedback?.y ?? null
  const chipsY = layout.chips?.y ?? null
  const quizY = layout.quiz?.y ?? null
  const menuY = layout.menu?.y ?? null
  const lambdaY = layout.lambda?.y ?? null
  const angleY = layout.angle?.y ?? null
  const togY = layout.toggles?.y ?? null
  const permY = layout.perm?.y ?? null
  const goalY = layout.goal.y
  const goalH = layout.goal.h
  const navY = layout.nav.y
  const exitY = layout.exit.y
  const badge = verdictBadgeCenter(goalY)
  const goalLineText = goalLine(step, areaPhase)

  return (
    <group ref={group} position={DEFAULT_HUD_POS} scale={DEFAULT_HUD_SCALE}>
      {held && (
        <mesh renderOrder={-10} {...handlers}>
          <sphereGeometry args={[80, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
        </mesh>
      )}
      <mesh position={[0, PANEL_H / 2 + 0.07, 0.03]} {...handlers}>
        <boxGeometry args={[0.62, 0.1, 0.07]} />
        <meshBasicMaterial color={held ? '#67e8f9' : '#155e75'} toneMapped={false} />
      </mesh>
      <HudText position={[0, PANEL_H / 2 + 0.18, 0.08]} fontSize={HUD_META_FONT} color="#f8fafc" maxWidth={PANEL_W}>
        {`Autor: ${AUTHOR}`}
      </HudText>
      <HudText position={[0, PANEL_H / 2 + 0.07, 0.08]} fontSize={HUD_KICKER_FONT} color="#ecfeff">
        przesuń panel
      </HudText>
      <mesh position={[0, 0, -0.035]} renderOrder={-1} {...handlers}>
        <boxGeometry args={[PANEL_W, PANEL_H, 0.05]} />
        <meshBasicMaterial color="#0b1220" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.062]}>
        <boxGeometry args={[PANEL_W + 0.04, PANEL_H + 0.04, 0.02]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>

      <HudText position={[0, headerY + 0.028, 0.01]} fontSize={HUD_META_FONT} color="#67e8f9">
        {`${track === 'exam' ? 'Egzamin' : mod.subtitle} · ${practiceLabel} · ${current}/${total}`}
      </HudText>
      <HudText position={[0, headerY - 0.028, 0.01]} fontSize={HUD_TITLE_FONT} color="#f8fafc">
        {step.title}
      </HudText>

      <group position={[0, goalY, 0.02]}>
        <mesh position={[0, 0, -0.012]}>
          <planeGeometry args={[INNER + 0.02, goalH + 0.012]} />
          <meshBasicMaterial color="#67e8f9" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.008]}>
          <planeGeometry args={[INNER, goalH]} />
          <meshBasicMaterial color="#083344" toneMapped={false} />
        </mesh>
        <HudText
          position={[-INNER / 2 + 0.04, goalH / 2 - 0.028, 0.01]}
          fontSize={HUD_KICKER_FONT}
          color="#a5f3fc"
          anchorX="left"
          anchorY="top"
          maxWidth={INNER - 0.16}
        >
          Cel kroku
        </HudText>
        <HudText
          position={[-INNER / 2 + 0.04, goalH / 2 - 0.062, 0.01]}
          fontSize={HUD_GOAL_FONT}
          color="#ffffff"
          anchorX="left"
          anchorY="top"
          maxWidth={INNER - 0.16}
          lineHeight={1.15}
        >
          {goalLineText}
        </HudText>
        {verdict && (
          <group position={[badge.x, 0, 0.02]}>
            <mesh>
              <circleGeometry args={[badge.r, 24]} />
              <meshBasicMaterial color={verdict === 'ok' ? '#4ade80' : '#fb7185'} toneMapped={false} />
            </mesh>
            <HudText position={[0, 0, 0.01]} fontSize={VERDICT_BADGE_FONT} color={verdict === 'ok' ? '#052e16' : '#fff1f2'}>
              {verdict === 'ok' ? '✓' : '✕'}
            </HudText>
          </group>
        )}
      </group>

      {pathY != null && (
      <group position={[0, pathY, 0.02]}>
        {PATHS.map((p, i) => (
          <XrBtn
            key={p.id}
            position={[(i - 1) * 0.38, 0, 0]}
            w={0.34}
            h={0.1}
            label={p.id === 'A' ? 'A młodzież' : p.id === 'B' ? 'B student' : 'C student+'}
            active={path === p.id}
            onClick={() => setPath(p.id)}
          />
        ))}
      </group>
      )}

      <HudText
        position={[-INNER / 2, narrY + narrH / 2 - 0.02, 0.01]}
        fontSize={HUD_BODY_FONT}
        color="#f8fafc"
        anchorX="left"
        anchorY="top"
        maxWidth={INNER}
      >
        {text || '—'}
      </HudText>

      {formulaY != null && equationText && (
        <group position={[0, formulaY, 0]}>
          <mesh position={[0, 0, -0.008]}>
            <planeGeometry args={[INNER, Math.min(0.32, 0.05 + equationLines * 0.036)]} />
            <meshBasicMaterial color="#082f49" transparent opacity={0.92} />
          </mesh>
          <HudText position={[0, 0, 0.01]} fontSize={HUD_META_FONT} color="#e0f2fe" maxWidth={INNER - 0.06}>
            {equationText}
          </HudText>
        </group>
      )}

      {feedbackY != null && feedback && (
        <HudText position={[0, feedbackY, 0.01]} fontSize={HUD_META_FONT} color="#ffe4e6" maxWidth={INNER}>
          {feedback}
        </HudText>
      )}

      {chipsY != null && step.scene.chips && (
        <group position={[0, chipsY, 0.02]}>
          {step.scene.chips.map((chip, i) => {
            const n = step.scene.chips!.length
            const x = (i - (n - 1) / 2) * Math.min(0.36, INNER / Math.max(n, 1))
            return (
              <XrBtn
                key={chip.id}
                position={[x, 0, 0]}
                w={0.32}
                h={0.1}
                label={chip.label}
                active={touched.includes(chip.id)}
                onClick={() => touch(chip.id)}
              />
            )
          })}
        </group>
      )}

      {quizY != null && step.goal.type === 'quiz' && (
        <group position={[0, quizY, 0.02]}>
          {step.goal.options.map((opt, i) => {
            const col = i % 2
            const row = Math.floor(i / 2)
            const rows = Math.ceil(step.goal.type === 'quiz' ? step.goal.options.length / 2 : 1)
            return (
              <XrBtn
                key={opt}
                position={[col === 0 ? -0.28 : 0.28, (rows - 1) * 0.06 - row * 0.12, 0]}
                w={0.52}
                h={0.1}
                label={opt}
                onClick={() => answerQuiz(i)}
              />
            )
          })}
        </group>
      )}

      {menuY != null && isMenu && step.goal.type === 'menu' && (
        <group position={[0, menuY, 0.02]}>
          {step.goal.actions.map((item, i) => {
            const n = step.goal.type === 'menu' ? step.goal.actions.length : 0
            const x = (i - (n - 1) / 2) * 0.38
            return (
              <XrBtn
                key={item.action}
                position={[x, 0, 0]}
                w={0.34}
                h={0.11}
                label={item.label}
                active={item.action === 'next'}
                onClick={() => chooseMenu(item.action)}
              />
            )
          })}
        </group>
      )}

      {lambdaY != null && (
        <group position={[0, lambdaY, 0.02]}>
          <HudText position={[-0.46, 0, 0.01]} fontSize={HUD_META_FONT} color="#e2e8f0">
            {`λ = ${fmt(lambda, 2)}`}
          </HudText>
          <XrBtn position={[-0.1, 0, 0]} w={0.2} h={0.1} label="−0.5" onClick={() => setLambda(nudgeLambda(lambda, -1, true))} />
          <XrBtn position={[0.1, 0, 0]} w={0.14} h={0.1} label="−" onClick={() => setLambda(nudgeLambda(lambda, -1))} />
          <XrBtn position={[0.26, 0, 0]} w={0.14} h={0.1} label="+" onClick={() => setLambda(nudgeLambda(lambda, 1))} />
          <XrBtn position={[0.46, 0, 0]} w={0.2} h={0.1} label="+0.5" onClick={() => setLambda(nudgeLambda(lambda, 1, true))} />
        </group>
      )}

      {angleY != null && (
        <group position={[0, angleY, 0.02]}>
          <HudText position={[-0.42, 0, 0.01]} fontSize={HUD_BODY_FONT} color="#f8fafc">
            {`α = ${fmt(angleDeg, 0)}°`}
          </HudText>
          <XrBtn position={[0.12, 0, 0]} w={0.16} h={0.1} label="−" onClick={() => setAngle(angleDeg - 5)} />
          <XrBtn position={[0.32, 0, 0]} w={0.16} h={0.1} label="+" onClick={() => setAngle(angleDeg + 5)} />
        </group>
      )}

      {togY != null && (
        <group position={[0, togY, 0.02]}>
          {step.scene.antisymToggle && (
            <XrBtn
              position={[-0.38, 0, 0]}
              w={0.36}
              h={0.1}
              label={antisymLabel}
              active={antisymOn}
              onClick={() => setAntisymOn(!antisymOn)}
            />
          )}
          {step.scene.swapCrossToggle && (
            <XrBtn
              position={[0, 0, 0]}
              w={0.32}
              h={0.1}
              label="a×b ↔ b×a"
              active={swapCross}
              onClick={() => setSwapCross(!swapCross)}
            />
          )}
          {step.scene.normalizeToggle && step.scene.matrix && (
            <XrBtn
              position={[0.38, 0, 0]}
              w={0.36}
              h={0.1}
              label={normalizeLabel}
              active={matrixNormalized}
              onClick={() => setMatrixNormalized(!matrixNormalized)}
            />
          )}
        </group>
      )}

      {permY != null && (
        <group position={[0, permY, 0.02]}>
          {PERMUTATIONS.map((p, i) => {
            const col = i % 2
            const row = Math.floor(i / 2)
            return (
              <XrBtn
                key={p.id}
                position={[col === 0 ? -0.28 : 0.28, 0.1 - row * 0.11, 0]}
                w={0.52}
                h={0.1}
                label={`${p.even ? '+' : '−'} ${p.label}`}
                active={permutation === p.id}
                onClick={() => tryPermutation(p.id)}
              />
            )
          })}
        </group>
      )}

      <group position={[0, navY, 0.02]}>
        {track === 'exam' ? (
          <>
            <XrBtn position={[-0.36, 0, 0]} w={0.3} h={0.11} label="Reset" onClick={reset} />
            <XrBtn position={[0.02, 0, 0]} w={0.34} h={0.11} label="Pomiń" onClick={skipExamQuestion} />
            {!isMenu && (
              <XrBtn
                position={[0.4, 0, 0]}
                w={0.34}
                h={0.11}
                label={last ? 'Zakończ' : 'Dalej'}
                active={canNext}
                disabled={!canNext}
                onClick={next}
              />
            )}
          </>
        ) : (
          <>
            <XrBtn position={[-0.4, 0, 0]} w={0.28} h={0.11} label="Wstecz" onClick={prev} />
            <XrBtn position={[-0.08, 0, 0]} w={0.28} h={0.11} label="Reset" onClick={reset} />
            {!isMenu && (
              <XrBtn
                position={[0.32, 0, 0]}
                w={0.36}
                h={0.11}
                label={last ? 'Zakończ' : 'Dalej'}
                active={canNext}
                disabled={!canNext}
                onClick={next}
              />
            )}
          </>
        )}
      </group>

      <group position={[0, exitY, 0.02]}>
        <XrBtn position={[-0.5, 0, 0]} w={0.16} h={0.11} label="−" onClick={() => setVolume(volume - 0.1)} />
        <HudText position={[-0.28, 0, 0.02]} fontSize={HUD_HINT_FONT} color="#ecfeff">
          {`${Math.round(volume * 100)}%`}
        </HudText>
        <XrBtn position={[-0.08, 0, 0]} w={0.16} h={0.11} label="+" onClick={() => setVolume(volume + 0.1)} />
        <XrBtn position={[0.16, 0, 0]} w={0.28} h={0.11} label={muted || volume === 0 ? 'Głos' : 'Cisza'} onClick={() => setMuted(!(muted || volume === 0))} />
        <XrBtn position={[0.46, 0, 0]} w={0.28} h={0.11} label="Wyjdź" onClick={() => exitVR()} />
      </group>
      <HudText position={[0, -PANEL_H / 2 + 0.055, 0.01]} fontSize={HUD_HINT_FONT} color="#cbd5e1" maxWidth={INNER}>
        {calibration.phase === 'idle'
          ? 'Górna krawędź: przesuń panel · drążki: orbit wokół O · X: kalibracja'
          : (calibration.warning ?? calibration.message)}
      </HudText>
      {track !== 'exam' && (
      <group position={[-0.52, PANEL_H / 2 + 0.07, 0.04]}>
        <XrBtn position={[0, 0, 0]} w={0.2} h={0.09} label="lista" active={listOpen} onClick={() => setListOpen((v) => !v)} />
      </group>
      )}
      <group position={[0.52, PANEL_H / 2 + 0.07, 0.04]}>
        <XrBtn position={[0, 0, 0]} w={0.2} h={0.09} label="reset" onClick={() => hudReset()} />
      </group>
      <group position={[0, PANEL_H / 2 + 0.2, 0.05]}>
        <XrBtn
          position={[0, 0, 0]}
          w={0.5}
          h={0.09}
          label={ANIA_ENABLED ? ania.vrLabel : 'Ania'}
          active={ANIA_ENABLED && (ania.phase === 'listening' || ania.phase === 'speaking')}
          disabled={!ANIA_ENABLED || ania.phase === 'connecting'}
          onClick={ania.toggle}
        />
      </group>
      <HudText position={[0, PANEL_H / 2 + 0.3, 0.05]} fontSize={0.02} color="#e2e8f0" maxWidth={1.15}>
        {ANIA_ENABLED ? (ania.message ?? ania.status ?? ANIA_DISCLAIMER) : ANIA_PAUSED}
      </HudText>
      {listOpen && track !== 'exam' && (
        <group position={[PANEL_W / 2 + 0.58, 0, 0.06]}>
          <mesh position={[0, 0, -0.03]}>
            <boxGeometry args={[1.02, PANEL_H, 0.04]} />
            <meshBasicMaterial color="#0b1220" toneMapped={false} />
          </mesh>
          <HudText position={[0, PANEL_H / 2 - 0.08, 0.01]} fontSize={HUD_META_FONT} color="#67e8f9">
            {track === 'practice' ? 'Ćwiczenia' : 'Rozdziały'}
          </HudText>
          {jumpRows.map((item, i) => (
            <XrBtn
              key={`${item.id}-${item.index}`}
              position={[0, PANEL_H / 2 - 0.22 - i * 0.13, 0]}
              w={0.92}
              h={0.11}
              label={item.label}
              active={item.index === stepIndex}
              onClick={() => {
                gotoStep(item.index)
                setListOpen(false)
              }}
            />
          ))}
        </group>
      )}
    </group>
  )
}

function HudText({
  position,
  children,
  fontSize,
  color,
  maxWidth,
  anchorX = 'center',
  anchorY = 'middle',
  lineHeight,
}: {
  position: [number, number, number]
  children: string
  fontSize: number
  color: string
  maxWidth?: number
  anchorX?: 'left' | 'center' | 'right'
  anchorY?: 'top' | 'middle' | 'bottom'
  lineHeight?: number
}) {
  if (hasAxisSubscript(children)) {
    return (
      <AxisGlyphs
        text={children}
        fontSize={fontSize}
        color={color}
        position={position}
        maxWidth={maxWidth}
        anchorX={anchorX}
        anchorY={anchorY}
      />
    )
  }
  return (
    <Text
      position={position}
      font={FONT}
      fontSize={fontSize}
      color={color}
      anchorX={anchorX}
      anchorY={anchorY}
      maxWidth={maxWidth}
      lineHeight={lineHeight}
      overflowWrap="break-word"
      whiteSpace="normal"
      outlineWidth={fontSize * 0.07}
      outlineColor="#07090f"
    >
      {children}
    </Text>
  )
}

function XrBtn({
  position,
  w,
  h,
  label,
  onClick,
  active = false,
  disabled = false,
}: {
  position: [number, number, number]
  w: number
  h: number
  label: string
  onClick: () => void
  active?: boolean
  disabled?: boolean
}) {
  const [hov, setHov] = useState(false)
  const color = disabled ? '#1e293b' : active ? '#0e7490' : hov ? '#1e4976' : '#1e293b'
  const rim = disabled ? '#334155' : active ? '#67e8f9' : '#94a3b8'
  return (
    <group position={position}>
      <mesh position={[0, 0, -0.008]}>
        <boxGeometry args={[w + 0.014, h + 0.014, 0.02]} />
        <meshBasicMaterial color={rim} toneMapped={false} />
      </mesh>
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          if (disabled) return
          onClick()
        }}
        onPointerDown={(e) => e.stopPropagation()}
        pointerEventsType={{ deny: 'grab' }}
        onPointerOver={() => setHov(true)}
        onPointerOut={() => setHov(false)}
      >
        <boxGeometry args={[w, h, 0.035]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {hasAxisSubscript(label) ? (
        <AxisGlyphs
          text={label}
          fontSize={Math.min(0.038, w / Math.max(label.length * 0.55, 4))}
          color={disabled ? '#cbd5e1' : '#ffffff'}
          position={[0, 0, 0.02]}
          maxWidth={w - 0.04}
        />
      ) : (
        <Text
          position={[0, 0, 0.02]}
          font={FONT}
          fontSize={Math.min(0.038, w / Math.max(label.length * 0.55, 4))}
          color={disabled ? '#cbd5e1' : '#ffffff'}
          anchorX="center"
          anchorY="middle"
          maxWidth={w - 0.04}
          overflowWrap="break-word"
          outlineWidth={0.0016}
          outlineColor="#07090f"
        >
          {label}
        </Text>
      )}
    </group>
  )
}
