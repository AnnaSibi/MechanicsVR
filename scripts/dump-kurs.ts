/**
 * Jednorazowy zrzut kroków z module1.ts–module5.ts do docs/lekcje/*-teoria.yaml.
 * Po pierwszym zrzucie źródłem jest YAML. Nie odpalaj tego skryptu na plikach już poprawianych ręcznie.
 *
 *   npx --yes tsx scripts/dump-kurs.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stringify } from 'yaml'
import { module1Steps } from '../src/curriculum/module1'
import { module2Steps } from '../src/curriculum/module2'
import { module3Steps } from '../src/curriculum/module3'
import { module4Steps } from '../src/curriculum/module4'
import { module5Steps } from '../src/curriculum/module5'
import { parseKursDocument } from '../src/curriculum/parseKurs'
import type { Step } from '../src/curriculum/types'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'docs', 'lekcje')

const modules: { id: number; title: string; subtitle: string; color: string; file: string; steps: Step[] }[] = [
  { id: 1, title: 'Moduł 1', subtitle: 'Wektory w R²', color: '#66f0ff', file: '01-preliminaria-matematyczne-01-wektory-w-r2-teoria.yaml', steps: module1Steps },
  { id: 2, title: 'Moduł 2', subtitle: 'Wektory w R³ i wersory', color: '#ffd166', file: '01-preliminaria-matematyczne-02-wektory-w-r3-teoria.yaml', steps: module2Steps },
  { id: 3, title: 'Moduł 3', subtitle: 'Iloczyn skalarny', color: '#ff8ad4', file: '01-preliminaria-matematyczne-03-iloczyn-skalarny-teoria.yaml', steps: module3Steps },
  { id: 4, title: 'Moduł 4', subtitle: 'Iloczyn wektorowy', color: '#5dff8a', file: '01-preliminaria-matematyczne-04-iloczyn-wektorowy-teoria.yaml', steps: module4Steps },
  { id: 5, title: 'Moduł 5', subtitle: 'Iloczyn mieszany', color: '#5aa7ff', file: '01-preliminaria-matematyczne-05-iloczyn-mieszany-teoria.yaml', steps: module5Steps },
]

function plain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function canon(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canon)
  if (value && typeof value === 'object') {
    const src = value as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const key of Object.keys(src).sort()) {
      if (src[key] !== undefined) out[key] = canon(src[key])
    }
    return out
  }
  return value
}

const header = `# Źródło kroków tej lekcji. Aplikacja czyta ten plik przy starcie.
# Korekta: narracja (A młodzież, B student, C student+), cel (interakcja), scena.
# Opis pól: docs/lekcje/README.md
# Nie odtwarzaj tego pliku skryptem dump-kurs.ts po ręcznej korekcie.

`

mkdirSync(outDir, { recursive: true })

for (const mod of modules) {
  const steps = plain(mod.steps)
  const body = stringify(
    {
      id: mod.id,
      title: mod.title,
      subtitle: mod.subtitle,
      color: mod.color,
      kroki: steps,
    },
    { lineWidth: 0 },
  )
  const text = header + body
  const file = join(outDir, mod.file)
  writeFileSync(file, text)
  const back = parseKursDocument(text, mod.file)
  const got = JSON.stringify(canon(back.steps))
  const want = JSON.stringify(canon(steps))
  if (got !== want) {
    const n = Math.min(got.length, want.length)
    let i = 0
    while (i < n && got[i] === want[i]) i += 1
    throw new Error(`Rozjazd po odczycie ${mod.file} przy znaku ${i}:\n${got.slice(i, i + 180)}\n---\n${want.slice(i, i + 180)}`)
  }
  console.log(`${mod.file}: ${steps.length} kroków, odczyt zgodny`)
}
