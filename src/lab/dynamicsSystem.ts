// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

/** Układ 10 brył, 35 niewiadomych. Kąt α w radianach, f w metrach, masy w kg. */
export type DynamicsParams = {
  f: number
  mu: number
  alpha: number
  m1: number
  m2: number
  r2: number
  m3: number
  M3: number
  r3: number
  R3: number
  m4: number
  M4: number
  r4: number
  R4: number
  m5: number
  m6: number
  M6: number
  r6: number
  R6: number
  m7: number
  M7: number
  r7: number
  R7: number
  m8: number
  M8: number
  r8: number
  R8: number
  m9: number
  m10: number
  r10: number
}

export const UNKNOWN_NAMES = [
  'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11',
  'R3x', 'R3y', 'R4x', 'R4y', 'R6x', 'R6y', 'R8x', 'R8y',
  'N1', 'N2', 'T1', 'T2',
  'a1', 'a5', 'a7', 'a9', 'a10',
  'e2', 'e3', 'e4', 'e6', 'e7', 'e8', 'e10',
] as const

export type UnknownName = (typeof UNKNOWN_NAMES)[number]

export type DynamicsSolution = Record<UnknownName, number>

/**
 * Dane, przy których wszystkie nici są napięte, walec toczy się bez poślizgu,
 * a mechanizm rusza: a1 > 0 w dół równi.
 */
export const DEFAULT_DYNAMICS_PARAMS: DynamicsParams = {
  f: 0.002,
  mu: 0.5,
  alpha: (40 * Math.PI) / 180,
  m1: 1.2,
  m2: 0.8,
  r2: 0.15,
  m3: 0.6,
  M3: 1.2,
  r3: 0.1,
  R3: 0.24,
  m4: 0.6,
  M4: 1.2,
  r4: 0.1,
  R4: 0.24,
  m5: 3,
  m6: 0.6,
  M6: 1.2,
  r6: 0.1,
  R6: 0.24,
  m7: 0.5,
  M7: 1.1,
  r7: 0.11,
  R7: 0.26,
  m8: 0.6,
  M8: 1.2,
  r8: 0.1,
  R8: 0.24,
  m9: 0.4,
  m10: 12,
  r10: 0.1,
}

export const G = 9.81

const INDEX = Object.fromEntries(UNKNOWN_NAMES.map((name, i) => [name, i])) as Record<UnknownName, number>

export function pulleyInertia(m: number, r: number, M: number, R: number): number {
  return 0.5 * (m * r * r + M * R * R)
}

function zeros(n: number): number[][] {
  return Array.from({ length: n }, () => Array<number>(n).fill(0))
}

/** Eliminacja Gaussa z częściowym wyborem elementu głównego. */
export function solveLinearSystem(A: number[][], b: number[]): number[] {
  const n = b.length
  const M = A.map((row, i) => [...row, b[i]])
  for (let col = 0; col < n; col += 1) {
    let pivot = col
    for (let row = col + 1; row < n; row += 1) {
      if (Math.abs(M[row][col]) > Math.abs(M[pivot][col])) pivot = row
    }
    if (Math.abs(M[pivot][col]) < 1e-12) throw new Error('Macierz układu jest osobliwa')
    if (pivot !== col) {
      const swap = M[col]
      M[col] = M[pivot]
      M[pivot] = swap
    }
    const diag = M[col][col]
    for (let row = col + 1; row < n; row += 1) {
      const factor = M[row][col] / diag
      for (let k = col; k <= n; k += 1) M[row][k] -= factor * M[col][k]
    }
  }
  const x = Array<number>(n).fill(0)
  for (let row = n - 1; row >= 0; row -= 1) {
    let sum = M[row][n]
    for (let col = row + 1; col < n; col += 1) sum -= M[row][col] * x[col]
    x[row] = sum / M[row][row]
  }
  return x
}

type Coeffs = Partial<Record<UnknownName, number>>

