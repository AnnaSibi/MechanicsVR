import { say, scene2d, scene3d, type Goal, type SceneSpec, type Step, type VectorSpec } from '../curriculum/types'
import type { Vec3 } from '../lib/vec'

export function st(
  id: string,
  section: string,
  title: string,
  text: string,
  scene: SceneSpec,
  goal: Goal,
  extra: Partial<Step> = {},
): Step {
  return {
    id,
    section,
    title,
    mode: extra.mode ?? (goal.type === 'continue' ? 'explore' : 'goal'),
    narration: say(text),
    scene,
    goal,
    ...extra,
  }
}

export function r2(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene2d(partial)
}

export function r3(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene3d(partial)
}

export function arrow(id: string, to: Vec3, color: string, extra: Partial<VectorSpec> = {}): VectorSpec {
  return { id, from: [0, 0, 0], to, color, ...extra }
}

export function tagged(index: number, steps: Step[]): Step[] {
  return steps.map((s) => ({ ...s, exerciseIndex: index }))
}

export function loopMenu(id: string, section: string, text: string, scene: SceneSpec, exerciseIndex: number, last = false): Step {
  return st(
    id,
    section,
    last ? 'Koniec ćwiczeń' : 'Co dalej?',
    text,
    scene,
    {
      type: 'menu',
      actions: last
        ? [
            { label: 'Jeszcze raz', action: 'retry' },
            { label: 'Sala', action: 'sala' },
          ]
        : [
            { label: 'Jeszcze raz', action: 'retry' },
            { label: 'Następne ćwiczenie', action: 'next' },
            { label: 'Sala', action: 'sala' },
          ],
    },
    { exerciseIndex },
  )
}

export const C_A = '#5dff8a'
export const C_B = '#5aa7ff'
export const C_C = '#ff5a5a'
export const C_R = '#ffd166'
export const C_K = '#d7c4a8'

export function assemble(prefix: string, blocks: Step[][]): { steps: Step[]; starts: number[] } {
  const steps: Step[] = []
  const starts: number[] = []
  blocks.forEach((block, i) => {
    const last = i === blocks.length - 1
    const taggedBlock = tagged(i, block)
    const scene = taggedBlock[taggedBlock.length - 1]?.scene ?? r3()
    const section = taggedBlock[0]?.section ?? 'Ćwiczenia'
    starts.push(steps.length)
    steps.push(...taggedBlock)
    steps.push(
      loopMenu(
        `${prefix}-loop-${i}`,
        section,
        last
          ? 'To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.'
          : 'Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.',
        scene,
        i,
        last,
      ),
    )
  })
  return { steps, starts }
}
