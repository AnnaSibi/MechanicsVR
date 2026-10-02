import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { describe, expect, it } from 'vitest'

const dir = join(dirname(fileURLToPath(import.meta.url)), '../../docs/mechanika')

const files = [
  '06-sily-i-linia-dzialania.yaml',
  '07-moment-sily-i-para.yaml',
  '08-rownowaga.yaml',
  '09-kinematyka-punktu.yaml',
  '10-ruch-krzywoliniowy.yaml',
  '11-cialo-sztywne.yaml',
  '12-zasady-newtona.yaml',
  '13-ped-i-poped.yaml',
  '14-praca-i-energia.yaml',
  '17-redukcja-ukladu-sil.yaml',
  '18-belka-i-reakcje.yaml',
  '19-rzut-ukosny.yaml',
  '20-toczenie-i-icr.yaml',
  '21-moment-pedu.yaml',
  '22-zderzenia.yaml',
  '23-most-dwuprzeslowy.yaml',
  '24-kratownica-metoda-wezlow.yaml',
  '25-rama-ciecie-w-przegubach.yaml',
  '26-redukcja-w-3d.yaml',
  '27-rownowaga-bryly-3d.yaml',
]

describe('lekcje mechaniki', () => {
  it('ma dwadzieścia plików ze spisu main', () => {
    const onDisk = readdirSync(dir).filter((name) => name.endsWith('.yaml')).sort()
    expect(onDisk).toEqual([...files].sort())
  })

  it('każdy krok ma narrację A/B/C, scenę i gest', () => {
    let steps = 0
    for (const file of files) {
      const doc = parse(readFileSync(join(dir, file), 'utf8')) as {
        id: number
        kroki: { id: string; narration: { A: string; B: string; C: string }; scene: { dim: number }; goal: { type: string } }[]
      }
      expect(doc.kroki.length).toBeGreaterThan(0)
      const seen = new Set<string>()
      for (const step of doc.kroki) {
        expect(seen.has(step.id)).toBe(false)
        seen.add(step.id)
        expect(typeof step.narration.A).toBe('string')
        expect(typeof step.narration.B).toBe('string')
        expect(typeof step.narration.C).toBe('string')
        expect(step.scene.dim === 2 || step.scene.dim === 3).toBe(true)
        expect(step.goal.type.length).toBeGreaterThan(0)
        steps += 1
      }
    }
    expect(steps).toBe(209)
  })
})
