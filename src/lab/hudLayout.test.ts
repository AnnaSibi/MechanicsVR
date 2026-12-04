import { describe, expect, it } from 'vitest'
import { MODULES } from '../curriculum'
import type { PathId, Step } from '../curriculum/types'
import { equationCard, formulaNote, goalLine, lessonText } from '../ui/lessonCard'
import {
  DESKTOP_VERDICT_PX,
  HUD_BODY_FONT,
  HUD_GOAL_FONT,
  HUD_GOAL_H,
  HUD_HINT_FONT,
  HUD_INNER,
  HUD_KICKER_FONT,
  HUD_META_FONT,
  HUD_PANEL_CLEARANCE,
  HUD_TITLE_FONT,
  VERDICT_BADGE_FONT,
  VERDICT_BADGE_R,
  layoutHud,
  verdictBadgeCenter,
  verdictCoversOtherRows,
  verdictInsidePanel,
  type HudSlots,
} from './hudLayout'
import { HUD_PANEL_H } from './vrEnv'

function tripleLines(step: Step): number {
  const mode = step.scene.tripleReadout
  if (mode === 'components' || mode === 'angle') return 6
  if (mode === 'vectors') return 5
  if (mode === 'sixth') return 3
  if (mode) return 2
  return 0
}

function slotsFor(step: Step, path: PathId, extra: Partial<HudSlots> = {}): HudSlots {
  const text = lessonText(step.narration[path], formulaNote(step))
  const eq = equationCard(step, path !== 'A')
  return {
    exam: false,
    textLen: text.length,
    equationLines: Math.max(eq ? eq.split('\n').length : 0, tripleLines(step)),
    feedback: false,
    chips: Boolean(step.scene.chips?.length),
    quiz: step.goal.type === 'quiz',
    menu: step.goal.type === 'menu',
    lambda: Boolean(step.scene.lambdaControl),
    angle: Boolean(step.scene.angleControl),
    toggles: Boolean(
      step.scene.antisymToggle || step.scene.swapCrossToggle || (step.scene.normalizeToggle && step.scene.matrix),
    ),
    perm: Boolean(step.scene.permutationBoard),
    ...extra,
  }
}

describe('panel VR: cel kroku i znacznik', () => {
  it('cel jest największym pismem, a znaczek jest mały', () => {
    expect(HUD_GOAL_FONT).toBeGreaterThan(HUD_TITLE_FONT)
    expect(HUD_GOAL_FONT).toBeGreaterThan(HUD_BODY_FONT)
    expect(HUD_GOAL_FONT).toBeGreaterThan(HUD_META_FONT)
    expect(HUD_GOAL_FONT).toBeGreaterThan(HUD_KICKER_FONT)
    expect(HUD_GOAL_FONT).toBeGreaterThan(HUD_HINT_FONT)
    expect(VERDICT_BADGE_R).toBeLessThanOrEqual(0.036)
    expect(VERDICT_BADGE_FONT).toBeLessThan(HUD_GOAL_FONT)
    expect(DESKTOP_VERDICT_PX).toBeLessThanOrEqual(32)
    expect(DESKTOP_VERDICT_PX).toBeLessThan(64)
  })

  it('kółko wyniku siedzi w pasku celu i nie nachodzi na resztę karty', () => {
    const layout = layoutHud({
      exam: false,
      textLen: 180,
      equationLines: 2,
      feedback: true,
      chips: false,
      quiz: true,
      menu: false,
      lambda: false,
      angle: false,
      toggles: false,
      perm: false,
    })
    const badge = verdictBadgeCenter(layout.goal.y)
    expect(verdictInsidePanel()).toBe(true)
    expect(verdictCoversOtherRows(layout)).toBe(false)
    expect(badge.r * 2).toBeLessThan(HUD_GOAL_H / 2)
    expect(Math.abs(badge.x)).toBeLessThan(HUD_INNER / 2)
  })

  it('każdy krok lekcji mieści przyciski nad stopką panelu', () => {
    const paths: PathId[] = ['A', 'B', 'C']
    const limit = -HUD_PANEL_H / 2 + HUD_PANEL_CLEARANCE - 1e-4
    for (const mod of MODULES) {
      for (const step of mod.steps) {
        for (const path of paths) {
          if (step.paths && !step.paths.includes(path)) continue
          const layout = layoutHud(slotsFor(step, path, { feedback: step.goal.type === 'quiz' }))
          expect(layout.bottom, `${step.id} ${path}`).toBeGreaterThanOrEqual(limit)
          expect(layout.goal.h).toBe(HUD_GOAL_H)
          expect(layout.goal.y).toBeGreaterThan(layout.narr.y)
        }
      }
    }
  })

  it('najdłuższy cel mieści się w dwóch liniach paska', () => {
    let longest = ''
    for (const mod of MODULES) {
      for (const step of mod.steps) {
        for (const phase of [0, 1] as const) {
          const line = goalLine(step, phase)
          if (line.length > longest.length) longest = line
        }
      }
    }
    const charsPerLine = Math.floor((HUD_INNER - 0.18) / (HUD_GOAL_FONT * 0.52))
    expect(longest.length).toBeGreaterThan(10)
    expect(longest.length).toBeLessThanOrEqual(charsPerLine * 2)
  })
})
