import type { PathId, Step } from '../curriculum/types'
import { cross, dot, length, scalarTriple, type Vec3 } from '../lib/vec'
import { arrow, C_A, C_B, C_C, C_K, r2, r3, st } from '../exercises/helpers'
import { combo, decoys, fmtV, integerCrossArea, ivec, mulberry32, notCollinear, pick, quiz, shuffle, thirdIndependent, uniqueVecs, type Rng } from '../exercises/rng'
import { EXAM_LENGTH } from './difficulty'

function span(path: PathId): { dim: 2 | 3; lo: number; hi: number } {
  if (path === 'A') return { dim: 2, lo: 1, hi: 3 }
  if (path === 'B') return { dim: 3, lo: -2, hi: 2 }
  return { dim: 3, lo: -3, hi: 3 }
}

function qPoint(path: PathId, rng: Rng): Step {
  const { dim, lo, hi } = span(path)
  const P = ivec(rng, lo, hi, dim)
  const all = uniqueVecs(rng, path === 'A' ? 6 : 8, lo, hi, dim, [P])
  const points = all.map((p, i) => ({ id: `p${i}`, position: p }))
  const tid = points.find((p) => p.position[0] === P[0] && p.position[1] === P[1] && p.position[2] === P[2])!.id
  const text =
    path === 'A'
      ? `Dotknij kropkę o współrzędnych ${fmtV(P, 2)}.`
      : path === 'B'
        ? `Dotknij punkt P = ${fmtV(P)}.`
        : `Wskaż punkt, którego wektor wodzący OP wynosi ${fmtV(P)}.`
  return st(
    'e1',
    'Pytanie 1 — punkt',
    path === 'A' ? 'Kropka na planszy' : 'Punkt',
    text,
    dim === 2 ? r2({ points, integerSnap: true }) : r3({ points, integerSnap: true }),
    { type: 'touch', id: tid },
    { expectedText: fmtV(P, dim), wrongText: 'To inny punkt.', exerciseIndex: 0 },
  )
}

function qCombo(path: PathId, rng: Rng): Step {
  const { dim, lo, hi } = span(path)
  const t = ivec(rng, lo, hi, dim)
  const pool = uniqueVecs(rng, 6, lo, hi, dim, [t])
  const hit = pool.findIndex((p) => p[0] === t[0] && p[1] === t[1] && p[2] === t[2])
  const kid = `${t[0] === 0 ? '' : t[0] > 0 ? `${t[0]} w prawo` : `${-t[0]} w lewo`}${
    t[1] === 0 ? '' : `${t[0] !== 0 ? ' i ' : ''}${t[1] > 0 ? `${t[1]} w górę` : `${-t[1]} w dół`}`
  }`
  const text =
    path === 'A'
      ? `Wskaż strzałkę: ${kid || 'zero'}.`
      : path === 'B'
        ? `Wskaż wektor ${combo(t)}.`
        : `Wskaż kombinację wersorów ${combo(t)}.`
  return st(
    'e2',
    'Pytanie 2 — kombinacja',
    path === 'A' ? 'Kratki' : 'Wersory',
    text,
    dim === 2
      ? r2({ vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: fmtV(p, 2) })) })
      : r3({ vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: fmtV(p) })) }),
    { type: 'touch', id: `c${hit}` },
    { expectedText: path === 'A' ? kid : combo(t), wrongText: 'To inna kombinacja.', exerciseIndex: 1 },
  )
}

