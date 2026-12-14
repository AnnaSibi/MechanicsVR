import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Quaternion, Vector3 } from 'three'
import { usePhoneView } from '../ui/usePhoneView'
import { lookAlong } from './math3'

export function PreviewCanvas() {
  const phone = usePhoneView()
  return (
    <Canvas
      dpr={phone ? 1 : [1, 1.5]}
      camera={{ position: [7, 4.5, 9], fov: 42 }}
      gl={{ antialias: !phone, powerPreference: 'low-power' }}
    >
      <color attach="background" args={['#070b14']} />
      <hemisphereLight args={['#c9ddff', '#1a1020', 0.7]} />
      <directionalLight position={[6, 8, 4]} intensity={1.1} />
      <PreviewArrow dir={[2.4, 0, 0]} color="#ff5a5a" />
      <PreviewArrow dir={[0, 2.4, 0]} color="#5dff8a" />
      <PreviewArrow dir={[0, 0, 2.4]} color="#5aa7ff" />
      <PreviewArrow dir={[1.6, 1.2, 0.9]} color="#66f0ff" />
      <mesh>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.5} />
      </mesh>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.55} enablePan={false} />
    </Canvas>
  )
}

function PreviewArrow({ dir, color }: { dir: [number, number, number]; color: string }) {
  const d = new Vector3(...dir)
  const len = d.length()
  const q: Quaternion = lookAlong(d)
  const coneH = 0.24
  const shaftLen = len * 2 - coneH
  return (
    <group quaternion={q}>
      <mesh position={[0, -coneH / 2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, shaftLen, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, len - coneH / 2, 0]}>
        <coneGeometry args={[0.1, coneH, 14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}
