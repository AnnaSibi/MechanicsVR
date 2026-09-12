import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { IfInSessionMode, XR, useXR } from '@react-three/xr'
import { useSession } from '../store/session'
import { IS_QUEST } from './device'
import { World } from './World'
import { XrHud } from './XrHud'
import { XrOrbitRig } from './XrOrbit'
import { xrStore } from './xr'

function LabOrbit() {
  const dragging = useSession((s) => s.dragging)
  const grabHover = useSession((s) => s.grabHover)
  const inXR = useXR((s) => s.session != null)
  return (
    <OrbitControls
      enabled={!dragging && !grabHover && !inXR}
      enableDamping
      makeDefault
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={28}
      target={[0, 0.3, 0]}
    />
  )
}

export function LabCanvas() {
  return (
    <Canvas
      dpr={IS_QUEST ? 1 : [1, 1.5]}
      gl={{ antialias: !IS_QUEST, alpha: true, localClippingEnabled: true, powerPreference: 'high-performance' }}
      camera={{ position: [6.6, 4.2, 11.2], fov: 46, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.setClearColor('#070b14')
        gl.domElement.style.touchAction = 'none'
        gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault(), false)
        try {
          gl.xr.setReferenceSpaceType('local-floor')
          gl.xr.setFramebufferScaleFactor(IS_QUEST ? 0.8 : 1)
        } catch {
          /* desktop / no XR */
        }
      }}
    >
      <XR store={xrStore}>
        <XrOrbitRig>
          <IfInSessionMode allow={['immersive-vr', 'immersive-ar']}>
            <XrHud />
          </IfInSessionMode>
        </XrOrbitRig>
        <World />
        <LabOrbit />
      </XR>
    </Canvas>
  )
}
