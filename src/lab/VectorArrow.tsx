import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DoubleSide, Matrix4, Quaternion, Raycaster, Vector2, Vector3, type Mesh } from 'three'
import type { SnapSpec, VectorSpec } from '../curriculum/types'
import { acceptDragHit, keepMinLength, offsetOnPlane, snapIntegerTip } from '../lib/dragPose'
import { add, dist, length, scale, sub, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { sameDragPointer } from './dragPointer'
import { DragSpaceCatcher } from './Interactives'
import { AXIS, lookAlong, v3 } from './math3'
import {
  SHAFT_HIT_RADIUS,
  TIP_HIT_RADIUS,
  TIP_HIT_RADIUS_HOT,
  ZERO_HANDLE_ORDER,
  ZERO_HANDLE_RADIUS,
  ZERO_LEN,
  grabHandlePoint,
  isGrabbable,
  isTipGrab,
  showFatHitCylinder,
  vectorMeshRaycast,
} from './vectorGrab'
import { bivectorAxes } from './bivectorAxes'
import { OrientedEdges } from './orientedEdges'
import { WorldLabel } from './WorldLabel'
import { DragPlane } from './dragPlane'

const denyGrab = { deny: 'grab' as const }

const CONE_H = 0.34

function flatten(p: Vec3, dim: 2 | 3, z: number): Vec3 {
  return dim === 2 ? [p[0], p[1], z] : p
}

function applyConstraint(
  spec: VectorSpec,
  pose: Pose,
  grab: 'body' | 'tip',
  world: Vec3,
  dim: 2 | 3,
  offset: Vec3,
): Pose {
  const z = pose.from[2]
  const dir0 = sub(spec.to, spec.from)
  const disp = sub(pose.to, pose.from)

  if (spec.constraint === 'carry' || (spec.constraint === 'pivot' && grab === 'tip')) {
    const to = flatten(world, dim, z)
    return { from: flatten(sub(to, disp), dim, z), to }
  }

  if (spec.constraint === 'spin' || (spec.constraint === 'pivot' && grab === 'body')) {
    const origin = pose.from
    let rel = sub(world, origin)
    if (dim === 2) rel = [rel[0], rel[1], 0]
    const n = length(rel)
    if (n < 1e-4) return pose
    const radius = Math.max(length(disp), 0.4)
    return { from: origin, to: add(origin, scale(rel, radius / n)) }
  }

  if (spec.constraint === 'orbit' || spec.constraint === 'tip') {
    const origin = pose.from
    let rel = sub(world, origin)
    if (dim === 2) rel = [rel[0], rel[1], 0]
    const n = length(rel)
    if (n < 1e-4) return pose
    if (spec.constraint === 'orbit') {
      const radius = Math.max(length(disp), 0.4)
      return { from: origin, to: add(origin, scale(rel, radius / n)) }
    }
    const nextTo = flatten(add(origin, rel), dim, z)
    return { from: origin, to: keepMinLength(origin, nextTo, disp) }
  }

  if (spec.constraint === 'scale' || (grab === 'tip' && spec.constraint !== 'free' && spec.constraint !== 'full' && spec.constraint !== 'place' && spec.constraint !== 'line')) {
    const origin = pose.from
    const dir = length(dir0) > 1e-6 ? dir0 : ([1, 0, 0] as Vec3)
    const t =
      ((world[0] - origin[0]) * dir[0] + (world[1] - origin[1]) * dir[1] + (world[2] - origin[2]) * dir[2]) /
      Math.max(length(dir) ** 2, 1e-8)
    return { from: origin, to: add(origin, scale(dir, t)) }
  }

  if (spec.constraint === 'line') {
    const dir = dir0
    const target = add(world, offset)
    const t =
      ((target[0] - spec.from[0]) * dir[0] + (target[1] - spec.from[1]) * dir[1] + (target[2] - spec.from[2]) * dir[2]) /
      Math.max(length(dir) ** 2, 1e-8)
    const from = add(spec.from, scale(dir, t))
    return { from, to: add(from, dir0) }
  }

  if (spec.constraint === 'free' || spec.constraint === 'full' || spec.constraint === 'place') {
    const from = flatten(add(world, offset), dim, z)
    return { from, to: add(from, disp) }
  }
  return pose
}

function magnetize(pose: Pose, spec: VectorSpec, snaps: SnapSpec[]): { pose: Pose; zoneId: string | null } {
  let best: SnapSpec | null = null
  let bestD = Infinity
  for (const zone of snaps) {
    if (zone.forObject !== spec.id) continue
    const anchor = zone.anchor === 'tip' ? pose.to : pose.from
    const d = dist(anchor, zone.position)
    const r = zone.radius ?? 0.7
    if (d <= r && d < bestD) {
      best = zone
      bestD = d
    }
  }
  if (!best) return { pose, zoneId: null }
  const zoneId = best.countsAs ?? best.id
  const rigid =
    spec.constraint === 'carry' ||
    spec.constraint === 'free' ||
    spec.constraint === 'full' ||
    spec.constraint === 'place' ||
    spec.constraint === 'line'
  if (best.anchor === 'tip') {
    if (!rigid) return { pose: { from: pose.from, to: best.position }, zoneId }
    const d = sub(pose.to, pose.from)
    return { pose: { from: sub(best.position, d), to: best.position }, zoneId }
  }
  const d = sub(pose.to, pose.from)
  return { pose: { from: best.position, to: add(best.position, d) }, zoneId }
}

export function VectorArrow({
  spec,
  pose,
  dim,
  active,
  integerSnap = false,
  releaseIntegerSnap = false,
}: {
  spec: VectorSpec
  pose: Pose
  dim: 2 | 3
  active: boolean
  integerSnap?: boolean
  releaseIntegerSnap?: boolean
}) {
  const touch = useSession((s) => s.touch)
  const updateVectorPose = useSession((s) => s.updateVectorPose)
  const checkSnap = useSession((s) => s.checkSnap)
  const setDragging = useSession((s) => s.setDragging)
  const setGrabHover = useSession((s) => s.setGrabHover)
  const snaps = useSession((s) => s.steps[s.stepIndex]?.scene.snaps ?? [])
  const { camera, gl } = useThree()
  const shaft = useRef<Mesh>(null)
  const [grabbing, setGrabbing] = useState<'body' | 'tip' | null>(null)
  const [nearSnap, setNearSnap] = useState(false)
  const poseRef = useRef(pose)
  const offsetRef = useRef<Vec3>([0, 0, 0])
  const magnetRef = useRef<string | null>(null)
  const grabbingRef = useRef<'body' | 'tip' | null>(null)
  const pointerIdRef = useRef<number | null>(null)
  const [pointerId, setPointerId] = useState<number | null>(null)

  useEffect(() => {
    poseRef.current = pose
  }, [pose])

  const from = v3(pose.from)
  const to = v3(pose.to)
  const dir = to.clone().sub(from)
  const len = dir.length()
  const quat = lookAlong(dir)
  const opacity = spec.opacity ?? 1
  const unit = len > 1e-6 ? dir.clone().normalize() : new Vector3(0, 1, 0)
  const head = spec.segment ? 0 : CONE_H
  const overlap = head > 0 ? 0.03 : 0
  const shaftLen = Math.max(0.06, len - head + overlap)
  const shaftCenter = from.clone().addScaledVector(unit, shaftLen / 2)
  const coneCenter = from.clone().addScaledVector(unit, Math.max(head, len) - head / 2)
  const handle = from.clone().addScaledVector(unit, shaftLen * 0.45)

  const plane = useMemo(() => new DragPlane(), [])
  const raycaster = useMemo(() => new Raycaster(), [])
  const ndc = useMemo(() => new Vector2(), [])

  function worldFromClient(ev: PointerEvent): Vec3 | null {
    return plane.fromClient(ev, gl.domElement, camera, raycaster, ndc)
  }

  function worldFromEvent(e: ThreeEvent<PointerEvent>): Vec3 | null {
    if (e.ray) return plane.intersect(e.ray)
    return worldFromClient(e.nativeEvent)
  }

  function applyWorld(world: Vec3) {
    const kind = grabbingRef.current
    if (!kind) return
    const prevAnchor = kind === 'tip' ? poseRef.current.to : poseRef.current.from
    const hit = acceptDragHit(world, prevAnchor)
    if (!hit) return
    let next = applyConstraint(spec, poseRef.current, kind, hit, dim, offsetRef.current)
    if (integerSnap && !releaseIntegerSnap) {
      if (kind === 'tip') {
        next = { from: next.from, to: snapIntegerTip(next.from, next.to, dim) }
      } else {
        const from: Vec3 = [Math.round(next.from[0]), Math.round(next.from[1]), dim === 2 ? 0 : Math.round(next.from[2])]
        const d = sub(next.to, next.from)
        next = { from, to: add(from, d) }
      }
    }
    const mag = magnetize(next, spec, snaps)
    next = mag.pose
    magnetRef.current = mag.zoneId
    setNearSnap(mag.zoneId != null)
    poseRef.current = next
    updateVectorPose(spec.id, next)
  }

  function aimSnapPlane(grab: 'body' | 'tip') {
    const translating =
      spec.constraint === 'carry' ||
      spec.constraint === 'free' ||
      spec.constraint === 'full' ||
      spec.constraint === 'place'
    if (dim !== 3 || !translating) return false
    const zone = snaps.find((item) => item.forObject === spec.id && item.marker !== false) ?? snaps.find((item) => item.forObject === spec.id)
    if (!zone) return false
    const disp = sub(poseRef.current.to, poseRef.current.from)
    const movesTip = grab === 'tip'
    const target =
      zone.anchor === 'tip'
        ? movesTip
          ? zone.position
          : sub(zone.position, disp)
        : movesTip
          ? add(zone.position, disp)
          : zone.position
    const normal = new Vector3()
    camera.getWorldDirection(normal)
    plane.captureFacing(target, normal)
    return true
  }

  function claimPointer(e: ThreeEvent<PointerEvent>) {
    pointerIdRef.current = e.pointerId
    setPointerId(e.pointerId)
  }

  function start(kind: 'body' | 'tip', e: ThreeEvent<PointerEvent>) {
    if (!spec.constraint || spec.constraint === 'none') return
    if (pointerIdRef.current != null && !sameDragPointer(pointerIdRef.current, e.pointerId)) return
    e.stopPropagation()
    e.object.setPointerCapture(e.pointerId)
    const grab: 'body' | 'tip' =
      spec.constraint === 'carry' || (spec.constraint === 'pivot' && kind === 'tip')
        ? 'tip'
        : spec.constraint === 'spin' || (spec.constraint === 'pivot' && kind === 'body')
          ? 'body'
          : kind === 'body' || spec.constraint === 'free' || spec.constraint === 'full' || spec.constraint === 'place' || spec.constraint === 'line'
            ? 'body'
            : 'tip'
    const aimed = aimSnapPlane(grab)
    if (!aimed && e.ray) plane.capture(e.ray, dim, [e.point.x, e.point.y, e.point.z])
    const world = worldFromEvent(e)
    if (!world) return
    claimPointer(e)
    if (grab === 'tip') {
      offsetRef.current = [0, 0, 0]
      grabbingRef.current = 'tip'
      setGrabbing('tip')
    } else if (spec.constraint === 'spin' || (spec.constraint === 'pivot' && kind === 'body')) {
      offsetRef.current = [0, 0, 0]
      grabbingRef.current = 'body'
      setGrabbing('body')
    } else {
      const raw = sub(poseRef.current.from, world)
      const n = plane.plane.normal
      offsetRef.current = aimed ? offsetOnPlane(raw, [n.x, n.y, n.z]) : raw
      grabbingRef.current = 'body'
      setGrabbing('body')
    }
    setDragging(true)
  }

  function finish(e?: ThreeEvent<PointerEvent>) {
    if (!grabbingRef.current) return
    if (e && 'pointerId' in e && !sameDragPointer(pointerIdRef.current, e.pointerId)) return
    if (releaseIntegerSnap) {
      const poseNow = poseRef.current
      const to = snapIntegerTip(poseNow.from, poseNow.to, dim)
      const snapped = { from: poseNow.from, to }
      poseRef.current = snapped
      updateVectorPose(spec.id, snapped)
    }
    if (e) {
      try {
        e.object.releasePointerCapture(e.pointerId)
      } catch {
        /* already released */
      }
    }
    grabbingRef.current = null
    pointerIdRef.current = null
    setPointerId(null)
    setGrabbing(null)
    setNearSnap(false)
    setDragging(false)
    const zoneId = magnetRef.current
    magnetRef.current = null
    if (zoneId) checkSnap(spec.id, zoneId)
  }

  function onMove(e: ThreeEvent<PointerEvent>) {
    if (!sameDragPointer(pointerIdRef.current, e.pointerId)) return
    e.stopPropagation()
    const world = worldFromEvent(e)
    if (world) applyWorld(world)
  }

  useEffect(() => {
    if (!grabbing) return
    const move = (ev: PointerEvent) => {
      if (!sameDragPointer(pointerIdRef.current, ev.pointerId)) return
      if (ev.pointerType !== 'mouse' && ev.pointerType !== 'touch' && ev.pointerType !== 'pen') return
      ev.preventDefault()
      const world = worldFromClient(ev)
      if (world) applyWorld(world)
    }
    const up = (ev: PointerEvent) => {
      if (!sameDragPointer(pointerIdRef.current, ev.pointerId)) return
      finish()
    }
    window.addEventListener('pointermove', move, { passive: false })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [grabbing, spec, dim, snaps, integerSnap, releaseIntegerSnap])

  useFrame(({ clock }) => {
    if (!shaft.current) return
    const mat = shaft.current.material as unknown as { emissiveIntensity: number }
    mat.emissiveIntensity = active || grabbing ? 0.75 + Math.sin(clock.elapsedTime * 5) * 0.25 : 0.22
  })

  const grabbable = isGrabbable(spec)
  // pick: false gasi promień na trzonie. Gruby walec 0.34 dostaje tylko chwyt albo jawne pick: true.
  const pass = vectorMeshRaycast(spec) ? undefined : () => null
  const fatHit = showFatHitCylinder(spec)
  const zero = len < ZERO_LEN
  const labelSide = new Vector3(-unit.y, unit.x, 0)
  if (labelSide.lengthSq() < 1e-8) labelSide.set(1, 0, 0)
  labelSide.normalize()
  const labelAt = (zero ? from.clone() : shaftCenter.clone()).addScaledVector(labelSide, 0.28)
  if (dim === 2) labelAt.z += 0.04
  const magnetHot = nearSnap && grabbing != null
  const tailAim =
    grabbable &&
    spec.constraint !== 'carry' &&
    spec.constraint !== 'spin' &&
    spec.constraint !== 'pivot' &&
    snaps.some((zone) => zone.forObject === spec.id && zone.anchor !== 'tip')
  const tipGrab = isTipGrab(spec)
  const handleAt = v3(
    grabHandlePoint(
      spec,
      pose.from,
      pose.to,
      [shaftCenter.x, shaftCenter.y, shaftCenter.z],
      tailAim,
      [handle.x, handle.y, handle.z],
    ),
  )
  const dragHandlers = {
    onPointerDown: (e: ThreeEvent<PointerEvent>) => {
      if (spec.constraint === 'carry') return
      if (spec.constraint === 'spin' || spec.constraint === 'pivot') start('body', e)
      else start(spec.grabAnchor === 'tip' ? 'tip' : 'body', e)
    },
    onPointerMove: onMove,
    onPointerUp: (e: ThreeEvent<PointerEvent>) => finish(e),
    onPointerCancel: (e: ThreeEvent<PointerEvent>) => finish(e),
    onLostPointerCapture: (e: ThreeEvent<PointerEvent>) => {
      if (!sameDragPointer(pointerIdRef.current, e.pointerId)) return
      if (e.nativeEvent.buttons !== 0) return
      finish()
    },
  }

  const showLine = Boolean(spec.lineOfAction) && len > 0.08

  const bivector = spec.bivector && len > 0.15

  return (
    <group>
      {showLine && (
        <group quaternion={quat} position={from.toArray()}>
          <mesh
            onClick={(e) => {
              e.stopPropagation()
              touch(`line-${spec.id}`)
            }}
          >
            <cylinderGeometry args={[0.028, 0.028, 24, 12]} />
            <meshStandardMaterial color={AXIS.line} emissive={AXIS.line} emissiveIntensity={0.55} />
          </mesh>
          <LineHit y0={-12} y1={-0.28} onTouch={() => touch(`line-${spec.id}`)} />
          <LineHit y0={len + 0.42} y1={12} onTouch={() => touch(`line-${spec.id}`)} />
        </group>
      )}
      {bivector && (
        <Bivector
          from={from}
          dir={dir}
          color={spec.color}
          id={`bivector-${spec.id}`}
          anchor={spec.bivectorAnchor}
        />
      )}
      {grabbing && pointerId != null && <DragSpaceCatcher handlers={dragHandlers} pointerId={pointerId} />}
      {zero ? (
        tipGrab && grabbable ? null : (
        <mesh
          position={from.toArray()}
          pointerEventsType={denyGrab}
          raycast={pass}
          {...(grabbable ? dragHandlers : {})}
          onClick={(e) => {
            if (spec.pick === false) return
            e.stopPropagation()
            touch(spec.id)
          }}
          onPointerOver={() => {
            document.body.style.cursor = grabbable ? 'grab' : 'pointer'
            if (grabbable) setGrabHover(true)
          }}
          onPointerOut={() => {
            if (!grabbing) document.body.style.cursor = 'default'
            setGrabHover(false)
          }}
        >
          <sphereGeometry args={[grabbable ? 0.28 : 0.12, 16, 16]} />
          <meshStandardMaterial color={spec.color} emissive={spec.color} emissiveIntensity={0.5} />
        </mesh>
        )
      ) : (
        <group
          pointerEventsType={denyGrab}
          raycast={pass}
          {...dragHandlers}
          onClick={(e) => {
            if (grabbing || spec.pick === false) return
            e.stopPropagation()
            touch(spec.id)
          }}
          onPointerOver={() => {
            document.body.style.cursor = grabbable ? 'grab' : 'pointer'
            if (grabbable) setGrabHover(true)
          }}
          onPointerOut={() => {
            if (!grabbing) document.body.style.cursor = 'default'
            setGrabHover(false)
          }}
        >
          {fatHit && (
          <mesh position={shaftCenter.toArray()} quaternion={quat} renderOrder={2} raycast={pass}>
            <cylinderGeometry args={[active ? 0.42 : SHAFT_HIT_RADIUS, active ? 0.42 : SHAFT_HIT_RADIUS, shaftLen + 0.28, 10]} />
            <meshBasicMaterial transparent opacity={grabbable || active ? 0.08 : 0} color={spec.color} depthWrite={false} />
          </mesh>
          )}
          <mesh ref={shaft} position={shaftCenter.toArray()} quaternion={quat} raycast={pass}>
            <cylinderGeometry args={[0.055, 0.055, shaftLen, 14]} />
            <meshStandardMaterial
              color={spec.color}
              emissive={spec.color}
              emissiveIntensity={0.22}
              transparent
              opacity={opacity}
              wireframe={spec.dashed}
            />
          </mesh>
          {spec.segment ? null : (
            <mesh
              position={coneCenter.toArray()}
              quaternion={quat}
              renderOrder={4}
              pointerEventsType={denyGrab}
              raycast={pass}
              onPointerDown={(e) => {
                if (spec.constraint === 'spin') return
                if (spec.constraint === 'carry' || spec.constraint === 'pivot') start('tip', e)
                else start(spec.constraint === 'scale' || spec.constraint === 'orbit' || spec.constraint === 'tip' ? 'tip' : 'body', e)
              }}
            >
              <coneGeometry args={[0.14, CONE_H, 18]} />
              <meshStandardMaterial
                color={spec.color}
                emissive={spec.color}
                emissiveIntensity={0.5}
                transparent
                opacity={opacity}
              />
            </mesh>
          )}
          {!tailAim && (
            <mesh position={from.toArray()} raycast={pass}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color={spec.color} emissive={spec.color} emissiveIntensity={0.4} />
            </mesh>
          )}
          {grabbable && spec.constraint !== 'carry' && !tipGrab && (
            <mesh position={handleAt.toArray()}>
              <sphereGeometry
                args={[
                  spec.constraint === 'spin' || spec.constraint === 'pivot' || tailAim ? 0.16 : magnetHot ? 0.16 : 0.12,
                  16,
                  16,
                ]}
              />
              <meshStandardMaterial
                color="#ffffff"
                emissive={magnetHot ? '#66f0ff' : spec.color}
                emissiveIntensity={magnetHot ? 0.9 : 0.35}
                transparent
                opacity={0.9}
              />
            </mesh>
          )}
        </group>
      )}
      {grabbable && spec.constraint !== 'carry' && tipGrab && (
        <mesh
          position={handleAt.toArray()}
          renderOrder={ZERO_HANDLE_ORDER}
          pointerEventsType={denyGrab}
          {...dragHandlers}
          onPointerDown={(e) => start('tip', e)}
          onClick={(e) => {
            if (grabbing || spec.pick === false) return
            e.stopPropagation()
            touch(spec.id)
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'grab'
            setGrabHover(true)
          }}
          onPointerOut={() => {
            if (!grabbing) document.body.style.cursor = 'default'
            setGrabHover(false)
          }}
        >
          <sphereGeometry args={[zero ? ZERO_HANDLE_RADIUS : magnetHot ? TIP_HIT_RADIUS_HOT : TIP_HIT_RADIUS, 18, 18]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={magnetHot ? '#66f0ff' : spec.color}
            emissiveIntensity={magnetHot ? 0.9 : 0.45}
            transparent
            opacity={0.95}
          />
        </mesh>
      )}
      {(spec.constraint === 'carry' || spec.constraint === 'pivot') && (
        <mesh position={to.toArray()} onPointerDown={(e) => start('tip', e)}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive={spec.color} emissiveIntensity={0.65} />
        </mesh>
      )}
      {spec.label && (
        <WorldLabel
          position={labelAt.toArray()}
          color={spec.color}
          onClick={spec.pick === false ? undefined : () => touch(spec.id)}
        >
          {spec.label}
        </WorldLabel>
      )}
    </group>
  )
}

function LineHit({ y0, y1, onTouch }: { y0: number; y1: number; onTouch: () => void }) {
  const span = y1 - y0
  if (span < 0.4) return null
  return (
    <mesh
      position={[0, (y0 + y1) / 2, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onTouch()
      }}
    >
      <cylinderGeometry args={[0.14, 0.14, span, 8]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

function Bivector({
  from,
  dir,
  color,
  id,
  anchor = 'tail',
}: {
  from: Vector3
  dir: Vector3
  color: string
  id: string
  anchor?: 'tail' | 'center'
}) {
  const touch = useSession((s) => s.touch)
  const { x, y, n } = bivectorAxes(dir)
  const side = Math.sqrt(Math.max(dir.length(), 0.2))
  const m = new Matrix4().makeBasis(x, y, n)
  const q = new Quaternion().setFromRotationMatrix(m)
  const pos = anchor === 'center' ? from.clone().addScaledVector(dir, 0.5) : from.clone()
  const half = side / 2
  const corners = [
    pos.clone().addScaledVector(x, -half).addScaledVector(y, -half),
    pos.clone().addScaledVector(x, half).addScaledVector(y, -half),
    pos.clone().addScaledVector(x, half).addScaledVector(y, half),
    pos.clone().addScaledVector(x, -half).addScaledVector(y, half),
  ]
  const touchPlane = () => touch(id)
  return (
    <group>
      <mesh
        position={pos.toArray()}
        quaternion={q}
        onClick={(e) => {
          e.stopPropagation()
          touchPlane()
        }}
      >
        <planeGeometry args={[side, side]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.28}
          depthWrite={false}
          side={DoubleSide}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
      <OrientedEdges corners={corners} onTouch={touchPlane} />
    </group>
  )
}
