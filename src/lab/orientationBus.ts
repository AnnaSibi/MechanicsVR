export type OrientationStatus = 'idle' | 'need-gesture' | 'granted' | 'denied' | 'unsupported' | 'absent'

export type OrientationSample = {
  alpha: number
  beta: number
  gamma: number
  screenAngle: number
}

type PermEvent = { requestPermission?: () => Promise<'granted' | 'denied'> }

let status: OrientationStatus = 'idle'
let sample: OrientationSample | null = null
let sampleAt = 0
let bound = false
const listeners = new Set<() => void>()
let driving = false
const drivingListeners = new Set<() => void>()

function publish(next: OrientationStatus) {
  if (status === next) return
  status = next
  listeners.forEach((fn) => fn())
}

export function orientationStatus(): OrientationStatus {
  return status
}

export function subscribeOrientation(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function readOrientation(): OrientationSample | null {
  return sample
}

export function orientationFresh(now = typeof performance !== 'undefined' ? performance.now() : 0): boolean {
  return sample != null && now - sampleAt < 800
}

export function phoneDriving(): boolean {
  return driving
}

export function setPhoneDriving(next: boolean): void {
  if (driving === next) return
  driving = next
  drivingListeners.forEach((fn) => fn())
}

export function subscribePhoneDriving(fn: () => void): () => void {
  drivingListeners.add(fn)
  return () => drivingListeners.delete(fn)
}

export function screenAngleDeg(): number {
  if (typeof window === 'undefined') return 0
  const angle = window.screen?.orientation?.angle
  if (typeof angle === 'number') return angle
  const legacy = (window as Window & { orientation?: number }).orientation
  return typeof legacy === 'number' ? legacy : 0
}

export function orientationNeedsGesture(): boolean {
  if (typeof DeviceOrientationEvent === 'undefined') return false
  return typeof (DeviceOrientationEvent as unknown as PermEvent).requestPermission === 'function'
}

function onDeviceOrientation(event: DeviceOrientationEvent) {
  if (event.beta == null || event.gamma == null) return
  sample = {
    alpha: event.alpha ?? 0,
    beta: event.beta,
    gamma: event.gamma,
    screenAngle: screenAngleDeg(),
  }
  sampleAt = performance.now()
  if (status === 'absent' || status === 'need-gesture' || status === 'idle') publish('granted')
}

function onScreenTurn() {
  if (!sample) return
  sample = { ...sample, screenAngle: screenAngleDeg() }
  sampleAt = performance.now()
}

function bind() {
  if (bound || typeof window === 'undefined') return
  bound = true
  window.addEventListener('deviceorientation', onDeviceOrientation)
  window.addEventListener('orientationchange', onScreenTurn)
  window.screen?.orientation?.addEventListener('change', onScreenTurn)
}

async function askGated(): Promise<'granted' | 'denied'> {
  const ctors = [DeviceOrientationEvent, typeof DeviceMotionEvent !== 'undefined' ? DeviceMotionEvent : undefined]
  for (const ctor of ctors) {
    if (!ctor) continue
    const request = (ctor as unknown as PermEvent).requestPermission
    if (typeof request !== 'function') continue
    try {
      const result = await request.call(ctor)
      if (result !== 'granted') return 'denied'
    } catch {
      return 'denied'
    }
  }
  return 'granted'
}

function watchForSilence() {
  window.setTimeout(() => {
    if (!sample && status === 'granted') publish('absent')
  }, 1800)
}

/** Bez gestu: na iOS tylko oznacza, że trzeba nacisnąć przycisk. Na Androidzie zaczyna nasłuch. */
export function primeOrientation(): void {
  if (typeof window === 'undefined') return
  if (typeof DeviceOrientationEvent === 'undefined') {
    publish('unsupported')
    return
  }
  if (orientationNeedsGesture()) {
    if (status === 'idle') publish('need-gesture')
    return
  }
  bind()
  if (status === 'idle' || status === 'need-gesture') publish('granted')
  watchForSilence()
}

/** Wołane z kliknięcia. Na iOS i na Androidzie z bramką prosi o czujniki. */
export async function enableOrientationFromGesture(): Promise<OrientationStatus> {
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
    publish('unsupported')
    return 'unsupported'
  }
  if (orientationNeedsGesture()) {
    const answer = await askGated()
    if (answer !== 'granted') {
      publish('denied')
      return 'denied'
    }
  }
  bind()
  publish('granted')
  watchForSilence()
  return 'granted'
}
