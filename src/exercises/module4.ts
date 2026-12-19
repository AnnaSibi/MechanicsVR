import { almostEqual, cross, length, scale, sub, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_K, C_R, r2, r3, st, startTip } from './helpers'
import { decoys, fmtV, ivec, key, notCollinear, pick, quiz, type Rng, shuffle } from './rng'
import { speakNum, speakVec } from './speak'

export function buildModule4(rng: Rng) {
  return assemble('m4', [ex41(rng), ex42(rng), ex43(rng), ex44(rng), ex45(rng)])
}

function ex41(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const r = cross(a, b)
  const neg = scale(r, -1)
  const extras = decoys(rng, 4, -4, 4, 3, [r, neg, a, b])
  const pool = shuffle(rng, [r, neg, ...extras])
  const hit = pool.findIndex((p) => p[0] === r[0] && p[1] === r[1] && p[2] === r[2])
  return [
    st(
      '4.1',
      'Ćwiczenie 4.1 — wskaż a × b',
      'Iloczyn wektorowy',
      'Przed tobą dwa wektory: zielone a i niebieskie b. Wskaż ich iloczyn wektorowy, wektor prostopadły do obu, o zwrocie zgodnym z regułą prawej dłoni. Wektor przeciwny nie jest poprawny.',
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
        ],
        parallelogram: { aId: 'a', bId: 'b' },
        rightHand: true,
        hideReadouts: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To nie a×b. Sprawdź zwrot (prawa dłoń) i prostopadłość.' },
    ),
  ]
}

function ex42(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const r = cross(a, b)
  const missing = pick(rng, ['a', 'b'] as const)
  const known = missing === 'a' ? b : a
  const target = missing === 'a' ? a : b
  const forbidden = [a, b, r, scale(r, -1)]
  const extras: Vec3[] = []
  const seen = new Set(forbidden.map(key))
  let guard = 0
  while (extras.length < 4 && guard++ < 120) {
    const d = ivec(rng, -3, 3, 3)
    if (seen.has(key(d))) continue
    const produced = missing === 'a' ? cross(d, known) : cross(known, d)
    if (almostEqual(produced, r, 0.2) || length(sub(d, target)) < 0.2) continue
    seen.add(key(d))
    extras.push(d)
  }
  const pool = shuffle(rng, [target, ...extras])
  const hit = pool.findIndex((p) => p[0] === target[0] && p[1] === target[1] && p[2] === target[2])
  return [
    st(
      '4.2',
      'Ćwiczenie 4.2 — odtwórz czynnik',
      `Znajdź ${missing}`,
      `Znasz wynik iloczynu wektorowego oraz jeden czynnik. Wskaż drugi czynnik, który razem z danym wektorem daje złoty wynik. Szukasz wektora ${missing}.`,
      r3({
        vectors: [
          arrow('r', r, C_R, { label: 'r = a×b' }),
          arrow(missing === 'a' ? 'b' : 'a', known, missing === 'a' ? C_B : C_A, { label: missing === 'a' ? 'b' : 'a' }),
          ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
        ],
        rightHand: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To nie ten czynnik. Pamiętaj: r jest prostopadłe do obu.' },
    ),
  ]
}

function ex43(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const r = cross(a, b)
  const chips = shuffle(rng, [
    { id: 'ax', label: `aₓ = ${a[0]}` },
    { id: 'ay', label: `aᵧ = ${a[1]}` },
    { id: 'az', label: `a_z = ${a[2]}` },
    { id: 'bx', label: `bₓ = ${b[0]}` },
    { id: 'by', label: `bᵧ = ${b[1]}` },
    { id: 'bz', label: `b_z = ${b[2]}` },
  ])
  const q = quiz(rng, fmtV(r), [fmtV(scale(r, -1)), fmtV(a), fmtV(b)])
  return [
    st(
      '4.3a',
      'Ćwiczenie 4.3 — wyznacznik i Sarrus',
      'Wypełnij macierz',
      `Iloczyn wektorowy zapiszesz jako wyznacznik: w pierwszym wierszu wersory, pod spodem składowe a i b. a równa się ${speakVec(a)}. b równa się ${speakVec(b)}. Dotykaj etykiet w kolejności podświetlanego pola: najpierw wiersz a, potem wiersz b.`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' })],
        sarrus: 'cross-frame',
        chips,
        formula: '| i   j   k  |\n| aₓ  aᵧ  a_z |\n| bₓ  bᵧ  b_z |',
        formulaTitle: 'det',
      }),
      { type: 'touch-all', ids: ['ax', 'ay', 'az', 'bx', 'by', 'bz'], ordered: true },
      { wrongText: 'Inna kolejność. Najpierw wiersz a, potem wiersz b.' },
    ),
    st(
      '4.3b',
      'Ćwiczenie 4.3 — wynik Sarrusa',
      'Odczytaj a × b',
      'Macierz jest gotowa. Reguła Sarrusa zbiera iloczyny przy wersorach. Wynikiem jest wektor, nie liczba. Który zapis to a krzyżyk b?',
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('r', r, C_R, { label: 'a×b' }),
        ],
        sarrus: 'cross-result',
        parallelogram: { aId: 'a', bId: 'b' },
        hideReadouts: true,
      }),
      { type: 'quiz', options: q.options, correct: q.correct },
      { wrongText: `a × b = ${fmtV(r)}.` },
    ),
  ]
}

