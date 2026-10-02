import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { modulesFromTexts } from '../src/curriculum/parseKurs'
import type { ModuleDef } from '../src/curriculum/types'

/** Odczyt teorii z docs/lekcje. Pomija *-cwiczenia.yaml. Aplikacja bierze te same pliki przez Vite. */
export function loadKursDir(dir: string): ModuleDef[] {
  const names = readdirSync(dir).filter(
    (name) => (name.endsWith('.yaml') || name.endsWith('.yml')) && !name.includes('-cwiczenia.'),
  )
  return modulesFromTexts(
    names.map((name) => ({
      file: name,
      text: readFileSync(join(dir, name), 'utf8'),
    })),
  )
}
