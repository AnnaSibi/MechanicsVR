import { useSyncExternalStore } from 'react'
import { stopSpeech } from '../lib/speech'
import {
  ANIA_ENABLED,
  ANIA_OFF_TOPIC,
  aniaContextText,
  aniaErrorMessage,
  aniaUserQuestion,
  applyAniaStepChange,
  isMathOrStemQuestion,
  type AniaVariables,
} from './aniaCopy'
import { openAniaSession, type AniaLive } from './aniaSession'
import { setAssistantActive } from './assistantGate'

export type AniaPhase = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error'

type AniaState = {
  phase: AniaPhase
  message: string | null
}

const listeners = new Set<() => void>()
let state: AniaState = { phase: 'idle', message: null }
let live: AniaLive | null = null
let generation = 0
let volume = 1
let pendingQuestion: string | null = null

function emit(next: AniaState) {
  state = next
  listeners.forEach((fn) => fn())
}

export function getAniaState(): AniaState {
  return state
}

export function subscribeAnia(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function useAnia(): AniaState {
  return useSyncExternalStore(subscribeAnia, getAniaState, getAniaState)
}

function applyVolume() {
  live?.setVolume(Math.min(1, Math.max(0, volume)))
}

export function setAniaOutputVolume(next: number): void {
  volume = next
  applyVolume()
}

export async function startAnia(variables: AniaVariables): Promise<void> {
  if (!ANIA_ENABLED) return
  if (state.phase === 'connecting' || state.phase === 'listening' || state.phase === 'speaking') return
  const token = ++generation
  await endLive()
  setAssistantActive(true)
  stopSpeech()
  emit({ phase: 'connecting', message: null })
  try {
    const session = await openAniaSession(variables, {
      onConnect: () => {
        if (token !== generation) return
        emit({ phase: 'listening', message: null })
        applyVolume()
        flushQuestion()
      },
      onDisconnect: () => {
        if (token !== generation) return
        live = null
        setAssistantActive(false)
        if (state.phase !== 'error') emit({ phase: 'idle', message: null })
      },
      onError: (message) => {
        if (token !== generation) return
        fail(token, aniaErrorMessage(message))
      },
      onMode: (mode) => {
        if (token !== generation) return
        if (mode === 'speaking') stopSpeech()
        emit({ phase: mode === 'speaking' ? 'speaking' : 'listening', message: null })
      },
      onStatus: (status) => {
        if (token !== generation) return
        if (status === 'connecting') emit({ phase: 'connecting', message: null })
      },
    })
    if (token !== generation) {
      await session.end()
      return
    }
    live = session
    applyVolume()
    flushQuestion()
  } catch (error) {
    pendingQuestion = null
    fail(token, aniaErrorMessage(error))
  }
}

function flushQuestion() {
  if (!pendingQuestion || !live?.sendUserMessage) return
  live.sendUserMessage(pendingQuestion)
  pendingQuestion = null
}

export async function askAnia(variables: AniaVariables, question: string): Promise<void> {
  if (!ANIA_ENABLED) return
  const trimmed = question.trim()
  if (!trimmed) return
  if (!isMathOrStemQuestion(trimmed)) {
    emit({
      phase: state.phase === 'speaking' || state.phase === 'listening' ? state.phase : 'idle',
      message: ANIA_OFF_TOPIC,
    })
    return
  }
  const spoken = aniaUserQuestion(trimmed)
  if (live && (state.phase === 'listening' || state.phase === 'speaking')) {
    live.sendUserMessage?.(spoken)
    return
  }
  pendingQuestion = spoken
  await startAnia(variables)
}

function fail(token: number, message: string) {
  if (token !== generation) return
  emit({ phase: 'error', message })
  void endLive()
  setAssistantActive(false)
}

async function endLive() {
  const session = live
  live = null
  if (!session) return
  try {
    await session.end()
  } catch {
    /* połączenie już zamknięte */
  }
}

export async function endAnia(): Promise<void> {
  generation += 1
  pendingQuestion = null
  setAssistantActive(false)
  await endLive()
  emit({ phase: 'idle', message: null })
}

export function syncAniaStep(variables: AniaVariables): void {
  if (!live || state.phase === 'idle' || state.phase === 'error' || state.phase === 'connecting') return
  const outcome = applyAniaStepChange(
    {
      sendContextualUpdate: live.sendContextualUpdate?.bind(live),
      end: () => {
        void endAnia()
      },
    },
    aniaContextText(variables),
  )
  if (outcome === 'end') emit({ phase: 'idle', message: null })
}
