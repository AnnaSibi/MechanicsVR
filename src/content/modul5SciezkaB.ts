/** Nagrania ścieżki B w lekcji modułu 5. */
import { publicUrl } from '../lib/publicUrl'
const CLIPS: readonly (readonly [string, string])[] = [
  ['5.1.01', '001'],
  ['5.1.02', '002'],
  ['5.2.01', '003'],
  ['5.2.02', '004'],
  ['5.2.03', '005'],
  ['5.2.04', '006'],
  ['5.3.01', '007'],
  ['5.3.02', '008'],
  ['5.3.03', '009'],
  ['5.3.04', '010'],
  ['5.3.05', '011'],
  ['5.3.06', '012'],
  ['5.3.07', '013'],
  ['5.3.08', '014'],
  ['5.4.01', '015'],
  ['5.4.02', '016'],
  ['5.4.03', '017'],
  ['5.4.04', '018'],
  ['5.4.05', '019'],
  ['5.5.01', '020'],
  ['5.5.02', '021'],
  ['5.5.03', '022'],
  ['5.5.04', '023'],
  ['5.6.01', '024'],
  ['5.c.01', '043'],
  ['5.c.02', '043'],
  ['5.t.01', '043'],
  ['5.c.04', '025'],
  ['5.t.02', '025'],
  ['5.t.03', '025'],
  ['5.t.04', '025'],
  ['5.c.07', '032'],
]

const byStep = new Map(CLIPS)

export function modul5NarrationClip(moduleId: number, path: string, track: string, stepId: string): string | null {
  if (moduleId !== 5 || path !== 'B' || track !== 'lesson') return null
  const file = byStep.get(stepId)
  return file ? publicUrl(`narracja/modul-5/${file}.mp3`) : null
}

export const modul5SciezkaBClips = CLIPS
