/**
 * Kolor komórki tablicy: czerwień dla plusa, błękit dla minusa.
 * `peak` to największe |Aij| / ‖A‖F na tej tablicy. Najgłośniejsza komórka
 * dostaje pełne nasycenie, a cichsze schodzą stromo do ciemnego tła.
 */
export function tensorCellRgb(normalized: number, peak = 1): [number, number, number] {
  const scale = peak > 1e-8 ? peak : 1
  const mag = Math.max(0, Math.min(1, Math.abs(normalized) / scale))
  const shaped = mag ** 1.65
  const rest = 0.07 * (1 - shaped)
  if (normalized > 1e-8) return [0.08 + 0.92 * shaped, rest, rest * 0.45]
  if (normalized < -1e-8) return [rest * 0.4, rest * 0.55, 0.1 + 0.9 * shaped]
  return [0.1, 0.12, 0.16]
}
