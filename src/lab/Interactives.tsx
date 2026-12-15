import { Billboard } from '@react-three/drei'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Color, DoubleSide, Ray, Raycaster, Vector2, Vector3, type Group } from 'three'
import { POSED_FINGER_META, POSED_THUMB, handAlongCross, handAlongResult } from './handFrame'
import type { BrickSpec, MatrixSpec, PointSpec, SnapSpec, VersorMovieSpec } from '../curriculum/types'
import { tensorCellRgb } from '../lib/tensorColor'
import { add, clampOnAxis, dist, fmt, frobenius, tensor, antisymmetric, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { highlightColumns } from './crossMinor'
import { sameDragPointer } from './dragPointer'
import { DragPlane, slideRayOnAxis } from './dragPlane'
import { lookAlong, v3 } from './math3'
import { WorldLabel } from './WorldLabel'

type PointDragSpec = Pick<PointSpec, 'axis' | 'axisOrigin'>

export function usePointDrag(id: string, spec: PointDragSpec) {
  const updatePoint = useSession((s) => s.updatePoint)
  const checkSnap = useSession((s) => s.checkSnap)
  const setDragging = useSession((s) => s.setDragging)
  const dim = useSession((s) => s.steps[s.stepIndex]?.scene.dim ?? 3)
  const integerSnap = useSession((s) => Boolean(s.steps[s.stepIndex]?.scene.integerSnap))
  const snaps = useSession((s) => s.steps[s.stepIndex]?.scene.snaps ?? [])
  const pos = useSession((s) => s.pointPos[id])
  const { camera, gl } = useThree()
  const [drag, setDrag] = useState(false)
  const dragRef = useRef(false)
  const pointerIdRef = useRef<number | null>(null)
  const [pointerId, setPointerId] = useState<number | null>(null)
  const posRef = useRef<Vec3>(pos ?? [0, 0, 0])
  const offsetRef = useRef<Vec3>([0, 0, 0])
  const plane = useMemo(() => new DragPlane(), [])
  const raycaster = useMemo(() => new Raycaster(), [])
  const ndc = useMemo(() => new Vector2(), [])
  const specRef = useRef(spec)
  const snapsRef = useRef(snaps)
  const dimRef = useRef(dim)
  const integerRef = useRef(integerSnap)

  useEffect(() => {
    specRef.current = spec
  }, [spec])
  useEffect(() => {
    snapsRef.current = snaps
  }, [snaps])
  useEffect(() => {
    dimRef.current = dim
  }, [dim])
  useEffect(() => {
    integerRef.current = integerSnap
  }, [integerSnap])
  useEffect(() => {
    if (pos) posRef.current = pos
  }, [pos])

  function hitFromRay(ray: Ray): Vec3 | null {
    const axis = specRef.current.axis
    if (axis) return slideRayOnAxis(ray, specRef.current.axisOrigin ?? [0, 0, 0], axis)
    return plane.intersect(ray)
  }

  function commit(world: Vec3, magnet: 'soft' | 'hard') {
    const axis = specRef.current.axis
    const origin = specRef.current.axisOrigin ?? [0, 0, 0]
    let next: Vec3 = dimRef.current === 2 ? [world[0], world[1], 0] : world
    if (axis) next = clampOnAxis(next, origin, axis, -0.03, 1.06)
    if (integerRef.current) {
      next = [Math.round(next[0]), Math.round(next[1]), dimRef.current === 2 ? 0 : Math.round(next[2])]
    }
    let hit: (typeof snapsRef.current)[number] | null = null
    let best = Infinity
    for (const zone of snapsRef.current) {
      if (zone.forObject !== id) continue
      const d = dist(next, zone.position)
      const r = zone.radius ?? 0.7
      const reach = magnet === 'hard' ? r : Math.min(0.42, r * 0.55)
      if (d <= reach && d < best) {
        hit = zone
        best = d
      }
    }
    if (hit) next = hit.position
    posRef.current = next
    updatePoint(id, next)
    if (magnet === 'hard' && hit) checkSnap(id, hit.id)
  }

  function applyRay(ray: Ray, magnet: 'soft' | 'hard') {
    const hit = hitFromRay(ray)
    if (!hit) return
    commit(add(hit, offsetRef.current), magnet)
  }

  function stop(e?: ThreeEvent<PointerEvent>) {
    if (!dragRef.current) return
    if (e && !sameDragPointer(pointerIdRef.current, e.pointerId)) return
    if (e) {
      try {
        e.object.releasePointerCapture(e.pointerId)
      } catch {
        /* already released */
      }
      if (e.ray) applyRay(e.ray, 'hard')
      else commit(posRef.current, 'hard')
    } else {
      commit(posRef.current, 'hard')
    }
    dragRef.current = false
    pointerIdRef.current = null
    setPointerId(null)
    setDrag(false)
    setDragging(false)
  }

  useEffect(() => {
    if (!drag) return
    const move = (ev: PointerEvent) => {
      if (!sameDragPointer(pointerIdRef.current, ev.pointerId)) return
      if (ev.pointerType !== 'mouse' && ev.pointerType !== 'touch' && ev.pointerType !== 'pen') return
      ev.preventDefault()
      const ray = plane.aimFromClient(ev, gl.domElement, camera, raycaster, ndc)
      applyRay(ray, 'soft')
    }
    const up = (ev: PointerEvent) => {
      if (!sameDragPointer(pointerIdRef.current, ev.pointerId)) return
      stop()
    }
    window.addEventListener('pointermove', move, { passive: false })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [drag, camera, gl])

  return {
    drag,
    pointerId,
    handlers: {
      onPointerDown: (e: ThreeEvent<PointerEvent>) => {
        if (pointerIdRef.current != null && !sameDragPointer(pointerIdRef.current, e.pointerId)) return
        e.stopPropagation()
        e.object.setPointerCapture(e.pointerId)
        const current = posRef.current
        if (e.ray) {
          plane.capture(e.ray, dimRef.current, current)
          const hit = hitFromRay(e.ray)
          offsetRef.current = hit ? [current[0] - hit[0], current[1] - hit[1], current[2] - hit[2]] : [0, 0, 0]
        } else {
          offsetRef.current = [0, 0, 0]
        }
        pointerIdRef.current = e.pointerId
        setPointerId(e.pointerId)
        dragRef.current = true
        setDrag(true)
        setDragging(true)
      },
      onPointerMove: (e: ThreeEvent<PointerEvent>) => {
        if (!sameDragPointer(pointerIdRef.current, e.pointerId)) return
        e.stopPropagation()
        if (e.ray) applyRay(e.ray, 'soft')
      },
      onPointerUp: (e: ThreeEvent<PointerEvent>) => stop(e),
      onPointerCancel: (e: ThreeEvent<PointerEvent>) => stop(e),
      onLostPointerCapture: (e: ThreeEvent<PointerEvent>) => {
        if (!sameDragPointer(pointerIdRef.current, e.pointerId)) return
        if (e.nativeEvent.buttons !== 0) return
        stop()
      },
    },
  }
}

export function DragSpaceCatcher({
  handlers,
  pointerId,
}: {
  pointerId: number
  handlers: {
    onPointerMove: (e: ThreeEvent<PointerEvent>) => void
    onPointerUp: (e: ThreeEvent<PointerEvent>) => void
    onPointerCancel: (e: ThreeEvent<PointerEvent>) => void
  }
}) {
  const owned = (e: ThreeEvent<PointerEvent>) => sameDragPointer(pointerId, e.pointerId)
  return (
    <mesh
      renderOrder={-10}
      pointerEventsType={{ deny: 'grab' }}
      onPointerMove={(e) => {
        if (!owned(e)) return
        handlers.onPointerMove(e)
      }}
      onPointerUp={(e) => {
        if (!owned(e)) return
        handlers.onPointerUp(e)
      }}
      onPointerCancel={(e) => {
        if (!owned(e)) return
        handlers.onPointerCancel(e)
      }}
    >
      <sphereGeometry args={[80, 12, 12]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
    </mesh>
  )
}

export function AxisGrab({
  origin,
  axis,
  color,
  handlers,
  drag,
}: {
  origin: Vec3
  axis: Vec3
  color: string
  handlers: ReturnType<typeof usePointDrag>['handlers']
  drag: boolean
}) {
  const setGrabHover = useSession((s) => s.setGrabHover)
  const len = Math.hypot(axis[0], axis[1], axis[2])
  if (len < 0.05) return null
  const mid = [origin[0] + axis[0] * 0.5, origin[1] + axis[1] * 0.5, origin[2] + axis[2] * 0.5] as Vec3
  const quat = lookAlong(v3(axis))
  return (
    <group>
      <mesh
        position={mid}
        quaternion={quat}
        pointerEventsType={{ deny: 'grab' }}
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
        <cylinderGeometry args={[0.32, 0.32, len + 0.5, 14]} />
        <meshBasicMaterial color={color} transparent opacity={drag ? 0.28 : 0.14} depthWrite={false} />
      </mesh>
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[0.05, 0.05, len, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={drag ? 0.85 : 0.4} />
      </mesh>
    </group>
  )
}

export function PointSphere({ spec, position, active }: { spec: PointSpec; position: Vec3; active: boolean }) {
  const touch = useSession((s) => s.touch)
  const movable = spec.id.endsWith('-handle')
  const color = spec.color ?? (active ? '#66f0ff' : '#d7e6ff')
  const { drag, pointerId, handlers } = usePointDrag(spec.id, spec)
  const setGrabHover = useSession((s) => s.setGrabHover)
  if (spec.marker === 'none') return null
  const radius = spec.ghost ? 0.22 : movable ? 0.38 : active ? 0.18 : 0.14

  return (
    <group>
      {movable && spec.axis && (
        <AxisGrab
          origin={spec.axisOrigin ?? [0, 0, 0]}
          axis={spec.axis}
          color={color}
          handlers={handlers}
          drag={drag}
        />
      )}
      {drag && pointerId != null && <DragSpaceCatcher handlers={handlers} pointerId={pointerId} />}
      <mesh
        position={position}
        pointerEventsType={{ deny: 'grab' }}
        onClick={(e) => {
          e.stopPropagation()
          if (!drag) touch(spec.id)
        }}
        {...(movable ? handlers : {})}
        onPointerOver={() => {
          document.body.style.cursor = movable ? 'grab' : 'pointer'
          if (movable) setGrabHover(true)
        }}
        onPointerOut={() => {
          if (!drag) document.body.style.cursor = 'default'
          setGrabHover(false)
        }}
      >
        <sphereGeometry args={[radius, 22, 22]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active || movable ? 0.85 : spec.ghost ? 0.15 : 0.3}
          transparent
          opacity={spec.ghost ? 0.35 : 1}
        />
        {spec.label && (
          <WorldLabel position={[0, 0.42, 0]} color={color} fontSize={0.14} onClick={() => touch(spec.id)}>
            {spec.label}
          </WorldLabel>
        )}
      </mesh>
      {spec.drop && Math.abs(position[1]) > 0.04 && (
        <mesh position={[position[0], position[1] / 2, position[2]]}>
          <cylinderGeometry args={[0.012, 0.012, Math.abs(position[1]), 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} transparent opacity={0.75} />
        </mesh>
      )}
      {spec.drop && (
        <mesh position={[position[0], 0.012, position[2]]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.08, 0.12, 24]} />
          <meshBasicMaterial color={color} transparent opacity={0.85} side={DoubleSide} depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}

export function SnapRing({ spec, dim }: { spec: SnapSpec; dim: 2 | 3 }) {
  const ring = Math.max(0.42, (spec.radius ?? 0.7) * 0.85)
  const rings = (
    <>
      <mesh renderOrder={-2}>
        <ringGeometry args={[ring - 0.045, ring + 0.045, 72]} />
        <meshBasicMaterial color="#b7f3ff" transparent opacity={0.72} side={DoubleSide} depthWrite={false} />
      </mesh>
      <mesh renderOrder={-2}>
        <ringGeometry args={[ring * 0.08, ring * 0.16, 24]} />
        <meshBasicMaterial color="#e7fbff" transparent opacity={0.5} side={DoubleSide} depthWrite={false} />
      </mesh>
    </>
  )
  if (dim === 3) {
    return (
      <Billboard position={spec.position} follow>
        {rings}
      </Billboard>
    )
  }
  return <group position={spec.position}>{rings}</group>
}

/** Prawa krawędź układu. Lewa karta składowych jest odbiciem tego punktu. */
export const TENSOR_ANCHOR: [number, number, number] = [4.6, 2.4, 0]

function boardNumber(n: number, normalized: boolean): string {
  if (normalized) return fmt(n, 2)
  const mag = Math.abs(n)
  if (mag < 0.005) return '0'
  if (mag < 1) return fmt(n, 2)
  if (Math.abs(n - Math.round(n)) < 0.05) return fmt(n, 0)
  return fmt(n, 1)
}

function cellLit(highlight: MatrixSpec['highlight'], i: number, j: number): boolean {
  switch (highlight) {
    case 'diag':
      return i === j
    case 'aybz':
      return i === 1 && j === 2
    case 'yz':
    case 'xz':
    case 'xy':
      return highlightColumns(highlight).includes(j)
    case 'axby':
      return i === 0 && j === 1
    case 'antisym':
      return i !== j
    case 'axbx':
      return i === 0 && j === 0
    case 'ayby':
      return i === 1 && j === 1
    case 'azbz':
      return i === 2 && j === 2
    default:
      return false
  }
}

export function TensorGrid({
  spec,
  poses,
  normalized,
}: {
  spec: MatrixSpec
  poses: Record<string, Pose>
  normalized: boolean
}) {
  const touch = useSession((s) => s.touch)
  const antisymOn = useSession((s) => s.antisymOn)
  const a = poses[spec.aId]
  const b = poses[spec.bId]
  if (!a || !b) return null
  const av: Vec3 = [a.to[0] - a.from[0], a.to[1] - a.from[1], a.to[2] - a.from[2]]
  const bv: Vec3 = [b.to[0] - b.from[0], b.to[1] - b.from[1], b.to[2] - b.from[2]]
  const mode = spec.mode === 'antisym' || antisymOn ? 'antisym' : spec.mode ?? 'tensor'
  const raw = mode === 'antisym' ? antisymmetric(av, bv) : tensor(av, bv)
  const F = frobenius(raw) || 1
  const shown = normalized ? raw.map((row) => row.map((v) => v / F)) : raw
  const axes = ['x', 'y', 'z'] as const
  const origin = TENSOR_ANCHOR
  const cell = 0.72
  const title = mode === 'antisym' ? 'a⊗b − b⊗a' : 'a ⊗ b'
  const axisTag = (letter: string, axis: (typeof axes)[number], value: number) => {
    const sub = axis === 'x' ? 'ₓ' : axis === 'y' ? 'ᵧ' : '_z'
    return `${letter}${sub}=${fmt(value, 2)}`
  }

  const grid = (
    matrix: number[][],
    source: number[][],
    norm: number,
    ox: number,
    oy: number,
    label: string,
    rowLetter: string,
    colLetter: string,
    rowVals: Vec3,
    colVals: Vec3,
  ) => {
    const peak =
      source.reduce((max, row) => row.reduce((inner, value) => Math.max(inner, Math.abs(value) / norm), max), 0) || 1
    return (
    <group position={[ox, oy, 0]}>
      <WorldLabel position={[0.72, 1.28, 0]} fontSize={0.16} color="#67e8f9">
        {label}
      </WorldLabel>
      {matrix.map((row, i) =>
        row.map((value, j) => {
          const id = `cell-${i}${j}`
          const highlighted = cellLit(spec.highlight, i, j)
          const dimDiag = mode === 'antisym' && i === j
          const rgb = tensorCellRgb(source[i]![j]! / norm, peak)
          const color = new Color().setRGB(rgb[0], rgb[1], rgb[2])
          return (
            <group key={id} position={[j * cell, -i * cell, 0]}>
              {highlighted && (
                <mesh position={[0, 0, -0.03]}>
                  <boxGeometry args={[0.7, 0.7, 0.03]} />
                  <meshBasicMaterial color="#f8fafc" transparent opacity={0.9} />
                </mesh>
              )}
              <mesh
                onClick={(e) => {
                  e.stopPropagation()
                  touch(id)
                }}
              >
                <boxGeometry args={[0.62, 0.62, 0.08]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={highlighted ? 0.42 : 0.05 + 0.7 * Math.max(rgb[0], rgb[2])}
                  transparent
                  opacity={dimDiag ? 0.25 : 0.94}
                />
              </mesh>
              <WorldLabel position={[0, 0, 0.08]} fontSize={0.12} color="#f8fafc">
                {boardNumber(value, normalized)}
              </WorldLabel>
            </group>
          )
        }),
      )}
      {axes.map((axis, i) => (
        <WorldLabel key={`c${axis}`} position={[i * cell, 0.62, 0]} fontSize={0.1} color="#e2e8f0">
          {axisTag(colLetter, axis, colVals[i] ?? 0)}
        </WorldLabel>
      ))}
      {axes.map((axis, i) => (
        <WorldLabel key={`r${axis}`} position={[-1.08, -i * cell, 0]} fontSize={0.1} color="#e2e8f0">
          {axisTag(rowLetter, axis, rowVals[i] ?? 0)}
        </WorldLabel>
      ))}
    </group>
    )
  }

  const ba = spec.mode === 'compare' && !antisymOn ? tensor(bv, av) : null
  const baF = ba ? frobenius(ba) || 1 : 1
  const baShown = ba && normalized ? ba.map((row) => row.map((v) => v / baF)) : ba

  return (
    <group position={origin}>
      {grid(shown, raw, F, 0, 0, `${title}${normalized ? ' / ‖A‖F' : ''}`, 'a', 'b', av, bv)}
      {ba && baShown && grid(baShown, ba, baF, 0, -3.2, 'b ⊗ a', 'b', 'a', bv, av)}
    </group>
  )
}

const VERSOR = { i: '#ff5a5a', j: '#5dff8a', k: '#5aa7ff' } as const

function UnitArrow({
  from,
  to,
  color,
  opacity,
  label,
}: {
  from: Vector3
  to: Vector3
  color: string
  opacity: number
  label?: string
}) {
  const dir = to.clone().sub(from)
  const len = dir.length()
  const unit = dir.clone().normalize()
  const quat = lookAlong(dir)
  const head = Math.min(0.28, len * 0.34)
  const shaftLen = Math.max(0.05, len - head)
  const shaftCenter = from.clone().addScaledVector(unit, shaftLen / 2)
  const coneCenter = from.clone().addScaledVector(unit, shaftLen + head / 2)
  const labelAt = shaftCenter.clone()
  if (Math.abs(unit.x) > 0.9) labelAt.y += 0.28
  else if (Math.abs(unit.y) > 0.9) labelAt.x += 0.28
  else labelAt.x += 0.28
  return (
    <group>
      <mesh position={shaftCenter.toArray()} quaternion={quat}>
        <cylinderGeometry args={[0.045, 0.045, shaftLen, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.28} transparent opacity={opacity} />
      </mesh>
      <mesh position={coneCenter.toArray()} quaternion={quat}>
        <coneGeometry args={[0.11, head, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={opacity} />
      </mesh>
      {label && (
        <WorldLabel position={labelAt.toArray()} color={color} fontSize={0.14}>
          {label}
        </WorldLabel>
      )}
    </group>
  )
}

function versorChain(count: number, axis: 0 | 1 | 2, origin: Vector3, color: string, label: string) {
  const arrows: { from: Vector3; to: Vector3; color: string; label: string }[] = []
  const sign = count < 0 ? -1 : 1
  const n = Math.abs(Math.round(count))
  const text = sign < 0 ? `−${label}` : label
  for (let i = 0; i < n; i++) {
    const from = origin.clone()
    from.setComponent(axis, origin.getComponent(axis) + i * sign)
    const to = from.clone()
    to.setComponent(axis, from.getComponent(axis) + sign)
    arrows.push({ from, to, color, label: text })
  }
  origin.setComponent(axis, origin.getComponent(axis) + n * sign)
  return arrows
}

type MovieArrow = {
  from: Vector3
  to: Vector3
  color: string
  label?: string
  appear: number
  vanish?: number
  /** Napis bez strzałki, np. równanie osi. */
  caption?: string
}

function versorTerm(count: number, letter: string): string {
  const mag = Math.abs(Math.round(count))
  const body = mag === 0 ? '0' : mag === 1 ? letter : `${mag}${letter}`
  return count < 0 ? `−${body}` : body
}

function signedUnits(
  start: Vector3,
  axis: 0 | 1 | 2,
  count: number,
  color: string,
  label: string | undefined,
  appear: number,
  vanish?: number,
): MovieArrow[] {
  const sign = count < 0 ? -1 : 1
  const n = Math.abs(Math.round(count))
  const arrows: MovieArrow[] = []
  for (let i = 0; i < n; i++) {
    const from = start.clone()
    from.setComponent(axis, start.getComponent(axis) + sign * i)
    const to = from.clone()
    to.setComponent(axis, from.getComponent(axis) + sign)
    arrows.push({ from, to, color, label: i === 0 ? label : undefined, appear, vanish })
  }
  return arrows
}

export function VersorMovie({ spec }: { spec: VersorMovieSpec }) {
  const { arrows, loop } = useMemo(() => {
    const made: MovieArrow[] = []
    const dt = 0.34
    if (spec.mode === 'sum' || spec.mode === 'cancel') {
      const origin = new Vector3()
      let t = 0.2
      const push = (count: number, axis: 0 | 1 | 2, color: string, label: string) => {
        const built = versorChain(count, axis, origin, color, label)
        for (const arrow of built) {
          made.push({ ...arrow, appear: t })
          t += dt
        }
      }
      push(spec.a.i, 0, VERSOR.i, 'i')
      push(spec.a.j, 1, VERSOR.j, 'j')
      push(spec.a.k, 2, VERSOR.k, 'k')
      push(spec.b.i, 0, VERSOR.i, 'i')
      push(spec.b.j, 1, VERSOR.j, 'j')
      push(spec.b.k, 2, VERSOR.k, 'k')
      if (spec.mode === 'cancel') {
        const note = new Vector3(0.45, 0.45, 0.35)
        made.push({
          from: note,
          to: note,
          color: '#f8fafc',
          appear: t + 0.15,
          caption: 'b + (−b) = 0',
        })
      } else {
        made.push({ from: new Vector3(), to: origin.clone(), color: '#ffd166', label: 'a+b', appear: t + 0.15 })
      }
      return { arrows: made, loop: t + 2.4 }
    }

    if (spec.mode === 'mirror') {
      const axes = [
        { axis: 0 as const, letter: 'i', color: VERSOR.i, a: spec.a.i, b: spec.b.i },
        { axis: 1 as const, letter: 'j', color: VERSOR.j, a: spec.a.j, b: spec.b.j },
        { axis: 2 as const, letter: 'k', color: VERSOR.k, a: spec.a.k, b: spec.b.k },
      ]
      let t = 0.25
      for (const axis of axes) {
        made.push(
          ...signedUnits(new Vector3(), axis.axis, axis.a, axis.color, `b: ${versorTerm(axis.a, axis.letter)}`, t),
        )
        t += 0.42
        made.push(
          ...signedUnits(new Vector3(), axis.axis, axis.b, axis.color, `−b: ${versorTerm(axis.b, axis.letter)}`, t),
        )
        t += 0.42
      }
      return { arrows: made, loop: t + 2.2 }
    }

    const cursor = new Vector3()
    let t = 0.3
    const axes = [
      { axis: 0 as const, letter: 'i', a: spec.a.i, b: spec.b.i, color: VERSOR.i, side: new Vector3(0, 1.2, 0), caption: new Vector3(0.4, 2.45, 0.35) },
      { axis: 1 as const, letter: 'j', a: spec.a.j, b: spec.b.j, color: VERSOR.j, side: new Vector3(0, 0, 1.2), caption: new Vector3(0.2, 1.35, 1.85) },
      { axis: 2 as const, letter: 'k', a: spec.a.k, b: spec.b.k, color: VERSOR.k, side: new Vector3(1.05, 0, 0), caption: new Vector3(0.35, -1.4, 1.15) },
    ]
    for (const axis of axes) {
      const show = t
      const hide = t + 1.7
      const diff = axis.a - axis.b
      made.push(
        ...signedUnits(cursor.clone().add(axis.side), axis.axis, axis.a, axis.color, `a: ${versorTerm(axis.a, axis.letter)}`, show, hide),
      )
      made.push(
        ...signedUnits(cursor.clone().sub(axis.side), axis.axis, axis.b, axis.color, `b: ${versorTerm(axis.b, axis.letter)}`, show, hide),
      )
      const captionAt = cursor.clone().add(axis.caption)
      made.push({
        from: captionAt,
        to: captionAt,
        color: '#f8fafc',
        appear: show,
        vanish: hide + 0.85,
        caption: `${versorTerm(axis.a, axis.letter)} − ${axis.b < 0 ? `(${versorTerm(axis.b, axis.letter)})` : versorTerm(axis.b, axis.letter)} = ${versorTerm(diff, axis.letter)}`,
      })
      made.push(...signedUnits(cursor.clone(), axis.axis, diff, axis.color, versorTerm(diff, axis.letter), hide))
      cursor.setComponent(axis.axis, cursor.getComponent(axis.axis) + diff)
      t = hide + 0.55
    }
    made.push({ from: new Vector3(), to: cursor.clone(), color: '#ffd166', label: 'a−b', appear: t })
    return { arrows: made, loop: t + 3.1 }
  }, [spec.mode, spec.a.i, spec.a.j, spec.a.k, spec.b.i, spec.b.j, spec.b.k])

  const t0 = useRef<number | null>(null)
  const group = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (t0.current == null) t0.current = clock.elapsedTime
    const time = (clock.elapsedTime - t0.current) % loop
    if (!group.current) return
    group.current.children.forEach((child, idx) => {
      const arrow = arrows[idx]
      child.visible = Boolean(arrow && time >= arrow.appear && (arrow.vanish == null || time < arrow.vanish))
    })
  })
  return (
    <group ref={group}>
      {arrows.map((arrow, idx) =>
        arrow.caption ? (
          <group key={idx}>
            <WorldLabel position={[arrow.from.x, arrow.from.y, arrow.from.z]} color={arrow.color} fontSize={0.16}>
              {arrow.caption}
            </WorldLabel>
          </group>
        ) : (
          <UnitArrow key={idx} from={arrow.from} to={arrow.to} color={arrow.color} opacity={0.95} label={arrow.label} />
        ),
      )}
    </group>
  )
}

export function UnitBricks({ spec }: { spec: BrickSpec }) {
  const arrows = useMemo(() => {
    const origin = new Vector3()
    return [
      ...versorChain(spec.i, 0, origin, VERSOR.i, 'i'),
      ...versorChain(spec.j, 1, origin, VERSOR.j, 'j'),
      ...versorChain(spec.k, 2, origin, VERSOR.k, 'k'),
    ]
  }, [spec.i, spec.j, spec.k])
  const opacity = spec.merge ? 0.55 : 0.95
  const t0 = useRef<number | null>(null)
  const group = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (t0.current == null) t0.current = clock.elapsedTime
    const t = clock.elapsedTime - t0.current
    if (!group.current) return
    group.current.children.forEach((child, idx) => {
      child.visible = spec.merge || t > idx * 0.35
    })
  })
  return (
    <group ref={group}>
      {arrows.map((arrow, idx) => (
        <UnitArrow key={idx} from={arrow.from} to={arrow.to} color={arrow.color} opacity={opacity} label={arrow.label} />
      ))}
    </group>
  )
}

const SKIN = '#f4c7a4'

function Bone({
  from,
  to,
  radius,
}: {
  from: [number, number, number]
  to: [number, number, number]
  radius: number
}) {
  const a = new Vector3(...from)
  const b = new Vector3(...to)
  const dir = b.clone().sub(a)
  const len = Math.max(dir.length(), 0.08)
  const mid = a.clone().add(b).multiplyScalar(0.5)
  return (
    <mesh position={mid.toArray()} quaternion={lookAlong(dir)}>
      <capsuleGeometry args={[radius, Math.max(0.04, len - radius * 1.5), 6, 12]} />
      <meshStandardMaterial color={SKIN} roughness={0.4} metalness={0.02} />
    </mesh>
  )
}

/** Prawa dłoń. `axes`: układ współrzędnych. `cross`: śródręcza wzdłuż a, paliczek bliższy kciuka wzdłuż a×b. */
export function RightHandHint({
  align = 'axes',
  aId = 'a',
  bId = 'b',
}: {
  align?: 'axes' | 'cross'
  aId?: string
  bId?: string
}) {
  const aPose = useSession((s) => s.poses[aId])
  const bPose = useSession((s) => s.poses[bId])
  const resultPose = useSession((s) => s.poses.r ?? s.poses['cross-fixed'] ?? s.poses.iloczyn)
  const swapCross = useSession((s) => s.swapCross)
  const fingers = [
    { z: -0.36, curl: 0.85, r: 0.09 },
    { z: -0.12, curl: 0.98, r: 0.095 },
    { z: 0.12, curl: 0.9, r: 0.09 },
    { z: 0.34, curl: 0.72, r: 0.078 },
  ]
  const touch = useSession((s) => s.touch)
  const handGoal = useSession((s) => {
    const goal = s.steps[s.stepIndex]?.goal
    return goal?.type === 'touch' && goal.id === 'hand'
  })
  const turned = useSession((s) => handGoal && s.verdict === 'ok')
  const spin = useRef<Group>(null)
  useFrame((_, delta) => {
    const node = spin.current
    if (!node) return
    const target = turned ? Math.PI / 3 : 0
    const diff = target - node.rotation.z
    if (Math.abs(diff) < 0.002) {
      node.rotation.z = target
      return
    }
    node.rotation.z += Math.sign(diff) * Math.min(Math.abs(diff), delta * 1.8)
  })
  const posed =
    align === 'cross'
      ? aPose && bPose
        ? handAlongCross(aPose, bPose, swapCross)
        : handAlongResult(aPose, resultPose, swapCross)
      : null
  const place = posed
    ? { position: posed.position, quaternion: posed.quaternion, scale: posed.scale }
    : { position: [0.85, 0.38, 0.55] as [number, number, number], rotation: [-0.18, 0.42, -0.06] as [number, number, number], scale: 1.2 }
  return (
    <group
      {...place}
      onClick={
        handGoal
          ? (e) => {
              e.stopPropagation()
              touch('hand')
            }
          : undefined
      }
      onPointerOver={
        handGoal
          ? () => {
              document.body.style.cursor = 'pointer'
            }
          : undefined
      }
      onPointerOut={
        handGoal
          ? () => {
              document.body.style.cursor = 'default'
            }
          : undefined
      }
    >
      <group ref={spin}>
      <mesh position={[0.05, 0.02, 0]} scale={[0.58, 0.2, 0.46]}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshStandardMaterial color={SKIN} roughness={0.48} metalness={0.02} />
      </mesh>
      <mesh position={[-0.55, -0.02, 0]} scale={[0.28, 0.16, 0.28]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={SKIN} roughness={0.48} />
      </mesh>
      {fingers.map((f) =>
        posed ? (
          <group key={f.z}>
            <mesh position={[0.55, 0.06, f.z * 0.72]}>
              <sphereGeometry args={[f.r * 0.95, 16, 12]} />
              <meshStandardMaterial color={SKIN} roughness={0.45} />
            </mesh>
            <Bone
              from={[POSED_FINGER_META.from[0], POSED_FINGER_META.from[1], f.z * 0.72]}
              to={[POSED_FINGER_META.to[0], POSED_FINGER_META.to[1], f.z * 0.72]}
              radius={f.r * 0.92}
            />
            <Bone from={[1.12, 0.1, f.z * 0.72]} to={[1.42, 0.1 + f.curl * 0.42, f.z * 0.72]} radius={f.r * 0.78} />
            <Bone from={[1.42, 0.1 + f.curl * 0.42, f.z * 0.72]} to={[1.36, 0.1 + f.curl * 0.95, f.z * 0.72]} radius={f.r * 0.64} />
            <mesh position={[1.36, 0.1 + f.curl * 0.95, f.z * 0.72]}>
              <sphereGeometry args={[f.r * 0.62, 12, 10]} />
              <meshStandardMaterial color={SKIN} roughness={0.4} />
            </mesh>
          </group>
        ) : (
          <group key={f.z}>
            <mesh position={[0.62, 0.1, f.z]}>
              <sphereGeometry args={[f.r * 1.05, 16, 12]} />
              <meshStandardMaterial color={SKIN} roughness={0.45} />
            </mesh>
            <Bone from={[0.7, 0.1, f.z]} to={[1.28, 0.22, f.z]} radius={f.r} />
            <Bone from={[1.28, 0.22, f.z]} to={[1.58, 0.22 + f.curl * 0.72, f.z]} radius={f.r * 0.84} />
            <Bone from={[1.58, 0.22 + f.curl * 0.72, f.z]} to={[1.4, 0.22 + f.curl * 0.72 + 0.48, f.z]} radius={f.r * 0.7} />
            <mesh position={[1.4, 0.22 + f.curl * 0.72 + 0.48, f.z]}>
              <sphereGeometry args={[f.r * 0.72, 12, 10]} />
              <meshStandardMaterial color={SKIN} roughness={0.4} />
            </mesh>
          </group>
        ),
      )}
      {posed ? (
        <>
          <Bone from={POSED_THUMB.metacarpal.from} to={POSED_THUMB.metacarpal.to} radius={0.095} />
          <Bone from={POSED_THUMB.proximal.from} to={POSED_THUMB.proximal.to} radius={0.078} />
          <mesh position={POSED_THUMB.proximal.to}>
            <sphereGeometry args={[0.082, 12, 10]} />
            <meshStandardMaterial color={SKIN} roughness={0.4} />
          </mesh>
        </>
      ) : (
        <>
          <Bone from={[0.0, 0.0, 0.36]} to={[0.18, 0.14, 0.92]} radius={0.105} />
          <Bone from={[0.18, 0.14, 0.92]} to={[0.12, 0.28, 1.38]} radius={0.085} />
          <mesh position={[0.12, 0.28, 1.38]}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshStandardMaterial color={SKIN} roughness={0.4} />
          </mesh>
        </>
      )}
      </group>
    </group>
  )
}

export function PerpCircle() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 2]}>
      <ringGeometry args={[1.85, 2.05, 64]} />
      <meshStandardMaterial color="#66f0ff" emissive="#66f0ff" emissiveIntensity={0.4} side={DoubleSide} transparent opacity={0.7} />
    </mesh>
  )
}