/**
 * 35 równań. Znaki zgodne z rysunkami swobodnymi PDF, z korektami:
 * a7 > 0 w dół (strzałka i więzy 11.1.24), moment koła 6, więzy 11.1.28–11.1.29 i 11.1.31.
 * Dodatni obrót ε2…ε8 jest zgodny z ruchem wskazówek, jak na rysunkach.
 * ε10 > 0, gdy a10 = ε10 r10 i a10 > 0 w dół.
 */
export function assembleDynamics(p: DynamicsParams, frictionSign: 1 | -1 = 1): { A: number[][]; b: number[] } {
  const A = zeros(35)
  const b = Array<number>(35).fill(0)
  const row = (i: number, coeffs: Coeffs, rhs: number) => {
    for (const [name, value] of Object.entries(coeffs) as [UnknownName, number][]) {
      A[i][INDEX[name]] = value
    }
    b[i] = rhs
  }
  const {
    f, mu, alpha, m1, m2, r2, m3, M3, r3, R3, m4, M4, r4, R4, m5,
    m6, M6, r6, R6, m7, M7, r7, R7, m8, M8, r8, R8, m9, m10, r10,
  } = p
  const I2 = 0.5 * m2 * r2 * r2
  const I3 = pulleyInertia(m3, r3, M3, R3)
  const I4 = pulleyInertia(m4, r4, M4, R4)
  const I6 = pulleyInertia(m6, r6, M6, R6)
  const I7 = pulleyInertia(m7, r7, M7, R7)
  const I8 = pulleyInertia(m8, r8, M8, R8)
  const I10 = 0.5 * m10 * r10 * r10
  const s = Math.sin(alpha)
  const c = Math.cos(alpha)

  row(0, { T1: -frictionSign, S1: -1, a1: -m1 }, -m1 * G * s)
  row(1, { N1: -1 }, -m1 * G * c)
  row(2, { T1: 1, N1: -mu * frictionSign }, 0)

  row(3, { S1: 1, S2: -1, T2: -1, a1: -m2 }, -m2 * G * s)
  row(4, { N2: -1 }, -m2 * G * c)
  row(5, { N2: f, S2: r2, T2: -r2, e2: I2 }, 0)
  row(6, { a1: 1, e2: -r2 }, 0)

  row(7, { S2: c, R3x: 1 }, 0)
  row(8, { S2: -s, S3: -1, R3y: 1 }, (m3 + M3) * G)
  row(9, { S2: -R3, S3: -r3, e3: I3 }, 0)
  row(10, { e2: 2 * r2, e3: -R3 }, 0)

  row(11, { R4x: 1 }, 0)
  row(12, { S3: 1, S4: -1, S5: 1, R4y: 1 }, (m4 + M4) * G)
  row(13, { S3: R4, S4: r4, S5: -R4, e4: I4 }, 0)
  row(14, { e3: r3, e4: -R4 }, 0)

  row(15, { S4: 1, a5: -m5 }, m5 * G)
  row(16, { a5: 1, e4: -r4 }, 0)

  row(17, { R6x: 1 }, 0)
  row(18, { S5: -1, S6: -1, R6y: 1 }, (m6 + M6) * G)
  // Poprawione (11.1.20): przy ε6 zgodnym z ruchem wskazówek S5 daje moment dodatni.
  row(19, { S5: R6, S6: -r6, e6: -I6 }, 0)
  row(20, { e4: R4, e6: R6 }, 0)

  // a7 > 0 w dół, oś y w górę: prawa strona −(m7+M7) a7.
  row(21, { S6: 1, S7: -1, S8: -1, a7: m7 + M7 }, (m7 + M7) * G)
  row(22, { S6: r7, S8: r7, S7: -R7, e7: -I7 }, 0)
  row(23, { a7: 1, e7: -r7, e6: r6 }, 0)

  row(24, { R8x: 1 }, 0)
  row(25, { S7: 1, S8: 1, S9: -1, S10: -1, R8y: 1 }, (m8 + M8) * G)
  row(26, { S7: R8, S8: -R8, S9: r8, S10: -r8, e8: I8 }, 0)
  // Poprawione więzy nici S8 i S7 przy a7 w dół i ε8 zgodnym z ruchem wskazówek.
  row(27, { e8: R8, a7: 1, e7: r7 }, 0)
  row(28, { e8: R8, e7: R7, a7: -1 }, 0)

  row(29, { S9: 1, a9: -m9 }, m9 * G)
  row(30, { a9: 1, e8: -r8 }, 0)

  row(31, { S10: 1, S11: 1, a10: m10 }, m10 * G)
  row(32, { S11: r10, S10: -r10, e10: -I10 }, 0)
  row(33, { a10: 1, e10: -r10 }, 0)
  row(34, { e10: 2 * r10, e8: -r8 }, 0)

  return { A, b }
}

