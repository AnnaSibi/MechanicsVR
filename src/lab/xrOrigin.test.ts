import { describe, expect, it } from 'vitest'
import { Vector3 } from 'three'
import { xrOriginPose, yawTowardXZ } from './math3'
import { ORBIT_EYE_HEIGHT } from './orbit'

describe('XROrigin patrzy na początek układu', () => {
  it('kieruje −Z kamery ku początkowi, nie za plecy', () => {
    const eye: [number, number, number] = [0, 1.6, 9]
    const target: [number, number, number] = [0, 0.2, 0]
    const pose = xrOriginPose(eye, target, ORBIT_EYE_HEIGHT)
    const forward = new Vector3(0, 0, -1).applyQuaternion(pose.quaternion)
    expect(forward.z).toBeLessThan(-0.8)
    const from = new Vector3(...eye)
    const to = new Vector3(...target)
    const closer = from.clone().addScaledVector(forward, 2)
    expect(closer.distanceTo(to)).toBeLessThan(from.distanceTo(to))
  })
})

describe('yawTowardXZ', () => {
  it('zwraca null gdy kamera jest nad panelem', () => {
    expect(yawTowardXZ(-0.68, -1.52, -0.68, -1.52)).toBeNull()
    expect(yawTowardXZ(0, 0, Number.NaN, 1)).toBeNull()
  })

  it('patrzy +Z ku kamerze z przodu', () => {
    const yaw = yawTowardXZ(-0.68, -1.52, 0, 0)
    expect(yaw).not.toBeNull()
    expect(yaw!).toBeCloseTo(Math.atan2(0.68, 1.52), 5)
  })
})

describe('XROrigin patrzy na początek układu', () => {
  it('kieruje −Z kamery ku początkowi, nie za plecy', () => {
    const eye: [number, number, number] = [0, 1.6, 9]
    const target: [number, number, number] = [0, 0.2, 0]
    const pose = xrOriginPose(eye, target, ORBIT_EYE_HEIGHT)
    const forward = new Vector3(0, 0, -1).applyQuaternion(pose.quaternion)
    expect(forward.z).toBeLessThan(-0.8)
    const from = new Vector3(...eye)
    const to = new Vector3(...target)
    const closer = from.clone().addScaledVector(forward, 2)
    expect(closer.distanceTo(to)).toBeLessThan(from.distanceTo(to))
  })
})
