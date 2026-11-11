import { scalarTriple, type Vec3 } from '../lib/vec'
import { assemble, arrow, C_A, C_B, C_C, r3, st, startTip } from './helpers'
import { notCollinear, pick, quiz, thirdIndependent, type Rng, shuffle } from './rng'
import { speakClassify, speakNum } from './speak'

const BINS5 = ['−16 … −13', '−12 … −9', '−8 … −5', '−4 … −1', '0', '1 … 4', '5 … 8', '9 … 12', '13 … 16']
const GRID = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]

function bin5(V: number): number {
  if (V === 0) return 4
  if (V < -12) return 0
  if (V < -8) return 1
  if (V < -4) return 2
  if (V < 0) return 3
  if (V <= 4) return 5
  if (V <= 8) return 6
  if (V <= 12) return 7
  return 8
}

function mLabel(k: number): string {
  if (k === 0) return '0'
  if (k === 1) return 'M'
  if (k === -1) return '−M'
  return `${k < 0 ? '−' : ''}${Math.abs(k)}M`
}

export function buildModule5(rng: Rng) {
  return assemble('m5', [ex51(rng), ex52(rng), ex53(rng), ex54(rng), ex55(rng), ex56(rng)])
}

function inside(v: Vec3, limit: number): boolean {
  return v.every((n) => n >= -limit && n <= limit)
}

function sameVec(p: Vec3, q: Vec3): boolean {
  return p[0] === q[0] && p[1] === q[1] && p[2] === q[2]
}

