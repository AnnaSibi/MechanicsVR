import { useLayoutEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { getModule } from '../curriculum'
import { permuteTriple } from '../curriculum/permutations'
import { add, scalarTriple, sub, type Vec3 } from '../lib/vec'
import { useSession, type Pose } from '../store/session'
import { CoordinateSystem } from './CoordinateSystem'
import { PerpCircle, PointSphere, RightHandHint, SnapRing, TensorGrid, UnitBricks } from './Interactives'
import {
  ComponentChain,
  DemoOrbitB,
  FaceShadows,
  FractionSolids,
  HeightLine,
  LidCopy,
  LiveCross,
  ParallelepipedFill,
  ParallelogramFill,
  SarrusBoard,
} from './Solids'
import { VectorArrow } from './VectorArrow'
import { AXIS } from './math3'

function poseVec(pose: Pose): Vec3 {
  return sub(pose.to, pose.from)
}

function CameraRig({ dim }: { dim: 2 | 3 }) {
  const camera = useThree((s) => s.camera)
  useLayoutEffect(() => {
    if (dim === 2) camera.position.set(6.6, 4.2, 11.2)
    else camera.position.set(9.4, 6.6, 9.2)
    camera.lookAt(0, 0.2, 0)
  }, [camera, dim])
  return null
}

export function World() {
  const moduleId = useSession((s) => s.moduleId)
  const stepIndex = useSession((s) => s.stepIndex)
  const poses = useSession((s) => s.poses)
  const pointPos = useSession((s) => s.pointPos)
  const touched = useSession((s) => s.touched)
  const matrixNormalized = useSession((s) => s.matrixNormalized)
  const swapCross = useSession((s) => s.swapCross)
  const permutation = useSession((s) => s.permutation)
  const step = getModule(moduleId).steps[stepIndex]
  const scene = step.scene

  const goalIds =
    step.goal.type === 'touch'
      ? [step.goal.id]
      : step.goal.type === 'touch-any' || step.goal.type === 'touch-all'
        ? step.goal.ids
        : step.goal.type === 'snap'
          ? [step.goal.objectId]
          : []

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
  const planeColor = S >= 0 ? '#ff6b6b' : '#5aa7ff'
  const hasStaticCross = scene.vectors.some((v) => v.id === 'cross-fixed' || v.id === 'axb' || v.id === 'cross')
  const pair = scene.parallelogram

  return (
    <>
      <color attach="background" args={['#070b14']} />
      <fog attach="fog" args={['#070b14', 22, 48]} />
      <hemisphereLight args={['#c9ddff', '#1a1020', 0.55]} />
      <directionalLight position={[8, 12, 6]} intensity={1.15} />
      <pointLight position={[-6, 4, 4]} intensity={0.45} color={'#7aa2ff'} />
      <pointLight position={[4, 2, -5]} intensity={0.25} color={AXIS.origin} />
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
      />
      {scene.points.map((p) => (
        <PointSphere
          key={p.id}
          spec={p}
          position={pointPos[p.id] ?? p.position}
          active={goalIds.includes(p.id)}
        />
      ))}
      {scene.vectors.map((v) => (
        <VectorArrow
          key={v.id}
          spec={v}
          pose={poses[v.id] ?? { from: v.from, to: v.to }}
          dim={scene.dim}
          active={goalIds.includes(v.id) || touched.includes(v.id)}
        />
      ))}
      {scene.snaps.map((z) => (
        <SnapRing key={z.id} spec={z} dim={scene.dim} />
      ))}
      {scene.sumGhost !== false && !scene.parallelogram && !scene.crossProduct && !scene.parallelepiped && (
        <SumGhost poses={poses} sceneHasSum={scene.vectors.some((v) => v.id === 'sum')} dim={scene.dim} />
      )}
      {pair && (
        <ParallelogramFill spec={pair} poses={scene.permutationBoard ? remapped : poses} color={scene.permutationBoard ? planeColor : pair.color} />
      )}
      {scene.parallelepiped && !scene.solids && (
        <ParallelepipedFill spec={scene.parallelepiped} poses={scene.permutationBoard ? remapped : poses} color={scene.permutationBoard ? planeColor : undefined} />
      )}
      {scene.crossProduct && !hasStaticCross && (
        <LiveCross poses={scene.permutationBoard ? remapped : poses} swapped={swapCross} dim={scene.dim} />
      )}
      {scene.faceShadows && pair && <FaceShadows spec={pair} poses={poses} />}
      {scene.chainComponents && <ComponentChain poses={poses} dim={scene.dim} />}
      {scene.sarrus && <SarrusBoard kind={scene.sarrus} />}
      {scene.heightLine && scene.parallelepiped && <HeightLine spec={scene.parallelepiped} poses={poses} />}
      {pointPos['lid-handle'] && pair && <LidCopy spec={pair} poses={poses} lid={pointPos['lid-handle']} />}
      {scene.solids && scene.parallelepiped && (
        <FractionSolids kinds={scene.solids} spec={scene.parallelepiped} poses={poses} />
      )}
      {scene.matrix?.visible && (
        <TensorGrid spec={scene.matrix} poses={poses} normalized={matrixNormalized || Boolean(scene.matrix.normalized)} />
      )}
      {scene.bricks && <UnitBricks spec={scene.bricks} />}
      {scene.rightHand && <RightHandHint />}
      {step.id === '3.5.02' && <PerpCircle />}
      {scene.demoOrbit && <DemoOrbitB poses={poses} />}
    </>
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
