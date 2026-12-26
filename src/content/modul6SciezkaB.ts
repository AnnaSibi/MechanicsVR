/** Mapowanie ścieżki B w module 6. Wartość null uruchamia syntezę bieżącego tekstu. */
export const MODUL6_STEP_IDS = [
  '6.1.01',
  '6.1.02',
  '6.1.03',
  '6.2.01',
  '6.2.02',
  '6.2.03',
  '6.3.01',
  '6.3.02',
  '6.3.03',
  '6.3.04',
  '6.4.01',
  '6.4.02',
  '6.4.03',
  '6.4.04',
  '6.5.01',
  '6.5.02',
  '6.5.03',
  '6.5.04',
] as const

const CLIPS: readonly (readonly [string, string | null])[] = [
  ['6.1.01', null],
  ['6.1.02', null],
  ['6.1.03', null],
  ['6.2.01', null],
  ['6.2.02', null],
  ['6.2.03', null],
  ['6.3.01', null],
  ['6.3.02', null],
  ['6.3.03', null],
  ['6.3.04', null],
  ['6.4.01', null],
  ['6.4.02', null],
  ['6.4.03', null],
  ['6.4.04', null],
  ['6.5.01', null],
  ['6.5.02', null],
  ['6.5.03', null],
  ['6.5.04', null],
]

const byStep = new Map(CLIPS)

export function modul6NarrationClip(moduleId: number, path: string, track: string, stepId: string): string | null {
  if (moduleId !== 6 || path !== 'B' || track !== 'lesson') return null
  if (!byStep.has(stepId)) return null
  return null
}

export const modul6SciezkaBClips = CLIPS
