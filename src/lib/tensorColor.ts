/** Kolor komórki tablicy: czerwień dla plusa, błękit dla minusa, nasycenie ze znormalizowanej wartości. */
export function tensorCellRgb(normalized: number): [number, number, number] {
  const mag = Math.max(0, Math.min(1, Math.abs(normalized)))
  const rest = 0.14 * (1 - mag)
  if (normalized > 1e-8) return [0.25 + 0.75 * mag, rest, rest * 0.65]
  if (normalized < -1e-8) return [rest * 0.65, rest, 0.32 + 0.68 * mag]
  return [0.13, 0.15, 0.2]
}
