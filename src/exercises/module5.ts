import { scalarTriple } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_C, r3, st, startTip } from './helpers'
import { fmtV, notCollinear, pick, quiz, thirdIndependent, type Rng, shuffle } from './rng'

export function buildModule5(rng: Rng) {
  return assemble('m5', [ex51(rng), ex52(rng), ex53(rng), ex54(rng), ex55(rng), ex56(rng)])
}

function ex51(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const coplanar = rng() < 0.5
  const c = coplanar ? [a[0] + b[0], a[1] + b[1], a[2] + b[2]] as [number, number, number] : thirdIndependent(rng, a, b, -2, 2)
  const S = scalarTriple(a, b, c)
  const board = {
    id: 'abc-board',
    title: 'Tablica',
    text: `a = ${fmtV(a)}\nb = ${fmtV(b)}\nc = ${fmtV(c)}`,
  }
  return [
    st(
      '5.1a',
      'Ćwiczenie 5.1 — ustaw a, b, c',
      'Ustaw a',
      `Ustaw a = ${fmtV(a)} na całkowitej siatce. Współrzędne są na tablicy.`,
      r3({
        vectors: [arrow('a', startTip(a, [1, 0, 0]), C_A, { label: 'a', constraint: 'tip', grabAnchor: 'tip' })],
        integerSnap: true,
        board,
      }),
      { type: 'place', objectId: 'a', position: a, tolerance: 0.35 },
    ),
    st(
      '5.1b',
      'Ćwiczenie 5.1 — ustaw a, b, c',
      'Ustaw b',
      `Ustaw b = ${fmtV(b)}.`,
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', startTip(b, [0, 1, 0]), C_B, { label: 'b', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
        board,
      }),
      { type: 'place', objectId: 'b', position: b, tolerance: 0.35 },
    ),
    st(
      '5.1c',
      'Ćwiczenie 5.1 — ustaw a, b, c',
      'Ustaw c',
      `Ustaw c = ${fmtV(c)}.`,
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('c', startTip(c, [0, 0, 1]), C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        board,
      }),
      { type: 'place', objectId: 'c', position: c, tolerance: 0.35 },
    ),
    st(
      '5.1d',
      'Ćwiczenie 5.1 — współpłaszczyznowość',
      '[a, b, c]',
      `Iloczyn mieszany [a, b, c] = ${S}. Czy wektory są współpłaszczyznowe?`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        formula: `[a, b, c] = ${S}`,
      }),
      { type: 'quiz', options: ['TAK', 'NIE'], correct: Math.abs(S) < 0.001 ? 0 : 1 },
      { wrongText: Math.abs(S) < 0.001 ? 'Objętość zerowa — są współpłaszczyznowe.' : 'Równoległościan ma objętość — nie są współpłaszczyznowe.' },
    ),
  ]
}

