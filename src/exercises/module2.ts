import { add, cross, length, scale, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_K, r3, st } from './helpers'
import { combo, decoys, ivec, key, notCollinear, type Rng, shuffle, uniqueVecs } from './rng'
import { speakCombo, speakLambda, speakVec } from './speak'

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
      `W przestrzeni punkt ma trzy współrzędne. Na tablicy widzisz ${speakVec(P)}. Wskaż odpowiadający jej punkt. Ujemna współrzędna to strona przeciwna do kierunku osi.`,
      r3({ points, integerSnap: true }),
      { type: 'touch', id: tid },
      { wrongText: 'To inny punkt.' },
    ),
    st(
      '2.1b',
      'Ćwiczenie 2.1 — punkt i wektor wodzący',
      'Wektor wodzący',
      'Po wyborze punktu powstaje wektor zaczepiony w początku układu, od O do wybranego punktu. Jego składowe to właśnie współrzędne tego punktu.',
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
      `Na tablicy widzisz ${speakCombo(t)}. Współczynniki przy i, j i k to składowe. Wskaż wektor równy tej kombinacji liniowej wersorów.`,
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
      say === 'a plus b'
        ? 'Wskaż wektor będący sumą a i b. Składowe dodane osobno w każdej osi. Zielony to a, niebieski to b.'
        : 'Teraz wskaż różnicę a minus b. To to samo, co dodać do a wektor przeciwny do b.',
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

function evenish(rng: Rng): Vec3 {
  for (let i = 0; i < 30; i++) {
    const v: Vec3 = [2 * (rng() < 0.5 ? -1 : 1) * (1 + Math.floor(rng() * 2)), 2 * (rng() < 0.5 ? -1 : 1) * Math.floor(rng() * 2), 0]
    if (v[0] !== 0 || v[1] !== 0) return v
  }
  return [2, 0, 0]
}

function ex24(rng: Rng) {
  const half = rng() < 0.35
  const a = half ? evenish(rng) : ivec(rng, -2, 2, 3)
  const lam = half ? 0.5 : pickOne(rng)
  const scaled = scale(a, lam)
  const target: Vec3 = [Math.round(scaled[0]), Math.round(scaled[1]), Math.round(scaled[2])]
  const neg: Vec3 = [-target[0], -target[1], -target[2]]
  const required = [target]
  if (key(neg) !== key(target)) required.push(neg)
  if (key(a) !== key(target) && !required.some((v) => key(v) === key(a))) required.push(a)
  const extras = decoys(rng, 6 - required.length, -4, 4, 3, required)
  const pool = shuffle(rng, [...required, ...extras])
  const hit = pool.findIndex((p) => key(p) === key(target))
  const tails: Vec3[] = [
    [3.2, 1.6, 0],
    [-3.2, 1.6, 0],
    [3.2, -1.8, 0],
    [-3.2, -1.8, 0],
    [0.4, 3.2, 1.2],
    [0.4, -3.2, 1.2],
  ]
  const lamText = lam === 0.5 ? '1/2' : String(lam)
  return [
    st(
      '2.4',
      'Ćwiczenie 2.4 — skalowanie',
      `λ = ${lamText}`,
      `Dany jest wektor a i współczynnik lambda równa się ${speakLambda(lam)}. Skalowanie mnoży każdą składową przez lambda. Wskaż wektor równy lambda a. Przy lambda dodatnim zwrot jest ten sam, przy ujemnym przeciwny.`,
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          ...pool.map((p, i) => arrow(`c${i}`, add(tails[i] ?? [3, 0, 0], p), C_K, { from: tails[i] ?? [3, 0, 0] })),
        ],
        hideReadouts: true,
        sumGhost: false,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To nie jest wynik skalowania a o podane λ.' },
    ),
  ]
}

function pickOne(rng: Rng): number {
  const pool = [2, -1, -2, 3]
  return pool[Math.floor(rng() * pool.length)]!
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
      'Na scenie widzisz płaszczyznę. Wskaż wektor do niej prostopadły, normalną. Dopuszczalny jest też zwrot przeciwny. Strzałka leżąca na płaszczyźnie albo skośna do niej nie jest normalną.',
      r3({
        vectors: pool.map((p, i) => arrow(`c${i}`, p, C_K, { label: `n${i + 1}` })),
        plane: { u, w, color: '#5aa7ff' },
      }),
      { type: 'touch-any', ids: hits },
      { wrongText: 'Ten wektor nie jest prostopadły do płaszczyzny.' },
    ),
  ]
}
