import { describe, expect, it } from 'vitest'
import { buildModule1 } from '../exercises/module1'
import { mulberry32 } from '../exercises/rng'
import { cross, dot, sub } from '../lib/vec'
import { getModule } from './index'
import { shuffleQuizOptions } from './shuffleQuiz'
import { parseKursDocument } from './parseKurs'
import type { ModuleId, VectorSpec } from './types'
import { formulaNote } from '../ui/lessonCard'

describe('kroki z docs/kurs', () => {
  it('moduł 1 zaczyna się od dotknięcia O', () => {
    const steps = getModule(1).steps
    expect(steps.length).toBeGreaterThan(10)
    expect(steps.some((step) => step.id === '1.1.01' || step.id === '1.2.01')).toBe(false)
    expect(steps[0]?.id).toBe('1.1.02')
    expect(steps[0]?.goal).toEqual({ type: 'touch', id: 'origin' })
    expect(steps[0]?.narration.A).toMatch(/Dotknij/)
    expect(steps[0]?.narration.A).toMatch(/punkt, od którego mierzymy/)
    expect(steps[0]?.narration.A).not.toBe(steps[0]?.narration.C)
    expect(steps[0]?.narration.B).toMatch(/dwuwymiarowego układu współrzędnych/)
    expect(steps[0]?.narration.C).toMatch(/wirtualnym laboratorium/)
    expect(steps[0]?.scene.showX).toBe(true)
    expect(steps[0]?.scene.showY).toBe(true)
    expect(steps[0]?.scene.points.length).toBe(1)
    expect(steps[0]?.scene.vectors.length).toBe(1)
    const skladowe = steps.find((s) => s.section === 'Ćwiczenia' && s.title === 'Składowe')
    expect(skladowe?.narration.A).toMatch(/Q − P/)
    expect(skladowe?.narration.A).toMatch(/miejsca/)
    expect(skladowe?.narration.C).toMatch(/x_Q − x_P/)
    const para = steps.find((s) => s.id === '1.4.02b')
    const b = para?.scene.vectors.find((v) => v.id === 'b')
    expect(b?.from).toEqual([0, 0, 0])
    expect(b?.to).toEqual([1, 2, 0])
    const practice = steps.filter((s) => s.section === 'Ćwiczenia')
    expect(practice.map((s) => s.goal.type)).toEqual([
      'touch', 'quiz', 'quiz',
      'touch', 'quiz', 'quiz',
      'snap', 'quiz', 'quiz',
      'snap', 'quiz', 'quiz',
      'touch', 'quiz', 'quiz',
      'snap', 'quiz', 'quiz',
    ])
  })

  it('skrót narracji kopiuje ten sam tekst na A, B i C', () => {
    const step = parseKursDocument(
      `
id: 1
title: Moduł 1
subtitle: próba
color: "#fff"
kroki:
  - id: t.1
    section: próba
    title: Jeden tekst
    narration: Wspólne zdanie.
    scene: { dim: 2 }
    goal: { type: continue }
`,
      'proba.yaml',
    ).steps[0]
    expect(step?.narration).toEqual({ A: 'Wspólne zdanie.', B: 'Wspólne zdanie.', C: 'Wspólne zdanie.' })
    expect(step?.mode).toBe('explore')
    expect(step?.scene.points).toEqual([])
  })

  it('quizy preliminariów rysują wektory z pytania', () => {
    const dummy = (vectors: VectorSpec[]) =>
      vectors.some((vector) => Math.abs(vector.to[0] - 1.8) < 1e-6 && Math.abs(vector.to[1] - 0.9) < 1e-6)

    for (const id of [1, 2, 3, 4, 29] as const satisfies readonly ModuleId[]) {
      const quizzes = getModule(id).steps.filter((step) => step.section === 'Ćwiczenia' && step.goal.type === 'quiz')
      expect(quizzes.length).toBeGreaterThanOrEqual(12)
      for (const quiz of quizzes) {
        expect(dummy(quiz.scene.vectors), quiz.id).toBe(false)
        expect(quiz.scene.hideReadouts, quiz.id).toBe(true)
        const drawn = quiz.scene.vectors.length + quiz.scene.points.length + (quiz.scene.cube ? 1 : 0)
        expect(drawn, quiz.id).toBeGreaterThan(0)
      }
    }

    const module5Tasks = getModule(5).steps.filter((step) => step.section === 'Ćwiczenia')
    expect(module5Tasks).toHaveLength(8)
    expect(module5Tasks.every((step) => step.goal.type === 'quiz')).toBe(true)
    for (const task of module5Tasks) {
      expect(task.scene.hideReadouts, task.id).toBe(true)
      expect(task.scene.vectors.length, task.id).toBe(3)
    }

    for (const id of [2, 3, 4] as const) {
      const practice = getModule(id).steps.filter((step) => step.section === 'Ćwiczenia')
      expect(practice, `moduł ${id}`).toHaveLength(18)
      const types = practice.map((step) => step.goal.type)
      for (let i = 0; i < types.length; i += 3) {
        expect(types[i], `moduł ${id}, krok ${i}`).not.toBe('quiz')
        expect(types[i + 1]).toBe('quiz')
        expect(types[i + 2]).toBe('quiz')
      }
      for (const step of practice) {
        if (step.goal.type !== 'touch') continue
        if (step.goal.id === 'origin') continue
        const target = step.goal.id
        const vector = step.scene.vectors.find((item) => item.id === target)
        const point = step.scene.points.find((item) => item.id === target)
        expect(vector ?? point, step.id).toBeTruthy()
        expect((vector ?? point)?.label, step.id).toBeUndefined()
      }
    }

    expect(getModule(2).steps.find((step) => step.id === '2.c.02')?.scene.vectors[0]?.to).toEqual([1, 2, 2])
    expect(getModule(3).steps.find((step) => step.id === '3.c.02')?.scene.vectors.map((vector) => vector.to)).toEqual([
      [1, 2, 0],
      [3, 4, 0],
    ])
    expect(getModule(4).steps.find((step) => step.id === '4.c.11')?.scene.vectors.map((vector) => vector.to)).toEqual([
      [2, 0, 0],
      [0, 3, 0],
    ])
    expect(getModule(4).steps.find((step) => step.id === '4.c.05')?.scene.parallelogram).toMatchObject({ aId: 'i', bId: 'j' })

    const box = getModule(5).steps.find((step) => step.id === '5.c.01')!
    const [a, b, c] = box.scene.vectors.map((vector) => sub(vector.to, vector.from))
    expect(dot(a, cross(b, c))).toBeCloseTo(6)
    expect(box.scene.parallelepiped).toBeTruthy()
    expect(box.scene.tetrahedron).toBeUndefined()
    const oblique = getModule(5).steps.find((step) => step.id === '5.t.01')!
    const [oa, ob, oc] = oblique.scene.vectors.map((vector) => sub(vector.to, vector.from))
    expect(dot(oa, cross(ob, oc))).toBeCloseTo(12)
    const tet = getModule(5).steps.find((step) => step.id === '5.c.04')!
    expect(tet.scene.tetrahedron).toMatchObject({ aId: 'a', bId: 'b', cId: 'c' })
    expect(tet.scene.parallelepiped).toBeUndefined()
    expect(getModule(5).steps.find((step) => step.id === '5.c.08')).toBeUndefined()
    expect(getModule(5).steps.find((step) => step.id === '5.i.01')).toBeUndefined()

    const flat = getModule(5).steps.find((step) => step.id === '5.c.07')!
    const edge = (name: string) => {
      const vector = flat.scene.vectors.find((item) => item.id === name)!
      return sub(vector.to, vector.from)
    }
    expect(Math.abs(dot(edge('a'), cross(edge('b'), edge('c'))))).toBeLessThan(1e-9)
  })

  it('moduł 2 czyta narrację z dokumentacji, a każdy quiz ma własne zdania', () => {
    const steps = getModule(2).steps
    expect(steps.find((s) => s.id === '2.1.01')?.narration.B).toMatch(/trzeciej współrzędnej/)
    expect(steps.find((s) => s.id === '2.1.01')?.goal).toEqual({ type: 'touch', id: 'origin' })
    expect(steps.find((s) => s.id === '2.1.01')?.goalLabel).toBe('dotknij punkt O')
    expect(steps.find((s) => s.id === '2.1.02')?.goal).toEqual({ type: 'touch', id: 'hand' })
    expect(steps.find((s) => s.id === '2.1.02')?.goalLabel).toBe('dotknij prawą dłoń')
    expect(steps.find((s) => s.id === '2.1.06')?.goal).toEqual({ type: 'touch', id: 'Q' })
    expect(steps.find((s) => s.id === '2.1.06')?.goalLabel).toBe('dotknij punkt Q')
    expect(steps.find((s) => s.id === '2.2.03')?.narration.B).toMatch(/dualna zorientowana płaszczyzna/)
    expect(steps.every((s) => Boolean(s.goalLabel?.trim()))).toBe(true)
    expect(steps.find((s) => s.id === '2.2.02')?.scene.formula).toBeUndefined()
    expect(steps.find((s) => s.id === '2.2.03')?.scene.formula).toBe('|v| = 3')
    expect(steps.find((s) => s.id === '2.2.03')?.scene.formulaTitle).toBeUndefined()
    expect(steps.find((s) => s.id === '2.2.05')?.scene.formulaTitle).toBeUndefined()
    expect(steps.find((s) => s.id === '2.2.09')?.scene.formula).toBeUndefined()
    expect(steps.find((s) => s.id === '2.2.11')?.scene.formulaTitle).toBeUndefined()
    expect(steps.find((s) => s.id === '2.3.08')?.scene.formula).toBe('|a−b| = |b−a|')
    expect(steps.find((s) => s.id === '2.6.06')?.narration.C).not.toMatch(/Tekst objaśniający/)
    const quizzes = steps.filter((s) => /^2\.c\.\d+$/.test(s.id))
    expect(quizzes).toHaveLength(12)
    for (const quiz of quizzes) {
      expect(quiz.narration.A.trim(), quiz.id).not.toBe('')
      expect(quiz.narration.B.trim(), quiz.id).not.toBe('')
      expect(quiz.narration.C.trim(), quiz.id).not.toBe('')
      expect(quiz.narration.A, quiz.id).not.toBe(quiz.narration.B)
    }
    expect(quizzes[0]?.narration.A).toMatch(/P = \(1, 0, 2\)/)
    expect(quizzes[0]?.narration.A).toMatch(/Q − P/)
    expect(quizzes[0]?.narration.B).toMatch(/Q − P/)
  })

  it('moduły 3–5 czytają narrację z dokumentacji, a każdy quiz ma własne zdania', () => {
    const filled = (id: ModuleId, prefix: string, count = 12) => {
      const quizzes = getModule(id).steps.filter((step) => new RegExp(`^${prefix}\\.c\\.\\d+$`).test(step.id))
      expect(quizzes, `moduł ${id}`).toHaveLength(count)
      for (const quiz of quizzes) {
        expect(quiz.narration.A.trim(), quiz.id).not.toBe('')
        expect(quiz.narration.B.trim(), quiz.id).not.toBe('')
        expect(quiz.narration.C.trim(), quiz.id).not.toBe('')
      }
      return quizzes
    }

    expect(getModule(3).steps.find((s) => s.id === '3.1.08')?.narration.C).toMatch(/część antysymetryczna/)
    const os = getModule(3).steps
    const przyklad = (id: string) => os.find((s) => s.id === id)!
    const konce = (id: string) => {
      const step = przyklad(id)
      const delta = (vectorId: string) => {
        const vector = step.scene.vectors.find((v) => v.id === vectorId)!
        return vector.to.map((value, index) => value - vector.from[index])
      }
      return [delta('ta'), delta('tb')]
    }
    expect(konce('3.1.01')).toEqual([[4, 0, 0], [2, 0, 0]])
    expect(przyklad('3.1.01').scene.vectors.every((v) => v.constraint == null)).toBe(true)
    expect(konce('3.1.02')).toEqual([[4, 0, 0], [0, 3, 0]])
    expect(konce('3.1.03')).toEqual([[1, 2, 3], [1, 2, 3]])
    expect(przyklad('3.1.03').scene.matrix?.highlight).toBe('off')
    expect(konce('3.1.04')).toEqual([[1, 2, 0], [-2, 1, 0]])
    expect(konce('3.1.06')).toEqual([[5, 0.2, 0], [5, 0.2, 0]])
    expect(konce('3.1.07')).toEqual([[1, 0, 2], [0, 3, 1]])
    expect(przyklad('3.1.08').scene.vectors.map((v) => v.constraint)).toEqual(['tip', 'tip'])
    const kolumnaNowa = przyklad('3.1.05')
    expect(kolumnaNowa.goal).toMatchObject({ type: 'product-xx', row: 0, col: 1, value: 12 })
    expect(kolumnaNowa.scene.vectors.find((v) => v.id === 'ta')?.to).toEqual([3, 1, 0])
    expect(kolumnaNowa.scene.vectors.find((v) => v.id === 'tb')).toMatchObject({ to: [2, 0, 0], constraint: 'tip' })
    expect(kolumnaNowa.scene.snaps[0]?.position).toEqual([2, 4, 0])
    for (const id of ['3.1.01', '3.1.02', '3.1.04', '3.1.05', '3.1.06', '3.1.07'] as const) {
      expect(przyklad(id).scene.axisComponents, id).toBe(true)
      expect(przyklad(id).narration.B, id).not.toMatch(/tensor/)
    }
    const quizyNormy = ['3.2.01', '3.2.01b', '3.2.01c'].map((id) => os.find((s) => s.id === id)!)
    expect(quizyNormy.map((s) => s.goal.type)).toEqual(['quiz', 'quiz', 'quiz'])
    expect(quizyNormy.map((s) => (s.goal.type === 'quiz' ? s.goal.correct : -1))).toEqual([1, 2, 3])
    for (const quiz of quizyNormy) {
      expect(quiz.narration.B.toLowerCase()).not.toMatch(/\d+[.,]\d+/)
      expect(quiz.scene.normalizeToggle).not.toBe(true)
    }
    const przedNorma = os.findIndex((s) => s.id === '3.2.02')
    expect(os.slice(0, przedNorma).some((s) => s.scene.normalizeToggle)).toBe(false)
    expect(os.find((s) => s.id === '3.2.02')?.scene.normalizeToggle).toBe(true)
    expect(os.find((s) => s.id === '3.2.02')?.scene.matrix?.normalized).not.toBe(true)
    expect(os.find((s) => s.id === '3.2.02')?.goal).toEqual({ type: 'toggle-normalize' })
    expect(os.find((s) => s.id === '3.2.02')?.goalLabel).toBe('włącz normalizację tabeli')
    expect(filled(3, '3')[0]?.narration.A).toMatch(/kąt prosty/)
    expect(getModule(3).steps[0]?.id).toBe('3.1.01')
    expect(getModule(3).steps[0]?.section).toMatch(/Iloczyn tensorowy/)
    expect(getModule(3).steps.some((step) => step.section.includes('Intensywność'))).toBe(false)
    expect(getModule(3).steps.find((step) => step.id === '3.3.03')?.scene.showScalar).not.toBe(true)
    expect(getModule(3).steps.find((step) => step.id === '3.3.03')?.goal.type).toBe('quiz')
    expect(getModule(3).steps.find((step) => step.id === '3.4.04')?.scene.showScalar).toBe(true)
    expect(getModule(3).steps.find((step) => step.id === '3.4.01')?.goal.type).toBe('dot-zero')
    const wektorowy = getModule(4).steps
    expect(wektorowy[0]?.id).toBe('4.0.01')
    expect(wektorowy[0]?.narration.A).toMatch(/płaszczyzny/)
    expect(wektorowy.filter((step) => step.id.startsWith('4.0.'))).toHaveLength(6)
    expect(getModule(4).steps.find((s) => s.id === '4.1.01')?.narration.A).toMatch(/skosie kratki/)
    const sciany = getModule(4).steps.find((s) => s.id === '4.3.02')!
    const yz = getModule(4).steps.find((s) => s.id === '4.3.03')!
    const xz = getModule(4).steps.find((s) => s.id === '4.3.04')!
    const xy = getModule(4).steps.find((s) => s.id === '4.3.05')!
    const strzalki = getModule(4).steps.find((s) => s.id === '4.3.06')!
    for (const step of [sciany, yz, xz, xy, strzalki]) {
      expect(step.scene.faceShadows, step.id).toBe(true)
      expect(step.scene.wallMinors, step.id).toBe(true)
    }
    expect(sciany.narration.A).toMatch(/karuzela/)
    expect(sciany.narration.B).toMatch(/kolumny Z i X/)
    expect(sciany.narration.C).toMatch(/parzyste permutacje/)
    expect(yz.narration.B).toMatch(/polem cienia/)
    expect(xz.narration.A).toMatch(/Karuzela osi/)
    expect(xz.narration.B).toMatch(/kolumn Z i X/)
    expect(xz.narration.B).toMatch(/\(a×b\)_y = a_z b_x − a_x b_z/)
    expect(xz.narration.B).not.toMatch(/−det/)
    expect(xz.narration.C).toMatch(/k×i = \+j/)
    expect(xz.scene.formula).toBe('(a×b)_y = +(a_z b_x − a_x b_z) = −2')
    expect(xy.narration.B).toMatch(/polem cienia/)
    expect(strzalki.narration.A).toMatch(/pola 4/)
    expect(filled(4, '4')[0]?.narration.A).toMatch(/rozpięta ramka/)
    expect(getModule(5).steps.find((s) => s.id === '5.2.01')?.narration.A).toMatch(/dnem pudełka/)
    const mixed = getModule(5).steps
    const s1 = mixed.find((step) => step.id === '5.1.01')!
    expect(s1.narration.A.trim().endsWith('i c.')).toBe(true)
    expect(s1.narration.B.trim().endsWith('i c.')).toBe(true)
    expect(s1.narration.C.trim().endsWith('i c.')).toBe(true)
    expect(s1.scene.sumGhost).toBe(false)
    expect(s1.scene.hideReadouts).toBe(true)
    expect(s1.scene.formula).toBeUndefined()
    expect(s1.scene.vectors.map((vector) => vector.id)).toEqual(['a', 'b', 'c'])
    const s2 = mixed.find((step) => step.id === '5.1.02')!
    expect(s2.narration.B).toMatch(/zorientowana objętość/)
    expect(s2.narration.B).toMatch(/Który zapis podaje/)
    expect(s2.goal).toMatchObject({ type: 'quiz', correct: 3, locked: true })
    expect(s2.goal.type === 'quiz' ? s2.goal.options : []).toHaveLength(6)
    expect(s2.goal.type === 'quiz' ? s2.goal.options[3] : '').toMatch(/a = \(0, 0, 1\)/)
    const locked = shuffleQuizOptions([s2], 3)[0]!
    expect(locked.goal).toMatchObject({ type: 'quiz', correct: 3 })
    const s3 = mixed.find((step) => step.id === '5.2.01')!
    expect(s3.scene.vectors.map((vector) => vector.id)).toEqual(['a', 'b', 'axb'])
    const axb = s3.scene.vectors.find((vector) => vector.id === 'axb')!
    expect(axb.color).toBe('#ffb020')
    expect(axb.from).toEqual([1.5, 0, 0.5])
    expect(axb.to).toEqual([1.5, 3, 0.5])
    expect(s3.narration.B).toMatch(/Wskaż a×b/)
    expect(s3.goal).toMatchObject({ type: 'quiz', correct: 0 })
    const s4 = mixed.find((step) => step.id === '5.2.02')!
    const axbCard = s4.scene.vectors.find((vector) => vector.id === 'axb')!
    expect(axbCard.bivector).toBe(true)
    expect(axbCard.bivectorAnchor).toBeUndefined()
    expect(s4.scene.parallelogram).toBeUndefined()
    expect(s4.scene.vectors.map((vector) => vector.id)).toEqual(['c', 'axb'])
    expect(s4.scene.sumGhost).toBe(false)
    expect(s4.scene.formula).toBe('a×b = (0, 3, 0)\n|a×b| = 3')
    expect(axbCard.color).toBe('#ffb020')
    expect(axbCard.from).toEqual([1.5, 0, 0.5])
    expect(axbCard.to).toEqual([1.5, 3, 0.5])
    expect(s4.goal).toEqual({ type: 'touch-all', ids: ['axb', 'bivector-axb'], ordered: true })
    expect(s4.narration.B).toMatch(/biwektor/)
    const s5 = mixed.find((step) => step.id === '5.2.03')!
    expect(s5.scene.bivectorToBase).toBe(true)
    expect(s5.scene.formula).toMatch(/V = 12/)
    expect(s5.scene.vectors.find((vector) => vector.id === 'axb')?.from).toEqual([1.5, 0, 0.5])
    expect(s5.scene.points.find((point) => point.id === 'lid-handle')?.marker).toBe('none')
    expect(s5.narration.B).toMatch(/kopię podstawy/)
    const s6 = mixed.find((step) => step.id === '5.2.04')!
    expect(s6.narration.B).not.toMatch(/12/)
    expect(s6.goal).toMatchObject({ type: 'quiz', correct: 0 })
    expect(s6.scene.hideReadouts).toBe(true)
    const s7 = mixed.find((step) => step.id === '5.3.01')!
    expect(s7.goal).toEqual({ type: 'triple-volume', mode: 'band', min: 7, max: 8, closed: true })
    expect(s7.scene.vectors.map((vector) => vector.constraint)).toEqual(['tip', 'tip', 'tip'])
    expect(s7.scene.releaseIntegerSnap).toBe(true)
    expect(s7.scene.tripleReadout).toBe('components')
    expect(s7.scene.parallelepiped).toBeTruthy()
    expect(s7.narration.B).toMatch(/połow/)
    const s8 = mixed.find((step) => step.id === '5.3.02')!
    expect(s8.scene.vectors.map((vector) => vector.constraint)).toEqual(['tip', 'tip', 'tip'])
    expect(s8.scene.releaseIntegerSnap).toBe(true)
    expect(s8.goal).toMatchObject({ type: 'triple-volume', mode: 'band', min: 24, max: 26 })
    expect(s8.narration.B).toMatch(/długość i kierunek/)
    const s9 = mixed.find((step) => step.id === '5.3.03')!
    expect(s9.goal).toEqual({ type: 'touch', id: 'height' })
    expect(s9.scene.points).toEqual([])
    expect(s9.scene.angleMark).toBe(true)
    expect(mixed.find((step) => step.id === '5.3.04')?.scene.angleMark).toBe(true)
    for (const id of ['5.3.05', '5.3.06', '5.3.07', '5.3.08']) {
      expect(mixed.find((step) => step.id === id)?.scene.angleMark, id).toBe(true)
    }
    expect(mixed.find((step) => step.id === '5.3.08')?.scene.tripleReadout).toBe('angle')
    const cut = mixed.find((step) => step.id === '5.4.01')!
    expect(cut.scene.division).toBe('cut')
    expect(cut.goal).toEqual({ type: 'touch', id: 'cut' })
    expect(cut.scene.tripleReadout).toBe('half')
    const polowki = mixed.find((step) => step.id === '5.4.02')!
    expect(polowki.scene.division).toBe('halves')
    expect(polowki.narration.B).toMatch(/połow/)
    const ostroslup = mixed.find((step) => step.id === '5.4.03')!
    expect(ostroslup.scene.division).toBe('pyramid')
    expect(ostroslup.narration.B).toMatch(/jedną trzecią/)
    expect(ostroslup.narration.B).toMatch(/wysokość/)
    const trzy = mixed.find((step) => step.id === '5.4.04')!
    expect(trzy.scene.division).toBe('three')
    expect(trzy.goal).toMatchObject({ type: 'touch-all', ids: ['solid-a', 'solid-b', 'solid-c'] })
    expect(polowki.goal).toMatchObject({ type: 'moved-any', ids: ['a', 'b', 'c'] })
    expect(ostroslup.goal).toEqual({ type: 'touch', id: 'tips' })
    expect(ostroslup.scene.vectors.map((vector) => vector.pick)).toEqual([false, false, false])
    const sarrusRuch = mixed.find((step) => step.id === '5.5.02')!
    expect(sarrusRuch.scene.sarrus).toBe('triple')
    expect(sarrusRuch.scene.integerSnap).toBe(true)
    expect(sarrusRuch.scene.vectors.map((vector) => vector.constraint)).toEqual(['tip', 'tip', 'tip'])
    expect(sarrusRuch.goalLabel).toBe('przesuń groty a, b albo c')
    expect(sarrusRuch.goal).toMatchObject({ type: 'moved-any', ids: ['a', 'b', 'c'] })
    expect(mixed.find((step) => step.id === '5.4.03')?.goalLabel).toBe(
      'dotknij płaszczyznę rozpiętą przez groty wektorów a, b i c',
    )
    expect(mixed.find((step) => step.id === '5.5.04')?.scene.tripleReadout).toBe('perm')
    expect(mixed.find((step) => step.id === '5.6.01')?.scene.tripleReadout).toBe('summary')
    const ulamki = mixed.find((step) => step.id === '5.4.05')!
    expect(ulamki.scene.division).toBe('fractions')
    expect(ulamki.goal).toMatchObject({ type: 'touch-all', ids: ['solid-1', 'solid-half', 'solid-sixth'], ordered: true })
    const boxQuiz = mixed.find((step) => step.id === '5.c.01')!
    expect(boxQuiz.narration.A).toMatch(/równoległościanu/)
    expect(boxQuiz.narration.A).not.toMatch(/\d/)
    expect(boxQuiz.goal).toMatchObject({ type: 'quiz', correct: 1 })
    if (boxQuiz.goal.type === 'quiz') expect(boxQuiz.goal.options[boxQuiz.goal.correct]).toBe('6')
    const longer = mixed.find((step) => step.id === '5.c.02')!
    if (longer.goal.type === 'quiz') expect(longer.goal.options[longer.goal.correct]).toBe('24')
    const obliqueQuiz = mixed.find((step) => step.id === '5.t.01')!
    if (obliqueQuiz.goal.type === 'quiz') expect(obliqueQuiz.goal.options[obliqueQuiz.goal.correct]).toBe('12')
    expect(filled(5, '5', 4).find((step) => step.id === '5.c.04')?.narration.A).toMatch(/czworościanu/)
  })

  it('moduły 3 i 4 mają cel przy każdym kroku i nie doklejają prozy ze wzoru', () => {
    for (const id of [3, 4] as const) {
      const steps = getModule(id).steps
      expect(steps.length, `moduł ${id}`).toBe(id === 3 ? 45 : 50)
      for (const step of steps) {
        expect(step.goalLabel?.trim(), step.id).toBeTruthy()
        expect(formulaNote(step), step.id).toBeNull()
      }
    }
    expect(getModule(3).steps.find((step) => step.id === '3.1.04')?.scene.formula).toBe('tr(a⊗b) = −2 + 2 + 0 = 0')
    expect(getModule(3).steps.find((step) => step.id === '3.1.05')?.scene.formula).toBe('aₓ bᵧ = 12, aᵧ bᵧ = 4')
    expect(getModule(4).steps.find((step) => step.id === '4.0.01')?.scene.formula).toBe('|λa| = |λ| |a|')
    expect(getModule(4).steps.find((step) => step.id === '4.4.03')?.scene.vectors.map((vector) => vector.id)).toEqual(['a', 'b'])
    expect(getModule(4).steps.find((step) => step.id === '4.3.03')?.scene.formula).toBe('(a×b)ₓ = aᵧ b_z − a_z bᵧ = 4')
  })

  it('moduł 1 chowa iloczyn skalarny i rysuje wektor b przy odejmowaniu', () => {
    const steps = getModule(1).steps
    for (const id of ['1.4.02', '1.4.02b', '1.4.07']) {
      expect(steps.find((step) => step.id === id)?.scene.hideReadouts, id).toBe(true)
    }
    const odejmowanie = steps.find((step) => step.id === '1.4.05')
    const b = odejmowanie?.scene.vectors.find((vector) => vector.id === 'b')
    expect(b?.to).toEqual([1, 2, 0])
    expect(b?.label).toBe('b')
    expect(odejmowanie?.scene.hideReadouts).toBe(true)
    expect(odejmowanie?.scene.sumGhost).toBe(false)
    const roznica = steps.find((step) => step.id === '1.e.10')
    expect(roznica?.scene.vectors.find((vector) => vector.id === 'b')?.to).toEqual([1, 1, 0])
    expect(roznica?.scene.sumGhost).toBe(false)

    const wskaz = steps.find((step) => step.id === '1.4.06')!
    expect(wskaz.scene.vectors.find((vector) => vector.id === 'a')?.pick).toBe(false)
    expect(wskaz.scene.vectors.find((vector) => vector.id === 'neg-b')?.pick).toBe(false)
    expect(wskaz.scene.vectors.find((vector) => vector.id === 'diff')?.label ?? '').toBe('')
    expect(wskaz.scene.sumGhost).toBe(false)
    const decoys = wskaz.scene.vectors.filter((vector) => vector.id !== 'diff' && vector.pick !== false)
    expect(decoys.length).toBeGreaterThanOrEqual(3)

    const witaj = steps.find((step) => step.id === '1.1.02')!
    expect(witaj.narration.B).toMatch(/Dotknij złotej sfery/)
    expect(witaj.hint).toBeUndefined()
    expect(witaj.scene.points.find((point) => point.id === 'p')?.color).toBe('#ff5a5a')
    expect(steps.find((step) => step.id === '1.1.05')?.hint).toBeUndefined()
    expect(steps.find((step) => step.id === '1.1.07')?.narration.B).toBe(
      'Oś igrek jest prostopadła do osi iks. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych, układ kartezjański.',
    )
    expect(steps.find((step) => step.id === '1.1.10')?.scene.formula).toBe('x = 2')
    expect(steps.find((step) => step.id === '1.2.05')?.scene.points.find((point) => point.label === 'B')?.position).toEqual([
      2, 3, 0,
    ])
    expect(steps.find((step) => step.id === '1.2.08')?.goalLabel).toBe('przeciągnij początek wektora do zaznaczonego punktu')
    expect(steps.find((step) => step.id === '1.2.10')?.hint).toBeUndefined()
    expect(steps.find((step) => step.id === '1.2.10')?.scene.formula).toBeUndefined()
    for (const id of ['1.3.01', '1.3.02', '1.3.03', '1.3.04', '1.3.05']) {
      const vectors = steps.find((step) => step.id === id)?.scene.vectors
      expect(vectors?.find((vector) => vector.id === 'original-a')?.pick, id).toBe(false)
      if (id !== '1.3.05') {
        expect(vectors?.find((vector) => vector.id === 'scaled-a'), id).toMatchObject({
          constraint: 'scale',
          grabAnchor: 'tip',
        })
      }
    }
    const przezZero = steps.find((step) => step.id === '1.e.16')
    expect(przezZero?.scene.vectors.find((vector) => vector.id === 'odwrot')).toMatchObject({
      constraint: 'scale',
      grabAnchor: 'tip',
    })
    expect(steps.find((step) => step.id === '1.3.03')?.goalLabel).toBe('przeciągnij koniec wektora do zaznaczonego punktu')
    expect(steps.find((step) => step.id === '1.3.03')?.hint).toBeUndefined()
    expect(steps.find((step) => step.id === '1.3.03')?.scene.formula).toBe('λa = (λ aₓ, λ aᵧ)')
    expect(steps.find((step) => step.id === '1.3.04')?.scene.formula).toBe('(-1)a = (- aₓ, - aᵧ)')
    const wprowadzenie = steps.find((step) => step.id === '1.4.01')!
    expect(wprowadzenie.scene.vectors.find((vector) => vector.id === 'b')?.to).toEqual([1, 2, 0])
    expect(wprowadzenie.scene.sumGhost).toBe(false)
    expect(wprowadzenie.scene.formula).toBe('a = (2, 1)\nb = (1, 2)')
    expect(steps.find((step) => step.id === '1.4.02')?.goalLabel).toBe('przeciągnij wektor b w zaznaczone miejsce')
    expect(steps.find((step) => step.id === '1.4.02')?.hint).toBeUndefined()
    expect(steps.find((step) => step.id === '1.4.04')?.scene.formula).toBe('O = (0, 0)')
    expect(steps.find((step) => step.id === '1.4.04')?.scene.formulaTitle).toBeUndefined()
    expect(steps.find((step) => step.id === '1.e.01')?.hint).toBeUndefined()
    expect(steps.find((step) => step.id === '1.e.08')?.scene.board).toBeUndefined()
    expect(steps.find((step) => step.id === '1.e.10')?.hint).toBeUndefined()
    expect(steps.find((step) => step.id === '1.e.13')?.hint).toBeUndefined()

    const para = steps.find((step) => step.id === '1.e.02')!
    expect(para.narration.C).not.toMatch(/\(3,\s*1\)/)
    expect(para.narration.A).toMatch(/trzy kroki w prawo/)

    const prosty = steps.find((step) => step.id === '1.e.05')!
    const pytanie = [prosty.narration.A, prosty.narration.B, prosty.narration.C, prosty.scene.board?.text ?? ''].join(' ')
    expect(pytanie).toMatch(/prostopad/)
    expect(pytanie).not.toMatch(/iloczyn skalarny/i)
    expect(pytanie).not.toMatch(/·/)
    expect(prosty.goal).toMatchObject({ type: 'quiz', correct: 0 })

    const pozniej = steps.find((step) => step.id === '1.e.15')!
    const tekst = [pozniej.narration.A, pozniej.narration.B, pozniej.narration.C, pozniej.scene.board?.text ?? ''].join(' ')
    expect(tekst).toMatch(/prostopad/)
    expect(tekst).not.toMatch(/iloczyn skalarny/i)
    expect(tekst).not.toMatch(/·/)

    for (const id of [1, 2] as const) {
      const labels = getModule(id).steps.flatMap((step) => step.scene.vectors.map((vector) => vector.label))
      expect(labels, `moduł ${id}`).not.toContain('zaczepiony')
      expect(labels, `moduł ${id}`).not.toContain('ślizgowy')
      expect(labels, `moduł ${id}`).not.toContain('swobodny')
      expect(labels).toContain('a(p)')
      expect(labels).toContain('a(ℓ)')
      expect(labels).not.toContain('a•')
      expect(labels).not.toContain('a‖')
      expect(labels).not.toContain('a′')
    }

    const przestrzen = getModule(2).steps
    expect(przestrzen.find((step) => step.id === '2.1.09')?.scene.rightHand).toBeUndefined()
    expect(przestrzen.find((step) => step.id === '2.1.02')?.scene.rightHand).toBe(true)
    const ustaw = przestrzen.find((step) => step.id === '2.1.08')!
    expect(ustaw.scene.points.find((point) => point.id === 'R-handle')?.label).toBeUndefined()
    expect(ustaw.scene.integerSnap).toBe(true)
    expect(ustaw.scene.snaps.length).toBeGreaterThanOrEqual(4)
    expect(ustaw.goal).toMatchObject({ type: 'snap', zoneId: 'R-ok' })
    expect(przestrzen.find((step) => step.id === '2.2.01')?.scene.vectors[0]?.constraint).toBe('carry')
    expect(przestrzen.find((step) => step.id === '2.2.01')?.scene.snaps[0]?.anchor).toBe('tip')
    expect(przestrzen.find((step) => step.id === '2.2.02')?.scene.vectors[0]?.constraint).toBe('spin')
    expect(przestrzen.find((step) => step.id === '2.2.05')?.title).toBe('Składowe wektora')
    expect(przestrzen.find((step) => step.id === '2.2.03')?.narration.C).toMatch(/a×b/)
    expect(przestrzen.find((step) => step.id === '2.2.12')?.scene.vectors.map((vector) => vector.label)).toEqual(['a(p)', 'a(ℓ)', 'a'])
    expect(przestrzen.find((step) => step.id === '2.2.05')?.narration.B).toMatch(/składowe/)
    expect(przestrzen.find((step) => step.id === '2.2.05')?.narration.B).toMatch(/początku układu/)
    expect(przestrzen.find((step) => step.id === '2.2.05')?.scene.formula).toMatch(/B − A/)
    const wPlaszczyznie = getModule(1).steps
    const modul = wPlaszczyznie.find((step) => step.id === '1.2.07')!
    expect(modul.scene.vectors.find((vector) => vector.id === 'v')?.from).toEqual([1, -1, 0])
    expect(modul.scene.vectors.find((vector) => vector.id === 'v')?.to).toEqual([3, 2, 0])
    expect(wPlaszczyznie.find((step) => step.id === '1.2.04')?.scene.formula).toBe(
      'B = (2, 3)\nO = (0, 0)\na = B − O = (2, 3) - (0, 0) = (2, 3)',
    )
    expect(wPlaszczyznie.find((step) => step.id === '1.2.05')?.scene.vectors.map((vector) => vector.label)).toEqual(['a', 'aᵧ', 'aₓ'])
    const skok = (vector: { from: number[]; to: number[] }) => vector.to.map((value, index) => value - vector.from[index])
    const teSame = wPlaszczyznie.find((step) => step.id === '1.2.10')!
    expect(teSame.scene.vectors.map((vector) => vector.label)).toEqual(['a(p)', 'a(ℓ)', 'a'])
    expect(teSame.scene.vectors.map((vector) => vector.constraint)).toEqual([undefined, 'line', 'free'])
    expect(teSame.scene.vectors.map(skok)).toEqual([[2, 3, 0], [2, 3, 0], [2, 3, 0]])
    expect(skok(wPlaszczyznie.find((step) => step.id === '1.2.09')!.scene.vectors[0]!)).toEqual(
      skok(wPlaszczyznie.find((step) => step.id === '1.2.08')!.scene.vectors[0]!),
    )
    const wZerze = przestrzen.find((step) => step.id === '2.2.11')!
    expect(wZerze.scene.formula).toBe('v = B − O = (1, 2, 2)')
    expect(wZerze.narration.B).toMatch(/składowe/)
    expect(wZerze.narration.B).toMatch(/współrzędnym punktu B/)
    const dlugosc = przestrzen.find((step) => step.id === '2.2.07')!
    expect(dlugosc.goal).toEqual({ type: 'touch', id: 'v' })
    expect(dlugosc.scene.vectors.length).toBeGreaterThanOrEqual(4)
    expect(przestrzen.find((step) => step.id === '2.2.08')?.narration.B).not.toMatch(/nieskończon/)
    expect(przestrzen.find((step) => step.id === '2.2.08')?.scene.vectors[0]?.constraint).toBe('pivot')
    expect(przestrzen.find((step) => step.id === '2.2.08')?.goal).toEqual({ type: 'touch', id: 'line-free' })
    const slizg = przestrzen.find((step) => step.id === '2.2.09')!
    expect(slizg.narration.B).toMatch(/początek układu/)
    expect(slizg.scene.snaps[0]?.position).toEqual([0, 0, 0])
    const typy = przestrzen.find((step) => step.id === '2.2.12')!
    expect(typy.scene.vectors.map((vector) => vector.constraint)).toEqual([undefined, 'line', 'free'])
    expect(typy.scene.vectors.map((vector) => vector.to.map((value, index) => value - vector.from[index]))).toEqual([
      [1, 2, 2],
      [1, 2, 2],
      [1, 2, 2],
    ])
    for (const id of ['2.3.04', '2.3.05', '2.3.06', '2.5.01', '2.5.02', '2.5.03', '2.5.08']) {
      expect(przestrzen.find((step) => step.id === id)?.scene.hideReadouts, id).toBe(true)
    }
    const dodawanie = przestrzen.find((step) => step.id === '2.3.05')!
    expect(dodawanie.narration.B).not.toMatch(/\(1,\s*3,\s*2\)/)
    expect(dodawanie.narration.B).toMatch(/poszczególne składowe osi/)
    expect(dodawanie.narration.B).toMatch(/Przesuń początek b na koniec a/)
    expect(dodawanie.narration.B).not.toMatch(/Sumę liczymy składowymi/)
    const roznica3d = przestrzen.find((step) => step.id === '2.3.07')!
    expect(roznica3d.scene.vectors.find((vector) => vector.id === 'b')?.label).toBe('b')
    expect(roznica3d.scene.vectors.find((vector) => vector.id === 'neg-b')?.label).toBe('−b')
    expect(roznica3d.scene.vectors.find((vector) => vector.id === 'b')?.pick).toBe(false)
    expect(roznica3d.scene.hideReadouts).toBe(true)
    const wynikRoznicy = przestrzen.find((step) => step.id === '2.3.08')!
    expect(wynikRoznicy.narration.B).not.toMatch(/czuje kolejność/)
    expect(wynikRoznicy.narration.B).toMatch(/nie jest przemienne/)
    const punkt = przestrzen.find((step) => step.id === '2.4.05')!
    expect(punkt.title).toMatch(/kombinacja/)
    expect(punkt.goal).toEqual({ type: 'continue' })
    expect(punkt.narration.B).toMatch(/kombinację liniową wersorów/)
    expect(punkt.scene.formula).toBe('P = (2, 1, 3) = 2i + j + 3k')
    expect(punkt.scene.bricks).toEqual({ i: 2, j: 1, k: 3 })
    const budowa = przestrzen.find((step) => step.id === '2.4.06')!
    expect(budowa.scene.vectors.find((vector) => vector.id === 'a')?.to).toEqual([2, 1, 3])
    expect(budowa.scene.bricks).toEqual({ i: 2, j: 1, k: 3 })
    const trojkat = przestrzen.find((step) => step.id === '2.5.02')!
    expect(trojkat.scene.versorMovie).toEqual({ mode: 'sum', a: { i: 2, j: 1, k: 1 }, b: { i: -1, j: 2, k: 1 } })
    expect(trojkat.scene.vectors.map((vector) => vector.id)).toEqual(['a', 'b'])
    const schodki = przestrzen.find((step) => step.id === '2.5.01')!
    expect(schodki.scene.vectors.map((vector) => vector.label)).toEqual(['2i', 'j', 'k', '−i', '2j', 'k', 'a', 'b'])
    const odejmowanieWersorow = przestrzen.find((step) => step.id === '2.5.07')!
    expect(odejmowanieWersorow.scene.versorMovie?.mode).toBe('diff')
    const kolejnosc = przestrzen.find((step) => step.id === '2.5.08')!
    expect(kolejnosc.scene.orderPaths).toBe(true)
    expect(kolejnosc.scene.vectors.map((vector) => vector.id)).toEqual(['a', 'b', 'c'])
    expect(kolejnosc.scene.vectors.every((vector) => vector.constraint === 'tip')).toBe(true)
    const shift = (id: string) => {
      const vector = kolejnosc.scene.vectors.find((item) => item.id === id)!
      return vector.to.map((value, index) => value - vector.from[index])
    }
    expect(shift('a')).toEqual([2, 0, 0])
    expect(shift('b')).toEqual([0, 2, 0])
    expect(shift('c')).toEqual([0, 0, 2])
    expect(kolejnosc.scene.vectors.find((vector) => vector.id === 'a')?.color).toBe('#ffd166')
    expect(kolejnosc.scene.vectors.find((vector) => vector.id === 'b')?.color).toBe('#66f0ff')
    expect(kolejnosc.scene.vectors.find((vector) => vector.id === 'c')?.color).toBe('#5dff8a')
    expect(kolejnosc.narration.B).toMatch(/Dodawanie wektorów jest łączne/)
    expect(kolejnosc.narration.A).toMatch(/Złoty odcinek to a/)
    const przeciwny = przestrzen.find((step) => step.id === '2.5.04')!
    expect(przeciwny.scene.versorMovie).toEqual({ mode: 'mirror', a: { i: -1, j: 2, k: 1 }, b: { i: 1, j: -2, k: -1 } })
    expect(przeciwny.narration.B).toMatch(/Przenieś początek −b na koniec b/)
    const zerowy = przestrzen.find((step) => step.id === '2.5.05')!
    expect(zerowy.scene.versorMovie?.mode).toBe('cancel')
    expect(zerowy.narration.B).toMatch(/wektor zerowy/)
    expect(odejmowanieWersorow.scene.vectors).toEqual([])
    expect(odejmowanieWersorow.narration.B).toMatch(/współczynniki przy tych samych wersorach/)
    expect(odejmowanieWersorow.scene.formula).toMatch(/2i − \(−i\) = 3i/)
    expect(trojkat.narration.A).toMatch(/\(2, 1, 1\)/)
    expect(trojkat.narration.A).toMatch(/2i \+ j \+ k/)
    expect(trojkat.narration.A).toMatch(/−i \+ 2j \+ k/)
    expect(trojkat.narration.B).toMatch(/Animacja przedstawia po kolei wersory a/)
    expect(trojkat.narration.B).toMatch(/Przesuń początek wektora b na koniec a/)
    expect(trojkat.narration.B).not.toMatch(/Dwie reprezentacje/)
    expect(trojkat.narration.C).toMatch(/\(−1, 2, 1\)/)
    expect(trojkat.goal).toEqual({ type: 'snap', objectId: 'b', zoneId: 'tri' })
    const sumaWersory = przestrzen.find((step) => step.id === '2.5.03')!
    expect(sumaWersory.narration.A).toMatch(/\(2, 1, 1\) = 2i \+ j \+ k/)
    expect(sumaWersory.narration.A).toMatch(/\(1, 3, 2\) = i \+ 3j \+ 2k/)
    expect(sumaWersory.narration.B).toMatch(/ścieżka prowadząca do końca wektora a \+ b/)
    expect(sumaWersory.narration.B).not.toMatch(/2î \+ ĵ \+ k̂/)
    expect(sumaWersory.narration.C).toMatch(/−i \+ 2j \+ k/)
    expect(sumaWersory.scene.formula).toBe('a + b = (1, 3, 2) = i + 3j + 2k')
    const q = przestrzen.find((step) => step.id === '2.1.06')!.scene.points[0]!
    expect(q.position).toEqual([-1, 2, -2])
    expect(q.drop).toBe(true)

    for (const step of steps.filter((item) => item.section === 'Ćwiczenia')) {
      const napis = [step.narration.A, step.narration.B, step.narration.C, step.scene.board?.text ?? ''].join(' ')
      expect(napis, step.id).not.toMatch(/iloczyn skalarny/i)
    }
    for (let seed = 1; seed <= 6; seed++) {
      for (const step of buildModule1(mulberry32(seed)).steps) {
        const napis = `${step.title} ${step.narration.A} ${step.narration.B} ${step.narration.C}`
        expect(napis, `${step.id}@${seed}`).not.toMatch(/iloczyn skalarny/i)
        expect(napis, `${step.id}@${seed}`).not.toMatch(/a ·/)
      }
    }
  })
})
