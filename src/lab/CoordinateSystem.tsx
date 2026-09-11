import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { DoubleSide, type Mesh } from 'three'
import { getModule } from '../curriculum'
import { useSession } from '../store/session'
import { AXIS, lookAlong } from './math3'
import { Vector3 } from 'three'

function Tick({ axis, i, range }: { axis: 'x' | 'y' | 'z'; i: number; range: number }) {
  if (i === 0 || Math.abs(i) > range) return null
  const pos: [number, number, number] =
    axis === 'x' ? [i, 0, 0] : axis === 'y' ? [0, i, 0] : [0, 0, i]
  const color = AXIS[axis]
  const size: [number, number, number] =
    axis === 'x' ? [0.04, 0.16, 0.04] : [0.16, 0.04, 0.04]
  return (
    <group position={pos}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <Html center distanceFactor={14} className="point-label" style={{ color }}>
        {i}
      </Html>
    </group>
  )
}

function AxisArrow({
  id,
  color,
  dir,
  length,
  label,
  active,
}: {
  id: string
  color: string
  dir: [number, number, number]
  length: number
  label: string
  active: boolean
}) {
  const touch = useSession((s) => s.touch)
  const ref = useRef<Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const mat = ref.current.material as unknown as { emissiveIntensity: number }
    mat.emissiveIntensity = active ? 0.55 + Math.sin(clock.elapsedTime * 4) * 0.25 : 0.22
  })
  const quat = lookAlong(new Vector3(...dir))
  return (
    <group
      quaternion={quat}
      onClick={(e) => {
        e.stopPropagation()
        touch(id)
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <mesh ref={ref} position={[0, length / 2, 0]}>
        <cylinderGeometry args={[active ? 0.055 : 0.038, active ? 0.055 : 0.038, length, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, length + 0.16, 0]}>
        <coneGeometry args={[0.12, 0.32, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
      <Html position={[0, length + 0.55, 0]} center className="axis-label" style={{ color }}>
        {label}
      </Html>
    </group>
  )
}

export function CoordinateSystem({
  range,
  showX,
  showY,
  showZ,
  ticksX,
  ticksY,
  ticksZ,
  origin,
  originLabel,
  xyPlane,
  dim,
}: {
  range: number
  showX: boolean
  showY: boolean
  showZ: boolean
  ticksX: boolean
  ticksY: boolean
  ticksZ: boolean
  origin: boolean
  originLabel?: string
  xyPlane?: boolean
  dim: 2 | 3
}) {
  const touch = useSession((s) => s.touch)
  const moduleId = useSession((s) => s.moduleId)
  const stepIndex = useSession((s) => s.stepIndex)
  const step = getModule(moduleId).steps[stepIndex]
  const len = range + 0.6
  const ticks = Array.from({ length: range * 2 + 1 }, (_, k) => k - range)
  const originActive = step.goal.type === 'touch' && step.goal.id === 'origin'
  const xActive = step.goal.type === 'touch' && step.goal.id === 'axis-x'
  const yActive = step.goal.type === 'touch' && step.goal.id === 'axis-y'
  const zActive = step.goal.type === 'touch' && step.goal.id === 'axis-z'

  return (
    <group>
      {xyPlane && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[range * 2 + 2, range * 2 + 2]} />
          <meshStandardMaterial color="#0b1524" transparent opacity={0.42} side={DoubleSide} />
        </mesh>
      )}
      {dim === 3 && (
        <gridHelper
          args={[range * 2 + 2, (range + 1) * 2, '#1e3a5f', '#132033']}
          position={[0, -0.02, 0]}
        />
      )}
      {showX && (
        <AxisArrow id="axis-x" color={AXIS.x} dir={[1, 0, 0]} length={len} label="X" active={xActive} />
      )}
      {showY && (
        <AxisArrow id="axis-y" color={AXIS.y} dir={[0, 1, 0]} length={len} label="Y" active={yActive} />
      )}
      {showZ && (
        <AxisArrow id="axis-z" color={AXIS.z} dir={[0, 0, 1]} length={len} label="Z" active={zActive} />
      )}
      {ticksX && ticks.map((i) => <Tick key={`x${i}`} axis="x" i={i} range={range} />)}
      {ticksY && ticks.map((i) => <Tick key={`y${i}`} axis="y" i={i} range={range} />)}
      {ticksZ && ticks.map((i) => <Tick key={`z${i}`} axis="z" i={i} range={range} />)}
      {origin && (
        <mesh
          onClick={(e) => {
            e.stopPropagation()
            touch('origin')
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default'
          }}
        >
          <sphereGeometry args={[originActive ? 0.16 : 0.12, 24, 24]} />
          <meshStandardMaterial
            color={AXIS.origin}
            emissive={AXIS.origin}
            emissiveIntensity={originActive ? 0.85 : 0.35}
          />
        </mesh>
      )}
      {origin && originLabel && (
        <Html position={[0.25, 0.3, 0.12]} center className="axis-label" style={{ color: AXIS.origin }}>
          {originLabel}
        </Html>
      )}
    </group>
  )
}
