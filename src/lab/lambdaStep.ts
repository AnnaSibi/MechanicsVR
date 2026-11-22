/** Mały krok suwaka λ w panelu VR. */
export const LAMBDA_NUDGE = 0.1

/** Szybki skok λ, obok ±0.1. */
export const LAMBDA_JUMP = 0.5

export function nudgeLambda(lambda: number, direction: -1 | 1, jump = false): number {
  const step = jump ? LAMBDA_JUMP : LAMBDA_NUDGE
  return lambda + direction * step
}
