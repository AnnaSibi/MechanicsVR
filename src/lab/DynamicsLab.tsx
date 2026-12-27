// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import {
  CanvasTexture,
  DoubleSide,
  Group,
  Quaternion,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
} from 'three'
import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import { BODY_ACCELERATIONS, BODY_FORCES } from './dynamicsCatalog'
import { constraintById, type ConstraintAnchor } from './dynamicsConstraints'
import { disk2NormalApplication, disk2NormalDirection } from './dynamicsFbd'
import { fbdBoardVisible, identifiedOnBody } from './dynamicsForces'
import { THREAD_STRIPE_PERIOD, threadPatternShift } from './dynamicsKinematics'
import {
  block1Size,
  computeDynamicsLayout,
  fbdBoardOrigin,
  layoutBounds,
  massSize,
  pairRelated,
  relatedTo,
  type DynamicsLayout,
  type Vec3,
} from './dynamicsLayout'
import { DynamicsXrBuilder } from './DynamicsXrBuilder'
import { equationById } from './dynamicsEquationBuilder'
import { constraintHighlightPair, isolatedElement, useDynamics } from './dynamicsStore'
import { useXrImmersed } from './xr'
import { PHONE_EYE, PHONE_TARGET } from './phoneWindowMath'
import { WorldLabel } from './WorldLabel'

const BODY_COLOR = ['#f6c453', '#7dd3fc', '#c4b5fd', '#86efac', '#fda4af', '#fdba74', '#67e8f9', '#f9a8d4', '#a5b4fc']

function constraintByIdFromPair(pair: [number, number | 'ceiling' | 'ground']): number | undefined {
  if (pair[1] === 'ground' || (pair[0] === 1 && pair[1] === 2) || (pair[0] === 2 && pair[1] === 1)) return 1
  if (pair[1] === 'ceiling' || (pair[0] === 9 && pair[1] === 9)) return 9
  const key = [pair[0], pair[1]].sort().join('-')
  const threads: Record<string, number> = {
    '2-3': 2,
    '3-4': 3,
    '4-5': 4,
    '4-6': 5,
    '6-7': 6,
    '7-8': 7,
    '7-9': 8,
  }
  return threads[key]
}

function tone(color: string, dimmed: boolean, selected: boolean) {
  return {
    color: dimmed ? '#64748b' : color,
    transparent: true,
    opacity: dimmed ? 0.25 : 1,
    emissive: selected ? color : '#000000',
    emissiveIntensity: selected ? 0.55 : 0,
    roughness: 0.42,
  }
}

function RotationMarks({ radius, dimmed, faceZ }: { radius: number; dimmed: boolean; faceZ: number }) {
  const spoke = dimmed ? '#1e293b' : '#0f172a'
  const mark = dimmed ? '#64748b' : '#f97316'
  return (
    <group>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]} position={[0, 0, faceZ]}>
          <boxGeometry args={[radius * 1.72, 0.028, 0.016]} />
          <meshStandardMaterial color={spoke} transparent opacity={dimmed ? 0.18 : 0.95} />
        </mesh>
      ))}
      <mesh position={[radius * 0.62, 0, faceZ + 0.012]}>
        <sphereGeometry args={[Math.max(0.026, radius * 0.12), 10, 10]} />
        <meshStandardMaterial color={mark} emissive={mark} emissiveIntensity={dimmed ? 0 : 0.55} />
      </mesh>
    </group>
  )
}

function Pulley({
  radius, inner, color, angle, dimmed, selected, zInner, onPick,
}: {
  radius: number
  inner: number
  color: string
  angle: number
  dimmed: boolean
  selected: boolean
  zInner: number
  onPick: () => void
}) {
  const group = useRef<Group | null>(null)
  useFrame(() => {
    if (group.current) group.current.rotation.z = angle
  })
  const outer = tone(color, dimmed, selected)
  const hub = tone('#e2e8f0', dimmed, selected)
  return (
    <group ref={group} rotation={[0, 0, angle]} onClick={(e) => { e.stopPropagation(); onPick() }}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius, radius, 0.055, 32]} />
        <meshStandardMaterial {...outer} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, zInner]}>
        <cylinderGeometry args={[inner, inner, 0.07, 28]} />
        <meshStandardMaterial {...hub} />
      </mesh>
      <RotationMarks radius={radius} dimmed={dimmed} faceZ={0.036} />
    </group>
  )
}

function makeStripeTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 8
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#f8fafc'
    ctx.fillRect(0, 0, 8, 32)
    ctx.fillStyle = '#f97316'
    ctx.fillRect(0, 32, 8, 32)
  }
  const texture = new CanvasTexture(canvas)
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.colorSpace = SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function Thread({
  from, to, shift, dimmed, lit, label,
}: {
  from: Vec3
  to: Vec3
  shift: number
  dimmed: boolean
  lit: boolean
  label: string
}) {
  const texture = useMemo(() => makeStripeTexture(), [])
  const a = useMemo(() => new Vector3(...from), [from])
  const b = useMemo(() => new Vector3(...to), [to])
  const mid = useMemo(() => a.clone().add(b).multiplyScalar(0.5), [a, b])
  const len = a.distanceTo(b)
  const quat = useMemo(() => {
    const direction = b.clone().sub(a).normalize()
    return new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction)
  }, [a, b])
  useLayoutEffect(() => () => texture.dispose(), [texture])
  useFrame(() => {
    texture.repeat.set(1, Math.max(0.35, len / THREAD_STRIPE_PERIOD))
    texture.offset.y = -shift / THREAD_STRIPE_PERIOD
    texture.needsUpdate = true
  })
  const radius = lit ? 0.018 : 0.013
  return (
    <group>
      <mesh position={mid.toArray()} quaternion={quat}>
        <cylinderGeometry args={[radius, radius, Math.max(len, 0.02), 10]} />
        <meshStandardMaterial
          map={texture}
          color={dimmed ? '#64748b' : '#ffffff'}
          emissive={lit ? '#fb923c' : '#000000'}
          emissiveIntensity={lit ? 0.28 : 0}
          transparent
          opacity={dimmed ? 0.28 : 1}
        />
      </mesh>
      <WorldLabel position={[mid.x + (label === 'S3' ? -0.28 : 0.12), mid.y + (label === 'S3' ? 0.2 : 0.12), mid.z + 0.1]} fontSize={0.09} color={dimmed ? '#64748b' : '#fde68a'}>
        {label}
      </WorldLabel>
    </group>
  )
}

function ArrowCone({ from, dir, color, active }: { from: Vec3; dir: Vec3; color: string; active: boolean }) {
  const len = Math.hypot(dir[0], dir[1], dir[2]) || 1
  const shaft = Math.max(0.08, len - 0.09)
  const quat = useMemo(() => {
    const direction = new Vector3(dir[0], dir[1], dir[2]).normalize()
    return new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction)
  }, [dir])
  const mid: Vec3 = [from[0] + dir[0] * (shaft / (2 * len)), from[1] + dir[1] * (shaft / (2 * len)), from[2] + dir[2] * (shaft / (2 * len))]
  const tip: Vec3 = [from[0] + dir[0] * ((shaft + 0.045) / len), from[1] + dir[1] * ((shaft + 0.045) / len), from[2] + dir[2] * ((shaft + 0.045) / len)]
  return (
    <group>
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[0.012, 0.012, shaft, 8]} />
        <meshStandardMaterial color={color} emissive={active ? color : '#000'} emissiveIntensity={active ? 0.45 : 0} />
      </mesh>
      <mesh position={tip} quaternion={quat}>
        <coneGeometry args={[0.038, 0.09, 12]} />
        <meshStandardMaterial color={color} emissive={active ? color : '#000'} emissiveIntensity={active ? 0.7 : 0} />
      </mesh>
    </group>
  )
}

