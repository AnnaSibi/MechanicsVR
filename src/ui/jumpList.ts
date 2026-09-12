import type { Step } from '../curriculum/types'

export type JumpItem = { index: number; id: string; label: string }
export type JumpGroup = { title: string; items: JumpItem[] }

export function buildJumpGroups(
  steps: Step[],
  track: 'lesson' | 'practice' | 'exam',
  exerciseStarts: number[],
): JumpGroup[] {
  if (track === 'exam') return []
  if (track === 'practice') {
    const items: JumpItem[] = []
    for (const start of exerciseStarts) {
      const step = steps[start]
      if (!step || step.goal.type === 'menu') continue
      const n = (step.exerciseIndex ?? items.length) + 1
      items.push({
        index: start,
        id: step.id,
        label: `${n}. ${step.section}`,
      })
    }
    return [{ title: 'Ćwiczenia', items }]
  }

  const groups: JumpGroup[] = []
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i]
    const title = step.section
    const last = groups[groups.length - 1]
    const item: JumpItem = { index: i, id: step.id, label: `${step.id} · ${step.title}` }
    if (last && last.title === title) last.items.push(item)
    else groups.push({ title, items: [item] })
  }
  return groups
}
