import { Billboard, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BufferAttribute, BufferGeometry, DoubleSide, Quaternion, Vector3 } from 'three'
import type { PairRef, SarrusKind, SolidKind, TripleRef } from '../curriculum/types'
import {
  add,
  cross,
  dot,
  fmt,
  length,
  scale,
  projectOnDir,
  sarrusCrossMinus,
  sarrusCrossPlus,
  scalarTriple,
  sub,
  type Vec3,
} from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { FONT } from './font'
import { CROSS_MINORS, minorDeterminant } from './crossMinor'
import { layoutSubscripts } from './subIndex'
import { AXIS, lookAlong, v3 } from './math3'
import { bivectorAxes } from './bivectorAxes'
import { OrientedEdges } from './orientedEdges'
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

function setQuadInArray(
  arr: Float32Array,
  offset: number,
  p0: Vector3,
  p1: Vector3,
  p2: Vector3,
  p3: Vector3,
) {
  // Triangle 1: p0, p1, p2
  arr[offset] = p0.x; arr[offset + 1] = p0.y; arr[offset + 2] = p0.z
  arr[offset + 3] = p1.x; arr[offset + 4] = p1.y; arr[offset + 5] = p1.z
  arr[offset + 6] = p2.x; arr[offset + 7] = p2.y; arr[offset + 8] = p2.z
  // Triangle 2: p0, p2, p3
  arr[offset + 9] = p0.x; arr[offset + 10] = p0.y; arr[offset + 11] = p0.z
  arr[offset + 12] = p2.x; arr[offset + 13] = p2.y; arr[offset + 14] = p2.z
  arr[offset + 15] = p3.x; arr[offset + 16] = p3.y; arr[offset + 17] = p3.z
}

function setTriInArray(arr: Float32Array, offset: number, p0: Vector3, p1: Vector3, p2: Vector3) {
  arr[offset] = p0.x; arr[offset + 1] = p0.y; arr[offset + 2] = p0.z
  arr[offset + 3] = p1.x; arr[offset + 4] = p1.y; arr[offset + 5] = p1.z
  arr[offset + 6] = p2.x; arr[offset + 7] = p2.y; arr[offset + 8] = p2.z
}

export function useQuadGeometry(p0: Vector3, p1: Vector3, p2: Vector3, p3: Vector3): BufferGeometry {
  const geometry = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(18), 3))
    return g
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  const attr = geometry.getAttribute('position') as BufferAttribute
  const pos = attr.array as Float32Array
  setQuadInArray(pos, 0, p0, p1, p2, p3)
  attr.needsUpdate = true
  geometry.computeVertexNormals()

  return geometry
}

function useParallelepipedGeometry(
  O: Vector3,
  A: Vector3,
  B: Vector3,
  C: Vector3,
  AB: Vector3,
  AC: Vector3,
  BC: Vector3,
  ABC: Vector3,
): BufferGeometry {
  const geometry = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(108), 3))
    return g
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  const attr = geometry.getAttribute('position') as BufferAttribute
  const pos = attr.array as Float32Array
  setQuadInArray(pos, 0, O, A, AB, B)
  setQuadInArray(pos, 18, C, AC, ABC, BC)
  setQuadInArray(pos, 36, O, B, BC, C)
  setQuadInArray(pos, 54, A, AB, ABC, AC)
  setQuadInArray(pos, 72, O, C, AC, A)
  setQuadInArray(pos, 90, B, BC, ABC, AB)
  attr.needsUpdate = true
  geometry.computeVertexNormals()

  return geometry
}

function pairCorners(a: Pose, b: Pose): [Vector3, Vector3, Vector3, Vector3] {
  const o = poseOrigin(a)
  const ua = poseVec(a)
  const vb = poseVec(b)
  return [v3(o), v3(add(o, ua)), v3(add(o, add(ua, vb))), v3(add(o, vb))]
}

