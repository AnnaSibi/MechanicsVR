let speaking: SpeechSynthesisUtterance | null = null

function pickPolishVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith('pl')) ??
    voices.find((v) => /polsk|poland/i.test(v.name))
  )
}

export function speakPolish(text: string, onEnd?: () => void): void {
  if (!text.trim() || typeof window === 'undefined' || !window.speechSynthesis) {
    onEnd?.()
    return
  }
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'pl-PL'
  u.rate = 1.02
  u.pitch = 1
  const voice = pickPolishVoice()
  if (voice) u.voice = voice
  u.onend = () => {
    if (speaking === u) speaking = null
    onEnd?.()
  }
  u.onerror = () => {
    if (speaking === u) speaking = null
    onEnd?.()
  }
  speaking = u
  window.speechSynthesis.speak(u)
}

export function stopSpeech(): void {
  speaking = null
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function primeVoices(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.getVoices()
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices()
  }
}