function coplanarPartner(a: Vec3, b: Vec3, limit: number): Vec3 {
  const options: Vec3[] = []
  for (const k of [2, -2, 1, -1]) {
    options.push([k * a[0], k * a[1], k * a[2]], [k * b[0], k * b[1], k * b[2]])
  }
  options.push(
    [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
  )
  for (const c of options) {
    if (!inside(c, limit)) continue
    if (c[0] === 0 && c[1] === 0 && c[2] === 0) continue
    if (sameVec(c, a) || sameVec(c, b)) continue
    if (Math.abs(scalarTriple(a, b, c)) > 1e-6) continue
    return c
  }
  return a
}

function mix(slot: 'a' | 'b' | 'c', unknown: Vec3, first: Vec3, second: Vec3): number {
  if (slot === 'a') return scalarTriple(unknown, first, second)
  if (slot === 'b') return scalarTriple(first, unknown, second)
  return scalarTriple(first, second, unknown)
}

function volumeCatalog(slot: 'a' | 'b' | 'c', first: Vec3, second: Vec3, limit: number): Map<number, Vec3> {
  const found = new Map<number, Vec3>()
  for (let x = -limit; x <= limit; x++) {
    for (let y = -limit; y <= limit; y++) {
      for (let z = -limit; z <= limit; z++) {
        if (x === 0 && y === 0 && z === 0) continue
        const abs = Math.abs(Math.round(mix(slot, [x, y, z], first, second)))
        if (abs >= 1 && abs <= 12 && !found.has(abs)) found.set(abs, [x, y, z])
      }
    }
  }
  return found
}

function awayFrom(rng: Rng, slot: 'a' | 'b' | 'c', first: Vec3, second: Vec3, limit: number, goalAbs: number): Vec3 {
  const options: Vec3[] = []
  for (let x = -limit; x <= limit && options.length < 40; x++) {
    for (let y = -limit; y <= limit && options.length < 40; y++) {
      for (let z = -limit; z <= limit && options.length < 40; z++) {
        if (x === 0 && y === 0 && z === 0) continue
        const v: Vec3 = [x, y, z]
        const abs = Math.abs(Math.round(mix(slot, v, first, second)))
        if (Math.abs(abs - goalAbs) > 0.4) options.push(v)
      }
    }
  }
  return options.length ? pick(rng, options) : [1, 0, 0]
}

function ex51(rng: Rng) {
  const [a, b] = notCollinear(rng, -5, 5, 3)
  const coplanar = rng() < 0.5
  const c = coplanar ? coplanarPartner(a, b, 5) : thirdIndependent(rng, a, b, -5, 5)
  const S = scalarTriple(a, b, c)
  const targets = { a, b, c }
  return [
    st(
      '5.1a',
      'Ćwiczenie 5.1',
      'Ustaw a',
      'Ustaw zielony wektor a według tablicy. Gdy składowa jest poprawna, grot siada na siatce całkowitej. Potem odsłonisz iloczyn mieszany i ocenisz, czy wektory są komplanarne.',
      r3({
        vectors: [arrow('a', startTip(a, [1, 0, 0]), C_A, { label: 'a', constraint: 'tip', grabAnchor: 'tip' })],
        integerSnap: true,
        axisRange: 6,
        hideReadouts: true,
        vectorTargets: targets,
        componentPad: 'a',
      }),
      { type: 'place', objectId: 'a', position: a, tolerance: 0.35 },
    ),
    st(
      '5.1b',
      'Ćwiczenie 5.1',
      'Ustaw b',
      'Teraz niebieski wektor b według tablicy. Na scenie widoczny jest też iloczyn wektorowy.',
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', startTip(b, [0, 1, 0]), C_B, { label: 'b', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
        axisRange: 6,
        hideReadouts: true,
        parallelogram: { aId: 'a', bId: 'b' },
        crossProduct: true,
        vectorTargets: targets,
        componentPad: 'b',
      }),
      { type: 'place', objectId: 'b', position: b, tolerance: 0.35 },
    ),
    st(
      '5.1c',
      'Ćwiczenie 5.1',
      'Ustaw c',
      'Ustaw czerwony wektor c według tablicy. Na scenie widoczny jest wynikowy iloczyn mieszany.',
      r3({
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('c', startTip(c, [0, 0, 1]), C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
        integerSnap: true,
        axisRange: 6,
        hideReadouts: true,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        crossProduct: true,
        tripleReadout: 'crossVolume',
        vectorTargets: targets,
        componentPad: 'c',
      }),
      { type: 'place', objectId: 'c', position: c, tolerance: 0.35 },
    ),
    st(
      '5.1d',
      'Ćwiczenie 5.1',
      'Komplanarne?',
      'Czy wektory te są komplanarne? Wybierz tak albo nie.',
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        axisRange: 6,
        hideReadouts: true,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        crossProduct: true,
        tripleReadout: 'crossVolume',
        vectorTargets: targets,
      }),
      { type: 'quiz', options: ['TAK', 'NIE'], correct: Math.abs(S) < 0.001 ? 0 : 1 },
      { wrongText: Math.abs(S) < 0.001 ? 'Objętość zerowa — są współpłaszczyznowe.' : 'Równoległościan ma objętość — nie są współpłaszczyznowe.' },
    ),
  ]
}

