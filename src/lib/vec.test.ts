import { describe, expect, it } from 'vitest'
import {
  add,
  angleBetween,
  clampOnAxis,
  closestOnLineToRay,
  cross,
  det3,
  dot,
  frobenius,
  length,
  normalize,
  rotateFromAxis,
  sarrusCrossMinus,
  sarrusCrossPlus,
  sarrusDetMinus,
  sarrusDetPlus,
  scale,
  scalarTriple,
  sub,
  tensor,
  trace,
  antisymmetric,
} from './vec'

describe('algebra wektorowa', () => {
  it('dodaje i odejmuje składowe', () => {
    const a: [number, number, number] = [2, 1, 1]
    const b: [number, number, number] = [-1, 2, 1]
    expect(add(a, b)).toEqual([1, 3, 2])
    expect(sub(a, b)).toEqual([3, -1, 0])
  })

  it('liczy długość v=(1,2,2) jako 3', () => {
    expect(length([1, 2, 2])).toBe(3)
  })

  it('normalizuje a=(1,2,2) do (1/3, 2/3, 2/3)', () => {
    const u = normalize([1, 2, 2])
    expect(u[0]).toBeCloseTo(1 / 3)
    expect(u[1]).toBeCloseTo(2 / 3)
    expect(u[2]).toBeCloseTo(2 / 3)
    expect(length(u)).toBeCloseTo(1)
  })

  it('odrzuca normalizację zera', () => {
    expect(() => normalize([0, 0, 0])).toThrow()
  })

  it('liczy iloczyn skalarny jako ślad a⊗b', () => {
    const a: [number, number, number] = [3, 3, 0]
    const b: [number, number, number] = [3, 0, 3]
    const t = tensor(a, b)
    expect(t[0][0]).toBe(9)
    expect(trace(t)).toBe(9)
    expect(dot(a, b)).toBe(9)
    expect(frobenius(t)).toBeCloseTo(18)
  })

  it('daje cos α = 1/2 dla a=(3,3,0), b=(3,0,3)', () => {
    const alpha = angleBetween([3, 3, 0], [3, 0, 3])
    expect(Math.cos(alpha)).toBeCloseTo(0.5)
  })

  it('zachowuje układ prawoskrętny w iloczynie wektorowym', () => {
    expect(cross([1, 0, 0], [0, 1, 0])).toEqual([0, 0, 1])
  })

  it('odwraca zwrot przy λ = −1', () => {
    expect(scale([1, 2, 2], -1)).toEqual([-1, -2, -2])
  })

  it('składa metodę trójkąta: ogon b na grocie a daje a+b', () => {
    const aFrom: [number, number, number] = [0, 0, 0]
    const aTo: [number, number, number] = [2, 1, 0]
    const bDisp: [number, number, number] = [1, 2, 0]
    const bFrom = aTo
    const bTo = add(bFrom, bDisp)
    const sum = add(sub(aTo, aFrom), bDisp)
    expect(bTo).toEqual([3, 3, 0])
    expect(sum).toEqual([3, 3, 0])
  })

  it('liczy a×b = (4, −2, 1) dla a=(1,2,0), b=(0,1,2)', () => {
    const n = cross([1, 2, 0], [0, 1, 2])
    expect(n).toEqual([4, -2, 1])
    expect(length(n)).toBeCloseTo(Math.sqrt(21))
    expect(dot(n, [1, 2, 0])).toBe(0)
    expect(dot(n, [0, 1, 2])).toBe(0)
    const A = antisymmetric([1, 2, 0], [0, 1, 2])
    expect(A[0][0]).toBe(0)
    expect(A[1][2]).toBe(4)
    expect(A[0][1]).toBe(1)
  })

  it('liczy iloczyn mieszany prosty S = 12', () => {
    expect(scalarTriple([0, 0, 1], [3, 0, 0], [0, 4, 0])).toBe(12)
    expect(cross([0, 0, 1], [3, 0, 0])).toEqual([0, 3, 0])
  })

  it('liczy iloczyn mieszany nachylony S = 15', () => {
    const a: [number, number, number] = [2, 0, 1]
    const b: [number, number, number] = [3, 0, -1]
    const c: [number, number, number] = [-1, 3, 0]
    const n = cross(a, b)
    expect(n[0]).toBeCloseTo(0)
    expect(n[1]).toBeCloseTo(5)
    expect(n[2]).toBeCloseTo(0)
    expect(scalarTriple(a, b, c)).toBe(15)
    expect(det3([a, b, c])).toBe(15)
  })

  it('odtwarza a×b i det z reguły Sarrusa', () => {
    const a: [number, number, number] = [1, 2, 0]
    const b: [number, number, number] = [0, 1, 2]
    const c: [number, number, number] = [2, 0, 1]
    const plus = sarrusCrossPlus(a, b)
    const minus = sarrusCrossMinus(a, b)
    expect(sub(plus, minus)).toEqual(cross(a, b))
    expect(sarrusDetPlus(a, b, c) - sarrusDetMinus(a, b, c)).toBe(scalarTriple(a, b, c))
  })

  it('zgadza stałe lekcji modułów 1–4 z wzorami', () => {
    expect(length([2, 3, 0])).toBeCloseTo(Math.sqrt(13))
    expect(add([2, 1, 0], [1, 2, 0])).toEqual([3, 3, 0])
    expect(sub([2, 1, 0], [1, 2, 0])).toEqual([1, -1, 0])
    expect(add([2, 1, 1], [-1, 2, 1])).toEqual([1, 3, 2])
    expect(sub([2, 1, 1], [-1, 2, 1])).toEqual([3, -1, 0])
    expect(dot([2, 1, 3], [3, 2, 1])).toBe(11)
    expect(dot([3, 3, 3], [3, -3, 0])).toBe(0)
    expect(dot([3, 3, 3], [3, 0, -3])).toBe(0)
    const n = cross([1, 2, 0], [0, 1, 2])
    expect(n).toEqual([4, -2, 1])
    expect(sarrusCrossPlus([1, 2, 0], [0, 1, 2])).toEqual([4, 0, 1])
    expect(sarrusCrossMinus([1, 2, 0], [0, 1, 2])).toEqual([0, 2, 0])
    const aa = length([1, 2, 0])
    const bb = length([0, 1, 2])
    expect(aa * bb * Math.sin(angleBetween([1, 2, 0], [0, 1, 2]))).toBeCloseTo(Math.sqrt(21))
  })

  it('obraca wektor o zadany kąt względem osi a', () => {
    const along = rotateFromAxis([2, 1, 3], [3, 2, 1], 0, 2)
    expect(dot(along, [2, 1, 3])).toBeCloseTo(length(along) * length([2, 1, 3]))
    const perp = rotateFromAxis([2, 1, 0], [1, 2, 0], 90, 2)
    expect(dot(perp, [2, 1, 0])).toBeCloseTo(0)
    expect(length(perp)).toBeCloseTo(2)
    const fallback = rotateFromAxis([3, 0, 0], [6, 0, 0], 90, 2)
    expect(fallback[0]).toBeCloseTo(0)
    expect(Math.abs(fallback[1])).toBeCloseTo(2)
  })

  it('rzutuje promień na oś bez skoku', () => {
    const onAxis = closestOnLineToRay([0, 0, 0], [0, 4, 0], [5, 2, 0], [-1, 0, 0])
    expect(onAxis[0]).toBeCloseTo(0)
    expect(onAxis[1]).toBeCloseTo(2)
    expect(onAxis[2]).toBeCloseTo(0)
    const clamped = clampOnAxis([0, 9, 0], [0, 0, 0], [0, 4, 0])
    expect(clamped).toEqual([0, 4, 0])
  })
})
