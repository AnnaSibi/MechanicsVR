/**
 * Eksport dokumentacji ze źródła kursu (lekcje, ćwiczenia, egzamin).
 * Uruchomienie: npx --yes tsx scripts/export-docs.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PATHS } from '../src/curriculum/paths'
import type { Goal, SceneSpec, Step, VectorSpec } from '../src/curriculum/types'
import { APP_NAME, ATTRIBUTION, ANNOTATION } from '../src/content/credits'
import { EXAM_DIFFICULTY, EXAM_LENGTH } from '../src/exam/difficulty'
import { buildExam } from '../src/exam/buildExam'
import { buildModule1 } from '../src/exercises/module1'
import { buildModule2 } from '../src/exercises/module2'
import { buildModule3 } from '../src/exercises/module3'
import { buildModule4 } from '../src/exercises/module4'
import { buildModule5 } from '../src/exercises/module5'
import { mulberry32 } from '../src/exercises/rng'
import { goalCaption } from '../src/ui/goalCopy'
import { loadKursDir } from './loadKursFs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'docs')
const EXAMPLE_SEED = 7

function buildPractice(moduleId: 1 | 2 | 3 | 4 | 5, seed: number) {
  const rng = mulberry32(seed)
  switch (moduleId) {
    case 1:
      return buildModule1(rng)
    case 2:
      return buildModule2(rng)
    case 3:
      return buildModule3(rng)
    case 4:
      return buildModule4(rng)
    case 5:
      return buildModule5(rng)
  }
}
const MODULES = loadKursDir(join(root, 'docs', 'lekcje')).filter((mod) => mod.id >= 1 && mod.id <= 5)

function esc(s: string): string {
  return s.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim()
}

function csvCell(s: string): string {
  const t = s.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  if (/[",\n]/.test(t)) return `"${t.replace(/"/g, '""')}"`
  return t
}

function constraintLabel(c: VectorSpec['constraint']): string | null {
  switch (c) {
    case 'tip':
      return 'przeciągnij grot (kierunek i długość)'
    case 'scale':
      return 'przeciągnij grot wzdłuż prostej działania (λ)'
    case 'orbit':
      return 'obróć grot (długość zablokowana)'
    case 'place':
    case 'free':
    case 'full':
      return 'przenieś całą strzałkę'
    case 'line':
      return 'ślizg wzdłuż linii działania'
    case 'carry':
      return 'chwyć koniec: przesunięcie równoległe'
    case 'spin':
      return 'chwyć środek: obrót'
    case 'pivot':
      return 'koniec przesuwa, środek obraca'
    default:
      return null
  }
}

function sceneExtras(scene: SceneSpec): string[] {
  const bits: string[] = []
  if (scene.lambdaControl) bits.push('suwak λ')
  if (scene.angleControl) bits.push('suwak kąta α')
  if (scene.antisymToggle) bits.push('przełącznik antysymetrii')
  if (scene.swapCrossToggle) bits.push('przełącznik a×b ↔ b×a')
  if (scene.permutationBoard) bits.push('tablica 6 permutacji')
  if (scene.matrix?.visible) bits.push('macierz 3×3 na żywo')
  if (scene.crossProduct) bits.push('żywy wektor a×b')
  if (scene.parallelogram) bits.push('równoległobok')
  if (scene.parallelepiped) bits.push('równoległościan')
  if (scene.sarrus) bits.push(`schemat Sarrusa (${scene.sarrus})`)
  if (scene.chips?.length) bits.push(`przyciski etykiet (${scene.chips.map((c) => c.label).join(', ')})`)
  if (scene.integerSnap) bits.push('siatka całkowita')
  if (scene.rightHand) bits.push('reguła prawej dłoni')
  if (scene.division) bits.push(`podział bryły (${scene.division})`)
  if (scene.tetrahedron) bits.push('czworościan')
  if (scene.tripleReadout) bits.push(`karta iloczynu (${scene.tripleReadout})`)
  if (scene.vectorTargets) bits.push('tablica współrzędnych docelowych')
  if (scene.versorMovie) bits.push(`film wersorów (${scene.versorMovie.mode})`)
  if (scene.showScalar) bits.push('odczyt a·b')
  if (scene.hideReadouts) bits.push('bez odczytów na żywo')
  if (scene.board) bits.push(`tablica: ${scene.board.title}`)
  if (scene.guideRadius != null) bits.push(`okrąg przewodnik |v|=${scene.guideRadius}`)
  const grabs = scene.vectors
    .map((v) => {
      const how = constraintLabel(v.constraint)
      return how ? `${v.label ?? v.id}: ${how}` : null
    })
    .filter((x): x is string => Boolean(x))
  bits.push(...grabs)
  const handles = scene.points.filter((p) => p.id.endsWith('-handle'))
  if (handles.length) bits.push(`ślizg punktu: ${handles.map((p) => p.label ?? p.id).join(', ')}`)
  if (scene.snaps.length) bits.push(`strefa przyciągania (${scene.snaps.length})`)
  return bits
}

function goalDetail(goal: Goal): string {
  const base = goalCaption(goal)
  switch (goal.type) {
    case 'touch':
      return `${base} (id: ${goal.id})`
    case 'touch-any':
      return `${base} (id: ${goal.ids.join(' | ')})`
    case 'touch-all':
      return `${base}${goal.ordered ? ', we wskazanej kolejności' : ''} (${goal.ids.join(', ')})`
    case 'snap':
      return `${base} (${goal.objectId} → ${goal.zoneId})`
    case 'place':
      return `${base} (${goal.objectId} → (${goal.position.join(', ')}), tolerancja ${goal.tolerance})`
    case 'quiz':
      return `${base}: ${goal.options.map((o, i) => `${i === goal.correct ? '✓' : '○'} ${o}`).join('; ')}`
    case 'lambda':
      return `${base} (tolerancja ${goal.tolerance})`
    case 'length':
      return `${base} (${goal.objectId}, tolerancja ${goal.tolerance})`
    case 'dot-value':
      return `${base} (${goal.aId}·${goal.bId}, tolerancja ${goal.tolerance})`
    case 'area-value':
      return `${base} (${goal.aId}×${goal.bId}, tolerancja ${goal.tolerance})`
    case 'angle':
      return `${base} (tolerancja ${goal.tolerance}°)`
    case 'orientation':
      return `${base} (${goal.mode}, ${goal.aId} i ${goal.bId})`
    case 'moved-both':
      return `${base} (${goal.ids.join(', ')})`
    case 'triple-volume':
      return `${base} (${goal.mode}${goal.value != null ? `, ${goal.value}` : ''})`
    case 'permutation':
      return `${base}`
    case 'components':
      return `${base} (${goal.objectId} → (${goal.to.join(', ')}))`
    case 'menu':
      return `${base} (${goal.actions.map((a) => a.label).join(' / ')})`
    default:
      return base
  }
}

function interaction(step: Step): string {
  const extras = sceneExtras(step.scene)
  const g = step.goalLabel ? `${step.goalLabel} — ${goalDetail(step.goal)}` : goalDetail(step.goal)
  return extras.length ? `${g}. Scena: ${extras.join('; ')}` : g
}

function splitFlags(step: Step): { ab: boolean; bc: boolean } {
  return {
    ab: step.narration.A.trim() !== step.narration.B.trim(),
    bc: step.narration.B.trim() !== step.narration.C.trim(),
  }
}

function mdCard(step: Step, index: number, total: number): string {
  const flags = splitFlags(step)
  const formula = step.scene.formula
    ? `${step.scene.formulaTitle ? `**${step.scene.formulaTitle}.** ` : ''}${step.scene.formula}`
    : '—'
  return [
    `### ${step.id} — ${step.title}`,
    '',
    `| | |`,
    `|---|---|`,
    `| Lp. | ${index + 1} / ${total} |`,
    `| Sekcja | ${esc(step.section)} |`,
    `| Tryb | ${step.mode} |`,
    `| Cel (silnik) | \`${step.goal.type}\` |`,
    `| Cel w GUI | ${esc(step.goalLabel ?? '—')} |`,
    `| Interakcja | ${esc(interaction(step))} |`,
    `| A ≠ B | ${flags.ab ? 'tak' : 'nie'} |`,
    `| B ≠ C | ${flags.bc ? 'tak' : 'nie'} |`,
    `| Hint | ${esc(step.hint ?? '—')} |`,
    `| Wzór na tablicy | ${esc(formula.replace(/\n/g, ' / '))} |`,
    `| Po błędzie | ${esc(step.wrongText ?? '—')} |`,
    '',
    '**A — młodzież**',
    '',
    `> ${step.narration.A.replace(/\n/g, '\n> ')}`,
    '',
    '**B — student (TTS v4.0)**',
    '',
    `> ${step.narration.B.replace(/\n/g, '\n> ')}`,
    '',
    '**C — student+ (tom)**',
    '',
    `> ${step.narration.C.replace(/\n/g, '\n> ')}`,
    '',
    '_Korekta (A / B / C / interakcja):_',
    '',
    '---',
    '',
  ].join('\n')
}

function indexTable(steps: Step[]): string {
  const rows = steps.map((s) => {
    const f = splitFlags(s)
    return `| \`${s.id}\` | ${esc(s.section)} | ${esc(s.title)} | ${s.mode} | \`${s.goal.type}\` | ${esc(interaction(s))} | ${f.ab ? 'tak' : '—'} | ${f.bc ? 'tak' : '—'} |`
  })
  return [
    '| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |',
    '|---|---|---|---|---|---|---|---|',
    ...rows,
    '',
  ].join('\n')
}

function writeLekcje(): { steps: number; splitAb: number; splitBc: number } {
  let steps = 0
  let splitAb = 0
  let splitBc = 0
  const parts: string[] = [
    '# Lekcje — trzy ścieżki narracji i tabela interakcji',
    '',
    'Dokument do korekty ze studentami. Każdy krok ma **tę samą scenę i ten sam gest**, inne słowa na ścieżkach A / B / C.',
    '',
    '- **A — młodzież:** plansza, strzałka, klocek, ramka, pudełko; bez wzorów i żargonu tomu.',
    '- **B — student:** TTS ze scenariusza v4.0 słowo w słowo. W module 3: „tabela dziewięciu iloczynów”, **bez słowa „tensor”**. Nigdy „odwrotny” — tylko **przeciwny**.',
    '- **C — student+:** język tomu (wersory, a⊗b i ślad, biwektor a∧b, Sarrus, iloczyn mieszany).',
    '',
    'Kolumny **A≠B** / **B≠C** w tabeli spisu mówią, czy teksty naprawdę się różnią. Pole *Korekta* pod kartą zostaw puste albo wpisz poprawkę.',
    '',
    `Źródło: \`docs/lekcje\` (teoria i doklejone \`kroki\` ćwiczeń), tak jak sala. ${ATTRIBUTION}.`,
    '',
    '## Legenda celów (silnik)',
    '',
    '| Typ celu | Co zalicza krok |',
    '|---|---|',
    '| `none` | krok sam przechodzi dalej |',
    '| `continue` | przeczytaj i Dalej |',
    '| `touch` | klik / laser na jednym obiekcie |',
    '| `touch-any` | dowolny z listy (np. normalna albo przeciwna) |',
    '| `touch-all` | wszystkie, czasem w kolejności |',
    '| `snap` | przeciągnij ogon lub grot do świecącego pierścienia |',
    '| `place` | ustaw grot / punkt na współrzędnych |',
    '| `lambda` | suwak lub grot, wartość λ |',
    '| `length` | ustaw długość wektora |',
    '| `quiz` | wybór spośród opcji |',
    '| `dot-zero` / `dot-value` | iloczyn skalarny na żywo |',
    '| `angle` | kąt między wektorami |',
    '| `product-xx` | komórka aₓbₓ |',
    '| `orientation` | równoległe albo prostopadłe |',
    '| `toggle-antisym` | włącz antysymetrię kratki |',
    '| `moved-both` | porusz grotami a i b |',
    '| `moved-any` | porusz dowolny z wymienionych grotów |',
    '| `menu` | jeszcze raz, następne ćwiczenie albo sala |',
    '| `play-motion` | odtwórz ruch na scenie |',
    '| `area-extrema` | max pole, potem min |',
    '| `swap-cross` | włącz b×a |',
    '| `triple-volume` | objętość / znak / zero |',
    '| `permutation` | wypróbuj kolejności (a×b)·c |',
    '| `components` | ustaw składowe |',
    '| `area-value` | pole równoległoboku (długość a×b) |',
    '',
    '## Spis ścieżek',
    '',
    ...PATHS.map((p) => `- **${p.title} (${p.audience}).** ${p.description}`),
    '',
  ]

  for (const mod of MODULES) {
    parts.push(`## Moduł ${mod.id} — ${mod.subtitle}`, '')
    parts.push(indexTable(mod.steps))
    parts.push('### Karty kroków (A / B / C)', '')
    for (let i = 0; i < mod.steps.length; i++) {
      const s = mod.steps[i]
      steps += 1
      const f = splitFlags(s)
      if (f.ab) splitAb += 1
      if (f.bc) splitBc += 1
      parts.push(mdCard(s, i, mod.steps.length))
    }
  }

  writeFileSync(join(outDir, 'lekcje-sciezki-i-interakcje.md'), parts.join('\n'))
  return { steps, splitAb, splitBc }
}

function writeCsv(): void {
  const header = [
    'modul',
    'id',
    'sekcja',
    'tytul',
    'tryb',
    'cel',
    'interakcja',
    'A_mlodziez',
    'B_student',
    'C_student_plus',
    'hint',
    'wzor',
    'po_bledzie',
    'A_rozni_sie_od_B',
    'B_rozni_sie_od_C',
    'korekta',
  ]
  const rows = [header.join(',')]
  for (const mod of MODULES) {
    for (const s of mod.steps) {
      const f = splitFlags(s)
      rows.push(
        [
          String(mod.id),
          s.id,
          csvCell(s.section),
          csvCell(s.title),
          s.mode,
          s.goal.type,
          csvCell(interaction(s)),
          csvCell(s.narration.A),
          csvCell(s.narration.B),
          csvCell(s.narration.C),
          csvCell(s.hint ?? ''),
          csvCell(s.scene.formula ?? ''),
          csvCell(s.wrongText ?? ''),
          f.ab ? 'tak' : 'nie',
          f.bc ? 'tak' : 'nie',
          '',
        ].join(','),
      )
    }
  }
  writeFileSync(join(outDir, 'korekta-narracji.csv'), `${rows.join('\n')}\n`)
}

function dumpBank(title: string, steps: Step[]): string {
  const parts = [`## ${title}`, '', indexTable(steps.filter((s) => s.goal.type !== 'menu'))]
  for (const s of steps) {
    if (s.goal.type === 'menu') {
      parts.push(
        `### ${s.id} — menu pętli`,
        '',
        `> ${s.narration.B}`,
        '',
        `Opcje: ${s.goal.actions.map((a) => `**${a.label}** (\`${a.action}\`)`).join(', ')}.`,
        '',
      )
      continue
    }
    parts.push(
      `### ${s.id} — ${s.title}`,
      '',
      `- **Sekcja:** ${s.section}`,
      `- **Interakcja:** ${interaction(s)}`,
      `- **Treść (A=B=C w ćwiczeniach):** ${s.narration.B}`,
    )
    if (s.hint) parts.push(`- **Hint:** ${s.hint}`)
    if (s.wrongText) parts.push(`- **Po błędzie:** ${s.wrongText}`)
    if (s.expectedText) parts.push(`- **Oczekiwane:** ${s.expectedText}`)
    if (s.scene.formula) parts.push(`- **Wzór:** ${s.scene.formula.replace(/\n/g, ' / ')}`)
    if (s.scene.board) parts.push(`- **Tablica:** ${s.scene.board.text.replace(/\n/g, ' / ')}`)
    parts.push('')
  }
  return parts.join('\n')
}

function writeCwiczenia(): void {
  const parts: string[] = [
    '# Ćwiczenia — bank zadań',
    '',
    'Ćwiczenia losują liczby przy starcie (ziarno w sesji). Poniżej:',
    '',
    '1. **Szablon** — co jest stałe, co losowe.',
    `2. **Przykładowy zestaw** dla ziarna \`${EXAMPLE_SEED}\` (żeby dało się przejść konkretne liczby ze studentami).`,
    '',
    'Po każdym ćwiczeniu jest menu: **Jeszcze raz** / **Następne ćwiczenie** / **Sala** (przy ostatnim bez „następne”).',
    '',
    'Narracja ćwiczeń jest jedna (funkcja `say(text)`), więc A = B = C.',
    '',
    'Źródło: `src/exercises/module1.ts` … `module5.ts`.',
    '',
    '## Szablony',
    '',
    '### Moduł 1',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 1.1 | punkt w R² | dotknij kropkę | 10 punktów na siatce −3…3, jeden cel (bez etykiet współrzędnych) |',
    '| 1.2a–b | wektor zaczepiony | snap ogona do P, potem grota do Q | P ≠ Q całkowite |',
    '| 1.3 | długość | przeciągnij grot, długość v = L | L ∈ {2,3,4}, okrąg przewodnik |',
    '| 1.4.0–2 | skalar λ | grot wzdłuż linii + suwak | a całkowite; λ w kolejności tasowanej z {2, −1, 0,5} |',
    '| 1.5.0–3 | kombinacje | wskaż kandydata | a, b niewspółliniowe; cele a+b, a−b, −a, 2a + 2 wabiki |',
    '',
    '### Moduł 2',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 2.1a–b | punkt i OP | dotknij P (bez etykiet), potem pokaż OP | 8 punktów w R³, −3…3 |',
    '| 2.2 | i, j, k | wskaż kombinację | 6 wektorów, etykiety współrzędnych |',
    '| 2.3a–b | suma / różnica | wskaż a+b, potem a−b | a, b niewspółliniowe + wabiki |',
    '| 2.4 | λa | wskaż | λ ∈ {−2,−1,2,3} |',
    '| 2.5 | normalna | wskaż n albo −n | płaszczyzna + 6 kandydatów |',
    '',
    '### Moduł 3',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 3.1 | a·b | ustaw grot b, siatka | a, b całkowite; start b z dala od celu |',
    '| 3.2a–b | relacja | quiz, potem odsłona B | prostopadłe / zgodnie / przeciwnie |',
    '| 3.3 | kąt | orbit b, \\|a\\|=3, \\|b\\|=2 | S ∈ {−3,0,3,6} |',
    '| 3.4 | rząd wielkości | quiz przedziału | ukryte odczyty |',
    '| 3.5.0–7 | klasyfikacja | quiz LICZBA / WEKTOR / NIEWYKONALNE | 8 wyrażeń tasowanych |',
    '',
    '### Moduł 4',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 4.1 | wskaż a×b | dotknij kandydata | a, b niewspółliniowe; wabik m.in. −(a×b) |',
    '| 4.2 | odtwórz czynnik | wskaż brakujące a albo b | unikalny czynnik dający zadane r |',
    '| 4.3a–b | Sarrus | etykiety w kolejności aₓ…b_z, potem quiz a×b | |',
    '| 4.4a–c | siatka | ustaw a, b, a×b | **nigdy** a ∥ b (\\|a×b\\| ≥ 1) |',
    '| 4.5a–d | pole | orbit b, \\|a\\|=3, \\|b\\|=2 | P* ∈ {2,3}; max=6; zero przy równoległych |',
    '',
    '### Moduł 5',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 5.1a–d | ustaw a, b, c z tablicy, potem TAK/NIE | place, potem quiz | a, b niewspółliniowe z −2…2; w połowie rund c = a+b, w połowie c niezależne |',
    '| 5.2a–b | zadana objętość | triple-volume, najpierw 0, potem \\|V\\| = V* | a = (2, 0, 0) i b = (0, 2, 0) stałe; V* ∈ {4, 8} |',
    '| 5.3a–b | macierz i Sarrus | etykiety aₓ…c_z po kolei, potem quiz [a, b, c] | a, b, c z −2…2, wyznacznik ≠ 0 |',
    '| 5.4 | rząd wielkości | quiz przedziału V−3 … V+3 | a, b, c z −2…2; odczyty ukryte |',
    '| 5.5a–c, 5.5d, 5.5q.0–4 | skale osi i pytania o M | place, quiz liczby M, pięć quizów jakościowych | sa ∈ {1, 2, −1}, sb ∈ {1, 2, −2}, sc ∈ {1, −1, 2} |',
    '| 5.6.0–8 | klasyfikacja | SKALAR / WEKTOR / BEZ SENSU | 9 wyrażeń tasowanych: [a, b, c], a×b, (a×b)·c, (a×b)×c, a·(b×c), a×b×c, [a, a, b], (a·b)×c, [a, b, a+b] |',
    '',
    '---',
    '',
    `# Przykładowy zestaw (ziarno ${EXAMPLE_SEED})`,
    '',
  ]

  for (const id of [1, 2, 3, 4, 5] as const) {
    const bank = buildPractice(id, EXAMPLE_SEED)
    const mod = MODULES.find((m) => m.id === id)!
    parts.push(dumpBank(`${mod.title} — ${mod.subtitle}`, bank.steps))
  }

  writeFileSync(join(outDir, 'cwiczenia.md'), parts.join('\n'))
}

function writeEgzamin(): void {
  const parts: string[] = [
    '# Egzamin — 10 pytań z całego kursu',
    '',
    `Długość stała: **${EXAM_LENGTH} pytań**. Trudność zależy od ścieżki wybranej na stronie startowej. Pominiecie pytania liczy się jako błąd. Na końcu raport HTML (\`ExamReport\`).`,
    '',
    '| Ścieżka | Etykieta | Opis |',
    '|---|---|---|',
    ...(['A', 'B', 'C'] as const).map((p) => `| ${p} | ${EXAM_DIFFICULTY[p].label} | ${EXAM_DIFFICULTY[p].blurb} |`),
    '',
    '## Szablon pytań (generator `buildExam`)',
    '',
    '| # | ID | Temat | A (młodzież) | B (student) | C (student+) |',
    '|---|---|---|---|---|---|',
    '| 1 | e1 | punkt | 6 kropek w R², 1…3 | 8 punktów w R³, −2…2 | 8 punktów, −3…3, język „wektor wodzący OP” |',
    '| 2 | e2 | kombinacja | „n w prawo i m w górę” | wskaż wektor combo | wskaż kombinację wersorów |',
    '| 3 | e3 | suma | wskaż a+b | a+b albo a−b (50%) | 2a+b |',
    '| 4 | e4 | skalar | λ = 2, ten sam zwrot | λ ∈ {−1, 2} | λ ∈ {−2, 3, −3} |',
    '| 5 | e5 | długość | wskaż strzałkę o n kratkach | quiz długości a w R³ | quiz długości a z wzorem |',
    '| 6 | e6 | iloczyn skalarny / kąt | quiz: prostopadłe / zgodnie / przeciwnie | oblicz a·b | a·b jako ślad a⊗b |',
    '| 7 | e7 | klasyfikacja | strzałka / liczba / nie da się | LICZBA / WEKTOR / NIEWYKONALNE | SKALAR / WEKTOR / BEZ SENSU (m.in. [a,b,c], a×b) |',
    '| 8 | e8 | a×b | wskaż strzałkę wystającą (prawa dłoń) | wskaż a×b wśród kandydatów | quiz współrzędnych + Sarrus |',
    '| 9 | e9 | pole | kiedy ramka największa? (kąt prosty) | pole a×b dla a=(3,0,0), b=(0,2 lub 3,0) | pole a×b całkowite, a,b ∈ [−3,3] |',
    '| 10 | e10 | pudełko / mieszany | czy spłaszczone? | TAK/NIE współpłaszczyznowość | oblicz [a,b,c]=(a×b)·c |',
    '',
    'W punktach do wskazania **nie ma etykiet współrzędnych** — uczeń czyta polecenie, nie podpis pod kropką.',
    '',
    `Źródło: \`src/exam/buildExam.ts\`. Przykłady poniżej: ziarno \`${EXAMPLE_SEED}\`.`,
    '',
  ]

  for (const path of ['A', 'B', 'C'] as const) {
    const steps = buildExam(path, EXAMPLE_SEED)
    parts.push(`## Przykład ścieżka ${path} (${EXAM_DIFFICULTY[path].label}, ziarno ${EXAMPLE_SEED})`, '')
    parts.push(indexTable(steps))
    for (const s of steps) {
      parts.push(
        `### ${s.id} — ${s.title}`,
        '',
        `- **Polecenie:** ${s.narration[path]}`,
        `- **Interakcja:** ${interaction(s)}`,
        `- **Oczekiwane:** ${s.expectedText ?? '—'}`,
        `- **Po błędzie:** ${s.wrongText ?? '—'}`,
        '',
      )
    }
  }

  writeFileSync(join(outDir, 'egzamin.md'), parts.join('\n'))
}

function writeIndex(stats: { steps: number; splitAb: number; splitBc: number }): void {
  const text = `# Dokumentacja ${APP_NAME}

Wirtualne laboratorium mechaniki ogólnej (WebXR). Sala ma 35 lekcji: preliminaria matematyczne i fizyczne, statyka, kinematyka i dynamika. ${ATTRIBUTION}.

${ANNOTATION}

## Spis dokumentów

| Plik | Dla kogo | Treść |
|---|---|---|
| [architektura.md](architektura.md) | zespół / utrzymanie | stos, ekrany, sesja, WebXR, cele, pliki |
| [kurs/README.md](kurs/README.md) | **redakcja lekcji** | YAML: scena, interakcja, narracja A/B/C — to czyta aplikacja |
| [lekcje-sciezki-i-interakcje.md](lekcje-sciezki-i-interakcje.md) | korekta ze studentami | wydruk kroków, A/B/C i gest |
| [korekta-narracji.csv](korekta-narracji.csv) | arkusze (Excel / Sheets) | te same kolumny + puste pole *korekta* |
| [cwiczenia.md](cwiczenia.md) | dydaktyka | szablony 1.1–5.6 + przykładowy zestaw |
| [egzamin.md](egzamin.md) | dydaktyka | 10 pytań × ścieżki A/B/C + przykład |

## Liczby (stan eksportu)

- Kroków lekcji: **${stats.steps}**
- Z różnym tekstem A i B: **${stats.splitAb}**
- Z różnym tekstem B i C: **${stats.splitBc}**
- Moduły: 5 (R², R³, skalarny, wektorowy, mieszany)
- Ćwiczenia: 5 na moduł 1–4, 6 na moduł 5
- Egzamin: ${EXAM_LENGTH} pytań, trudność A łagodny / B standard / C wymagający

## Regeneracja

\`\`\`bash
npx --yes tsx scripts/export-docs.ts
\`\`\`

Eksport czyta kroki z \`docs/lekcje/*-teoria.yaml\`, a ćwiczenia i egzamin z \`src/exercises\` i \`src/exam\`. Tabel A/B/C nie poprawiaj ręcznie — zmień YAML teorii i odpal skrypt.
`
  writeFileSync(join(outDir, 'README.md'), text)
}

mkdirSync(outDir, { recursive: true })
const stats = writeLekcje()
writeCsv()
writeCwiczenia()
writeEgzamin()
console.log(`moduły 1–5: ${stats.steps} kroków, A≠B ${stats.splitAb}, B≠C ${stats.splitBc}`)
console.log(`Dokumentacja: ${stats.steps} kroków lekcji → ${outDir}`)
