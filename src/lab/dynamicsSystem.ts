// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

/** Układ 9 brył, 31 niewiadomych. Kąt α w radianach, f w metrach, masy w kg. */
export type DynamicsParams = {
  f: number
  mu: number
  mus: number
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
  m9: number
  r9: number
}

export const UNKNOWN_NAMES = [
  'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9',
  'R3x', 'R3y', 'R4x', 'R4y', 'R6x', 'R6y', 'R7x', 'R7y',
  'N1', 'N2', 'T1', 'T2',
  'a1', 'a5', 'a8', 'a9',
  'e2', 'e3', 'e4', 'e6', 'e7', 'e9',
] as const

export type UnknownName = (typeof UNKNOWN_NAMES)[number]

export type DynamicsSolution = Record<UnknownName, number>

/**
 * Dane, przy których wszystkie nici są napięte, walec toczy się bez poślizgu,
 * a mechanizm rusza: a1 > 0 w dół równi.
 */
export const DEFAULT_DYNAMICS_PARAMS: DynamicsParams = {
  f: 0.002,
  mu: 0.35,
  mus: 0.55,
  alpha: (40 * Math.PI) / 180,
  m1: 1.5,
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
  m5: 0.8,
  m6: 0.6,
  M6: 1.2,
  r6: 0.1,
  R6: 0.24,
  m7: 0.6,
  M7: 1.2,
  r7: 0.1,
  R7: 0.24,
  m8: 0.4,
  m9: 10,
  r9: 0.12,
}

export const DEFAULT_PARAMS = DEFAULT_DYNAMICS_PARAMS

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
 * 31 równań. Dodatni obrót ε2…ε7 i ε9 jest zgodny z ruchem wskazówek.
 * a1 > 0 w dół równi, a5 i a8 > 0 w górę, a9 > 0 w dół.
 */
export function assembleDynamics(p: DynamicsParams, frictionSign: 1 | -1 = 1, rollSign: 1 | -1 = 1): { A: number[][]; b: number[] } {
  const A = zeros(31)
  const b = Array<number>(31).fill(0)
  const row = (i: number, coeffs: Coeffs, rhs: number) => {
    for (const [name, value] of Object.entries(coeffs) as [UnknownName, number][]) {
      A[i][INDEX[name]] = value
    }
    b[i] = rhs
  }
  const {
    f, mu, alpha, m1, m2, r2, m3, M3, r3, R3, m4, M4, r4, R4, m5,
    m6, M6, r6, R6, m7, M7, r7, R7, m8, m9, r9,
  } = p
  const I2 = 0.5 * m2 * r2 * r2
  const I3 = pulleyInertia(m3, r3, M3, R3)
  const I4 = pulleyInertia(m4, r4, M4, R4)
  const I6 = pulleyInertia(m6, r6, M6, R6)
  const I7 = pulleyInertia(m7, r7, M7, R7)
  const I9 = 0.5 * m9 * r9 * r9
  const s = Math.sin(alpha)
  const c = Math.cos(alpha)

  row(0, { T1: -frictionSign, S1: -1, a1: -m1 }, -m1 * G * s)
  row(1, { N1: -1 }, -m1 * G * c)
  row(2, { T1: 1, N1: -mu * frictionSign }, 0)

  row(3, { S1: 1, S2: -1, T2: -1, a1: -m2 }, -m2 * G * s)
  row(4, { N2: -1 }, -m2 * G * c)
  // Opór toczenia: N2 przesunięte o ramię f daje moment −f N2 przeciwny do ε2.
  row(5, { N2: f * rollSign, S2: r2, T2: -r2, e2: I2 }, 0)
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
  row(19, { S5: R6, S6: -r6, e6: -I6 }, 0)
  row(20, { e4: R4, e6: R6 }, 0)

  row(21, { R7x: 1 }, 0)
  row(22, { S6: 1, S7: -1, S8: -1, R7y: 1 }, (m7 + M7) * G)
  // Moment zgodny z ruchem wskazówek: S6 i S7 przeciwdziałają dodatniemu ε7, S8 go napędza.
  row(23, { S6: -R7, S7: -r7, S8: r7, e7: -I7 }, 0)
  row(24, { e6: r6, e7: R7 }, 0)

  row(25, { S7: 1, a8: -m8 }, m8 * G)
  row(26, { a8: 1, e7: -r7 }, 0)

  row(27, { S8: 1, S9: 1, a9: m9 }, m9 * G)
  row(28, { S9: r9, S8: -r9, e9: -I9 }, 0)
  row(29, { a9: 1, e9: -r9 }, 0)
  row(30, { e9: 2 * r9, e7: -r7 }, 0)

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
    stage67: q.e6 * p.r6 + q.e7 * p.R7,
    mass8: q.a8 - q.e7 * p.r7,
    yoyo: q.a9 - q.e9 * p.r9,
    thread8: 2 * q.e9 * p.r9 - q.e7 * p.r7,
  }
}

