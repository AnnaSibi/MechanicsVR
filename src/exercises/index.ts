import { getModule } from '../curriculum'
import type { ModuleId, Step } from '../curriculum/types'
import { assemble } from './helpers'
import { mulberry32 } from './rng'
import { buildModule1 } from './module1'
import { buildModule2 } from './module2'
import { buildModule3 } from './module3'
import { buildModule4 } from './module4'
import { buildModule5 } from './module5'

export type PracticeBank = {
  steps: Step[]
  starts: number[]
}

export function buildPractice(moduleId: ModuleId, seed: number): PracticeBank {
  const rng = mulberry32(seed)
  switch (moduleId) {
    case 1:
      return buildModule1(rng)
    case 2:
      return buildModule2(rng)
    case 3:
      return buildModule3(rng)
    case 4:
      return buildModule4(rng)
    case 5:
      return buildModule5(rng)
    default:
      return practiceFromLesson(moduleId)
  }
}

/** Stały bank z kroków sekcji Ćwiczenia. Lekcje 1–5 zostają przy losowanym banku. */
function practiceFromLesson(moduleId: ModuleId): PracticeBank {
  const steps = getModule(moduleId).steps.filter((step) => step.section === 'Ćwiczenia')
  if (!steps.length) throw new Error(`Moduł ${moduleId} nie ma ćwiczeń.`)
  return assemble(`m${moduleId}`, steps.map((step) => [step]))
}

export function exerciseCount(moduleId: ModuleId): number {
  if (moduleId > 5) return 0
  return moduleId === 5 ? 6 : 5
}
