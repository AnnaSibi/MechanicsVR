import { permuteTriple } from '../curriculum/permutations'
import { cross, dot, length, sub } from './vec'
import type { Pose } from '../store/session'

function num(n: number): string {
  if (!Number.isFinite(n)) return '—'
  const rounded = Math.round(n * 100) / 100
  if (Math.abs(rounded - Math.round(rounded)) < 1e-6) return String(Math.round(rounded))
  return rounded.toFixed(2).replace(/0$/, '')
}

function vec(v: [number, number, number]): string {
  return `(${num(v[0])}, ${num(v[1])}, ${num(v[2])})`
}

function term(n: number): string {
  return n < 0 ? `(${num(n)})` : num(n)
}

/** Żywy zapis iloczynu mieszanego do niebieskiej ramki. */
export function tripleCard(
  poses: Record<string, Pose>,
  mode: 'components' | 'angle' | 'vectors' | 'perm' | 'half' | 'sixth' | 'summary' | 'crossVolume',
  permutation = 'abc',
): string | null {
  const a = poses.a
  const b = poses.b
  const c = poses.c
  if (!a || !b || !c) return null
  const da = sub(a.to, a.from)
  const db = sub(b.to, b.from)
  const dc = sub(c.to, c.from)
  const n = cross(da, db)
  const product = dot(n, dc)
  const absV = `V = |${num(product)}|`
  if (mode === 'crossVolume') {
    return [`a×b = ${vec(n)}`, `(a×b) · c = ${num(product)}`, `V = |${num(product)}|`].join('\n')
  }
  if (mode === 'summary') {
    return [`(a×b)·c = det(a, b, c) = ${num(product)}`, `V = |(a×b)·c| = |${num(product)}|`].join('\n')
  }
  if (mode === 'vectors') {
    return [`a = ${vec(da)}`, `b = ${vec(db)}`, `c = ${vec(dc)}`, `(a×b) · c = ${num(product)}`, absV].join('\n')
  }
  if (mode === 'perm') {
    const picked = permuteTriple(permutation, da, db, dc)
    const value = dot(cross(picked.u, picked.v), picked.w)
    return [`${picked.label} = ${num(value)}`, `V = |${num(value)}|`].join('\n')
  }
  if (mode === 'half' || mode === 'sixth') {
    const lines = [`V = |(a×b) · c| = |${num(product)}|`, `V' = V/2 = ${num(Math.abs(product) / 2)}`]
    if (mode === 'sixth') lines.push(`V'' = V'/3 = V/6 = ${num(Math.abs(product) / 6)}`)
    return lines.join('\n')
  }
  if (mode === 'components') {
    return [
      `a = ${vec(da)}`,
      `b = ${vec(db)}`,
      `a×b = ${vec(n)}`,
      `c = ${vec(dc)}`,
      `(a×b) · c = ${term(n[0] * dc[0])} + ${term(n[1] * dc[1])} + ${term(n[2] * dc[2])} = ${num(product)}`,
      absV,
    ].join('\n')
  }
  const base = length(n)
  const edge = length(dc)
  const cos = base * edge < 1e-8 ? 0 : Math.min(1, Math.max(-1, product / (base * edge)))
  const alpha = (Math.acos(cos) * 180) / Math.PI
  return [
    `|a×b| = ${num(base)}`,
    `|c| = ${num(edge)}`,
    `alpha = ${num(alpha)}°`,
    `cos(alpha) = ${num(cos)}`,
    `(a×b) · c = |a×b| |c| cos(alpha) = ${num(product)}`,
    absV,
  ].join('\n')
}
