import { Billboard, Text } from '@react-three/drei'
import { AxisGlyphs } from './AxisGlyphs'
import { hasAxisSubscript } from './subIndex'
import { FONT } from './font'

export function WorldLabel({
  position,
  children,
  color = '#e8eefc',
  fontSize = 0.16,
  onClick,
}: {
  position: [number, number, number]
  children: string
  color?: string
  fontSize?: number
  onClick?: () => void
}) {
  const click = onClick
    ? (e: { stopPropagation: () => void }) => {
        e.stopPropagation()
        onClick()
      }
    : undefined
  return (
    <Billboard position={position} follow>
      {hasAxisSubscript(children) ? (
        <group onClick={click} raycast={onClick ? undefined : () => null}>
          <AxisGlyphs text={children} fontSize={fontSize} color={color} depthTest={false} outlineWidth={fontSize * 0.08} />
        </group>
      ) : (
        <Text
          font={FONT}
          fontSize={fontSize}
          color={color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={fontSize * 0.08}
          outlineColor="#07090f"
          material-depthTest={false}
          renderOrder={8}
          raycast={onClick ? undefined : () => null}
          onClick={click}
        >
          {children}
        </Text>
      )}
    </Billboard>
  )
}
