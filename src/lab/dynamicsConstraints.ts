// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

export const CONSTRAINT_DISCOVERY_COUNT = 9

export type ConstraintAnchor = number | 'ceiling' | 'ground'

export type ConstraintKind = 'roll' | 'thread' | 'yoyo'

export type DiscoverableConstraint = {
  id: string
  a: ConstraintAnchor
  b: ConstraintAnchor
  alt?: readonly (readonly [ConstraintAnchor, ConstraintAnchor])[]
  kind: ConstraintKind
  thread?: number
  pair: [number, number | 'ceiling' | 'ground']
  label: string
}

export const CONSTRAINT_KIND_OPTIONS: { id: ConstraintKind; label: string }[] = [
  { id: 'roll', label: 'Toczenie bez poślizgu' },
  { id: 'thread', label: 'Wspólna nić (prędkość liniowa)' },
  { id: 'yoyo', label: 'Jojo na nieruchomej nici' },
]

export const DISCOVERABLE_CONSTRAINTS: DiscoverableConstraint[] = [
  {
    id: 'c-roll-2',
    a: 1,
    b: 2,
    alt: [[2, 'ground']],
    kind: 'roll',
    thread: 1,
    pair: [1, 2],
    label: 'toczenie walca 2',
  },
  { id: 'c-s2', a: 2, b: 3, kind: 'thread', thread: 2, pair: [2, 3], label: 'nić S2' },
  { id: 'c-s3', a: 3, b: 4, kind: 'thread', thread: 3, pair: [3, 4], label: 'nić S3' },
  { id: 'c-s4', a: 4, b: 5, kind: 'thread', thread: 4, pair: [4, 5], label: 'nić S4' },
  { id: 'c-s5', a: 4, b: 6, kind: 'thread', thread: 5, pair: [4, 6], label: 'nić S5' },
  { id: 'c-s6', a: 6, b: 7, kind: 'thread', thread: 6, pair: [6, 7], label: 'nić S6' },
  { id: 'c-s7', a: 7, b: 8, kind: 'thread', thread: 7, pair: [7, 8], label: 'nić S7' },
  { id: 'c-s8', a: 7, b: 9, kind: 'thread', thread: 8, pair: [7, 9], label: 'nić S8' },
  {
    id: 'c-yoyo-9',
    a: 9,
    b: 'ceiling',
    kind: 'yoyo',
    thread: 9,
    pair: [9, 'ceiling'],
    label: 'jojo 9 i sufit',
  },
]

export type ConstraintCheck = {
  ok: boolean
  constraint: DiscoverableConstraint | null
  message: string
}

export type ConstraintCountCheck = {
  ok: boolean
  message: string
}

function sameAnchor(a: ConstraintAnchor, b: ConstraintAnchor): boolean {
  return a === b
}

function pairMatches(
  picks: readonly ConstraintAnchor[],
  a: ConstraintAnchor,
  b: ConstraintAnchor,
): boolean {
  if (picks.length !== 2) return false
  return (
    (sameAnchor(picks[0], a) && sameAnchor(picks[1], b)) ||
    (sameAnchor(picks[0], b) && sameAnchor(picks[1], a))
  )
}

export function constraintById(id: string | null | undefined): DiscoverableConstraint | null {
  if (!id) return null
  return DISCOVERABLE_CONSTRAINTS.find((item) => item.id === id) ?? null
}

export function findConstraintForPicks(picks: readonly ConstraintAnchor[]): DiscoverableConstraint | null {
  for (const constraint of DISCOVERABLE_CONSTRAINTS) {
    if (pairMatches(picks, constraint.a, constraint.b)) return constraint
    for (const alt of constraint.alt ?? []) {
      if (pairMatches(picks, alt[0], alt[1])) return constraint
    }
  }
  return null
}

export function discoveredCount(discovered: Record<string, boolean>): number {
  return DISCOVERABLE_CONSTRAINTS.filter((item) => discovered[item.id]).length
}

export function allConstraintsDiscovered(discovered: Record<string, boolean>): boolean {
  return discoveredCount(discovered) === CONSTRAINT_DISCOVERY_COUNT
}

export function pairFromPicks(
  picks: readonly ConstraintAnchor[],
): [number, number | 'ceiling' | 'ground'] | null {
  if (picks.length === 0) return null
  const bodies = picks.filter((item): item is number => typeof item === 'number')
  const special = picks.find((item) => item === 'ceiling' || item === 'ground')
  if (bodies.length === 1 && special) return [bodies[0], special]
  if (bodies.length === 1 && picks.length === 1) return [bodies[0], bodies[0]]
  if (bodies.length >= 2) return [bodies[0], bodies[1]]
  if (bodies.length === 1) return [bodies[0], bodies[0]]
  return null
}

export function checkConstraintGuess(
  picks: readonly ConstraintAnchor[],
  kind: ConstraintKind | null,
  discovered: Record<string, boolean>,
): ConstraintCheck {
  if (picks.length < 2) {
    return {
      ok: false,
      constraint: null,
      message: 'Wskaż dwie części mechanizmu: parę brył albo bryłę z podłożem lub sufitem.',
    }
  }
  if (kind == null) {
    return {
      ok: false,
      constraint: null,
      message: 'Wybierz typ więzu, potem naciśnij Zatwierdź więz.',
    }
  }
  const constraint = findConstraintForPicks(picks)
  if (!constraint) {
    return {
      ok: false,
      constraint: null,
      message:
        'Te części nie są bezpośrednio sprzężone. Szukaj styku toczenia, wspólnej nici albo joja na nici przy suficie.',
    }
  }
  if (discovered[constraint.id]) {
    return {
      ok: false,
      constraint,
      message: 'Ten więz jest już na liście odkrytych. Wskaż inną parę.',
    }
  }
  if (constraint.kind !== kind) {
    return {
      ok: false,
      constraint,
      message:
        'Ten typ nie opisuje sprzężenia wskazanych części. Przyjrzyj się, czy któraś bryła toczy się po podłożu, czy obie łączy ta sama nić, albo czy jojo odwija się z nici przy suficie.',
    }
  }
  return {
    ok: true,
    constraint,
    message: 'Więz odkryty. Para i dwukolorowa nić zostają podświetlone.',
  }
}

export function checkConstraintCount(guess: number | null): ConstraintCountCheck {
  if (guess == null || !Number.isFinite(guess)) {
    return { ok: false, message: 'Wpisz liczbę równań więzów i naciśnij Sprawdź.' }
  }
  if (guess !== CONSTRAINT_DISCOVERY_COUNT) {
    return { ok: false, message: 'Ta liczba się nie zgadza. Policz odkryte sprzężenia jeszcze raz.' }
  }
  return { ok: true, message: 'Liczba równań więzów zgadza się z odkrytymi sprzężeniami.' }
}

export function constraintsReady(discovered: Record<string, boolean>, countOk: boolean): boolean {
  return allConstraintsDiscovered(discovered) && countOk
}

export function anchorLabel(anchor: ConstraintAnchor): string {
  if (anchor === 'ceiling') return 'sufit'
  if (anchor === 'ground') return 'podłoże'
  return String(anchor)
}
