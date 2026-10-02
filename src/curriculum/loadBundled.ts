import { modulesFromTexts } from './parseKurs'
import type { ModuleDef } from './types'

/** Teoria lekcji: docs/lekcje/*-teoria.yaml. Pliki *-cwiczenia.yaml sala pomija. */
export function loadBundledModules(): ModuleDef[] {
  const raw = import.meta.glob('../../docs/lekcje/*-teoria.yaml', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as Record<string, string>
  return modulesFromTexts(
    Object.entries(raw).map(([file, text]) => ({ file, text })),
    { requireAll: true },
  )
}
