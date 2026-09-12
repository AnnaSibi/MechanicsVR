import { say, scene2d, type Step } from './types'
import type { PointSpec, SceneSpec, VectorSpec } from './types'
import type { Vec3 } from '../lib/vec'

const pointsStart: PointSpec[] = [
  { id: 'p1', position: [2, 3, 0], label: '(2, 3)' },
  { id: 'p2', position: [2, 0, 0], label: '(2, 0)' },
  { id: 'p3', position: [0, 2, 0], label: '(0, 2)' },
  { id: 'p4', position: [1, -2, 0], label: '(1, −2)' },
  { id: 'p5', position: [-2, -1, 0], label: '(−2, −1)' },
  { id: 'p6', position: [-1, 2, 0], label: '(−1, 2)' },
]

const A: Vec3 = [2, 1, 0]
const B: Vec3 = [1, 2, 0]
const origin: Vec3 = [0, 0, 0]

function vec(id: string, to: Vec3, extra: Partial<VectorSpec> = {}): VectorSpec {
  return {
    id,
    from: origin,
    to,
    color: '#66f0ff',
    ...extra,
  }
}

function s(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene2d(partial)
}

export const module1Steps: Step[] = [
  {
    id: '1.1.01',
    section: '1.1 Układ R²',
    title: 'Aktywacja laboratorium',
    mode: 'auto',
    narration: say(''),
    scene: s({ showX: false, showY: false, origin: true, originLabel: undefined }),
    goal: { type: 'none' },
  },
  {
    id: '1.1.02',
    section: '1.1 Układ R²',
    title: 'Dotknij początku układu',
    mode: 'goal',
    narration: say(
      'Zacznij od tego punktu. To O — miejsce, od którego liczymy wszystko na planszy. Dotknij go.',
      'To jest początek układu, punkt O. Stąd liczymy wszystkie współrzędne. Dotknij go.',
      'Witaj w wirtualnym laboratorium. Ten punkt to początek układu współrzędnych, oznaczany literą O (origin). Dotknij go, aby wyruszyć ku R².',
    ),
    hint: 'Dotknij złotej sfery w środku — to początek układu.',
    scene: s({ showX: false, showY: false, ticksX: false, ticksY: false, origin: true }),
    goal: { type: 'touch', id: 'origin' },
  },
  {
    id: '1.1.03',
    section: '1.1 Układ R²',
    title: 'Początek O',
    mode: 'explore',
    narration: say(
      'To O — miejsce, od którego liczymy wszystko na planszy.',
      'To jest początek układu, punkt O. Stąd liczymy wszystkie współrzędne.',
      'Ten punkt to początek układu współrzędnych, oznaczany często literą O (origin). Jest to punkt odniesienia dla wszystkich obiektów w tej przestrzeni.',
    ),
    scene: s({ showX: false, showY: false, ticksX: false, ticksY: false }),
    goal: { type: 'continue' },
  },
  {
    id: '1.1.04',
    section: '1.1 Układ R²',
    title: 'Oś X',
    mode: 'explore',
    narration: say(
      'Oś X leży poziomo. W prawo rosną liczby dodatnie, w lewo — ujemne.',
      'Oś X jest pozioma i biegnie w obie strony — leżą na niej liczby rzeczywiste.',
      'Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.',
    ),
    scene: s({ showX: true, showY: false, ticksX: false, ticksY: false }),
    goal: { type: 'continue' },
  },
  {
    id: '1.1.05',
    section: '1.1 Układ R²',
    title: 'Dotknij osi X',
    mode: 'goal',
    narration: say('Dotknij osi X.', 'Dotknij osi X.', 'Dotknij osi X — poziomej osi układu kartezjańskiego.'),
    hint: 'Czerwona pozioma oś — kliknij lub dotknij laserem.',
    scene: s({ showX: true, showY: false, ticksX: false, ticksY: false }),
    goal: { type: 'touch', id: 'axis-x' },
  },
  {
    id: '1.1.06',
    section: '1.1 Układ R²',
    title: 'Podziałka osi X',
    mode: 'explore',
    narration: say(
      'Oś X leży poziomo. W prawo rosną liczby dodatnie, w lewo — ujemne.',
      'Oś X jest pozioma i biegnie w obie strony — leżą na niej liczby rzeczywiste.',
      'Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.',
    ),
    scene: s({ showX: true, showY: false, ticksX: true, ticksY: false }),
    goal: { type: 'continue' },
  },
  {
    id: '1.1.07',
    section: '1.1 Układ R²',
    title: 'Oś Y',
    mode: 'explore',
    narration: say(
      'Oś Y stoi pionowo, prosto do osi X. Razem robią kratkę planszy.',
      'Oś Y stoi prostopadle do osi X. Razem tworzą płaszczyznę R².',
      'Oś Y jest prostopadła do osi X. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych — układ kartezjański.',
    ),
    scene: s({ showX: true, showY: true, ticksX: true, ticksY: false }),
    goal: { type: 'continue' },
  },
  {
    id: '1.1.08',
    section: '1.1 Układ R²',
    title: 'Dotknij osi Y',
    mode: 'goal',
    narration: say('Dotknij osi Y.', 'Dotknij osi Y.', 'Dotknij osi Y — pionowej osi układu kartezjańskiego.'),
    scene: s({ showX: true, showY: true, ticksX: true, ticksY: false }),
    goal: { type: 'touch', id: 'axis-y' },
  },
  {
    id: '1.1.09',
    section: '1.1 Układ R²',
    title: 'Współrzędne punktu',
    mode: 'explore',
    narration: say(
      'Każde pole planszy ma dwie liczby: najpierw w bok, potem w górę albo w dół.',
      'Każdy punkt na płaszczyźnie zapisujemy parą liczb (x, y).',
      'W dwuwymiarowym układzie punkt reprezentowany jest przez parę współrzędnych x i y.',
    ),
    scene: s(),
    goal: { type: 'continue' },
  },
  {
    id: '1.1.10',
    section: '1.1 Układ R²',
    title: 'Wybierz punkt x = 2',
    mode: 'goal',
    narration: say(
      'Najpierw idź w bok. Wybierz pole, które ma pierwszą liczbę równą 2.',
      'Pierwsza liczba pary to x. Wybierz punkt o współrzędnej x = 2.',
      'Pierwsza współrzędna to x. Wybierz punkt leżący na prostej x = 2.',
    ),
    hint: 'Szukamy punktu leżącego na pionowej prostej x = 2.',
    wrongText: 'To nie jest punkt o współrzędnej x = 2. Spróbuj ponownie.',
    scene: s({ points: pointsStart }),
    goal: { type: 'touch-any', ids: ['p1', 'p2'] },
  },
  {
    id: '1.1.11',
    section: '1.1 Układ R²',
    title: 'Wskaż punkt (−2, −1)',
    mode: 'goal',
    narration: say(
      'Wskaż pole (−2, −1). Ujemne liczby leżą na lewo i w dół od O.',
      'Każdy punkt na płaszczyźnie zapisujemy parą liczb (x, y). Dotknij punktu (−2, −1).',
      'W dwuwymiarowym układzie punkt reprezentowany jest przez parę współrzędnych x i y. Np. x minus dwa i y minus jeden. Dotknij odpowiadający temu punkt.',
    ),
    hint: 'Trzeci oktant płaszczyzny: x ujemne, y ujemne.',
    wrongText: 'To nie jest poprawny punkt.',
    scene: s({ points: pointsStart }),
    goal: { type: 'touch', id: 'p5' },
  },
  {
    id: '1.1.12',
    section: '1.1 Układ R²',
    title: 'Koniec 1.1',
    mode: 'explore',
    narration: say(
      'Brawo, mamy już za sobą podstawy. Przejdziemy teraz do definicji wektorów.',
      'Brawo, mamy już za sobą podstawy. Przejdziemy teraz do definicji wektorów.',
      'Mamy już za sobą podstawy. Przejdziemy teraz do definicji wektorów.',
    ),
    scene: s({ points: pointsStart }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '1.2.01',
    section: '1.2 Definicja wektora',
    title: 'Aktywacja 1.2',
    mode: 'auto',
    narration: say(''),
    scene: s({ points: pointsStart }),
    goal: { type: 'none' },
  },
  {
    id: '1.2.02',
    section: '1.2 Definicja wektora',
    title: 'Zlokalizuj punkt (2, 3)',
    mode: 'goal',
    narration: say(
      'Zlokalizuj pole o liczbach dwa i trzy.',
      'Zlokalizuj punkt o współrzędnych dwa i trzy.',
      'Zlokalizuj punkt o współrzędnych dwa i trzy.',
    ),
    wrongText: 'To nie jest poprawny punkt.',
    scene: s({ points: pointsStart }),
    goal: { type: 'touch', id: 'p1' },
  },
  {
    id: '1.2.04',
    section: '1.2 Definicja wektora',
    title: 'Wektor zaczepiony',
    mode: 'goal',
    narration: say(
      'Połącz O z tym polem. Ta strzałka jest przyklejona do startu — to wektor zaczepiony. Dotknij go.',
      'Strzałka z O do (2, 3) to wektor zaczepiony: ma ustalony początek. Zapisujemy go a = (2, 3). Dotknij go.',
      'Jeżeli ten punkt połączymy z początkiem układu, otrzymamy wektor zaczepiony w tym punkcie. Dotknij wektor.',
    ),
    scene: s({
      points: [{ id: 'p1', position: [2, 3, 0], label: '(2, 3)' }],
      vectors: [vec('hooked', [2, 3, 0], { color: '#ffd166', label: 'a', constraint: 'none' })],
      formula: 'a = (2, 3)',
      formulaTitle: 'Wektor zaczepiony w O',
    }),
    goal: { type: 'touch', id: 'hooked' },
  },
  {
    id: '1.2.05',
    section: '1.2 Definicja wektora',
    title: 'Składowa Y',
    mode: 'goal',
    narration: say(
      'Wektor traktujemy jak krok po planszy. Opisuje go kierunek, czyli linia, po której się poruszamy, zwrot, który mówi, w którą stronę po linii idziemy oraz długość kroku. Możemy go podzielić na składowe, które mówią o ruchu w poziomie i pionie, np. 2 w prawo i 3 w górę. Dotknij pionowej składowej wektora o długości |y|.',
      'Wektor w 2D jest zbiorem punktów między punktem zaczepienia a końcem. Najczęściej przedstawiamy go jako strzałkę i opisujemy dwiema liczbami — składowymi x oraz y. Dotknij pionowej składowej o długości |y|.',
      'Wektor to uporządkowana para punktów opisująca przemieszczenie lub wielkość skierowaną. Charakteryzują go kierunek, czyli prosta, w której wektor się zawiera, zwrot oraz moduł. Definiujemy go przez dwie liczby — przesunięcia między punktem początkowym a końcowym względem osi x oraz y. Dotknij pionowej składowej wektora o długości |y|.',
    ),
    scene: s({
      vectors: [
        vec('hooked', [2, 3, 0], { color: '#ffd166', label: 'a', opacity: 0.45 }),
        vec('comp-y', [2, 3, 0], { color: '#5dff8a', label: 'y', from: [2, 0, 0] }),
        vec('comp-x', [2, 0, 0], { color: '#ff5a5a', label: 'x' }),
      ],
      formula: 'a = (aₓ, aᵧ) = (2, 3)',
    }),
    goal: { type: 'touch', id: 'comp-y' },
  },
  {
    id: '1.2.06',
    section: '1.2 Definicja wektora',
    title: 'Składowa X',
    mode: 'goal',
    narration: say(
      'Dotknij poziomej części kroku — tej w bok.',
      'Dotknij poziomej składowej o długości |x|.',
      'Dotknij poziomej składowej wektora o długości |x|.',
    ),
    scene: s({
      vectors: [
        vec('hooked', [2, 3, 0], { color: '#ffd166', label: 'a', opacity: 0.45 }),
        vec('comp-y', [2, 3, 0], { color: '#5dff8a', label: 'y', from: [2, 0, 0] }),
        vec('comp-x', [2, 0, 0], { color: '#ff5a5a', label: 'x' }),
      ],
    }),
    goal: { type: 'touch', id: 'comp-x' },
  },
  {
    id: '1.2.07',
    section: '1.2 Definicja wektora',
    title: 'Moduł wektora',
    mode: 'explore',
    narration: say(
      'Długość kroku liczymy z dwóch przyprostokątnych. Dla a = (3, 4) trójkąt 3–4–5 daje długość 5. Tu a = (2, 3).',
      'Długość wektora liczymy ze wzoru |a| = √(ax² + ay²).',
      'Długość wektora zaczepionego (moduł) wyznaczamy z długości składowych x i y oraz twierdzenia Pitagorasa.',
    ),
    scene: s({
      vectors: [
        vec('hooked', [2, 3, 0], { color: '#ffd166', label: 'a' }),
        vec('comp-y', [2, 3, 0], { color: '#5dff8a', label: 'y', from: [2, 0, 0], opacity: 0.7 }),
        vec('comp-x', [2, 0, 0], { color: '#ff5a5a', label: 'x', opacity: 0.7 }),
      ],
      formula: '|a| = √(2² + 3²) = √13',
      formulaTitle: 'Twierdzenie Pitagorasa',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '1.2.08',
    section: '1.2 Definicja wektora',
    title: 'Wektor ślizgowy',
    mode: 'goal',
    narration: say(
      'Wektorem ślizgowym nazywamy krok, który możemy wykonywać tylko wzdłuż określonej linii. Przesuń go wzdłuż tej linii.',
      'Wektor ślizgowy (przesuwny) można przesuwać wzdłuż linii prostej. Przykład: wektor przyspieszenia. Przesuń go wzdłuż linii działania.',
      'Wektor ślizgowy, lub inaczej przesuwny, to taki wektor, który możemy swobodnie przesuwać wzdłuż linii prostej. Przesuń go wzdłuż linii działania.',
    ),
    hint: 'Chwyć trzon strzałki. Wolno jej jechać wyłącznie po różowej prostej — do świecącego pierścienia.',
    scene: s({
      vectors: [
        vec('sliding', [2, 1, 0], {
          color: '#ff4dcd',
          label: 'ślizgowy',
          constraint: 'line',
          lineOfAction: true,
          from: [-0.5, -0.25, 0],
        }),
      ],
      snaps: [{ id: 'slide-zone', position: [1.2, 0.6, 0], forObject: 'sliding', anchor: 'tail', radius: 0.45 }],
      formula: '1 stopień swobody: ruch wzdłuż linii działania',
    }),
    goal: { type: 'snap', objectId: 'sliding', zoneId: 'slide-zone' },
  },
  {
    id: '1.2.09',
    section: '1.2 Definicja wektora',
    title: 'Wektor swobodny',
    mode: 'goal',
    narration: say(
      'Tę samą strzałkę wolno przesunąć na inne pole. Długość i kierunek zostają — to wektor swobodny. Przesuń go.',
      'Wektor swobodny wolno przesunąć w inne miejsce. Długość, kierunek i zwrot zostają bez zmian. Przesuń go.',
      'Wektor swobodny to taki, który możemy swobodnie przemieszczać w przestrzeni, ale jego długość, kierunek i zwrot pozostają niezmienne. Złap wektor i przesuń go w przestrzeni.',
    ),
    hint: 'Chwyć i przenieś strzałkę równolegle — kierunek zostaje zamrożony.',
    scene: s({
      vectors: [
        vec('free', [1.6, 1.2, 0], {
          color: '#66f0ff',
          label: 'swobodny',
          constraint: 'free',
          from: [0.4, -1.2, 0],
        }),
      ],
      snaps: [{ id: 'free-zone', position: [-1.6, 1.4, 0], forObject: 'free', anchor: 'tail', radius: 0.5 }],
      formula: 'Translacja równoległa: |a|, kierunek i zwrot stałe',
    }),
    goal: { type: 'snap', objectId: 'free', zoneId: 'free-zone' },
  },
  {
    id: '1.2.10',
    section: '1.2 Definicja wektora',
    title: 'Koniec 1.2',
    mode: 'explore',
    narration: say(
      'Gratuluję, poznałeś definicję wektora i potrafisz rozróżnić wektor zaczepiony, ślizgowy i swobodny. Przejdziemy teraz do podstawowych operacji na wektorach — skalowania i sumowania.',
      'Gratulacje — znasz definicję wektora i rozróżniasz zaczepiony, ślizgowy i swobodny. Dalej: skalowanie i sumowanie.',
    ),
    scene: s({
      vectors: [
        vec('hooked', [2, 3, 0], { color: '#ffd166', label: 'zaczepiony' }),
        {
          id: 'sliding',
          from: [-2.2, -0.4, 0],
          to: [-0.4, 0.5, 0],
          color: '#ff4dcd',
          label: 'ślizgowy',
          lineOfAction: true,
        },
        {
          id: 'free',
          from: [1.4, -2.2, 0],
          to: [2.8, -1.1, 0],
          color: '#66f0ff',
          label: 'swobodny',
        },
      ],
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '1.3.01',
    section: '1.3 Skalowanie',
    title: 'Wprowadzenie do skalowania',
    mode: 'explore',
    narration: say(
      'Teraz suwak będzie wydłużał i skracał krok.',
      'W tej części nauczymy się skalowania wektorów.',
      'W tej części nauczymy się skalowania wektorów — mnożenia przez skalar λ.',
    ),
    scene: s({
      vectors: [
        vec('original-a', [1.5, 1, 0], { color: '#9aa7c2', label: 'a', dashed: true }),
        vec('scaled-a', [1.5, 1, 0], { color: '#66f0ff', label: 'λa', constraint: 'scale', grabAnchor: 'tip' }),
      ],
      formula: 'λa = (λ aₓ, λ aᵧ)',
      lambdaControl: true,
    }),
    goal: { type: 'continue' },
  },
  {
    id: '1.3.02',
    section: '1.3 Skalowanie',
    title: 'Skalowanie λ > 0',
    mode: 'goal',
    narration: say(
      'Suwak w plus wydłuża krok, nie zmieniając strony. Ustaw λ = 2.',
      'Mnożenie przez liczbę λ zmienia długość wektora, a zwrot zostaje. Ustaw λ = 2.',
      'Skalowaniem nazywamy mnożenie wektora przez skalar. Zmienia ono normę wektora, ale zachowuje jego kierunek. Ustaw λ = 2.',
    ),
    hint: 'Chwyć grot cyjanowej strzałki i wyciągnij ją do świecącego pierścienia (λ ≈ 2).',
    scene: s({
      vectors: [
        vec('original-a', [1.5, 1, 0], { color: '#9aa7c2', label: 'a', dashed: true }),
        vec('scaled-a', [1.5, 1, 0], { color: '#66f0ff', label: 'λa', constraint: 'scale', grabAnchor: 'tip' }),
      ],
      snaps: [{ id: 'tip-plus', position: [3, 2, 0], forObject: 'scaled-a', anchor: 'tip', radius: 0.55 }],
      formula: 'λ > 0  →  ten sam zwrot, inna długość',
      lambdaControl: true,
    }),
    goal: { type: 'snap', objectId: 'scaled-a', zoneId: 'tip-plus' },
  },
  {
    id: '1.3.03',
    section: '1.3 Skalowanie',
    title: 'Liczba ujemna',
    mode: 'goal',
    narration: say(
      'Suwak na minus odwraca krok: ta sama linia, druga strona. Ustaw wartość ujemną.',
      'Gdy λ jest ujemna, zwrot odwraca się, ale prosta zostaje ta sama. Ustaw wartość ujemną na suwaku.',
      'Pomnożenie wektora przez liczbę ujemną powoduje odwrócenie jego zwrotu, ale zachowanie kierunku.',
    ),
    hint: 'Przeciągnij grot przez początek układu, na ujemną półprostą.',
    scene: s({
      vectors: [
        vec('original-a', [1.5, 1, 0], { color: '#9aa7c2', label: 'a', dashed: true }),
        vec('scaled-a', [1.5, 1, 0], { color: '#ff6b6b', label: 'λa', constraint: 'scale', grabAnchor: 'tip' }),
      ],
      snaps: [{ id: 'tip-minus', position: [-2.25, -1.5, 0], forObject: 'scaled-a', anchor: 'tip', radius: 0.45 }],
      formula: 'λ < 0  →  ten sam kierunek, przeciwny zwrot',
      lambdaControl: true,
    }),
    goal: { type: 'snap', objectId: 'scaled-a', zoneId: 'tip-minus' },
  },
  {
    id: '1.3.04',
    section: '1.3 Skalowanie',
    title: 'Wektor przeciwny',
    mode: 'goal',
    narration: say(
      'Krok wstecz o tej samej długości to wektor przeciwny. Ustaw λ = −1.',
      'Wektor przeciwny to (−1)·a, czyli −a. Ma tę samą długość i kierunek, a zwrot przeciwny.',
      'Wektor przeskalowany przez wartość minus jeden nazywamy wektorem przeciwnym do wektora początkowego.',
    ),
    scene: s({
      vectors: [
        vec('original-a', [1.5, 1, 0], { color: '#9aa7c2', label: 'a', dashed: true }),
        vec('scaled-a', [1.5, 1, 0], { color: '#ff6b6b', label: '−a', constraint: 'scale', grabAnchor: 'tip' }),
      ],
      snaps: [{ id: 'tip-reverse', position: [-1.5, -1, 0], forObject: 'scaled-a', anchor: 'tip', radius: 0.55 }],
      formula: '−a = (−1) · a',
      lambdaControl: true,
    }),
    goal: { type: 'snap', objectId: 'scaled-a', zoneId: 'tip-reverse' },
  },
  {
    id: '1.3.05',
    section: '1.3 Skalowanie',
    title: 'Koniec 1.3',
    mode: 'explore',
    narration: say(
      'Suwak umie wydłużyć, skrócić albo odwrócić krok. Dalej: dokładanie kroków.',
      'W tym rozdziale nauczyliśmy się skalowania wektora. Dalej: dodawanie i odejmowanie.',
      'W tym rozdziale nauczyliśmy się skalowania dwuwymiarowego wektora. Dalej: dodawanie i odejmowanie.',
    ),
    scene: s({
      vectors: [
        vec('original-a', [1.5, 1, 0], { color: '#9aa7c2', label: 'a' }),
        vec('opp', [-1.5, -1, 0], { color: '#ff6b6b', label: '−a' }),
      ],
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '1.4.01',
    section: '1.4 Dodawanie',
    title: 'Wprowadzenie',
    mode: 'explore',
    narration: say(
      'Teraz dołożymy drugi krok na koniec pierwszego.',
      'W tej części nauczymy się dodawania i odejmowania wektorów.',
      'W tej części nauczymy się dodawania i odejmowania wektorów — metoda trójkąta i wektor przeciwny.',
    ),
    scene: s({
      vectors: [vec('a', A, { color: '#ffd166', label: 'a' })],
      formula: 'a = (2, 1)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '1.4.02',
    section: '1.4 Dodawanie',
    title: 'Metoda trójkąta',
    mode: 'goal',
    narration: say(
      'Dołóż drugi krok na koniec pierwszego. Razem dają jeden duży krok — sumę. Przeciągnij b na koniec a.',
      'Sumę wektorów liczymy, dodając osobno składowe wzdłuż osi. Graficznie widać to w metodzie trójkąta: początek b kładziemy na końcu a.',
      'Rachunkowo dodawanie polega na dodaniu odpowiednich składowych, a graficznie korzystamy z metody trójkąta. Chwyć wektor b i przeciągnij go na koniec wektora a.',
    ),
    hint: 'Chwyć jasną kulkę na wektorze b i dociągnij ogon do grotu a (świecący pierścień). Zielona strzałka pokazuje sumę.',
    scene: s({
      vectors: [
        vec('a', A, { color: '#ffd166', label: 'a' }),
        vec('b', B, { color: '#66f0ff', label: 'b', constraint: 'free' }),
      ],
      snaps: [{ id: 'b-right', position: A, forObject: 'b', anchor: 'tail', radius: 0.75 }],
      formula: 'a + b = (aₓ + bₓ, aᵧ + bᵧ)',
    }),
    goal: { type: 'snap', objectId: 'b', zoneId: 'b-right' },
  },
  {
    id: '1.4.02b',
    section: '1.4 Dodawanie',
    title: 'Wynik a + b',
    mode: 'explore',
    narration: say(
      'Z dwóch kroków złóż ramkę. Przekątna ramki to ta sama suma.',
      'Ta sama suma jest przekątną równoległoboku zbudowanego na wektorach a i b.',
      'Ta sama suma jest przekątną równoległoboku zbudowanego na wektorach a i b — druga metoda graficzna obok trójkąta. Dla a = (2, 1) i b = (1, 2) otrzymujemy a + b = (3, 3).',
    ),
    scene: s({
      vectors: [
        vec('a', A, { color: '#ffd166', label: 'a' }),
        { id: 'b', from: A, to: [3, 3, 0], color: '#66f0ff', label: 'b' },
        vec('sum', [3, 3, 0], { color: '#5dff8a', label: 'a+b' }),
        { id: 'para', from: B, to: [3, 3, 0], color: '#ffd166', dashed: true, opacity: 0.5 },
      ],
      formula: 'a + b = (2+1, 1+2) = (3, 3)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '1.4.03',
    section: '1.4 Dodawanie',
    title: 'a + (−a) → zero',
    mode: 'goal',
    narration: say(
      'Krok w przód i taki sam wstecz — wracasz na start. To wektor zerowy: początek i koniec w jednym punkcie.',
      'Suma wektora i wektora do niego przeciwnego jest wektorem zerowym: a + (−a) = 0.',
      'Gdy dodamy do siebie wektory przeciwne, otrzymamy wektor zerowy.',
    ),
    scene: s({
      vectors: [
        vec('a', A, { color: '#ffd166', label: 'a' }),
        vec('neg-a', [-2, -1, 0], { color: '#ff6b6b', label: '−a', constraint: 'free' }),
      ],
      snaps: [{ id: 'neg-on-a', position: A, forObject: 'neg-a', anchor: 'tail', radius: 0.75 }],
      formula: 'a + (−a) = 0',
    }),
    goal: { type: 'snap', objectId: 'neg-a', zoneId: 'neg-on-a' },
  },
  {
    id: '1.4.04',
    section: '1.4 Dodawanie',
    title: 'Wektor zerowy',
    mode: 'goal',
    narration: say(
      'Wektor zerowy ma pokrywające się początek i koniec. Dotknij O.',
      'Wektor zerowy ma pokrywający się początek i koniec. Jego długość wynosi zero i nie wyznacza żadnego kierunku. Dotknij O.',
      'Wektor zerowy ma pokrywające się początek i koniec. Dotknij początek układu reprezentujący wektor zerowy.',
    ),
    scene: s({
      origin: true,
      vectors: [],
      formula: '0 = (0, 0)',
    }),
    goal: { type: 'touch', id: 'origin' },
  },
  {
    id: '1.4.05',
    section: '1.4 Dodawanie',
    title: 'Odejmowanie = dodaj przeciwny',
    mode: 'goal',
    narration: say(
      'Żeby odjąć b, odwróć ten krok i dołóż go na koniec a.',
      'Różnica wektorów to suma z wektorem przeciwnym: a − b = a + (−b).',
      'Odjęcie wektora jest równoważne dodaniu wektora przeciwnego.',
    ),
    scene: s({
      vectors: [
        vec('a', A, { color: '#ffd166', label: 'a' }),
        vec('neg-b', [-1, -2, 0], { color: '#ff6b6b', label: '−b', constraint: 'free' }),
      ],
      snaps: [{ id: 'negb-right', position: A, forObject: 'neg-b', anchor: 'tail', radius: 0.75 }],
      formula: 'a − b = a + (−b)',
    }),
    goal: { type: 'snap', objectId: 'neg-b', zoneId: 'negb-right' },
  },
  {
    id: '1.4.06',
    section: '1.4 Dodawanie',
    title: 'Wskaż a − b',
    mode: 'goal',
    narration: say(
      'Wskaż a − b — duży krok po odwróceniu b.',
      'Wskaż wektor a − b.',
      'Zlokalizuj i dotknij wektora będącego różnicą a i b.',
    ),
    wrongText: 'To nie jest wektor różnicy. Szukamy przekątnej od O do końca −b.',
    scene: s({
      vectors: [
        vec('a', A, { color: '#ffd166', label: 'a', opacity: 0.55 }),
        { id: 'neg-b', from: A, to: [1, -1, 0], color: '#ff6b6b', label: '−b', opacity: 0.55 },
        vec('diff', [1, -1, 0], { color: '#5dff8a', label: 'a−b' }),
        vec('decoy', [0, -2, 0], { color: '#9aa7c2', label: 'a↓' }),
      ],
      formula: 'a − b = (2−1, 1−2) = (1, −1)',
    }),
    goal: { type: 'touch', id: 'diff' },
  },
  {
    id: '1.4.07',
    section: '1.4 Dodawanie',
    title: 'Koniec Modułu 1',
    mode: 'explore',
    narration: say(
      'Koniec planszy. Dalej: pokój z trzecią osią. Brawo!',
      'Na tym kończymy R². W kolejnym module — przestrzeń R³ i wersory. Gratulacje!',
      'Na tym kończymy wprowadzenie do R² i podstaw wektorów. W kolejnym module — układ trójwymiarowy i wersory. Gratulacje!',
    ),
    scene: s({
      vectors: [
        vec('a', A, { color: '#ffd166', label: 'a' }),
        vec('b', B, { color: '#66f0ff', label: 'b' }),
        vec('sum', [3, 3, 0], { color: '#5dff8a', label: 'a+b' }),
      ],
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
]
