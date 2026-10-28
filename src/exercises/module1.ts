import { add, scale, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_K, r2, st } from './helpers'
import { decoys, fmtV, ivec, notCollinear, pick, quiz, type Rng, shuffle, uniqueVecs } from './rng'

export function buildModule1(rng: Rng) {
  return assemble('m1', [ex11(rng), ex12(rng), ex13(rng), ex14(rng), ex15(rng)])
}

function ex11(rng: Rng) {
  const target = ivec(rng, -3, 3, 2)
  const all = uniqueVecs(rng, 10, -3, 3, 2, [target])
  const points = all.map((p, i) => ({
    id: `p${i}`,
    position: p,
  }))
  const tid = points.find((p) => p.position[0] === target[0] && p.position[1] === target[1])!.id
  return [
    st(
      '1.1',
      'Ćwiczenie 1.1 — punkt w R²',
      'Wskaż punkt',
      `Dotknij punkt o współrzędnych ${fmtV(target, 2)}.`,
      r2({ points, integerSnap: true }),
      { type: 'touch', id: tid },
      { wrongText: 'To inny punkt. Szukaj podanych współrzędnych.' },
    ),
  ]
}

function samePoint(a: Vec3, b: Vec3) {
  return a[0] === b[0] && a[1] === b[1]
}

/** Długość odcinka na kratce: liczba całkowita albo pierwiastek z sumy kwadratów. */
export function lengthChoice(dx: number, dy: number): { answer: string; wrongs: string[] } {
  const n2 = dx * dx + dy * dy
  const root = Math.sqrt(n2)
  const whole = Math.abs(root - Math.round(root)) < 1e-6
  if (whole) {
    const n = Math.round(root)
    return {
      answer: String(n),
      wrongs: [String(n + 1), String(Math.max(0, n - 1)), String(n2), String(n + 2)],
    }
  }
  return {
    answer: `√${n2}`,
    wrongs: [`√${n2 + 4}`, `√${Math.max(1, n2 - 3)}`, String(Math.max(1, Math.round(root))), String(n2)],
  }
}

function tipAway(from: Vec3, avoid: Vec3, cloud: Vec3[]): Vec3 {
  const offsets: Vec3[] = [
    [2, 1, 0],
    [-1, 2, 0],
    [0, -2, 0],
    [2, -1, 0],
    [-2, 0, 0],
    [1, 2, 0],
  ]
  for (const off of offsets) {
    const tip = add(from, off)
    const clear =
      Math.hypot(tip[0] - avoid[0], tip[1] - avoid[1]) >= 0.55 &&
      cloud.every((p) => Math.hypot(tip[0] - p[0], tip[1] - p[1]) >= 0.55)
    if (clear) return tip
  }
  return add(from, [2.5, 2.5, 0])
}

function ex12(rng: Rng) {
  const P = ivec(rng, -3, 3, 2)
  let Q = ivec(rng, -3, 3, 2)
  for (let i = 0; i < 24 && samePoint(Q, P); i++) Q = ivec(rng, -3, 3, 2)
  if (samePoint(Q, P)) Q = [P[0] === 0 ? 1 : 0, P[1] === 0 ? 1 : P[1], 0]
  const cloud = uniqueVecs(rng, 10, -3, 3, 2, [P, Q])
  const points = cloud.map((p, i) => ({
    id: `p${i}`,
    position: p,
    color: '#9ecbff',
  }))
  const snapsAt = (goalId: string, goalAt: Vec3, anchor: 'tail' | 'tip') =>
    cloud.map((p, i) => ({
      id: samePoint(p, goalAt) ? goalId : `zmyłka-${anchor}-${i}`,
      position: p,
      forObject: 'hooked',
      anchor,
      radius: 0.42,
      marker: false as const,
    }))
  const start: Vec3 = [0, 0, 0]
  const tip = tipAway(P, Q, cloud)
  const choice = lengthChoice(Q[0] - P[0], Q[1] - P[1])
  const asked = quiz(rng, choice.answer, choice.wrongs)
  return [
    st(
      '1.2a',
      'Ćwiczenie 1.2 — wektor zaczepiony',
      'Początek wektora',
      `Wśród nieopisanych punktów ustaw początek wektora w miejscu o współrzędnych ${fmtV(P, 2)}.`,
      r2({
        points,
        vectors: [arrow('hooked', add(start, [2, 1, 0]), C_A, { from: start, label: 'v', constraint: 'place' })],
        snaps: snapsAt('at-P', P, 'tail'),
        integerSnap: true,
      }),
      { type: 'snap', objectId: 'hooked', zoneId: 'at-P' },
      { wrongText: 'To inny punkt. Szukaj podanych współrzędnych.' },
    ),
    st(
      '1.2b',
      'Ćwiczenie 1.2 — wektor zaczepiony',
      'Koniec wektora',
      `Ustaw koniec wektora w nieopisanym punkcie o współrzędnych ${fmtV(Q, 2)}.`,
      r2({
        points,
        vectors: [
          arrow('hooked', tip, C_A, {
            from: P,
            label: 'v',
            constraint: 'tip',
            grabAnchor: 'tip',
          }),
        ],
        snaps: snapsAt('at-Q', Q, 'tip'),
        integerSnap: true,
      }),
      { type: 'snap', objectId: 'hooked', zoneId: 'at-Q' },
      { wrongText: 'To inny punkt. Szukaj podanych współrzędnych.' },
    ),
    st(
      '1.2c',
      'Ćwiczenie 1.2 — wektor zaczepiony',
      'Długość wektora',
      `Jaką długość ma wektor od ${fmtV(P, 2)} do ${fmtV(Q, 2)}?`,
      r2({
        points,
        vectors: [arrow('hooked', Q, C_A, { from: P, label: 'v' })],
      }),
      { type: 'quiz', options: asked.options, correct: asked.correct },
      { wrongText: 'To inna długość. Zsumuj kwadraty składowych i wyciągnij pierwiastek.' },
    ),
  ]
}

