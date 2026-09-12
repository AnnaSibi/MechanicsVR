import { PerspectiveCamera, Quaternion, Vector3 } from 'three'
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

/** Yaw (rad) tak żeby +Z patrzyło na (toX, toZ). `null` gdy cel jest w tej samej kolumnie XZ. */
export function yawTowardXZ(fromX: number, fromZ: number, toX: number, toZ: number): number | null {
  const dx = toX - fromX
  const dz = toZ - fromZ
  if (!Number.isFinite(dx) || !Number.isFinite(dz) || dx * dx + dz * dz < 1e-8) return null
  return Math.atan2(dx, dz)
}

/**
 * Poza XROrigin: oczy w `eye`, −Z kamery na `target`.
 * Object3D.lookAt odwraca przód ( +Z na cel ) — headset patrzyłby tyłem do układu.
 */
export function xrOriginPose(eye: Vec3, target: Vec3, eyeHeight: number): { position: Vec3; quaternion: Quaternion } {
  const cam = new PerspectiveCamera()
  cam.position.set(eye[0], eye[1], eye[2])
  cam.up.copy(yUp)
  cam.lookAt(target[0], target[1], target[2])
  const down = new Vector3(0, -eyeHeight, 0).applyQuaternion(cam.quaternion)
  return {
    position: [eye[0] + down.x, eye[1] + down.y, eye[2] + down.z],
    quaternion: cam.quaternion.clone(),
  }
}
