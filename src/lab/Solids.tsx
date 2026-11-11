import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { BufferAttribute, BufferGeometry, DoubleSide, Quaternion, Vector3 } from 'three'
import type { PairRef, SarrusKind, SolidKind, TripleRef } from '../curriculum/types'
import {
  add,
  cross,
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
import { usePointDrag } from './Interactives'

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
  const o = poseOrigin(a)
  const ua = poseVec(a)
  const vb = poseVec(b)
  const p0 = v3(o)
  const p1 = v3(add(o, ua))
  const p2 = v3(add(o, add(ua, vb)))
  const p3 = v3(add(o, vb))
  const geometry = useQuadGeometry(p0, p1, p2, p3)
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
  const fill = color ?? (hot ? '#9af7ff' : '#66f0ff')
  return (
    <mesh geometry={geometry} raycast={() => null}>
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
  )
}

function ShadowFace({
  pts,
  color,
  id,
  onTouch,
}: {
  pts: Vector3[]
  color: string
  id: string
  onTouch: (id: string) => void
}) {
  const geometry = useQuadGeometry(pts[0], pts[1], pts[2], pts[3])
  return (
    <mesh
      geometry={geometry}
      onClick={(e) => {
        e.stopPropagation()
        onTouch(id)
      }}
    >
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.45}
        transparent
        opacity={0.38}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

export function FaceShadows({ spec, poses }: { spec: PairRef; poses: Record<string, Pose> }) {
  const touch = useSession((s) => s.touch)
  const aP = poses[spec.aId]
  const bP = poses[spec.bId]
  const o = poseOrigin(aP)
  const a = poseVec(aP)
  const b = poseVec(bP)
  const corners = [o, add(o, a), add(o, add(a, b)), add(o, b)]
  const yz = corners.map((p) => v3([0, p[1], p[2]]))
  const xz = corners.map((p) => v3([p[0], 0, p[2]]))
  const xy = corners.map((p) => v3([p[0], p[1], 0]))
  if (!aP || !bP) return null
  return (
    <group>
      <ShadowFace pts={yz} color={AXIS.x} id="shadow-yz" onTouch={touch} />
      <ShadowFace pts={xz} color={AXIS.y} id="shadow-xz" onTouch={touch} />
      <ShadowFace pts={xy} color={AXIS.z} id="shadow-xy" onTouch={touch} />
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
