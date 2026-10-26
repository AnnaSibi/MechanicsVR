import { add, cross, length, scale, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_K, r3, st } from './helpers'
import { combo, decoys, fmtV, ivec, key, notCollinear, type Rng, shuffle, uniqueVecs } from './rng'

function collinear(a: Vec3, b: Vec3): boolean {
  return length(cross(a, b)) < 1e-6
}

/** Sześć strzałek z jednego punktu, żadne dwie na tej samej prostej. */
function spread(rng: Rng, n: number, lo: number, hi: number, required: Vec3[]): Vec3[] {
  const seen = new Set(required.map(key))
  const out = required.slice()
  let guard = 0
  while (out.length < n && guard++ < 400) {
    const v = ivec(rng, lo, hi, 3)
    if (seen.has(key(v))) continue
    if (out.some((u) => collinear(u, v))) continue
    seen.add(key(v))
    out.push(v)
  }
  return shuffle(rng, out)
}

function differentVectors(rng: Rng): [Vec3, Vec3] {
  for (let i = 0; i < 40; i++) {
    const a = ivec(rng, -2, 2, 3)
    const b = ivec(rng, -2, 2, 3)
    if (key(a) !== key(b) && !collinear(a, b)) return [a, b]
  }
  return [
    [1, 0, 0],
    [0, 1, 0],
  ]
}

export function buildModule2(rng: Rng) {
  return assemble('m2', [ex21(rng), ex22(rng), ex23(rng), ex24(rng), ex25(rng)])
}

function ex21(rng: Rng) {
  const P = ivec(rng, -3, 3, 3)
  const all = uniqueVecs(rng, 8, -3, 3, 3, [P])
  const points = all.map((p, i) => ({
    id: `p${i}`,
    position: p,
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
        points: [{ id: 'P', position: P, label: 'P' }],
        vectors: [arrow('a', P, C_A, { label: 'OP' })],
      }),
      { type: 'continue' },
    ),
  ]
}

function ex22(rng: Rng) {
  const t = ivec(rng, -2, 2, 3)
  const pool = spread(rng, 6, -2, 2, [t])
  const hit = pool.findIndex((p) => key(p) === key(t))
  return [
    st(
      '2.2',
      'Ćwiczenie 2.2 — kombinacja i, j, k',
      'Wskaż kombinację',
      `Wskaż wektor ${combo(t)}.`,
      r3({
        vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K)),
        hideReadouts: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To inna kombinacja wersorów.', expectedText: combo(t) },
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
        hideReadouts: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To nie ta kombinacja.' },
    )
  }
  return [make('2.3a', sum, 'a plus b'), make('2.3b', dif, 'a minus b')]
}

function ex24(rng: Rng) {
  const [coords, comboVec] = differentVectors(rng)
  const ask = (id: string, title: string, text: string, target: Vec3, wrong: string, expected: string) => {
    const pool = spread(rng, 6, -2, 2, [target])
    const hit = pool.findIndex((p) => key(p) === key(target))
    return st(
      id,
      'Ćwiczenie 2.4 — współrzędne i wersory',
      title,
      text,
      r3({
        vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K)),
        hideReadouts: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: wrong, expectedText: expected },
    )
  }
  return [
    ask('2.4a', 'Współrzędne', `Wskaż wektor o współrzędnych ${fmtV(coords)}.`, coords, 'To inny wektor.', fmtV(coords)),
    ask(
      '2.4b',
      'Kombinacja wersorów',
      `Wskaż wektor ${combo(comboVec)}.`,
      comboVec,
      'To inna kombinacja wersorów.',
      combo(comboVec),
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
