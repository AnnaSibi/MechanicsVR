import { useFrame } from '@react-three/fiber'
import { useXR } from '@react-three/xr'
import { useEffect, useRef } from 'react'
import { Quaternion } from 'three'
import { useSession } from '../store/session'
import { usePhoneView } from '../ui/usePhoneView'
import { orientationFresh, readOrientation, setPhoneDriving } from './orientationBus'
import { PHONE_EYE, PHONE_TARGET, applyWindow, deviceQuaternion, lookQuaternion, offsetToMatch } from './phoneWindow'

/** Kamera stoi w miejscu, a obrót telefonu obraca widok jak okno na salę. */
export function PhoneWindow() {
  const phone = usePhoneView()
  const inXR = useXR((s) => s.session != null)
  const recenter = useSession((s) => s.phoneRecenter)
  const dim = useSession((s) => (s.steps[s.stepIndex]?.scene.dim === 2 ? 2 : 3))
  const offset = useRef(new Quaternion())
  const device = useRef(new Quaternion())
  const desired = useRef(new Quaternion())
  const aligned = useRef<number | null>(null)

  useEffect(() => () => setPhoneDriving(false), [])

  useFrame(({ gl, scene, camera: activeCamera }) => {
    const live = phone && !inXR && orientationFresh()
    setPhoneDriving(live)
    if (live) {
      const sample = readOrientation()
      if (sample) {
        deviceQuaternion(sample.alpha, sample.beta, sample.gamma, sample.screenAngle, device.current)
        const stamp = recenter + dim * 1000
        if (aligned.current !== stamp) {
          lookQuaternion(PHONE_EYE[dim], PHONE_TARGET, desired.current)
          offsetToMatch(device.current, desired.current, offset.current)
          aligned.current = stamp
        }
        const eye = PHONE_EYE[dim]
        activeCamera.position.set(eye[0], eye[1], eye[2])
        applyWindow(device.current, offset.current, activeCamera.quaternion)
      }
    }
    // Dodatni priorytet wyłącza automatyczne rysowanie. Poza sesją VR ta klatka musi je dokończyć.
    if (!gl.xr.isPresenting) gl.render(scene, activeCamera)
  }, 1)

  return null
}
