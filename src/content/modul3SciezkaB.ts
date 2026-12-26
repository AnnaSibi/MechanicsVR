/** Mapowanie ścieżki B w module 3. Wartość null uruchamia syntezę bieżącego tekstu. */
import { publicUrl } from '../lib/publicUrl'
const CLIPS: readonly (readonly [string, string | null])[] = [
  ['3.1.01', '001'],
  ['3.1.02', '002'],
  ['3.1.03', '003'],
  ['3.1.04', '004'],
  ['3.1.05', '005'],
  ['3.1.06', '006'],
  ['3.1.07', '007'],
  ['3.1.08', '008'],
  ['3.2.01', '009'],
  ['3.2.01b', '010'],
  ['3.2.01c', '011'],
  ['3.2.02', '012'],
  ['3.2.03', '013'],
  ['3.2.04', '014'],
  ['3.2.05', '015'],
  ['3.3.01', '016'],
  ['3.3.02', '017'],
  ['3.3.03', '018'],
  ['3.3.04', '019'],
  ['3.3.05', '020'],
  ['3.4.01', '021'],
  ['3.4.02', '022'],
  ['3.4.03', '023'],
  ['3.4.04', '024'],
  ['3.4.05', '025'],
  ['3.4.06', '026'],
  ['3.4.07', '027'],
  ['3.i.01', '028'],
  ['3.c.01', '029'],
  ['3.c.02', null],
  ['3.i.02', '031'],
  ['3.c.03', null],
  ['3.c.04', null],
  ['3.i.03', '034'],
  ['3.c.05', '035'],
  ['3.c.06', '036'],
  ['3.i.04', '037'],
  ['3.c.07', '038'],
  ['3.c.08', null],
  ['3.i.05', null],
  ['3.c.09', null],
  ['3.c.10', null],
  ['3.i.06', '043'],
  ['3.c.11', null],
  ['3.c.12', null],
]

const byStep = new Map(CLIPS)

export function modul3NarrationClip(moduleId: number, path: string, track: string, stepId: string): string | null {
  if (moduleId !== 3 || path !== 'B' || track !== 'lesson') return null
  const file = byStep.get(stepId)
  return file ? publicUrl(`narracja/modul-3/${file}.mp3`) : null
}

export const modul3SciezkaBClips = CLIPS
