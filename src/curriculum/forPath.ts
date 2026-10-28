import type { PathId, Step } from './types'

/** Zostawia kroki danej ścieżki i podmienia gest, gdy YAML ma `goalByPath`. */
export function lessonStepsForPath(steps: Step[], path: PathId): Step[] {
  return steps
    .filter((step) => !step.paths || step.paths.includes(path))
    .map((step) => {
      const alt = step.goalByPath?.[path]
      return alt ? { ...step, goal: alt } : step
    })
}
