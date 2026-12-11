import { Text } from '@react-three/drei'
import { FONT } from './font'
import { layoutSubscripts, splitSubscripts } from './subIndex'

function measure(text: string, fontSize: number): number {
  return splitSubscripts(text).reduce(
    (sum, run) => sum + run.text.length * fontSize * (run.sub ? 0.42 : 0.55),
    0,
  )
}

/** Napis 3D, w którym `_x`, `_y` i `_z` są indeksem dolnym, nie podkreśleniem. */
export function AxisGlyphs({
  text,
  fontSize,
  color,
  position = [0, 0, 0],
  maxWidth,
  anchorX = 'center',
  anchorY = 'middle',
  outlineWidth,
  outlineColor = '#07090f',
  depthTest = true,
}: {
  text: string
  fontSize: number
  color: string
  position?: [number, number, number]
  maxWidth?: number
  anchorX?: 'left' | 'center' | 'right'
  anchorY?: 'top' | 'middle' | 'bottom'
  outlineWidth?: number
  outlineColor?: string
  depthTest?: boolean
}) {
  const lineGap = fontSize * 1.28
  const limit = maxWidth ?? Number.POSITIVE_INFINITY
  const lines: string[] = []
  let buf = ''
  let width = 0
  for (const word of text.split(/(\s+)/)) {
    const wordWidth = measure(word, fontSize)
    if (buf.trim() && width + wordWidth > limit) {
      lines.push(buf.replace(/\s+$/, ''))
      const trimmed = word.replace(/^\s+/, '')
      buf = trimmed
      width = measure(trimmed, fontSize)
    } else {
      buf += word
      width += wordWidth
    }
  }
  if (buf.trim()) lines.push(buf.replace(/\s+$/, ''))
  if (!lines.length) lines.push(text)

  const blockH = lines.length * lineGap
  const y0 = anchorY === 'top' ? -lineGap / 2 : anchorY === 'bottom' ? blockH - lineGap / 2 : blockH / 2 - lineGap / 2

  return (
    <group position={position} raycast={() => null}>
      {lines.map((line, lineIndex) => {
        const runs = layoutSubscripts(line, fontSize)
        const shift = anchorX === 'left' ? measure(line, fontSize) / 2 : anchorX === 'right' ? -measure(line, fontSize) / 2 : 0
        return (
          <group key={`${lineIndex}-${line}`} position={[shift, y0 - lineIndex * lineGap, 0]}>
            {runs.map((run, index) => (
              <Text
                key={`${run.text}-${index}`}
                position={[run.center, run.sub ? -fontSize * 0.28 : 0, 0]}
                font={FONT}
                fontSize={run.size}
                color={color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={outlineWidth ?? run.size * 0.07}
                outlineColor={outlineColor}
                material-depthTest={depthTest}
                renderOrder={depthTest ? 0 : 8}
              >
                {run.text}
              </Text>
            ))}
          </group>
        )
      })}
    </group>
  )
}
