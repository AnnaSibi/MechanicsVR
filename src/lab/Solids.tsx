import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry, DoubleSide, Quaternion, Vector3 } from 'three'
import type { PairRef, SarrusKind, SolidKind, TripleRef } from '../curriculum/types'
import {
  add,
  cross,
  fmt,
  length,
  projectOnDir,
  sarrusCrossMinus,
  sarrusCrossPlus,
  scalarTriple,
  sub,
  type Vec3,
} from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { AXIS, lookAlong, v3 } from './math3'
import { VectorArrow } from './VectorArrow'
import { WorldLabel } from './WorldLabel'
import { TENSOR_ANCHOR, usePointDrag } from './Interactives'

function poseVec(pose?: Pose): Vec3 {
  if (!pose) return [0, 0, 0]
  return sub(pose.to, pose.from)
}

function poseOrigin(pose?: Pose): Vec3 {
  return pose?.from ?? [0, 0, 0]
}

function quad(p0: Vector3, p1: Vector3, p2: Vector3, p3: Vector3): BufferGeometry {
  const g = new BufferGeometry()
  const v = new Float32Array([
    ...p0.toArray(),
    ...p1.toArray(),
    ...p2.toArray(),
    ...p0.toArray(),
    ...p2.toArray(),
    ...p3.toArray(),
  ])
  g.setAttribute('position', new BufferAttribute(v, 3))
  g.computeVertexNormals()
  return g
}

function tri(p0: Vector3, p1: Vector3, p2: Vector3): BufferGeometry {
  const g = new BufferGeometry()
  const v = new Float32Array([...p0.toArray(), ...p1.toArray(), ...p2.toArray()])
  g.setAttribute('position', new BufferAttribute(v, 3))
  g.computeVertexNormals()
  return g
}

