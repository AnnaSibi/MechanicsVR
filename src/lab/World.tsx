import { useLayoutEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { useXR } from '@react-three/xr'
import { DoubleSide, Vector3 } from 'three'
import { permuteTriple } from '../curriculum/permutations'
import type { SceneSpec } from '../curriculum/types'
import { add, scalarTriple, sub, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { CoordinateSystem } from './CoordinateSystem'
import { PerpCircle, PointSphere, RightHandHint, SnapRing, TensorGrid, UnitBricks, VersorMovie } from './Interactives'
import {
  ComponentChain,
  ComponentPanel,
  OrderPaths,
  DemoOrbitB,
  FaceShadows,
  FractionSolids,
  BivectorToBase,
  AngleMark,
  HeightLine,
  LidCopy,
  LiveCross,
  ParallelepipedFill,
  TetrahedronFill,
  ParallelogramFill,
  SarrusBoard,
  useQuadGeometry,
} from './Solids'
import { VolumeDivision } from './Division'
import { VectorArrow } from './VectorArrow'
import { Atmosphere, envGridTone } from './Atmosphere'
import { DynamicsLab } from './DynamicsLab'
import { phoneDriving } from './orientationBus'
import { PHONE_EYE, PHONE_TARGET } from './phoneWindowMath'

function poseVec(pose: Pose): Vec3 {
  return sub(pose.to, pose.from)
}

function CameraRig({ dim }: { dim: 2 | 3 }) {
  const camera = useThree((s) => s.camera)
  const inXR = useXR((s) => s.session != null)
  useLayoutEffect(() => {
    if (inXR || phoneDriving()) return
    const eye = PHONE_EYE[dim]
    camera.position.set(eye[0], eye[1], eye[2])
    camera.lookAt(PHONE_TARGET[0], PHONE_TARGET[1], PHONE_TARGET[2])
  }, [camera, dim, inXR])
  return null
}

export function World() {
  const moduleId = useSession((s) => s.moduleId)
  const stepIndex = useSession((s) => s.stepIndex)
  const steps = useSession((s) => s.steps)
  const poses = useSession((s) => s.poses)
  const pointPos = useSession((s) => s.pointPos)
  const touched = useSession((s) => s.touched)
  const matrixNormalized = useSession((s) => s.matrixNormalized)
  const swapCross = useSession((s) => s.swapCross)
  const permutation = useSession((s) => s.permutation)
  const vrEnv = useSession((s) => s.vrEnv)
  const step = steps[stepIndex]
  if (!step) return null
  const scene = step.scene

  const a = poses.a
  const b = poses.b
  const c = poses.c
  const remapped = scene.permutationBoard && a && b && c
    ? (() => {
        const o = a.from
        const t = permuteTriple(permutation, poseVec(a), poseVec(b), poseVec(c))
        return {
          a: { from: o, to: add(o, t.u) },
          b: { from: o, to: add(o, t.v) },
          c: { from: o, to: add(o, t.w) },
        } satisfies Record<string, Pose>
      })()
    : poses
  const S =
    remapped.a && remapped.b && remapped.c
      ? scalarTriple(poseVec(remapped.a), poseVec(remapped.b), poseVec(remapped.c))
      : 0
  const planeColor = S >= 0 ? '#ff3b4e' : '#3d8dff'
  const hasStaticCross = scene.vectors.some((v) => v.id === 'cross-fixed' || v.id === 'axb' || v.id === 'cross')
  const pair = scene.parallelogram

  return (
    <>
      <Atmosphere />
      <CameraRig dim={scene.dim} />
      <CoordinateSystem
        range={scene.axisRange}
        showX={scene.showX}
        showY={scene.showY}
        showZ={scene.showZ}
        ticksX={scene.ticksX}
        ticksY={scene.ticksY}
        ticksZ={scene.ticksZ}
        origin={scene.origin}
        originLabel={scene.originLabel}
        xyPlane={scene.xyPlane}
        dim={scene.dim}
        gridTone={envGridTone(vrEnv)}
      />
      {pair && !scene.bivectorToBase && (
        <ParallelogramFill
          spec={pair}
          poses={scene.permutationBoard ? remapped : poses}
          color={scene.permutationBoard ? planeColor : pair.color}
          opacity={scene.permutationBoard ? 0.42 : undefined}
        />
      )}
      {scene.snaps.map((z) =>
        z.marker === false ? null : <SnapRing key={z.id} spec={z} dim={scene.dim} />,
      )}
      {scene.points.map((p) => (
        <PointSphere
          key={p.id}
          spec={p}
          position={pointPos[p.id] ?? p.position}
          active={p.id.endsWith('-handle') || touched.includes(p.id)}
        />
      ))}
      {scene.sumGhost !== false && !scene.parallelogram && !scene.crossProduct && !scene.parallelepiped && (
        <SumGhost poses={poses} sceneHasSum={scene.vectors.some((v) => v.id === 'sum')} dim={scene.dim} />
      )}
      {scene.tetrahedron && <TetrahedronFill spec={scene.tetrahedron} poses={poses} />}
      {scene.parallelepiped && !scene.tetrahedron && !scene.solids && !scene.division && (
        <ParallelepipedFill spec={scene.parallelepiped} poses={scene.permutationBoard ? remapped : poses} />
      )}
      {scene.division && scene.parallelepiped && (
        <VolumeDivision key={scene.division} mode={scene.division} spec={scene.parallelepiped} poses={poses} />
      )}
      {scene.vectors.map((v) => (
        <VectorArrow
          key={v.id}
          spec={v}
          pose={poses[v.id] ?? { from: v.from, to: v.to }}
          dim={scene.dim}
          active={touched.includes(v.id)}
          integerSnap={Boolean(scene.integerSnap)}
          releaseIntegerSnap={Boolean(scene.releaseIntegerSnap)}
        />
      ))}
      {scene.crossProduct && !hasStaticCross && (
        <LiveCross poses={scene.permutationBoard ? remapped : poses} swapped={swapCross} dim={scene.dim} />
      )}
      {scene.faceShadows && pair && (
        <FaceShadows
          spec={pair}
          poses={poses}
          minors={scene.wallMinors}
          focus={
            scene.matrix?.highlight === 'yz' || scene.matrix?.highlight === 'xz' || scene.matrix?.highlight === 'xy'
              ? scene.matrix.highlight
              : 'all'
          }
        />
      )}
      {scene.chainComponents && <ComponentChain poses={poses} dim={scene.dim} />}
      {scene.orderPaths && <OrderPaths poses={poses} dim={scene.dim} />}
      {moduleId === 3 && scene.matrix?.visible && (
        <ComponentPanel poses={poses} aId={scene.matrix.aId} bId={scene.matrix.bId} />
      )}
      {scene.sarrus && <SarrusBoard kind={scene.sarrus} poses={poses} />}
      {scene.heightLine && scene.parallelepiped && <HeightLine spec={scene.parallelepiped} poses={poses} />}
      {scene.angleMark && scene.parallelepiped && <AngleMark spec={scene.parallelepiped} poses={poses} />}
      {scene.bivectorToBase && pair && (
        <BivectorToBase
          spec={pair}
          poses={poses}
          lid={pointPos['lid-handle'] ?? scene.points.find((point) => point.id === 'lid-handle')?.position}
        />
      )}
      {pointPos['lid-handle'] && pair && !scene.bivectorToBase && (
        <LidCopy spec={pair} poses={poses} lid={pointPos['lid-handle']} />
      )}
      {scene.solids && scene.parallelepiped && (
        <FractionSolids kinds={scene.solids} spec={scene.parallelepiped} poses={poses} />
      )}
      {scene.matrix?.visible && (
        <TensorGrid spec={scene.matrix} poses={poses} normalized={matrixNormalized || Boolean(scene.matrix.normalized)} />
      )}
      {scene.bricks && <UnitBricks spec={scene.bricks} />}
      {scene.versorMovie && <VersorMovie spec={scene.versorMovie} />}
      {scene.rightHand && (
        <RightHandHint
          align={
            scene.rightHandAlign === 'cross' || moduleId === 4 || scene.parallelogram
              ? 'cross'
              : 'axes'
          }
          aId={scene.parallelogram?.aId ?? scene.parallelepiped?.aId ?? 'a'}
          bId={scene.parallelogram?.bId ?? scene.parallelepiped?.bId ?? 'b'}
        />
      )}
      {step.id === '3.5.02' && <PerpCircle />}
      {scene.demoOrbit && <DemoOrbitB poses={poses} />}
      {scene.guideRadius != null && <GuideRing radius={scene.guideRadius} center={scene.guideCenter} />}
      {scene.cube && <CauchyCube spec={scene.cube} />}
      {scene.plane && <GuidePlane u={scene.plane.u} w={scene.plane.w} color={scene.plane.color} />}
      {scene.dynamicsLab && <DynamicsLab spec={scene.dynamicsLab} />}
    </>
  )
}

function GuideRing({ radius, center }: { radius: number; center?: Vec3 }) {
  return (
    <mesh position={center ?? [0, 0, 0]}>
      <ringGeometry args={[Math.max(0.05, radius - 0.045), radius + 0.045, 72]} />
      <meshBasicMaterial color="#66f0ff" transparent opacity={0.55} side={DoubleSide} />
    </mesh>
  )
}

function CauchyCube({ spec }: { spec: NonNullable<SceneSpec['cube']> }) {
  const touch = useSession((s) => s.touch)
  const id = spec.id ?? 'T'
  return (
    <mesh
      position={spec.origin}
      raycast={spec.pick === false ? () => null : undefined}
      onClick={(e) => {
        if (spec.pick === false) return
        e.stopPropagation()
        touch(id)
      }}
    >
      <boxGeometry args={[spec.size, spec.size, spec.size]} />
      <meshStandardMaterial
        color={spec.color ?? '#e4b4f0'}
        transparent
        opacity={spec.opacity ?? 0.35}
        depthWrite={false}
      />
    </mesh>
  )
}

function GuidePlane({ u, w, color = '#5aa7ff' }: { u: Vec3; w: Vec3; color?: string }) {
  const uu = new Vector3(...u)
  const ww = new Vector3(...w)
  const p0 = new Vector3().sub(uu).sub(ww)
  const p1 = new Vector3().add(uu).sub(ww)
  const p2 = new Vector3().add(uu).add(ww)
  const p3 = new Vector3().sub(uu).add(ww)
  const geometry = useQuadGeometry(p0, p1, p2, p3)
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.18}
        transparent
        opacity={0.28}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

function SumGhost({
  poses,
  sceneHasSum,
  dim,
}: {
  poses: Record<string, Pose>
  sceneHasSum: boolean
  dim: 2 | 3
}) {
  const a = poses.a
  const b = poses.b ?? poses['neg-b'] ?? poses['neg-a']
  if (!a || !b || sceneHasSum) return null
  const to: Vec3 = add(a.to, sub(b.to, b.from))
  const label = poses['neg-b'] || poses['neg-a'] ? 'a+(−b)' : 'a+b'
  return (
    <VectorArrow
      spec={{
        id: 'ghost-sum',
        from: a.from,
        to,
        color: '#5dff8a',
        label,
        dashed: true,
        opacity: 0.55,
      }}
      pose={{ from: a.from, to }}
      dim={dim}
      active={false}
    />
  )
}
