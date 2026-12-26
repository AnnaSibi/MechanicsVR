import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { IfInSessionMode, XR, useXR } from '@react-three/xr'
import { useEffect, useSyncExternalStore } from 'react'
import { TOUCH } from 'three'
import { useSession } from '../store/session'
import { usePhoneView } from '../ui/usePhoneView'
import { PhoneWindow } from './PhoneWindow'
import { phoneDriving, subscribePhoneDriving } from './orientationBus'
import { PHONE_EYE, PHONE_TARGET } from './phoneWindowMath'
import { World } from './World'
import { ArPresentation } from './ArPresentation'
import { CalibratedRoot, XrCalibration } from './XrCalibration'
import { XrHud } from './XrHud'
import { XrOrbitRig } from './XrOrbit'
import { xrStore } from './xr'

function LabOrbit() {
  const dragging = useSession((s) => s.dragging)
  const grabHover = useSession((s) => s.grabHover)
  const inXR = useXR((s) => s.session != null)
  const phone = usePhoneView()
  const driving = useSyncExternalStore(subscribePhoneDriving, phoneDriving, () => false)
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls)
  useEffect(() => {
    const onRecenter = () => {
      if (phoneDriving()) return
      const dim = useSession.getState().steps[useSession.getState().stepIndex]?.scene.dim === 2 ? 2 : 3
      const eye = PHONE_EYE[dim]
      camera.position.set(eye[0], eye[1], eye[2])
      camera.lookAt(PHONE_TARGET[0], PHONE_TARGET[1], PHONE_TARGET[2])
      const orbit = controls as { target?: { set: (x: number, y: number, z: number) => void }; update?: () => void } | null
      orbit?.target?.set(PHONE_TARGET[0], PHONE_TARGET[1], PHONE_TARGET[2])
      orbit?.update?.()
    }
    window.addEventListener('mechanicsvr-recenter-orbit', onRecenter)
    return () => window.removeEventListener('mechanicsvr-recenter-orbit', onRecenter)
  }, [camera, controls])
  return (
    <OrbitControls
      enabled={!driving && !dragging && !grabHover && !inXR}
      enableDamping
      enablePan={!phone}
      rotateSpeed={phone ? 0.65 : 1}
      touches={phone ? { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE } : undefined}
      makeDefault
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={28}
      target={[0, 0.3, 0]}
    />
  )
}

export function LabCanvas() {
  const phone = usePhoneView()
  return (
    <Canvas
      dpr={phone ? [1, 1.25] : [1, 1.75]}
      gl={{
        antialias: !phone,
        alpha: true,
        localClippingEnabled: true,
        powerPreference: phone ? 'default' : 'high-performance',
      }}
      camera={{ position: [6.6, 4.2, 11.2], fov: 46, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.setClearColor('#070b14')
        gl.domElement.style.touchAction = 'none'
        gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault(), false)
        try {
          gl.xr.setReferenceSpaceType('local-floor')
        } catch {
          /* desktop / no XR */
        }
      }}
    >
      <XR store={xrStore}>
        <ArPresentation />
        <XrOrbitRig>
          <IfInSessionMode allow={['immersive-vr', 'immersive-ar']}>
            <XrHud />
          </IfInSessionMode>
        </XrOrbitRig>
        <CalibratedRoot>
          <World />
        </CalibratedRoot>
        <XrCalibration />
        <PhoneWindow />
        <LabOrbit />
      </XR>
    </Canvas>
  )
}
