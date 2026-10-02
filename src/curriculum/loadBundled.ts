import { modulesFromTexts } from './parseKurs'
import type { ModuleDef } from './types'

/** Lekcje z docs/kurs i docs/mechanika — ten sam plik, który redaguje się jako dokumentację kroku. */
export function loadBundledModules(): ModuleDef[] {
  const raw = {
    ...(import.meta.glob('../../docs/kurs/*.yaml', {
      eager: true,
      query: '?raw',
      import: 'default',
    }) as Record<string, string>),
    ...(import.meta.glob('../../docs/mechanika/*.yaml', {
      eager: true,
      query: '?raw',
      import: 'default',
    }) as Record<string, string>),
  }
  return modulesFromTexts(
    Object.entries(raw).map(([file, text]) => ({ file, text })),
    { requireAll: true },
  )
}
