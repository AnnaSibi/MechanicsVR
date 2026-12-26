// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { DoubleSide, Group, Quaternion, Vector3 } from 'three'
import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import { markerOnThread, threadMarkerMotion } from './dynamicsKinematics'
import {
  block1Size,
  computeDynamicsLayout,
  layoutBounds,
  massSize,
  relatedTo,
  segmentDirection,
  type DynamicsLayout,
  type Vec3,
} from './dynamicsLayout'
import { DynamicsXrBuilder } from './DynamicsXrBuilder'
import { isolatedElement, useDynamics } from './dynamicsStore'
import { useXrImmersed } from './xr'
import { WorldLabel } from './WorldLabel'

const BODY_COLOR = ['#f6c453', '#7dd3fc', '#c4b5fd', '#86efac', '#fda4af', '#fdba74', '#67e8f9', '#f9a8d4', '#fde68a', '#a5b4fc']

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

function RotationMarks({
  radius,
  dimmed,
  faceZ,
}: {
  radius: number
  dimmed: boolean
  faceZ: number
}) {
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
  radius,
  inner,
  color,
  angle,
  dimmed,
  selected,
  zInner,
  onPick,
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
      {selected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius + 0.035, 0.018, 10, 36]} />
          <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={0.9} />
        </mesh>
      )}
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

function Thread({
  from,
  to,
  restFrom,
  restTo,
  motion,
  dimmed,
  lit,
  label,
  showMarker = true,
}: {
  from: Vec3
  to: Vec3
  restFrom?: Vec3
  restTo?: Vec3
  motion?: Vec3
  dimmed: boolean
  lit: boolean
  label: string
  showMarker?: boolean
}) {
  const marker = useRef<Group | null>(null)
  const a = useMemo(() => new Vector3(...from), [from])
  const b = useMemo(() => new Vector3(...to), [to])
  const mid = useMemo(() => a.clone().add(b).multiplyScalar(0.5), [a, b])
  const len = a.distanceTo(b)
  const quat = useMemo(() => {
    const direction = b.clone().sub(a).normalize()
    return new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction)
  }, [a, b])
  const markerAt = markerOnThread(restFrom ?? from, restTo ?? to, from, to, motion ?? [0, 0, 0])
  useFrame(() => {
    if (!marker.current) return
    marker.current.position.set(markerAt[0], markerAt[1], markerAt[2])
  })
  return (
    <group>
      <mesh position={mid.toArray()} quaternion={quat}>
        <cylinderGeometry args={[lit ? 0.016 : 0.011, lit ? 0.016 : 0.011, len, 6]} />
        <meshStandardMaterial
          color={dimmed ? '#334155' : lit ? '#fde68a' : '#f8fafc'}
          emissive={lit ? '#f59e0b' : '#000000'}
          emissiveIntensity={lit ? 0.45 : 0}
          transparent
          opacity={dimmed ? 0.22 : 1}
        />
      </mesh>
      {showMarker && (
        <mesh ref={marker} position={markerAt}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={dimmed ? 0 : 0.45} transparent opacity={dimmed ? 0.25 : 1} />
        </mesh>
      )}
      <WorldLabel position={[mid.x + (showMarker ? 0 : 0.08), mid.y + 0.1, mid.z + 0.06]} fontSize={showMarker ? 0.09 : 0.08} color={dimmed ? '#64748b' : '#fde68a'}>
        {label}
      </WorldLabel>
    </group>
  )
}

