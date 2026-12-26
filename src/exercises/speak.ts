import type { Vec3 } from '../lib/vec'

/** Liczba tak, jak w nagraniu ćwiczeń. */
export function speakNum(n: number): string {
  if (Math.abs(n - 0.5) < 1e-9) return 'zero przecinek pięć'
  if (Math.abs(n + 0.5) < 1e-9) return 'minus zero przecinek pięć'
  const rounded = Math.round(n)
  if (Math.abs(n - rounded) < 1e-9) {
    return rounded < 0 ? `minus ${-rounded}` : String(rounded)
  }
  return String(n)
}

/** Współrzędne bez nawiasów: „minus 3, minus 3, 3”. */
export function speakVec(v: Vec3, dim: 2 | 3 = 3): string {
  const n = dim === 2 ? 2 : 3
  return Array.from({ length: n }, (_, i) => speakNum(v[i] ?? 0)).join(', ')
}

/** Kombinacja wersorów: „i plus j plus 2 k”. */
export function speakCombo(v: Vec3): string {
  const axes: [number, string][] = [
    [v[0], 'i'],
    [v[1], 'j'],
    [v[2], 'k'],
  ]
  const pieces: string[] = []
  for (const [n, axis] of axes) {
    if (n === 0) continue
    const mag = Math.abs(n)
    const body = mag === 1 ? axis : `${mag} ${axis}`
    const term = n < 0 ? `minus ${body}` : body
    pieces.push(pieces.length === 0 ? term : n < 0 ? term : `plus ${term}`)
  }
  return pieces.join(' ') || 'zero'
}

export function speakLambda(n: number): string {
  if (Math.abs(n - 0.5) < 1e-9) return 'jedna druga'
  if (Math.abs(n + 0.5) < 1e-9) return 'minus jedna druga'
  return speakNum(n)
}

const EXPR3: Record<string, string> = {
  'a · b': 'a kropka b',
  'a + b': 'a plus b',
  '(a · b) a': 'nawias a kropka b, razy a',
  '(a · b) + c': 'nawias a kropka b, plus c',
  'a · (b + c)': 'a kropka, nawias b plus c',
  '|a| b': 'moduł a razy b',
  'a · b · c': 'a kropka b kropka c',
  '(a + b) · (a − b)': 'nawias a plus b, kropka nawias a minus b',
  'a + a': 'a plus a',
}

const EXPR5: Record<string, string> = {
  'a ∘ (b × c)': 'a kółko, nawias b krzyżyk c',
  '(a ∘ b) × c': 'nawias a kółko b, krzyżyk c',
  '(a × b) ∘ c': 'nawias a krzyżyk b, kółko c',
  'a × (b ∘ c)': 'a krzyżyk, nawias b kółko c',
  '|a| · (b × c)': 'moduł a kropka, nawias b krzyżyk c',
  'a × (b × c)': 'a krzyżyk, nawias b krzyżyk c',
  '(|a| ∘ b) × c': 'nawias moduł a kółko b, krzyżyk c',
  '|b| ∘ (a × c)': 'moduł b kółko, nawias a krzyżyk c',
  'a ∘ |b × c|': 'a kółko moduł, nawias b krzyżyk c',
}

/** Zdanie klasyfikacji w brzmieniu pliku narracji. */
export function speakClassify(expr: string, tail: string): string {
  const spoken = EXPR3[expr] ?? EXPR5[expr] ?? expr
  const colon = spoken.startsWith('nawias') || spoken.startsWith('moduł') ? ':' : ''
  return `Sklasyfikuj wyrażenie${colon} ${spoken}. ${tail}`
}
