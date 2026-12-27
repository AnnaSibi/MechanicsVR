// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { BODY_FORCES, FORCE_CATEGORIES } from './dynamicsCatalog'

export const FORCE_COUNT_FIELDS = [
  { key: 'threads', label: 'Liczba naciągów nici S' },
  { key: 'axleReactions', label: 'Liczba składowych reakcji osi (Rx, Ry)' },
  { key: 'normals', label: 'Liczba sił normalnych N' },
  { key: 'friction', label: 'Liczba sił tarcia T' },
] as const

export type ForceCountKey = (typeof FORCE_COUNT_FIELDS)[number]['key']

export type ForceCountGuess = Record<ForceCountKey, number | null>

export type ForceCountCheck = {
  ok: boolean
  matches: Record<ForceCountKey, boolean>
  message: string
}

export const EMPTY_FORCE_COUNTS: ForceCountGuess = {
  threads: null,
  axleReactions: null,
  normals: null,
  friction: null,
}

export function forceInstanceId(body: number, force: string): string {
  return `f-${body}-${force}`
}

export function parseForceInstanceId(id: string): { body: number; force: string } | null {
  const match = /^f-(\d+)-(.+)$/.exec(id)
  if (!match) return null
  return { body: Number(match[1]), force: match[2] }
}

export const SYSTEM_FORCE_IDS: string[] = ([1, 2, 3, 4, 5, 6, 7, 8, 9] as const).flatMap((body) =>
  (BODY_FORCES[body] ?? []).map((force) => forceInstanceId(body, force)),
)

export const SYSTEM_FORCE_COUNT = SYSTEM_FORCE_IDS.length

export function forcesOnBody(body: number): string[] {
  return [...(BODY_FORCES[body] ?? [])]
}

export function isForceOnBody(body: number, force: string): boolean {
  return (BODY_FORCES[body] ?? []).includes(force)
}

const DISTRACTORS: Record<number, string[]> = {
  1: ['G2', 'N2', 'T2', 'S2', 'R3x'],
  2: ['G1', 'N1', 'T1', 'S3', 'R3y'],
  3: ['S1', 'S4', 'R4x', 'N1', 'T2'],
  4: ['S2', 'S6', 'R3x', 'N2', 'G5'],
  5: ['S3', 'S5', 'G4', 'R4y', 'N1'],
  6: ['S4', 'S7', 'R4x', 'G5', 'T1'],
  7: ['S5', 'S9', 'R6y', 'G8', 'N2'],
  8: ['S6', 'S8', 'G7', 'R7x', 'T2'],
  9: ['S7', 'G8', 'R7y', 'N1', 'T1'],
}

function shuffleLabels(items: string[], seed: number): string[] {
  const out = [...items]
  let state = seed >>> 0
  for (let i = out.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const j = state % (i + 1)
    const tmp = out[i]
    out[i] = out[j]
    out[j] = tmp
  }
  return out
}

export function paletteForBody(body: number): string[] {
  const correct = forcesOnBody(body)
  const extra = (DISTRACTORS[body] ?? []).filter((force) => !correct.includes(force))
  return shuffleLabels([...correct, ...extra], body * 19 + 7)
}

export function identifiedOnBody(identified: Record<string, boolean>, body: number): string[] {
  return forcesOnBody(body).filter((force) => identified[forceInstanceId(body, force)])
}

export function bodyForcesComplete(identified: Record<string, boolean>, body: number): boolean {
  return forcesOnBody(body).every((force) => identified[forceInstanceId(body, force)])
}

export function identifiedForceCount(identified: Record<string, boolean>): number {
  return SYSTEM_FORCE_IDS.filter((id) => identified[id]).length
}

export function allForcesIdentified(identified: Record<string, boolean>): boolean {
  return identifiedForceCount(identified) === SYSTEM_FORCE_COUNT
}

export function checkForceCounts(guess: ForceCountGuess): ForceCountCheck {
  const matches = {
    threads: guess.threads === FORCE_CATEGORIES.threads,
    axleReactions: guess.axleReactions === FORCE_CATEGORIES.axleReactions,
    normals: guess.normals === FORCE_CATEGORIES.normals,
    friction: guess.friction === FORCE_CATEGORIES.friction,
  }
  const missing = FORCE_COUNT_FIELDS.filter((field) => guess[field.key] == null)
  if (missing.length) {
    return {
      ok: false,
      matches: { threads: false, axleReactions: false, normals: false, friction: false },
      message: 'Uzupełnij wszystkie cztery liczby, potem naciśnij Sprawdź.',
    }
  }
  const shortLabel: Record<ForceCountKey, string> = {
    threads: 'Nici S',
    axleReactions: 'Reakcje osi',
    normals: 'Siły normalne N',
    friction: 'Tarcia T',
  }
  const lines = FORCE_COUNT_FIELDS.map((field) =>
    matches[field.key] ? `${shortLabel[field.key]}: zgadza się.` : `${shortLabel[field.key]}: popraw tę liczbę.`,
  )
  const ok = FORCE_COUNT_FIELDS.every((field) => matches[field.key])
  return {
    ok,
    matches,
    message: ok ? 'Wszystkie liczby się zgadzają. Możesz wskazywać siły w układzie.' : lines.join(' '),
  }
}

export function fbdBoardVisible(opts: {
  stage: number
  mode: string
  missingVector?: string
  isolate: number | null
}): boolean {
  if (opts.isolate == null) return false
  if (opts.missingVector) return true
  if (opts.stage === 6 || opts.stage === 7) return false
  if (opts.stage >= 4) return true
  if (opts.mode === 'summary' || opts.mode === 'lab') return true
  return false
}