/** Bilans mocy od spoczynku po czasie 1 s: v = a, ω = ε. */
export function powerBalance(p: DynamicsParams, q: DynamicsSolution): { external: number; kineticRate: number; gap: number } {
  const s = Math.sin(p.alpha)
  const external =
    p.m1 * G * s * q.a1 +
    p.m2 * G * s * q.a1 -
    p.m5 * G * q.a5 -
    p.m8 * G * q.a8 +
    p.m9 * G * q.a9 -
    q.T1 * q.a1 -
    q.N2 * p.f * Math.abs(q.e2)
  const I2 = 0.5 * p.m2 * p.r2 * p.r2
  const kineticRate =
    p.m1 * q.a1 * q.a1 +
    p.m2 * q.a1 * q.a1 +
    I2 * q.e2 * q.e2 +
    pulleyInertia(p.m3, p.r3, p.M3, p.R3) * q.e3 * q.e3 +
    pulleyInertia(p.m4, p.r4, p.M4, p.R4) * q.e4 * q.e4 +
    p.m5 * q.a5 * q.a5 +
    pulleyInertia(p.m6, p.r6, p.M6, p.R6) * q.e6 * q.e6 +
    pulleyInertia(p.m7, p.r7, p.M7, p.R7) * q.e7 * q.e7 +
    p.m8 * q.a8 * q.a8 +
    p.m9 * q.a9 * q.a9 +
    0.5 * p.m9 * p.r9 * p.r9 * q.e9 * q.e9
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
  return Math.max(Math.abs(q.a1), Math.abs(q.a5), Math.abs(q.a8), Math.abs(q.a9))
}

function classify(p: DynamicsParams, q: DynamicsSolution): { status: DynamicsStatus; slackThreads: number[] } {
  const slackThreads = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((k) => q[`S${k}` as UnknownName] <= 1e-8)
  if (slackThreads.length) return { status: 'slack', slackThreads }
  if (Math.abs(q.T2) > p.mus * q.N2 + 1e-6) return { status: 'slip', slackThreads }
  if (maxAbsAcceleration(q) < 1e-3) return { status: 'locked', slackThreads }
  return { status: 'moving', slackThreads }
}

export function solveDynamicsSystem(params: DynamicsParams = DEFAULT_PARAMS): DynamicsResult {
  return solveDynamics(params)
}

export function solveDynamics(params: DynamicsParams = DEFAULT_DYNAMICS_PARAMS): DynamicsResult {
  const attempt = (frictionSign: 1 | -1, rollSign: 1 | -1) => {
    const { A, b } = assembleDynamics(params, frictionSign, rollSign)
    const solution = solutionFromVector(solveLinearSystem(A, b))
    return { A, b, solution }
  }
  let frictionSign: 1 | -1 = 1
  let rollSign: 1 | -1 = 1
  let solved = attempt(1, 1)
  if (solved.solution.a1 < -1e-6) {
    frictionSign = -1
    solved = attempt(-1, 1)
  }
  if (solved.solution.e2 < -1e-6) {
    rollSign = -1
    solved = attempt(frictionSign, rollSign)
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
  for (let k = 2; k <= 9; k += 1) {
    if (q[`S${k}` as UnknownName] > q[`S${best}` as UnknownName]) best = k
  }
  return best
}

export const ELEMENT_EQUATIONS: Record<number, string[]> = {
  1: ['m1 g sin α − T1 − S1 = m1 a1', 'N1 = m1 g cos α', 'T1 = μ1 N1'],
  2: ['S1 − S2 + m2 g sin α − T2 = m2 a1', 'N2 = m2 g cos α', '−f N2 − S2 r2 + T2 r2 = ½ m2 r2² ε2', 'a1 = ε2 r2'],
  3: ['S2 cos α + R3x = 0', '−S2 sin α − S3 + R3y − (m3+M3) g = 0', 'S2 R3 + S3 r3 = I3 ε3', '2 ε2 r2 = ε3 R3'],
  4: ['R4x = 0', 'S3 − S4 + S5 + R4y − (m4+M4) g = 0', 'S3 R4 + S4 r4 − S5 R4 = −I4 ε4', 'ε3 r3 = ε4 R4'],
  5: ['S4 − m5 g = m5 a5', 'a5 = ε4 r4'],
  6: ['R6x = 0', '−S5 − S6 + R6y − (m6+M6) g = 0', 'S5 R6 − S6 r6 = I6 ε6', 'ε4 R4 = −ε6 R6'],
  7: ['R7x = 0', 'S6 − S7 − S8 + R7y − (m7+M7) g = 0', '−S6 R7 − S7 r7 + S8 r7 = I7 ε7', 'ε6 r6 = −ε7 R7'],
  8: ['S7 − m8 g = m8 a8', 'a8 = ε7 r7'],
  9: ['S8 + S9 − m9 g = −m9 a9', 'S9 r9 − S8 r9 = ½ m9 r9² ε9', 'a9 = ε9 r9', '2 ε9 r9 = ε7 r7'],
}

export const FORCE_EQUATION_COUNTS: Record<number, number> = {
  1: 2,
  2: 3,
  3: 3,
  4: 3,
  5: 1,
  6: 3,
  7: 3,
  8: 1,
  9: 2,
}

export const FORCE_EQUATION_TOTAL = 21
export const FRICTION_EQUATION_TOTAL = 1
export const CONSTRAINT_EQUATION_TOTAL = 9
export const UNKNOWN_TOTAL = 31
export const BODY_COUNT = 9
export const THREAD_COUNT = 9
