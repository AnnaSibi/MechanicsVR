import { describe, expect, it } from 'vitest'
import { getModule } from './index'

const spoken = (moduleId: 1 | 2 | 3 | 4 | 5) =>
  getModule(moduleId).steps.filter((s) => s.narration.A.trim().length > 0)

describe('trzy poziomy TTS', () => {
  it('rozdziela młodzież / student / student+ na każdym module', () => {
    for (const id of [1, 2, 3, 4, 5] as const) {
      const steps = spoken(id)
      const split = steps.filter((s) => s.narration.A !== s.narration.B || s.narration.B !== s.narration.C)
      expect(split.length / steps.length).toBeGreaterThan(0.7)
    }
  })

  it('na ścieżce B w module 3 nie mówi „tensor”', () => {
    const text = spoken(3)
      .map((s) => s.narration.B)
      .join(' ')
      .toLowerCase()
    expect(text).not.toMatch(/tensor/)
  })

  it('na ścieżce A w modułach 4–5 unika żargonu tomu', () => {
    const text = [...spoken(4), ...spoken(5)]
      .map((s) => s.narration.A)
      .join(' ')
      .toLowerCase()
    expect(text).not.toMatch(/tensor/)
    expect(text).not.toMatch(/biwektor/)
    expect(text).not.toMatch(/sarrus/)
    expect(text).not.toMatch(/frobenius/)
  })

  it('ścieżka C w module 3 zachowuje a⊗b i ślad', () => {
    const text = spoken(3)
      .map((s) => s.narration.C)
      .join(' ')
    expect(text).toMatch(/a⊗b|iloczyn tensorowy/)
    expect(text.toLowerCase()).toMatch(/ślad/)
  })

  it('młodzież słyszy ramkę i pudełko, student+ — tom', () => {
    const kids4 = spoken(4)
      .map((s) => s.narration.A)
      .join(' ')
    const plus4 = spoken(4)
      .map((s) => s.narration.C)
      .join(' ')
    const kids5 = spoken(5)
      .map((s) => s.narration.A)
      .join(' ')
    const plus5 = spoken(5)
      .map((s) => s.narration.C)
      .join(' ')
    expect(kids4).toMatch(/ramk/)
    expect(plus4).toMatch(/biwektor|a∧b|Sarrus/)
    expect(kids5).toMatch(/pudełk/)
    expect(plus5).toMatch(/równoległościan|iloczyn mieszany/)
  })
})
