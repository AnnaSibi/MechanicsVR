import { describe, expect, it } from 'vitest'
import { LAMBDA_JUMP, LAMBDA_NUDGE, nudgeLambda } from './lambdaStep'

describe('skok λ', () => {
  it('mały krok to ±0.1, szybki to ±0.5', () => {
    expect(LAMBDA_NUDGE).toBeCloseTo(0.1)
    expect(LAMBDA_JUMP).toBeCloseTo(0.5)
    expect(nudgeLambda(1, 1)).toBeCloseTo(1.1)
    expect(nudgeLambda(1, -1)).toBeCloseTo(0.9)
    expect(nudgeLambda(1, 1, true)).toBeCloseTo(1.5)
    expect(nudgeLambda(0.2, -1, true)).toBeCloseTo(-0.3)
  })
})
