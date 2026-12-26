import { Quaternion, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import {
  PHONE_EYE,
  PHONE_TARGET,
  applyWindow,
  detectPhone,
  deviceQuaternion,
  effectiveView,
  isQuestUa,
  lookQuaternion,
  offsetToMatch,
} from './phoneWindowMath'

describe('wykrywanie telefonu', () => {
  it('bierze iPhone i Androida, a Questa zostawia przy pulpicie', () => {
    expect(detectPhone({ ua: 'Mozilla iPhone', coarse: true, narrow: true })).toBe(true)
    expect(detectPhone({ ua: 'Mozilla Android', coarse: true, narrow: false })).toBe(true)
    expect(isQuestUa('Mozilla/5.0 Quest 3')).toBe(true)
    expect(detectPhone({ ua: 'OculusBrowser Quest', coarse: true, narrow: true })).toBe(false)
    expect(detectPhone({ ua: 'Mozilla Macintosh', coarse: false, narrow: false })).toBe(false)
    expect(detectPhone({ ua: 'Mozilla Macintosh', coarse: true, narrow: true })).toBe(true)
  })

  it('jawny wybór wygrywa z automatycznym wykryciem', () => {
    expect(effectiveView('auto', true)).toBe('phone')
    expect(effectiveView('auto', false)).toBe('desktop')
    expect(effectiveView('desktop', true)).toBe('desktop')
    expect(effectiveView('phone', false)).toBe('phone')
  })
})

describe('okno orientacji telefonu', () => {
  it('pochylenie i obrót ekranu zmieniają kwaternion kamery', () => {
    const upright = deviceQuaternion(0, 40, 0, 0)
    const tilted = deviceQuaternion(0, 80, 0, 0)
    const landscape = deviceQuaternion(0, 40, 0, 90)
    expect(upright.angleTo(tilted)).toBeGreaterThan(0.3)
    expect(upright.angleTo(landscape)).toBeGreaterThan(0.3)
  })

  it('po wyśrodkowaniu telefon patrzy w środek sceny', () => {
    const eye = PHONE_EYE[3]
    const desired = lookQuaternion(eye, PHONE_TARGET)
    const device = deviceQuaternion(35, 72, -12, 90)
    const offset = offsetToMatch(device, desired)
    const view = applyWindow(device, offset)
    const toward = new Vector3(PHONE_TARGET[0] - eye[0], PHONE_TARGET[1] - eye[1], PHONE_TARGET[2] - eye[2]).normalize()
    const forward = new Vector3(0, 0, -1).applyQuaternion(view).normalize()
    expect(view.angleTo(desired)).toBeCloseTo(0, 5)
    expect(forward.dot(toward)).toBeCloseTo(1, 5)
  })

  it('utrzymuje środek kadru przy obrocie telefonu wokół osi patrzenia', () => {
    const device = deviceQuaternion(0, 90, 0, 0)
    const centered = lookQuaternion(PHONE_EYE[3], PHONE_TARGET)
    const offset = offsetToMatch(device, centered)
    const rollAngle = Math.PI / 6
    const roll = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), rollAngle)
    const rolledDevice = device.clone().multiply(roll)
    const rolledView = applyWindow(rolledDevice, offset)
    const centeredDirection = new Vector3(0, 0, -1).applyQuaternion(centered)
    const rolledDirection = new Vector3(0, 0, -1).applyQuaternion(rolledView)

    expect(rolledDirection.angleTo(centeredDirection)).toBeCloseTo(0, 5)
    expect(rolledView.angleTo(centered)).toBeCloseTo(rollAngle, 5)
  })

  it('kolejne wyśrodkowanie po obrocie znowu celuje w środek', () => {
    const eye = PHONE_EYE[2]
    const desired = lookQuaternion(eye, PHONE_TARGET)
    const turned = deviceQuaternion(120, 20, 40, 0)
    const offset = offsetToMatch(turned, desired)
    const view = applyWindow(turned, offset, new Quaternion())
    const toward = new Vector3(PHONE_TARGET[0] - eye[0], PHONE_TARGET[1] - eye[1], PHONE_TARGET[2] - eye[2]).normalize()
    const forward = new Vector3(0, 0, -1).applyQuaternion(view).normalize()
    expect(forward.dot(toward)).toBeCloseTo(1, 5)
  })
})