function qSum(path: PathId, rng: Rng): Step {
  const { dim, lo, hi } = span(path)
  const [a, b] = notCollinear(rng, lo, hi, dim)
  const sum: Vec3 = [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
  const dif: Vec3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const two: Vec3 = [a[0] + a[0] + b[0], a[1] + a[1] + b[1], a[2] + a[2] + b[2]]
  const target = path === 'C' ? two : path === 'B' && rng() < 0.5 ? dif : sum
  const name = target === two ? '2a+b' : target === dif ? 'a−b' : 'a+b'
  const extras = decoys(rng, 4, lo - 1, hi + 1, dim, [sum, dif, two, a, b])
  const pool = shuffle(rng, [target, ...extras])
  const hit = pool.findIndex((p) => p[0] === target[0] && p[1] === target[1] && p[2] === target[2])
  const text =
    path === 'A'
      ? 'Wskaż strzałkę a plus b. Zielona to a, niebieska to b.'
      : `Wskaż wektor ${name}. Zielony to a, niebieski to b.`
  return st(
    'e3',
    'Pytanie 3 — suma',
    name,
    text,
    dim === 2
      ? r2({
          vectors: [
            arrow('a', a, C_A, { label: 'a' }),
            arrow('b', b, C_B, { label: 'b' }),
            ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
          ],
          sumGhost: false,
        })
      : r3({
          vectors: [
            arrow('a', a, C_A, { label: 'a' }),
            arrow('b', b, C_B, { label: 'b' }),
            ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
          ],
          sumGhost: false,
        }),
    { type: 'touch', id: `c${hit}` },
    { expectedText: `${name} = ${fmtV(target, dim)}`, wrongText: 'To inna kombinacja a i b.', exerciseIndex: 2 },
  )
}

function qScale(path: PathId, rng: Rng): Step {
  const { dim, lo, hi } = span(path)
  const [a] = notCollinear(rng, lo, hi, dim)
  const lam = path === 'A' ? 2 : path === 'B' ? pick(rng, [-1, 2]) : pick(rng, [-2, 3, -3])
  const t: Vec3 = [a[0] * lam, a[1] * lam, a[2] * lam]
  const extras = decoys(rng, 4, -4, 4, dim, [t, a, [a[0] * -lam, a[1] * -lam, a[2] * -lam]])
  const pool = shuffle(rng, [t, ...extras])
  const hit = pool.findIndex((p) => p[0] === t[0] && p[1] === t[1] && p[2] === t[2])
  const text =
    path === 'A'
      ? 'Wskaż strzałkę dwa razy dłuższą, w tę samą stronę co zielona a.'
      : `Wskaż wektor λa przy λ = ${lam}. Zielony to a.`
  return st(
    'e4',
    'Pytanie 4 — skalar',
    `λ = ${lam}`,
    text,
    dim === 2
      ? r2({
          vectors: [arrow('a', a, C_A, { label: 'a' }), ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` }))],
        })
      : r3({
          vectors: [arrow('a', a, C_A, { label: 'a' }), ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` }))],
        }),
    { type: 'touch', id: `c${hit}` },
    { expectedText: `λa = ${fmtV(t, dim)}`, wrongText: 'To nie λa. Sprawdź zwrot i długość.', exerciseIndex: 3 },
  )
}

function qLength(path: PathId, rng: Rng): Step {
    const a = path === 'A' ? ([pick(rng, [3, 4]), 0, 0] as Vec3) : ivec(rng, path === 'C' ? -3 : -2, path === 'C' ? 3 : 2, 3)
    const L = Math.round(length(a) * 1000) / 1000
  const nice = Number.isInteger(L) ? String(L) : L.toFixed(2)
  if (path === 'A') {
    const others = shuffle(rng, [
      [2, 0, 0] as Vec3,
      [0, 2, 0] as Vec3,
      [1, 1, 0] as Vec3,
      a,
    ])
    const hit = others.findIndex((p) => p[0] === a[0] && p[1] === a[1])
    return st(
      'e5',
      'Pytanie 5 — długość',
      `|v| = ${a[0]}`,
      `Wskaż strzałkę o długości ${a[0]} kratek.`,
      r2({ vectors: others.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })) }),
      { type: 'touch', id: `c${hit}` },
      { expectedText: `długość ${a[0]}`, wrongText: 'Ta strzałka ma inną długość.', exerciseIndex: 4 },
    )
  }
  const q = quiz(rng, nice, [String(Math.abs(a[0]) + Math.abs(a[1])), String(Math.abs(a[0])), String(Math.round(L + 2))])
  return st(
    'e5',
    'Pytanie 5 — długość',
    '|a|',
    path === 'C'
      ? `Ile wynosi |a| dla a = ${fmtV(a)}?`
      : `Obejrzyj wektor a. Ile wynosi jego długość |a|?`,
    r3({ vectors: [arrow('a', a, C_A, { label: 'a' })], hideReadouts: true }),
    { type: 'quiz', options: q.options, correct: q.correct },
    { expectedText: `|a| = ${nice}`, wrongText: `|a| = ${nice}.`, exerciseIndex: 4 },
  )
}

