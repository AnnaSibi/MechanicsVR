/**
 * Eksport dokumentacji ze źródła kursu (lekcje, ćwiczenia, egzamin).
 * Uruchomienie: npx --yes tsx scripts/export-docs.ts
 */
import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PATHS } from '../src/curriculum/paths'
import type { Goal, SceneSpec, Step, VectorSpec } from '../src/curriculum/types'
import { APP_NAME, ATTRIBUTION, ANNOTATION, moduleAttribution } from '../src/content/credits'
import { EXAM_DIFFICULTY, EXAM_LENGTH } from '../src/exam/difficulty'
import { buildExam } from '../src/exam/buildExam'
import { buildPractice } from '../src/exercises'
import { goalCaption } from '../src/ui/goalCopy'
import { loadKursDir } from './loadKursFs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'docs')
const EXAMPLE_SEED = 7
const MODULES = loadKursDir(join(root, 'docs', 'lekcje'))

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
  const g = goalDetail(step.goal)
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
    `Źródło: \`docs/lekcje/*-teoria.yaml\`. ${ATTRIBUTION}.`,
    '',
    '## Legenda celów (silnik)',
    '',
    '| Typ celu | Co zalicza krok |',
    '|---|---|',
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
    parts.push(`## ${mod.title} — ${mod.subtitle}`, '', moduleAttribution(mod.id), '')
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

type KorektaRow = {
  lekcja: string
  modul: string
  id: string
  sekcja: string
  tytul: string
  tryb: string
  cel: string
  interakcja: string
  A: string
  B: string
  C: string
  hint: string
  wzor: string
  poBledzie: string
  ab: string
  bc: string
}

function korektaRows(): KorektaRow[] {
  const rows: KorektaRow[] = []
  for (const mod of MODULES) {
    const lekcja = [mod.dzial, `${mod.title} — ${mod.subtitle}`].filter(Boolean).join(' · ')
    for (const s of mod.steps) {
      const f = splitFlags(s)
      rows.push({
        lekcja,
        modul: String(mod.id),
        id: s.id,
        sekcja: s.section,
        tytul: s.title,
        tryb: s.mode,
        cel: s.goal.type,
        interakcja: interaction(s),
        A: s.narration.A,
        B: s.narration.B,
        C: s.narration.C,
        hint: s.hint ?? '',
        wzor: s.scene.formula ?? '',
        poBledzie: s.wrongText ?? '',
        ab: f.ab ? 'tak' : 'nie',
        bc: f.bc ? 'tak' : 'nie',
      })
    }
  }
  return rows
}

function writeCsv(rows: KorektaRow[]): void {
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
  const lines = [header.join(',')]
  for (const s of rows) {
    lines.push(
      [
        s.modul,
        s.id,
        csvCell(s.sekcja),
        csvCell(s.tytul),
        s.tryb,
        s.cel,
        csvCell(s.interakcja),
        csvCell(s.A),
        csvCell(s.B),
        csvCell(s.C),
        csvCell(s.hint),
        csvCell(s.wzor),
        csvCell(s.poBledzie),
        s.ab,
        s.bc,
        '',
      ].join(','),
    )
  }
  writeFileSync(join(outDir, 'korekta-narracji.csv'), `${lines.join('\n')}\n`)
}

function writeKorektaDocx(rows: KorektaRow[]): void {
  const target = join(outDir, 'korekta-narracji.docx')
  const py = spawnSync('python3', [join(root, 'scripts', 'export_korekta_docx.py'), target], {
    input: JSON.stringify({ attribution: ATTRIBUTION, annotation: ANNOTATION, rows }),
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  })
  if (py.status !== 0) {
    throw new Error(py.stderr || py.stdout || 'Nie udało się zapisać korekta-narracji.docx')
  }
  if (py.stdout.trim()) console.log(py.stdout.trim())
}

