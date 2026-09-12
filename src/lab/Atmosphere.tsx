import { Sparkles, Stars } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useLayoutEffect } from 'react'
import { BackSide } from 'three'
import { useSession } from '../store/session'
import { IS_QUEST } from './device'
import type { VrEnv } from './vrEnv'

const FLOOR_Y = -8.5

const TREES: { pos: [number, number, number]; color: string; scale: number }[] = [
  { pos: [14, FLOOR_Y, -11], color: '#7dce9a', scale: 1.15 },
  { pos: [-16, FLOOR_Y, -9], color: '#f6a4c8', scale: 1.35 },
  { pos: [18, FLOOR_Y, 6], color: '#9ad7ff', scale: 1 },
  { pos: [-13, FLOOR_Y, 14], color: '#ffe08a', scale: 1.2 },
  { pos: [8, FLOOR_Y, 18], color: '#c4b5fd', scale: 0.95 },
  { pos: [-20, FLOOR_Y, 2], color: '#86efac', scale: 1.4 },
  { pos: [22, FLOOR_Y, -4], color: '#fda4af', scale: 1.1 },
  { pos: [-6, FLOOR_Y, -19], color: '#fde68a', scale: 1.25 },
]

function Tree({ pos, color, scale }: { pos: [number, number, number]; color: string; scale: number }) {
  return (
    <group position={pos} scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow={false}>
        <cylinderGeometry args={[0.16, 0.28, 1.4, 6]} />
        <meshStandardMaterial color="#7a4a32" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.85, 0]}>
        <sphereGeometry args={[0.95, 14, 14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} roughness={0.55} />
      </mesh>
      <mesh position={[0.55, 1.55, 0.2]}>
        <sphereGeometry args={[0.48, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.18} roughness={0.55} />
      </mesh>
    </group>
  )
}

function StoryWorld() {
  return (
    <group>
      <color attach="background" args={['#f3cfe3']} />
      <mesh>
        <sphereGeometry args={[55, 16, 12]} />
        <meshBasicMaterial color="#cfe8ff" side={BackSide} depthWrite={false} />
      </mesh>
      <mesh position={[18, 22, -12]}>
        <sphereGeometry args={[4.2, 12, 12]} />
        <meshBasicMaterial color="#ffe7a8" />
      </mesh>
      {!IS_QUEST && <Stars radius={70} depth={30} count={700} factor={3} saturation={0.5} fade speed={0.35} />}
      {!IS_QUEST && (
        <>
          <Sparkles count={40} scale={[12, 6, 12]} size={3.2} speed={0.35} color="#ffe7a3" opacity={0.8} />
          <Sparkles count={24} scale={[10, 5, 10]} size={2} speed={0.5} color="#ffc6e4" opacity={0.65} position={[0, 1.4, 0]} />
        </>
      )}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 0]}>
        <circleGeometry args={[42, 32]} />
        <meshStandardMaterial color="#d8f3dc" roughness={0.95} />
      </mesh>
      {TREES.map((t) => (
        <Tree key={t.pos.join(',')} {...t} />
      ))}
      <hemisphereLight args={['#ffe4f3', '#9fd4b3', 0.75]} />
      <directionalLight position={[6, 10, 4]} intensity={1.05} color="#fff1d6" />
      <pointLight position={[0, 3.2, 2]} intensity={0.55} color="#ffd6ea" />
    </group>
  )
}

export function Atmosphere() {
  const env = useSession((s) => s.vrEnv)
  const { gl, scene } = useThree()

  useLayoutEffect(() => {
    if (env === 'passthrough') {
      gl.setClearColor(0x000000, 0)
      scene.background = null
      scene.fog = null
      return
    }
    if (env === 'black') {
      gl.setClearColor(0x000000, 1)
      return
    }
    gl.setClearColor(0xf6d9ea, 1)
  }, [env, gl, scene])

  if (env === 'passthrough') {
    return (
      <>
        <hemisphereLight args={['#f4f7ff', '#1a1020', 0.7]} />
        <directionalLight position={[6, 10, 5]} intensity={0.85} />
      </>
    )
  }

  if (env === 'black') {
    return (
      <>
        <color attach="background" args={['#000000']} />
        <fog attach="fog" args={['#000000', 16, 44]} />
        <hemisphereLight args={['#9bb4d8', '#050508', 0.42]} />
        <directionalLight position={[8, 12, 6]} intensity={0.85} />
        <pointLight position={[-6, 4, 4]} intensity={0.28} color={'#7aa2ff'} />
      </>
    )
  }

  if (env === 'story') {
    return (
      <>
        <fog attach="fog" args={['#f3cfe3', 26, 72]} />
        <StoryWorld />
      </>
    )
  }

  return (
    <>
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#000000', 16, 44]} />
      <hemisphereLight args={['#9bb4d8', '#050508', 0.42]} />
      <directionalLight position={[8, 12, 6]} intensity={0.85} />
      <pointLight position={[-6, 4, 4]} intensity={0.28} color={'#7aa2ff'} />
    </>
  )
}

export function envGridTone(env: VrEnv): 'dark' | 'story' | 'none' {
  if (env === 'passthrough') return 'none'
  if (env === 'story') return 'story'
  return 'dark'
}
