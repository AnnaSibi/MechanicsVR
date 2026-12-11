let speaking: SpeechSynthesisUtterance | null = null
let clip: HTMLAudioElement | null = null
let narrationVolume = 1

export function setSpeechVolume(volume: number): void {
  narrationVolume = Math.min(1, Math.max(0, volume))
  if (clip) clip.volume = narrationVolume
  if (speaking) speaking.volume = narrationVolume
}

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
  const u = new SpeechSynthesisUtterance(text.replace(/_([A-Za-z]+)/g, ' $1'))
  u.lang = 'pl-PL'
  u.rate = 1.02
  u.pitch = 1
  u.volume = narrationVolume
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
  if (clip) {
    clip.onended = null
    clip.onerror = null
    clip.pause()
    clip.src = ''
    clip = null
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function speakNarration(text: string, clipUrl: string | null, onEnd?: () => void): void {
  stopSpeech()
  if (!clipUrl || typeof Audio === 'undefined') {
    speakPolish(text, onEnd)
    return
  }
  const audio = new Audio(clipUrl)
  audio.volume = narrationVolume
  clip = audio
  let handed = false
  const fallback = () => {
    if (handed || clip !== audio) return
    handed = true
    clip = null
    speakPolish(text, onEnd)
  }
  audio.onended = () => {
    if (clip !== audio) return
    clip = null
    onEnd?.()
  }
  audio.onerror = fallback
  void audio.play().catch(fallback)
}

export function primeVoices(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.getVoices()
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices()
  }
}
