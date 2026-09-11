import { Html, Line } from '@react-three/drei'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef, useState, useEffect } from 'react'
import { DoubleSide, Matrix4, Plane, Quaternion, Raycaster, Vector2, Vector3, type Mesh } from 'three'
import type { VectorSpec } from '../curriculum/types'
import { getModule } from '../curriculum'
import { add, dist, length, scale, sub, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { AXIS, lookAlong, toVec3, v3 } from './math3'

function applyConstraint(
  spec: VectorSpec,
  pose: Pose,
  grab: 'body' | 'tip',
  world: Vec3,
  dim: 2 | 3,
): Pose {
  const dir0 = sub(spec.to, spec.from)
  if (spec.constraint === 'scale' || grab === 'tip' && spec.grabAnchor === 'tip') {
    const origin = pose.from
    const dir = length(dir0) > 1e-6 ? dir0 : ([1, 0, 0] as Vec3)
    const t = ((world[0] - origin[0]) * dir[0] + (world[1] - origin[1]) * dir[1] + (world[2] - origin[2]) * dir[2]) /
      Math.max(length(dir) ** 2, 1e-8)
    return { from: origin, to: add(origin, scale(dir, t)) }
  }
  if (spec.constraint === 'orbit') {
    const origin = pose.from
    const radius = Math.max(length(sub(pose.to, pose.from)), 0.4)
    let rel = sub(world, origin)
    if (dim === 2) rel = [rel[0], rel[1], 0]
    const n = length(rel)
    if (n < 1e-4) return pose
    return { from: origin, to: add(origin, scale(rel, radius / n)) }
  }
  if (spec.constraint === 'line') {
    const dir = dir0
    const t =
      ((world[0] - spec.from[0]) * dir[0] + (world[1] - spec.from[1]) * dir[1] + (world[2] - spec.from[2]) * dir[2]) /
      Math.max(length(dir) ** 2, 1e-8)
    const from = add(spec.from, scale(dir, t))
    return { from, to: add(from, dir) }
  }
  const delta = sub(world, pose.from)
  const from: Vec3 = dim === 2 ? [world[0], world[1], pose.from[2]] : world
  const to = add(pose.to, dim === 2 ? [delta[0], delta[1], 0] : delta)
  if (spec.constraint === 'free' || spec.constraint === 'full' || spec.constraint === 'place') {
    return { from, to }
  }
  return pose
}

export function VectorArrow({
  spec,
  pose,
  dim,
  active,
}: {
  spec: VectorSpec
  pose: Pose
  dim: 2 | 3
  active: boolean
}) {
  const touch = useSession((s) => s.touch)
  const updateVectorPose = useSession((s) => s.updateVectorPose)
  const checkSnap = useSession((s) => s.checkSnap)
  const setDragging = useSession((s) => s.setDragging)
  const snaps = useSession((s) => {
    const step = getModule(s.moduleId).steps[s.stepIndex]
    return step.scene.snaps
  })
  const { camera, gl } = useThree()
  const shaft = useRef<Mesh>(null)
  const [grabbing, setGrabbing] = useState<'body' | 'tip' | null>(null)
  const poseRef = useRef(pose)
  useEffect(() => {
    poseRef.current = pose
  }, [pose])

  const from = v3(pose.from)
  const to = v3(pose.to)
  const dir = to.clone().sub(from)
  const len = dir.length()
  const quat = lookAlong(dir)
  const opacity = spec.opacity ?? 1
  const shaftLen = Math.max(0.02, len - 0.28)

  useFrame(({ clock }) => {
    if (!shaft.current) return
    const mat = shaft.current.material as unknown as { emissiveIntensity: number }
    mat.emissiveIntensity = active || grabbing ? 0.7 + Math.sin(clock.elapsedTime * 5) * 0.25 : 0.2
  })

  const plane = useMemo(() => new Plane(), [])
  const raycaster = useMemo(() => new Raycaster(), [])
  const ndc = useMemo(() => new Vector2(), [])
  const hit = useMemo(() => new Vector3(), [])

  function worldFromPointer(ev: PointerEvent | ThreeEvent<PointerEvent>): Vec3 | null {
    const native = 'nativeEvent' in ev ? ev.nativeEvent : ev
    if ('ray' in ev && ev.ray) {
      const mode = spec.constraint
      if (mode === 'line' || mode === 'scale') {
        const origin = v3(mode === 'scale' ? poseRef.current.from : spec.from)
        const direction = v3(sub(spec.to, spec.from)).normalize()
        const ray = ev.ray
        const w = new Vector3()
        ray.closestPointToPoint(origin, w)
        // project onto line
        const t = w.clone().sub(origin).dot(direction)
        return toVec3(origin.add(direction.multiplyScalar(t)))
      }
      plane.setFromNormalAndCoplanarPoint(
        dim === 2 ? new Vector3(0, 0, 1) : camera.getWorldDirection(new Vector3()).negate(),
        v3(poseRef.current.from),
      )
      if (ev.ray.intersectPlane(plane, hit)) return toVec3(hit)
    }
    const rect = gl.domElement.getBoundingClientRect()
    const cx = 'clientX' in native ? native.clientX : 0
    const cy = 'clientY' in native ? native.clientY : 0
    ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    if (dim === 2) plane.set(new Vector3(0, 0, 1), -poseRef.current.from[2])
    else {
      const n = camera.getWorldDirection(new Vector3())
      plane.setFromNormalAndCoplanarPoint(n, v3(poseRef.current.from))
    }
    if (!raycaster.ray.intersectPlane(plane, hit)) return null
    return toVec3(hit)
  }

  function start(kind: 'body' | 'tip', e: ThreeEvent<PointerEvent>) {
    if (!spec.constraint || spec.constraint === 'none') return
    e.stopPropagation()
    setGrabbing(kind)
    setDragging(true)
    const target = e.target as unknown as { setPointerCapture?: (id: number) => void }
    target.setPointerCapture?.(e.pointerId)
  }

  function move(e: ThreeEvent<PointerEvent>) {
    if (!grabbing) return
    e.stopPropagation()
    const world = worldFromPointer(e)
    if (!world) return
    const next = applyConstraint(spec, poseRef.current, grabbing, world, dim)
    poseRef.current = next
    updateVectorPose(spec.id, next)
  }

  function end() {
    if (!grabbing) return
    const kind = grabbing
    setGrabbing(null)
    setDragging(false)
    const current = poseRef.current
    for (const zone of snaps.filter((z) => z.forObject === spec.id)) {
      const anchor = zone.anchor === 'tip' || kind === 'tip' ? current.to : current.from
      if (dist(anchor, zone.position) <= (zone.radius ?? 0.4)) {
        if (zone.anchor === 'tip') {
          updateVectorPose(spec.id, { from: current.from, to: zone.position })
        } else {
          const d = sub(current.to, current.from)
          updateVectorPose(spec.id, { from: zone.position, to: add(zone.position, d) })
        }
        checkSnap(spec.id, zone.id)
        break
      }
    }
  }

  const grabbable = Boolean(spec.constraint && spec.constraint !== 'none')
  const zero = len < 0.08

  const linePts = useMemo(() => {
    if (!spec.lineOfAction) return null
    const d = v3(sub(spec.to, spec.from))
    if (d.lengthSq() < 1e-8) return null
    d.normalize()
    const o = v3(pose.from)
    return [
      o.clone().addScaledVector(d, -12).toArray() as [number, number, number],
      o.clone().addScaledVector(d, 12).toArray() as [number, number, number],
    ]
  }, [spec.lineOfAction, spec.from, spec.to, pose.from])

  const bivector = spec.bivector && len > 0.15

  return (
    <group>
      {spec.lineOfAction && linePts && (
        <>
          <Line points={linePts} color={AXIS.line} dashed dashScale={10} lineWidth={1.4} />
          <mesh
            quaternion={quat}
            position={from.toArray()}
            onClick={(e) => {
              e.stopPropagation()
              touch(`line-${spec.id}`)
            }}
          >
            <cylinderGeometry args={[0.07, 0.07, 24, 8]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        </>
      )}
      {bivector && <Bivector from={from} dir={dir} color={spec.color} id={`bivector-${spec.id}`} />}
      {zero ? (
        <mesh
          position={from.toArray()}
          onClick={(e) => {
            e.stopPropagation()
            touch(spec.id)
          }}
        >
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={spec.color} emissive={spec.color} emissiveIntensity={0.5} />
        </mesh>
      ) : (
        <group
          onPointerDown={(e) => start('body', e)}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
          onClick={(e) => {
            if (grabbing) return
            e.stopPropagation()
            touch(spec.id)
          }}
          onPointerOver={() => {
            document.body.style.cursor = grabbable ? 'grab' : 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default'
          }}
        >
          <mesh ref={shaft} position={from.clone().add(dir.clone().setLength(shaftLen / 2)).toArray()} quaternion={quat}>
            <cylinderGeometry args={[0.045, 0.045, shaftLen, 14]} />
            <meshStandardMaterial
              color={spec.color}
              emissive={spec.color}
              emissiveIntensity={0.22}
              transparent
              opacity={opacity}
              wireframe={spec.dashed}
            />
          </mesh>
          <mesh
            position={to.clone().add(dir.clone().setLength(-0.12)).toArray()}
            quaternion={quat}
            onPointerDown={(e) => start('tip', e)}
          >
            <coneGeometry args={[0.12, 0.28, 18]} />
            <meshStandardMaterial
              color={spec.color}
              emissive={spec.color}
              emissiveIntensity={0.45}
              transparent
              opacity={opacity}
            />
          </mesh>
          <mesh position={from.toArray()}>
            <sphereGeometry args={[0.07, 14, 14]} />
            <meshStandardMaterial color={spec.color} emissive={spec.color} emissiveIntensity={0.3} />
          </mesh>
        </group>
      )}
      {spec.label && (
        <Html position={to.clone().add(new Vector3(0.15, 0.18, 0.05)).toArray()} center className="point-label">
          {spec.label}
        </Html>
      )}
    </group>
  )
}

function Bivector({
  from,
  dir,
  color,
  id,
}: {
  from: Vector3
  dir: Vector3
  color: string
  id: string
}) {
  const touch = useSession((s) => s.touch)
  const n = dir.clone().normalize()
  const helper = Math.abs(n.y) < 0.85 ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0)
  const x = new Vector3().crossVectors(n, helper).normalize()
  const y = new Vector3().crossVectors(n, x).normalize()
  const side = Math.sqrt(Math.max(dir.length(), 0.2))
  const m = new Matrix4().makeBasis(x, y, n)
  const q = new Quaternion().setFromRotationMatrix(m)
  const pos = from.clone().add(dir)
  return (
    <mesh
      position={pos.toArray()}
      quaternion={q}
      onClick={(e) => {
        e.stopPropagation()
        touch(id)
      }}
    >
      <planeGeometry args={[side, side]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.28}
        side={DoubleSide}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}
