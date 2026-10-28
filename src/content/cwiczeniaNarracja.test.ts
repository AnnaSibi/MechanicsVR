import { describe, expect, it } from 'vitest'
import { practiceNarrationClip } from './cwiczeniaNarracja'

describe('nagrania ćwiczeń', () => {
  it('podkłada pierwsze zdanie modułu 1 i ostatnie modułu 5', () => {
    expect(practiceNarrationClip(1, 'practice', '1.1')).toBe('/narracja/cwiczenia/m1/001.mp3')
    expect(practiceNarrationClip(5, 'practice', 'm5-loop-5')).toBe('/narracja/cwiczenia/m5/035.mp3')
    expect(practiceNarrationClip(1, 'lesson', '1.1')).toBeNull()
    expect(practiceNarrationClip(9, 'practice', '1.1')).toBeNull()
  })
})