function ex52(rng: Rng) {
  const a: [number, number, number] = [2, 0, 0]
  const b: [number, number, number] = [0, 2, 0]
  const V = pick(rng, [4, 8])
  const startC: [number, number, number] = V === 4 ? [0, 0, 2] : [0, 0, 1]
  const base = {
    vectors: [
      arrow('a', a, C_A, { label: 'a' }),
      arrow('b', b, C_B, { label: 'b' }),
      arrow('c', startC, C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
    ],
    integerSnap: true,
    parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
  }
  return [
    st(
      '5.2a',
      'Ćwiczenie 5.2 — zadana objętość',
      'V = 0',
      'Najpierw ustaw c tak, aby objętość |[a, b, c]| wynosiła 0 — c leży w płaszczyźnie a i b.',
      r3(base),
      { type: 'triple-volume', mode: 'abs', value: 0 },
    ),
    st(
      '5.2b',
      'Ćwiczenie 5.2 — zadana objętość',
      `V = ${V}`,
      `Teraz ustaw c tak, aby |[a, b, c]| wynosiło ${V}. Możesz obracać nieznany wektor.`,
      r3({
        ...base,
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('c', startC, C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
      }),
      { type: 'triple-volume', mode: 'abs', value: V },
    ),
  ]
}

function ex53(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const c = thirdIndependent(rng, a, b, -2, 2)
  const S = scalarTriple(a, b, c)
  const chips = shuffle(rng, [
    { id: 'ax', label: `aₓ = ${a[0]}` },
    { id: 'ay', label: `aᵧ = ${a[1]}` },
    { id: 'az', label: `a_z = ${a[2]}` },
    { id: 'bx', label: `bₓ = ${b[0]}` },
    { id: 'by', label: `bᵧ = ${b[1]}` },
    { id: 'bz', label: `b_z = ${b[2]}` },
    { id: 'cx', label: `cₓ = ${c[0]}` },
    { id: 'cy', label: `cᵧ = ${c[1]}` },
    { id: 'cz', label: `c_z = ${c[2]}` },
  ])
  const q = quiz(rng, String(S), [String(-S === S ? S + 3 : -S), String(S + 4), String(S - 5)])
  return [
    st(
      '5.3a',
      'Ćwiczenie 5.3 — macierz 3×3 i Sarrus',
      'Wypełnij macierz',
      `Wypełnij dziewięć składowych macierzy. Dotykaj etykiet w kolejności wierszy a, b, c. a = ${fmtV(a)}, b = ${fmtV(b)}, c = ${fmtV(c)}.`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        sarrus: 'triple',
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        chips,
        formula: '| aₓ aᵧ a_z |\n| bₓ bᵧ b_z |\n| cₓ cᵧ c_z |',
        formulaTitle: 'det',
      }),
      { type: 'touch-all', ids: ['ax', 'ay', 'az', 'bx', 'by', 'bz', 'cx', 'cy', 'cz'], ordered: true },
      { wrongText: 'Inna kolejność. Wiersze: a, potem b, potem c.' },
    ),
    st(
      '5.3b',
      'Ćwiczenie 5.3 — wynik Sarrusa',
      'Odczytaj S',
      'Schemat Sarrusa jest gotowy. Ile wynosi [a, b, c]?',
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        sarrus: 'triple',
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      }),
      { type: 'quiz', options: q.options, correct: q.correct },
      { wrongText: `[a, b, c] = ${S}.` },
    ),
  ]
}

function ex54(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const c = thirdIndependent(rng, a, b, -2, 2)
  const V = scalarTriple(a, b, c)
  const lo = V - 3
  const hi = V + 3
  const q = quiz(rng, `${lo} … ${hi}`, [`${lo - 10} … ${hi - 10}`, `${lo + 10} … ${hi + 10}`])
  return [
    st(
      '5.4',
      'Ćwiczenie 5.4 — oszacuj objętość',
      'Rząd wielkości',
      'Obejrzyj równoległościan. Nie pokazuję liczby — oszacuj [a, b, c] co do rzędu wielkości.',
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        hideReadouts: true,
      }),
      { type: 'quiz', options: q.options, correct: q.correct },
      { wrongText: `Wartość wynosi ${V}.` },
    ),
  ]
}

