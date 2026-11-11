import { describe, expect, it } from 'vitest'
import { START_CHAPTER_ID } from './chapters'
import { getModule } from './index'
import { parseStudentConsultations } from './parseKurs'

describe('konsultacje studenckie', () => {
  it('czyta napis z YAML jako jedną osobę', () => {
    expect(getModule(1).konsultacjeStudenckie).toEqual([{ imie: 'Maria Bogusz' }])
    expect(getModule(5).subtitle).toBe('Iloczyn mieszany')
    expect(getModule(5).konsultacjeStudenckie).toEqual([{ imie: 'Maria Bogusz' }])
  })

  it('nie pokazuje linii, gdy pole jest puste', () => {
    expect(getModule(29).konsultacjeStudenckie).toEqual([])
    expect(getModule(22).konsultacjeStudenckie).toEqual([])
  })

  it('przyjmuje listę osób z opcjonalną notatką', () => {
    expect(
      parseStudentConsultations([
        { imie: 'Maria Bogusz' },
        { imie: '  Janina Nowak  ', notatka: '  uwagi do wersorów  ' },
        { imie: '   ' },
        '  Adam Lis  ',
      ]),
    ).toEqual([
      { imie: 'Maria Bogusz' },
      { imie: 'Janina Nowak', notatka: 'uwagi do wersorów' },
      { imie: 'Adam Lis' },
    ])
  })
})

describe('ekran startowy', () => {
  it('otwiera się na preliminariach matematycznych', () => {
    expect(START_CHAPTER_ID).toBe('I. Preliminaria matematyczne')
    expect(getModule(1).dzial).toBe(START_CHAPTER_ID)
  })
})