function qDot(path: PathId, rng: Rng): Step {
  if (path === 'A') {
    const kind = pick(rng, ['perp', 'same', 'opp'] as const)
    const b: Vec3 = kind === 'perp' ? [0, 2, 0] : kind === 'same' ? [3, 0, 0] : [-2, 0, 0]
    const labels = ['prostopadłe', 'w tę samą stronę', 'w przeciwne strony']
    const correct = kind === 'perp' ? 0 : kind === 'same' ? 1 : 2
    const expected = labels[correct]
    return st(
      'e6',
      'Pytanie 6 — ustawienie strzałek',
      'Kąt',
      'Zielona i niebieska strzałka: czy są prostopadłe, w tę samą stronę, czy w przeciwne strony?',
      r2({ vectors: [arrow('a', [3, 0, 0], C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' })] }),
      { type: 'quiz', options: labels, correct },
      { expectedText: expected, wrongText: `Są ${expected}.`, exerciseIndex: 5 },
    )
  }
  const [a, b] = notCollinear(rng, path === 'C' ? -3 : -2, path === 'C' ? 3 : 2, 3)
  const S = dot(a, b)
  const q = quiz(rng, String(S), [])
  return st(
    'e6',
    'Pytanie 6 — iloczyn skalarny',
    'a · b',
    path === 'C'
      ? `Oblicz a · b dla a = ${fmtV(a)}, b = ${fmtV(b)}. To ślad a⊗b.`
      : `Oblicz a · b dla a = ${fmtV(a)}, b = ${fmtV(b)}.`,
    r3({
      vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' })],
      hideReadouts: true,
    }),
    { type: 'quiz', options: q.options, correct: q.correct },
    { expectedText: `a · b = ${S}`, wrongText: `a · b = ${S}.`, exerciseIndex: 5 },
  )
}

/** Strzałki z treści pytania o typ wyrażenia, na układzie współrzędnych. */
function classifyScene(path: PathId, expr: string) {
  const title = path === 'A' ? 'Zadanie' : 'Wyrażenie'
  const a = arrow('a', [2, 0, 0], C_A, { label: 'a' })
  const bPlane = arrow('b', [0, 2, 0], C_B, { label: 'b' })
  const b = arrow('b', [0, 1, 1], C_B, { label: 'b' })
  const c = arrow('c', [0, 0, 2], C_C, { label: 'c' })
  const quiet = { formula: expr, formulaTitle: title, sumGhost: false as const }
  if (path === 'A') {
    if (expr.startsWith('strzałka a plus')) {
      return r2({ vectors: [a, bPlane], sumGhost: true, formula: expr, formulaTitle: title })
    }
    return r2({ vectors: [a], ...quiet })
  }
  if (expr === 'a + b') return r3({ vectors: [a, b], sumGhost: true, formula: expr, formulaTitle: title })
  if (expr === 'a · b' || expr === '(a · b) a') return r3({ vectors: [a, b], ...quiet })
  if (expr === 'a · b · c') return r3({ vectors: [a, b, c], ...quiet })
  if (expr === '(a · b) × c') return r3({ vectors: [a, b, c], ...quiet })
  if (expr === 'a × b') return r3({ vectors: [a, b], parallelogram: { aId: 'a', bId: 'b' }, ...quiet })
  if (expr === '(a × b) × c') return r3({ vectors: [a, b, c], parallelogram: { aId: 'a', bId: 'b' }, ...quiet })
  return r3({ vectors: [a, b, c], parallelepiped: { aId: 'a', bId: 'b', cId: 'c' }, ...quiet })
}

function qClassify(path: PathId, rng: Rng): Step {
  if (path === 'A') {
    const cards = [
      { expr: 'strzałka a plus strzałka b', kind: 'strzałka' },
      { expr: 'długość strzałki', kind: 'liczba' },
      { expr: 'długość plus strzałka', kind: 'nie da się' },
    ]
    const c = pick(rng, cards)
    const kinds = ['strzałka', 'liczba', 'nie da się']
    return st(
      'e7',
      'Pytanie 7 — co to jest',
      c.expr,
      `Co otrzymasz, gdy zrobisz: ${c.expr}?`,
      classifyScene(path, c.expr),
      { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
      { expectedText: c.kind, wrongText: `To jest: ${c.kind}.`, exerciseIndex: 6 },
    )
  }
  if (path === 'B') {
    const cards = [
      { expr: 'a · b', kind: 'LICZBA' },
      { expr: 'a + b', kind: 'WEKTOR' },
      { expr: 'a · b · c', kind: 'NIEWYKONALNE' },
      { expr: '(a · b) a', kind: 'WEKTOR' },
    ]
    const c = pick(rng, cards)
    const kinds = ['LICZBA', 'WEKTOR', 'NIEWYKONALNE']
    return st(
      'e7',
      'Pytanie 7 — klasyfikacja',
      c.expr,
      `Sklasyfikuj wyrażenie ${c.expr}.`,
      classifyScene(path, c.expr),
      { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
      { expectedText: c.kind, wrongText: `${c.expr} to ${c.kind}.`, exerciseIndex: 6 },
    )
  }
  const cards = [
    { expr: '[a, b, c]', kind: 'SKALAR' },
    { expr: 'a × b', kind: 'WEKTOR' },
    { expr: '(a · b) × c', kind: 'BEZ SENSU' },
    { expr: '(a × b) · c', kind: 'SKALAR' },
    { expr: '(a × b) × c', kind: 'WEKTOR' },
  ]
  const c = pick(rng, cards)
  const kinds = ['SKALAR', 'WEKTOR', 'BEZ SENSU']
  return st(
    'e7',
    'Pytanie 7 — typ wyrażenia',
    c.expr,
    `Sklasyfikuj ${c.expr}.`,
    classifyScene(path, c.expr),
    { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
    { expectedText: c.kind, wrongText: `${c.expr} to ${c.kind}.`, exerciseIndex: 6 },
  )
}

function qCross(path: PathId, rng: Rng): Step {
  if (path === 'A') {
    const a: Vec3 = [2, 0, 0]
    const b: Vec3 = [0, 2, 0]
    const r = cross(a, b)
    const pool = shuffle(rng, [r, [0, 0, -4] as Vec3, [2, 2, 0] as Vec3, [1, 0, 0] as Vec3])
    const hit = pool.findIndex((p) => p[0] === r[0] && p[1] === r[1] && p[2] === r[2])
    return st(
      'e8',
      'Pytanie 8 — strzałka wystająca',
      'Z planszy',
      'Zielona i niebieska leżą na planszy. Wskaż strzałkę, która wystaje z planszy w stronę do Ciebie (reguła prawej dłoni).',
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
        ],
        parallelogram: { aId: 'a', bId: 'b' },
        rightHand: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { expectedText: 'strzałka w górę (oś Z)', wrongText: 'Inny zwrot albo leży na planszy.', exerciseIndex: 7 },
    )
  }
  const [a, b] = notCollinear(rng, path === 'C' ? -3 : -2, path === 'C' ? 3 : 2, 3)
  const r = cross(a, b)
  if (path === 'C') {
    const q = quiz(rng, fmtV(r), [fmtV([-r[0], -r[1], -r[2]]), fmtV(a), fmtV(b)])
    return st(
      'e8',
      'Pytanie 8 — a × b',
      'Iloczyn wektorowy',
      `Oblicz a × b dla a = ${fmtV(a)}, b = ${fmtV(b)}.`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' })],
        parallelogram: { aId: 'a', bId: 'b' },
        hideReadouts: true,
        sarrus: 'cross-result',
      }),
      { type: 'quiz', options: q.options, correct: q.correct },
      { expectedText: `a × b = ${fmtV(r)}`, wrongText: `a × b = ${fmtV(r)}.`, exerciseIndex: 7 },
    )
  }
  const extras = decoys(rng, 4, -4, 4, 3, [r, [-r[0], -r[1], -r[2]], a, b])
  const pool = shuffle(rng, [r, ...extras])
  const hit = pool.findIndex((p) => p[0] === r[0] && p[1] === r[1] && p[2] === r[2])
  return st(
    'e8',
    'Pytanie 8 — a × b',
    'Iloczyn wektorowy',
    'Wskaż a × b. Zielony to a, niebieski to b. Wektor przeciwny nie jest poprawny.',
    r3({
      vectors: [
        arrow('a', a, C_A, { label: 'a' }),
        arrow('b', b, C_B, { label: 'b' }),
        ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
      ],
      parallelogram: { aId: 'a', bId: 'b' },
      rightHand: true,
    }),
    { type: 'touch', id: `c${hit}` },
    { expectedText: `a × b = ${fmtV(r)}`, wrongText: 'To nie a×b. Sprawdź zwrot prawej dłoni.', exerciseIndex: 7 },
  )
}

function qArea(path: PathId, rng: Rng): Step {
  if (path === 'A') {
    const labels = ['gdy strzałki w tę samą stronę', 'gdy tworzą kąt prosty', 'gdy jedna ma długość 0']
    return st(
      'e9',
      'Pytanie 9 — pole ramki',
      'Największe pole',
      'Kiedy ramka rozpięta na dwóch strzałkach ma największe pole?',
      r2({
        vectors: [arrow('a', [3, 0, 0], C_A, { label: 'a' }), arrow('b', [0, 2, 0], C_B, { label: 'b' })],
        parallelogram: { aId: 'a', bId: 'b' },
      }),
      { type: 'quiz', options: labels, correct: 1 },
      { expectedText: 'gdy tworzą kąt prosty', wrongText: 'Pole jest największe przy kącie prostym.', exerciseIndex: 8 },
    )
  }
  let a: Vec3
  let b: Vec3
  let area: number
  if (path === 'C') {
    const pair = integerCrossArea(rng, -3, 3)
    a = pair.a
    b = pair.b
    area = pair.area
  } else {
    a = [3, 0, 0]
    b = [0, pick(rng, [2, 3]), 0]
    area = length(cross(a, b))
  }
  const q = quiz(rng, String(area), [])
  return st(
    'e9',
    'Pytanie 9 — |a × b|',
    'Pole',
    path === 'C'
      ? `Oblicz |a × b| dla a = ${fmtV(a)}, b = ${fmtV(b)}.`
      : `Ile wynosi pole równoległoboku |a × b|? a = ${fmtV(a)}, b = ${fmtV(b)}.`,
    r3({
      vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' })],
      parallelogram: { aId: 'a', bId: 'b' },
      hideReadouts: true,
    }),
    { type: 'quiz', options: q.options, correct: q.correct },
    { expectedText: `|a × b| = ${area}`, wrongText: `|a × b| = ${area}.`, exerciseIndex: 8 },
  )
}

function qTriple(path: PathId, rng: Rng): Step {
  if (path === 'A') {
    const flat = rng() < 0.5
    const a: Vec3 = [2, 0, 0]
    const b: Vec3 = [0, 2, 0]
    const c: Vec3 = flat ? [1, 1, 0] : [0, 0, 2]
    return st(
      'e10',
      'Pytanie 10 — pudełko',
      'Objętość',
      'Spójrz na pudełko z trzech strzałek. Czy jest spłaszczone (objętość zero)?',
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        hideReadouts: true,
      }),
      { type: 'quiz', options: ['tak, spłaszczone', 'nie, ma objętość'], correct: flat ? 0 : 1 },
      {
        expectedText: flat ? 'spłaszczone' : 'ma objętość',
        wrongText: flat ? 'Trzy strzałki leżą na jednej planszy — pudełko jest płaskie.' : 'Pudełko sterczy — ma objętość.',
        exerciseIndex: 9,
      },
    )
  }
  const [a, b] = notCollinear(rng, path === 'C' ? -3 : -2, path === 'C' ? 3 : 2, 3)
  const coplanar = path === 'B' && rng() < 0.45
  const c = coplanar ? ([a[0] + b[0], a[1] + b[1], a[2] + b[2]] as Vec3) : thirdIndependent(rng, a, b, -2, 2)
  const S = scalarTriple(a, b, c)
  if (path === 'B') {
    return st(
      'e10',
      'Pytanie 10 — współpłaszczyznowość',
      '[a, b, c]',
      `Czy a, b, c są współpłaszczyznowe? a = ${fmtV(a)}, b = ${fmtV(b)}, c = ${fmtV(c)}.`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        hideReadouts: true,
      }),
      { type: 'quiz', options: ['TAK', 'NIE'], correct: Math.abs(S) < 0.001 ? 0 : 1 },
      {
        expectedText: Math.abs(S) < 0.001 ? 'TAK' : 'NIE',
        wrongText: Math.abs(S) < 0.001 ? `[a, b, c] = 0 — są współpłaszczyznowe.` : `[a, b, c] = ${S} — nie są współpłaszczyznowe.`,
        exerciseIndex: 9,
      },
    )
  }
  const q = quiz(rng, String(S), [])
  return st(
    'e10',
    'Pytanie 10 — iloczyn mieszany',
    '[a, b, c]',
    `Oblicz [a, b, c] = (a × b) · c dla a = ${fmtV(a)}, b = ${fmtV(b)}, c = ${fmtV(c)}.`,
    r3({
      vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
      parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      sarrus: 'triple',
      hideReadouts: true,
    }),
    { type: 'quiz', options: q.options, correct: q.correct },
    { expectedText: `[a, b, c] = ${S}`, wrongText: `[a, b, c] = ${S}.`, exerciseIndex: 9 },
  )
}

const BUILDERS = [qPoint, qCombo, qSum, qScale, qLength, qDot, qClassify, qCross, qArea, qTriple]

export function buildExam(path: PathId, seed: number): Step[] {
  const rng = mulberry32(seed)
  const steps = BUILDERS.map((fn) => fn(path, rng))
  if (steps.length !== EXAM_LENGTH) throw new Error('Egzamin musi mieć 10 pytań')
  return steps
}
