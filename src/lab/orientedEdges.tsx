import { Vector3 } from 'three'
import { lookAlong } from './math3'

function EdgeArrow({
  from,
  to,
  color,
  onTouch,
}: {
  from: Vector3
  to: Vector3
  color: string
  onTouch?: () => void
}) {
  const dir = to.clone().sub(from)
  const len = dir.length()
  if (len < 0.08) return null
  const coneH = Math.min(0.34, Math.max(0.16, len * 0.28))
  const shaft = Math.max(0.06, len * 0.62)
  const mid = from.clone().add(to).multiplyScalar(0.5)
  const click = onTouch
    ? (e: { stopPropagation: () => void }) => {
        e.stopPropagation()
        onTouch()
      }
    : undefined
  return (
    <group position={mid.toArray()} quaternion={lookAlong(dir)}>
      <mesh position={[0, -coneH * 0.15, 0]} onClick={click}>
        <cylinderGeometry args={[0.035, 0.035, shaft, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.85} />
      </mesh>
      <mesh position={[0, shaft / 2, 0]} onClick={click}>
        <coneGeometry args={[0.09, coneH, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
      </mesh>
    </group>
  )
}

/** Strzałki na bokach w kolejności wierzchołków. Kolejność ma być prawoskrętna. */
export function OrientedEdges({
  corners,
  color = '#fff6d8',
  onTouch,
}: {
  corners: Vector3[]
  color?: string
  onTouch?: () => void
}) {
  const edgeA = corners[1]?.clone().sub(corners[0] ?? new Vector3())
  const edgeB = corners[corners.length - 1]?.clone().sub(corners[0] ?? new Vector3())
  const lift =
    edgeA && edgeB && edgeA.lengthSq() > 1e-8 && edgeB.lengthSq() > 1e-8
      ? new Vector3().crossVectors(edgeA, edgeB).normalize().multiplyScalar(0.08)
      : new Vector3()
  const raised = corners.map((corner) => corner.clone().add(lift))
  return (
    <group>
      {raised.map((from, i) => (
        <EdgeArrow key={i} from={from} to={raised[(i + 1) % raised.length]!} color={color} onTouch={onTouch} />
      ))}
    </group>
  )
}
