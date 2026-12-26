// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { DoubleSide, Group, Quaternion, Vector3 } from 'three'
import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import { useDynamics } from './dynamicsStore'
import { WorldLabel } from './WorldLabel'

const BODY_COLOR = ['#f6c453', '#7dd3fc', '#c4b5fd', '#86efac', '#fda4af', '#fdba74', '#67e8f9', '#f9a8d4', '#fde68a', '#a5b4fc']

function Pulley({
  radius,
  inner,
  color,
  spin,
  dimmed,
  onPick,
}: {
  radius: number
  inner: number
  color: string
  spin: number
  dimmed: boolean
  onPick: () => void
}) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += spin * dt
  })
  return (
    <group ref={ref} onClick={(e) => { e.stopPropagation(); onPick() }}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius, radius, 0.08, 28]} />
        <meshStandardMaterial color={color} transparent opacity={dimmed ? 0.18 : 0.95} roughness={0.45} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[inner, inner, 0.12, 24]} />
        <meshStandardMaterial color="#e2e8f0" transparent opacity={dimmed ? 0.15 : 0.9} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
          <boxGeometry args={[radius * 1.7, 0.025, 0.02]} />
          <meshStandardMaterial color="#0f172a" transparent opacity={dimmed ? 0.1 : 0.85} />
        </mesh>
      ))}
    </group>
  )
}

function Thread({
  from,
  to,
  speed,
  dimmed,
  label,
}: {
  from: [number, number, number]
  to: [number, number, number]
  speed: number
  dimmed: boolean
  label: string
}) {
  const marker = useRef<Group>(null)
  const a = useMemo(() => new Vector3(...from), [from])
  const b = useMemo(() => new Vector3(...to), [to])
  const mid = useMemo(() => a.clone().add(b).multiplyScalar(0.5), [a, b])
  const len = a.distanceTo(b)
  const quat = useMemo(() => {
    const dir = b.clone().sub(a).normalize()
    return new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir)
  }, [a, b])
  useFrame(({ clock }) => {
    if (!marker.current || len < 1e-4) return
    const t = ((clock.elapsedTime * Math.abs(speed) * 0.35) % 1 + 1) % 1
    const u = speed >= 0 ? t : 1 - t
    marker.current.position.lerpVectors(a, b, u)
  })
  return (
    <group>
      <mesh position={mid.toArray()} quaternion={quat}>
        <cylinderGeometry args={[0.012, 0.012, len, 6]} />
        <meshStandardMaterial color={dimmed ? '#334155' : '#f8fafc'} />
      </mesh>
      <mesh ref={marker}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={dimmed ? 0 : 0.4} />
      </mesh>
      <WorldLabel position={[mid.x, mid.y + 0.08, mid.z + 0.05]} fontSize={0.09} color={dimmed ? '#64748b' : '#fde68a'}>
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
  from: [number, number, number]
  dir: [number, number, number]
  color: string
  label: string
  active: boolean
  onPick: () => void
}) {
  const end: [number, number, number] = [from[0] + dir[0], from[1] + dir[1], from[2] + dir[2]]
  return (
    <group onClick={(e) => { e.stopPropagation(); onPick() }}>
      <Thread from={from} to={end} speed={0} dimmed={!active} label={label} />
      <mesh position={end}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={color} emissive={active ? color : '#000'} emissiveIntensity={active ? 0.6 : 0} />
      </mesh>
    </group>
  )
}