export function DynamicsLab({ spec }: { spec: NonNullable<SceneSpec['dynamicsLab']> }) {
  const params = useDynamics((s) => s.params)
  const selected = useDynamics((s) => s.selected)
  const selectionPinned = useDynamics((s) => s.selectionPinned)
  const highlight = useDynamics((s) => s.highlight)
  const fbdOk = useDynamics((s) => s.fbdOk)
  const identifiedForces = useDynamics((s) => s.identifiedForces)
  const setSelected = useDynamics((s) => s.setSelected)
  const resetSelection = useDynamics((s) => s.resetSelection)
  const beginEquationStage = useDynamics((s) => s.beginEquationStage)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const travel = useDynamics((s) => s.s)
  const tickMotion = useDynamics((s) => s.tickMotion)
  const constraintPicks = useDynamics((s) => s.constraintPicks)
  const lastDiscoveredId = useDynamics((s) => s.lastDiscoveredId)
  const discoveredConstraints = useDynamics((s) => s.discoveredConstraints)
  const pickConstraintAnchor = useDynamics((s) => s.pickConstraintAnchor)
  const immersed = useXrImmersed()
  const touch = useSession((s) => s.touch)
  const isolate = isolatedElement(selected, selectionPinned, spec.focus)
  const activeEquationId = useDynamics((s) => s.activeEquationId)
  const activeEquation = equationById(activeEquationId)
  const stage = spec.stage ?? (spec.mode === 'fbd' ? 1 : spec.mode === 'accel' ? 2 : spec.mode === 'summary' ? 8 : 4)
  const discoveryPair = stage === 6 ? constraintHighlightPair(constraintPicks, lastDiscoveredId, discoveredConstraints) : null
  const discovered = constraintById(lastDiscoveredId)
  const equationPair =
    stage === 7
      ? isolate != null && activeEquation?.pair
        ? activeEquation.pair
        : null
      : stage === 6
        ? discoveryPair
        : spec.pair
          ? ([spec.pair[0], spec.ceiling ? 'ceiling' : spec.pair[1]] as [number, number | 'ceiling'])
          : null
  const pair = equationPair
  const sceneIsolate = stage === 6 ? null : isolate
  const activeThread =
    stage === 7 && isolate != null
      ? activeEquation?.thread
      : stage === 6
        ? discovered?.thread ?? (discoveryPair ? constraintByIdFromPair(discoveryPair) : undefined)
        : undefined
  const dimBody = (id: number) => {
    if (pair) return !pairRelated(pair, [id])
    return sceneIsolate != null && sceneIsolate !== id
  }
  const showFbd = fbdBoardVisible({ stage, mode: spec.mode, missingVector: spec.missingVector, isolate: sceneIsolate })
  const showAccel = stage === 2 || spec.mode === 'accel'
  const showIdentifyMarks = spec.task === 'identify'

  useEffect(() => {
    resetSelection()
    if (stage === 4 || stage === 5 || stage === 7) {
      const nextKind = stage === 4 ? 'newton' : stage === 5 ? 'friction' : 'constraint'
      beginEquationStage(nextKind)
      return
    }
    if (spec.focus != null) {
      setSelected(spec.focus)
      touch(`body-${spec.focus}`)
    }
  }, [spec.mode, spec.focus, spec.stage, spec.task, stage, resetSelection, setSelected, beginEquationStage, touch])

  useFrame((_, dt) => {
    tickMotion(dt)
  })

  const layout = useMemo(() => computeDynamicsLayout(params, { s: travel }), [params, travel])
  const bounds = layoutBounds(layout)
  const pick = (id: number) => {
    if (stage === 6) {
      pickConstraintAnchor(id)
      touch(`body-${id}`)
      return
    }
    const next = isolate === id ? null : id
    setSelected(next)
    if (next != null) touch(`body-${next}`)
  }
  const pickAnchor = (anchor: ConstraintAnchor) => {
    if (stage !== 6) return
    pickConstraintAnchor(anchor)
  }

  const incline = layout.incline
  const boardCenter: Vec3 = [
    incline.origin[0] + (incline.length / 2) * incline.up[0] - (incline.thickness / 2) * incline.normal[0],
    incline.origin[1] + (incline.length / 2) * incline.up[1] - (incline.thickness / 2) * incline.normal[1],
    incline.origin[2],
  ]

  return (
    <group>
      <DynamicsCamera showFbd={showFbd} />
      <mesh
        position={boardCenter}
        rotation={[0, 0, -incline.alpha]}
        onClick={(e) => {
          e.stopPropagation()
          pickAnchor('ground')
        }}
      >
        <boxGeometry args={[incline.length, incline.thickness, 0.62]} />
        <meshStandardMaterial
          color={constraintPicks.includes('ground') || pair?.[1] === 'ground' ? '#fde68a' : '#334155'}
          emissive={constraintPicks.includes('ground') || pair?.[1] === 'ground' ? '#f59e0b' : '#000000'}
          emissiveIntensity={constraintPicks.includes('ground') || pair?.[1] === 'ground' ? 0.35 : 0}
          side={DoubleSide}
        />
      </mesh>
      <WorldLabel position={[incline.origin[0] - 0.18, incline.origin[1] + 0.16, 0.22]} fontSize={0.12}>α</WorldLabel>

      <mesh position={layout.bodies[1].position} rotation={[0, 0, -incline.alpha]} onClick={(e) => { e.stopPropagation(); pick(1) }}>
        <boxGeometry args={block1Size(layout.radii)} />
        <meshStandardMaterial {...tone(BODY_COLOR[0], dimBody(1), sceneIsolate === 1 || pair?.[0] === 1 || pair?.[1] === 1 || constraintPicks.includes(1))} />
      </mesh>
      <WorldLabel position={[layout.bodies[1].position[0], layout.bodies[1].position[1] + 0.28, 0.2]} fontSize={0.1}>1</WorldLabel>

      <group position={layout.bodies[2].position}>
        <Pulley radius={layout.radii.r2} inner={layout.radii.r2 * 0.28} color={BODY_COLOR[1]} angle={layout.bodies[2].rotationZ} dimmed={dimBody(2)} selected={sceneIsolate === 2 || pair?.[0] === 2 || pair?.[1] === 2 || constraintPicks.includes(2)} zInner={0.02} onPick={() => pick(2)} />
        <WorldLabel position={[0, layout.radii.r2 + 0.12, 0]} fontSize={0.1}>2</WorldLabel>
      </group>

      {([3, 4, 6, 7] as const).map((id) => {
        const body = layout.bodies[id]
        const lit = sceneIsolate === id || pair?.[0] === id || pair?.[1] === id || constraintPicks.includes(id)
        return (
          <group key={id} position={body.position}>
            <Pulley radius={body.radius ?? 0.2} inner={body.inner ?? 0.1} color={BODY_COLOR[id - 1]} angle={body.rotationZ} dimmed={dimBody(id)} selected={lit} zInner={layout.zSmall - layout.zLarge} onPick={() => pick(id)} />
            <WorldLabel position={[0, (body.radius ?? 0.2) + 0.12, 0]} fontSize={0.1}>{String(id)}</WorldLabel>
          </group>
        )
      })}

      {layout.axles.map((axle) => (
        <mesh key={`axle-${axle.id}`} position={[axle.position[0], axle.position[1], axle.position[2] - 0.08]}>
          <boxGeometry args={[0.08, 0.08, 0.04]} />
          <meshStandardMaterial color="#94a3b8" transparent opacity={dimBody(axle.id) ? 0.2 : 0.95} />
        </mesh>
      ))}

      <mesh position={layout.bodies[5].position} onClick={(e) => { e.stopPropagation(); pick(5) }}>
        <boxGeometry args={massSize()} />
        <meshStandardMaterial {...tone(BODY_COLOR[4], dimBody(5), sceneIsolate === 5 || pair?.[1] === 5 || constraintPicks.includes(5))} />
      </mesh>
      <WorldLabel position={[layout.bodies[5].position[0], layout.bodies[5].position[1] - 0.24, 0.18]} fontSize={0.1}>5</WorldLabel>

      <mesh position={layout.bodies[8].position} onClick={(e) => { e.stopPropagation(); pick(8) }}>
        <boxGeometry args={massSize()} />
        <meshStandardMaterial {...tone(BODY_COLOR[7], dimBody(8), sceneIsolate === 8 || pair?.[1] === 8 || constraintPicks.includes(8))} />
      </mesh>
      <WorldLabel position={[layout.bodies[8].position[0], layout.bodies[8].position[1] - 0.24, 0.18]} fontSize={0.1}>8</WorldLabel>

      <group position={layout.bodies[9].position} onClick={(e) => { e.stopPropagation(); pick(9) }}>
        <group rotation={[0, 0, layout.bodies[9].rotationZ]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[layout.radii.r9, layout.radii.r9, 0.09, 28]} />
            <meshStandardMaterial {...tone(BODY_COLOR[8], dimBody(9), sceneIsolate === 9 || pair?.[0] === 9 || pair?.[1] === 9 || constraintPicks.includes(9))} />
          </mesh>
          <RotationMarks radius={layout.radii.r9} dimmed={dimBody(9)} faceZ={0.052} />
        </group>
        <WorldLabel position={[0, layout.radii.r9 + 0.12, 0]} fontSize={0.1}>9</WorldLabel>
      </group>
      <mesh
        position={layout.ceiling.position}
        onClick={(e) => {
          e.stopPropagation()
          pickAnchor('ceiling')
        }}
      >
        <boxGeometry args={layout.ceiling.size} />
        <meshStandardMaterial
          color={spec.ceiling || constraintPicks.includes('ceiling') || pair?.[1] === 'ceiling' ? '#fde68a' : '#94a3b8'}
          emissive={spec.ceiling || constraintPicks.includes('ceiling') || pair?.[1] === 'ceiling' ? '#f59e0b' : '#000'}
          emissiveIntensity={spec.ceiling || constraintPicks.includes('ceiling') || pair?.[1] === 'ceiling' ? 0.4 : 0}
        />
      </mesh>

      {layout.threads.map((thread) => {
        const related = pair
          ? thread.bodies.some((id) => pairRelated(pair, [id])) || ((spec.ceiling || pair?.[1] === 'ceiling') && thread.id === 9) || thread.id === activeThread
          : relatedTo(sceneIsolate, thread.bodies)
        const litThread = activeThread != null ? thread.id === activeThread : (sceneIsolate != null && related) || (pair != null && related)
        return (
          <Thread
            key={thread.id}
            from={thread.from}
            to={thread.to}
            shift={threadPatternShift(thread.id, layout.pose, layout.incline.down, thread.from, thread.to)}
            dimmed={!related}
            lit={litThread || highlight === `S${thread.id}`}
            label={`S${thread.id}`}
          />
        )
      })}

      {showAccel && sceneIsolate != null && (
        <AccelMarks body={sceneIsolate} layout={layout} />
      )}
      {showIdentifyMarks && sceneIsolate != null && (
        <IdentifyMarks body={sceneIsolate} layout={layout} forces={identifiedOnBody(identifiedForces, sceneIsolate)} />
      )}
      {showFbd && sceneIsolate != null && (
        <FbdBoard
          element={sceneIsolate}
          layout={layout}
          highlight={highlight}
          missing={spec.missingVector}
          showAccel={stage === 4 || stage === 5}
          approved={Boolean(fbdOk[sceneIsolate])}
          onPick={(id) => {
            setHighlight(id)
            touch(id)
          }}
        />
      )}
      {spec.mode === 'constraints' && (
        <WorldLabel position={[0.1, bounds.maxY + 0.18, 0]} fontSize={0.1} color="#67e8f9">
          {pair ? `Para ${pair[0]}–${pair[1] === 'ceiling' ? 'sufit' : pair[1] === 'ground' ? 'podłoże' : pair[1]}` : 'Więzy kinematyczne'}
        </WorldLabel>
      )}
      {immersed && <DynamicsXrBuilder spec={spec} />}
      <mesh position={[0, bounds.minY - 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.8, 32]} />
        <meshStandardMaterial color="#0b1220" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function DynamicsCamera({ showFbd }: { showFbd: boolean }) {
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls)
  const immersed = useXrImmersed()
  useLayoutEffect(() => {
    if (immersed) return
    const eye: [number, number, number] = showFbd ? [5.15, 3.55, 7.45] : [5.5, 3.7, 7.6]
    const target: [number, number, number] = showFbd ? [-0.22, 0.5, 0.04] : [0.1, 0.38, 0]
    camera.position.set(eye[0], eye[1], eye[2])
    camera.lookAt(target[0], target[1], target[2])
    const orbit = controls as { target?: { set: (x: number, y: number, z: number) => void }; update?: () => void } | null
    orbit?.target?.set(target[0], target[1], target[2])
    orbit?.update?.()
    return () => {
      camera.position.set(PHONE_EYE[3][0], PHONE_EYE[3][1], PHONE_EYE[3][2])
      camera.lookAt(PHONE_TARGET[0], PHONE_TARGET[1], PHONE_TARGET[2])
      orbit?.target?.set(0, 0.3, 0)
      orbit?.update?.()
    }
  }, [camera, controls, immersed, showFbd])
  return null
}

function FbdBoard({
  element, layout, highlight, missing, showAccel, approved, onPick,
}: {
  element: number
  layout: DynamicsLayout
  highlight: string | null
  missing?: string
  showAccel: boolean
  approved: boolean
  onPick: (id: string) => void
}) {
  const origin = fbdBoardOrigin(layout)
  const vectors = fbdVectors(element, layout, showAccel)
  const dots = fbdDots(element, layout)
  const radius = element === 2 ? 0.28 : element === 9 ? 0.24 : [3, 4, 6, 7].includes(element) ? 0.32 : 0
  return (
    <group position={origin}>
      <WorldLabel position={[0, 1.72, 0.2]} fontSize={0.16} color="#e0f2fe">{`FBD Bryła ${element}`}</WorldLabel>
      <group scale={1.55}>
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[2.15, 2.05, 0.03]} />
        <meshStandardMaterial color={approved ? '#052e1a' : '#0b1220'} transparent opacity={0.82} />
      </mesh>
      {approved && (
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[2.22, 2.12, 0.01]} />
          <meshStandardMaterial color="#34d399" transparent opacity={0.35} />
        </mesh>
      )}
      {approved && (
        <WorldLabel position={[0, 0.74, 0.16]} fontSize={0.1} color="#bbf7d0">
          {showAccel ? 'Poprawne przyspieszenia' : 'Poprawny FBD'}
        </WorldLabel>
      )}
      {(element === 1 || element === 2) && <InclineGuide alpha={layout.incline.alpha} />}
      {radius > 0 && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.006, 8, 40]} />
          <meshStandardMaterial color="#94a3b8" transparent opacity={0.55} />
        </mesh>
      )}
      {dots.map((dot) => (
        <mesh key={dot.id} position={dot.at}>
          <sphereGeometry args={[dot.id === 'C' ? 0.028 : 0.018, 10, 10]} />
          <meshStandardMaterial color={dot.id === 'C' ? '#f8fafc' : '#fde68a'} />
        </mesh>
      ))}
      {vectors.map((item) => (
        item.id === missing ? (
          <mesh key={item.id} position={item.from} onClick={(e) => { e.stopPropagation(); onPick(item.id) }}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.35} />
          </mesh>
        ) : (
          <group key={item.id} onClick={(e) => { e.stopPropagation(); onPick(item.id) }}>
            <ArrowCone from={item.from} dir={item.dir} color={item.color} active={!highlight || highlight === item.id} />
            <WorldLabel position={[item.from[0] + item.dir[0] * 1.18 + (item.id.startsWith('G') ? -0.12 : 0.04), item.from[1] + item.dir[1] * 1.18, 0.08]} fontSize={0.1} color={item.color}>
              {item.id}
            </WorldLabel>
          </group>
        )
      ))}
      {element === 2 && (
        <WorldLabel position={[-0.28, -0.18, 0.08]} fontSize={0.06} color="#67e8f9">f</WorldLabel>
      )}
      </group>
    </group>
  )
}

