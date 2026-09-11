import { Quaternion, Vector3 } from 'three'
import type { Vec3 } from '../lib/vec'

export const AXIS = {
  x: '#ff5a5a',
  y: '#5dff8a',
  z: '#5aa7ff',
  origin: '#ffd166',
  line: '#ff4dcd',
}

export function v3(v: Vec3): Vector3 {
  return new Vector3(v[0], v[1], v[2])
}

export function toVec3(v: Vector3): Vec3 {
  return [v.x, v.y, v.z]
}

const yUp = new Vector3(0, 1, 0)

export function lookAlong(dir: Vector3): Quaternion {
  const n = dir.clone()
  if (n.lengthSq() < 1e-10) return new Quaternion()
  n.normalize()
  return new Quaternion().setFromUnitVectors(yUp, n)
}
