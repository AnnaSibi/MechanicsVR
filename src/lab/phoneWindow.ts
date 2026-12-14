import { Euler, Matrix4, Quaternion, Vector3 } from 'three'

export type ViewChoice = 'auto' | 'desktop' | 'phone'

export const PHONE_TARGET: [number, number, number] = [0, 0.2, 0]

/** Ten sam punkt startowy co kamera pulpitu, żeby „Wyśrodkuj” wracało do znanego kadru. */
export const PHONE_EYE: Record<2 | 3, [number, number, number]> = {
  2: [6.6, 4.2, 11.2],
  3: [9.4, 6.6, 9.2],
}

const VIEW_KEY = 'mechanicsvr-widok'

export function isQuestUa(ua: string): boolean {
  return /Quest|OculusBrowser/i.test(ua)
}

/** Telefon: system mobilny albo gruby wskaźnik na wąskim ekranie. Quest zostaje pulpitem. */
export function detectPhone(input: { ua: string; coarse: boolean; narrow: boolean }): boolean {
  if (isQuestUa(input.ua)) return false
  if (/Android|iPhone|iPod|iPad|Windows Phone|Mobile/i.test(input.ua)) return true
  return input.coarse && input.narrow
}

export function effectiveView(choice: ViewChoice, detected: boolean): 'desktop' | 'phone' {
  if (choice === 'desktop') return 'desktop'
  if (choice === 'phone') return 'phone'
  return detected ? 'phone' : 'desktop'
}

export function readViewChoice(): ViewChoice {
  try {
    const raw = globalThis.localStorage?.getItem(VIEW_KEY)
    if (raw === 'desktop' || raw === 'phone' || raw === 'auto') return raw
  } catch {
    /* tryb prywatny */
  }
  return 'auto'
}

export function writeViewChoice(choice: ViewChoice): void {
  try {
    globalThis.localStorage?.setItem(VIEW_KEY, choice)
  } catch {
    /* tryb prywatny */
  }
}

const euler = new Euler()
const tilt = new Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2)
const zee = new Vector3(0, 0, 1)
const screenTurn = new Quaternion()
const eye = new Vector3()
const target = new Vector3()
const up = new Vector3(0, 1, 0)
const look = new Matrix4()

/**
 * Okno na scenę: obrót telefonu staje się obrotem kamery.
 * Kąt ekranu (pion / poziom) trzyma horyzont. Wzór jak w podglądzie 360°.
 */
export function deviceQuaternion(
  alphaDeg: number,
  betaDeg: number,
  gammaDeg: number,
  screenAngleDeg: number,
  out = new Quaternion(),
): Quaternion {
  const toRad = Math.PI / 180
  euler.set(betaDeg * toRad, alphaDeg * toRad, -gammaDeg * toRad, 'YXZ')
  out.setFromEuler(euler)
  out.multiply(tilt)
  screenTurn.setFromAxisAngle(zee, -screenAngleDeg * toRad)
  out.multiply(screenTurn)
  return out
}

export function lookQuaternion(
  from: readonly [number, number, number],
  at: readonly [number, number, number],
  out = new Quaternion(),
): Quaternion {
  eye.set(from[0], from[1], from[2])
  target.set(at[0], at[1], at[2])
  look.lookAt(eye, target, up)
  return out.setFromRotationMatrix(look)
}

/** Obrót z układu odniesienia czujnika do układu sceny po wyśrodkowaniu. */
export function offsetToMatch(device: Quaternion, desired: Quaternion, out = new Quaternion()): Quaternion {
  return out.copy(device).invert().premultiply(desired)
}

export function applyWindow(device: Quaternion, offset: Quaternion, out = new Quaternion()): Quaternion {
  return out.copy(device).premultiply(offset)
}