function AccelMarks({ body, layout }: { body: number; layout: DynamicsLayout }) {
  const origin = layout.bodies[body].position
  const down = layout.incline.down
  const marks: { id: string; dir: Vec3 }[] =
    body === 1
      ? [{ id: 'a1', dir: [down[0] * 0.42, down[1] * 0.42, 0] }]
      : body === 2
        ? [
            { id: 'a1', dir: [down[0] * 0.4, down[1] * 0.4, 0] },
            { id: 'ε2', dir: [0.22, -0.18, 0] },
          ]
        : body === 5
          ? [{ id: 'a5', dir: [0, 0.38, 0] }]
          : body === 8
            ? [{ id: 'a8', dir: [0, 0.38, 0] }]
            : body === 9
              ? [
                  { id: 'a9', dir: [0, -0.36, 0] },
                  { id: 'ε9', dir: [-0.2, 0.16, 0] },
                ]
              : body === 6
                ? [{ id: 'ε6', dir: [-0.22, 0.18, 0] }]
                : [{ id: `ε${body}`, dir: [0.22, -0.18, 0] }]
  return (
    <group position={origin}>
      {marks.map((mark) => (
        <group key={mark.id}>
          <ArrowCone from={[0, 0, 0.08]} dir={mark.dir} color="#4ade80" active />
          <WorldLabel position={[mark.dir[0] * 1.15, mark.dir[1] * 1.15, 0.16]} fontSize={0.07} color="#86efac">
            {mark.id}
          </WorldLabel>
        </group>
      ))}
    </group>
  )
}

