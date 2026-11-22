import { Billboard, Text } from '@react-three/drei'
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
  return (
    <Billboard position={position} follow>
      <Text
        font={FONT}
        fontSize={fontSize}
        color={color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={fontSize * 0.08}
        outlineColor="#07090f"
        raycast={onClick ? undefined : () => null}
        onClick={
          onClick
            ? (e) => {
                e.stopPropagation()
                onClick()
              }
            : undefined
        }
      >
        {children}
      </Text>
    </Billboard>
  )
}
