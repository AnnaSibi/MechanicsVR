import { useFrame } from '@react-three/fiber'
import { XROrigin, useXR, useXRInputSourceState, type XRControllerState } from '@react-three/xr'
import { useEffect, useRef, type ReactNode } from 'react'
import { Group } from 'three'
import { useSession } from '../store/session'
import { useCalibration } from './calibrationStore'
import { xrOriginPose } from './math3'
import {
  ORBIT_EYE_HEIGHT,
  ORBIT_TARGET,
  eyeFromOrbit,
  initialOrbit,
  stepOrbit,
  type OrbitState,
} from './orbit'

function stick(controller: XRControllerState | undefined): { x: number; y: number } {
  const mapped = controller?.gamepad['xr-standard-thumbstick']
  if (mapped && (mapped.xAxis != null || mapped.yAxis != null)) {
    return { x: mapped.xAxis ?? 0, y: mapped.yAxis ?? 0 }
  }
  const axes = controller?.inputSource.gamepad?.axes
  if (!axes || axes.length === 0) return { x: 0, y: 0 }
  if (axes.length >= 4) return { x: axes[2] ?? 0, y: axes[3] ?? 0 }
  return { x: axes[0] ?? 0, y: axes[1] ?? 0 }
}

export function XrOrbitRig({ children }: { children?: ReactNode }) {
  const originRef = useRef<Group>(null)
  const orbit = useRef<OrbitState>(initialOrbit())
  const inXR = useXR((s) => s.session != null)
  const right = useXRInputSourceState('controller', 'right')
  const left = useXRInputSourceState('controller', 'left')

  useEffect(() => {
    orbit.current = initialOrbit()
    if (inXR) useSession.getState().resetHudPos()
    const origin = originRef.current
    if (!inXR && origin) {
      origin.position.set(0, 0, 9)
      origin.quaternion.identity()
    }
  }, [inXR])

  useFrame((_, dt) => {
    const origin = originRef.current
    if (!origin || !inXR) return
    if (useCalibration.getState().orbitFrozen) return
    const r = stick(right)
    const l = stick(left)
    orbit.current = stepOrbit(orbit.current, dt, r.x, r.y, l.y)
    const eye = eyeFromOrbit(orbit.current)
    const pose = xrOriginPose(eye, ORBIT_TARGET, ORBIT_EYE_HEIGHT)
    origin.quaternion.copy(pose.quaternion)
    origin.position.set(pose.position[0], pose.position[1], pose.position[2])
  })

  return (
    <XROrigin ref={originRef} position={[0, 0, 9]}>
      {children}
    </XROrigin>
  )
}
