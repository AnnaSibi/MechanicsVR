// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

/** xr-standard: left X / right A. */
export const XR_STANDARD_FACE_BUTTON = 4
/** xr-standard trigger / select. */
export const XR_STANDARD_TRIGGER = 0

export type ButtonSample = {
  pressed: boolean
}

export function buttonPressed(button: ButtonSample | undefined, analogThreshold = 0.65): boolean {
  if (!button) return false
  if (button.pressed) return true
  const value = (button as ButtonSample & { value?: number }).value
  return typeof value === 'number' && value >= analogThreshold
}

export function leftXPressed(
  handedness: XRHandedness | undefined,
  gamepad: { buttons: ArrayLike<ButtonSample> } | null | undefined,
  mappedPressed?: boolean,
): boolean {
  if (handedness !== 'left') return false
  if (mappedPressed) return true
  return buttonPressed(gamepad?.buttons[XR_STANDARD_FACE_BUTTON])
}

export function triggerPressed(gamepad: { buttons: ArrayLike<ButtonSample> } | null | undefined, mappedPressed?: boolean): boolean {
  if (mappedPressed) return true
  return buttonPressed(gamepad?.buttons[XR_STANDARD_TRIGGER])
}

export type EdgeDetector = {
  prev: boolean
  lastFireMs: number
}

export function createEdgeDetector(): EdgeDetector {
  return { prev: false, lastFireMs: Number.NEGATIVE_INFINITY }
}

/** Rising edge with a short debounce so a held button fires once. */
export function consumeRisingEdge(
  detector: EdgeDetector,
  pressed: boolean,
  nowMs: number,
  debounceMs = 280,
): boolean {
  const fire = pressed && !detector.prev && nowMs - detector.lastFireMs >= debounceMs
  detector.prev = pressed
  if (fire) detector.lastFireMs = nowMs
  return fire
}
