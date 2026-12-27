// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  CONSTRAINT_DISCOVERY_COUNT,
  DISCOVERABLE_CONSTRAINTS,
  allConstraintsDiscovered,
  checkConstraintCount,
  checkConstraintGuess,
  constraintsReady,
  discoveredCount,
  findConstraintForPicks,
} from './dynamicsConstraints'
import { useDynamics } from './dynamicsStore'

describe('interaktywne odkrywanie więzów lekcji 6', () => {
  it('ma dziewięć sprzężeń i dopuszcza walec 2 z podłożem oraz jojo z sufitem', () => {
    expect(DISCOVERABLE_CONSTRAINTS).toHaveLength(CONSTRAINT_DISCOVERY_COUNT)
    expect(findConstraintForPicks([1, 2])?.kind).toBe('roll')
    expect(findConstraintForPicks([2, 'ground'])?.kind).toBe('roll')
    expect(findConstraintForPicks([9, 'ceiling'])?.kind).toBe('yoyo')
    expect(findConstraintForPicks([3, 4])?.thread).toBe(3)
    expect(findConstraintForPicks([1, 8])).toBeNull()
  })

  it('odrzuca niesprzężoną parę i zły typ bez podawania gotowej odpowiedzi', () => {
    const discovered = {}
    const unrelated = checkConstraintGuess([1, 8], 'thread', discovered)
    expect(unrelated.ok).toBe(false)
    expect(unrelated.message).toMatch(/nie są bezpośrednio sprzężone/)
    expect(unrelated.message).not.toMatch(/S7|koło 7 i klocek 8/)

    const wrongKind = checkConstraintGuess([3, 4], 'roll', discovered)
    expect(wrongKind.ok).toBe(false)
    expect(wrongKind.message).toMatch(/Ten typ nie opisuje/)
    expect(wrongKind.message).not.toMatch(/Wspólna nić/)

    const ok = checkConstraintGuess([4, 3], 'thread', discovered)
    expect(ok.ok).toBe(true)
    expect(ok.constraint?.id).toBe('c-s3')
  })

  it('zalicza etap dopiero po dziewięciu więzach i weryfikacji liczby bez spojlera', () => {
    const discovered: Record<string, boolean> = {}
    expect(allConstraintsDiscovered(discovered)).toBe(false)
    for (const item of DISCOVERABLE_CONSTRAINTS.slice(0, -1)) discovered[item.id] = true
    expect(discoveredCount(discovered)).toBe(CONSTRAINT_DISCOVERY_COUNT - 1)
    expect(constraintsReady(discovered, true)).toBe(false)
    discovered[DISCOVERABLE_CONSTRAINTS[DISCOVERABLE_CONSTRAINTS.length - 1].id] = true
    expect(allConstraintsDiscovered(discovered)).toBe(true)
    const wrong = checkConstraintCount(8)
    expect(wrong.ok).toBe(false)
    expect(wrong.message).not.toMatch(/\b9\b/)
    expect(checkConstraintCount(9).ok).toBe(true)
    expect(constraintsReady(discovered, false)).toBe(false)
    expect(constraintsReady(discovered, true)).toBe(true)
  })

  it('podgląd ruchu pary startuje oscylację s i wraca do wartości wyjściowej', () => {
    useDynamics.getState().reset()
    useDynamics.getState().setTravel(0.04)
    useDynamics.getState().startPairPreview()
    expect(useDynamics.getState().previewing).toBe(true)
    useDynamics.getState().tickMotion(0.3)
    expect(useDynamics.getState().s).not.toBeCloseTo(0.04, 4)
    useDynamics.getState().tickMotion(3)
    expect(useDynamics.getState().previewing).toBe(false)
    expect(useDynamics.getState().s).toBeCloseTo(0.04, 6)
  })
})
