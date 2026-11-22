import { Quaternion, Vector3 } from 'three'
import type { Vec3 } from '../lib/vec'
import { yawTowardXZ, xrOriginPose } from './math3'
import { ORBIT_EYE_HEIGHT, ORBIT_TARGET, eyeFromOrbit, initialOrbit } from './orbit'
import { DEFAULT_HUD_POS, DEFAULT_HUD_SCALE, HUD_PANEL_H, HUD_PANEL_W } from './vrEnv'

/**
 * Czy domyślny panel VR przecina promień od oczu (startowa orbita) do punktu na planszy.
 * Panel wisi na XROrigin, obrócony twarzą do głowy.
 */
export function hudBlocksWorldPoint(
  point: Vec3,
  hudPos: Vec3 = DEFAULT_HUD_POS,
  scale: number = DEFAULT_HUD_SCALE,
  panelW = HUD_PANEL_W,
  panelH = HUD_PANEL_H,
): boolean {
  const eye = eyeFromOrbit(initialOrbit())
  const pose = xrOriginPose(eye, ORBIT_TARGET, ORBIT_EYE_HEIGHT)
  const originQ = pose.quaternion
  const originP = new Vector3(...pose.position)
  const yaw = yawTowardXZ(hudPos[0], hudPos[2], 0, 0) ?? 0
  const panelQ = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), yaw)
  const halfW = ((panelW + 0.03) / 2) * scale
  const halfH = ((panelH + 0.03) / 2) * scale
  const center = new Vector3(hudPos[0], hudPos[1], hudPos[2])
  const right = new Vector3(1, 0, 0).applyQuaternion(panelQ)
  const up = new Vector3(0, 1, 0)
  const toWorld = (local: Vector3) => local.clone().applyQuaternion(originQ).add(originP)
  const c = toWorld(center)
  const r = right.applyQuaternion(originQ)
  const u = up.applyQuaternion(originQ)
  const eyeW = new Vector3(...eye)
  const target = new Vector3(...point)
  const dir = target.clone().sub(eyeW)
  const dist = dir.length()
  if (dist < 1e-6) return false
  dir.multiplyScalar(1 / dist)
  const n = new Vector3().crossVectors(r, u)
  if (n.lengthSq() < 1e-8) return false
  n.normalize()
  const denom = n.dot(dir)
  if (Math.abs(denom) < 1e-8) return false
  const t = n.dot(new Vector3().subVectors(c, eyeW)) / denom
  if (t < 0.02 || t > dist - 0.02) return false
  const rel = eyeW.clone().addScaledVector(dir, t).sub(c)
  const lx = rel.dot(r)
  const ly = rel.dot(u)
  return Math.abs(lx) <= halfW && Math.abs(ly) <= halfH
}

/** Punkty osi X przy zasięgu planszy 4, razem z grotem wektora leżącego na osi. */
export function axisXSample(range = 4, step = 0.5): Vec3[] {
  const points: Vec3[] = []
  for (let x = -range; x <= range + 1e-6; x += step) {
    points.push([Math.round(x * 1000) / 1000, 0, 0])
  }
  return points
}