function ex44(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const r = cross(a, b)
  return [
    st(
      '4.4a',
      'Ćwiczenie 4.4 — siatka całkowita',
      'Ustaw a',
      `Ustaw zielony wektor a według tablicy docelowej ${speakVec(a)}. Gdy składowa jest poprawna, grot siada na siatce całkowitej.`,
      r3({
        vectors: [arrow('a', startTip(a, [1, 0, 0]), C_A, { label: 'a', constraint: 'tip', grabAnchor: 'tip' })],
        integerSnap: true,
      }),
      { type: 'place', objectId: 'a', position: a, tolerance: 0.35 },
    ),
    st(
      '4.4b',
      'Ćwiczenie 4.4 — siatka całkowita',
      'Ustaw b',
      `Teraz niebieski wektor b według tablicy ${speakVec(b)}. Te same zasady: docelowe składowe i przyciągnięcie do siatki.`,
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', startTip(b, [0, 1, 0]), C_B, { label: 'b', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
      }),
      { type: 'place', objectId: 'b', position: b, tolerance: 0.35 },
    ),
    st(
      '4.4c',
      'Ćwiczenie 4.4 — siatka całkowita',
      'Ustaw a × b',
      `a i b są ustawione. Ustaw pomarańczowy wektor wyniku w a krzyżyk b równa się ${speakVec(r)}. Kierunek i zwrot zgodne z regułą prawej dłoni, długość równa polu równoległoboku.`,
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('r', startTip(r, [0, 0, 1]), C_R, { label: 'a×b', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
        parallelogram: { aId: 'a', bId: 'b' },
      }),
      { type: 'place', objectId: 'r', position: r, tolerance: 0.4 },
    ),
  ]
}

function ex45(rng: Rng) {
  const la = 3
  const lb = 2
  const Pstar = pick(rng, [2, 3])
  const Pmax = la * lb
  const scene = (tip: Vec3) =>
    r2({
      vectors: [
        arrow('a', [la, 0, 0], C_A, { label: 'a' }),
        arrow('b', tip, C_B, { label: 'b', constraint: 'orbit', grabAnchor: 'tip' }),
      ],
      parallelogram: { aId: 'a', bId: 'b' },
      angleControl: true,
    })
  return [
    st(
      '4.5a',
      'Ćwiczenie 4.5 — pole równoległoboku',
      `P = ${Pstar}`,
      `Długości a i b są ustalone: moduł a równa się ${speakNum(la)}, moduł b równa się ${speakNum(lb)}. Możesz tylko zmieniać kąt. Pierwszy cel: pole równoległoboku ma wynosić ${speakNum(Pstar)}.`,
      scene([0, lb, 0]),
      { type: 'area-value', aId: 'a', bId: 'b', value: Pstar, tolerance: 0.35 },
    ),
    st(
      '4.5b',
      'Ćwiczenie 4.5 — pole trójkąta',
      `½P = ${Pstar}`,
      `Drugi cel: pole trójkąta między a i b ma wynosić ${Pstar}. Trójkąt to połowa równoległoboku, więc pole równoległoboku ma być ${2 * Pstar}.`,
      scene([lb * Math.cos(Math.PI / 9), lb * Math.sin(Math.PI / 9), 0]),
      { type: 'area-value', aId: 'a', bId: 'b', value: 2 * Pstar, tolerance: 0.35 },
    ),
    st(
      '4.5c',
      'Ćwiczenie 4.5 — pole maksymalne',
      `P_max = ${Pmax}`,
      `Trzeci cel: największe możliwe pole przy tych długościach, czyli ${Pmax}. Ustaw wektory prostopadle.`,
      scene([lb, 0, 0]),
      { type: 'area-value', aId: 'a', bId: 'b', value: Pmax, tolerance: 0.3 },
    ),
    st(
      '4.5d',
      'Ćwiczenie 4.5 — pole zero',
      'P = 0',
      'Czwarty cel: sprowadź pole do zera. Ustaw wektory równolegle, kąt zero albo sto osiemdziesiąt stopni.',
      scene([0, lb, 0]),
      { type: 'area-value', aId: 'a', bId: 'b', value: 0, tolerance: 0.28 },
    ),
  ]
}
