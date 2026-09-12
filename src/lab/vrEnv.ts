import type { Vec3 } from '../lib/vec'
import { xrStore } from './xr'

export type VrEnv = 'black' | 'passthrough' | 'story'

export const VR_ENVS: { id: VrEnv; label: string }[] = [
  { id: 'black', label: 'Czarne' },
  { id: 'passthrough', label: 'Pokój' },
  { id: 'story', label: 'Bajka' },
]

export const DEFAULT_HUD_POS: Vec3 = [-0.68, 1.22, -1.52]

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