function ex13(rng: Rng) {
  const L = pick(rng, [2, 3, 4])
  return [
    st(
      '1.3',
      'Ćwiczenie 1.3 — długość',
      'Ustaw długość',
      `Ustaw wektor zaczepiony w O tak, aby jego długość wynosiła ${L}. Kierunek wybierasz sam.`,
      r2({
        vectors: [arrow('a', [1.2, 0.8, 0], C_A, { label: 'v', constraint: 'tip', grabAnchor: 'tip' })],
        guideRadius: L,
      }),
      { type: 'length', objectId: 'a', value: L, tolerance: 0.22 },
    ),
  ]
}

function ex14(rng: Rng) {
  const [a] = notCollinear(rng, 1, 3, 2)
  const lambdas = shuffle(rng, [2, -1, 0.5])
  return lambdas.map((lam, i) =>
    st(
      `1.4.${i}`,
      'Ćwiczenie 1.4 — skalar',
      `λ = ${lam}`,
      `Przeskaluj wektor a wzdłuż jego prostej działania tak, aby λ = ${lam}.`,
      r2({
        vectors: [
          arrow('original-a', a, C_K, { label: 'a', opacity: 0.45, dashed: true }),
          arrow('scaled-a', a, C_A, { label: 'λa', constraint: 'scale', grabAnchor: 'tip', lineOfAction: true }),
        ],
        lambdaControl: true,
      }),
      { type: 'lambda', value: lam, tolerance: lam === 0.5 ? 0.1 : 0.14 },
    ),
  )
}

function ex15(rng: Rng) {
  const [a, b] = notCollinear(rng, 1, 2, 2)
  const sum = add(a, b)
  const dif = add(a, scale(b, -1))
  const neg = scale(a, -1)
  const two = scale(a, 2)
  const tasks: { name: string; say: string; target: Vec3 }[] = [
    { name: 'a+b', say: 'a plus b', target: sum },
    { name: 'a−b', say: 'a minus b', target: dif },
    { name: '−a', say: 'minus a', target: neg },
    { name: '2a', say: 'dwa a', target: two },
  ]
  const extra = decoys(rng, 2, -3, 3, 2, [sum, dif, neg, two, a, b])
  const pool = shuffle(rng, [sum, dif, neg, two, extra[0] ?? [3, -2, 0], extra[1] ?? [-3, 1, 0]])
  return tasks.map((t, i) => {
    const hit = pool.findIndex((p) => p[0] === t.target[0] && p[1] === t.target[1] && p[2] === t.target[2])
    return st(
      `1.5.${i}`,
      'Ćwiczenie 1.5 — kombinacje',
      t.name,
      `Wskaż wektor ${t.say}. Zielony to a, niebieski to b.`,
      r2({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          ...pool.map((p, k) => arrow(`c${k}`, p, C_K, { label: `k${k + 1}` })),
        ],
        sumGhost: false,
        hideReadouts: true,
      }),
      { type: 'touch', id: `c${hit}` },
      { wrongText: 'To inna kombinacja. Porównaj z a i b.' },
    )
  })
}