export function ParallelogramFill({
  spec,
  poses,
  color,
  opacity = 0.28,
}: {
  spec: PairRef
  poses: Record<string, Pose>
  color?: string
  opacity?: number
}) {
  const a = poses[spec.aId]
  const b = poses[spec.bId]
  const geometry = useMemo(() => {
    if (!a || !b) return new BufferGeometry()
    const o = poseOrigin(a)
    const ua = poseVec(a)
    const vb = poseVec(b)
    return quad(v3(o), v3(add(o, ua)), v3(add(o, add(ua, vb))), v3(add(o, vb)))
  }, [a, b])
  if (!a || !b) return null
  const fill = color ?? spec.color ?? '#ff8ad4'
  return (
    <mesh geometry={geometry} raycast={() => null}>
      <meshStandardMaterial
        color={fill}
        emissive={fill}
        emissiveIntensity={0.22}
        transparent
        opacity={opacity}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

export function ParallelepipedFill({
  spec,
  poses,
  color,
}: {
  spec: TripleRef
  poses: Record<string, Pose>
  color?: string
}) {
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const cP = poses[spec.cId]
  const faces = useMemo(() => {
    if (!aP || !bP || !cP) return []
    const o = poseOrigin(aP)
    const a = poseVec(aP)
    const b = poseVec(bP)
    const c = poseVec(cP)
    const O = v3(o)
    const A = v3(add(o, a))
    const B = v3(add(o, b))
    const C = v3(add(o, c))
    const AB = v3(add(o, add(a, b)))
    const AC = v3(add(o, add(a, c)))
    const BC = v3(add(o, add(b, c)))
    const ABC = v3(add(o, add(add(a, b), c)))
    return [
      quad(O, A, AB, B),
      quad(C, AC, ABC, BC),
      quad(O, B, BC, C),
      quad(A, AB, ABC, AC),
      quad(O, C, AC, A),
      quad(B, BC, ABC, AB),
    ]
  }, [aP, bP, cP])
  if (!aP || !bP || !cP) return null
  const hot = useSession((s) => s.steps[s.stepIndex]?.goal.type === 'triple-volume')
  const fill = color ?? (hot ? '#9af7ff' : '#66f0ff')
  return (
    <group>
      {faces.map((g, i) => (
        <mesh key={i} geometry={g} raycast={() => null}>
          <meshStandardMaterial
            color={fill}
            emissive={fill}
            emissiveIntensity={hot ? 0.62 : 0.16}
            transparent
            opacity={hot ? 0.38 : 0.18}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

export function FaceShadows({ spec, poses }: { spec: PairRef; poses: Record<string, Pose> }) {
  const touch = useSession((s) => s.touch)
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  if (!aP || !bP) return null
  const o = poseOrigin(aP)
  const a = poseVec(aP)
  const b = poseVec(bP)
  const corners = [o, add(o, a), add(o, add(a, b)), add(o, b)]
  const yz = corners.map((p) => v3([0, p[1], p[2]]))
  const xz = corners.map((p) => v3([p[0], 0, p[2]]))
  const xy = corners.map((p) => v3([p[0], p[1], 0]))
  const faces = [
    { pts: yz, color: AXIS.x, id: 'shadow-yz' },
    { pts: xz, color: AXIS.y, id: 'shadow-xz' },
    { pts: xy, color: AXIS.z, id: 'shadow-xy' },
  ]
  return (
    <group>
      {faces.map((f) => (
        <mesh
          key={f.id}
          geometry={quad(f.pts[0], f.pts[1], f.pts[2], f.pts[3])}
          onClick={(e) => {
            e.stopPropagation()
            touch(f.id)
          }}
        >
          <meshStandardMaterial
            color={f.color}
            emissive={f.color}
            emissiveIntensity={0.45}
            transparent
            opacity={0.38}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

export function LiveCross({
  poses,
  swapped,
  dim,
}: {
  poses: Record<string, Pose>
  swapped: boolean
  dim: 2 | 3
}) {
  const a = poses.a
  const b = poses.b
  if (!a || !b) return null
  const ua = poseVec(a)
  const vb = poseVec(b)
  const n = swapped ? cross(vb, ua) : cross(ua, vb)
  const from = poseOrigin(a)
  const to = add(from, n)
  const label = swapped ? 'b×a' : 'a×b'
  if (length(n) < 0.12) {
    return (
      <group>
        <mesh position={from} pointerEventsType={{ deny: 'grab' }}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.55} />
        </mesh>
        <WorldLabel position={[from[0], from[1] + 0.38, from[2]]} color="#ffd166">
          {`${label} ≈ 0`}
        </WorldLabel>
      </group>
    )
  }
  return (
    <VectorArrow
      spec={{
        id: 'cross',
        from,
        to,
        color: '#ffd166',
        label,
      }}
      pose={{ from, to }}
      dim={dim}
      active={false}
    />
  )
}

const COMPONENT_AXES = [
  { i: 0 as const, name: 'x', sub: 'ₓ', color: AXIS.x },
  { i: 1 as const, name: 'y', sub: 'ᵧ', color: AXIS.y },
  { i: 2 as const, name: 'z', sub: '_z', color: AXIS.z },
]

function compLabel(n: number): string {
  const mag = Math.abs(n)
  const digits = mag < 0.005 ? 0 : mag < 1 ? 2 : Math.abs(n - Math.round(n)) < 0.05 ? 0 : 1
  return fmt(n, digits).replace('-', '−')
}

function ComponentCard({
  letter,
  color,
  value,
  y,
}: {
  letter: string
  color: string
  value: Vec3
  y: number
}) {
  return (
    <group position={[0, y, 0]}>
      <mesh position={[-1.35, -0.22, -0.06]}>
        <boxGeometry args={[2.55, 1.42, 0.03]} />
        <meshStandardMaterial color="#0c1422" transparent opacity={0.78} />
      </mesh>
      <WorldLabel position={[-1.2, 0.26, 0.04]} fontSize={0.15} color={color}>
        {`${letter} = (${compLabel(value[0])}, ${compLabel(value[1])}, ${compLabel(value[2])})`}
      </WorldLabel>
      {COMPONENT_AXES.map((axis, index) => {
        const component = value[axis.i] ?? 0
        const quiet = Math.abs(component) < 0.05
        const len = quiet ? 0.14 : Math.min(1.55, Math.abs(component) * 0.3)
        const row = -0.12 - index * 0.32
        return (
          <group key={axis.name} position={[0, row, 0]}>
            <mesh position={[-0.72 - len / 2, 0, 0]}>
              <boxGeometry args={[len, 0.09, 0.045]} />
              <meshStandardMaterial
                color={axis.color}
                emissive={axis.color}
                emissiveIntensity={quiet ? 0.05 : 0.4}
                transparent
                opacity={quiet ? 0.28 : 0.95}
              />
            </mesh>
            <WorldLabel position={[-0.22, 0, 0.05]} fontSize={0.12} color={axis.color}>
              {`${letter}${axis.sub}=${compLabel(component)}`}
            </WorldLabel>
          </group>
        )
      })}
    </group>
  )
}

/** Lewa karta: u góry a, u dołu b. Odbicie tablicy a⊗b stojącej po prawej. */
export function ComponentPanel({
  poses,
  aId,
  bId,
}: {
  poses: Record<string, Pose>
  aId: string
  bId: string
}) {
  const a = poses[aId]
  const b = poses[bId]
  if (!a || !b) return null
  return (
    <group position={[-TENSOR_ANCHOR[0], TENSOR_ANCHOR[1], TENSOR_ANCHOR[2]]}>
      <ComponentCard letter="a" color="#ffd166" value={poseVec(a)} y={0.85} />
      <ComponentCard letter="b" color="#66f0ff" value={poseVec(b)} y={-0.85} />
    </group>
  )
}

export function ComponentChain({ poses, dim }: { poses: Record<string, Pose>; dim: 2 | 3 }) {
  const a = poses.a
  const b = poses.b
  if (!a || !b) return null
  const n = cross(poseVec(a), poseVec(b))
  const o: Vec3 = [0, 0, 0]
  const x: Vec3 = [n[0], 0, 0]
  const xy: Vec3 = [n[0], n[1], 0]
  return (
    <>
      <VectorArrow
        spec={{ id: 'chain-x', from: o, to: x, color: AXIS.x, label: `${n[0] >= 0 ? '' : '−'}${Math.abs(n[0]).toFixed(0)} î` }}
        pose={{ from: o, to: x }}
        dim={dim}
        active={false}
      />
      <VectorArrow
        spec={{ id: 'chain-y', from: x, to: xy, color: AXIS.y, label: `${n[1] >= 0 ? '' : '−'}${Math.abs(n[1]).toFixed(0)} ĵ` }}
        pose={{ from: x, to: xy }}
        dim={dim}
        active={false}
      />
      <VectorArrow
        spec={{ id: 'chain-z', from: xy, to: n, color: AXIS.z, label: `${n[2] >= 0 ? '' : '−'}${Math.abs(n[2]).toFixed(0)} k̂` }}
        pose={{ from: xy, to: n }}
        dim={dim}
        active={false}
      />
      <VectorArrow
        spec={{ id: 'chain-sum', from: o, to: n, color: '#ffd166', label: 'a×b', opacity: 0.45, dashed: true }}
        pose={{ from: o, to: n }}
        dim={dim}
        active={false}
      />
    </>
  )
}

export function HeightLine({ spec, poses }: { spec: TripleRef; poses: Record<string, Pose> }) {
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const cP = poses[spec.cId]
  if (!aP || !bP || !cP) return null
  const o = poseOrigin(aP)
  const n = cross(poseVec(aP), poseVec(bP))
  const c = poseVec(cP)
  const foot = add(o, sub(c, projectOnDir(c, n)))
  const tip = add(o, c)
  const quat = lookAlong(v3(sub(tip, foot)))
  const h = length(sub(tip, foot))
  if (h < 0.05) return null
  return (
    <group>
      <mesh position={v3(foot).add(v3(sub(tip, foot)).multiplyScalar(0.5)).toArray()} quaternion={quat}>
        <cylinderGeometry args={[0.025, 0.025, h, 8]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} wireframe />
      </mesh>
      <WorldLabel position={v3(foot).toArray()} fontSize={0.16} color="#f8fafc">
        h
      </WorldLabel>
    </group>
  )
}

export function LidCopy({
  spec,
  poses,
  lid,
}: {
  spec: PairRef
  poses: Record<string, Pose>
  lid: Vec3
}) {
  const a = poses[spec.aId]
  const b = poses[spec.bId]
  const handle = useSession((s) => s.steps[s.stepIndex]?.scene.points.find((p) => p.id === 'lid-handle'))
  const setGrabHover = useSession((s) => s.setGrabHover)
  const { handlers, drag } = usePointDrag('lid-handle', handle ?? {})
  if (!a || !b) return null
  const ua = poseVec(a)
  const vb = poseVec(b)
  const p0 = v3(lid)
  const p1 = v3(add(lid, ua))
  const p2 = v3(add(lid, add(ua, vb)))
  const p3 = v3(add(lid, vb))
  const edges = [p0, p1, p2, p3]
  const normal = new Vector3().crossVectors(v3(ua), v3(vb))
  const ringQuat =
    normal.lengthSq() > 1e-8
      ? new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), normal.normalize())
      : new Quaternion()
  const mid = p0.clone().add(p2).multiplyScalar(0.5)
  return (
    <group>
      {drag && (
        <mesh renderOrder={-10} {...handlers}>
          <sphereGeometry args={[80, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
        </mesh>
      )}
      <mesh
        geometry={quad(p0, p1, p2, p3)}
        {...handlers}
        onPointerOver={() => {
          document.body.style.cursor = 'grab'
          setGrabHover(true)
        }}
        onPointerOut={() => {
          if (!drag) document.body.style.cursor = 'default'
          setGrabHover(false)
        }}
      >
        <meshStandardMaterial
          color="#5dff8a"
          emissive="#5dff8a"
          emissiveIntensity={drag ? 0.45 : 0.18}
          transparent
          opacity={drag ? 0.38 : 0.22}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {edges.map((from, i) => {
        const to = edges[(i + 1) % edges.length]!
        const dir = to.clone().sub(from)
        const len = dir.length()
        if (len < 1e-4) return null
        return (
          <mesh key={i} position={from.clone().add(to).multiplyScalar(0.5).toArray()} quaternion={lookAlong(dir)}>
            <cylinderGeometry args={[0.016, 0.016, len, 8]} />
            <meshStandardMaterial color="#e7fff2" emissive="#5dff8a" emissiveIntensity={drag ? 0.8 : 0.45} />
          </mesh>
        )
      })}
      <mesh position={p0.toArray()} quaternion={ringQuat} {...handlers}>
        <torusGeometry args={[0.16, 0.018, 10, 28]} />
        <meshStandardMaterial color="#e7fff2" emissive="#5dff8a" emissiveIntensity={drag ? 0.9 : 0.55} />
      </mesh>
      <WorldLabel position={mid.toArray()} fontSize={0.13} color="#d8ffe8">
        podstawa
      </WorldLabel>
    </group>
  )
}

function TetraMesh({ o, a, b, c, color, id }: { o: Vec3; a: Vec3; b: Vec3; c: Vec3; color: string; id: string }) {
  const touch = useSession((s) => s.touch)
  const O = v3(o)
  const A = v3(add(o, a))
  const B = v3(add(o, b))
  const C = v3(add(o, c))
  const faces = [tri(O, A, B), tri(O, A, C), tri(O, B, C), tri(A, B, C)]
  return (
    <group
      onClick={(e) => {
        e.stopPropagation()
        touch(id)
      }}
    >
      {faces.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.25}
            transparent
            opacity={0.4}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function PrismHalf({ o, a, b, c, color, id }: { o: Vec3; a: Vec3; b: Vec3; c: Vec3; color: string; id: string }) {
  const touch = useSession((s) => s.touch)
  const O = v3(o)
  const A = v3(add(o, a))
  const B = v3(add(o, b))
  const C = v3(add(o, c))
  const AC = v3(add(o, add(a, c)))
  const BC = v3(add(o, add(b, c)))
  const faces = [
    tri(O, A, B),
    tri(C, AC, BC),
    quad(O, A, AC, C),
    quad(O, B, BC, C),
    quad(A, B, BC, AC),
  ]
  return (
    <group
      onClick={(e) => {
        e.stopPropagation()
        touch(id)
      }}
    >
      {faces.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.22}
            transparent
            opacity={0.35}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

export function FractionSolids({
  kinds,
  spec,
  poses,
}: {
  kinds: SolidKind[]
  spec: TripleRef
  poses: Record<string, Pose>
}) {
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const cP = poses[spec.cId]
  if (!aP || !bP || !cP) return null
  const a = poseVec(aP)
  const b = poseVec(bP)
  const c = poseVec(cP)
  const o: Vec3 = [0, 0, 0]
  return (
    <group>
      {kinds.includes('1') && (
        <group
          onClick={(e) => {
            e.stopPropagation()
            useSession.getState().touch('solid-1')
          }}
        >
          <ParallelepipedFill spec={spec} poses={poses} color="#ffd166" />
          <WorldLabel position={[1.2, 2.4, 0]} fontSize={0.22} color="#ffd166">
            1
          </WorldLabel>
        </group>
      )}
      {kinds.includes('1/2') && (
        <group position={kinds.length > 1 ? [5.4, 0, 0] : [0, 0, 0]}>
          <PrismHalf o={o} a={a} b={b} c={c} color="#66f0ff" id="solid-half" />
          <WorldLabel position={[1.1, 2.2, 0]} fontSize={0.22} color="#66f0ff">
            1/2
          </WorldLabel>
        </group>
      )}
      {kinds.includes('1/6') && (
        <group position={kinds.length > 1 ? [10.2, 0, 0] : [0, 0, 0]}>
          <TetraMesh o={o} a={a} b={b} c={c} color="#ff8ad4" id="solid-sixth" />
          <WorldLabel position={[0.6, 2, 0]} fontSize={0.22} color="#ff8ad4">
            1/6
          </WorldLabel>
        </group>
      )}
    </group>
  )
}

export function DemoOrbitB({ poses }: { poses: Record<string, Pose> }) {
  const setPoseSilent = useSession((s) => s.setPoseSilent)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const to: Vec3 = [Math.sin(t * 0.55) * 2.1, 1.1 + Math.cos(t * 0.55) * 0.7, 1.6 + Math.sin(t * 0.4) * 0.8]
    const from = poses.b?.from ?? [0, 0, 0]
    setPoseSilent('b', { from, to })
  })
  return null
}

const CROSS_ROWS = [
  ['î', 'ĵ', 'k̂'],
  ['1', '2', '0'],
  ['0', '1', '2'],
]

const TRIPLE_ROWS = [
  ['2', '0', '1'],
  ['3', '0', '−1'],
  ['−1', '3', '0'],
]

function cell(n: number): string {
  const r = Math.round(n)
  if (Math.abs(n - r) < 1e-6) return String(Object.is(r, -0) ? 0 : r)
  return n.toFixed(1)
}

function poseDisp(pose?: Pose): Vec3 {
  if (!pose) return [0, 0, 0]
  return sub(pose.to, pose.from)
}

export function SarrusBoard({ kind, poses }: { kind: SarrusKind; poses: Record<string, Pose> }) {
  const isCross = kind.startsWith('cross')
  const a = poseDisp(poses.a)
  const b = poseDisp(poses.b)
  const c = poseDisp(poses.c)
  const hasLive = Boolean(poses.a && poses.b && (isCross || poses.c))
  const rows = isCross
    ? hasLive
      ? [
          ['î', 'ĵ', 'k̂'],
          [cell(a[0]), cell(a[1]), cell(a[2])],
          [cell(b[0]), cell(b[1]), cell(b[2])],
        ]
      : CROSS_ROWS
    : hasLive
      ? [
          [cell(a[0]), cell(a[1]), cell(a[2])],
          [cell(b[0]), cell(b[1]), cell(b[2])],
          [cell(c[0]), cell(c[1]), cell(c[2])],
        ]
      : TRIPLE_ROWS
  const copy = kind === 'cross-copy' || kind === 'cross-plus' || kind === 'cross-minus' || kind === 'cross-result' || kind === 'triple'
  const plus = kind === 'cross-plus' || kind === 'cross-result' || kind === 'triple'
  const minus = kind === 'cross-minus' || kind === 'cross-result' || kind === 'triple'
  const extra = copy ? rows.map((r) => r.slice(0, 2)) : []
  const title = isCross ? 'det [ î ĵ k̂ ; a ; b ]' : 'det [ a ; b ; c ]'
  const n = cross(a, b)
  const S = scalarTriple(a, b, c)
  const plusV = sarrusCrossPlus(a, b)
  const minusV = sarrusCrossMinus(a, b)
  const plusText = isCross
    ? `S₊ = ${cell(plusV[0])}î + ${cell(plusV[1])}ĵ + ${cell(plusV[2])}k̂`
    : `S₊ = ${cell(a[0])}·${cell(b[1])}·${cell(c[2])} + ${cell(a[1])}·${cell(b[2])}·${cell(c[0])} + ${cell(a[2])}·${cell(b[0])}·${cell(c[1])}`
  const minusText = isCross
    ? `S₋ = ${cell(minusV[0])}î + ${cell(minusV[1])}ĵ + ${cell(minusV[2])}k̂`
    : `S₋ = ${cell(a[2])}·${cell(b[1])}·${cell(c[0])} + ${cell(a[0])}·${cell(b[2])}·${cell(c[1])} + ${cell(a[1])}·${cell(b[0])}·${cell(c[2])}`
  const result = isCross
    ? `S₊ − S₋ = ${cell(n[0])}î ${n[1] < 0 ? '−' : '+'} ${cell(Math.abs(n[1]))}ĵ ${n[2] < 0 ? '−' : '+'} ${cell(Math.abs(n[2]))}k̂`
    : `S₊ − S₋ = ${cell(S)}`
  return (
    <group position={[5.4, 2.6, 0]}>
      <mesh position={[1.1, -0.15, -0.04]}>
        <boxGeometry args={[3.4, 2.4, 0.06]} />
        <meshStandardMaterial color="#0b1220" transparent opacity={0.92} />
      </mesh>
      <WorldLabel position={[1.1, 0.95, 0.04]} fontSize={0.13} color="#67e8f9">
        {title}
      </WorldLabel>
      {rows.map((row, i) =>
        row.map((cell, j) => (
          <WorldLabel key={`${i}${j}`} position={[j * 0.42, 0.45 - i * 0.32, 0.04]} fontSize={0.14} color="#e8eef8">
            {cell}
          </WorldLabel>
        )),
      )}
      {copy &&
        extra.map((row, i) =>
          row.map((cell, j) => (
            <WorldLabel key={`e${i}${j}`} position={[1.4 + j * 0.42, 0.45 - i * 0.32, 0.04]} fontSize={0.14} color="#9aa7c2">
              {cell}
            </WorldLabel>
          )),
        )}
      {plus && (
        <WorldLabel position={[1.1, -0.6, 0.04]} fontSize={0.11} color="#5dff8a">
          {plusText}
        </WorldLabel>
      )}
      {minus && (
        <WorldLabel position={[1.1, -0.82, 0.04]} fontSize={0.11} color="#ff6b6b">
          {minusText}
        </WorldLabel>
      )}
      {(kind === 'cross-result' || kind === 'triple') && (
        <WorldLabel position={[1.1, -1.08, 0.04]} fontSize={0.12} color="#ffd166">
          {result}
        </WorldLabel>
      )}
    </group>
  )
}
