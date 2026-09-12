import { Html } from '@react-three/drei'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import { Color, DoubleSide, Plane, Raycaster, Vector2, Vector3, type Group } from 'three'
import type { BrickSpec, MatrixSpec, PointSpec, SnapSpec } from '../curriculum/types'
import { fmt, frobenius, tensor, antisymmetric, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { toVec3, v3 } from './math3'

export function PointSphere({ spec, position, active }: { spec: PointSpec; position: Vec3; active: boolean }) {
  const touch = useSession((s) => s.touch)
  const updatePoint = useSession((s) => s.updatePoint)
  const setDragging = useSession((s) => s.setDragging)
  const dim = useSession((s) => s.steps[s.stepIndex]?.scene.dim ?? 3)
  const { camera, gl } = useThree()
  const [drag, setDrag] = useState(false)
  const plane = useMemo(() => new Plane(), [])
  const raycaster = useMemo(() => new Raycaster(), [])
  const ndc = useMemo(() => new Vector2(), [])
  const hit = useMemo(() => new Vector3(), [])
  const movable = spec.id.endsWith('-handle')
  const color = spec.color ?? (active ? '#66f0ff' : '#d7e6ff')

  function worldFrom(e: ThreeEvent<PointerEvent>): Vec3 | null {
    if (e.ray) {
      plane.setFromNormalAndCoplanarPoint(
        dim === 2 ? new Vector3(0, 0, 1) : camera.getWorldDirection(new Vector3()).negate(),
        v3(position),
      )
      if (e.ray.intersectPlane(plane, hit)) return toVec3(hit)
    }
    const r = gl.domElement.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    if (dim === 2) plane.set(new Vector3(0, 0, 1), 0)
    else plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new Vector3()), v3(position))
    if (!raycaster.ray.intersectPlane(plane, hit)) return null
    return toVec3(hit)
  }

  return (
    <mesh
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        if (!drag) touch(spec.id)
      }}
      onPointerDown={(e) => {
        if (!movable) return
        e.stopPropagation()
        setDrag(true)
        setDragging(true)
      }}
      onPointerMove={(e) => {
        if (!drag) return
        const w = worldFrom(e)
        if (w) updatePoint(spec.id, dim === 2 ? [w[0], w[1], 0] : w)
      }}
      onPointerUp={() => {
        if (!drag) return
        setDrag(false)
        setDragging(false)
      }}
      onPointerOver={() => {
        document.body.style.cursor = movable ? 'grab' : 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <sphereGeometry args={[spec.ghost ? 0.18 : active ? 0.16 : 0.12, 22, 22]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={active ? 0.85 : spec.ghost ? 0.15 : 0.3}
        transparent
        opacity={spec.ghost ? 0.35 : 1}
      />
      {spec.label && (
        <Html position={[0, 0.28, 0]} center className="point-label point-label-hit" zIndexRange={[20, 0]}>
          <button
            type="button"
            className="bg-transparent p-0 text-inherit"
            onClick={(e) => {
              e.stopPropagation()
              touch(spec.id)
            }}
          >
            {spec.label}
          </button>
        </Html>
      )}
    </mesh>
  )
}

export function SnapRing({ spec, dim }: { spec: SnapSpec; dim: 2 | 3 }) {
  const r = spec.radius ?? 0.7
  return (
    <group position={spec.position}>
      <mesh>
        <sphereGeometry args={[r * 0.55, 18, 18]} />
        <meshStandardMaterial color="#66f0ff" emissive="#66f0ff" emissiveIntensity={0.55} transparent opacity={0.22} />
      </mesh>
      <mesh rotation={dim === 2 ? [0, 0, 0] : [Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r * 0.72, 0.035, 10, 48]} />
        <meshStandardMaterial color="#66f0ff" emissive="#66f0ff" emissiveIntensity={0.9} transparent opacity={0.95} />
      </mesh>
    </group>
  )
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
  let m = mode === 'antisym' ? antisymmetric(av, bv) : tensor(av, bv)
  if (mode === 'compare' && !antisymOn) {
    /* keep tensor(a,b); second grid below */
  }
  const F = frobenius(m) || 1
  if (normalized) m = m.map((row) => row.map((v) => v / F))
  const labels = ['x', 'y', 'z']
  const origin: [number, number, number] = [4.6, 2.4, 0]
  const cell = 0.72
  const maxAbs = Math.max(0.001, ...m.flat().map((v) => Math.abs(v)))
  const title = mode === 'antisym' ? 'a⊗b − b⊗a' : 'a ⊗ b'

  const grid = (matrix: number[][], ox: number, oy: number, label: string) => (
    <group position={[ox, oy, 0]}>
      <Html position={[0.72, 1.15, 0]} center className="point-label">
        {label}
      </Html>
      {matrix.map((row, i) =>
        row.map((value, j) => {
          const id = `cell-${i}${j}`
          const highlighted =
            spec.highlight === 'diag'
              ? i === j
              : spec.highlight === 'aybz' || spec.highlight === 'yz'
                ? i === 1 && j === 2
                : spec.highlight === 'xz'
                  ? i === 0 && j === 2
                  : spec.highlight === 'xy'
                    ? i === 0 && j === 1
                    : spec.highlight === 'antisym'
                      ? i !== j
                      : spec.highlight === 'axbx'
                        ? i === 0 && j === 0
                        : spec.highlight !== 'off'
          const dimDiag = mode === 'antisym' && i === j
          const t = value / maxAbs
          const color = new Color().setRGB(t > 0 ? t : 0, 0.12, t < 0 ? -t : 0.08)
          return (
            <group key={id} position={[j * cell, -i * cell, 0]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation()
                  touch(id)
                }}
              >
                <boxGeometry args={[0.62, 0.62, 0.08]} />
                <meshStandardMaterial
                  color={color}
                  emissive={highlighted ? '#66f0ff' : color}
                  emissiveIntensity={highlighted ? 0.45 : 0.12}
                  transparent
                  opacity={dimDiag ? 0.25 : 0.92}
                />
              </mesh>
              <Html center className="point-label">
                {fmt(value, normalized ? 2 : 1)}
              </Html>
            </group>
          )
        }),
      )}
      {labels.map((l, i) => (
        <Html key={`c${l}`} position={[i * cell, 0.55, 0]} center className="point-label">
          b{l}
        </Html>
      ))}
      {labels.map((l, i) => (
        <Html key={`r${l}`} position={[-0.62, -i * cell, 0]} center className="point-label">
          a{l}
        </Html>
      ))}
    </group>
  )

  const ba = spec.mode === 'compare' && !antisymOn ? tensor(bv, av) : null

  return (
    <group position={origin}>
      {grid(m, 0, 0, `${title}${normalized ? ' / ‖A‖F' : ''}`)}
      {ba && grid(ba, 0, -3.05, 'b ⊗ a')}
    </group>
  )
}

export function UnitBricks({ spec }: { spec: BrickSpec }) {
  const bricks: { pos: Vec3; color: string }[] = []
  for (let i = 0; i < spec.i; i++) bricks.push({ pos: [i + 0.5, 0.12, 0], color: '#ff5a5a' })
  for (let j = 0; j < spec.j; j++) bricks.push({ pos: [spec.i, j + 0.5, 0], color: '#5dff8a' })
  for (let k = 0; k < spec.k; k++) bricks.push({ pos: [spec.i, spec.j, k + 0.5], color: '#5aa7ff' })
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
      {bricks.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial
            color={b.color}
            emissive={b.color}
            emissiveIntensity={0.25}
            transparent
            opacity={spec.merge ? 0.35 : 0.85}
          />
        </mesh>
      ))}
    </group>
  )
}

export function RightHandHint() {
  return (
    <group position={[3.2, 1.2, 3.2]}>
      <mesh>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <Html center className="point-label">
        prawoskrętny
      </Html>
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
