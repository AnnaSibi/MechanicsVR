import type { Vec3 } from '../lib/vec'
import { xrStore } from './xr'

export type VrEnv = 'black' | 'passthrough' | 'story'

export const VR_ENVS: { id: VrEnv; label: string }[] = [
  { id: 'black', label: 'Czarne' },
  { id: 'passthrough', label: 'Pokój' },
  { id: 'story', label: 'Bajka' },
]

/** Na prawo od planszy, żeby nie zasłaniać osi X przy wektorach do x = 4. */
export const DEFAULT_HUD_POS: Vec3 = [1.3, 1.15, -1.65]

/** Mniejszy niż 1, żeby panel nie nachodził na oś. */
export const DEFAULT_HUD_SCALE = 0.75

/** Szerokość i wysokość karty w XrHud, przed skalą. */
export const HUD_PANEL_W = 1.24
export const HUD_PANEL_H = 1.96

export function sessionModeForEnv(env: VrEnv): 'immersive-ar' | 'immersive-vr' {
  return env === 'passthrough' ? 'immersive-ar' : 'immersive-vr'
}

export async function enterWithEnv(env: VrEnv): Promise<void> {
  const state = xrStore.getState()
  const wantAr = env === 'passthrough'
  const mode = state.mode
  if (wantAr && mode === 'immersive-ar') return
  if (!wantAr && mode === 'immersive-vr') return
  if (state.session) await state.session.end()
  if (wantAr) {
    await xrStore.enterAR()
    return
  }
  await xrStore.enterVR()
}
