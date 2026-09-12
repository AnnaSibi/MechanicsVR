import { say, scene3d, type SceneSpec, type Step, type VectorSpec } from './types'
import type { Vec3 } from '../lib/vec'

const O: Vec3 = [0, 0, 0]
/** Przypadek prosty: a×b = (0,3,0), S = 12 */
const A1: Vec3 = [0, 0, 1]
const B1: Vec3 = [3, 0, 0]
const C1: Vec3 = [0, 4, 0]
const AXB1: Vec3 = [0, 3, 0]
/**
 * Przypadek nachylony. Dokument podaje b = (2, 0, −1), co daje a×b = (0, 4, 0)
 * i S = 12. Żeby zachować liczby z lekcji — a×b = (0, 5, 0) oraz S = 15 —
 * bierzemy bₓ = 3 (literówka w danych testowych PDF).
 */
const A2: Vec3 = [2, 0, 1]
const B2: Vec3 = [3, 0, -1]
const C2: Vec3 = [-1, 3, 0]
const AXB2: Vec3 = [0, 5, 0]
const FOOT: Vec3 = [-1, 0, 0]

function s(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene3d({ axisRange: 6, ...partial })
}

function v(id: string, to: Vec3, extra: Partial<VectorSpec> = {}): VectorSpec {
  return { id, from: O, to, color: '#66f0ff', ...extra }
}

const tip: Partial<VectorSpec> = { constraint: 'tip', grabAnchor: 'tip' }
const orbit: Partial<VectorSpec> = { constraint: 'orbit', grabAnchor: 'tip' }

function triple1(partial: Partial<SceneSpec> = {}): SceneSpec {
  return s({
    vectors: [
      v('a', A1, { color: '#ffd166', label: 'a' }),
      v('b', B1, { color: '#66f0ff', label: 'b' }),
      v('c', C1, { color: '#ff8ad4', label: 'c' }),
    ],
    ...partial,
  })
}

function triple2(partial: Partial<SceneSpec> = {}): SceneSpec {
  return s({
    vectors: [
      v('a', A2, { color: '#ffd166', label: 'a' }),
      v('b', B2, { color: '#66f0ff', label: 'b' }),
      v('c', C2, { color: '#ff8ad4', label: 'c' }),
    ],
    parallelogram: { aId: 'a', bId: 'b' },
    parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
    crossProduct: true,
    ...partial,
  })
}

