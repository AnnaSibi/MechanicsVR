// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { BODY_FORCES, FORCE_CATEGORIES } from './dynamicsCatalog'
import {
  EMPTY_FORCE_COUNTS,
  SYSTEM_FORCE_COUNT,
  SYSTEM_FORCE_IDS,
  allForcesIdentified,
  checkForceCounts,
  fbdBoardVisible,
  forceInstanceId,
  identifiedForceCount,
  paletteForBody,
} from './dynamicsForces'
import { isolatedElement, useDynamics } from './dynamicsStore'

describe('lokalizacja sił lekcji 6', () => {
  it('sprawdza liczby sił bez ujawniania poprawnej odpowiedzi', () => {
    const wrong = checkForceCounts({ threads: 7, axleReactions: 8, normals: 2, friction: 1 })
    expect(wrong.ok).toBe(false)
    expect(wrong.matches.threads).toBe(false)
    expect(wrong.matches.axleReactions).toBe(true)
    expect(wrong.message).toMatch(/popraw tę liczbę/)
    expect(wrong.message).toMatch(/zgadza się/)
    expect(wrong.message).not.toMatch(/\b9\b/)
    expect(wrong.message).not.toMatch(/\b8\b/)
    const empty = checkForceCounts(EMPTY_FORCE_COUNTS)
    expect(empty.ok).toBe(false)
    const right = checkForceCounts({
      threads: FORCE_CATEGORIES.threads,
      axleReactions: FORCE_CATEGORIES.axleReactions,
      normals: FORCE_CATEGORIES.normals,
      friction: FORCE_CATEGORIES.friction,
    })
    expect(right.ok).toBe(true)
  })

  it('zalicza wskazanie dopiero po wszystkich siłach układu', () => {
    const identified: Record<string, boolean> = {}
    expect(allForcesIdentified(identified)).toBe(false)
    for (const id of SYSTEM_FORCE_IDS.slice(0, -1)) identified[id] = true
    expect(identifiedForceCount(identified)).toBe(SYSTEM_FORCE_COUNT - 1)
    expect(allForcesIdentified(identified)).toBe(false)
    identified[SYSTEM_FORCE_IDS[SYSTEM_FORCE_IDS.length - 1]] = true
    expect(allForcesIdentified(identified)).toBe(true)
    expect(SYSTEM_FORCE_COUNT).toBe(
      Object.values(BODY_FORCES).reduce((sum, forces) => sum + forces.length, 0),
    )
  })

  it('daje pulę sił bryły z dystraktorami', () => {
    const palette = paletteForBody(1)
    for (const force of BODY_FORCES[1]) expect(palette).toContain(force)
    expect(palette.some((force) => !BODY_FORCES[1].includes(force))).toBe(true)
    expect(palette[0]).not.toBe(BODY_FORCES[1][0])
  })

  it('pokazuje planszę FBD dopiero przy równaniach albo w ćwiczeniu z brakującym wektorem', () => {
    expect(fbdBoardVisible({ stage: 1, mode: 'overview', isolate: 1 })).toBe(false)
    expect(fbdBoardVisible({ stage: 2, mode: 'accel', isolate: 2 })).toBe(false)
    expect(fbdBoardVisible({ stage: 3, mode: 'overview', isolate: 1 })).toBe(false)
    expect(fbdBoardVisible({ stage: 6, mode: 'constraints', isolate: 2 })).toBe(false)
    expect(fbdBoardVisible({ stage: 4, mode: 'fbd', isolate: 1 })).toBe(true)
    expect(fbdBoardVisible({ stage: 5, mode: 'fbd', isolate: 1 })).toBe(true)
    expect(fbdBoardVisible({ stage: 7, mode: 'constraints', isolate: 2 })).toBe(false)
    expect(fbdBoardVisible({ stage: 8, mode: 'summary', isolate: 7 })).toBe(true)
    expect(fbdBoardVisible({ stage: 4, mode: 'fbd', isolate: null })).toBe(false)
    expect(fbdBoardVisible({ stage: 1, mode: 'fbd', missingVector: 'T2', isolate: 2 })).toBe(true)
  })

  it('przycisk Wszystkie zdejmuje izolację bryły także przy fokusie kroku', () => {
    useDynamics.getState().reset()
    useDynamics.getState().setSelected(3)
    expect(isolatedElement(useDynamics.getState().selected, useDynamics.getState().selectionPinned, 1)).toBe(3)
    useDynamics.getState().showAll()
    const { selected, selectionPinned } = useDynamics.getState()
    expect(selected).toBeNull()
    expect(selectionPinned).toBe(true)
    expect(isolatedElement(selected, selectionPinned, 1)).toBeNull()
    expect(isolatedElement(selected, selectionPinned)).toBeNull()
  })

  it('identyfikator wskazania łączy bryłę i nazwę siły', () => {
    expect(forceInstanceId(2, 'S1')).toBe('f-2-S1')
  })
})