export function DynamicsLab({ spec }: { spec: NonNullable<SceneSpec['dynamicsLab']> }) {
  const params = useDynamics((s) => s.params)
  const result = useDynamics((s) => s.result)
  const selected = useDynamics((s) => s.selected)
  const highlight = useDynamics((s) => s.highlight)
  const setSelected = useDynamics((s) => s.setSelected)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const touch = useSession((s) => s.touch)
  const q = result.solution
  const focus = spec.focus ?? selected
  const dim = (id: number) => (focus != null && focus !== id ? true : false)
  const alpha = params.alpha
  const phase = useRef(0)
  const travelRef = useRef(0)
  useFrame((_, dt) => {
    if (result.status === 'moving') phase.current += dt
    travelRef.current = result.status === 'moving' ? Math.sin(phase.current * 0.7) * 0.18 : 0
  })
  const travel = travelRef.current

  const pick = (id: number) => {
    setSelected(id)
    touch(`body-${id}`)
  }

  const inclineX = 1.55
  const inclineY = 0.15
  const blockShift = travel * Math.sign(q.a1 || 1)

  return (
    <group position={[0, -0.2, 0]} scale={0.92}>
      <mesh position={[inclineX, inclineY + 0.55, 0]} rotation={[0, 0, alpha - Math.PI / 2]}>
        <boxGeometry args={[2.4, 0.06, 0.7]} />
        <meshStandardMaterial color="#334155" side={DoubleSide} />
      </mesh>
      <WorldLabel position={[2.35, 0.15, 0.2]} fontSize={0.12}>{`α`}</WorldLabel>

      <group
        position={[
          inclineX + 0.55 + blockShift * Math.cos(alpha),
          inclineY + 0.72 + blockShift * Math.sin(alpha),
          0.15,
        ]}
        onClick={(e) => { e.stopPropagation(); pick(1) }}
      >
        <mesh>
          <boxGeometry args={[0.28, 0.2, 0.22]} />
          <meshStandardMaterial color={BODY_COLOR[0]} transparent opacity={dim(1) ? 0.16 : 1} />
        </mesh>
        <WorldLabel position={[0, 0.22, 0]} fontSize={0.1}>1</WorldLabel>
      </group>

      <group
        position={[
          inclineX - 0.15 + blockShift * Math.cos(alpha),
          inclineY + 1.15 + blockShift * Math.sin(alpha),
          0.15,
        ]}
      >
        <Pulley
          radius={0.22}
          inner={0.08}
          color={BODY_COLOR[1]}
          spin={result.status === 'moving' ? q.e2 : 0}
          dimmed={dim(2)}
          onPick={() => pick(2)}
        />
        <mesh position={[0.16, 0, 0.08]}>
          <boxGeometry args={[0.08, 0.03, 0.03]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        <WorldLabel position={[0, 0.32, 0]} fontSize={0.1}>2</WorldLabel>
      </group>

      {(
        [
          [3, 0.55, 2.15, params.R3, params.r3, q.e3],
          [4, 0.55, 1.25, params.R4, params.r4, q.e4],
          [6, -1.15, 2.15, params.R6, params.r6, q.e6],
          [8, -1.15, 0.55, params.R8, params.r8, q.e8],
        ] as const
      ).map(([id, x, y, R, r, spin]) => (
        <group key={id} position={[x, y, 0]}>
          <Pulley radius={R} inner={r} color={BODY_COLOR[id - 1]} spin={result.status === 'moving' ? spin : 0} dimmed={dim(id)} onPick={() => pick(id)} />
          <WorldLabel position={[0, R + 0.12, 0]} fontSize={0.1}>{String(id)}</WorldLabel>
        </group>
      ))}

      <group position={[-1.15, 1.35 - q.a7 * 0.02 * travel, 0]}>
        <Pulley radius={params.R7} inner={params.r7} color={BODY_COLOR[6]} spin={result.status === 'moving' ? q.e7 : 0} dimmed={dim(7)} onPick={() => pick(7)} />
        <WorldLabel position={[0, 0.38, 0]} fontSize={0.1}>7</WorldLabel>
      </group>

      <mesh
        position={[0.55, 0.55 - Math.max(0, q.a5) * 0.03 * travel, 0]}
        onClick={(e) => { e.stopPropagation(); pick(5) }}
      >
        <boxGeometry args={[0.26, 0.32, 0.22]} />
        <meshStandardMaterial color={BODY_COLOR[4]} transparent opacity={dim(5) ? 0.16 : 1} />
      </mesh>
      <WorldLabel position={[0.55, 0.28, 0.2]} fontSize={0.1}>5</WorldLabel>

      <mesh
        position={[-1.55, 0.05, 0]}
        onClick={(e) => { e.stopPropagation(); pick(9) }}
      >
        <boxGeometry args={[0.24, 0.3, 0.2]} />
        <meshStandardMaterial color={BODY_COLOR[8]} transparent opacity={dim(9) ? 0.16 : 1} />
      </mesh>
      <WorldLabel position={[-1.55, -0.2, 0.15]} fontSize={0.1}>9</WorldLabel>

      <group position={[-0.55, 0.15, 0]} onClick={(e) => { e.stopPropagation(); pick(10) }}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 24]} />
          <meshStandardMaterial color={BODY_COLOR[9]} transparent opacity={dim(10) ? 0.16 : 1} />
        </mesh>
        <WorldLabel position={[0, 0.28, 0]} fontSize={0.1}>10</WorldLabel>
      </group>
      <mesh position={[-0.55, 1.55, 0]}>
        <boxGeometry args={[0.28, 0.04, 0.16]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      <Thread from={[1.7, 0.85, 0.15]} to={[1.15, 1.2, 0.15]} speed={q.a1} dimmed={dim(1) && dim(2)} label="S1" />
      <Thread from={[1.05, 1.35, 0.15]} to={[0.75, 2.05, 0]} speed={2 * q.a1} dimmed={dim(2) && dim(3)} label="S2" />
      <Thread from={[0.55, 1.95, 0]} to={[0.55, 1.45, 0]} speed={q.e3 * params.r3} dimmed={dim(3) && dim(4)} label="S3" />
      <Thread from={[0.55, 1.05, 0]} to={[0.55, 0.72, 0]} speed={q.a5} dimmed={dim(4) && dim(5)} label="S4" />
      <Thread from={[0.35, 1.35, 0]} to={[-0.95, 2.05, 0]} speed={q.e4 * params.R4} dimmed={dim(4) && dim(6)} label="S5" />
      <Thread from={[-1.15, 1.95, 0]} to={[-1.15, 1.55, 0]} speed={q.e6 * params.r6} dimmed={dim(6) && dim(7)} label="S6" />
      <Thread from={[-0.95, 1.25, 0]} to={[-0.95, 0.75, 0]} speed={q.e8 * params.R8} dimmed={dim(7) && dim(8)} label="S7" />
      <Thread from={[-1.35, 1.25, 0]} to={[-1.35, 0.75, 0]} speed={q.e8 * params.R8} dimmed={dim(7) && dim(8)} label="S8" />
      <Thread from={[-1.25, 0.4, 0]} to={[-1.55, 0.22, 0]} speed={q.a9} dimmed={dim(8) && dim(9)} label="S9" />
      <Thread from={[-1.05, 0.4, 0]} to={[-0.7, 0.25, 0]} speed={q.a10} dimmed={dim(8) && dim(10)} label="S10" />
      <Thread from={[-0.4, 0.25, 0]} to={[-0.55, 1.5, 0]} speed={0} dimmed={dim(10)} label="S11" />

      {focus != null && (
        <FbdVectors
          element={focus}
          highlight={highlight}
          missing={spec.missingVector}
          onPick={(id) => {
            setHighlight(id)
            touch(id)
          }}
        />
      )}
      {spec.mode === 'constraints' && (
        <WorldLabel position={[0.1, 2.55, 0]} fontSize={0.11} color="#67e8f9">
          {focus === 10 ? '2 ε10 r10 = ε8 r8' : focus === 7 ? 'a7 = ε7 r7 − ε6 r6' : '2 ε2 r2 = ε3 R3'}
        </WorldLabel>
      )}
      <mesh position={[0, -0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.2, 32]} />
        <meshStandardMaterial color="#0b1220" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function FbdVectors({
  element,
  highlight,
  missing,
  onPick,
}: {
  element: number
  highlight: string | null
  missing?: string
  onPick: (id: string) => void
}) {
  const vectors = fbdVectors(element)
  return (
    <group position={[1.7, 1.6, 0.4]}>
      {vectors.map((item) => (
        item.id === missing ? (
          <mesh
            key={item.id}
            position={[item.dir[0], item.dir[1], item.dir[2]]}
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
          from={[0, 0, 0]}
          dir={item.dir}
          color={item.color}
          label={item.id}
          active={!highlight || highlight === item.id}
          onPick={() => onPick(item.id)}
        />
        )
      ))}
      <WorldLabel position={[0, -0.55, 0]} fontSize={0.1}>
        {`element ${element}`}
      </WorldLabel>
    </group>
  )
}

function fbdVectors(element: number): { id: string; dir: [number, number, number]; color: string }[] {
  const table: Record<number, { id: string; dir: [number, number, number]; color: string }[]> = {
    1: [
      { id: 'S1', dir: [-0.45, 0.2, 0], color: '#fde68a' },
      { id: 'T1', dir: [-0.35, 0.15, 0], color: '#fb7185' },
      { id: 'N1', dir: [0.1, 0.45, 0], color: '#67e8f9' },
      { id: 'G1', dir: [0, -0.5, 0], color: '#f8fafc' },
      { id: 'a1', dir: [0.45, -0.2, 0], color: '#4ade80' },
    ],
    2: [
      { id: 'S1', dir: [0.4, -0.15, 0], color: '#fde68a' },
      { id: 'S2', dir: [-0.4, 0.2, 0], color: '#fde68a' },
      { id: 'T2', dir: [-0.35, 0.12, 0], color: '#fb7185' },
      { id: 'N2', dir: [0.08, 0.42, 0], color: '#67e8f9' },
      { id: 'G2', dir: [0, -0.48, 0], color: '#f8fafc' },
      { id: 'e2', dir: [0.3, 0.3, 0], color: '#4ade80' },
    ],
    3: [
      { id: 'S2', dir: [0.4, -0.25, 0], color: '#fde68a' },
      { id: 'S3', dir: [0, -0.45, 0], color: '#fde68a' },
      { id: 'R3x', dir: [0.4, 0, 0], color: '#67e8f9' },
      { id: 'R3y', dir: [0, 0.45, 0], color: '#67e8f9' },
    ],
    4: [
      { id: 'S3', dir: [0.15, 0.4, 0], color: '#fde68a' },
      { id: 'S5', dir: [-0.2, 0.4, 0], color: '#fde68a' },
      { id: 'S4', dir: [0, -0.4, 0], color: '#fde68a' },
      { id: 'R4y', dir: [0.35, 0.2, 0], color: '#67e8f9' },
    ],
    5: [
      { id: 'S4', dir: [0, 0.45, 0], color: '#fde68a' },
      { id: 'G5', dir: [0, -0.45, 0], color: '#f8fafc' },
      { id: 'a5', dir: [0.3, 0.3, 0], color: '#4ade80' },
    ],
    6: [
      { id: 'S5', dir: [0.15, -0.4, 0], color: '#fde68a' },
      { id: 'S6', dir: [-0.15, -0.4, 0], color: '#fde68a' },
      { id: 'R6y', dir: [0, 0.45, 0], color: '#67e8f9' },
    ],
    7: [
      { id: 'S6', dir: [0, 0.45, 0], color: '#fde68a' },
      { id: 'S7', dir: [0.25, -0.4, 0], color: '#fde68a' },
      { id: 'S8', dir: [-0.25, -0.4, 0], color: '#fde68a' },
      { id: 'a7', dir: [0.35, -0.2, 0], color: '#4ade80' },
    ],
    8: [
      { id: 'S7', dir: [0.2, 0.4, 0], color: '#fde68a' },
      { id: 'S8', dir: [-0.2, 0.4, 0], color: '#fde68a' },
      { id: 'S9', dir: [-0.15, -0.4, 0], color: '#fde68a' },
      { id: 'S10', dir: [0.15, -0.4, 0], color: '#fde68a' },
      { id: 'R8y', dir: [0.4, 0.1, 0], color: '#67e8f9' },
    ],
    9: [
      { id: 'S9', dir: [0, 0.45, 0], color: '#fde68a' },
      { id: 'G9', dir: [0, -0.45, 0], color: '#f8fafc' },
      { id: 'a9', dir: [0.3, 0.25, 0], color: '#4ade80' },
    ],
    10: [
      { id: 'S10', dir: [-0.2, 0.4, 0], color: '#fde68a' },
      { id: 'S11', dir: [0.2, 0.4, 0], color: '#fde68a' },
      { id: 'G10', dir: [0, -0.45, 0], color: '#f8fafc' },
      { id: 'a10', dir: [0.3, -0.25, 0], color: '#4ade80' },
    ],
  }
  return table[element] ?? []
}

