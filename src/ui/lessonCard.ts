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
const PROSE =
  /\b(niewiadom\w*|prosta|obrót|obraca\w*|wokół|początk\w*|długość|długości|zmian\w*|miara|kartk\w*|linia|działan\w*|niedozwol\w*|przekątn\w*|reszta|dojści\w*|wiersz\w*|kolumn\w*|oszacuj|wielkość|kratk\w*|płaszczyzn\w*|ostry|rozwart\w*|intensywność|biwektor\w*|antysymetrycz\w*|skalar\w*|kierunk\w*|translac\w*|obrot\w*|punkt\w*|wyrażen\w*|bez|ten|sam|przeciwny|zwrot|jest)\b/i

function isMath(piece: string): boolean {
  const t = piece.trim()
  if (!t) return false
  if (/[ąćęłńóśźż]/i.test(t)) return false
  if (PROSE.test(t)) return false
  if (/^[A-Za-zα-ωΑ-Ωωρλμ][A-Za-zα-ωΑ-Ω0-9_ₓᵧ^]*$/.test(t)) return true
  return /[=≠≈×·√Σλϕφ∇|⇒<>≤≥°₀-₉ₓᵧ]|\d/.test(t)
}

function splitCommaEquations(side: string): string[] {
  const parts: string[] = []
  let depth = 0
  let buf = ''
  for (const ch of side) {
    if ('([{'.includes(ch)) depth += 1
    if (')]}'.includes(ch)) depth = Math.max(0, depth - 1)
    if (ch === ',' && depth === 0) {
      parts.push(buf)
      buf = ''
    } else buf += ch
  }
  parts.push(buf)
  const trimmed = parts.map((item) => item.trim()).filter(Boolean)
  if (trimmed.length > 1 && trimmed.filter((item) => /=|≠/.test(item)).length >= 2) return trimmed
  return [side.trim()].filter(Boolean)
}

function pieces(raw: string): string[] {
  const out: string[] = []
  for (const line of raw.split(/\n+/)) {
    const sides = line.split(/\s*(?:⇒|→|—)\s*/)
    for (const side of sides) {
      const dotted =
        (side.match(/=/g) ?? []).length >= 2 && side.includes(' · ')
          ? side.split(/\s·\s/).map((item) => item.trim())
          : [side]
      for (const bit of dotted) {
        out.push(...splitCommaEquations(bit).flatMap((item) => item.split(/\s*;\s*/)))
      }
    }
  }
  return out.map((item) => item.trim()).filter(Boolean)
}

function classify(raw: string): { math: string[]; prose: string[] } {
  const math: string[] = []
  const prose: string[] = []
  for (const bit of pieces(raw)) {
    if (isMath(bit)) math.push(bit)
    else prose.push(bit)
  }
  return { math, prose }
}

function frameSource(step: Pick<Step, 'goal' | 'scene'>): string {
  const { formula, board } = step.scene
  if (formula) return formula
  if (board && step.goal.type !== 'quiz' && RELATION.test(`${board.title}\n${board.text}`)) return board.text
  return ''
}

/** Niebieska ramka: same wzory, jeden w linii. */
export function equationCard(
  step: Pick<Step, 'goal' | 'scene'>,
  showFormulas: boolean,
  live: string[] = [],
): string | null {
  if (!showFormulas) return null
  const math = [...classify(frameSource(step)).math]
  for (const row of live) math.push(...classify(row).math)
  const text = math.join('\n').trim()
  return text.length ? text : null
}

/** Opis wyjęty z ramki, dopisywany do tekstu ciągłego. */
export function formulaNote(step: Pick<Step, 'goal' | 'scene'>): string | null {
  const prose = classify(frameSource(step)).prose
  if (!prose.length) return null
  return prose.join('. ').replace(/\s+\./g, '.').replace(/\.\s*\./g, '.')
}
