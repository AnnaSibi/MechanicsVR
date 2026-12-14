/** Mapowanie ścieżki B w module 4. Wartość null uruchamia syntezę bieżącego tekstu. */
import { publicUrl } from '../lib/publicUrl'
const CLIPS: readonly (readonly [string, string | null])[] = [
  ['4.0.01', '001'],
  ['4.0.02', '002'],
  ['4.0.03', '003'],
  ['4.0.04', '004'],
  ['4.0.05', '005'],
  ['4.0.06', '006'],
  ['4.1.01', '007'],
  ['4.1.02', '008'],
  ['4.1.03', '009'],
  ['4.1.04', '010'],
  ['4.1.05', '011'],
  ['4.2.01', '012'],
  ['4.2.02', '013'],
  ['4.2.03', null],
  ['4.2.04', '015'],
  ['4.3.01', '016'],
  ['4.3.02', null],
  ['4.3.03', '018'],
  ['4.3.04', null],
  ['4.3.05', '020'],
  ['4.3.06', '021'],
  ['4.3.07', '022'],
  ['4.3.08', '023'],
  ['4.3.09', '024'],
  ['4.3.10', '025'],
  ['4.3.11', '026'],
  ['4.3.12', '027'],
  ['4.3.13', '028'],
  ['4.4.01', '029'],
  ['4.4.02', '030'],
  ['4.4.03', '031'],
  ['4.4.04', '032'],
  ['4.i.01', '033'],
  ['4.c.01', '034'],
  ['4.c.02', '035'],
  ['4.i.02', '036'],
  ['4.c.03', '037'],
  ['4.c.04', '038'],
  ['4.i.03', '039'],
  ['4.c.05', '040'],
  ['4.c.06', '041'],
  ['4.i.04', '042'],
  ['4.c.07', '043'],
  ['4.c.08', '044'],
  ['4.i.05', '045'],
  ['4.c.09', '046'],
  ['4.c.10', '047'],
  ['4.i.06', '048'],
  ['4.c.11', '049'],
  ['4.c.12', '050'],
]

const byStep = new Map(CLIPS)

export function modul4NarrationClip(moduleId: number, path: string, track: string, stepId: string): string | null {
  if (moduleId !== 4 || path !== 'B' || track !== 'lesson') return null
  const file = byStep.get(stepId)
  return file ? publicUrl(`narracja/modul-4/${file}.mp3`) : null
}

export const modul4SciezkaBClips = CLIPS