function ex55(rng: Rng) {
  const sa = pick(rng, [1, 2, -1])
  const sb = pick(rng, [1, 2, -2])
  const sc = pick(rng, [1, -1, 2])
  const M = sa * sb * sc
  const pose = {
    a: arrow('a', [sa, 0, 0], C_A, { label: 'a' }),
    b: arrow('b', [0, sb, 0], C_B, { label: 'b' }),
    c: arrow('c', [0, 0, sc], C_C, { label: 'c' }),
  }
  const mq = quiz(rng, String(M), [String(-M === M ? 2 : -M), String(M === 0 ? 2 : M * 2)])
  const actions = [
    { q: 'Zamień a z b. Co się dzieje z M?', ok: 'zmienia znak', bad: ['zostaje to samo', 'spada do zera'] },
    { q: 'Zamień b z c. Co się dzieje z M?', ok: 'zmienia znak', bad: ['zostaje to samo', 'spada do zera'] },
    { q: 'Przesuń c równolegle do a. Co z M?', ok: 'bez zmiany', bad: ['mnoży się przez 2', 'zmienia znak'] },
    { q: 'Odwróć zwrot c. Co z M?', ok: 'zmienia znak', bad: ['bez zmiany', 'spada do zera'] },
    { q: 'Podwój długość a. Co z M?', ok: 'mnoży się przez 2', bad: ['bez zmiany', 'zmienia znak'] },
  ]
  return [
    st(
      '5.5a',
      'Ćwiczenie 5.5 — skale osi jednostkowych',
      'Skala a',
      `Osie startują jako wektory jednostkowe. Ustaw a na (${sa}, 0, 0).`,
      r3({
        vectors: [
          arrow('a', startTip([sa, 0, 0], [1, 0, 0]), C_A, { label: 'a', constraint: 'tip', grabAnchor: 'tip' }),
          arrow('b', [0, 1, 0], C_B, { label: 'b' }),
          arrow('c', [0, 0, 1], C_C, { label: 'c' }),
        ],
        integerSnap: true,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      }),
      { type: 'place', objectId: 'a', position: [sa, 0, 0], tolerance: 0.3 },
    ),
    st(
      '5.5b',
      'Ćwiczenie 5.5 — skale osi jednostkowych',
      'Skala b',
      `Ustaw b na (0, ${sb}, 0).`,
      r3({
        vectors: [
          pose.a,
          arrow('b', startTip([0, sb, 0], [0, 1, 0]), C_B, { label: 'b', constraint: 'tip', grabAnchor: 'tip' }),
          arrow('c', [0, 0, 1], C_C, { label: 'c' }),
        ],
        integerSnap: true,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      }),
      { type: 'place', objectId: 'b', position: [0, sb, 0], tolerance: 0.3 },
    ),
    st(
      '5.5c',
      'Ćwiczenie 5.5 — skale osi jednostkowych',
      'Skala c',
      `Ustaw c na (0, 0, ${sc}).`,
      r3({
        vectors: [
          pose.a,
          pose.b,
          arrow('c', startTip([0, 0, sc], [0, 0, 1]), C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      }),
      { type: 'place', objectId: 'c', position: [0, 0, sc], tolerance: 0.3 },
    ),
    st(
      '5.5d',
      'Ćwiczenie 5.5 — oszacuj M',
      'Skala −6M … 6M',
      'Oszacuj iloczyn mieszany na skali od −6M do 6M.',
      r3({
        vectors: [pose.a, pose.b, pose.c],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        hideReadouts: true,
      }),
      { type: 'quiz', options: mq.options, correct: mq.correct },
      { wrongText: `[a, b, c] = ${M}.` },
    ),
    ...actions.map((item, i) => {
      const q = quiz(rng, item.ok, item.bad)
      return st(
        `5.5q.${i}`,
        'Ćwiczenie 5.5 — działanie na M',
        'Quiz',
        item.q,
        r3({
          vectors: [pose.a, pose.b, pose.c],
          parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        }),
        { type: 'quiz', options: q.options, correct: q.correct },
        { wrongText: item.ok },
      )
    }),
  ]
}

function ex56(rng: Rng) {
  const cards = shuffle(rng, [
    { expr: '[a, b, c]', kind: 'SKALAR' },
    { expr: 'a × b', kind: 'WEKTOR' },
    { expr: '(a × b) · c', kind: 'SKALAR' },
    { expr: '(a × b) × c', kind: 'WEKTOR' },
    { expr: 'a · (b × c)', kind: 'SKALAR' },
    { expr: 'a × b × c', kind: 'BEZ SENSU' },
    { expr: '[a, a, b]', kind: 'SKALAR' },
    { expr: '(a · b) × c', kind: 'BEZ SENSU' },
    { expr: '[a, b, a + b]', kind: 'SKALAR' },
  ])
  const kinds = ['SKALAR', 'WEKTOR', 'BEZ SENSU']
  return cards.map((c, i) =>
    st(
      `5.6.${i}`,
      'Ćwiczenie 5.6 — skalar, wektor, bez sensu',
      c.expr,
      `Sklasyfikuj wyrażenie ${c.expr}.`,
      r3({ formula: c.expr, formulaTitle: 'Wyrażenie' }),
      { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
      { wrongText: `${c.expr} to ${c.kind}.` },
    ),
  )
}
