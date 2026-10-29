import { dot, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, r2, r3, st } from './helpers'
import { notCollinear, pick, type Rng, shuffle } from './rng'
import { speakClassify, speakNum } from './speak'

const BINS3 = ['−24 … −20', '−19 … −15', '−14 … −10', '−9 … −5', '−4 … −1', '0', '1 … 5', '6 … 10', '11 … 15', '16 … 20', '21 … 24']

function bin3(S: number): number {
  if (S === 0) return 5
  if (S <= -20) return 0
  if (S <= -15) return 1
  if (S <= -10) return 2
  if (S <= -5) return 3
  if (S < 0) return 4
  if (S <= 5) return 6
  if (S <= 10) return 7
  if (S <= 15) return 8
  if (S <= 20) return 9
  return 10
}

export function buildModule3(rng: Rng) {
  return assemble('m3', [ex31(rng), ex32(rng), ex33(rng), ex34(rng), ex35(rng)])
}

function ex31(rng: Rng) {
  const [a, b] = notCollinear(rng, -3, 3, 3)
  const S = dot(a, b)
  let start: [number, number, number] = [0, 1, 0]
  if (Math.abs(dot(a, start) - S) < 0.4) start = [0, 0, 1]
  if (Math.abs(dot(a, start) - S) < 0.4) start = [1, 1, 0]
  return [
    st(
      '3.1',
      'Ćwiczenie 3.1 — ustaw iloczyn skalarny',
      `a · b = ${S}`,
      `Masz dany wektor a i docelową wartość iloczynu skalarnego S gwiazdka równa się ${speakNum(S)}. Na tablicy widać a tensor b, a ślad tej macierzy to a kropka b. Ustaw niebieski wektor b tak, by ślad miał zadaną wartość.`,
      r3({
        vectors: [
          arrow('ta', a, C_A, { label: 'a' }),
          arrow('tb', start, C_B, { label: 'b', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
        integerSnap: true,
      }),
      { type: 'dot-value', aId: 'ta', bId: 'tb', value: S, tolerance: 0.35 },
    ),
  ]
}

function ex32(rng: Rng) {
  const a: Vec3 = [3, 0, 0]
  const kind = pick(rng, ['perp', 'same', 'opp'] as const)
  const b: Vec3 =
    kind === 'perp' ? [0, pick(rng, [2, 3]), 0] : kind === 'same' ? [pick(rng, [2, 3, 4]), 0, 0] : [-pick(rng, [2, 3]), 0, 0]
  const labels = ['prostopadły', 'równoległy, ten sam zwrot', 'równoległy, przeciwny zwrot']
  const correct = kind === 'perp' ? 0 : kind === 'same' ? 1 : 2
  const product = dot(a, b)
  return [
    st(
      '3.2a',
      'Ćwiczenie 3.2 — położenie B',
      'Znak iloczynu',
      `Widzisz wektor A. Wektor B jest ukryty. Iloczyn skalarny a kropka b wynosi ${speakNum(product)}. Czy B jest prostopadły do A, równoległy o tym samym zwrocie, czy równoległy o przeciwnym zwrocie? Zero oznacza prostopadłość, znak dodatni przy równoległości ten sam zwrot, znak ujemny zwrot przeciwny.`,
      r2({
        vectors: [arrow('a', a, C_A, { label: 'A' })],
        formula: `a · b = ${product}`,
      }),
      { type: 'quiz', options: labels, correct },
      { wrongText: 'Inna relacja. Zerowy iloczyn to prostopadłość, a znak przy równoległości ustala zwrot.' },
    ),
    st(
      '3.2b',
      'Ćwiczenie 3.2 — odsłona B',
      'Oto B',
      'Oto wektor B. Porównaj go z A i z tym, co wybrałeś.',
      r2({
        vectors: [arrow('a', a, C_A, { label: 'A' }), arrow('b', b, C_B, { label: 'B' })],
        formula: `a · b = ${product}`,
      }),
      { type: 'continue' },
    ),
  ]
}

function ex33(rng: Rng) {
  const la = 3
  const lb = 2
  const S = pick(rng, [-3, 0, 3, 6])
  const startB: [number, number, number] = Math.abs(S - la * lb) < 0.5 ? [0, lb, 0] : [lb, 0, 0]
  return [
    st(
      '3.3',
      'Ćwiczenie 3.3 — kąt przy stałych długościach',
      `a · b = ${S}`,
      `Długości obu wektorów są ustalone: moduł a równa się ${speakNum(la)}, moduł b równa się ${speakNum(lb)}. Możesz zmieniać tylko kąt. Ustaw wektory tak, aby iloczyn skalarny wynosił ${speakNum(S)}.`,
      r2({
        vectors: [
          arrow('ta', [la, 0, 0], C_A, { label: 'a' }),
          arrow('tb', startB, C_B, { label: 'b', constraint: 'orbit', grabAnchor: 'tip' }),
        ],
        angleControl: true,
      }),
      { type: 'dot-value', aId: 'ta', bId: 'tb', value: S, tolerance: 0.4 },
    ),
  ]
}

function boundedDot(rng: Rng): { a: Vec3; b: Vec3; S: number } {
  for (let i = 0; i < 40; i++) {
    const [a, b] = notCollinear(rng, -5, 5, 3)
    const S = dot(a, b)
    if (Number.isInteger(S) && Math.abs(S) < 25) return { a, b, S }
  }
  return { a: [3, 1, 0], b: [1, 2, 0], S: 5 }
}

function ex34(rng: Rng) {
  const { a, b, S } = boundedDot(rng)
  const correct = bin3(S)
  return [
    st(
      '3.4a',
      'Ćwiczenie 3.4 — oszacuj iloczyn',
      'Przedział',
      'Obejrzyj wektory a i b. Nie licz współrzędnych. Oszacuj iloczyn skalarny z kąta, zwrotu i długości, a potem wskaż przedział.',
      r3({
        vectors: [arrow('ta', a, C_A, { label: 'a' }), arrow('tb', b, C_B, { label: 'b' })],
        hideReadouts: true,
      }),
      { type: 'quiz', options: [...BINS3], correct },
      { wrongText: 'To inny przedział. Ostry kąt daje wynik dodatni, rozwarty ujemny, a kąt prosty zero.' },
    ),
    st(
      '3.4b',
      'Ćwiczenie 3.4 — odsłona',
      'Wartość',
      `Oto dokładna wartość iloczynu skalarnego: a kropka b równa się ${speakNum(S)}. Porównaj ją z przedziałem, który wybrałeś.`,
      r3({
        vectors: [arrow('ta', a, C_A, { label: 'a' }), arrow('tb', b, C_B, { label: 'b' })],
        formula: `a · b = ${S}`,
      }),
      { type: 'continue' },
    ),
  ]
}

function ex35(rng: Rng) {
  const cards = shuffle(rng, [
    { expr: 'a · b', kind: 'LICZBA' },
    { expr: 'a + b', kind: 'WEKTOR' },
    { expr: 'a · (b ∘ c)', kind: 'WEKTOR' },
    { expr: '(|a| · b) ∘ c', kind: 'LICZBA' },
    { expr: 'a + (b ∘ c)', kind: 'NIEWYKONALNE' },
    { expr: '(a ∘ b) − (a ∘ c)', kind: 'LICZBA' },
    { expr: '(a + 2b) ∘ c', kind: 'LICZBA' },
    { expr: 'a + a', kind: 'WEKTOR' },
  ])
  const kinds = ['LICZBA', 'WEKTOR', 'NIEWYKONALNE']
  return cards.map((c, i) =>
    st(
      `3.5.${i}`,
      'Ćwiczenie 3.5 — liczba, wektor, niewykonalne',
      c.expr,
      speakClassify(c.expr, 'Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.'),
      r2({ formula: c.expr, formulaTitle: 'Wyrażenie' }),
      { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
      { wrongText: `${c.expr} to ${c.kind}.` },
    ),
  )
}
