import { dot } from '../lib/vec'
import { assemble, arrow, C_A, C_B, r2, r3, st } from './helpers'
import { notCollinear, pick, quiz, type Rng, shuffle } from './rng'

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
      `Ustaw wektor b tak, aby a · b wynosiło ${S}. Na żywo widzisz a ⊗ b i ślad.`,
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
  const a: [number, number, number] = [3, 0, 0]
  const kind = pick(rng, ['perp', 'same', 'opp'] as const)
  const b: [number, number, number] =
    kind === 'perp' ? [0, pick(rng, [2, 3]), 0] : kind === 'same' ? [pick(rng, [2, 3, 4]), 0, 0] : [-pick(rng, [2, 3]), 0, 0]
  const labels = ['prostopadłe', 'równoległe zgodnie', 'równoległe przeciwnie']
  const correct =
    kind === 'perp' ? 0 : kind === 'same' ? 1 : 2
  return [
    st(
      '3.2a',
      'Ćwiczenie 3.2 — odgadnij relację',
      'Wektory A i B',
      'Obejrzyj wektory A i B. Czy są prostopadłe, równoległe zgodnie, czy równoległe przeciwnie?',
      r2({
        vectors: [arrow('a', a, C_A, { label: 'A' }), arrow('b', b, C_B, { label: 'B' })],
      }),
      { type: 'quiz', options: labels, correct },
      { wrongText: 'Inna relacja. Pomyśl o kącie i zwrocie.' },
    ),
    st(
      '3.2b',
      'Ćwiczenie 3.2 — odsłona',
      'Oto B',
      'Oto wektor B. Sprawdź, czy Twoja odpowiedź zgadza się z obrazem.',
      r2({
        vectors: [arrow('a', a, C_A, { label: 'A' }), arrow('b', b, C_B, { label: 'B' })],
      }),
      { type: 'continue' },
    ),
  ]
}

function ex33(rng: Rng) {
  const la = 3
  const lb = 2
  const S = pick(rng, [-3, 0, 3, 6])
  const cos = Math.max(-1, Math.min(1, S / (la * lb)))
  const deg = Math.round((Math.acos(cos) * 180) / Math.PI)
  const startB: [number, number, number] = Math.abs(S - la * lb) < 0.5 ? [0, lb, 0] : [lb, 0, 0]
  return [
    st(
      '3.3',
      'Ćwiczenie 3.3 — kąt przy stałych długościach',
      `a · b = ${S}`,
      `Długości są zablokowane: |a| = ${la}, |b| = ${lb}. Ustaw kąt tak, aby a · b wynosiło ${S}. Docelowy kąt to około ${deg}°.`,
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

function ex34(rng: Rng) {
  const [a, b] = notCollinear(rng, -3, 3, 3)
  const S = Math.round(dot(a, b))
  const lo = S - 2
  const hi = S + 2
  const q = quiz(rng, `${lo} … ${hi}`, [`${lo - 8} … ${hi - 8}`, `${lo + 8} … ${hi + 8}`])
  return [
    st(
      '3.4',
      'Ćwiczenie 3.4 — oszacuj iloczyn',
      'Rząd wielkości',
      'Obejrzyj wektory a i b. Nie pokazuję liczby — oszacuj a · b co do rzędu wielkości.',
      r3({
        vectors: [arrow('ta', a, C_A, { label: 'a' }), arrow('tb', b, C_B, { label: 'b' })],
        hideReadouts: true,
      }),
      { type: 'quiz', options: q.options, correct: q.correct },
      { wrongText: `To inny przedział. Wartość wynosi ${S}.` },
    ),
  ]
}

function ex35(rng: Rng) {
  const cards = shuffle(rng, [
    { expr: 'a · b', kind: 'LICZBA' },
    { expr: 'a + b', kind: 'WEKTOR' },
    { expr: '(a · b) a', kind: 'WEKTOR' },
    { expr: '(a · b) + c', kind: 'NIEWYKONALNE' },
    { expr: 'a · (b + c)', kind: 'LICZBA' },
    { expr: '|a| b', kind: 'WEKTOR' },
    { expr: 'a · b · c', kind: 'NIEWYKONALNE' },
    { expr: '(a + b) · (a − b)', kind: 'LICZBA' },
  ])
  const kinds = ['LICZBA', 'WEKTOR', 'NIEWYKONALNE']
  return cards.map((c, i) =>
    st(
      `3.5.${i}`,
      'Ćwiczenie 3.5 — liczba, wektor, niewykonalne',
      c.expr,
      `Sklasyfikuj wyrażenie ${c.expr}.`,
      r2({ formula: c.expr, formulaTitle: 'Wyrażenie' }),
      { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
      { wrongText: `${c.expr} to ${c.kind}.` },
    ),
  )
}
