import { add, dist, dot, length, lengthSq, scale, sub, type Vec3 } from './vec'

/** Minimalna długość grota przy przeciąganiu (tip / orbit), żeby strzałka nie znikała. */
export const MIN_TIP_LEN = 0.35

/** Odrzuć klatkę przeciągania, jeśli hit skacze dalej niż tyle (promień VR / płaszczyzna). */
export const MAX_DRAG_JUMP = 10

export function isFiniteVec(p: Vec3): boolean {
  return Number.isFinite(p[0]) && Number.isFinite(p[1]) && Number.isFinite(p[2])
}

/** Zignoruj NaN i teleportery z degenerowanej płaszczyzny przeciągania. */
export function acceptDragHit(world: Vec3, prev: Vec3): Vec3 | null {
  if (!isFiniteVec(world) || !isFiniteVec(prev)) return null
  if (dist(world, prev) > MAX_DRAG_JUMP) return null
  return world
}

/**
 * Zostaw składową przesunięcia równoległą do płaszczyzny.
 * Dzięki temu początek strzałki sunie po płaszczyźnie celu i da się wjechać w okrąg,
 * także gdy cel leży głębiej niż punkt chwytu.
 */
export function offsetOnPlane(offset: Vec3, normal: Vec3): Vec3 {
  const n2 = lengthSq(normal)
  if (n2 < 1e-12) return offset
  return sub(offset, scale(normal, dot(offset, normal) / n2))
}

export function keepMinLength(from: Vec3, to: Vec3, fallback: Vec3): Vec3 {
  const d = sub(to, from)
  const L = length(d)
  if (L >= MIN_TIP_LEN && Number.isFinite(L)) return to
  let unit: Vec3
  if (L > 1e-8 && Number.isFinite(L)) unit = scale(d, 1 / L)
  else {
    const fl = length(fallback)
    unit = fl > 1e-8 && Number.isFinite(fl) ? scale(fallback, 1 / fl) : [1, 0, 0]
  }
  return add(from, scale(unit, MIN_TIP_LEN))
}

/**
 * Zaokrąglenie grota do siatki całkowitej. Gdyby wynik złożył wektor do zera,
 * skaczemy na najbliższą niezerową kratkę w stronę przeciągania — da się przejść
 * przez początek układu (np. z (1,0,0) na (−1,0,0)) bez utraty strzałki.
 */
export function snapIntegerTip(from: Vec3, to: Vec3, dim: 2 | 3): Vec3 {
  const iz = (n: number) => {
    const r = Math.round(n)
    return Object.is(r, -0) ? 0 : r
  }
  const z = dim === 2 ? from[2] : iz(to[2])
  const r: Vec3 = [iz(to[0]), iz(to[1]), z]
  if (r[0] !== from[0] || r[1] !== from[1] || r[2] !== from[2]) return r
  const d = sub(to, from)
  const ax = Math.abs(d[0])
  const ay = Math.abs(d[1])
  const az = dim === 2 ? -1 : Math.abs(d[2])
  const sx = d[0] < 0 ? -1 : 1
  const sy = d[1] < 0 ? -1 : 1
  const sz = d[2] < 0 ? -1 : 1
  if (ax >= ay && ax >= Math.max(az, 0)) return [from[0] + sx, from[1], from[2]]
  if (ay >= az) return [from[0], from[1] + sy, from[2]]
  return [from[0], from[1], from[2] + sz]
}
