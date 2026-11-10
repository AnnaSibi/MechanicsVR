import type { ModuleDef } from './types'

/** Kolejność działów na ekranie startowym, zgodna ze spisem kursu. */
export const CHAPTERS: { id: string; short: string }[] = [
  { id: 'I. Preliminaria matematyczne', short: 'Matematyczne' },
  { id: 'Preliminaria fizyczne', short: 'Fizyczne' },
  { id: 'II. Statyka', short: 'Statyka' },
  { id: 'III. Kinematyka', short: 'Kinematyka' },
  { id: 'IV. Dynamika', short: 'Dynamika' },
]

/** Sala otwiera się na preliminariach matematycznych, lekcjach 01–05 i dalszych tego działu. */
export const START_CHAPTER_ID = 'I. Preliminaria matematyczne'

function lessonNumber(title: string): number {
  const match = title.match(/(\d+)/)
  return match ? Number(match[1]) : Number.POSITIVE_INFINITY
}

/** Lekcje jednego działu w kolejności „Moduł / Lekcja N”, nie według numeru pliku. */
export function modulesByChapter(modules: ModuleDef[]): { id: string; short: string; modules: ModuleDef[] }[] {
  return CHAPTERS.map((chapter) => ({
    id: chapter.id,
    short: chapter.short,
    modules: modules
      .filter((mod) => mod.dzial === chapter.id)
      .sort((a, b) => lessonNumber(a.title) - lessonNumber(b.title) || a.id - b.id),
  })).filter((chapter) => chapter.modules.length > 0)
}
