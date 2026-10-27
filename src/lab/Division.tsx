import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BufferAttribute, BufferGeometry, DoubleSide, Vector3 } from 'three'
import type { DivisionMode, TripleRef } from '../curriculum/types'
import { add, cross, dot, length, normalize, scale, sub, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { lookAlong, v3 } from './math3'
import { WorldLabel } from './WorldLabel'

function poseVec(pose?: Pose): Vec3 {
  if (!pose) return [0, 0, 0]
  return [pose.to[0] - pose.from[0], pose.to[1] - pose.from[1], pose.to[2] - pose.from[2]]
}

function quad(p0: Vector3, p1: Vector3, p2: Vector3, p3: Vector3): BufferGeometry {
  const g = new BufferGeometry()
  const positions = new Float32Array([
    ...p0.toArray(),
    ...p1.toArray(),
    ...p2.toArray(),
    ...p0.toArray(),
    ...p2.toArray(),
    ...p3.toArray(),
  ])
  g.setAttribute('position', new BufferAttribute(positions, 3))
  g.computeVertexNormals()
  return g
}

function triGeo(p0: Vector3, p1: Vector3, p2: Vector3): BufferGeometry {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array([...p0.toArray(), ...p1.toArray(), ...p2.toArray()]), 3))
  g.computeVertexNormals()
  return g
}

function ease(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}

function unit(v: Vec3, fallback: Vec3): Vec3 {
  if (length(v) < 1e-6) return fallback
  return normalize(v)
}

function edgePairs(ids: Vec3[], pairs: [number, number][]): [Vec3, Vec3][] {
  return pairs.map(([i, j]) => [ids[i]!, ids[j]!])
}