function dumpBank(title: string, steps: Step[], attribution = ''): string {
  const parts = [`## ${title}`, '']
  if (attribution) parts.push(attribution, '')
  parts.push(indexTable(steps.filter((s) => s.goal.type !== 'menu')))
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
    'Konsultacje studenckie: Maria Bogusz',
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
    'Konsultacje studenckie: Maria Bogusz',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 2.1a–b | punkt i OP | dotknij P (bez etykiet), potem pokaż OP | 8 punktów w R³, −3…3 |',
    '| 2.2 | i, j, k | wskaż kombinację | 6 wektorów bez etykiet, żadne dwie na jednej prostej |',
    '| 2.3a–b | suma / różnica | wskaż a+b, potem a−b | a, b niewspółliniowe + wabiki |',
    '| 2.4a–b | współrzędne, potem kombinacja wersorów | wskaż | dwa różne wektory, strzałki bez etykiet i bez podpowiedzi |',
    '| 2.5 | normalna | wskaż n albo −n | płaszczyzna + 6 kandydatów |',
    '',
    '### Moduł 3',
    '',
    'Konsultacje studenckie: Maria Bogusz',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 3.1 | a·b | ustaw grot b, siatka | a, b całkowite; start b z dala od celu |',
    '| 3.2a–b | relacja | quiz, potem odsłona B | prostopadłe / zgodnie / przeciwnie |',
    '| 3.3 | kąt | orbit b, \|a\|=3, \|b\|=2 | S ∈ {−3,0,3,6} |',
    '| 3.4 | rząd wielkości | quiz przedziału | ukryte odczyty |',
    '| 3.5.0–7 | klasyfikacja | quiz LICZBA / WEKTOR / NIEWYKONALNE | 8 wyrażeń tasowanych |',
    '',
    '### Moduł 4',
    '',
    'Konsultacje studenckie: Maria Bogusz',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 4.1 | wskaż a×b | dotknij kandydata | a, b niewspółliniowe; wabik m.in. −(a×b) |',
    '| 4.2 | odtwórz czynnik | wskaż brakujące a albo b | unikalny czynnik dający zadane r |',
    '| 4.3a–b | Sarrus | etykiety w kolejności aₓ…b_z, potem quiz a×b | |',
    '| 4.4a–c | siatka | ustaw a, b, a×b | **nigdy** a ∥ b (\|a×b\| ≥ 1) |',
    '| 4.5a–d | pole | orbit b, \|a\|=3, \|b\|=2 | P* ∈ {2,3}; max=6; zero przy równoległych |',
    '',
    '### Moduł 5',
    '',
    'Konsultacje studenckie: Maria Bogusz',
    '',
    '| ID | Temat | Gest | Losowanie |',
    '|---|---|---|---|',
    '| 5.1a–d | ustaw a,b,c + współpłaszczyznowość | place + TAK/NIE | c czasem a+b |',
    '| 5.2 | objętość | triple-volume abs | a,b,c niezależne |',
    '| 5.3a–b | Sarrus mieszany | etykiety a,b,c + quiz S | |',
    '| 5.4 | rząd \|[a,b,c]\| | quiz przedziału | ukryte odczyty |',
    '| 5.5a–d + quizy | skale osi i własności M | place + quizy znaku/skali | sa,sb,sc ∈ {±1,±2} |',
    '| 5.6.* | klasyfikacja | SKALAR / WEKTOR / BEZ SENSU | 9 wyrażeń tasowanych |',
    '',
    '---',
    '',
    `# Przykładowy zestaw (ziarno ${EXAMPLE_SEED})`,
    '',
  ]

  for (const id of [1, 2, 3, 4, 5] as const) {
    const bank = buildPractice(id, EXAMPLE_SEED)
    const mod = MODULES.find((m) => m.id === id)!
    parts.push(dumpBank(`${mod.title} — ${mod.subtitle}`, bank.steps, moduleAttribution(id)))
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

Wirtualne laboratorium mechaniki ogólnej (WebXR). Sala ma 36 lekcji: preliminaria matematyczne i fizyczne, statyka, kinematyka i dynamika. ${ATTRIBUTION} Dokumentacja i testy: CC BY-SA 4.0 ([../LICENCJA.md](../LICENCJA.md)).

${ANNOTATION}

## Spis dokumentów

| Plik | Dla kogo | Treść |
|---|---|---|
| [projekt.md](projekt.md) | całość | architektura, zawartość, YAML i Word, modele CAD i ich interakcja, mowa (bez ElevenLabs), testy, optymalizacja |
| [architektura.md](architektura.md) | zespół / utrzymanie | stos, ekrany, sesja, WebXR, cele, pliki |
| [lekcje/README.md](lekcje/README.md) | **redakcja lekcji** | \`RR-rozdział-LL-lekcja-teoria.yaml\` czyta sala; obok jest \`…-cwiczenia.yaml\` |
| [lekcje-sciezki-i-interakcje.md](lekcje-sciezki-i-interakcje.md) | korekta ze studentami | wydruk kroków, A/B/C i gest |
| [korekta-narracji.csv](korekta-narracji.csv) | arkusze (Excel / Sheets) | te same kolumny + puste pole *korekta* |
| [korekta-narracji.docx](korekta-narracji.docx) | korekta w Wordzie | te same kroki teorii: A / B / C i puste pole *Korekta* |
| [lekcje/00-egzamin-cwiczenia.yaml](lekcje/00-egzamin-cwiczenia.yaml) | redakcja egzaminu | szablon 10 pytań; sala liczy go w kodzie |
| [elektrostatyka.md](elektrostatyka.md) | dydaktyka | dodatkowy moduł: siła Coulomba i pole elektryczne |
| [cwiczenia.md](cwiczenia.md) | dydaktyka | jedna realizacja (ziarno 7) + skrót gestów |
| [egzamin.md](egzamin.md) | dydaktyka | 10 pytań × ścieżki A/B/C + przykład ziarna 7 |
| [docx/](docx/README.md) | dydaktyka / wydruk | **Word, tabela 4 kolumn** — wszystkie lekcje, ćwiczenia i egzamin |
| [most-zadanie-21.docx](most-zadanie-21.docx) | dydaktyka / wydruk | Statyka lekcja 6 · zadanie 21 (ta sama tabela) |
| [most-zadanie-21.md](most-zadanie-21.md) | dydaktyka / korekta | karty kroków zadania 21 |

## Liczby

- Lekcje w sali: **35** (matematyka 10, fizyka 5, statyka 10, kinematyka 5, dynamika 5)
- Kroki teorii: **${stats.steps}** (do karty lekcji sala dokleja jeszcze kroki z pliku ćwiczeń)
- Z różnym tekstem A i B: **${stats.splitAb}**
- Z różnym tekstem B i C: **${stats.splitBc}**
- Wykaz matematyki, fizyki i statyki: **23** lekcje, po **12** kroków ćwiczeń w kluczu \`kroki\`
- Przycisk Ćwiczenia: lekcje z sekcją Ćwiczenia w kluczu \`kroki\` (wykaz ma 12 zadań). Moduły 1–4 nadal losują 5 zadań, moduł 5 losuje 6. Kinematyka i dynamika bez tego przycisku.
- Egzamin: ${EXAM_LENGTH} pytań, trudność A łagodny / B standard / C wymagający

## Regeneracja

\`\`\`bash
npm run docs
# lub bezpośrednio: npx --yes tsx scripts/export-docs.ts
\`\`\`

Oraz dla wersji Word (.docx):
\`\`\`bash
python3 scripts/export_docx.py
\`\`\`

Word czyta \`docs/lekcje\`: teorię i, gdy jest, listę \`kroki\`. Arkusz korekty (\`export-docs.ts\`) czyta teorię oraz przykładowy zestaw z \`src/exercises\` i \`src/exam\` (ziarno 7). Szablon \`gen\` w plikach ćwiczeń zostaje. Tabele poprawiasz w YAML, potem odpalasz skrypt.
`
  writeFileSync(join(outDir, 'README.md'), text)
}

mkdirSync(outDir, { recursive: true })
const stats = writeLekcje()
const rows = korektaRows()
writeCsv(rows)
writeKorektaDocx(rows)
writeCwiczenia()
writeEgzamin()
writeIndex(stats)
console.log(`Dokumentacja: ${stats.steps} kroków lekcji → ${outDir}`)