function ex52(rng: Rng) {
  const limit = 5
  let a: Vec3 = [1, 0, 0]
  let b: Vec3 = [0, 1, 0]
  let vStar = 1
  let solutionC: Vec3 = [0, 0, 1]
  for (let i = 0; i < 40; i++) {
    const pair = notCollinear(rng, -limit, limit, 3)
    const vols = volumeCatalog('c', pair[0], pair[1], limit)
    const keys = [...vols.keys()]
    if (!keys.length) continue
    a = pair[0]
    b = pair[1]
    vStar = pick(rng, keys)
    solutionC = vols.get(vStar) ?? solutionC
    break
  }
  const startC = awayFrom(rng, 'c', a, b, limit, 0)
  const flatC = coplanarPartner(a, b, limit)
  const role = pick(rng, ['a', 'b'] as const)
  const fixedFirst = role === 'a' ? b : a
  const fixedSecond = solutionC
  const nextVols = volumeCatalog(role, fixedFirst, fixedSecond, limit)
  const nextKeys = [...nextVols.keys()]
  const vNext = nextKeys.length ? pick(rng, nextKeys) : vStar
  const startUnknown = awayFrom(rng, role, fixedFirst, fixedSecond, limit, vNext)
  const posed = {
    a: role === 'a' ? startUnknown : a,
    b: role === 'b' ? startUnknown : b,
    c: solutionC,
  }
  const box = {
    integerSnap: true,
    axisRange: 6,
    parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
    formula: `V* = ${vStar}`,
    formulaTitle: 'cel',
  }
  return [
    st(
      '5.2a',
      'Ćwiczenie 5.2 — zadana objętość',
      'V = 0',
      'Dane są dwa wektory i docelowa objętość. Zanim trafisz w V gwiazdka, ustaw c tak, by V równało się 0. Trzeci wektor leży wtedy w płaszczyźnie dwóch pozostałych.',
      r3({
        ...box,
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('c', startC, C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
      }),
      { type: 'triple-volume', mode: 'abs', value: 0 },
    ),
    st(
      '5.2b',
      'Ćwiczenie 5.2 — zadana objętość',
      `V* = ${vStar}`,
      'Ustaw trzeci wektor tak, by objętość, moduł V, równała się V* z tablicy. Znak wyniku może być dodatni albo ujemny. Ważna jest wartość bezwzględna.',
      r3({
        ...box,
        vectors: [
          arrow('a', a, C_A, { label: 'a' }),
          arrow('b', b, C_B, { label: 'b' }),
          arrow('c', flatC, C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
      }),
      { type: 'triple-volume', mode: 'abs', value: vStar },
    ),
    st(
      '5.2c',
      'Ćwiczenie 5.2 — inna niewiadoma',
      `Szukasz ${role}, V* = ${vNext}`,
      `Teraz szukasz wektora ${role}. Dane są dwa pozostałe. Ustaw go tak, by moduł iloczynu mieszanego równał się V* z tablicy. Znak może być dodatni albo ujemny.`,
      r3({
        vectors: [
          arrow('a', posed.a, C_A, { label: 'a', ...(role === 'a' ? { constraint: 'tip' as const, grabAnchor: 'tip' as const } : {}) }),
          arrow('b', posed.b, C_B, { label: 'b', ...(role === 'b' ? { constraint: 'tip' as const, grabAnchor: 'tip' as const } : {}) }),
          arrow('c', posed.c, C_C, { label: 'c' }),
        ],
        integerSnap: true,
        axisRange: 6,
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        formula: `V* = ${vNext}`,
        formulaTitle: 'cel',
      }),
      { type: 'triple-volume', mode: 'abs', value: vNext },
    ),
  ]
}

function ex53(rng: Rng) {
  const [a, b] = notCollinear(rng, -5, 5, 3)
  const c = thirdIndependent(rng, a, b, -5, 5)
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
      'Ze składowych ułożysz macierz wyznacznika: wiersz to wektor, kolumna to oś. W macierzy świeci się kolejne pole. Dotykaj etykiet w kolejności wierszy a, b i c.',
      r3({
        axisRange: 6,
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
      'Macierz gotowa. Reguła Sarrusa dopisze kolumny, zbierze iloczyny i pokaże wyznacznik. Ile wynosi iloczyn mieszany a, b, c? To ta sama liczba co wyznacznik.',
      r3({
        axisRange: 6,
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        sarrus: 'triple',
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      }),
      { type: 'quiz', options: q.options, correct: q.correct },
      { wrongText: `[a, b, c] = ${S}.` },
    ),
  ]
}

function boundedTriple(rng: Rng): { a: Vec3; b: Vec3; c: Vec3; V: number } {
  if (rng() < 0.2) {
    const [a, b] = notCollinear(rng, -4, 4, 3)
    return { a, b, c: coplanarPartner(a, b, 4), V: 0 }
  }
  for (let i = 0; i < 60; i++) {
    const [a, b] = notCollinear(rng, -4, 4, 3)
    const c = thirdIndependent(rng, a, b, -4, 4)
    const V = Math.round(scalarTriple(a, b, c))
    if (Math.abs(V) >= 1 && Math.abs(V) <= 15) return { a, b, c, V }
  }
  return { a: [2, 0, 0], b: [0, 2, 0], c: [0, 0, 2], V: 8 }
}

function ex54(rng: Rng) {
  const { a, b, c, V } = boundedTriple(rng)
  return [
    st(
      '5.4a',
      'Ćwiczenie 5.4 — oszacuj objętość',
      'Przedział',
      'Przyjrzyj się układowi i bryle, bez odczytywania współrzędnych. Oceń grubość równoległościanu i orientację, a potem wskaż przedział iloczynu mieszanego. Zero oznacza układ komplanarny.',
      r3({
        axisRange: 6,
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        hideReadouts: true,
      }),
      { type: 'quiz', options: [...BINS5], correct: bin5(V) },
      { wrongText: 'To inny przedział. Większa bryła daje większy moduł, a znak bierze się z orientacji.' },
    ),
    st(
      '5.4b',
      'Ćwiczenie 5.4 — odsłona',
      'Wartość',
      `Oto dokładna wartość: iloczyn mieszany a, b, c równa się ${speakNum(V)}. Porównaj ją z przedziałem, który wybrałeś.`,
      r3({
        vectors: [arrow('a', a, C_A, { label: 'a' }), arrow('b', b, C_B, { label: 'b' }), arrow('c', c, C_C, { label: 'c' })],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        formula: `[a, b, c] = ${V}`,
      }),
      { type: 'continue' },
    ),
  ]
}

function axisScales(rng: Rng): [number, number, number] {
  const opts = [-3, -2, -1, 1, 2, 3]
  for (let i = 0; i < 80; i++) {
    const sa = pick(rng, opts)
    const sb = pick(rng, opts)
    const sc = pick(rng, opts)
    const product = sa * sb * sc
    if (product !== 0 && Math.abs(product) <= 6) return [sa, sb, sc]
  }
  return [1, 1, 1]
}

function ex55(rng: Rng) {
  const [sa, sb, sc] = axisScales(rng)
  const M = sa * sb * sc
  const pose = {
    a: arrow('a', [sa, 0, 0], C_A, { label: 'a' }),
    b: arrow('b', [0, sb, 0], C_B, { label: 'b' }),
    c: arrow('c', [0, 0, sc], C_C, { label: 'c' }),
  }
  const targets = { a: [sa, 0, 0] as Vec3, b: [0, sb, 0] as Vec3, c: [0, 0, sc] as Vec3 }
  const grid = GRID.map(mLabel)
  const onGrid = (value: number) => ({ type: 'quiz' as const, options: grid, correct: GRID.indexOf(value) })
  const ask = (lead: string) => `${lead} Oszacuj wynik na siatce od minus 6 M do 6 M.`
  const pool = [
    { name: 'Kolejność a i b', q: ask('Zamień kolejność a i b.'), value: -M },
    { name: 'Kolejność b i c', q: ask('Zamień kolejność b i c.'), value: -M },
    { name: 'Kolejność a i c', q: ask('Zamień kolejność a i c.'), value: -M },
    { name: 'Zwrot a', q: ask('Odwróć zwrot a.'), value: -M },
    { name: 'Zwrot b', q: ask('Odwróć zwrot b.'), value: -M },
    { name: 'Zwrot c', q: ask('Odwróć zwrot c.'), value: -M },
    { name: 'c równoległe do a', q: ask('Ustaw c równolegle do a.'), value: 0 },
    { name: 'b równoległe do a', q: ask('Ustaw b równolegle do a.'), value: 0 },
  ]
  if (Math.abs(2 * M) <= 6) {
    pool.push(
      { name: 'Podwojenie a', q: ask('Podwój długość a.'), value: 2 * M },
      { name: 'Podwojenie b', q: ask('Podwój długość b.'), value: 2 * M },
    )
  }
  if (Math.abs(3 * M) <= 6) pool.push({ name: 'Potrojenie c', q: ask('Wydłuż c trzykrotnie.'), value: 3 * M })
  const actions = shuffle(rng, pool).slice(0, 5)
  const place = { integerSnap: true, axisRange: 6, parallelepiped: { aId: 'a', bId: 'b', cId: 'c' }, vectorTargets: targets }
  return [
    st(
      '5.5a',
      'Ćwiczenie 5.5 — skale osi jednostkowych',
      'Skala a',
      'Zaczynasz od wersorów osi i objętości M równa się 1. Ustaw a według tablicy. Każde skalowanie pomnoży objętość przez liczbę całkowitą.',
      r3({
        ...place,
        componentPad: 'a',
        vectors: [
          arrow('a', startTip([sa, 0, 0], [1, 0, 0]), C_A, { label: 'a', constraint: 'tip', grabAnchor: 'tip' }),
          arrow('b', [0, 1, 0], C_B, { label: 'b' }),
          arrow('c', [0, 0, 1], C_C, { label: 'c' }),
        ],
      }),
      { type: 'place', objectId: 'a', position: [sa, 0, 0], tolerance: 0.3 },
    ),
    st(
      '5.5b',
      'Ćwiczenie 5.5 — skale osi jednostkowych',
      'Skala b',
      'Ustaw b według tablicy.',
      r3({
        ...place,
        componentPad: 'b',
        vectors: [
          pose.a,
          arrow('b', startTip([0, sb, 0], [0, 1, 0]), C_B, { label: 'b', constraint: 'tip', grabAnchor: 'tip' }),
          arrow('c', [0, 0, 1], C_C, { label: 'c' }),
        ],
      }),
      { type: 'place', objectId: 'b', position: [0, sb, 0], tolerance: 0.3 },
    ),
    st(
      '5.5c',
      'Ćwiczenie 5.5 — skale osi jednostkowych',
      'Skala c',
      'Ustaw c według tablicy.',
      r3({
        ...place,
        componentPad: 'c',
        vectors: [
          pose.a,
          pose.b,
          arrow('c', startTip([0, 0, sc], [0, 0, 1]), C_C, { label: 'c', constraint: 'tip', grabAnchor: 'tip' }),
        ],
      }),
      { type: 'place', objectId: 'c', position: [0, 0, sc], tolerance: 0.3 },
    ),
    st(
      '5.5d',
      'Ćwiczenie 5.5 — oszacuj M',
      'Skala −6M … 6M',
      'Oszacuj objętość równoległościanu, iloczyn mieszany ustawionych wektorów. Wybierz wartość na siatce od minus 6 M do 6 M.',
      r3({
        vectors: [pose.a, pose.b, pose.c],
        parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
        hideReadouts: true,
      }),
      onGrid(M),
      { wrongText: `Wynik to ${mLabel(M)}.` },
    ),
    ...actions.map((item, i) => {
      return st(
        `5.5q.${i}`,
        'Ćwiczenie 5.5 — działanie na M',
        item.name,
        item.q,
        r3({
          vectors: [pose.a, pose.b, pose.c],
          parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
          hideReadouts: true,
        }),
        onGrid(item.value),
        { wrongText: `Wynik to ${mLabel(item.value)}.` },
      )
    }),
  ]
}

function ex56(_rng: Rng) {
  const cards = [
    { expr: '(a ∘ b) × c', kind: 'BEZ SENSU' },
    { expr: '|a| · (b × c)', kind: 'WEKTOR' },
    { expr: 'a ∘ (b × c)', kind: 'SKALAR' },
    { expr: '(a × b) ∘ c', kind: 'SKALAR' },
    { expr: '(|a| ∘ b) × c', kind: 'WEKTOR' },
    { expr: 'a × (b × c)', kind: 'WEKTOR' },
    { expr: '|b| ∘ (a × c)', kind: 'WEKTOR' },
    { expr: 'a ∘ |b × c|', kind: 'SKALAR' },
    { expr: 'a × (b ∘ c)', kind: 'BEZ SENSU' },
  ]
  const kinds = ['SKALAR', 'WEKTOR', 'BEZ SENSU']
  return cards.map((c, i) =>
    st(
      `5.6.${i}`,
      'Ćwiczenie 5.6 — skalar, wektor, bez sensu',
      c.expr,
      speakClassify(c.expr, 'Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.'),
      r3({ formula: c.expr, formulaTitle: 'Wyrażenie' }),
      { type: 'quiz', options: kinds, correct: kinds.indexOf(c.kind) },
      { wrongText: `${c.expr} to ${c.kind}.` },
    ),
  )
}
