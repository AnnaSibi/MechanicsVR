import { describe, expect, it } from 'vitest'
import { eyeFromOrbit, initialOrbit, stepOrbit, type OrbitState } from './orbit'

describe('orbit wokół początku układu', () => {
  it('z pozycji startowej patrzy z +Z na środek', () => {
    const eye = eyeFromOrbit({ radius: 9, theta: 0, phi: 0 }, [0, 0, 0])
    expect(eye[0]).toBeCloseTo(0)
    expect(eye[1]).toBeCloseTo(0)
    expect(eye[2]).toBeCloseTo(9)
  })

  it('prawy drążek w prawo zwiększa azymut (ruch na +X przy widoku z +Z)', () => {
    const next = stepOrbit(initialOrbit(), 0.2, 1, 0, 0)
    const eye = eyeFromOrbit(next, [0, 0, 0])
    expect(next.theta).toBeGreaterThan(0)
    expect(eye[0]).toBeGreaterThan(0)
  })

  it('prawy drążek do przodu (y < 0) przybliża', () => {
    const start = initialOrbit()
    const next = stepOrbit(start, 0.3, 0, -1, 0)
    expect(next.radius).toBeLessThan(start.radius)
  })

  it('lewy drążek w górę (y < 0) podnosi punkt widzenia', () => {
    const start = initialOrbit()
    const next = stepOrbit(start, 0.3, 0, 0, -1)
    const eye = eyeFromOrbit(next, [0, 0, 0])
    const startEye = eyeFromOrbit(start, [0, 0, 0])
    expect(next.phi).toBeGreaterThan(start.phi)
    expect(eye[1]).toBeGreaterThan(startEye[1])
  })

  it('trzyma promień w limicie', () => {
    let s: OrbitState = { radius: 21.5, theta: 0, phi: 0 }
    s = stepOrbit(s, 1, 0, 1, 0)
    expect(s.radius).toBeLessThanOrEqual(22)
  })
})
