import type { Goal, Step } from '../curriculum/types'
import { goalCaption } from './goalCopy'

/** Dalej jest od razu przy czytaniu. Przy geście włącza się dopiero po poprawnym wykonaniu. */
export function dalejEnabled(goal: Goal, solved = false): boolean {
  if (goal.type === 'continue' || goal.type === 'none') return true
  return solved
}

export function goalLine(step: Pick<Step, 'goal' | 'goalLabel'>, areaPhase: 0 | 1 = 0): string {
  return step.goalLabel ?? goalCaption(step.goal, areaPhase)
}

const RELATION = /[=≠≈√Σ×·λϕφ∇|]|[ₓᵧ]|\(\s*-?\d/

/** Niebieska ramka: równanie kroku, a gdy go nie ma — matematyczna zależność z dawnej złotej tablicy. */
export function equationCard(
  step: Pick<Step, 'goal' | 'scene'>,
  showFormulas: boolean,
  live: string[] = [],
): string | null {
  if (!showFormulas) return null
  const lines: string[] = []
  const { formula, formulaTitle, board } = step.scene
  if (formula) {
    lines.push(formulaTitle ? `${formulaTitle}: ${formula}` : formula)
  } else if (board && step.goal.type !== 'quiz' && RELATION.test(`${board.title}\n${board.text}`)) {
    lines.push(board.title ? `${board.title}: ${board.text}` : board.text)
  }
  for (const row of live) {
    if (row) lines.push(row)
  }
  const text = lines.join('\n').trim()
  return text.length ? text : null
}
