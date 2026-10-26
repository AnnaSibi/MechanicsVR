import { describe, expect, it } from 'vitest'
import { getModule } from '../curriculum'
import type { ModuleId, Step } from '../curriculum/types'
import {
  almostEqual,
  cross,
  dist,
  dot,
  length,
  scalarTriple,
  sub,
  type Vec3,
} from '../lib/vec'
import { buildPractice } from './index'
import { lengthChoice } from './module1'
import { combo, fmtV } from './rng'
import { startTip } from './helpers'

function disp(step: Step, id: string): Vec3 {
  const v = step.scene.vectors.find((x) => x.id === id)
  if (!v) throw new Error(`brak wektora ${id} w ${step.id}`)
  return sub(v.to, v.from)
}

describe('startTip', () => {
  it('nie stawia grotu na celu', () => {
    expect(dist(startTip([1, 0, 0], [1, 0, 0]), [1, 0, 0])).toBeGreaterThan(0.4)
    expect(dist(startTip([0, 2, 0], [0, 1, 0]), [0, 2, 0])).toBeGreaterThan(0.4)
    expect(startTip([3, 1, 0], [1, 0, 0])).toEqual([1, 0, 0])
  })
})

describe('poprawność merytoryczna ćwiczeń', () => {
  const modules: ModuleId[] = [1, 2, 3, 4, 5]
  const seeds = [1, 2, 7, 13, 42, 99, 128, 255, 1024, 9001]

  it('nie zaczyna w stanie już spełniającym cel (place / iloczyn / pole / objętość)', () => {
    for (const id of modules) {
      for (const seed of seeds) {
        const bank = buildPractice(id, seed)
        for (const step of bank.steps) {
          const goal = step.goal
          if (goal.type === 'place') {
            const v = step.scene.vectors.find((x) => x.id === goal.objectId)
            if (v) {
              expect(dist(v.to, goal.position), `${step.id} seed ${seed}`).toBeGreaterThan(goal.tolerance)
            }
            const p = step.scene.points.find((x) => x.id === goal.objectId)
            if (p) {
              expect(dist(p.position, goal.position), `${step.id} seed ${seed}`).toBeGreaterThan(goal.tolerance)
            }
          }
          if (goal.type === 'dot-value') {
            const d = dot(disp(step, goal.aId), disp(step, goal.bId))
            expect(Math.abs(d - goal.value), `${step.id} seed ${seed}`).toBeGreaterThan(goal.tolerance)
          }
          if (goal.type === 'area-value') {
            const area = length(cross(disp(step, goal.aId), disp(step, goal.bId)))
            expect(Math.abs(area - goal.value), `${step.id} seed ${seed}`).toBeGreaterThan(goal.tolerance)
          }
          if (goal.type === 'triple-volume' && goal.mode === 'abs' && goal.value !== undefined) {
            const S = scalarTriple(disp(step, 'a'), disp(step, 'b'), disp(step, 'c'))
            expect(Math.abs(Math.abs(S) - goal.value), `${step.id} seed ${seed}`).toBeGreaterThan(0.4)
          }
        }
      }
    }
  })

  it('ma unikalne opcje quizu i poprawny indeks', () => {
    for (const id of modules) {
      for (const seed of seeds) {
        const bank = buildPractice(id, seed)
        for (const step of bank.steps) {
          if (step.goal.type !== 'quiz') continue
          const { options, correct } = step.goal
          expect(options[correct], `${step.id} seed ${seed}`).toBeDefined()
          expect(new Set(options).size, `${step.id} seed ${seed}`).toBe(options.length)
        }
      }
    }
  })

  it('wskazuje istniejący obiekt w celach touch', () => {
    for (const id of modules) {
      for (const seed of seeds) {
        const bank = buildPractice(id, seed)
        for (const step of bank.steps) {
          const ids = [
            ...step.scene.vectors.map((v) => v.id),
            ...step.scene.points.map((p) => p.id),
            ...(step.scene.chips?.map((c) => c.id) ?? []),
          ]
          if (step.goal.type === 'touch') {
            expect(ids, `${step.id} seed ${seed}`).toContain(step.goal.id)
          }
          if (step.goal.type === 'touch-any' || step.goal.type === 'touch-all') {
            for (const tid of step.goal.ids) {
              expect(ids, `${step.id} → ${tid} seed ${seed}`).toContain(tid)
            }
          }
        }
      }
    }
  })

  it('w 4.2 tylko jeden kandydat daje zadany iloczyn wektorowy', () => {
    for (const seed of seeds) {
      const bank = buildPractice(4, seed)
      const step = bank.steps.find((s) => s.id === '4.2')
      expect(step).toBeTruthy()
      if (!step) continue
      const known = step.scene.vectors.find((v) => v.id === 'known')!
      const r = step.scene.vectors.find((v) => v.id === 'r')!
      const missing = known.label === 'b' ? 'a' : 'b'
      const pool = step.scene.vectors.filter((v) => v.id.startsWith('c'))
      const hits = pool.filter((v) => {
        const produced = missing === 'a' ? cross(sub(v.to, v.from), sub(known.to, known.from)) : cross(sub(known.to, known.from), sub(v.to, v.from))
        return almostEqual(produced, sub(r.to, r.from), 0.2)
      })
      expect(hits, `seed ${seed}`).toHaveLength(1)
    }
  })

  it('w ćwiczeniu 1.2 punkty nie mają podpisów P i Q, a quiz podaje długość', () => {
    for (const seed of seeds) {
      const steps = buildPractice(1, seed).steps.filter((s) => s.id.startsWith('1.2'))
      expect(steps.map((s) => s.id)).toEqual(['1.2a', '1.2b', '1.2c'])
      const placed = steps[0]!
      expect(placed.scene.points.length).toBeGreaterThanOrEqual(8)
      for (const point of placed.scene.points) {
        expect(point.label ?? '', `seed ${seed}`).not.toMatch(/^[PQ]$/)
      }
      expect(placed.scene.snaps.filter((s) => s.id.startsWith('zmyłka-'))).not.toHaveLength(0)
      const quizStep = steps[2]!
      const vector = quizStep.scene.vectors[0]!
      const dx = vector.to[0] - vector.from[0]
      const dy = vector.to[1] - vector.from[1]
      expect(quizStep.goal.type).toBe('quiz')
      if (quizStep.goal.type === 'quiz') {
        expect(quizStep.goal.options[quizStep.goal.correct]).toBe(lengthChoice(dx, dy).answer)
      }
    }
  })

  it('w 4.3b i 5.3b quiz zgadza się z a×b / [a,b,c]', () => {
    for (const seed of seeds) {
      const m4 = buildPractice(4, seed).steps.find((s) => s.id === '4.3b')!
      expect(m4.goal.type).toBe('quiz')
      if (m4.goal.type === 'quiz') {
        const n = cross(disp(m4, 'a'), disp(m4, 'b'))
        expect(m4.goal.options[m4.goal.correct]).toBe(fmtV(n))
      }
      const m5 = buildPractice(5, seed).steps.find((s) => s.id === '5.3b')!
      expect(m5.goal.type).toBe('quiz')
      if (m5.goal.type === 'quiz') {
        const S = scalarTriple(disp(m5, 'a'), disp(m5, 'b'), disp(m5, 'c'))
        expect(m5.goal.options[m5.goal.correct]).toBe(String(S))
      }
    }
  })

  it('w 5.1d TAK/NIE odpowiada zeru iloczynu mieszanego', () => {
    for (const seed of seeds) {
      const step = buildPractice(5, seed).steps.find((s) => s.id === '5.1d')!
      const S = scalarTriple(disp(step, 'a'), disp(step, 'b'), disp(step, 'c'))
      expect(step.goal.type).toBe('quiz')
      if (step.goal.type === 'quiz') {
        expect(step.goal.options).toEqual(['TAK', 'NIE'])
        expect(step.goal.correct).toBe(Math.abs(S) < 0.001 ? 0 : 1)
      }
    }
  })

  it('w 2.2 kombinacja nie jest podpisana na strzałce', () => {
    for (const seed of seeds) {
      const step = buildPractice(2, seed).steps.find((s) => s.id === '2.2')!
      expect(step.hint, `seed ${seed}`).toBeUndefined()
      expect(step.scene.hideReadouts, `seed ${seed}`).toBe(true)
      expect(step.scene.vectors.length, `seed ${seed}`).toBeGreaterThanOrEqual(6)
      for (const vector of step.scene.vectors) {
        expect(vector.label ?? '', `seed ${seed} ${vector.id}`).toBe('')
      }
      for (let i = 0; i < step.scene.vectors.length; i++) {
        for (let j = i + 1; j < step.scene.vectors.length; j++) {
          expect(length(cross(disp(step, step.scene.vectors[i]!.id), disp(step, step.scene.vectors[j]!.id))), `seed ${seed}`).toBeGreaterThan(
            1e-6,
          )
        }
      }
      expect(step.goal.type).toBe('touch')
      if (step.goal.type === 'touch') {
        const target = disp(step, step.goal.id)
        expect(step.narration.B).toBe(`Wskaż wektor ${combo(target)}.`)
        expect(step.scene.vectors.filter((vector) => almostEqual(sub(vector.to, vector.from), target))).toHaveLength(1)
      }
    }
  })

  it('w 2.4 są dwa różne wektory i żadna podpowiedź nie podaje wyniku', () => {
    for (const seed of seeds) {
      const steps = buildPractice(2, seed).steps.filter((s) => s.id.startsWith('2.4'))
      expect(steps.map((s) => s.id)).toEqual(['2.4a', '2.4b'])
      for (const step of steps) {
        expect(step.hint, `seed ${seed} ${step.id}`).toBeUndefined()
        expect(step.scene.hideReadouts, `seed ${seed}`).toBe(true)
        expect(step.wrongText ?? '', `seed ${seed}`).not.toMatch(/λ|zwrot|długość|\(/)
        for (const vector of step.scene.vectors) {
          expect(vector.label ?? '', `seed ${seed} ${vector.id}`).toBe('')
        }
        expect(step.goal.type).toBe('touch')
        if (step.goal.type === 'touch') {
          const target = disp(step, step.goal.id)
          expect(step.scene.vectors.filter((vector) => almostEqual(sub(vector.to, vector.from), target))).toHaveLength(1)
        }
      }
      const coords = steps[0]!
      const combination = steps[1]!
      expect(coords.goal.type).toBe('touch')
      expect(combination.goal.type).toBe('touch')
      if (coords.goal.type === 'touch' && combination.goal.type === 'touch') {
        const given = disp(coords, coords.goal.id)
        const named = disp(combination, combination.goal.id)
        expect(almostEqual(given, named), `seed ${seed}`).toBe(false)
        expect(length(cross(given, named)), `seed ${seed}`).toBeGreaterThan(1e-6)
        expect(coords.narration.B).toBe(`Wskaż wektor o współrzędnych ${fmtV(given)}.`)
        expect(combination.narration.B).toBe(`Wskaż wektor ${combo(named)}.`)
        expect(combination.narration.B).not.toMatch(/\(/)
      }
    }
  })

  it('w 4.4c a×b nie jest zerem — da się ustawić złoty wektor', () => {
    for (const seed of seeds) {
      const step = buildPractice(4, seed).steps.find((s) => s.id === '4.4c')!
      const expected = cross(disp(step, 'a'), disp(step, 'b'))
      expect(length(expected), `seed ${seed}`).toBeGreaterThanOrEqual(1)
      if (step.goal.type === 'place') {
        expect(almostEqual(step.goal.position, expected), `seed ${seed}`).toBe(true)
        expect(length(step.goal.position)).toBeGreaterThanOrEqual(1)
      }
    }
  })
})

describe('lekcja modułu 4', () => {
  it('narysowane a×b zgadza się z iloczynem wektorów a i b', () => {
    for (const step of getModule(4).steps) {
      const a = step.scene.vectors.find((v) => v.id === 'a')
      const b = step.scene.vectors.find((v) => v.id === 'b')
      const drawn = step.scene.vectors.find((v) => v.id === 'cross-fixed' || v.id === 'axb')
      if (!a || !b || !drawn) continue
      expect(
        almostEqual(sub(drawn.to, drawn.from), cross(sub(a.to, a.from), sub(b.to, b.from))),
        step.id,
      ).toBe(true)
    }
  })
})

describe('lekcja modułu 5', () => {
  it('ma poprawne S = 12 i S = 15 oraz prowadnice ślizgu', () => {
    const steps = getModule(5).steps
    expect(scalarTriple([0, 0, 1], [3, 0, 0], [0, 4, 0])).toBe(12)
    expect(scalarTriple([2, 0, 1], [3, 0, -1], [-1, 3, 0])).toBe(15)
    const lid = steps.find((s) => s.id === '5.2.03')!
    const handle = lid.scene.points.find((p) => p.id === 'lid-handle')!
    expect(handle.axis).toEqual([0, 4, 0])
    expect(dist(handle.position, [0, 4, 0])).toBeGreaterThan(0.5)
    const height = steps.find((s) => s.id === '5.3.03')!
    const h = height.scene.points.find((p) => p.id === 'height-handle')!
    expect(h.axis).toEqual([0, -3, 0])
    expect(h.axisOrigin).toEqual([-1, 3, 0])
    expect(height.goal.type).toBe('place')
    if (height.goal.type === 'place') expect(height.goal.position).toEqual([-1, 0, 0])
  })
})
