import type { Goal, Step } from '../curriculum/types'
import { goalCaption } from './goalCopy'

/** Dalej jest od razu przy czytaniu. Przy geście włącza się dopiero po poprawnym wykonaniu. */
export function dalejEnabled(goal: Goal, solved = false): boolean {
  if (goal.type === 'continue' || goal.type === 'none') return true
  return solved
}

/** Cel kroku: zdanie od wielkiej litery, zakończone kropką. */
export function sentenceGoal(text: string): string {
  const trimmed = text.trim()
  if (!trimmed) return trimmed
  const body = trimmed[0].toLocaleUpperCase('pl') + trimmed.slice(1)
  return /[.!?…]$/.test(body) ? body : `${body}.`
}

export function goalLine(step: Pick<Step, 'goal' | 'goalLabel'>, areaPhase: 0 | 1 = 0): string {
  return sentenceGoal(step.goalLabel ?? goalCaption(step.goal, areaPhase))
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

/** Tekst lekcji zostaje w całości. Dopisek z ramki dokleja się tylko wtedy, gdy go jeszcze nie ma. */
export function lessonText(narration: string, note: string | null): string {
  const body = narration.trim()
  const extra = note?.trim() ?? ''
  if (!extra || body.includes(extra.replace(/\.$/, ''))) return body || '—'
  return body ? `${body} ${extra}` : extra
}

/** Opis wyjęty z cyjanowej ramki. Trafia do tekstu ciągłego, ramka zostaje przy wzorach. */
export function formulaNote(step: Pick<Step, 'goal' | 'scene'>): string | null {
  const prose = classify(frameSource(step)).prose
  const title = step.scene.formulaTitle?.trim() ?? ''
  const boardTitle =
    !step.scene.formula && step.goal.type !== 'quiz' ? (step.scene.board?.title?.trim() ?? '') : ''
  const bits: string[] = []
  for (const caption of [title, boardTitle]) {
    if (caption && !isMath(caption)) bits.push(caption.replace(/\.$/, ''))
  }
  for (const item of prose) {
    if (!bits.some((bit) => bit.includes(item))) bits.push(item.replace(/\.$/, ''))
  }
  if (!bits.length) return null
  return `${bits.join('. ')}.`
}
