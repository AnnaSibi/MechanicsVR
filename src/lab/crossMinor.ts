import type { Vec3 } from '../lib/vec'

export type CrossAxis = 'x' | 'y' | 'z'

/** Kolumny minora w cyklu x→y→z→x. Przed wyznacznikiem zawsze stoi plus. */
export const CROSS_MINORS: Record<
  CrossAxis,
  { columns: [0 | 1 | 2, 0 | 1 | 2]; sign: 1; headers: [string, string]; title: string }
> = {
  x: { columns: [1, 2], sign: 1, headers: ['Y', 'Z'], title: 'minor YZ' },
  y: { columns: [2, 0], sign: 1, headers: ['Z', 'X'], title: 'minor ZX' },
  z: { columns: [0, 1], sign: 1, headers: ['X', 'Y'], title: 'minor XY' },
}

/** Wyznacznik minora: pierwsza kolumna razy druga, minus odwrotna przekątna. */
export function minorDeterminant(axis: CrossAxis, a: Vec3, b: Vec3): number {
  const [p, q] = CROSS_MINORS[axis].columns
  return a[p] * b[q] - a[q] * b[p]
}

/** Składowa a×b. Znak przed wyznacznikiem jest plus, więc wynik równa się det. */
export function crossComponent(axis: CrossAxis, a: Vec3, b: Vec3): number {
  return CROSS_MINORS[axis].sign * minorDeterminant(axis, a, b)
}

/** Kolumny macierzy 3×3 podświetlane przy danym minorze ściany. */
export function highlightColumns(highlight: 'yz' | 'xz' | 'xy'): [number, number] {
  if (highlight === 'yz') return CROSS_MINORS.x.columns
  if (highlight === 'xz') return CROSS_MINORS.y.columns
  return CROSS_MINORS.z.columns
}
