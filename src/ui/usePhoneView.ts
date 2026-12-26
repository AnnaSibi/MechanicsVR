import { useEffect, useState, useSyncExternalStore } from 'react'
import {
  enableOrientationFromGesture,
  orientationStatus,
  primeOrientation,
  subscribeOrientation,
  type OrientationStatus,
} from '../lab/orientationBus'
import { detectPhone, effectiveView, type ViewChoice } from '../lab/phoneWindowMath'
import { useSession } from '../store/session'

export function detectPhoneClient(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const narrow = window.matchMedia('(max-width: 900px)').matches || Math.min(window.innerWidth, window.innerHeight) <= 520
  return detectPhone({ ua: navigator.userAgent, coarse, narrow })
}

export function phoneNow(choice: ViewChoice = useSession.getState().viewChoice): boolean {
  return effectiveView(choice, detectPhoneClient()) === 'phone'
}

export function usePhoneView(): boolean {
  const choice = useSession((s) => s.viewChoice)
  const [detected, setDetected] = useState(detectPhoneClient)
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)')
    const narrow = window.matchMedia('(max-width: 900px)')
    const update = () => setDetected(detectPhoneClient())
    coarse.addEventListener('change', update)
    narrow.addEventListener('change', update)
    window.addEventListener('resize', update)
    update()
    return () => {
      coarse.removeEventListener('change', update)
      narrow.removeEventListener('change', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return effectiveView(choice, detected) === 'phone'
}

export function useOrientationAccess(enabled: boolean): {
  status: OrientationStatus
  allow: () => Promise<OrientationStatus>
} {
  const status = useSyncExternalStore(subscribeOrientation, orientationStatus, () => 'idle' as const)
  useEffect(() => {
    if (enabled) primeOrientation()
  }, [enabled])
  return { status, allow: enableOrientationFromGesture }
}
