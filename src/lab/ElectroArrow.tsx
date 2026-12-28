// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useMemo } from 'react'
import { lookAlong, v3 } from './math3'
import { WorldLabel } from './WorldLabel'
import { length, type Vec3 } from '../lib/vec'

export function ElectroArrow({
  origin,
  direction,
  length: arrowLen,
  color,
  label,
  startOffset = 0,
  shift = [0, 0, 0],
}: {
  origin: Vec3
  direction: Vec3
  length: number
  color: string
  label?: string
  startOffset?: number
  shift?: Vec3
}) {
  const dirLen = length(direction)
  const quat = useMemo(() => lookAlong(v3(dirLen > 1e-10 ? direction : [0, 1, 0])), [direction, dirLen])
  if (arrowLen <= 0.04 || dirLen < 1e-10) return null
  const ux = direction[0] / dirLen
  const uy = direction[1] / dirLen
  const uz = direction[2] / dirLen
  const start: Vec3 = [
    origin[0] + ux * startOffset + shift[0],
    origin[1] + uy * startOffset + shift[1],
    origin[2] + uz * startOffset + shift[2],
  ]
  const shaft = Math.max(0.1, arrowLen - 0.2)
  const tip: Vec3 = [start[0] + ux * arrowLen, start[1] + uy * arrowLen, start[2] + uz * arrowLen]
  return (
    <group>
      <group position={start} quaternion={quat}>
        <mesh position={[0, shaft / 2, 0]} raycast={() => null}>
          <cylinderGeometry args={[0.038, 0.038, shaft, 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, shaft + 0.1, 0]} raycast={() => null}>
          <coneGeometry args={[0.09, 0.2, 12]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      </group>
      {label && (
        <WorldLabel position={[tip[0] + 0.08, tip[1] + 0.2, tip[2]]} color={color} fontSize={0.16}>
          {label}
        </WorldLabel>
      )}
    </group>
  )
}
