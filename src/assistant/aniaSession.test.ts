import { describe, expect, it, vi } from 'vitest'
import { ANIA_AGENT_ID } from './aniaCopy'

vi.mock('./aniaCopy', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./aniaCopy')>()
  return { ...actual, ANIA_ENABLED: true }
})

const startSession = vi.fn()

vi.mock('@elevenlabs/client', () => ({
  Conversation: { startSession: (...args: unknown[]) => startSession(...args) },
}))

describe('sesja Ani', () => {
  it('łączy się przez WebRTC z publicznym agentem i nie dzwoni, dopóki ktoś nie kliknie', async () => {
    const setVolume = vi.fn()
    startSession.mockResolvedValue({
      sendContextualUpdate: vi.fn(),
      setVolume,
      endSession: vi.fn(async () => undefined),
    })
    const { openAniaSession } = await import('./aniaSession')
    expect(startSession).not.toHaveBeenCalled()
    const live = await openAniaSession(
      {
        modul: 'moduł',
        lekcja: 'lekcja',
        krok: '4.3.04',
        cel_kroku: 'Cel.',
        sciezka: 'A',
        tekst_kroku: 'Tekst.',
      },
      {},
    )
    expect(startSession).toHaveBeenCalledOnce()
    expect(startSession.mock.calls[0]?.[0]).toMatchObject({
      agentId: ANIA_AGENT_ID,
      connectionType: 'webrtc',
      dynamicVariables: { krok: '4.3.04', sciezka: 'A' },
    })
    live.setVolume(0.4)
    expect(setVolume).toHaveBeenCalledWith({ volume: 0.4 })
  })
})
