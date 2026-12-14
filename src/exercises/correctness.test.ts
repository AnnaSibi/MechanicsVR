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
import { fmtV } from './rng'
import { speakCombo, speakVec } from './speak'
import { startTip } from './helpers'

function covers(label: string, value: number): boolean {
  if (label === '0') return value === 0
  const [loRaw, hiRaw] = label.split(' … ')
  const lo = Number(loRaw?.replaceAll('−', '-'))
  const hi = Number(hiRaw?.replaceAll('−', '-'))
  return value >= lo && value <= hi
}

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
      const known = step.scene.vectors.find((v) => v.id === 'a' || v.id === 'b')!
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

  it('w ćwiczeniu 1.2 punkty nie mają podpisów P i Q, a składowe to Q − P', () => {
    for (const seed of seeds) {
      const steps = buildPractice(1, seed).steps.filter((s) => s.id.startsWith('1.2'))
      expect(steps.map((s) => s.id)).toEqual(['1.2a', '1.2b', '1.2c'])
      const placed = steps[0]!
      expect(placed.scene.points.length).toBeGreaterThanOrEqual(8)
      for (const point of placed.scene.points) {
        expect(point.label ?? '', `seed ${seed}`).not.toMatch(/^[PQ]$/)
      }
      expect(placed.scene.snaps.filter((s) => s.id.startsWith('zmyłka-'))).not.toHaveLength(0)
      const confirm = steps[2]!
      const vector = confirm.scene.vectors[0]!
      const dx = vector.to[0] - vector.from[0]
      const dy = vector.to[1] - vector.from[1]
      expect(confirm.goal.type).toBe('continue')
      expect(confirm.narration.B).toContain(speakVec([dx, dy, 0], 2))
      expect(confirm.scene.formula).toBe(`v = (${dx}, ${dy})`)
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
        expect(step.narration.B).toContain(speakCombo(target))
        expect(step.narration.B).toContain('kombinacji liniowej')
        expect(step.scene.vectors.filter((vector) => almostEqual(sub(vector.to, vector.from), target))).toHaveLength(1)
      }
    }
  })

  it('w 2.4 jest jeden kandydat równy λa i podpisany jest tylko a', () => {
    for (const seed of seeds) {
      const steps = buildPractice(2, seed).steps.filter((s) => s.id.startsWith('2.4'))
      expect(steps.map((s) => s.id)).toEqual(['2.4'])
      const step = steps[0]!
      expect(step.hint, `seed ${seed}`).toBeUndefined()
      expect(step.scene.hideReadouts, `seed ${seed}`).toBe(true)
      expect(step.scene.vectors.find((vector) => vector.id === 'a')?.label).toBe('a')
      for (const vector of step.scene.vectors.filter((item) => item.id.startsWith('c'))) {
        expect(vector.label ?? '', `seed ${seed} ${vector.id}`).toBe('')
      }
      const lamRaw = step.title.replace('λ = ', '')
      const lam = lamRaw === '1/2' ? 0.5 : Number(lamRaw)
      expect([2, -1, -2, 3, 0.5], `seed ${seed}`).toContain(lam)
      const a = disp(step, 'a')
      const target = [a[0] * lam, a[1] * lam, a[2] * lam] as Vec3
      const hits = step.scene.vectors.filter((vector) => vector.id.startsWith('c') && almostEqual(sub(vector.to, vector.from), target))
      expect(hits, `seed ${seed}`).toHaveLength(1)
      expect(step.goal.type).toBe('touch')
      if (step.goal.type === 'touch') expect(step.goal.id).toBe(hits[0]?.id)
      expect(step.wrongText ?? '', `seed ${seed}`).not.toContain(fmtV(target))
      if (lam > 0) {
        const opposite = step.scene.vectors.filter(
          (vector) => vector.id.startsWith('c') && almostEqual(sub(vector.to, vector.from), [-target[0], -target[1], -target[2]]),
        )
        expect(opposite, `seed ${seed}`).toHaveLength(1)
      }
    }
  })

  it('w 3.2 B jest ukryte do odpowiedzi, a klasy biorą się ze znaku a·b', () => {
    for (const seed of seeds) {
      const steps = buildPractice(3, seed).steps
      const ask = steps.find((s) => s.id === '3.2a')!
      const reveal = steps.find((s) => s.id === '3.2b')!
      expect(ask.scene.vectors.map((vector) => vector.id)).toEqual(['a'])
      expect(ask.goal.type).toBe('quiz')
      if (ask.goal.type === 'quiz') {
        expect(ask.goal.options).toEqual(['prostopadły', 'równoległy, ten sam zwrot', 'równoległy, przeciwny zwrot'])
        const product = dot(disp(reveal, 'a'), disp(reveal, 'b'))
        const expected = product === 0 ? 0 : product > 0 ? 1 : 2
        expect(ask.goal.correct, `seed ${seed}`).toBe(expected)
      }
    }
  })

  it('w 3.4 i 5.4 dokładnie jeden stały przedział zawiera wynik', () => {
    const bins3 = ['−24 … −20', '−19 … −15', '−14 … −10', '−9 … −5', '−4 … −1', '0', '1 … 5', '6 … 10', '11 … 15', '16 … 20', '21 … 24']
    const bins5 = ['−16 … −13', '−12 … −9', '−8 … −5', '−4 … −1', '0', '1 … 4', '5 … 8', '9 … 12', '13 … 16']
    for (const seed of seeds) {
      const dotStep = buildPractice(3, seed).steps.find((s) => s.id === '3.4a')!
      const S = dot(disp(dotStep, 'ta'), disp(dotStep, 'tb'))
      expect(dotStep.goal.type).toBe('quiz')
      if (dotStep.goal.type === 'quiz') {
        expect(dotStep.goal.options).toEqual(bins3)
        expect(dotStep.goal.options.filter((label) => covers(label, S)), `seed ${seed} S=${S}`).toEqual([
          dotStep.goal.options[dotStep.goal.correct],
        ])
      }
      const vol = buildPractice(5, seed).steps.find((s) => s.id === '5.4a')!
      const V = scalarTriple(disp(vol, 'a'), disp(vol, 'b'), disp(vol, 'c'))
      expect(vol.goal.type).toBe('quiz')
      if (vol.goal.type === 'quiz') {
        expect(vol.goal.options).toEqual(bins5)
        expect(vol.goal.options.filter((label) => covers(label, V)), `seed ${seed} V=${V}`).toEqual([
          vol.goal.options[vol.goal.correct],
        ])
      }
    }
  })

  it('w 3.5 i 5.6 pula wyrażeń ma klucz z dokumentacji', () => {
    const kinds3 = new Map([
      ['a · b', 'LICZBA'],
      ['a + b', 'WEKTOR'],
      ['a · (b ∘ c)', 'WEKTOR'],
      ['(|a| · b) ∘ c', 'LICZBA'],
      ['a + (b ∘ c)', 'NIEWYKONALNE'],
      ['(a ∘ b) − (a ∘ c)', 'LICZBA'],
      ['(a + 2b) ∘ c', 'LICZBA'],
      ['a + a', 'WEKTOR'],
    ])
    const kinds5 = new Map([
      ['a ∘ (b × c)', 'SKALAR'],
      ['(a ∘ b) × c', 'BEZ SENSU'],
      ['(a × b) ∘ c', 'SKALAR'],
      ['a × (b ∘ c)', 'BEZ SENSU'],
      ['|a| · (b × c)', 'WEKTOR'],
      ['a × (b × c)', 'WEKTOR'],
      ['(|a| ∘ b) × c', 'WEKTOR'],
      ['|b| ∘ (a × c)', 'WEKTOR'],
      ['a ∘ |b × c|', 'SKALAR'],
    ])
    const bank3 = buildPractice(3, 7).steps.filter((s) => s.id.startsWith('3.5.'))
    const bank5 = buildPractice(5, 7).steps.filter((s) => s.id.startsWith('5.6.'))
    expect(bank3).toHaveLength(kinds3.size)
    expect(bank5).toHaveLength(kinds5.size)
    for (const step of bank3) {
      expect(step.goal.type).toBe('quiz')
      if (step.goal.type !== 'quiz') continue
      expect(step.goal.options[step.goal.correct]).toBe(kinds3.get(step.title))
    }
    for (const step of bank5) {
      expect(step.goal.type).toBe('quiz')
      if (step.goal.type !== 'quiz') continue
      expect(step.goal.options[step.goal.correct]).toBe(kinds5.get(step.title))
    }
  })

  it('w 5.5 odpowiedzi działań leżą na siatce −6M…6M', () => {
    const grid = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((k) =>
      k === 0 ? '0' : k === 1 ? 'M' : k === -1 ? '−M' : `${k < 0 ? '−' : ''}${Math.abs(k)}M`,
    )
    for (const seed of seeds) {
      const steps = buildPractice(5, seed).steps
      const estimate = steps.find((s) => s.id === '5.5d')!
      const M = scalarTriple(disp(estimate, 'a'), disp(estimate, 'b'), disp(estimate, 'c'))
      expect(estimate.goal.type).toBe('quiz')
      if (estimate.goal.type === 'quiz') {
        expect(estimate.goal.options).toEqual(grid)
        expect(estimate.goal.options[estimate.goal.correct]).toBe(grid[[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].indexOf(M)])
      }
      const actions = steps.filter((s) => s.id.startsWith('5.5q.'))
      expect(actions).toHaveLength(5)
      for (const step of actions) {
        expect(step.goal.type).toBe('quiz')
        if (step.goal.type !== 'quiz') continue
        expect(step.goal.options).toEqual(grid)
        expect(grid, `seed ${seed}`).toContain(step.goal.options[step.goal.correct])
        expect(step.title, `seed ${seed}`).not.toBe(step.goal.options[step.goal.correct])
      }
      for (const id of ['a', 'b', 'c'] as const) {
        for (const n of disp(estimate, id)) expect(Math.abs(n), `seed ${seed}`).toBeLessThanOrEqual(3)
      }
    }
    const first = buildPractice(5, 1).steps.find((s) => s.id === '5.5d')!
    const second = buildPractice(5, 2).steps.find((s) => s.id === '5.5d')!
    const scales = (step: Step) => [disp(step, 'a'), disp(step, 'b'), disp(step, 'c')].flat().join(',')
    expect(scales(first)).not.toBe(scales(second))
  })

  it('ćwiczenia 5.1–5.4 losują wektory z zakresu dokumentacji', () => {
    const inRange = (step: Step, limit: number) => {
      for (const id of ['a', 'b', 'c']) {
        for (const n of disp(step, id)) expect(Math.abs(n)).toBeLessThanOrEqual(limit)
      }
    }
    const draw = (seed: number, id: string) => buildPractice(5, seed).steps.find((s) => s.id === id)!
    expect(draw(1, '5.1d').scene.vectorTargets).not.toEqual(draw(2, '5.1d').scene.vectorTargets)
    let flat = 0
    let thick = 0
    for (let seed = 1; seed <= 24; seed++) {
      const step = draw(seed, '5.1d')
      inRange(step, 5)
      if (Math.abs(scalarTriple(disp(step, 'a'), disp(step, 'b'), disp(step, 'c'))) < 0.001) flat += 1
      else thick += 1
    }
    expect(flat).toBeGreaterThan(0)
    expect(thick).toBeGreaterThan(0)
    const boxA = draw(3, '5.2a')
    const boxB = draw(9, '5.2a')
    inRange(boxA, 5)
    expect(disp(boxA, 'a').join(',')).not.toBe(disp(boxB, 'a').join(','))
    const target = draw(3, '5.2b')
    inRange(target, 5)
    if (target.goal.type === 'triple-volume') expect(target.goal.value).toBeGreaterThan(0)
    const shape = draw(4, '5.4a')
    inRange(shape, 4)
    const matrix = draw(8, '5.3b')
    inRange(matrix, 5)
    expect(Math.abs(scalarTriple(disp(matrix, 'a'), disp(matrix, 'b'), disp(matrix, 'c')))).toBeGreaterThanOrEqual(1)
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
    expect(height.scene.points.find((p) => p.id === 'height-handle')).toBeUndefined()
    expect(height.scene.heightLine).toBe(true)
    expect(height.scene.angleMark).toBe(true)
    expect(height.goal).toEqual({ type: 'touch', id: 'height' })
  })
})
