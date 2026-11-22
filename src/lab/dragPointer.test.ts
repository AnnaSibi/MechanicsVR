import { describe, expect, it } from 'vitest'
import { sameDragPointer } from './dragPointer'

describe('wskaźnik przeciągania', () => {
  it('przyjmuje tylko pointerId, który rozpoczął gest', () => {
    expect(sameDragPointer(null, 1)).toBe(false)
    expect(sameDragPointer(4, 4)).toBe(true)
    expect(sameDragPointer(4, 7)).toBe(false)
  })
})
