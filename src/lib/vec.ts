export type Vec3 = [number, number, number]

export const zero: Vec3 = [0, 0, 0]

export function add(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

export function sub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

export function scale(a: Vec3, lambda: number): Vec3 {
  return [a[0] * lambda, a[1] * lambda, a[2] * lambda]
}

export function addScaled(a: Vec3, b: Vec3, s: number): Vec3 {
  return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
}

export function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

export function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]
}

export function length(a: Vec3): number {
  return Math.hypot(a[0], a[1], a[2])
}

export function lengthSq(a: Vec3): number {
  return dot(a, a)
}

export function normalize(a: Vec3): Vec3 {
  const n = length(a)
  if (n < 1e-9) throw new Error('Nie można znormalizować wektora zerowego')
  return scale(a, 1 / n)
}

export function almostEqual(a: Vec3, b: Vec3, eps = 1e-6): boolean {
  return length(sub(a, b)) <= eps
}

export function dist(a: Vec3, b: Vec3): number {
  return length(sub(a, b))
}

export function lerp(a: Vec3, b: Vec3, t: number): Vec3 {
  return addScaled(a, sub(b, a), t)
}

export function projectOnDir(v: Vec3, dir: Vec3): Vec3 {
  const d = lengthSq(dir)
  if (d < 1e-12) return [0, 0, 0]
  return scale(dir, dot(v, dir) / d)
}

/**
 * Kierunek o długości `len`, obrócony o `deg` od `axis` w płaszczyźnie `axis` i `planeHint`.
 * Gdy `planeHint` jest współliniowy z `axis`, płaszczyzną zapasową jest XY.
 */
export function rotateFromAxis(axis: Vec3, planeHint: Vec3, deg: number, len: number): Vec3 {
  const axisLen = length(axis)
  if (axisLen < 1e-9 || len < 1e-12) return [0, 0, 0]
  const u = scale(axis, 1 / axisLen)
  let side = sub(planeHint, scale(u, dot(planeHint, u)))
  if (length(side) < 1e-8) {
    const xy: Vec3 = [-u[1], u[0], 0]
    side = length(xy) > 1e-8 ? xy : [1, 0, 0]
  }
  const v = scale(side, 1 / length(side))
  const rad = (deg * Math.PI) / 180
  return scale(add(scale(u, Math.cos(rad)), scale(v, Math.sin(rad))), len)
}

export function closestOnLine(point: Vec3, origin: Vec3, dir: Vec3): Vec3 {
  const t = dot(sub(point, origin), dir) / Math.max(lengthSq(dir), 1e-12)
  return addScaled(origin, dir, t)
}

/** Najbliższy punkt na prostej `origin + t·axis` względem prostej promienia. */
export function closestOnLineToRay(origin: Vec3, axis: Vec3, rayOrigin: Vec3, rayDir: Vec3): Vec3 {
  const w0 = sub(origin, rayOrigin)
  const a = lengthSq(axis)
  const b = dot(axis, rayDir)
  const c = lengthSq(rayDir)
  const d = dot(axis, w0)
  const e = dot(rayDir, w0)
  const denom = a * c - b * b
  const t = Math.abs(denom) < 1e-10 ? -d / Math.max(a, 1e-12) : (b * e - c * d) / denom
  return addScaled(origin, axis, t)
}

export function clampOnAxis(point: Vec3, origin: Vec3, axis: Vec3, minT = 0, maxT = 1): Vec3 {
  const d = lengthSq(axis)
  if (d < 1e-12) return origin
  const t = dot(sub(point, origin), axis) / d
  return addScaled(origin, axis, Math.min(maxT, Math.max(minT, t)))
}

/** Składniki S₊ Sarrusa dla a×b (wiersze î ĵ k̂ / a / b). */
export function sarrusCrossPlus(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2], a[2] * b[0], a[0] * b[1]]
}

/** Składniki S₋ Sarrusa dla a×b. */
export function sarrusCrossMinus(a: Vec3, b: Vec3): Vec3 {
  return [a[2] * b[1], a[0] * b[2], a[1] * b[0]]
}

export function sarrusDetPlus(a: Vec3, b: Vec3, c: Vec3): number {
  return a[0] * b[1] * c[2] + a[1] * b[2] * c[0] + a[2] * b[0] * c[1]
}

export function sarrusDetMinus(a: Vec3, b: Vec3, c: Vec3): number {
  return a[2] * b[1] * c[0] + a[0] * b[2] * c[1] + a[1] * b[0] * c[2]
}

export function formatVec(a: Vec3, digits = 0): string {
  const f = (n: number) => {
    const r = Number(n.toFixed(digits))
    return Object.is(r, -0) ? 0 : r
  }
  return `(${f(a[0])}, ${f(a[1])}, ${f(a[2])})`
}

export function formatVec2(a: Vec3, digits = 0): string {
  const f = (n: number) => {
    const r = Number(n.toFixed(digits))
    return Object.is(r, -0) ? 0 : r
  }
  return `(${f(a[0])}, ${f(a[1])})`
}

export function tensor(a: Vec3, b: Vec3): number[][] {
  return [
    [a[0] * b[0], a[0] * b[1], a[0] * b[2]],
    [a[1] * b[0], a[1] * b[1], a[1] * b[2]],
    [a[2] * b[0], a[2] * b[1], a[2] * b[2]],
  ]
}

export function frobenius(m: number[][]): number {
  let s = 0
  for (const row of m) {
    for (const v of row) s += v * v
  }
  return Math.sqrt(s)
}

export function scaleMatrix(m: number[][], s: number): number[][] {
  return m.map((row) => row.map((v) => v * s))
}

export function trace(m: number[][]): number {
  return m[0][0] + m[1][1] + m[2][2]
}

export function angleBetween(a: Vec3, b: Vec3): number {
  const la = length(a)
  const lb = length(b)
  if (la < 1e-9 || lb < 1e-9) return 0
  const c = Math.min(1, Math.max(-1, dot(a, b) / (la * lb)))
  return Math.acos(c)
}

export function projectScalar(aHat: Vec3, b: Vec3): number {
  return dot(aHat, b)
}

export function round(n: number, digits = 2): number {
  const p = 10 ** digits
  const r = Math.round(n * p) / p
  return Object.is(r, -0) ? 0 : r
}

export function fmt(n: number, digits = 2): string {
  return String(round(n, digits))
}

export function matrixSub(a: number[][], b: number[][]): number[][] {
  return a.map((row, i) => row.map((v, j) => v - b[i][j]))
}

export function antisymmetric(a: Vec3, b: Vec3): number[][] {
  return matrixSub(tensor(a, b), tensor(b, a))
}

export function scalarTriple(a: Vec3, b: Vec3, c: Vec3): number {
  return dot(cross(a, b), c)
}

export function det3(rows: [Vec3, Vec3, Vec3]): number {
  return scalarTriple(rows[0], rows[1], rows[2])
}

export function parallelogramArea(a: Vec3, b: Vec3): number {
  return length(cross(a, b))
}