function IdentifyMarks({ body, layout, forces }: { body: number; layout: DynamicsLayout; forces: string[] }) {
  if (!forces.length) return null
  const origin = layout.bodies[body].position
  return (
    <WorldLabel position={[origin[0], origin[1] + 0.42, 0.22]} fontSize={0.07} color="#fde68a">
      {forces.join(' ')}
    </WorldLabel>
  )
}

function InclineGuide({ alpha }: { alpha: number }) {
  return (
    <mesh position={[0, -0.62, 0]} rotation={[0, 0, -alpha]}>
      <boxGeometry args={[1.05, 0.008, 0.008]} />
      <meshStandardMaterial color="#64748b" transparent opacity={0.8} />
    </mesh>
  )
}

function fbdDots(element: number, layout: DynamicsLayout): { id: string; at: Vec3 }[] {
  const dots: { id: string; at: Vec3 }[] = [{ id: 'C', at: [0, 0, 0.03] }]
  if (element === 1 || element === 2) {
    const n = layout.incline.normal
    dots.push({ id: 'contact', at: [-0.22 * n[0], -0.22 * n[1], 0.03] })
  }
  if ([3, 4, 6, 7, 9].includes(element)) {
    dots.push({ id: 'L', at: [-0.28, 0, 0.03] }, { id: 'R', at: [0.28, 0, 0.03] })
  }
  return dots
}