export function ParallelogramFill({
  spec,
  poses,
  color,
  opacity = 0.28,
  arrows = false,
}: {
  spec: PairRef
  poses: Record<string, Pose>
  color?: string
  opacity?: number
  arrows?: boolean
}) {
  const a = poses[spec.aId]
  const b = poses[spec.bId]
  const [p0, p1, p2, p3] = a && b ? pairCorners(a, b) : [new Vector3(), new Vector3(), new Vector3(), new Vector3()]
  const geometry = useQuadGeometry(p0, p1, p2, p3)
  if (!a || !b) return null
  const corners = pairCorners(a, b)
  const fill = color ?? spec.color ?? '#ff8ad4'
  return (
    <group>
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
      {arrows && <OrientedEdges corners={corners} />}
    </group>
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
  const hot = useSession((s) => s.steps[s.stepIndex]?.goal.type === 'triple-volume')
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const cP = poses[spec.cId]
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
  const geometry = useParallelepipedGeometry(O, A, B, C, AB, AC, BC, ABC)
  if (!aP || !bP || !cP) return null
  const signed = scalarTriple(poseVec(aP), poseVec(bP), poseVec(cP))
  const fill = color ?? (signed < -0.05 ? '#3d8dff' : '#ff3b4e')
  const glow = color ? 0.2 : signed < -0.05 ? 0.85 : signed > 0.05 ? 0.55 : 0.12
  return (
    <mesh geometry={geometry} raycast={() => null}>
      <meshStandardMaterial
        color={fill}
        emissive={fill}
        emissiveIntensity={hot ? Math.max(glow, 0.5) : glow}
        transparent
        opacity={hot ? 0.38 : 0.18}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

function ShadowFaceMesh({
  pts,
  color,
  hot,
  clickable,
  onClick,
}: {
  pts: Vector3[]
  color: string
  hot: boolean
  clickable: boolean
  onClick?: () => void
}) {
  const geometry = useQuadGeometry(pts[0], pts[1], pts[2], pts[3])
  return (
    <mesh
      geometry={geometry}
      raycast={clickable ? undefined : () => null}
      onClick={
        clickable && onClick
          ? (e) => {
              e.stopPropagation()
              onClick()
            }
          : undefined
      }
    >
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={hot ? 0.55 : 0.12}
        transparent
        opacity={hot ? 0.5 : 0.14}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

/** Czworościan o wierzchołkach O, A, B, C. */
export function TetrahedronFill({ spec, poses }: { spec: TripleRef; poses: Record<string, Pose> }) {
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const cP = poses[spec.cId]
  const o = poseOrigin(aP)
  const O = v3(o)
  const A = v3(add(o, poseVec(aP)))
  const B = v3(add(o, poseVec(bP)))
  const C = v3(add(o, poseVec(cP)))
  const geometry = useTetraGeometry(O, A, B, C)
  const edges = useMemo(() => {
    if (!aP || !bP || !cP) return []
    return [
      [O, A],
      [O, B],
      [O, C],
      [A, B],
      [A, C],
      [B, C],
    ] as [Vector3, Vector3][]
  }, [aP, bP, cP, O, A, B, C])
  if (!aP || !bP || !cP) return null
  const signed = scalarTriple(poseVec(aP), poseVec(bP), poseVec(cP))
  const fill = signed < -0.05 ? '#3d8dff' : '#ff3b4e'
  return (
    <group>
      <mesh geometry={geometry} raycast={() => null}>
        <meshStandardMaterial color={fill} emissive={fill} emissiveIntensity={0.4} transparent opacity={0.22} side={DoubleSide} depthWrite={false} />
      </mesh>
      {edges.map(([from, to], i) => {
        const dir = to.clone().sub(from)
        const len = dir.length()
        if (len < 1e-4) return null
        const mid = from.clone().add(to).multiplyScalar(0.5)
        return (
          <mesh key={`e${i}`} position={mid} quaternion={lookAlong(dir)} raycast={() => null}>
            <cylinderGeometry args={[0.02, 0.02, len, 8]} />
            <meshStandardMaterial color="#f8fafc" emissive="#f8fafc" emissiveIntensity={0.25} />
          </mesh>
        )
      })}
    </group>
  )
}

type WallId = 'yz' | 'xz' | 'xy'

function boardNum(n: number): string {
  const rounded = Math.round(n * 100) / 100
  const neg = rounded < -0.0005
  const mag = Math.abs(rounded)
  const body = Math.abs(mag - Math.round(mag)) < 0.001 ? String(Math.round(mag)) : String(Math.round(mag * 100) / 100)
  return neg ? `−${body}` : body
}

function IndexedRuns({
  text,
  fontSize,
  color,
}: {
  text: string
  fontSize: number
  color: string
}) {
  const runs = layoutSubscripts(text, fontSize)
  return (
    <group raycast={() => null}>
      {runs.map((run, index) => (
        <Text
          key={`${run.text}-${index}`}
          position={[run.center, run.sub ? -fontSize * 0.28 : 0, 0.02]}
          font={FONT}
          fontSize={run.size}
          color={color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={run.size * 0.08}
          outlineColor="#07090f"
        >
          {run.text}
        </Text>
      ))}
    </group>
  )
}

function MinorCard({
  anchor,
  color,
  title,
  headers,
  cells,
  detLine,
  areaLine,
  dimmed,
}: {
  anchor: [number, number, number]
  color: string
  title: string
  headers: [string, string]
  cells: [string, string, string, string]
  detLine: string
  areaLine: string
  dimmed: boolean
}) {
  const ink = dimmed ? '#94a3b8' : '#f8fafc'
  const head = dimmed ? '#64748b' : color
  const spots: [number, number, string][] = [
    [-0.4, 0.16, cells[0]],
    [0.4, 0.16, cells[1]],
    [-0.4, -0.2, cells[2]],
    [0.4, -0.2, cells[3]],
  ]
  return (
    <Billboard position={anchor} follow>
      <group raycast={() => null}>
        <mesh position={[0, 0, -0.04]} renderOrder={3}>
          <planeGeometry args={[2.05, 1.72]} />
          <meshBasicMaterial color={color} transparent opacity={dimmed ? 0.28 : 0.95} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, -0.02]} renderOrder={3}>
          <planeGeometry args={[1.92, 1.58]} />
          <meshBasicMaterial color="#0b1220" transparent opacity={dimmed ? 0.55 : 0.92} depthWrite={false} />
        </mesh>
        <Text position={[0, 0.58, 0.02]} font={FONT} fontSize={0.15} color={head} anchorX="center" anchorY="middle" outlineWidth={0.012} outlineColor="#07090f">
          {title}
        </Text>
        <Text position={[-0.4, 0.38, 0.02]} font={FONT} fontSize={0.12} color={head} anchorX="center" anchorY="middle" outlineWidth={0.01} outlineColor="#07090f">
          {headers[0]}
        </Text>
        <Text position={[0.4, 0.38, 0.02]} font={FONT} fontSize={0.12} color={head} anchorX="center" anchorY="middle" outlineWidth={0.01} outlineColor="#07090f">
          {headers[1]}
        </Text>
        {spots.map(([x, y, label], index) => (
          <group key={index} position={[x, y, 0]}>
            <mesh position={[0, 0, 0]} renderOrder={4}>
              <planeGeometry args={[0.74, 0.3]} />
              <meshBasicMaterial color={dimmed ? '#1e293b' : '#132033'} transparent opacity={0.95} depthWrite={false} />
            </mesh>
            <IndexedRuns text={label} fontSize={0.13} color={ink} />
          </group>
        ))}
        <group position={[0, -0.48, 0]}>
          <IndexedRuns text={detLine} fontSize={0.11} color={ink} />
        </group>
        <group position={[0, -0.68, 0]}>
          <IndexedRuns text={areaLine} fontSize={0.11} color={head} />
        </group>
      </group>
    </Billboard>
  )
}

export function FaceShadows({
  spec,
  poses,
  minors = false,
  focus = 'all',
}: {
  spec: PairRef
  poses: Record<string, Pose>
  minors?: boolean
  focus?: WallId | 'all'
}) {
  const touch = useSession((s) => s.touch)
  const goalKey = useSession((s) => {
    const goal = s.step().goal
    if (goal.type === 'touch') return goal.id
    if (goal.type === 'touch-all' || goal.type === 'touch-any') return goal.ids.join('|')
    return ''
  })
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  if (!aP || !bP) return null
  const o = poseOrigin(aP)
  const a = poseVec(aP)
  const b = poseVec(bP)
  const corners = [o, add(o, a), add(o, add(a, b)), add(o, b)]
  const project = (drop: 0 | 1 | 2) => corners.map((p) => v3(p.map((value, axis) => (axis === drop ? 0 : value)) as Vec3))
  const yz = project(0)
  const xz = project(1)
  const xy = project(2)
  const ax = a[0]
  const ay = a[1]
  const az = a[2]
  const bx = b[0]
  const by = b[1]
  const bz = b[2]
  const detYZ = minorDeterminant('x', a, b)
  const detZX = minorDeterminant('y', a, b)
  const detXY = minorDeterminant('z', a, b)
  const yMinor = CROSS_MINORS.y
  const faces: {
    id: WallId
    pts: Vector3[]
    color: string
    anchor: [number, number, number]
    labelAt: [number, number, number]
    title: string
    headers: [string, string]
    cells: [string, string, string, string]
    detLine: string
    areaLine: string
    area: number
  }[] = [
    {
      id: 'yz',
      pts: yz,
      color: AXIS.x,
      anchor: [0.42, 2.2, 4.05],
      labelAt: [0.42, (yz[0].y + yz[1].y + yz[2].y + yz[3].y) / 4, (yz[0].z + yz[1].z + yz[2].z + yz[3].z) / 4],
      title: 'minor YZ',
      headers: ['Y', 'Z'],
      cells: [`aᵧ=${boardNum(ay)}`, `a_z=${boardNum(az)}`, `bᵧ=${boardNum(by)}`, `b_z=${boardNum(bz)}`],
      detLine: `det = ${boardNum(ay)}·${boardNum(bz)} − ${boardNum(az)}·${boardNum(by)} = ${boardNum(detYZ)}`,
      areaLine: `pole cienia = +det = (a×b)ₓ = ${boardNum(detYZ)}`,
      area: detYZ,
    },
    {
      id: 'xz',
      pts: xz,
      color: AXIS.y,
      anchor: [3.85, 0.42, 3.55],
      labelAt: [(xz[0].x + xz[1].x + xz[2].x + xz[3].x) / 4, 0.42, (xz[0].z + xz[1].z + xz[2].z + xz[3].z) / 4],
      title: yMinor.title,
      headers: yMinor.headers,
      cells: [`a_z=${boardNum(az)}`, `aₓ=${boardNum(ax)}`, `b_z=${boardNum(bz)}`, `bₓ=${boardNum(bx)}`],
      detLine: `det = ${boardNum(az)}·${boardNum(bx)} − ${boardNum(ax)}·${boardNum(bz)} = ${boardNum(detZX)}`,
      areaLine: `pole cienia = +det = (a×b)ᵧ = ${boardNum(detZX)}`,
      area: detZX,
    },
    {
      id: 'xy',
      pts: xy,
      color: AXIS.z,
      anchor: [3.45, 3.9, 0.42],
      labelAt: [(xy[0].x + xy[1].x + xy[2].x + xy[3].x) / 4, (xy[0].y + xy[1].y + xy[2].y + xy[3].y) / 4, 0.42],
      title: 'minor XY',
      headers: ['X', 'Y'],
      cells: [`aₓ=${boardNum(ax)}`, `aᵧ=${boardNum(ay)}`, `bₓ=${boardNum(bx)}`, `bᵧ=${boardNum(by)}`],
      detLine: `det = ${boardNum(ax)}·${boardNum(by)} − ${boardNum(ay)}·${boardNum(bx)} = ${boardNum(detXY)}`,
      areaLine: `pole cienia = +det = (a×b)_z = ${boardNum(detXY)}`,
      area: detXY,
    },
  ]
  return (
    <group>
      {faces.map((f) => {
        const hot = !minors || focus === 'all' || focus === f.id
        const clickable = goalKey.split('|').includes(`shadow-${f.id}`)
        return (
          <group key={f.id}>
            <ShadowFaceMesh
              pts={f.pts}
              color={f.color}
              hot={hot}
              clickable={clickable}
              onClick={() => touch(`shadow-${f.id}`)}
            />
            {minors && (
              <>
                <WorldLabel position={f.labelAt} color={hot ? f.color : '#64748b'} fontSize={hot ? 0.2 : 0.14}>
                  {`pole = ${boardNum(f.area)}`}
                </WorldLabel>
                <MinorCard
                  anchor={f.anchor}
                  color={f.color}
                  title={f.title}
                  headers={f.headers}
                  cells={f.cells}
                  detLine={f.detLine}
                  areaLine={f.areaLine}
                  dimmed={!hot}
                />
              </>
            )}
          </group>
        )
      })}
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
            <Billboard position={[-0.22, 0, 0.05]} follow>
              <IndexedRuns text={`${letter}${axis.sub}=${compLabel(component)}`} fontSize={0.12} color={axis.color} />
            </Billboard>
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

const ORDER_COLORS = { a: '#ffd166', b: '#66f0ff', c: '#5dff8a' } as const
const ORDER_PATHS: { keys: Array<'a' | 'b' | 'c'>; label: string }[] = [
  { keys: ['a', 'b', 'c'], label: 'a+b+c' },
  { keys: ['a', 'c', 'b'], label: 'a+c+b' },
  { keys: ['b', 'a', 'c'], label: 'b+a+c' },
  { keys: ['b', 'c', 'a'], label: 'b+c+a' },
  { keys: ['c', 'a', 'b'], label: 'c+a+b' },
  { keys: ['c', 'b', 'a'], label: 'c+b+a' },
]

/** Sześć kolejności a, b, c i biała suma. Składowe biorą się z żywych wektorów a, b i c. */
export function OrderPaths({ poses, dim }: { poses: Record<string, Pose>; dim: 2 | 3 }) {
  const a = poses.a
  const b = poses.b
  const c = poses.c
  if (!a || !b || !c) return null
  const vec = { a: poseVec(a), b: poseVec(b), c: poseVec(c) }
  const arrows: { id: string; from: Vec3; to: Vec3; color: string; label?: string; opacity: number }[] = []
  for (const path of ORDER_PATHS) {
    let cursor: Vec3 = [0, 0, 0]
    path.keys.forEach((key, index) => {
      const next = add(cursor, vec[key])
      if (length(sub(next, cursor)) > 0.05) {
        arrows.push({
          id: `${path.label}-${index}`,
          from: cursor,
          to: next,
          color: ORDER_COLORS[key],
          label: index === 1 ? path.label : undefined,
          opacity: 0.72,
        })
      }
      cursor = next
    })
  }
  const sum = add(add(vec.a, vec.b), vec.c)
  if (length(sum) > 0.05) {
    arrows.push({
      id: 'suma',
      from: [0, 0, 0],
      to: sum,
      color: '#ffffff',
      label: `suma (${fmt(sum[0], 0)}, ${fmt(sum[1], 0)}, ${fmt(sum[2], 0)})`,
      opacity: 0.95,
    })
  }
  return (
    <>
      {arrows.map((arrow) => (
        <VectorArrow
          key={arrow.id}
          spec={{
            id: arrow.id,
            from: arrow.from,
            to: arrow.to,
            color: arrow.color,
            label: arrow.label,
            opacity: arrow.opacity,
            pick: false,
          }}
          pose={{ from: arrow.from, to: arrow.to }}
          dim={dim}
          active={false}
        />
      ))}
    </>
  )
}

export function HeightLine({ spec, poses }: { spec: TripleRef; poses: Record<string, Pose> }) {
  const touch = useSession((s) => s.touch)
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
  const mid = v3(foot).add(v3(sub(tip, foot)).multiplyScalar(0.5)).toArray()
  return (
    <group>
      <mesh
        position={mid}
        quaternion={quat}
        onClick={(e) => {
          e.stopPropagation()
          touch('height')
        }}
      >
        <cylinderGeometry args={[0.16, 0.16, h, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh position={mid} quaternion={quat} raycast={() => null}>
        <cylinderGeometry args={[0.025, 0.025, h, 8]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} wireframe />
      </mesh>
      <WorldLabel position={v3(foot).toArray()} fontSize={0.16} color="#f8fafc" onClick={() => touch('height')}>
        h
      </WorldLabel>
    </group>
  )
}

/** Łuk kąta między c a a×b, zaczepiony w początku podstawy. */
export function AngleMark({ spec, poses }: { spec: TripleRef; poses: Record<string, Pose> }) {
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const cP = poses[spec.cId]
  if (!aP || !bP || !cP) return null
  const o = poseOrigin(aP)
  const n = cross(poseVec(aP), poseVec(bP))
  const c = poseVec(cP)
  const ln = length(n)
  const lc = length(c)
  if (ln < 0.15 || lc < 0.15) return null
  const u = scale(n, 1 / ln)
  const w = scale(c, 1 / lc)
  const cos = Math.min(1, Math.max(-1, dot(u, w)))
  const ang = Math.acos(cos)
  if (ang < 0.08) return null
  const reject = sub(w, scale(u, cos))
  const pr = length(reject)
  if (pr < 1e-4) return null
  const p = scale(reject, 1 / pr)
  const radius = 1.85
  const steps = 28
  const pts: Vec3[] = []
  for (let i = 0; i <= steps; i++) {
    const t = (ang * i) / steps
    pts.push(add(o, scale(add(scale(u, Math.cos(t)), scale(p, Math.sin(t))), radius)))
  }
  const mid = pts[Math.floor(steps / 2)] ?? pts[0]!
  const fan = new Float32Array(steps * 9)
  for (let i = 0; i < steps; i++) {
    const a = pts[i]!
    const b = pts[i + 1]!
    fan.set([...o, ...a, ...b], i * 9)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(fan, 3))
  return (
    <group>
      <mesh geometry={geometry} raycast={() => null}>
        <meshBasicMaterial color="#ffd166" transparent opacity={0.38} side={DoubleSide} depthWrite={false} />
      </mesh>
      {pts.slice(0, -1).map((from, i) => {
        const to = pts[i + 1]!
        const dir = v3(sub(to, from))
        const span = dir.length()
        if (span < 1e-4) return null
        return (
          <mesh key={i} position={v3(from).add(dir.clone().multiplyScalar(0.5)).toArray()} quaternion={lookAlong(dir)} raycast={() => null}>
            <cylinderGeometry args={[0.03, 0.03, span, 6]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.7} />
          </mesh>
        )
      })}
      <WorldLabel position={v3(add(mid, scale(p, 0.45))).toArray()} fontSize={0.28} color="#ffd166">
        α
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
  const ua = poseVec(a)
  const vb = poseVec(b)
  const p0 = v3(lid)
  const p1 = v3(add(lid, ua))
  const p2 = v3(add(lid, add(ua, vb)))
  const p3 = v3(add(lid, vb))
  const geometry = useQuadGeometry(p0, p1, p2, p3)
  if (!a || !b) return null
  const edges = [p0, p1, p2, p3]
  const normal = new Vector3().crossVectors(v3(ua), v3(vb))
  const ringQuat =
    normal.lengthSq() > 1e-8
      ? new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), normal.normalize())
      : new Quaternion()
  return (
    <group>
      {drag && (
        <mesh renderOrder={-10} {...handlers}>
          <sphereGeometry args={[80, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
        </mesh>
      )}
      <mesh
        geometry={geometry}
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
      <OrientedEdges corners={edges} color="#fff6d8" />
      <mesh position={p0.toArray()} quaternion={ringQuat} {...handlers}>
        <torusGeometry args={[0.16, 0.018, 10, 28]} />
        <meshStandardMaterial color="#e7fff2" emissive="#5dff8a" emissiveIntensity={drag ? 0.9 : 0.55} />
      </mesh>
    </group>
  )
}

function useTetraGeometry(O: Vector3, A: Vector3, B: Vector3, C: Vector3): BufferGeometry {
  const geometry = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(36), 3))
    return g
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  const attr = geometry.getAttribute('position') as BufferAttribute
  const pos = attr.array as Float32Array
  setTriInArray(pos, 0, O, A, B)
  setTriInArray(pos, 9, O, A, C)
  setTriInArray(pos, 18, O, B, C)
  setTriInArray(pos, 27, A, B, C)
  attr.needsUpdate = true
  geometry.computeVertexNormals()

  return geometry
}

function usePrismGeometry(
  O: Vector3,
  A: Vector3,
  B: Vector3,
  C: Vector3,
  AC: Vector3,
  BC: Vector3,
): BufferGeometry {
  const geometry = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(72), 3))
    return g
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  const attr = geometry.getAttribute('position') as BufferAttribute
  const pos = attr.array as Float32Array
  setTriInArray(pos, 0, O, A, B)
  setTriInArray(pos, 9, C, AC, BC)
  setQuadInArray(pos, 18, O, A, AC, C)
  setQuadInArray(pos, 36, O, B, BC, C)
  setQuadInArray(pos, 54, A, B, BC, AC)
  attr.needsUpdate = true
  geometry.computeVertexNormals()

  return geometry
}

function TetraMesh({ o, a, b, c, color, id }: { o: Vec3; a: Vec3; b: Vec3; c: Vec3; color: string; id: string }) {
  const touch = useSession((s) => s.touch)
  const O = v3(o)
  const A = v3(add(o, a))
  const B = v3(add(o, b))
  const C = v3(add(o, c))
  const geometry = useTetraGeometry(O, A, B, C)
  return (
    <group
      onClick={(e) => {
        e.stopPropagation()
        touch(id)
      }}
    >
      <mesh geometry={geometry}>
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
  const geometry = usePrismGeometry(O, A, B, C, AC, BC)
  return (
    <group
      onClick={(e) => {
        e.stopPropagation()
        touch(id)
      }}
    >
      <mesh geometry={geometry}>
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

function prettyNum(n: number): string {
  const text = cell(n)
  return text.startsWith('-') ? `−${text.slice(1)}` : text
}

function factorTerm(factors: number[]): string {
  return factors.map((n) => (n < -1e-8 ? `(${prettyNum(n)})` : prettyNum(n))).join('·')
}

function shiftLine(from: [number, number], to: [number, number], amount: number, pad: number): [[number, number], [number, number]] {
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const len = Math.hypot(dx, dy) || 1
  const ox = (-dy / len) * amount
  const oy = (dx / len) * amount
  const ux = (dx / len) * pad
  const uy = (dy / len) * pad
  return [
    [from[0] + ox - ux, from[1] + oy - uy],
    [to[0] + ox + ux, to[1] + oy + uy],
  ]
}

function BoardText({
  position,
  children,
  color,
  fontSize,
  anchorX = 'center',
}: {
  position: [number, number, number]
  children: string
  color: string
  fontSize: number
  anchorX?: 'center' | 'left' | 'right'
}) {
  return (
    <Text
      position={position}
      font={FONT}
      fontSize={fontSize}
      color={color}
      anchorX={anchorX}
      anchorY="middle"
      outlineWidth={fontSize * 0.045}
      outlineColor="#10192b"
    >
      {children}
    </Text>
  )
}

function BoardStroke({ from, to, color }: { from: [number, number]; to: [number, number]; color: string }) {
  const dir = new Vector3(to[0] - from[0], to[1] - from[1], 0)
  const len = dir.length()
  if (len < 1e-4) return null
  const mid: [number, number, number] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0.06]
  return (
    <mesh position={mid} quaternion={lookAlong(dir)}>
      <cylinderGeometry args={[0.022, 0.022, len, 10]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} />
    </mesh>
  )
}

const ROW_COLORS = ['#ffd166', '#66f0ff', '#ff8ad4']
const PLUS_LINE = '#3ddc84'
const MINUS_LINE = '#ff4b5c'

/** Tablica wyznacznika 3×3: siatka, powtórzone kolumny, przekątne Sarrusa i wyniki na końcu wierszy. */
function TripleSarrus({ a, b, c }: { a: Vec3; b: Vec3; c: Vec3 }) {
  const rows = [a, b, c]
  const colW = 0.74
  const rowH = 0.64
  const x0 = 0.35
  const y0 = 0.58
  const copyGap = 0.26
  const xOf = (col: number) => x0 + col * colW + (col >= 3 ? copyGap : 0)
  const yOf = (row: number) => y0 - row * rowH
  const at = (row: number, col: number): [number, number] => [xOf(col), yOf(row)]
  const plusFactors: [number, number, number][] = [
    [a[0], b[1], c[2]],
    [a[1], b[2], c[0]],
    [a[2], b[0], c[1]],
  ]
  const minusFactors: [number, number, number][] = [
    [a[2], b[1], c[0]],
    [a[0], b[2], c[1]],
    [a[1], b[0], c[2]],
  ]
  const plusTerms = plusFactors.map(([x, y, z]) => x * y * z)
  const minusTerms = minusFactors.map(([x, y, z]) => x * y * z)
  const plusSum = plusTerms.reduce((sum, term) => sum + term, 0)
  const minusSum = minusTerms.reduce((sum, term) => sum + term, 0)
  const plusLines: [[number, number], [number, number]][] = [
    [at(0, 0), at(2, 2)],
    [at(0, 1), at(2, 3)],
    [at(0, 2), at(2, 4)],
  ]
  const minusLines: [[number, number], [number, number]][] = [
    [at(0, 2), at(2, 0)],
    [at(0, 3), at(2, 1)],
    [at(0, 4), at(2, 2)],
  ]
  const left = -0.95
  const right = xOf(4) + 0.55
  const top = 1.28
  const bottom = -2.55
  const cx = (left + right) / 2
  const cy = (top + bottom) / 2
  const formula = [
    { label: 'S₊', expr: plusFactors.map(factorTerm).join(' + '), total: prettyNum(plusSum), color: PLUS_LINE },
    { label: 'S₋', expr: minusFactors.map(factorTerm).join(' + '), total: prettyNum(minusSum), color: MINUS_LINE },
  ]
  return (
    <group>
      <mesh position={[cx, cy, -0.04]}>
        <boxGeometry args={[right - left + 0.16, top - bottom + 0.16, 0.05]} />
        <meshStandardMaterial color="#8eb4d4" emissive="#8eb4d4" emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[cx, cy, -0.01]}>
        <boxGeometry args={[right - left, top - bottom, 0.06]} />
        <meshStandardMaterial color="#10192b" />
      </mesh>
      <BoardText position={[cx, 1.05, 0.08]} fontSize={0.22} color="#e7f2ff">
        Sarrus
      </BoardText>
      <mesh position={[(xOf(2) + xOf(3)) / 2, yOf(1), 0.03]}>
        <boxGeometry args={[0.025, rowH * 2.35, 0.02]} />
        <meshStandardMaterial color="#7f9bb8" />
      </mesh>
      {rows.map((_, i) => (
        <BoardText key={`name-${i}`} position={[-0.48, yOf(i), 0.08]} fontSize={0.22} color={ROW_COLORS[i] ?? '#fff'}>
          {['a', 'b', 'c'][i] ?? ''}
        </BoardText>
      ))}
      {rows.map((row, i) =>
        [0, 1, 2, 3, 4].map((j) => {
          const value = row[j < 3 ? j : j - 3] ?? 0
          const copy = j >= 3
          return (
            <group key={`${i}-${j}`}>
              <mesh position={[xOf(j), yOf(i), 0.025]}>
                <boxGeometry args={[0.66, 0.5, 0.02]} />
                <meshStandardMaterial color={copy ? '#1a2942' : '#243656'} />
              </mesh>
              <BoardText position={[xOf(j), yOf(i), 0.09]} fontSize={0.22} color={copy ? '#d5e0ee' : '#f8fafc'}>
                {prettyNum(value)}
              </BoardText>
            </group>
          )
        }),
      )}
      {plusLines.map((line, index) => {
        const [from, to] = shiftLine(line[0], line[1], 0.055, 0.12)
        return <BoardStroke key={`p-${index}`} from={from} to={to} color={PLUS_LINE} />
      })}
      {minusLines.map((line, index) => {
        const [from, to] = shiftLine(line[0], line[1], -0.055, 0.12)
        return <BoardStroke key={`m-${index}`} from={from} to={to} color={MINUS_LINE} />
      })}
      <mesh position={[cx, -1.12, 0.03]}>
        <boxGeometry args={[right - left - 0.35, 0.015, 0.015]} />
        <meshStandardMaterial color="#7f9bb8" />
      </mesh>
      {formula.map((row, index) => (
        <BoardText key={row.label} position={[left + 0.22, -1.42 - index * 0.46, 0.08]} fontSize={0.135} color={row.color} anchorX="left">
          {`${row.label}   ${row.expr}   =  ${row.total}`}
        </BoardText>
      ))}
      <BoardText position={[left + 0.28, -2.34, 0.08]} fontSize={0.17} color="#fde68a" anchorX="left">
        {`S₊ − S₋   =  ${prettyNum(plusSum)} − ${minusSum < -1e-8 ? `(${prettyNum(minusSum)})` : prettyNum(minusSum)}   =  ${prettyNum(plusSum - minusSum)}`}
      </BoardText>
    </group>
  )
}

export function SarrusBoard({ kind, poses }: { kind: SarrusKind; poses: Record<string, Pose> }) {
  const isCross = kind.startsWith('cross')
  const a = poseDisp(poses.a)
  const b = poseDisp(poses.b)
  const c = poseDisp(poses.c)
  if (!isCross) {
    return (
      <Billboard position={[-7.05, 2.85, 2.05]} follow>
        <TripleSarrus a={a} b={b} c={c} />
      </Billboard>
    )
  }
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
  const rowName = ['a', 'b', 'c']
  return (
    <Billboard position={[-7.2, 2.35, 0.4]} follow>
      <mesh position={[1.35, -0.2, -0.05]}>
        <boxGeometry args={[4.6, 3.7, 0.08]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[1.35, -0.2, -0.02]}>
        <boxGeometry args={[4.42, 3.52, 0.02]} />
        <meshStandardMaterial color="#0f2744" emissive="#0f2744" emissiveIntensity={0.45} />
      </mesh>
      <WorldLabel position={[1.35, 1.22, 0.06]} fontSize={0.18} color="#d6ecff">
        {title}
      </WorldLabel>
      {!isCross &&
        rowName.map((name, i) => (
          <WorldLabel key={name} position={[-0.55, 0.52 - i * 0.42, 0.06]} fontSize={0.18} color="#9ecbff">
            {name}
          </WorldLabel>
        ))}
      {rows.map((row, i) =>
        row.map((value, j) => (
          <WorldLabel key={`${i}${j}`} position={[j * 0.55, 0.52 - i * 0.42, 0.06]} fontSize={0.2} color="#f8fafc">
            {value}
          </WorldLabel>
        )),
      )}
      {copy &&
        extra.map((row, i) =>
          row.map((value, j) => (
            <WorldLabel key={`e${i}${j}`} position={[1.85 + j * 0.5, 0.52 - i * 0.42, 0.06]} fontSize={0.18} color="#94a3b8">
              {value}
            </WorldLabel>
          )),
        )}
      {plus && (
        <WorldLabel position={[1.35, -1.05, 0.06]} fontSize={0.13} color="#86efac">
          {plusText}
        </WorldLabel>
      )}
      {minus && (
        <WorldLabel position={[1.35, -1.42, 0.06]} fontSize={0.13} color="#fca5a5">
          {minusText}
        </WorldLabel>
      )}
      {(kind === 'cross-result' || kind === 'triple') && (
        <WorldLabel position={[1.35, -1.78, 0.06]} fontSize={0.16} color="#fde68a">
          {result}
        </WorldLabel>
      )}
    </Billboard>
  )
}

function hexMix(from: string, to: string, t: number): string {
  const channel = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
  const a = channel(from)
  const b = channel(to)
  const u = Math.min(1, Math.max(0, t))
  return `#${a.map((v, i) => Math.round(v + ((b[i] ?? v) - v) * u).toString(16).padStart(2, '0')).join('')}`
}

function BivectorMesh({ corners, fill }: { corners: Vector3[]; fill: string }) {
  const geometry = useQuadGeometry(corners[0]!, corners[1]!, corners[2]!, corners[3]!)
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={fill}
        emissive={fill}
        emissiveIntensity={0.28}
        transparent
        opacity={0.34}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

/** Kwadrat na środku strzałki a×b schodzi i rozciąga się w równoległobok podstawy. Potem tę podstawę można podnieść. */
export function BivectorToBase({
  spec,
  poses,
  lid,
}: {
  spec: PairRef
  poses: Record<string, Pose>
  lid?: Vec3
}) {
  const a = poses[spec.aId]
  const b = poses[spec.bId]
  const arrow = poses.axb
  const [u, setU] = useState(0)
  const uRef = useRef(0)
  useFrame((_, dt) => {
    if (uRef.current >= 1) return
    uRef.current = Math.min(1, uRef.current + dt / 2.2)
    setU(uRef.current)
  })
  if (!a || !b) return null
  if (u >= 1 && lid) {
    return (
      <group>
        <ParallelogramFill spec={spec} poses={poses} color="#ffb020" opacity={0.16} />
        <LidCopy spec={spec} poses={poses} lid={lid} />
      </group>
    )
  }
  const ease = u * u * (3 - 2 * u)
  const base = pairCorners(a, b)
  const arrowDir = arrow ? sub(arrow.to, arrow.from) : cross(poseVec(a), poseVec(b))
  const startCenter = arrow ? v3(arrow.from) : base[0].clone().add(base[2]).multiplyScalar(0.5)
  const endCenter = base[0].clone().add(base[2]).multiplyScalar(0.5)
  const { x, y } = bivectorAxes(v3(arrowDir))
  const side = Math.sqrt(Math.max(length(arrowDir), 0.2))
  const ea = x.clone().multiplyScalar(side).lerp(v3(poseVec(a)), ease)
  const eb = y.clone().multiplyScalar(side).lerp(v3(poseVec(b)), ease)
  const center = startCenter.lerp(endCenter, ease)
  const corners = [
    center.clone().addScaledVector(ea, -0.5).addScaledVector(eb, -0.5),
    center.clone().addScaledVector(ea, 0.5).addScaledVector(eb, -0.5),
    center.clone().addScaledVector(ea, 0.5).addScaledVector(eb, 0.5),
    center.clone().addScaledVector(ea, -0.5).addScaledVector(eb, 0.5),
  ]
  const fill = hexMix('#ffb020', '#5dff8a', ease)
  return (
    <group>
      <BivectorMesh corners={corners} fill={fill} />
      <OrientedEdges corners={corners} />
    </group>
  )
}
