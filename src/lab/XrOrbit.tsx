import { useFrame } from '@react-three/fiber'
import { XROrigin, useXR, useXRInputSourceState, type XRControllerState } from '@react-three/xr'
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Group, Object3D, Vector3 } from 'three'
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

const target = new Vector3(...ORBIT_TARGET)
const down = new Vector3()

export function XrOrbitRig({ children }: { children?: ReactNode }) {
  const originRef = useRef<Group>(null)
  const orbit = useRef<OrbitState>(initialOrbit())
  const dummy = useMemo(() => new Object3D(), [])
  const inXR = useXR((s) => s.session != null)
  const right = useXRInputSourceState('controller', 'right')
  const left = useXRInputSourceState('controller', 'left')

  useEffect(() => {
    orbit.current = initialOrbit()
    const origin = originRef.current
    if (!inXR && origin) {
      origin.position.set(0, 0, 9)
      origin.quaternion.identity()
    }
  }, [inXR])

  useFrame((_, dt) => {
    const origin = originRef.current
    if (!origin || !inXR) return
    const r = stick(right)
    const l = stick(left)
    orbit.current = stepOrbit(orbit.current, dt, r.x, r.y, l.y)
    const eye = eyeFromOrbit(orbit.current)
    dummy.position.set(eye[0], eye[1], eye[2])
    dummy.up.set(0, 1, 0)
    dummy.lookAt(target)
    origin.quaternion.copy(dummy.quaternion)
    down.set(0, -ORBIT_EYE_HEIGHT, 0).applyQuaternion(dummy.quaternion)
    origin.position.set(eye[0] + down.x, eye[1] + down.y, eye[2] + down.z)
  })

  return (
    <XROrigin ref={originRef} position={[0, 0, 9]}>
      {children}
    </XROrigin>
  )
}
