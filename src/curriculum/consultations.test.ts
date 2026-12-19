import { describe, expect, it } from 'vitest'
import { START_CHAPTER_ID } from './chapters'
import { getModule } from './index'
import { parseStudentConsultations } from './parseKurs'

describe('konsultacje studenckie', () => {
  it('czyta napis z YAML jako jedną osobę', () => {
    expect(getModule(1).konsultacjeStudenckie).toEqual([{ imie: 'Maria Bogusz' }, { imie: 'Nina Sitnik' }])
    expect(getModule(2).konsultacjeStudenckie.map((person) => person.imie)).toEqual([
      'Maria Bogusz',
      'Ważny Wiktor',
      'Nina Sitnik',
    ])
    expect(getModule(3).konsultacjeStudenckie.map((person) => person.imie)).toEqual([
      'Maria Bogusz',
      'Ważny Wiktor',
      'Żmijewska Małgorzata',
      'Valellis Mateusz',
      'Końka Tomasz',
      'Dudek Tomasz',
      'Uziembło Kacper',
    ])
    expect(getModule(4).konsultacjeStudenckie.map((person) => person.imie)).toEqual([
      'Maria Bogusz',
      'Uziembło Kacper',
      'Końka Tomasz',
      'Dudek Tomasz',
      'Ważny Wiktor',
      'Żmijewska Małgorzata',
      'Valellis Mateusz',
    ])
    expect(getModule(5).subtitle).toBe('Iloczyn mieszany')
    expect(getModule(5).konsultacjeStudenckie.map((person) => person.imie)).toEqual([
      'Maria Bogusz',
      'Ważny Wiktor',
      'Valellis Mateusz',
      'Uziembło Kacper',
    ])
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
