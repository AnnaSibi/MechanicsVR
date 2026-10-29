import type { Step } from '../curriculum/types'

export type JumpItem = { index: number; id: string; label: string }
export type JumpGroup = { title: string; items: JumpItem[] }

export function buildJumpGroups(
  steps: Step[],
  track: 'lesson' | 'practice' | 'exam',
  _exerciseStarts: number[],
): JumpGroup[] {
  if (track === 'exam') return []
  if (track === 'practice') {
    return [
      {
        title: 'Ćwiczenia',
        items: steps.map((step, i) => ({
          index: i,
          id: step.id,
          label: `Krok ${i + 1} · ${step.title}`,
        })),
      },
    ]
  }

  const groups: JumpGroup[] = []
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i]
    const title = step.section
    const last = groups[groups.length - 1]
    const item: JumpItem = { index: i, id: step.id, label: `Krok ${i + 1} · ${step.title}` }
    if (last && last.title === title) last.items.push(item)
    else groups.push({ title, items: [item] })
  }
  return groups
}
