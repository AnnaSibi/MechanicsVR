import { Matrix4, Quaternion, Vector3 } from 'three'
import type { Pose } from '../store/session'

/** Śródręcze kciuka wzdłuż lokalnego +X (wektor a). Paliczek bliższy wzdłuż lokalnego +Z (a×b). */
export const POSED_THUMB = {
  metacarpal: { from: [0.18, 0.03, 0.4] as [number, number, number], to: [0.98, 0.05, 0.4] as [number, number, number] },
  proximal: { from: [0.98, 0.05, 0.4] as [number, number, number], to: [0.98, 0.08, 1.22] as [number, number, number] },
}

/** Kość śródręcza palca: też wzdłuż lokalnego +X. */
export const POSED_FINGER_META = {
  from: [0.62, 0.06, 0] as [number, number, number],
  to: [1.12, 0.1, 0] as [number, number, number],
}

export type HandFrame = {
  position: [number, number, number]
  quaternion: Quaternion
  scale: number
}

function displacement(pose: Pose): Vector3 {
  return new Vector3(pose.to[0] - pose.from[0], pose.to[1] - pose.from[1], pose.to[2] - pose.from[2])
}

/**
 * Lokalny +X to a, lokalny +Z to wynik a×b (albo b×a, gdy kolejność jest zamieniona).
 * Dłoń stoi obok płaszczyzny, żeby nie zakrywać trzonów strzałek.
 */
function frameFrom(a: Vector3, thumb: Vector3): HandFrame | null {
  if (a.lengthSq() < 1e-6 || thumb.lengthSq() < 1e-4) return null
  a.normalize()
  thumb.normalize()
  thumb.addScaledVector(a, -thumb.dot(a))
  if (thumb.lengthSq() < 1e-4) return null
  thumb.normalize()
  const curl = new Vector3().crossVectors(thumb, a).normalize()
  const quaternion = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(a, curl, thumb))
  const position = curl.clone().multiplyScalar(-0.42)
  return { position: position.toArray() as [number, number, number], quaternion, scale: 0.68 }
}

export function handAlongCross(aPose?: Pose, bPose?: Pose, swap = false): HandFrame | null {
  if (!aPose || !bPose) return null
  const a = displacement(aPose)
  const b = displacement(bPose)
  const thumb = new Vector3().crossVectors(a, b)
  if (swap) thumb.negate()
  return frameFrom(a, thumb)
}

/** Gdy na scenie jest a i gotowy wynik, a brakuje b. Paliczek idzie wzdłuż tego wyniku. */
export function handAlongResult(aPose?: Pose, resultPose?: Pose, swap = false): HandFrame | null {
  if (!aPose || !resultPose) return null
  const thumb = displacement(resultPose)
  if (swap) thumb.negate()
  return frameFrom(displacement(aPose), thumb)
}