function fbdVectors(element: number, layout: DynamicsLayout, showAccel: boolean) {
  const down = layout.incline.down
  const up = layout.incline.up
  const n = layout.incline.normal
  const yellow = '#fde68a'
  const rose = '#fb7185'
  const cyan = '#67e8f9'
  const white = '#f8fafc'
  const green = '#4ade80'
  const forces: Record<number, { id: string; from: Vec3; dir: Vec3; color: string }[]> = {
    1: [
      { id: 'S1', from: [0.16, 0.1, 0.03], dir: [up[0] * 0.34, up[1] * 0.34, 0], color: yellow },
      { id: 'T1', from: [0, 0, 0.03], dir: [up[0] * 0.32, up[1] * 0.32, 0], color: rose },
      { id: 'N1', from: [0, 0, 0.03], dir: [n[0] * 0.34, n[1] * 0.34, 0], color: cyan },
      { id: 'G1', from: [0, 0, 0.03], dir: [0, -0.32, 0], color: white },
    ],
    2: [
      { id: 'S1', from: [0, 0, 0.03], dir: [down[0] * 0.32, down[1] * 0.32, 0], color: yellow },
      { id: 'S2', from: [0.1 * n[0], 0.1 * n[1], 0.03], dir: [up[0] * 0.34, up[1] * 0.34, 0], color: yellow },
      { id: 'T2', from: [-0.2 * n[0], -0.2 * n[1], 0.03], dir: [up[0] * 0.28, up[1] * 0.28, 0], color: rose },
      { id: 'N2', from: disk2NormalApplication(layout), dir: [disk2NormalDirection(layout)[0] * 0.34, disk2NormalDirection(layout)[1] * 0.34, 0], color: cyan },
      { id: 'G2', from: [0, 0, 0.03], dir: [0, -0.3, 0], color: white },
    ],
    3: [
      { id: 'S2', from: [0.18, 0.16, 0.03], dir: [down[0] * 0.34, down[1] * 0.34, 0], color: yellow },
      { id: 'S3', from: [0.22, 0, 0.03], dir: [0, -0.34, 0], color: yellow },
      { id: 'R3x', from: [0, 0, 0.03], dir: [0.32, 0, 0], color: cyan },
      { id: 'R3y', from: [0, 0, 0.03], dir: [0, 0.34, 0], color: cyan },
      { id: 'G3', from: [0, 0, 0.03], dir: [0, -0.36, 0], color: white },
    ],
    4: [
      { id: 'S3', from: [0.28, 0, 0.03], dir: [0, 0.32, 0], color: yellow },
      { id: 'S4', from: [-0.16, 0, 0.03], dir: [0, -0.32, 0], color: yellow },
      { id: 'S5', from: [-0.28, 0, 0.03], dir: [0, 0.32, 0], color: yellow },
      { id: 'R4x', from: [0, 0, 0.03], dir: [0.3, 0, 0], color: cyan },
      { id: 'R4y', from: [0, 0, 0.03], dir: [0, 0.34, 0], color: cyan },
      { id: 'G4', from: [0, 0, 0.03], dir: [0, -0.36, 0], color: white },
    ],
    5: [
      { id: 'S4', from: [0, 0.12, 0.03], dir: [0, 0.34, 0], color: yellow },
      { id: 'G5', from: [0, 0, 0.03], dir: [0, -0.38, 0], color: white },
    ],
    6: [
      { id: 'S5', from: [0.28, 0, 0.03], dir: [0, -0.32, 0], color: yellow },
      { id: 'S6', from: [-0.22, 0, 0.03], dir: [0, -0.32, 0], color: yellow },
      { id: 'R6x', from: [0, 0, 0.03], dir: [0.3, 0, 0], color: cyan },
      { id: 'R6y', from: [0, 0, 0.03], dir: [0, 0.34, 0], color: cyan },
      { id: 'G6', from: [0, 0, 0.03], dir: [0, -0.36, 0], color: white },
    ],
    7: [
      { id: 'S6', from: [0.28, 0, 0.03], dir: [0, 0.32, 0], color: yellow },
      { id: 'S7', from: [-0.16, 0, 0.03], dir: [0, -0.32, 0], color: yellow },
      { id: 'S8', from: [0.16, 0, 0.03], dir: [0, -0.32, 0], color: yellow },
      { id: 'R7x', from: [0, 0, 0.03], dir: [0.3, 0, 0], color: cyan },
      { id: 'R7y', from: [0, 0, 0.03], dir: [0, 0.34, 0], color: cyan },
      { id: 'G7', from: [0, 0, 0.03], dir: [0, -0.36, 0], color: white },
    ],
    8: [
      { id: 'S7', from: [0, 0.12, 0.03], dir: [0, 0.34, 0], color: yellow },
      { id: 'G8', from: [0, 0, 0.03], dir: [0, -0.38, 0], color: white },
    ],
    9: [
      { id: 'S8', from: [-0.2, 0, 0.03], dir: [0, 0.32, 0], color: yellow },
      { id: 'S9', from: [0.2, 0, 0.03], dir: [0, 0.32, 0], color: yellow },
      { id: 'G9', from: [0, 0, 0.03], dir: [0, -0.36, 0], color: white },
    ],
  }
  const acc: Record<number, { id: string; from: Vec3; dir: Vec3; color: string }[]> = {
    1: [{ id: 'a1', from: [0, 0, 0.04], dir: [down[0] * 0.36, down[1] * 0.36, 0], color: green }],
    2: [
      { id: 'a1', from: [0, 0, 0.04], dir: [down[0] * 0.34, down[1] * 0.34, 0], color: green },
      { id: 'e2', from: [0.18, 0.18, 0.04], dir: [0.16, -0.16, 0], color: green },
    ],
    3: [{ id: 'e3', from: [0.16, 0.16, 0.04], dir: [0.14, -0.14, 0], color: green }],
    4: [{ id: 'e4', from: [0.16, 0.16, 0.04], dir: [0.14, -0.14, 0], color: green }],
    5: [{ id: 'a5', from: [0, 0, 0.04], dir: [0, 0.32, 0], color: green }],
    6: [{ id: 'e6', from: [0.16, 0.16, 0.04], dir: [-0.14, 0.14, 0], color: green }],
    7: [{ id: 'e7', from: [0.16, 0.16, 0.04], dir: [0.14, -0.14, 0], color: green }],
    8: [{ id: 'a8', from: [0, 0, 0.04], dir: [0, 0.32, 0], color: green }],
    9: [
      { id: 'a9', from: [0, 0, 0.04], dir: [0, -0.3, 0], color: green },
      { id: 'e9', from: [0.14, 0.14, 0.04], dir: [-0.12, 0.12, 0], color: green },
    ],
  }
  void BODY_FORCES
  void BODY_ACCELERATIONS
  return showAccel ? [...(forces[element] ?? []), ...(acc[element] ?? [])] : [...(forces[element] ?? [])]
}