export function solutionFromVector(x: number[]): DynamicsSolution {
  const out = {} as DynamicsSolution
  UNKNOWN_NAMES.forEach((name, i) => {
    out[name] = x[i]
  })
  return out
}

export function kinematicResiduals(p: DynamicsParams, q: DynamicsSolution): Record<string, number> {
  return {
    roll2: q.a1 - q.e2 * p.r2,
    thread2: 2 * q.e2 * p.r2 - q.e3 * p.R3,
    stage34: q.e3 * p.r3 - q.e4 * p.R4,
    mass5: q.a5 - q.e4 * p.r4,
    stage46: q.e4 * p.R4 + q.e6 * p.R6,
    block7: q.a7 - (q.e7 * p.r7 - q.e6 * p.r6),
    thread8: q.e8 * p.R8 + q.a7 + q.e7 * p.r7,
    thread7: q.e8 * p.R8 + q.e7 * p.R7 - q.a7,
    mass9: q.a9 - q.e8 * p.r8,
    yoyo: q.a10 - q.e10 * p.r10,
    thread10: 2 * q.e10 * p.r10 - q.e8 * p.r8,
  }
}

/** Bilans mocy od spoczynku po czasie 1 s: v = a, ω = ε. */
export function powerBalance(p: DynamicsParams, q: DynamicsSolution): { external: number; kineticRate: number; gap: number } {
  const s = Math.sin(p.alpha)
  const external =
    p.m1 * G * s * q.a1 +
    p.m2 * G * s * q.a1 -
    p.m5 * G * q.a5 +
    (p.m7 + p.M7) * G * q.a7 -
    p.m9 * G * q.a9 +
    p.m10 * G * q.a10 -
    q.T1 * q.a1 -
    q.N2 * p.f * q.e2
  const I2 = 0.5 * p.m2 * p.r2 * p.r2
  const kineticRate =
    p.m1 * q.a1 * q.a1 +
    p.m2 * q.a1 * q.a1 +
    I2 * q.e2 * q.e2 +
    pulleyInertia(p.m3, p.r3, p.M3, p.R3) * q.e3 * q.e3 +
    pulleyInertia(p.m4, p.r4, p.M4, p.R4) * q.e4 * q.e4 +
    p.m5 * q.a5 * q.a5 +
    pulleyInertia(p.m6, p.r6, p.M6, p.R6) * q.e6 * q.e6 +
    (p.m7 + p.M7) * q.a7 * q.a7 +
    pulleyInertia(p.m7, p.r7, p.M7, p.R7) * q.e7 * q.e7 +
    pulleyInertia(p.m8, p.r8, p.M8, p.R8) * q.e8 * q.e8 +
    p.m9 * q.a9 * q.a9 +
    p.m10 * q.a10 * q.a10 +
    0.5 * p.m10 * p.r10 * p.r10 * q.e10 * q.e10
  return { external, kineticRate, gap: external - kineticRate }
}

export type DynamicsStatus = 'moving' | 'slack' | 'slip' | 'locked'

export type DynamicsResult = {
  params: DynamicsParams
  solution: DynamicsSolution
  status: DynamicsStatus
  slackThreads: number[]
  matrix: number[][]
  rhs: number[]
  powerGap: number
}

