import { Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import type { Pose } from '../store/session'
import { POSED_FINGER_META, POSED_THUMB, handAlongCross } from './handFrame'

function pose(to: [number, number, number]): Pose {
  return { from: [0, 0, 0], to }
}

function axis(frame: NonNullable<ReturnType<typeof handAlongCross>>, local: [number, number, number]): Vector3 {
  return new Vector3(...local).applyQuaternion(frame.quaternion)
}

describe('dłoń przy iloczynie wektorowym', () => {
  it('kładzie śródręcze wzdłuż a, a paliczek bliższy kciuka wzdłuż a×b', () => {
    const meta = POSED_THUMB.metacarpal.to.map((value, i) => value - POSED_THUMB.metacarpal.from[i])
    const phalanx = POSED_THUMB.proximal.to.map((value, i) => value - POSED_THUMB.proximal.from[i])
    const finger = POSED_FINGER_META.to.map((value, i) => value - POSED_FINGER_META.from[i])
    expect(meta[0]).toBeGreaterThan(0.5)
    expect(Math.abs(meta[2])).toBeLessThan(0.02)
    expect(phalanx[2]).toBeGreaterThan(0.5)
    expect(Math.abs(phalanx[0])).toBeLessThan(0.02)
    expect(finger[0]).toBeGreaterThan(0.3)
    expect(Math.abs(finger[2])).toBeLessThan(0.02)

    const frame = handAlongCross(pose([1, 0, 0]), pose([0, 1, 0]))
    expect(frame).not.toBeNull()
    const alongA = axis(frame!, [1, 0, 0])
    const alongResult = axis(frame!, [0, 0, 1])
    expect(alongA.x).toBeCloseTo(1)
    expect(alongA.y).toBeCloseTo(0)
    expect(alongA.z).toBeCloseTo(0)
    expect(alongResult.z).toBeCloseTo(1)
    expect(alongResult.x).toBeCloseTo(0)
  })

  it('po zamianie kolejności paliczek idzie wzdłuż b×a', () => {
    const frame = handAlongCross(pose([1, 0, 0]), pose([0, 1, 0]), true)
    const alongResult = axis(frame!, [0, 0, 1])
    expect(alongResult.z).toBeCloseTo(-1)
  })
})
