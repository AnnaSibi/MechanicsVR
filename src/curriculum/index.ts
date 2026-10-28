import { loadBundledModules } from './loadBundled'
import type { ModuleId } from './types'

export { PATHS } from './paths'

/** Kroki lekcji pochodzą z docs/lekcje/*-teoria.yaml, nie z module1.ts–module5.ts. */
export const MODULES = loadBundledModules()

export function getModule(id: ModuleId) {
  const found = MODULES.find((m) => m.id === id)
  if (!found) throw new Error(`Brak modułu ${id}`)
  return found
}

export type { ModuleDef, ModuleId, PathId, Step } from './types'
