/** Mapowanie ścieżki B w module 6. Wartość null uruchamia syntezę bieżącego tekstu. */
export const MODUL6_STEP_IDS = [
  '6.1.01',
  '6.1.02',
  '6.1.03',
  '6.1.04',
  '6.1.05',
  '6.2.01',
  '6.3.01',
  '6.4.01',
  '6.4.02',
  '6.4.03',
  '6.5.01',
  '6.6.01',
  '6.6.02',
  '6.6.03',
  '6.6.04',
  '6.7.01',
  '6.8.01',
  '6.9.01',
  '6.9.02',
  '6.9.03',
] as const

const CLIPS: readonly (readonly [string, string | null])[] = [
  ['6.1.01', null],
  ['6.1.02', null],
  ['6.1.03', null],
  ['6.1.04', null],
  ['6.1.05', null],
  ['6.2.01', null],
  ['6.3.01', null],
  ['6.4.01', null],
  ['6.4.02', null],
  ['6.4.03', null],
  ['6.5.01', null],
  ['6.6.01', null],
  ['6.6.02', null],
  ['6.6.03', null],
  ['6.6.04', null],
  ['6.7.01', null],
  ['6.8.01', null],
  ['6.9.01', null],
  ['6.9.02', null],
  ['6.9.03', null],
]

const byStep = new Map(CLIPS)

export function modul6NarrationClip(moduleId: number, path: string, track: string, stepId: string): string | null {
  if (moduleId !== 6 || path !== 'B' || track !== 'lesson') return null
  if (!byStep.has(stepId)) return null
  return null
}

export const modul6SciezkaBClips = CLIPS
