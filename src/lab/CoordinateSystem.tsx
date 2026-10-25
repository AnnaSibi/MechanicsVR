import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { DoubleSide, Vector3, type Mesh } from 'three'
import { useSession } from '../store/session'
import { AXIS, lookAlong } from './math3'
import { WorldLabel } from './WorldLabel'

function Tick({ axis, i, range }: { axis: 'x' | 'y' | 'z'; i: number; range: number }) {
  if (i === 0 || Math.abs(i) > range) return null
  const color = AXIS[axis]
  const pos: [number, number, number] =
    axis === 'x' ? [i, 0, 0.03] : axis === 'y' ? [0, i, 0.04] : [0.03, 0, i]
  const size: [number, number, number] =
    axis === 'x' ? [0.035, 0.16, 0.035] : axis === 'y' ? [0.28, 0.032, 0.032] : [0.16, 0.032, 0.032]
  const mark: [number, number, number] = axis === 'y' ? [-0.1, 0, 0] : [0, 0, 0]
  const label: [number, number, number] =
    axis === 'y' ? [-0.42, 0, 0] : axis === 'z' ? [0.34, 0, 0] : [0, -0.28, 0]
  return (
    <group position={pos}>
      <mesh position={mark}>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <WorldLabel position={label} color={color} fontSize={0.14}>
        {String(i)}
      </WorldLabel>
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
  pickable,
}: {
  id: string
  color: string
  dir: [number, number, number]
  length: number
  label: string
  active: boolean
  pickable: boolean
}) {
  const touch = useSession((s) => s.touch)
  const plus = useRef<Mesh>(null)
  useFrame(({ clock }) => {
    if (!plus.current) return
    const mat = plus.current.material as unknown as { emissiveIntensity: number }
    mat.emissiveIntensity = active ? 0.55 + Math.sin(clock.elapsedTime * 4) * 0.25 : 0.22
  })
  const quat = lookAlong(new Vector3(...dir))
  const coneH = 0.34
  const r = active ? 0.055 : 0.042
  const shaftLen = length * 2 - coneH
  const shaftCenter = -coneH / 2

  return (
    <group
      quaternion={quat}
      onClick={(e) => {
        if (!pickable) return
        e.stopPropagation()
        touch(id)
      }}
      onPointerOver={() => {
        if (pickable) document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      {pickable && (
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, length * 2, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      <mesh ref={plus} position={[0, shaftCenter, 0]}>
        <cylinderGeometry args={[r, r, shaftLen, 18]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, length - coneH / 2, 0]}>
        <coneGeometry args={[0.13, coneH, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <WorldLabel position={[0, length + 0.42, 0]} color={color} fontSize={0.22}>
        {label}
      </WorldLabel>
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
  gridTone = 'dark',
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
  gridTone?: 'dark' | 'story' | 'none'
}) {
  const touch = useSession((s) => s.touch)
  const steps = useSession((s) => s.steps)
  const stepIndex = useSession((s) => s.stepIndex)
  const step = steps[stepIndex]
  const len = range + 0.85
  const ticks = Array.from({ length: range * 2 + 1 }, (_, k) => k - range)
  const pickAxes =
    (step.goal.type === 'touch' && step.goal.id.startsWith('axis-')) ||
    (step.goal.type === 'touch-any' && step.goal.ids.some((id) => id.startsWith('axis-'))) ||
    (step.goal.type === 'touch-all' && step.goal.ids.some((id) => id.startsWith('axis-')))
  const originActive = step.goal.type === 'touch' && step.goal.id === 'origin'
  const xActive = step.goal.type === 'touch' && step.goal.id === 'axis-x'
  const yActive = step.goal.type === 'touch' && step.goal.id === 'axis-y'
  const zActive = step.goal.type === 'touch' && step.goal.id === 'axis-z'
  const extent = range * 2 + 2

  return (
    <group>
      {xyPlane && (
        <>
          <mesh position={[0, 0, -0.03]}>
            <planeGeometry args={[extent, extent]} />
            <meshStandardMaterial color={gridTone === 'story' ? '#cdecdc' : '#0b1524'} transparent opacity={0.38} side={DoubleSide} />
          </mesh>
          <gridHelper
            args={[extent, (range + 1) * 2, gridTone === 'story' ? '#86b089' : '#24486e', gridTone === 'story' ? '#b7d7bc' : '#152338']}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </>
      )}
      {dim === 3 && gridTone !== 'none' && (
        <gridHelper
          args={[extent, (range + 1) * 2, gridTone === 'story' ? '#7fbf8f' : '#1e3a5f', gridTone === 'story' ? '#cfe8d4' : '#132033']}
          position={[0, -0.02, 0]}
        />
      )}
      {showX && (
        <AxisArrow id="axis-x" color={AXIS.x} dir={[1, 0, 0]} length={len} label="X" active={xActive} pickable={pickAxes} />
      )}
      {showY && (
        <AxisArrow id="axis-y" color={AXIS.y} dir={[0, 1, 0]} length={len} label="Y" active={yActive} pickable={pickAxes} />
      )}
      {showZ && (
        <AxisArrow id="axis-z" color={AXIS.z} dir={[0, 0, 1]} length={len} label="Z" active={zActive} pickable={pickAxes} />
      )}
      {ticksX && ticks.map((i) => <Tick key={`x${i}`} axis="x" i={i} range={range} />)}
      {ticksY && ticks.map((i) => <Tick key={`y${i}`} axis="y" i={i} range={range} />)}
      {ticksZ && ticks.map((i) => <Tick key={`z${i}`} axis="z" i={i} range={range} />)}
      {origin && originActive && (
        <mesh
          onClick={(e) => {
            e.stopPropagation()
            touch('origin')
          }}
        >
          <sphereGeometry args={[0.62, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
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
          <sphereGeometry args={[originActive ? 0.18 : 0.13, 24, 24]} />
          <meshStandardMaterial
            color={AXIS.origin}
            emissive={AXIS.origin}
            emissiveIntensity={originActive ? 0.85 : 0.35}
          />
        </mesh>
      )}
      {origin && originLabel && (
        <WorldLabel position={[0.28, 0.32, 0.12]} color={AXIS.origin} fontSize={0.18}>
          {originLabel}
        </WorldLabel>
      )}
    </group>
  )
}
