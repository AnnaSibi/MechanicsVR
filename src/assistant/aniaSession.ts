import { ANIA_AGENT_ID, ANIA_ENABLED, type AniaVariables } from './aniaCopy'

export type AniaMode = 'speaking' | 'listening'
export type AniaLinkStatus = 'disconnected' | 'connecting' | 'connected' | 'disconnecting'

export type AniaLive = {
  sendContextualUpdate?: (text: string) => void
  sendUserMessage?: (text: string) => void
  setVolume: (volume: number) => void
  end: () => Promise<void>
}

export type AniaOpenHandlers = {
  onConnect?: () => void
  onDisconnect?: () => void
  onError?: (message: string) => void
  onMode?: (mode: AniaMode) => void
  onStatus?: (status: AniaLinkStatus) => void
}

/** SDK ładuje się dopiero przy kliknięciu, nie przy starcie aplikacji. Przy wyłączonej usłudze w ogóle się nie ładuje. */
export async function openAniaSession(variables: AniaVariables, handlers: AniaOpenHandlers): Promise<AniaLive> {
  if (!ANIA_ENABLED) throw new Error('Asystentka Ania jest wyłączona.')
  const { Conversation } = await import('@elevenlabs/client')
  const conversation = await Conversation.startSession({
    agentId: ANIA_AGENT_ID,
    connectionType: 'webrtc',
    dynamicVariables: variables,
    onConnect: () => handlers.onConnect?.(),
    onDisconnect: () => handlers.onDisconnect?.(),
    onError: (message) => handlers.onError?.(message),
    onModeChange: ({ mode }) => handlers.onMode?.(mode),
    onStatusChange: ({ status }) => handlers.onStatus?.(status),
  })
  return {
    sendContextualUpdate: (text) => conversation.sendContextualUpdate(text),
    sendUserMessage: (text) => conversation.sendUserMessage(text),
    setVolume: (volume) => conversation.setVolume({ volume }),
    end: () => conversation.endSession(),
  }
}
