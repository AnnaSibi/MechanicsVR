import { HUD_PANEL_H, HUD_PANEL_W } from './vrEnv'

/** Odstęp między rzędami panelu VR. */
export const HUD_GAP = 0.022

/**
 * Pasek „Cel kroku”. Wyższy niż dawna linia 0,08, żeby dwa wiersze
 * największego pisma w panelu mieściły się z tłem.
 */
export const HUD_GOAL_H = 0.2

/** Największe pismo w panelu VR. Przy skali 0,75 i ~2,1 m od oczu to około 1° — czytelne na Queście 3. */
export const HUD_GOAL_FONT = 0.054
export const HUD_TITLE_FONT = 0.04
export const HUD_BODY_FONT = 0.036
export const HUD_KICKER_FONT = 0.026
export const HUD_META_FONT = 0.032
export const HUD_HINT_FONT = 0.024
export const HUD_INNER = 1.1

/** Kółko ✓/✕. Dawniej promień 0,1 i glif 0,09 zasłaniały nagłówek panelu. */
export const VERDICT_BADGE_R = 0.03
export const VERDICT_BADGE_FONT = 0.026

/** Średnica znaczka na pulpicie, w rzędzie celu. Dawniej nakładka miała 64–72 px. */
export const DESKTOP_VERDICT_PX = 28

/** Ile miejsca nad dołem karty zostaje na podpis „przesuń panel”. */
export const HUD_PANEL_CLEARANCE = 0.1

export type HudSlots = {
  exam: boolean
  textLen: number
  equationLines: number
  feedback: boolean
  chips: boolean
  quiz: boolean
  menu: boolean
  lambda: boolean
  angle: boolean
  toggles: boolean
  perm: boolean
}

export type Placed = { y: number; h: number }

export type HudLayout = {
  header: Placed
  goal: Placed
  path: Placed | null
  narr: Placed
  formula: Placed | null
  feedback: Placed | null
  chips: Placed | null
  quiz: Placed | null
  menu: Placed | null
  lambda: Placed | null
  angle: Placed | null
  toggles: Placed | null
  perm: Placed | null
  nav: Placed
  env: Placed
  exit: Placed
  /** Dolna krawędź ostatniego rzędu (Wyjdź z VR). */
  bottom: number
}

function narrWanted(textLen: number): number {
  return Math.min(0.52, 0.12 + Math.ceil(Math.max(textLen, 1) / 48) * 0.042)
}

/**
 * Układa rzędy od góry. Cel jest drugi, zaraz pod tytułem.
 * Gdy treść się nie mieści, skraca się tylko narracja — pasek celu i przyciski zostają.
 */
export function layoutHud(slots: HudSlots, panelH = HUD_PANEL_H): HudLayout {
  const rows: { key: string; h: number }[] = []
  const push = (key: string, h: number) => rows.push({ key, h })
  push('header', 0.14)
  push('goal', HUD_GOAL_H)
  if (!slots.exam) push('path', 0.11)
  const narrIndex = rows.length
  const wanted = narrWanted(slots.textLen)
  push('narr', wanted)
  if (slots.equationLines > 0) push('formula', Math.min(0.34, 0.06 + slots.equationLines * 0.038))
  if (slots.feedback) push('feedback', 0.12)
  if (slots.chips) push('chips', 0.12)
  if (slots.quiz) push('quiz', 0.28)
  if (slots.menu) push('menu', 0.14)
  if (slots.lambda) push('lambda', 0.12)
  if (slots.angle) push('angle', 0.12)
  if (slots.toggles) push('toggles', 0.12)
  if (slots.perm) push('perm', 0.28)
  push('nav', 0.13)
  push('env', 0.12)
  push('exit', 0.12)

  const start = panelH / 2 - 0.08
  const limit = -panelH / 2 + HUD_PANEL_CLEARANCE
  const n = rows.length
  const maxSum = start - limit - (n - 1) * HUD_GAP
  const others = rows.reduce((sum, row) => sum + row.h, 0) - wanted
  rows[narrIndex].h = Math.max(0.1, Math.min(wanted, maxSum - others))

  let cursor = start
  const placed = new Map<string, Placed>()
  for (const row of rows) {
    cursor -= row.h / 2
    placed.set(row.key, { y: cursor, h: row.h })
    cursor -= row.h / 2 + HUD_GAP
  }
  const exit = placed.get('exit')!
  const bottom = exit.y - exit.h / 2
  const get = (key: string) => placed.get(key) ?? null
  return {
    header: placed.get('header')!,
    goal: placed.get('goal')!,
    path: get('path'),
    narr: placed.get('narr')!,
    formula: get('formula'),
    feedback: get('feedback'),
    chips: get('chips'),
    quiz: get('quiz'),
    menu: get('menu'),
    lambda: get('lambda'),
    angle: get('angle'),
    toggles: get('toggles'),
    perm: get('perm'),
    nav: placed.get('nav')!,
    env: placed.get('env')!,
    exit,
    bottom,
  }
}

/** Środek kółka wyniku: prawa krawędź paska celu, nie róg nad przyciskami. */
export function verdictBadgeCenter(goalY: number, inner = HUD_INNER) {
  return {
    x: inner / 2 - VERDICT_BADGE_R - 0.025,
    y: goalY,
    r: VERDICT_BADGE_R,
  }
}

export function verdictInsidePanel(panelW = HUD_PANEL_W): boolean {
  const badge = verdictBadgeCenter(0)
  return Math.abs(badge.x) + badge.r <= panelW / 2 - 0.02
}

/** Kółko wychodzi z paska celu albo nachodzi na tytuł, ścieżkę albo narrację. */
export function verdictCoversOtherRows(layout: HudLayout): boolean {
  const badge = verdictBadgeCenter(layout.goal.y)
  const top = layout.goal.y + layout.goal.h / 2
  const bot = layout.goal.y - layout.goal.h / 2
  if (badge.y + badge.r > top + 1e-4 || badge.y - badge.r < bot - 1e-4) return true
  const neighbors = [layout.header, layout.path, layout.narr].filter((row): row is Placed => row != null)
  return neighbors.some((row) => {
    const rowTop = row.y + row.h / 2
    const rowBot = row.y - row.h / 2
    return badge.y + badge.r > rowBot + 1e-4 && badge.y - badge.r < rowTop - 1e-4
  })
}
