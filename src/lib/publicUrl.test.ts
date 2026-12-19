// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'
import { publicUrl } from './publicUrl'

describe('publicUrl', () => {
  it('dokleja BASE_URL i nie zostawia podwójnego ukośnika', () => {
    const base = import.meta.env.BASE_URL || '/'
    expect(publicUrl('/narracja/modul-1/001.mp3')).toBe(`${base}narracja/modul-1/001.mp3`)
    expect(publicUrl('fonts/NotoSans.ttf')).toBe(`${base}fonts/NotoSans.ttf`)
    expect(publicUrl('/wydzial-mechatroniki.png').includes('//wydzial')).toBe(false)
    expect(publicUrl('/enhance.png').includes('//enhance')).toBe(false)
  })
})
