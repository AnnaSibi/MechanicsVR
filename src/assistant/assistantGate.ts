import { stopSpeech } from '../lib/speech'

let active = false

export function isAssistantActive(): boolean {
  return active
}

export function setAssistantActive(next: boolean): void {
  active = next
  if (next) stopSpeech()
}