function maxAbsAcceleration(q: DynamicsSolution): number {
  return Math.max(Math.abs(q.a1), Math.abs(q.a5), Math.abs(q.a7), Math.abs(q.a9), Math.abs(q.a10))
}

function classify(p: DynamicsParams, q: DynamicsSolution): { status: DynamicsStatus; slackThreads: number[] } {
  const slackThreads = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((k) => q[`S${k}` as UnknownName] <= 1e-8)
  if (slackThreads.length) return { status: 'slack', slackThreads }
  if (Math.abs(q.T2) > p.mu * q.N2 + 1e-6) return { status: 'slip', slackThreads }
  if (maxAbsAcceleration(q) < 1e-3) return { status: 'locked', slackThreads }
  return { status: 'moving', slackThreads }
}

export function solveDynamics(params: DynamicsParams = DEFAULT_DYNAMICS_PARAMS): DynamicsResult {
  const attempt = (frictionSign: 1 | -1) => {
    const { A, b } = assembleDynamics(params, frictionSign)
    const solution = solutionFromVector(solveLinearSystem(A, b))
    return { A, b, solution }
  }
  let frictionSign: 1 | -1 = 1
  let solved = attempt(1)
  if (solved.solution.a1 < -1e-6) {
    frictionSign = -1
    solved = attempt(-1)
  }
  const { status, slackThreads } = classify(params, solved.solution)
  const power = powerBalance(params, solved.solution)
  return {
    params,
    solution: solved.solution,
    status: frictionSign === -1 && status === 'moving' && solved.solution.a1 > 1e-6 ? 'locked' : status,
    slackThreads,
    matrix: solved.A,
    rhs: solved.b,
    powerGap: power.gap,
  }
}

export function mostLoadedThread(q: DynamicsSolution): number {
  let best = 1
  for (let k = 2; k <= 11; k += 1) {
    if (q[`S${k}` as UnknownName] > q[`S${best}` as UnknownName]) best = k
  }
  return best
}

export const ELEMENT_EQUATIONS: Record<number, string[]> = {
  1: ['m1 g sin α − T1 − S1 = m1 a1', 'N1 = m1 g cos α', 'T1 = μ N1'],
  2: ['S1 − S2 + m2 g sin α − T2 = m2 a1', 'N2 = m2 g cos α', 'N2 f + S2 r2 − T2 r2 = −½ m2 r2² ε2', 'a1 = ε2 r2'],
  3: ['S2 cos α + R3x = 0', '−S2 sin α − S3 + R3y − (m3+M3) g = 0', 'S2 R3 + S3 r3 = I3 ε3', '2 ε2 r2 = ε3 R3'],
  4: ['R4x = 0', 'S3 − S4 + S5 + R4y − (m4+M4) g = 0', 'S3 R4 + S4 r4 − S5 R4 = −I4 ε4', 'ε3 r3 = ε4 R4'],
  5: ['S4 − m5 g = m5 a5', 'a5 = ε4 r4'],
  6: ['R6x = 0', '−S5 − S6 + R6y − (m6+M6) g = 0', 'S5 R6 − S6 r6 = I6 ε6', 'ε4 R4 = −ε6 R6'],
  7: ['S6 − S7 − S8 − (m7+M7) g = −(m7+M7) a7', 'S6 r7 + S8 r7 − S7 R7 = I7 ε7', 'a7 = ε7 r7 − ε6 r6'],
  8: ['R8x = 0', 'S7 + S8 − S9 − S10 + R8y − (m8+M8) g = 0', 'S7 R8 − S8 R8 + S9 r8 − S10 r8 = −I8 ε8', 'ε8 R8 = −a7 − ε7 r7', 'ε8 R8 = a7 − ε7 R7'],
  9: ['S9 − m9 g = m9 a9', 'a9 = ε8 r8'],
  10: ['S10 + S11 − m10 g = −m10 a10', 'S11 r10 − S10 r10 = ½ m10 r10² ε10', 'a10 = ε10 r10', '2 ε10 r10 = ε8 r8'],
}
