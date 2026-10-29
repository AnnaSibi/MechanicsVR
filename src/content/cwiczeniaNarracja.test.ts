import { describe, expect, it } from 'vitest'
import { buildModule1 } from '../exercises/module1'
import { buildModule2 } from '../exercises/module2'
import { buildModule3 } from '../exercises/module3'
import { buildModule4 } from '../exercises/module4'
import { buildModule5 } from '../exercises/module5'
import { mulberry32 } from '../exercises/rng'
import { practiceNarrationClip } from './cwiczeniaNarracja'

describe('nagrania ćwiczeń', () => {
  it('podkłada pierwsze zdanie modułu 1 i ostatnie modułu 5', () => {
    expect(practiceNarrationClip(1, 'practice', '1.1')).toBe('/narracja/cwiczenia/m1/001.mp3')
    expect(practiceNarrationClip(5, 'practice', 'm5-loop-5')).toBe('/narracja/cwiczenia/m5/035.mp3')
    expect(practiceNarrationClip(1, 'lesson', '1.1')).toBeNull()
    expect(practiceNarrationClip(9, 'practice', '1.1')).toBeNull()
  })

  it('ziarno nagrania czyta kolejne linie pliku narracji', () => {
    const bundled = import.meta.glob('../../docs/narracja-cwiczenia-1-5.txt', {
      eager: true,
      query: '?raw',
      import: 'default',
    }) as Record<string, string>
    const text = Object.values(bundled)[0] ?? ''
    const blocks = text
      .replace(/\r/g, '')
      .trim()
      .split('\n\n')
      .map((block) => block.split('\n').map((line) => line.trim()).filter(Boolean))
    const banks = [buildModule1, buildModule2, buildModule3, buildModule4, buildModule5].map((build) =>
      build(mulberry32(7)).steps.map((step) => step.narration.B.replace(/\s+/g, ' ').trim()),
    )
    expect(banks.map((steps) => steps.length)).toEqual(blocks.map((lines) => lines.length))
    for (let module = 0; module < banks.length; module++) {
      expect(banks[module], `moduł ${module + 1}`).toEqual(blocks[module])
    }
  })
})
