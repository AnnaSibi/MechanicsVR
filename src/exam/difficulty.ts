import type { PathId } from '../curriculum/types'

export const EXAM_LENGTH = 10

export const EXAM_DIFFICULTY: Record<PathId, { label: string; blurb: string }> = {
  A: {
    label: 'łagodny',
    blurb: 'Plansza R², obrazki i proste strzałki — bez wzorów.',
  },
  B: {
    label: 'standard',
    blurb: 'R³, liczby całkowite, iloczyn skalarny i wektorowy.',
  },
  C: {
    label: 'wymagający',
    blurb: 'Wersory, Sarrus, iloczyn mieszany i klasyfikacja wyrażeń.',
  },
}
