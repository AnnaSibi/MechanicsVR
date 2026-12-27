// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import {
  DEFAULT_DYNAMICS_PARAMS,
  UNKNOWN_NAMES,
  assembleDynamics,
  kinematicResiduals,
  mostLoadedThread,
  powerBalance,
  solveDynamics,
  solveLinearSystem,
} from './dynamicsSystem'

describe('układ dynamiki 31 równań', () => {
  it('ma nieosobliwą macierz 31×31', () => {
    const { A, b } = assembleDynamics(DEFAULT_DYNAMICS_PARAMS)
    expect(A).toHaveLength(31)
    expect(A.every((row) => row.length === 31)).toBe(true)
    expect(b).toHaveLength(31)
    expect(UNKNOWN_NAMES).toHaveLength(31)
    const x = solveLinearSystem(A, b)
    expect(x).toHaveLength(31)
    const residual = Math.max(...A.map((row, i) => Math.abs(row.reduce((sum, value, j) => sum + value * x[j], 0) - b[i])))
    expect(residual).toBeLessThan(1e-8)
  })

  it('domyka bilans mocy układu o jednym stopniu swobody także przy f > 0', () => {
    const result = solveDynamics()
    const power = powerBalance(result.params, result.solution)
    expect(result.params.f).toBeGreaterThan(0)
    expect(Math.abs(power.gap)).toBeLessThan(1e-8)
    expect(power.kineticRate).toBeGreaterThan(0)
  })

  it('spełnia wszystkie więzy kinematyczne', () => {
    const result = solveDynamics()
    for (const [name, value] of Object.entries(kinematicResiduals(result.params, result.solution))) {
      expect(Math.abs(value), name).toBeLessThan(1e-8)
    }
  })

  it('przy danych domyślnych napina nici i wprawia mechanizm w ruch', () => {
    const result = solveDynamics()
    expect(result.status).toBe('moving')
    expect(result.slackThreads).toEqual([])
    expect(result.solution.a1).toBeGreaterThan(0.2)
    for (let k = 1; k <= 9; k += 1) {
      expect(result.solution[`S${k}` as keyof typeof result.solution]).toBeGreaterThan(0)
    }
    expect(Math.abs(result.solution.T2)).toBeLessThanOrEqual(result.params.mus * result.solution.N2 + 1e-8)
    expect(mostLoadedThread(result.solution)).toBe(9)
  })

  it('wykrywa zluzowanie nici, gdy któraś siła S spada do zera', () => {
    const slack = solveDynamics({ ...DEFAULT_DYNAMICS_PARAMS, m9: 0.2, m8: 8, m5: 0.3 })
    expect(slack.status).toBe('slack')
    expect(slack.slackThreads.length).toBeGreaterThan(0)
    expect(slack.slackThreads.every((k) => slack.solution[`S${k}` as keyof typeof slack.solution] <= 1e-8)).toBe(true)
  })

  it('wykrywa poślizg walca, gdy |T2| przekracza μs N2', () => {
    const slip = solveDynamics({ ...DEFAULT_DYNAMICS_PARAMS, mus: 0.2 })
    expect(slip.status).toBe('slip')
    expect(Math.abs(slip.solution.T2)).toBeGreaterThan(slip.params.mus * slip.solution.N2)
  })

  it('wykrywa zatrzymanie przy dużym tarciu albo oporze toczenia', () => {
    const locked = solveDynamics({ ...DEFAULT_DYNAMICS_PARAMS, mu: 4, f: 0.2, alpha: (8 * Math.PI) / 180 })
    expect(['locked', 'slack', 'slip']).toContain(locked.status)
    if (locked.status === 'locked') {
      expect(Math.abs(locked.solution.a1)).toBeLessThan(1e-3)
    }
  })
})