export const module5Steps: Step[] = [
  {
    id: '5.1.01',
    section: '5.1 Wstęp do iloczynu mieszanego',
    title: 'Trzy wektory i wzór',
    mode: 'goal',
    narration: say(
      'Iloczyn mieszany dotyczy trzech wektorów w R³ i zapisujemy go jako (a×b)·c. Najpierw tworzymy iloczyn wektorowy, a potem mnożymy go skalarnie przez trzeci wektor. Dotknij kolejno trzech wektorów.',
    ),
    hint: 'Kolejność: a, potem b, na końcu c.',
    wrongText: 'Dotykaj kolejno a, b i c.',
    scene: triple1({
      formula: '[a, b, c] = (a×b)·c',
    }),
    goal: { type: 'touch-all', ids: ['a', 'b', 'c'], ordered: true },
  },
  {
    id: '5.1.02',
    section: '5.1 Wstęp do iloczynu mieszanego',
    title: 'Równoległościan',
    mode: 'explore',
    narration: say(
      'Trzy wektory w przestrzeni wyznaczają równoległościan. Jeżeli nie leżą w jednej płaszczyźnie, ma on niezerową objętość. Z a i b tworzymy podstawę, a trzeci wektor c wyznacza trzeci kierunek i położenie drugiej podstawy. Iloczyn mieszany daje objętość zorientowaną tej bryły. Jej wartość bezwzględna jest geometryczną objętością równoległościanu.',
    ),
    scene: triple1({
      parallelogram: { aId: 'a', bId: 'b' },
      parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      formula: 'a=(0,0,1), b=(3,0,0), c=(0,4,0)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.2.01',
    section: '5.2 Równoległościan — kąty proste',
    title: 'Zbuduj podstawę',
    mode: 'explore',
    narration: say('Na wektorach a i b rozpięty jest równoległobok.'),
    scene: triple1({
      parallelogram: { aId: 'a', bId: 'b' },
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.2.02',
    section: '5.2 Równoległościan — kąty proste',
    title: 'Wektor pola a×b',
    mode: 'explore',
    narration: say(
      'Wiesz już, że zorientowane pole tego równoległoboku jest wyrażone przez iloczyn wektorowy a×b. Jego wynikiem jest wektor o długości równej geometrycznemu polu równoległoboku i zwrocie odpowiadającemu jego orientacji.',
    ),
    scene: triple1({
      parallelogram: { aId: 'a', bId: 'b' },
      vectors: [
        v('a', A1, { color: '#ffd166', label: 'a' }),
        v('b', B1, { color: '#66f0ff', label: 'b' }),
        v('c', C1, { color: '#ff8ad4', label: 'c' }),
        v('axb', AXB1, { color: '#ffd166', label: 'a×b' }),
      ],
      formula: 'a×b = (0, 3, 0),  |a×b| = 3',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.2.03',
    section: '5.2 Równoległościan — kąty proste',
    title: 'Zbuduj równoległościan',
    mode: 'goal',
    narration: say(
      'Przenieś kopię podstawy na drugi koniec wektora c. W ten sposób powstaje równoległościan. Gdy c jest prostopadły do podstawy, jest to graniastosłup prosty, a długość c jest jego wysokością.',
    ),
    hint: 'Chwyć zieloną kopię podstawy (jasna kula) i dociągnij ją do grotu c.',
    scene: triple1({
      parallelogram: { aId: 'a', bId: 'b' },
      points: [{ id: 'lid-handle', position: [1.2, 0.6, 0.4], label: 'kopia podstawy', color: '#5dff8a' }],
      snaps: [{ id: 'lid-on-c', position: C1, forObject: 'lid-handle', anchor: 'tail', radius: 0.7 }],
    }),
    goal: { type: 'place', objectId: 'lid-handle', position: C1, tolerance: 0.55 },
  },
  {
    id: '5.2.04',
    section: '5.2 Równoległościan — kąty proste',
    title: 'V = (a×b)·c',
    mode: 'explore',
    narration: say(
      'Pole podstawy pomnożone przez wysokość daje objętość równoległościanu. Dlatego iloczyn mieszany (a×b)·c daje zorientowaną objętość bryły S. Jej wartość bezwzględna równa jest geometryczną objętością równoległościanu.',
    ),
    scene: triple1({
      parallelogram: { aId: 'a', bId: 'b' },
      parallelepiped: { aId: 'a', bId: 'b', cId: 'c' },
      crossProduct: true,
      formula: 'S = (a×b)·c = 12,   V = |S| = 12',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.3.01',
    section: '5.3 Nachylone wektory',
    title: 'c nachylone',
    mode: 'explore',
    narration: say(
      'Dla mniej wygodnych, pochyłych wektorów iloczyn mieszany nadal oznacza objętość. Policzmy to na innym przykładzie — gdy c nie jest prostopadłe do podstawy.',
    ),
    scene: triple2({
      formula: 'a=(2,0,1), b=(3,0,−1), c=(−1,3,0)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.3.02',
    section: '5.3 Nachylone wektory',
    title: 'Zbuduj podstawę',
    mode: 'explore',
    narration: say(
      'Znowu zacznij od podstawy — równoległoboku rozpiętego na wektorach a i b. Jego zorientowane pole nadal jest wyrażone przez iloczyn wektorowy a×b.',
    ),
    scene: s({
      vectors: [
        v('a', A2, { color: '#ffd166', label: 'a' }),
        v('b', B2, { color: '#66f0ff', label: 'b' }),
        v('c', C2, { color: '#ff8ad4', label: 'c', opacity: 0.4 }),
        v('axb', AXB2, { color: '#ffd166', label: 'a×b' }),
      ],
      parallelogram: { aId: 'a', bId: 'b' },
      formula: 'a×b = (0, 5, 0)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.3.03',
    section: '5.3 Nachylone wektory',
    title: 'Narysuj wysokość',
    mode: 'goal',
    narration: say(
      'Wektor c nie jest już wysokością tej bryły, ale jej nachyloną krawędzią boczną. Dlatego korzystamy z iloczynu skalarnego i otrzymujemy rzut wektora c na kierunek a×b, czyli prostopadły do podstawy. Narysuj wysokość biegnącą z końca c prostopadle na podstawę.',
    ),
    hint: 'Przeciągnij punkt h na podstawę, prostopadle od grotu c — do świecącego pierścienia.',
    scene: triple2({
      heightLine: true,
      points: [{ id: 'height-handle', position: C2, label: 'h', color: '#ffffff' }],
      snaps: [{ id: 'foot', position: FOOT, forObject: 'height-handle', anchor: 'tail', radius: 0.7 }],
    }),
    goal: { type: 'place', objectId: 'height-handle', position: FOOT, tolerance: 0.5 },
  },
  {
    id: '5.3.04',
    section: '5.3 Nachylone wektory',
    title: 'V = (a×b)·c',
    mode: 'explore',
    narration: say(
      'Iloczyn skalarny łączy zorientowane pole podstawy z rzutem wektora c na kierunek normalny. Otrzymujemy S, czyli zorientowaną objętość równoległościanu. Jej wartość bezwzględna jest geometryczną objętością bryły.',
    ),
    scene: triple2({
      heightLine: true,
      formula: 'S = (a×b)·c = 15,   V = |S| = 15',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.3.05',
    section: '5.3 Nachylone wektory',
    title: 'Objętość maksymalna',
    mode: 'goal',
    narration: say(
      'Długości wektorów pozostają stałe. Obróć c tak, żeby bryła miała jak największą objętość. Dzieje się tak, gdy jest on prostopadły do podstawy — cos α wynosi wtedy 1. Gdy c przechyla się od kierunku prostopadłego w stronę płaszczyzny podstawy, α rośnie od 0° do 90°, a geometryczna objętość maleje do zera.',
    ),
    hint: 'Chwyć grot c i obracaj, aż strzałka a×b i c będą prawie równoległe.',
    scene: triple2({
      vectors: [
        v('a', A2, { color: '#ffd166', label: 'a' }),
        v('b', B2, { color: '#66f0ff', label: 'b' }),
        v('c', C2, { color: '#ff8ad4', label: 'c', ...orbit }),
      ],
    }),
    goal: { type: 'triple-volume', mode: 'max' },
  },
  {
    id: '5.3.06',
    section: '5.3 Nachylone wektory',
    title: 'V o połowę',
    mode: 'goal',
    narration: say('Teraz obróć c tak, żeby geometryczna objętość bryły spadła o połowę.'),
    hint: 'Nachyl c, aż V ≈ Vmax / 2.',
    scene: triple2({
      vectors: [
        v('a', A2, { color: '#ffd166', label: 'a' }),
        v('b', B2, { color: '#66f0ff', label: 'b' }),
        v('c', C2, { color: '#ff8ad4', label: 'c', ...orbit }),
      ],
    }),
    goal: { type: 'triple-volume', mode: 'half' },
  },
  {
    id: '5.3.07',
    section: '5.3 Nachylone wektory',
    title: 'Wektory komplanarne',
    mode: 'goal',
    narration: say(
      'Teraz obróć c tak, żeby znalazł się w płaszczyźnie rozpiętej przez a i b. Trzy wektory są wtedy komplanarne, czyli leżą w jednej płaszczyźnie. W takiej sytuacji wysokość bryły spada do zera, dlatego jej objętość również wynosi zero. Iloczyn mieszany jest wtedy równy zero.',
    ),
    hint: 'Połóż c na płaszczyźnie podstawy — S ≈ 0.',
    scene: triple2({
      vectors: [
        v('a', A2, { color: '#ffd166', label: 'a' }),
        v('b', B2, { color: '#66f0ff', label: 'b' }),
        v('c', C2, { color: '#ff8ad4', label: 'c', ...orbit }),
      ],
    }),
    goal: { type: 'triple-volume', mode: 'zero' },
  },
  {
    id: '5.3.08',
    section: '5.3 Nachylone wektory',
    title: 'Ujemny iloczyn mieszany',
    mode: 'goal',
    narration: say(
      'Obróć wektor c tak, żeby przeszedł na drugą stronę płaszczyzny podstawy — kąt pomiędzy wektorem c a kierunkiem a×b będzie wtedy rozwarty, a cos α będzie ujemny. Cały iloczyn mieszany również zmienił znak na minus. Geometryczna objętość nadal jest wartością bezwzględną iloczynu mieszanego. Zmiana znaku oznacza zmianę orientacji uporządkowanej trójki wektorów.',
    ),
    hint: 'Przenieś c pod płaszczyznę podstawy, aż S < 0.',
    scene: triple2({
      vectors: [
        v('a', A2, { color: '#ffd166', label: 'a' }),
        v('b', B2, { color: '#66f0ff', label: 'b' }),
        v('c', C2, { color: '#ff8ad4', label: 'c', ...orbit }),
      ],
    }),
    goal: { type: 'triple-volume', mode: 'negative' },
  },
  {
    id: '5.4.01',
    section: '5.4 Czworościan 1/6',
    title: 'Przekrój po przekątnej',
    mode: 'goal',
    narration: say(
      'Wróćmy do przypadku dodatniego. Taką bryłę możemy podzielić na mniejsze części. Dotknij grotów wektorów a i b, żeby przeciąć równoległościan wzdłuż przekątnej podstawy na pół.',
    ),
    scene: triple2({}),
    goal: { type: 'touch-all', ids: ['a', 'b'] },
  },
  {
    id: '5.4.02',
    section: '5.4 Czworościan 1/6',
    title: 'Wskaż czworościan',
    mode: 'goal',
    narration: say(
      'Powstał graniastosłup o trójkątnej podstawie. Można go podzielić na trzy ostrosłupy o tej samej objętości. Jeden z nich zbudowany bezpośrednio na wektorach a, b i c. Dotknij jego wierzchołków.',
    ),
    hint: 'Dotknij O oraz grotów a, b i c.',
    scene: triple2({
      solids: ['1/2', '1/6'],
    }),
    goal: { type: 'touch-all', ids: ['origin', 'a', 'b', 'c'] },
  },
  {
    id: '5.4.03',
    section: '5.4 Czworościan 1/6',
    title: '1 → 1/2 → 1/6',
    mode: 'goal',
    narration: say(
      'Najpierw podzieliliśmy objętość przez dwa, potem przez trzy. Czworościan ma w takim razie jedną szóstą objętości równoległościanu z iloczynu mieszanego. Dotknij kolejno brył: 1, 1/2, 1/6.',
    ),
    wrongText: 'Kolejność: najpierw całość (1), potem połowa, na końcu czworościan 1/6.',
    scene: triple2({
      solids: ['1', '1/2', '1/6'],
    }),
    goal: { type: 'touch-all', ids: ['solid-1', 'solid-half', 'solid-sixth'], ordered: true },
  },
  {
    id: '5.5.01',
    section: '5.5 Wyznacznik macierzy',
    title: 'Wyznacznik ze współrzędnych',
    mode: 'explore',
    narration: say(
      'Podobnie jak przy iloczynie wektorowym, tutaj też klasyczne obliczenia iloczynu mieszanego możemy zastąpić liczeniem wyznacznika macierzy. Wtedy macierz budowaliśmy z wersorów i wektorów a i b, teraz wiersze macierzy to a, b i c. Znasz już regułę Sarrusa, która pozwala policzyć taki wyznacznik — spójrz na obliczenia na tablicy.',
    ),
    scene: triple2({ sarrus: 'triple' }),
    goal: { type: 'continue' },
  },
  {
    id: '5.5.02',
    section: '5.5 Wyznacznik macierzy',
    title: 'Sarrus i objętość 15',
    mode: 'explore',
    narration: say(
      'Wynik to zorientowana objętość bryły — to samo S, które liczyliśmy za pomocą iloczynu mieszanego jako pole podstawy razy wysokość. Oba zapisy dają nam ten sam wynik — 15. Minory 2×2 w rozwinięciu reguły Sarrusa to składowe iloczynu wektorowego, które pojawiły się w poprzednim rozdziale.',
    ),
    scene: triple2({
      sarrus: 'triple',
      formula: '(a×b)·c = S = 15\ndet = 15\n|S| = V = 15',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '5.5.03',
    section: '5.5 Wyznacznik macierzy',
    title: 'Kolejność wektorów',
    mode: 'goal',
    narration: say(
      'W iloczynie mieszanym obowiązuje prosta zasada: zamiana miejscami dowolnych dwóch wektorów zmienia znak wyniku. Natomiast przesunięcie wektorów cyklicznie nie zmienia znaku. Czyli: parzysta liczba zamian daje plus, a nieparzysta — minus. Naciskając przyciski zmieniasz kolejność wektorów w działaniu. Wypróbuj 4 różne konfiguracje poprzez naciśnięcie przycisków.',
    ),
    hint: 'Zielone przyciski to parzyste permutacje (+), czerwone — nieparzyste (−).',
    scene: triple2({
      permutationBoard: true,
    }),
    goal: { type: 'permutation', count: 4 },
  },
  {
    id: '5.5.04',
    section: '5.5 Wyznacznik macierzy',
    title: 'Koplanarność',
    mode: 'goal',
    narration: say(
      'Kolinearność dwóch wektorów oznacza, że leżą one na tej samej prostej, czyli mają ten sam lub przeciwny kierunek. Koplanarność trzech wektorów oznacza, że leżą one w jednej płaszczyźnie. Ustaw wektory tak, aby c leżał w płaszczyźnie wyznaczonej przez a i b — objętość bryły oraz wartość iloczynu mieszanego wynoszą wtedy zero.',
    ),
    scene: triple2({
      permutationBoard: true,
      vectors: [
        v('a', A2, { color: '#ffd166', label: 'a', ...tip }),
        v('b', B2, { color: '#66f0ff', label: 'b', ...tip }),
        v('c', C2, { color: '#ff8ad4', label: 'c', ...tip }),
      ],
    }),
    goal: { type: 'triple-volume', mode: 'zero' },
  },
  {
    id: '5.6.01',
    section: '5.6 Podsumowanie',
    title: 'Dwa sposoby, jedna liczba',
    mode: 'explore',
    narration: say(
      'Na tym kończymy ten krótki kurs algebry wektorowej. Przeszliśmy od układu dwuwymiarowego do trójwymiarowego, przez wektory, aż do iloczynów: tensorowego, skalarnego, wektorowego i mieszanego. Gratulacje!',
    ),
    scene: triple2({
      rightHand: true,
      formula: '[a, b, c] = (a×b)·c = det[a; b; c]',
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
]