function Glass({
  geos,
  color,
  opacity,
  pick = false,
}: {
  geos: BufferGeometry[]
  color: string
  opacity: number
  pick?: boolean
}) {
  if (opacity < 0.015) return null
  return (
    <group>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} raycast={pick ? undefined : () => null}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.32}
            transparent
            opacity={opacity}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function Edges({ pairs, color, radius = 0.018 }: { pairs: [Vec3, Vec3][]; color: string; radius?: number }) {
  return (
    <group>
      {pairs.map(([from, to], i) => {
        const dir = [to[0] - from[0], to[1] - from[1], to[2] - from[2]] as Vec3
        const len = length(dir)
        if (len < 1e-4) return null
        const mid: [number, number, number] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]
        return (
          <mesh key={i} position={mid} quaternion={lookAlong(v3(dir))} raycast={() => null}>
            <cylinderGeometry args={[radius, radius, len, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
        )
      })}
    </group>
  )
}

type Bundle = {
  box: BufferGeometry[]
  near: BufferGeometry[]
  far: BufferGeometry[]
  tetA: BufferGeometry[]
  tetB: BufferGeometry[]
  tetC: BufferGeometry[]
  cut: BufferGeometry
  baseNear: BufferGeometry
  baseFar: BufferGeometry
  nearEdges: [Vec3, Vec3][]
  farEdges: [Vec3, Vec3][]
  tetAEdges: [Vec3, Vec3][]
  diagonal: [Vec3, Vec3][]
  height: [Vec3, Vec3]
  dir: Vec3
  slideA: Vec3
  slideB: Vec3
  labelNear: Vec3
  labelFar: Vec3
}

function build(a: Vec3, b: Vec3, c: Vec3): Bundle {
  const O: Vec3 = [0, 0, 0]
  const A = a
  const B = b
  const C = c
  const AB = add(a, b)
  const AC = add(a, c)
  const BC = add(b, c)
  const ABC = add(AB, c)
  const P = (p: Vec3) => v3(p)
  const near: BufferGeometry[] = [
    triGeo(P(O), P(A), P(B)),
    triGeo(P(C), P(AC), P(BC)),
    quad(P(O), P(A), P(AC), P(C)),
    quad(P(O), P(B), P(BC), P(C)),
    quad(P(A), P(B), P(BC), P(AC)),
  ]
  const far: BufferGeometry[] = [
    triGeo(P(A), P(B), P(AB)),
    triGeo(P(AC), P(BC), P(ABC)),
    quad(P(A), P(AB), P(ABC), P(AC)),
    quad(P(B), P(AB), P(ABC), P(BC)),
    quad(P(A), P(B), P(BC), P(AC)),
  ]
  const box: BufferGeometry[] = [
    quad(P(O), P(A), P(AB), P(B)),
    quad(P(C), P(AC), P(ABC), P(BC)),
    quad(P(O), P(B), P(BC), P(C)),
    quad(P(A), P(AB), P(ABC), P(AC)),
    quad(P(O), P(C), P(AC), P(A)),
    quad(P(B), P(BC), P(ABC), P(AB)),
  ]
  const tet = (p: Vec3, q: Vec3, r: Vec3, s: Vec3) => [
    triGeo(P(p), P(q), P(r)),
    triGeo(P(p), P(q), P(s)),
    triGeo(P(p), P(r), P(s)),
    triGeo(P(q), P(r), P(s)),
  ]
  const n = cross(a, b)
  const nu = unit(n, [0, 1, 0])
  const h = dot(c, nu)
  const across = cross(sub(b, a), n)
  const acrossU = unit(across, [1, 0, 0])
  const dir = scale(acrossU, dot(add(a, b), acrossU) >= 0 ? 1 : -1)
  const pts = [O, A, B, C, AC, BC, AB, ABC]
  return {
    box,
    near,
    far,
    tetA: tet(O, A, B, C),
    tetB: tet(A, B, BC, C),
    tetC: tet(A, BC, AC, C),
    cut: quad(P(A), P(B), P(BC), P(AC)),
    baseNear: triGeo(P(O), P(A), P(B)),
    baseFar: triGeo(P(A), P(B), P(AB)),
    nearEdges: edgePairs(pts, [
      [0, 1],
      [1, 2],
      [2, 0],
      [3, 4],
      [4, 5],
      [5, 3],
      [0, 3],
      [1, 4],
      [2, 5],
    ]),
    farEdges: edgePairs(pts, [
      [1, 2],
      [2, 6],
      [6, 1],
      [4, 5],
      [5, 7],
      [7, 4],
      [1, 4],
      [2, 5],
      [6, 7],
    ]),
    tetAEdges: edgePairs(pts, [
      [0, 1],
      [1, 2],
      [2, 0],
      [0, 3],
      [1, 3],
      [2, 3],
    ]),
    diagonal: [
      [A, B],
      [AC, BC],
    ],
    height: [add(C, scale(nu, -h)), C],
    dir,
    slideA: unit(b, [0, 1, 0]),
    slideB: unit(a, [1, 0, 0]),
    labelNear: add(scale(add(add(O, A), B), 1 / 3), scale(c, 0.72)),
    labelFar: add(scale(add(add(A, B), AB), 1 / 3), scale(c, 0.72)),
  }
}

function shift(p: Vec3, dir: Vec3, amount: number): [number, number, number] {
  return [p[0] + dir[0] * amount, p[1] + dir[1] * amount, p[2] + dir[2] * amount]
}

export function VolumeDivision({
  mode,
  spec,
  poses,
}: {
  mode: DivisionMode
  spec: TripleRef
  poses: Record<string, Pose>
}) {
  const a = poseVec(poses[spec.aId])
  const b = poseVec(poses[spec.bId])
  const c = poseVec(poses[spec.cId])
  const key = [...a, ...b, ...c].map((n) => n.toFixed(4)).join(',')
  const geo = useMemo(() => {
    const [ax, ay, az, bx, by, bz, cx, cy, cz] = key.split(',').map(Number)
    return build([ax!, ay!, az!], [bx!, by!, bz!], [cx!, cy!, cz!])
  }, [key])
  useEffect(() => {
    const all = [
      ...geo.box,
      ...geo.near,
      ...geo.far,
      ...geo.tetA,
      ...geo.tetB,
      ...geo.tetC,
      geo.cut,
      geo.baseNear,
      geo.baseFar,
    ]
    return () => all.forEach((g) => g.dispose())
  }, [geo])

  const touched = useSession((s) => s.touched)
  const armed = mode !== 'cut' || (touched.includes('a') && touched.includes('b'))
  const [elapsed, setElapsed] = useState(0)
  const start = useRef<number | null>(null)
  const fired = useRef(false)

  useFrame(({ clock }) => {
    if (!armed) {
      start.current = null
      fired.current = false
      setElapsed(clock.elapsedTime)
      return
    }
    if (start.current == null) start.current = clock.elapsedTime
    const t = clock.elapsedTime - start.current
    setElapsed(t)
    if (mode === 'cut' && t > 3.45 && !fired.current) {
      fired.current = true
      useSession.getState().advanceAfterDivision()
    }
  })

  if (mode === 'fractions') return <FractionRow geo={geo} elapsed={armed ? elapsed : 0} />
  if (mode === 'pyramid' || mode === 'three') {
    return <PyramidSplit geo={geo} elapsed={elapsed} fan={mode === 'three'} />
  }

  const opening = mode === 'halves' ? ease(elapsed / 1.9) : ease((elapsed - 0.85) / 1.7)
  const sep = mode === 'cut' && !armed ? 0 : opening
  const plane = mode === 'cut' ? (armed ? Math.max(0, 1 - opening) * ease(elapsed / 0.7) : 0.22 + 0.18 * Math.sin(elapsed * 3)) : 0.15 * (1 - sep)
  const showBox = sep < 0.04
  const gap = 1.7 * sep
  const nearAt = shift([0, 0, 0], geo.dir, -gap)
  const farAt = shift([0, 0, 0], geo.dir, gap)

  return (
    <group>
      {showBox ? (
        <group>
          <Glass geos={geo.box} color="#7ee7ff" opacity={0.22} />
          <Edges pairs={geo.nearEdges} color="#d7f7ff" />
          <Edges pairs={geo.farEdges} color="#ffe7a8" />
        </group>
      ) : (
        <>
          <group position={nearAt}>
            <Glass geos={geo.near} color="#7ee7ff" opacity={0.34} />
            <Glass geos={[geo.baseNear]} color="#ffd166" opacity={0.55} />
            <Edges pairs={geo.nearEdges} color="#e7fbff" />
            <WorldLabel position={shift(geo.labelNear, [0, 1, 0], 0.55)} fontSize={0.2} color="#bff6ff">
              1/2
            </WorldLabel>
          </group>
          <group position={farAt}>
            <Glass geos={geo.far} color="#ffd166" opacity={0.3} />
            <Glass geos={[geo.baseFar]} color="#5dff8a" opacity={0.5} />
            <Edges pairs={geo.farEdges} color="#fff1c4" />
            <WorldLabel position={shift(geo.labelFar, [0, 1, 0], 0.55)} fontSize={0.2} color="#ffe29a">
              1/2
            </WorldLabel>
          </group>
        </>
      )}
      <Glass geos={[geo.cut]} color="#ffffff" opacity={plane * 0.42} />
      <Edges pairs={geo.diagonal} color="#ffffff" radius={0.028} />
    </group>
  )
}

function PyramidSplit({ geo, elapsed, fan }: { geo: Bundle; elapsed: number; fan: boolean }) {
  const grow = fan ? 1 : ease((elapsed - 4) / 2.4)
  const split = fan ? ease(elapsed / 2.4) : ease((elapsed - 8) / 2.8)
  const shell = fan ? 0.05 : 0.3 * (1 - split)
  const travel = (fan ? 2.5 : 2.15) * split
  const caption = fan
    ? 'trzy ostrosłupy o tej samej objętości'
    : elapsed < 4
      ? 'graniastosłup = pole × wysokość = 1/2'
      : elapsed < 8
        ? 'ta sama podstawa i ta sama wysokość'
        : 'ostrosłup = 1/3 graniastosłupa = 1/6'
  return (
    <group>
      <Glass geos={geo.near} color="#9ad7ff" opacity={shell} />
      <Glass geos={[geo.baseNear]} color="#ffd166" opacity={0.42 * (1 - 0.4 * split)} />
      {split < 0.85 && <Edges pairs={[geo.height]} color="#ffffff" radius={0.022} />}
      <group>
        <Glass geos={geo.tetA} color="#ff8ad4" opacity={0.5 * grow} />
        <Edges pairs={geo.tetAEdges} color="#ffd0ea" radius={0.022} />
        <WorldLabel position={shift(geo.labelNear, [0, 1, 0], 0.85)} fontSize={0.16} color="#ffd0ea">
          {fan ? '1/6 · a, b, c' : grow > 0.4 ? 'ostrosłup' : 'graniastosłup'}
        </WorldLabel>
      </group>
      <group position={shift([0, 0, 0], geo.slideA, travel)}>
        <Glass geos={geo.tetB} color="#5dff8a" opacity={0.5 * split} />
        {split > 0.35 && (
          <WorldLabel position={shift(geo.labelNear, geo.slideA, 0.2)} fontSize={0.16} color="#c8ffd8">
            1/6
          </WorldLabel>
        )}
      </group>
      <group position={shift([0, 0, 0], geo.slideB, travel)}>
        <Glass geos={geo.tetC} color="#66f0ff" opacity={0.5 * split} />
        {split > 0.35 && (
          <WorldLabel position={shift(geo.labelFar, geo.slideB, 0.15)} fontSize={0.16} color="#c9f7ff">
            1/6
          </WorldLabel>
        )}
      </group>
      <WorldLabel position={[0.2, 3.45, 0.4]} fontSize={0.15} color="#f4f7ff">
        {caption}
      </WorldLabel>
    </group>
  )
}

function FractionRow({ geo, elapsed }: { geo: Bundle; elapsed: number }) {
  const touch = useSession((s) => s.touch)
  const pop = (delay: number) => ease((elapsed - delay) / 0.7)
  const items: {
    id: string
    at: [number, number, number]
    delay: number
    label: string
    color: string
    geos: BufferGeometry[]
    edges: [Vec3, Vec3][]
  }[] = [
    { id: 'solid-1', at: [-1.35, 0, -0.4], delay: 0.05, label: '1', color: '#ffd166', geos: geo.box, edges: [...geo.nearEdges, ...geo.farEdges] },
    { id: 'solid-half', at: [-3.15, 0.15, 2.35], delay: 0.55, label: '1/2', color: '#7ee7ff', geos: geo.near, edges: geo.nearEdges },
    { id: 'solid-sixth', at: [3.15, 0.15, 2.35], delay: 1.05, label: '1/6', color: '#ff8ad4', geos: geo.tetA, edges: geo.tetAEdges },
  ]
  return (
    <group>
      {items.map((item) => {
        const s = 0.58 + 0.1 * pop(item.delay)
        const shown = pop(item.delay)
        return (
          <group
            key={item.id}
            position={item.at}
            scale={s}
            onClick={(e) => {
              e.stopPropagation()
              touch(item.id)
            }}
          >
            <Glass geos={item.geos} color={item.color} opacity={0.18 + 0.28 * shown} pick />
            <Edges pairs={item.edges} color="#f7fbff" radius={0.02} />
            <WorldLabel position={[0.4, 2.15, 0]} fontSize={0.28} color={item.color} onClick={() => touch(item.id)}>
              {item.label}
            </WorldLabel>
          </group>
        )
      })}
    </group>
  )
}
