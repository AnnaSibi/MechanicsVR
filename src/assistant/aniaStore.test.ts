import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ANIA_OFF_TOPIC } from './aniaCopy'
import { askAnia, endAnia, getAniaState, setAniaOutputVolume, startAnia, syncAniaStep } from './aniaStore'

vi.mock('./aniaCopy', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./aniaCopy')>()
  return { ...actual, ANIA_ENABLED: true }
})

const session = {
  sendContextualUpdate: vi.fn(),
  sendUserMessage: vi.fn(),
  setVolume: vi.fn(),
  end: vi.fn(async () => undefined),
}

vi.mock('./aniaSession', () => ({
  openAniaSession: vi.fn(async (_variables: unknown, handlers: { onConnect?: () => void }) => {
    handlers.onConnect?.()
    return session
  }),
}))

vi.mock('../lib/speech', () => ({
  stopSpeech: vi.fn(),
}))

describe('sterowanie rozmową', () => {
  beforeEach(async () => {
    await endAnia()
    session.sendContextualUpdate.mockClear()
    session.sendUserMessage.mockClear()
    session.setVolume.mockClear()
    session.end.mockClear()
  })

  it('ustawia głośność na żywej sesji i nie otwiera drugiej', async () => {
    const vars = {
      modul: 'moduł',
      lekcja: 'lekcja',
      krok: '1.1.01',
      cel_kroku: 'Cel.',
      sciezka: 'B' as const,
      tekst_kroku: 'Tekst.',
    }
    await startAnia(vars)
    setAniaOutputVolume(0.25)
    expect(session.setVolume).toHaveBeenCalledWith(0.25)
    await startAnia(vars)
    const { openAniaSession } = await import('./aniaSession')
    expect(openAniaSession).toHaveBeenCalledTimes(1)
  })

  it('przy nowym kroku wysyła kontekst, a nie zaczyna rozmowy od nowa', async () => {
    await startAnia({
      modul: 'moduł',
      lekcja: 'lekcja',
      krok: '4.3.04',
      cel_kroku: 'Cel.',
      sciezka: 'C',
      tekst_kroku: 'Stary tekst.',
    })
    syncAniaStep({
      modul: 'moduł',
      lekcja: 'lekcja',
      krok: '4.3.05',
      cel_kroku: 'Nowy cel.',
      sciezka: 'C',
      tekst_kroku: 'Nowy tekst.',
    })
    expect(session.sendContextualUpdate).toHaveBeenCalledOnce()
    expect(String(session.sendContextualUpdate.mock.calls[0]?.[0])).toContain('4.3.05')
    expect(session.end).not.toHaveBeenCalled()
  })

  it('pytania spoza matematyki nie otwierają rozmowy', async () => {
    const { openAniaSession } = await import('./aniaSession')
    vi.mocked(openAniaSession).mockClear()
    await askAnia(
      {
        modul: 'moduł',
        lekcja: 'lekcja',
        krok: '1.1.01',
        cel_kroku: 'Cel.',
        sciezka: 'A',
        tekst_kroku: 'Tekst.',
      },
      'Jaka jest pogoda?',
    )
    expect(openAniaSession).not.toHaveBeenCalled()
    expect(getAniaState().message).toBe(ANIA_OFF_TOPIC)
  })
})
