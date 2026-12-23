// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Vector3 } from 'three'
import { AXIS, lookAlong } from './math3'
import { WorldLabel } from './WorldLabel'

function Axis({
  dir,
  color,
  label,
  length,
}: {
  dir: [number, number, number]
  color: string
  label: string
  length: number
}) {
  const quat = lookAlong(new Vector3(...dir))
  const coneH = 0.045
  const shaft = Math.max(0.04, length - coneH)
  return (
    <group quaternion={quat}>
      <mesh position={[0, shaft / 2, 0]}>
        <cylinderGeometry args={[0.007, 0.007, shaft, 10]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh position={[0, shaft + coneH / 2, 0]}>
        <coneGeometry args={[0.016, coneH, 12]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <WorldLabel position={[0, length + 0.04, 0]} color={color} fontSize={0.045}>
        {label}
      </WorldLabel>
    </group>
  )
}

export function CalibrationAxes({ length = 0.28 }: { length?: number }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.016, 16, 16]} />
        <meshBasicMaterial color={AXIS.origin} toneMapped={false} />
      </mesh>
      <Axis dir={[1, 0, 0]} color={AXIS.x} label="X" length={length} />
      <Axis dir={[0, 1, 0]} color={AXIS.y} label="Y" length={length} />
      <Axis dir={[0, 0, 1]} color={AXIS.z} label="Z" length={length} />
    </group>
  )
}

export function MeasureTip() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.009, 14, 14]} />
        <meshBasicMaterial color="#f8fafc" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.012]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.006, 0.022, 10]} />
        <meshBasicMaterial color="#67e8f9" toneMapped={false} />
      </mesh>
    </group>
  )
}
