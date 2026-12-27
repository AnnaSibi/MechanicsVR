// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

export const BODY_FORCES: Record<number, string[]> = {
  1: ['G1', 'N1', 'T1', 'S1'],
  2: ['G2', 'N2', 'T2', 'S1', 'S2'],
  3: ['G3', 'R3x', 'R3y', 'S2', 'S3'],
  4: ['G4', 'R4x', 'R4y', 'S3', 'S4', 'S5'],
  5: ['G5', 'S4'],
  6: ['G6', 'R6x', 'R6y', 'S5', 'S6'],
  7: ['G7', 'R7x', 'R7y', 'S6', 'S7', 'S8'],
  8: ['G8', 'S7'],
  9: ['G9', 'S8', 'S9'],
}

export const BODY_ACCELERATIONS: Record<number, string[]> = {
  1: ['a1'],
  2: ['a1', 'e2'],
  3: ['e3'],
  4: ['e4'],
  5: ['a5'],
  6: ['e6'],
  7: ['e7'],
  8: ['a8'],
  9: ['a9', 'e9'],
}

export const LINEAR_ACCELERATIONS = ['a1', 'a5', 'a8', 'a9'] as const
export const ANGULAR_ACCELERATIONS = ['e2', 'e3', 'e4', 'e6', 'e7', 'e9'] as const

export type ConstraintPair = {
  a: number
  b: number | 'ceiling'
  thread?: number
  label: string
}

export const CONSTRAINT_PAIRS: ConstraintPair[] = [
  { a: 1, b: 2, thread: 1, label: 'klocek 1 i walec 2' },
  { a: 2, b: 3, thread: 2, label: 'walec 2 i koło 3 · nić S2' },
  { a: 3, b: 4, thread: 3, label: 'koła 3 i 4 · nić S3' },
  { a: 4, b: 5, thread: 4, label: 'koło 4 i klocek 5 · nić S4' },
  { a: 4, b: 6, thread: 5, label: 'koła 4 i 6 · nić S5' },
  { a: 6, b: 7, thread: 6, label: 'koła 6 i 7 · nić S6' },
  { a: 7, b: 8, thread: 7, label: 'koło 7 i klocek 8 · nić S7' },
  { a: 7, b: 9, thread: 8, label: 'koło 7 i jojo 9 · nić S8' },
  { a: 9, b: 'ceiling', thread: 9, label: 'jojo 9 i sufit · nić S9' },
]

export const FORCE_CATEGORIES = {
  threads: 9,
  axleReactions: 8,
  normals: 2,
  friction: 2,
} as const
