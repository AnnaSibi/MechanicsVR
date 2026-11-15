import { modulesFromTexts, stepsFromKroki } from './parseKurs'
import type { ModuleDef, Step } from './types'

function moduleIdOf(text: string): number | undefined {
  const match = text.match(/^id:\s*(\d+)\s*$/m)
  return match ? Number(match[1]) : undefined
}

function withExerciseSteps(modules: ModuleDef[], extras: Map<number, Step[]>): ModuleDef[] {
  return modules.map((mod) => {
    const extra = extras.get(mod.id)
    if (!extra?.length) return mod
    const seen = new Set(mod.steps.map((step) => step.id))
    for (const step of extra) {
      if (seen.has(step.id)) throw new Error(`Powtórzone id ${step.id} w module ${mod.id}`)
      seen.add(step.id)
    }
    const hasExercises = extra.some((step) => step.section === 'Ćwiczenia')
    return { ...mod, steps: [...mod.steps, ...extra], hasPractice: mod.hasPractice || hasExercises }
  })
}

/** Teoria z docs/lekcje/*-teoria.yaml. Kroki z bliźniaczego *-cwiczenia.yaml sala dokleja na końcu. */
export function loadBundledModules(): ModuleDef[] {
  // Poza Vite (np. skrypty uruchamiane przez tsx) import.meta.glob nie istnieje.
  // Nie sprawdzamy typeof import.meta.glob: Vite podmienia tylko wywołania glob,
  // więc w przeglądarce ta właściwość jest undefined i lekcje by zniknęły.
  // import.meta.env Vite definiuje zawsze (dev, build, vitest), tsx nie.
  if (!(import.meta as { env?: unknown }).env) {
    return []
  }
  const teoria = import.meta.glob('../../docs/lekcje/*-teoria.yaml', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as Record<string, string>
  const cwiczenia = import.meta.glob('../../docs/lekcje/*-cwiczenia.yaml', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as Record<string, string>
  const extras = new Map<number, Step[]>()
  for (const [file, text] of Object.entries(cwiczenia)) {
    if (file.endsWith('/00-egzamin-cwiczenia.yaml')) continue
    const id = moduleIdOf(text)
    if (id == null) continue
    const steps = stepsFromKroki(text, file)
    if (steps.length) extras.set(id, steps)
  }
  return withExerciseSteps(
    modulesFromTexts(
      Object.entries(teoria).map(([file, text]) => ({ file, text })),
      { requireAll: true },
    ),
    extras,
  )
}
