import { describe, expect, it } from 'vitest'
import type { SceneSpec, Step } from '../curriculum/types'
import { dalejEnabled, equationCard, formulaNote, goalLine, lessonText } from './lessonCard'

const scene = (partial: Partial<SceneSpec>): SceneSpec =>
  ({
    dim: 2,
    axisRange: 4,
    showX: true,
    showY: true,
    showZ: false,
    ticksX: false,
    ticksY: false,
    ticksZ: false,
    origin: true,
    points: [],
    vectors: [],
    snaps: [],
    ...partial,
  }) as SceneSpec

describe('karta lekcji', () => {
  it('włącza Dalej po poprawnym geście, a przy czytaniu od razu', () => {
    expect(dalejEnabled({ type: 'continue' })).toBe(true)
    expect(dalejEnabled({ type: 'none' })).toBe(true)
    expect(dalejEnabled({ type: 'touch', id: 'origin' })).toBe(false)
    expect(dalejEnabled({ type: 'touch', id: 'origin' }, true)).toBe(true)
    expect(dalejEnabled({ type: 'snap', objectId: 'b', zoneId: 'z' })).toBe(false)
    expect(dalejEnabled({ type: 'quiz', options: ['a'], correct: 0 }, true)).toBe(true)
  })

  it('cel kroku bierze podpis kroku albo opis gestu', () => {
    const drag = {
      goal: { type: 'snap', objectId: 'b', zoneId: 'z' },
      goalLabel: 'przeciągnij koniec wektora do zaznaczonego punktu',
    } as Pick<Step, 'goal' | 'goalLabel'>
    expect(goalLine(drag)).toBe('Przeciągnij koniec wektora do zaznaczonego punktu.')
    expect(goalLine({ goal: { type: 'touch', id: 'origin' } })).toBe('Dotknij wskazany obiekt.')
  })

  it('niebieska ramka trzyma równanie, a złotej tablicy quizu nie pokazuje', () => {
    const withFormula = {
      goal: { type: 'continue' as const },
      scene: scene({ formula: 'a = (2, 1)', formulaTitle: 'Składowe', board: { id: 'b', title: 'Zadanie', text: 'a = (2, 1)' } }),
    }
    expect(equationCard(withFormula, true)).toBe('a = (2, 1)')
    expect(formulaNote(withFormula)).toBe('Składowe.')
    expect(equationCard(withFormula, false)).toBeNull()

    const boardOnly = {
      goal: { type: 'continue' as const },
      scene: scene({ board: { id: 'b', title: 'Zadanie', text: 'a = (3, 4)' } }),
    }
    expect(equationCard(boardOnly, true)).toBe('a = (3, 4)')

    const quiz = {
      goal: { type: 'quiz' as const, options: ['1'], correct: 0 },
      scene: scene({ board: { id: 'b', title: 'Przesuwna', text: '1 reakcja' } }),
    }
    expect(equationCard(quiz, true, ['|v| = 1.00'])).toBe('|v| = 1.00')

    const prose = {
      goal: { type: 'continue' as const },
      scene: scene({ formula: 'obrót wokół początku, długość bez zmian' }),
    }
    expect(equationCard(prose, true)).toBeNull()
    expect(formulaNote(prose)).toBe('obrót wokół początku, długość bez zmian.')
    expect(lessonText('Zdanie lekcji.', formulaNote(prose))).toBe(
      'Zdanie lekcji. obrót wokół początku, długość bez zmian.',
    )
    expect(lessonText('Zdanie lekcji.', null)).toBe('Zdanie lekcji.')

    const mixed = {
      goal: { type: 'continue' as const },
      scene: scene({ formula: 'a_n = 0  ⇒  prosta' }),
    }
    expect(equationCard(mixed, true)).toBe('a_n = 0')
    expect(formulaNote(mixed)).toBe('prosta.')

    const pair = {
      goal: { type: 'continue' as const },
      scene: scene({ formula: 'R_A = R_O,   M_A ≠ M_O' }),
    }
    expect(equationCard(pair, true)).toBe('R_A = R_O\nM_A ≠ M_O')
  })
})
