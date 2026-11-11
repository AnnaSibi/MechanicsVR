import { Vector3 } from 'three'

/** Osie płaszczyzny prostopadłej do `dir`. Obieg x → y jest prawoskrętny względem n. */
export function bivectorAxes(dir: Vector3): { x: Vector3; y: Vector3; n: Vector3 } {
  const n = dir.clone().normalize()
  const helper = Math.abs(n.y) < 0.85 ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0)
  const x = new Vector3().crossVectors(n, helper).normalize()
  const y = new Vector3().crossVectors(n, x).normalize()
  return { x, y, n }
}
