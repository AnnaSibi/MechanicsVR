import type { ModuleId } from '../curriculum/types'
import { mulberry32 } from './rng'
import { buildModule1 } from './module1'
import { buildModule2 } from './module2'
import { buildModule3 } from './module3'
import { buildModule4 } from './module4'
import { buildModule5 } from './module5'
import type { Step } from '../curriculum/types'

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
  }
}

export function exerciseCount(moduleId: ModuleId): number {
  return moduleId === 5 ? 6 : 5
}