function ForceArrow({
  from,
  dir,
  color,
  label,
  active,
  onPick,
}: {
  from: Vec3
  dir: Vec3
  color: string
  label: string
  active: boolean
  onPick: () => void
}) {
  const end: Vec3 = [from[0] + dir[0], from[1] + dir[1], from[2] + dir[2]]
  return (
    <group onClick={(e) => { e.stopPropagation(); onPick() }}>
      <Thread from={from} to={end} dimmed={!active} lit={active} label={label} showMarker={false} />
      <mesh position={end}>
        <sphereGeometry args={[0.04, 8, 8]} />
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
  const setSelected = useDynamics((s) => s.setSelected)
  const resetSelection = useDynamics((s) => s.resetSelection)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const travel = useDynamics((s) => s.s)
  const tickMotion = useDynamics((s) => s.tickMotion)
  const immersed = useXrImmersed()
  const touch = useSession((s) => s.touch)
  const isolate = isolatedElement(selected, selectionPinned, spec.focus)
  const dimBody = (id: number) => isolate != null && isolate !== id
  const restLayout = useMemo(() => computeDynamicsLayout(params), [params])

  useEffect(() => {
    resetSelection()
    if (spec.focus != null) {
      setSelected(spec.focus)
      touch(`body-${spec.focus}`)
    }
  }, [spec.mode, spec.focus, resetSelection, setSelected, touch])

  useFrame((_, dt) => {
    tickMotion(dt)
  })

  const layout = useMemo(
    () => computeDynamicsLayout(params, { s: travel }),
    [params, travel],
  )
  const bounds = layoutBounds(layout)
  const pick = (id: number) => {
    const next = isolate === id ? null : id
    setSelected(next)
    if (next != null) touch(`body-${next}`)
  }

  const incline = layout.incline
  const boardCenter: Vec3 = [
    incline.origin[0] + (incline.length / 2) * incline.up[0] - (incline.thickness / 2) * incline.normal[0],
    incline.origin[1] + (incline.length / 2) * incline.up[1] - (incline.thickness / 2) * incline.normal[1],
    incline.origin[2],
  ]

  return (
    <group>
      <mesh position={boardCenter} rotation={[0, 0, -incline.alpha]}>
        <boxGeometry args={[incline.length, incline.thickness, 0.62]} />
        <meshStandardMaterial color="#334155" side={DoubleSide} />
      </mesh>
      <WorldLabel position={[incline.origin[0] - 0.18, incline.origin[1] + 0.16, 0.22]} fontSize={0.12}>α</WorldLabel>

      <mesh
        position={layout.bodies[1].position}
        rotation={[0, 0, -incline.alpha]}
        onClick={(e) => { e.stopPropagation(); pick(1) }}
      >
        <boxGeometry args={block1Size(layout.radii)} />
        <meshStandardMaterial {...tone(BODY_COLOR[0], dimBody(1), isolate === 1)} />
      </mesh>
      <WorldLabel position={[layout.bodies[1].position[0], layout.bodies[1].position[1] + 0.28, 0.2]} fontSize={0.1}>1</WorldLabel>

      <group position={layout.bodies[2].position}>
        <Pulley
          radius={layout.radii.r2}
          inner={layout.radii.r2 * 0.28}
          color={BODY_COLOR[1]}
          angle={layout.bodies[2].rotationZ}
          dimmed={dimBody(2)}
          selected={isolate === 2}
          zInner={0.02}
          onPick={() => pick(2)}
        />
        <WorldLabel position={[0, layout.radii.r2 + 0.12, 0]} fontSize={0.1}>2</WorldLabel>
      </group>

      {([3, 4, 6, 7, 8] as const).map((id) => {
        const body = layout.bodies[id]
        return (
          <group key={id} position={body.position}>
            <Pulley
              radius={body.radius ?? 0.2}
              inner={body.inner ?? 0.1}
              color={BODY_COLOR[id - 1]}
              angle={body.rotationZ}
              dimmed={dimBody(id)}
              selected={isolate === id}
              zInner={layout.zSmall - layout.zLarge}
              onPick={() => pick(id)}
            />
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
        <meshStandardMaterial {...tone(BODY_COLOR[4], dimBody(5), isolate === 5)} />
      </mesh>
      <WorldLabel position={[layout.bodies[5].position[0], layout.bodies[5].position[1] - 0.24, 0.18]} fontSize={0.1}>5</WorldLabel>

      <mesh position={layout.bodies[9].position} onClick={(e) => { e.stopPropagation(); pick(9) }}>
        <boxGeometry args={massSize()} />
        <meshStandardMaterial {...tone(BODY_COLOR[8], dimBody(9), isolate === 9)} />
      </mesh>
      <WorldLabel position={[layout.bodies[9].position[0], layout.bodies[9].position[1] - 0.24, 0.18]} fontSize={0.1}>9</WorldLabel>

      <group position={layout.bodies[10].position} onClick={(e) => { e.stopPropagation(); pick(10) }}>
        {isolate === 10 && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[layout.radii.r10 + 0.03, 0.016, 10, 28]} />
            <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={0.9} />
          </mesh>
        )}
        <group rotation={[0, 0, layout.bodies[10].rotationZ]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[layout.radii.r10, layout.radii.r10, 0.09, 28]} />
            <meshStandardMaterial {...tone(BODY_COLOR[9], dimBody(10), isolate === 10)} />
          </mesh>
          <RotationMarks radius={layout.radii.r10} dimmed={dimBody(10)} faceZ={0.052} />
        </group>
        <WorldLabel position={[0, layout.radii.r10 + 0.12, 0]} fontSize={0.1}>10</WorldLabel>
      </group>
      <mesh position={layout.ceiling.position}>
        <boxGeometry args={layout.ceiling.size} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {layout.threads.map((thread) => {
        const related = relatedTo(isolate, thread.bodies)
        const rest = restLayout.threads.find((item) => item.id === thread.id)
        return (
          <Thread
            key={thread.id}
            from={thread.from}
            to={thread.to}
            restFrom={rest?.from}
            restTo={rest?.to}
            motion={threadMarkerMotion(thread.id, layout.pose, layout.incline.down)}
            dimmed={!related}
            lit={(isolate != null && related) || highlight === `S${thread.id}`}
            label={`S${thread.id}`}
          />
        )
      })}

      {(isolate != null || spec.mode === 'fbd') && isolate != null && (
        <FbdVectors
          element={isolate}
          layout={layout}
          highlight={highlight}
          missing={spec.missingVector}
          onPick={(id) => {
            setHighlight(id)
            touch(id)
          }}
        />
      )}
      {spec.mode === 'constraints' && (
        <WorldLabel position={[0.1, bounds.maxY + 0.18, 0]} fontSize={0.1} color="#67e8f9">
          Ułóż więź z kafelków
        </WorldLabel>
      )}
      {immersed && <DynamicsXrBuilder focus={spec.focus} />}
      <mesh position={[0, bounds.minY - 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.4, 32]} />
        <meshStandardMaterial color="#0b1220" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function FbdVectors({
  element,
  layout,
  highlight,
  missing,
  onPick,
}: {
  element: number
  layout: DynamicsLayout
  highlight: string | null
  missing?: string
  onPick: (id: string) => void
}) {
  const vectors = fbdVectors(element, layout)
  return (
    <group>
      {vectors.map((item) => (
        item.id === missing ? (
          <mesh
            key={item.id}
            position={item.from}
            onClick={(e) => {
              e.stopPropagation()
              onPick(item.id)
            }}
          >
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.35} />
          </mesh>
        ) : (
          <ForceArrow
            key={item.id}
            from={item.from}
            dir={item.dir}
            color={item.color}
            label={item.id}
            active={!highlight || highlight === item.id}
            onPick={() => onPick(item.id)}
          />
        )
      ))}
    </group>
  )
}

function tension(layout: DynamicsLayout, threadId: number, at: 'from' | 'to', length = 0.38): { from: Vec3; dir: Vec3 } {
  const thread = layout.threads.find((item) => item.id === threadId)
  if (!thread) return { from: [0, 0, 0], dir: [0, length, 0] }
  const start = at === 'from' ? thread.from : thread.to
  const other = at === 'from' ? thread.to : thread.from
  const unit = segmentDirection(start, other)
  return { from: start, dir: [unit[0] * length, unit[1] * length, unit[2] * length] }
}

function fbdVectors(element: number, layout: DynamicsLayout): { id: string; from: Vec3; dir: Vec3; color: string }[] {
  const body = layout.bodies[element]
  const c = body.position
  const n = layout.incline.normal
  const down = layout.incline.down
  const up = layout.incline.up
  const yellow = '#fde68a'
  const rose = '#fb7185'
  const cyan = '#67e8f9'
  const white = '#f8fafc'
  const green = '#4ade80'
  const table: Record<number, { id: string; from: Vec3; dir: Vec3; color: string }[]> = {
    1: [
      { id: 'S1', ...tension(layout, 1, 'from'), color: yellow },
      { id: 'T1', from: c, dir: [up[0] * 0.36, up[1] * 0.36, 0], color: rose },
      { id: 'N1', from: c, dir: [n[0] * 0.4, n[1] * 0.4, 0], color: cyan },
      { id: 'G1', from: c, dir: [0, -0.42, 0], color: white },
      { id: 'a1', from: c, dir: [down[0] * 0.4, down[1] * 0.4, 0], color: green },
    ],
    2: [
      { id: 'S1', ...tension(layout, 1, 'to'), color: yellow },
      { id: 'S2', ...tension(layout, 2, 'from'), color: yellow },
      { id: 'T2', from: c, dir: [up[0] * 0.34, up[1] * 0.34, 0], color: rose },
      { id: 'N2', from: c, dir: [n[0] * 0.38, n[1] * 0.38, 0], color: cyan },
      { id: 'G2', from: c, dir: [0, -0.4, 0], color: white },
      { id: 'e2', from: c, dir: [0.28, 0.28, 0], color: green },
    ],
    3: [
      { id: 'S2', ...tension(layout, 2, 'to'), color: yellow },
      { id: 'S3', ...tension(layout, 3, 'from'), color: yellow },
      { id: 'R3x', from: c, dir: [0.4, 0, 0], color: cyan },
      { id: 'R3y', from: c, dir: [0, 0.42, 0], color: cyan },
    ],
    4: [
      { id: 'S3', ...tension(layout, 3, 'to'), color: yellow },
      { id: 'S5', ...tension(layout, 5, 'from'), color: yellow },
      { id: 'S4', ...tension(layout, 4, 'from'), color: yellow },
      { id: 'R4y', from: c, dir: [0, 0.42, 0], color: cyan },
    ],
    5: [
      { id: 'S4', ...tension(layout, 4, 'to'), color: yellow },
      { id: 'G5', from: c, dir: [0, -0.42, 0], color: white },
      { id: 'a5', from: c, dir: [0, 0.36, 0], color: green },
    ],
    6: [
      { id: 'S5', ...tension(layout, 5, 'to'), color: yellow },
      { id: 'S6', ...tension(layout, 6, 'from'), color: yellow },
      { id: 'R6y', from: c, dir: [0, 0.42, 0], color: cyan },
    ],
    7: [
      { id: 'S6', ...tension(layout, 6, 'to'), color: yellow },
      { id: 'S7', ...tension(layout, 7, 'from'), color: yellow },
      { id: 'S8', ...tension(layout, 8, 'from'), color: yellow },
      { id: 'a7', from: c, dir: [0, -0.36, 0], color: green },
    ],
    8: [
      { id: 'S7', ...tension(layout, 7, 'to'), color: yellow },
      { id: 'S8', ...tension(layout, 8, 'to'), color: yellow },
      { id: 'S9', ...tension(layout, 9, 'from'), color: yellow },
      { id: 'S10', ...tension(layout, 10, 'from'), color: yellow },
      { id: 'R8y', from: c, dir: [0, 0.42, 0], color: cyan },
    ],
    9: [
      { id: 'S9', ...tension(layout, 9, 'to'), color: yellow },
      { id: 'G9', from: c, dir: [0, -0.42, 0], color: white },
      { id: 'a9', from: c, dir: [0, 0.36, 0], color: green },
    ],
    10: [
      { id: 'S10', ...tension(layout, 10, 'to'), color: yellow },
      { id: 'S11', ...tension(layout, 11, 'from'), color: yellow },
      { id: 'G10', from: c, dir: [0, -0.42, 0], color: white },
      { id: 'a10', from: c, dir: [0, -0.34, 0], color: green },
    ],
  }
  return table[element] ?? []
}
