import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AniaPromptField } from './AniaDock'
import { ANIA_ENABLED, ANIA_PAUSED, type AniaVariables } from './aniaCopy'
import { askAnia, endAnia, getAniaState, startAnia } from './aniaStore'
import { openAniaSession } from './aniaSession'

const startSession = vi.fn()

vi.mock('@elevenlabs/client', () => ({
  Conversation: { startSession: (...args: unknown[]) => startSession(...args) },
}))

const vars: AniaVariables = {
  modul: 'moduł',
  lekcja: 'lekcja',
  krok: '4.3.04',
  cel_kroku: 'Cel.',
  sciezka: 'B',
  tekst_kroku: 'Tekst.',
}

describe('wyłączona asystentka', () => {
  beforeEach(async () => {
    await endAnia()
    startSession.mockClear()
  })

  it('nie otwiera sesji ani przy starcie, ani przy pytaniu z matematyki', async () => {
    expect(ANIA_ENABLED).toBe(false)
    await startAnia(vars)
    await askAnia(vars, 'Czemu minor kolumn Z i X ma znak plus?')
    await expect(openAniaSession(vars, {})).rejects.toThrow(/wyłączona/)
    expect(startSession).not.toHaveBeenCalled()
    expect(getAniaState()).toEqual({ phase: 'idle', message: null })
  })

  it('zostawia pole pod celem kroku, ale nie da się go wysłać', () => {
    const html = renderToStaticMarkup(createElement(AniaPromptField))
    expect(html).toContain('Pytanie do Ani')
    expect(html).toContain('Zapytaj')
    expect(html).toContain(ANIA_PAUSED)
    expect(html).toContain('disabled')
  })
})
