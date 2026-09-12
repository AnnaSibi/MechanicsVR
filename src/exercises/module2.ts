import { add, cross, length, scale, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_K, r3, st } from './helpers'
import { combo, decoys, fmtV, ivec, notCollinear, pick, type Rng, shuffle, uniqueVecs } from './rng'

export function buildModule2(rng: Rng) {
  return assemble('m2', [ex21(rng), ex22(rng), ex23(rng), ex24(rng), ex25(rng)])
}

function ex21(rng: Rng) {
  const P = ivec(rng, -3, 3, 3)
  const all = uniqueVecs(rng, 8, -3, 3, 3, [P])
  const points = all.map((p, i) => ({
    id: `p${i}`,
    position: p,
    label: fmtV(p),
  }))
  const tid = points.find((p) => p.position[0] === P[0] && p.position[1] === P[1] && p.position[2] === P[2])!.id
  return [
    st(
      '2.1a',
      'Ćwiczenie 2.1 — punkt i wektor wodzący',
      'Wskaż punkt',
      `Dotknij punkt P = ${fmtV(P)}.`,
      r3({ points, integerSnap: true }),
      { type: 'touch', id: tid },
      { wrongText: 'To inny punkt.' },
    ),
    st(
      '2.1b',
      'Ćwiczenie 2.1 — punkt i wektor wodzący',
      'Wektor wodzący',
      'Patrz: z O wychodzi wektor wodzący do P. Cienie na ścianach pokazują składowe.',
      r3({
        points: [{ id: 'P', position: P, label: `P ${fmtV(P)}` }],
        vectors: [arrow('a', P, C_A, { label: 'OP' })],
      }),
      { type: 'continue' },
    ),
  ]
}

function ex22(rng: Rng) {
  const t = ivec(rng, -3, 3, 3)
  const pool = uniqueVecs(rng, 6, -3, 3, 3, [t])
  const hit = pool.findIndex((p) => p[0] === t[0] && p[1] === t[1] && p[2] === t[2])
  return [
    st(
      '2.2',
      'Ćwiczenie 2.2 — kombinacja i, j, k',
      'Wskaż kombinację',
      `Wskaż wektor ${combo(t)}.`,
      r3({
        vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: fmtV(p) })),
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To inna kombinacja wersorów.' },
    ),
  ]
}

function ex23(rng: Rng) {
  const [a, b] = notCollinear(rng, -2, 2, 3)
  const sum = add(a, b)
  const dif = add(a, scale(b, -1))
  const extras = decoys(rng, 4, -3, 3, 3, [sum, dif, a, b])
  const pool = shuffle(rng, [sum, dif, ...extras])
  const make = (id: string, target: Vec3, say: string) => {
    const hit = pool.findIndex((p) => p[0] === target[0] && p[1] === target[1] && p[2] === target[2])
    return st(
      id,
      'Ćwiczenie 2.3 — suma i różnica',
      say,
      `Wskaż ${say}. Zielony to a, niebieski to b.`,
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` })),
        ],
        sumGhost: false,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To nie ta kombinacja.' },
    )
  }
  return [make('2.3a', sum, 'a plus b'), make('2.3b', dif, 'a minus b')]
}

function ex24(rng: Rng) {
  const [a] = notCollinear(rng, -2, 2, 3)
  const lam = pick(rng, [-2, -1, 2, 3])
  const t = scale(a, lam)
  const extras = decoys(rng, 4, -4, 4, 3, [t, a, scale(a, -lam)])
  const pool = shuffle(rng, [t, ...extras])
  const hit = pool.findIndex((p) => p[0] === t[0] && p[1] === t[1] && p[2] === t[2])
  return [
    st(
      '2.4',
      'Ćwiczenie 2.4 — mnożenie przez skalar',
      `λ = ${lam}`,
      `Wskaż wektor λ a przy λ = ${lam}. Zielony to a.`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), ...pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `k${i + 1}` }))],
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To nie λa. Sprawdź zwrot i długość.' },
    ),
  ]
}

function basisOfPlane(n: Vec3): { u: Vec3; w: Vec3 } {
  const helper: Vec3 = Math.abs(n[2]) < 0.85 ? [0, 0, 1] : [1, 0, 0]
  const u = cross(n, helper)
  const w = cross(n, u)
  const su = length(u) || 1
  const sw = length(w) || 1
  return { u: scale(u, 2.4 / su), w: scale(w, 2.4 / sw) }
}

function ex25(rng: Rng) {
  const n = ivec(rng, -2, 2, 3)
  const neg = scale(n, -1)
  const extras = decoys(rng, 4, -3, 3, 3, [n, neg])
  const pool = shuffle(rng, [n, neg, ...extras])
  const hits = pool
    .map((p, i) => (p[0] === n[0] && p[1] === n[1] && p[2] === n[2] ? `c${i}` : p[0] === neg[0] && p[1] === neg[1] && p[2] === neg[2] ? `c${i}` : null))
    .filter((x): x is string => x !== null)
  const { u, w } = basisOfPlane(n)
  return [
    st(
      '2.5',
      'Ćwiczenie 2.5 — normalna do płaszczyzny',
      'Wskaż normalną',
      'Wskaż wektor prostopadły do półprzezroczystej płaszczyzny. Dopuszczalny jest też wektor przeciwny.',
      r3({
        vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `n${i + 1}` })),
        plane: { u, w, color: '#5aa7ff' },
      }),
      { type: 'touch-any', ids: hits },
      { wrongText: 'Ten wektor nie jest prostopadły do płaszczyzny.' },
    ),
  ]
}
