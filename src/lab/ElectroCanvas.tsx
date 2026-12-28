// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { IfInSessionMode, XR, useXR } from '@react-three/xr'
import { useLayoutEffect } from 'react'
import { useSession } from '../store/session'
import { usePhoneView } from '../ui/usePhoneView'
import { ArPresentation } from './ArPresentation'
import { CalibratedRoot, XrCalibration } from './XrCalibration'
import { ElectroWorld } from './ElectroWorld'
import { ElectroXrHud } from './ElectroXrHud'
import { XrOrbitRig } from './XrOrbit'
import { xrStore } from './xr'

function ElectroOrbit() {
  const dragging = useSession((s) => s.dragging)
  const grabHover = useSession((s) => s.grabHover)
  const inXR = useXR((s) => s.session != null)
  const phone = usePhoneView()
  return (
    <OrbitControls
      enabled={!dragging && !grabHover && !inXR}
      enableDamping
      enablePan={!phone}
      makeDefault
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={28}
      target={[0, 0.3, 0]}
    />
  )
}

function ElectroCamera() {
  const camera = useThree((s) => s.camera)
  const inXR = useXR((s) => s.session != null)
  useLayoutEffect(() => {
    if (inXR) return
    camera.position.set(6.6, 4.2, 11.2)
    camera.lookAt(0, 0.3, 0)
  }, [camera, inXR])
  return null
}

export function ElectroCanvas() {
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
            <ElectroXrHud />
          </IfInSessionMode>
        </XrOrbitRig>
        <CalibratedRoot>
          <ElectroCamera />
          <ElectroWorld />
        </CalibratedRoot>
        <XrCalibration />
        <ElectroOrbit />
      </XR>
    </Canvas>
  )
}
