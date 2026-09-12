import { say, scene3d, type PointSpec, type SceneSpec, type Step, type VectorSpec } from './types'
import type { Vec3 } from '../lib/vec'

const O: Vec3 = [0, 0, 0]
const P: Vec3 = [2, 1, 3]
const Q: Vec3 = [-1, 2, -2]
const R: Vec3 = [1, -2, 2]
const V: Vec3 = [1, 2, 2]
const A: Vec3 = [2, 1, 1]
const B: Vec3 = [-1, 2, 1]
const SUM: Vec3 = [1, 3, 2]
const DIFF: Vec3 = [3, -1, 0]
const NEG_B: Vec3 = [1, -2, -1]
const BUILD: Vec3 = [2, 1, 3]
const NA: Vec3 = [1, 2, 2]

function s(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene3d(partial)
}

function v(
  id: string,
  to: Vec3,
  extra: Partial<VectorSpec> = {},
): VectorSpec {
  return { id, from: O, to, color: '#66f0ff', ...extra }
}

const findP: PointSpec[] = [
  { id: 'P', position: P, label: 'P (2,1,3)', color: '#ffd166' },
  { id: 'S', position: [3, -1, 2], label: 'S (3,−1,2)' },
  { id: 'n1', position: [-2, 1, 3], label: '(−2,1,3)' },
  { id: 'n2', position: [2, -1, 3], label: '(2,−1,3)' },
  { id: 'n3', position: [2, 1, -3], label: '(2,1,−3)' },
  { id: 'n4', position: [1, 2, 2], label: '(1,2,2)' },
]

const findQ: PointSpec[] = [
  { id: 'Q', position: Q, label: 'Q (−1,2,−2)', color: '#ffd166' },
  { id: 'T', position: [-2, -3, -1], label: 'T (−2,−3,−1)' },
  { id: 'q1', position: [-1, -2, -2], label: '(−1,−2,−2)' },
  { id: 'q2', position: [1, 2, -2], label: '(1,2,−2)' },
  { id: 'q3', position: [-1, 2, 2], label: '(−1,2,2)' },
  { id: 'q4', position: [-1, -2, 2], label: '(−1,−2,2)' },
]

export const module2Steps: Step[] = [
  {
    id: '2.1.01',
    section: '2.1 Układ R³',
    title: 'Z R² do R³',
    mode: 'explore',
    narration: say(
      'Dotąd chodziliśmy po kartce. Teraz dokładamy trzecią oś — do przodu i do tyłu. Tak powstaje przestrzeń R³.',
      'Dwie współrzędne opisują płaszczyznę. Żeby wejść w przestrzeń, potrzebujemy trzeciej osi — tak powstaje R³.',
      'W układzie R² położenie punktu opisują dwie współrzędne. Aby opisać przestrzeń, potrzebujemy trzeciej osi i trzeciej współrzędnej. Taki układ oznaczamy jako R³.',
    ),
    scene: s({ showZ: false, ticksZ: false, xyPlane: true }),
    goal: { type: 'continue' },
  },
  {
    id: '2.1.02',
    section: '2.1 Układ R³',
    title: 'Powstanie osi Z',
    mode: 'explore',
    narration: say(
      'Oś Z wystaje z kartki i stoi prosto do X i do Y. Układ jest prawoskrętny: palce od X do Y, kciuk pokazuje plus Z.',
      'Oś Z jest prostopadła do osi X i do osi Y. Układ jest prawoskrętny.',
      'Przez punkt O przechodzi trzecia oś, oznaczana literą Z. Jest ona prostopadła zarówno do osi X, jak i do osi Y. Trzy osie tworzą prostokątny układ współrzędnych w przestrzeni. Zwróć uwagę: oś Z może być skierowana w dwóch przeciwnych kierunkach. Określa to skrętność układu. W tej symulacji korzystamy z układu prawoskrętnego. Łatwo jest go zapamiętać dzięki regule prawej dłoni: ustaw prawą dłoń tak, aby zgięte palce obracały się od osi X w kierunku osi Y. Wyprostowany kciuk wskaże dodatni kierunek osi Z.',
    ),
    scene: s({ rightHand: true }),
    goal: { type: 'continue' },
  },
  {
    id: '2.1.03',
    section: '2.1 Układ R³',
    title: 'Rozpoznanie osi Z',
    mode: 'goal',
    narration: say(
      'Oś Z wystaje z kartki i stoi prosto do X i do Y. Dotknij osi Z.',
      'Oś Z jest prostopadła do osi X i do osi Y. Dotknij jej.',
      'Dotknij osi Z. Jest prostopadła zarówno do osi X, jak i do osi Y.',
    ),
    wrongText: 'To nie jest oś Z. Szukamy niebieskiej osi, prostopadłej do X i Y.',
    scene: s(),
    goal: { type: 'touch', id: 'axis-z' },
  },
  {
    id: '2.1.04',
    section: '2.1 Układ R³',
    title: 'Współrzędne punktu P',
    mode: 'explore',
    narration: say(
      'Punkt w pokoju ma trzy liczby: w bok, w górę, w głąb. Tu P = (2, 1, 3).',
      'Punkt w przestrzeni zapisujemy trójką liczb (x, y, z). Tu P = (2, 1, 3).',
      'Położenie punktu w R³ opisujemy trzema liczbami zapisanymi w ustalonej kolejności: x, y, z. Punkt P=(2,1,3) ma współrzędną x równą 2, współrzędną y równą 1 i współrzędną z równą 3.',
    ),
    scene: s({
      points: [{ id: 'P', position: P, label: 'P (2, 1, 3)', color: '#ffd166' }],
      vectors: [
        v('gx', [2, 0, 0], { color: '#ff5a5a', label: 'x=2', opacity: 0.8 }),
        { id: 'gy', from: [2, 0, 0], to: [2, 1, 0], color: '#5dff8a', label: 'y=1', opacity: 0.8 },
        { id: 'gz', from: [2, 1, 0], to: P, color: '#5aa7ff', label: 'z=3', opacity: 0.8 },
      ],
      formula: 'P = (x, y, z) = (2, 1, 3)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.1.05',
    section: '2.1 Układ R³',
    title: 'Wskaż punkt P',
    mode: 'goal',
    narration: say(
      'Punkt w pokoju ma trzy liczby: w bok, w górę, w głąb. Wskaż P = (2, 1, 3).',
      'Punkt w przestrzeni zapisujemy trójką liczb (x, y, z). Wskaż punkt P = (2, 1, 3).',
      'Położenie punktu w R³ opisujemy trzema liczbami w ustalonej kolejności: x, y, z. Wskaż punkt o współrzędnych P = (2, 1, 3).',
    ),
    wrongText: 'To nie jest P. Sprawdź znaki wszystkich trzech współrzędnych.',
    scene: s({ points: findP }),
    goal: { type: 'touch', id: 'P' },
  },
  {
    id: '2.1.06',
    section: '2.1 Układ R³',
    title: 'Ujemna współrzędna Z',
    mode: 'explore',
    narration: say(
      'Liczby mogą być na minusie. Tu Q = (−1, 2, −2).',
      'Współrzędne mogą być ujemne. Tu Q = (−1, 2, −2).',
      'Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q=(−1,2,−2) leży po ujemnej stronie osi X, po dodatniej stronie osi Y i po ujemnej stronie osi Z.',
    ),
    scene: s({
      points: [{ id: 'Q', position: Q, label: 'Q (−1, 2, −2)', color: '#ff8ad4' }],
      formula: 'Q = (−1, 2, −2)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.1.07',
    section: '2.1 Układ R³',
    title: 'Wskaż punkt Q',
    mode: 'goal',
    narration: say(
      'Liczby mogą być na minusie. Wskaż Q = (−1, 2, −2).',
      'Współrzędne mogą być ujemne. Wskaż punkt Q = (−1, 2, −2).',
      'Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q = (−1, 2, −2) leży po ujemnej stronie osi X, po dodatniej Y i po ujemnej Z. Wskaż Q.',
    ),
    wrongText: 'To nie jest Q.',
    scene: s({ points: findQ }),
    goal: { type: 'touch', id: 'Q' },
  },
  {
    id: '2.1.08',
    section: '2.1 Układ R³',
    title: 'Ustaw punkt R',
    mode: 'goal',
    narration: say(
      'Przenieś pionek na pole R = (1, −2, 2).',
      'Przenieś punkt do położenia R = (1, −2, 2).',
      'Przenieś punkt do położenia R = (1, −2, 2).',
    ),
    hint: 'Chwyć ruchomy punkt i dociągnij go do półprzezroczystego celu.',
    scene: s({
      points: [
        { id: 'R-target', position: R, label: 'R (1,−2,2)', ghost: true, color: '#5dff8a' },
        { id: 'R-handle', position: [0, 1, 1], label: 'punkt', color: '#ffd166' },
      ],
      formula: 'R = (1, −2, 2)',
    }),
    goal: { type: 'place', objectId: 'R-handle', position: R, tolerance: 0.45 },
  },
  {
    id: '2.1.09',
    section: '2.1 Układ R³',
    title: 'Podsumowanie R³',
    mode: 'explore',
    narration: say(
      'W pokoju każdy punkt ma trzy liczby. Prawa dłoń pokazuje, w którą stronę sterczy plus Z.',
      'W R³ każdy punkt jest trójką liczb (x, y, z). Układ jest prawoskrętny: palce od X do Y, kciuk pokazuje plus Z.',
      'W R³ każdy punkt jest opisany uporządkowaną trójką liczb. Zmiana jednej współrzędnej przesuwa punkt wyłącznie wzdłuż odpowiadającej jej osi. Skrętność układu jest kluczowa: w matematyce i fizyce obowiązuje układ prawoskrętny. Różnica względem układów lewoskrętnych ujawni się później przy znaku iloczynu wektorowego i mieszanego.',
    ),
    scene: s({
      points: [
        { id: 'P', position: P, label: 'P', color: '#ff5a5a' },
        { id: 'Q', position: Q, label: 'Q', color: '#5dff8a' },
        { id: 'R', position: R, label: 'R', color: '#5aa7ff' },
      ],
      rightHand: true,
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '2.2.01',
    section: '2.2 Typy wektorów',
    title: 'Sześć stopni swobody',
    mode: 'goal',
    narration: say(
      'Ta strzałka może latać i kręcić się. Przenieś ją we wskazane miejsce.',
      'Zaczynamy od wektora, który może się dowolnie obracać i przemieszczać. Umieść go we wskazanym miejscu.',
      'Dowolny obiekt w przestrzeni ma 6 stopni swobody, czyli może się poruszać góra/dół, lewo/prawo, przód/tył oraz obracać wokół każdej z trzech osi. Zaczynamy od wektora, który może się dowolnie obracać i przemieszczać. Umieść wektor we wskazanym miejscu.',
    ),
    hint: 'Chwyć strzałkę i przenieś jej ogon do świecącego celu.',
    scene: s({
      vectors: [v('full', V, { color: '#ffd166', label: 'obiekt', constraint: 'full', from: [2, -1, -1] })],
      snaps: [{ id: 'full-zone', position: [-2, 1, 1], forObject: 'full', anchor: 'tail', radius: 0.5 }],
    }),
    goal: { type: 'snap', objectId: 'full', zoneId: 'full-zone' },
  },
  {
    id: '2.2.02',
    section: '2.2 Typy wektorów',
    title: 'Ustalenie kierunku',
    mode: 'goal',
    narration: say(
      'Tę samą strzałkę wolno przenieść w inne miejsce pokoju. Długość i strona zostają. Przesuń ją.',
      'Wektor swobodny wolno przesunąć w inne miejsce. Długość, kierunek i zwrot zostają bez zmian.',
      'Nakładamy pierwsze ograniczenie: ustalamy stały kierunek i zwrot wektora w przestrzeni. Od tej chwili strzałka nie może się już obracać; może się tylko przesuwać równolegle. Umieść wektor we wskazanym miejscu.',
    ),
    scene: s({
      vectors: [v('free', V, { color: '#66f0ff', label: 'v', constraint: 'free', from: [-2, 0, 1] })],
      snaps: [{ id: 'free-zone', position: [1.5, -1.5, -1], forObject: 'free', anchor: 'tail', radius: 0.5 }],
      formula: 'v = (1, 2, 2)  — kierunek zamrożony',
    }),
    goal: { type: 'snap', objectId: 'free', zoneId: 'free-zone' },
  },
  {
    id: '2.2.03',
    section: '2.2 Typy wektorów',
    title: 'Wektor swobodny i biwektor',
    mode: 'goal',
    narration: say(
      'Przy strzałce widać kartkę w poprzek. Pole kartki to długość strzałki. Dotknij kartki.',
      'Po ustaleniu kierunku powstał wektor swobodny. Towarzyszy mu płaszczyzna prostopadła do wektora, o polu równym jego długości. Dotknij tej płaszczyzny.',
      'Po ustaleniu kierunku powstał wektor swobodny. Towarzyszy mu płaszczyzna nazywana biwektorem. Jest ona zorientowana prostopadle do wektora, a jej powierzchnia równa jest jego długości. Aby przejść dalej, dotknij biwektora.',
    ),
    scene: s({
      vectors: [v('free', V, { color: '#66f0ff', label: 'v', bivector: true })],
      formula: 'pole biwektora = |v| = 3',
    }),
    goal: { type: 'touch', id: 'bivector-free' },
  },
  {
    id: '2.2.04',
    section: '2.2 Typy wektorów',
    title: 'Przenoszenie wektora swobodnego',
    mode: 'goal',
    narration: say(
      'Przenieś strzałkę. Kartka jedzie razem z nią, ale nie kręci się. Dociągnij do celu.',
      'Poruszaj wektorem. Płaszczyzna jedzie razem z nim; kierunek zostaje. Przenieś wektor do zaznaczonego miejsca.',
      'Poruszaj wektorem w przestrzeni. Razem z nim podróżuje biwektor. Zwróć uwagę, że ich orientacje pozostają stałe; zmienia się tylko położenie. To właśnie te 3 stopnie swobody, które wektorowi jeszcze zostały po nałożeniu pierwszego więzu. Przenieś cały wektor do zaznaczonego miejsca.',
    ),
    scene: s({
      vectors: [
        v('free', V, {
          color: '#66f0ff',
          label: 'v',
          constraint: 'free',
          bivector: true,
          from: [0.2, 0.2, 0.2],
        }),
      ],
      snaps: [{ id: 'carry-zone', position: [-2, -1, 1], forObject: 'free', anchor: 'tail', radius: 0.5 }],
    }),
    goal: { type: 'snap', objectId: 'free', zoneId: 'carry-zone' },
  },
  {
    id: '2.2.05',
    section: '2.2 Typy wektorów',
    title: 'Współrzędne wektora',
    mode: 'explore',
    narration: say(
      'Składowe to koniec minus start. Dla v = (1, 2, 2) długość wychodzi 3.',
      'Składowe wektora to różnica współrzędnych końca i początku. Długość liczymy ze wzoru |v| = √(vx² + vy² + vz²). Dla v = (1, 2, 2) wychodzi 3.',
      'Współrzędne wektora otrzymujemy, odejmując współrzędne początku od współrzędnych końca. Dla A=(−1,0,0) i B=(0,2,2) otrzymujemy v=(1,2,2). Te trzy liczby nie zależą od tego, gdzie wektor jest zaczepiony — opisują jego orientację w przestrzeni.',
    ),
    scene: s({
      points: [
        { id: 'A', position: [-1, 0, 0], label: 'A', color: '#ffd166' },
        { id: 'Bpt', position: [0, 2, 2], label: 'B', color: '#ffd166' },
      ],
      vectors: [
        { id: 'vAB', from: [-1, 0, 0], to: [0, 2, 2], color: '#66f0ff', label: 'v' },
        { id: 'cx', from: [-1, 0, 0], to: [0, 0, 0], color: '#ff5a5a', label: '1', opacity: 0.8 },
        { id: 'cy', from: [0, 0, 0], to: [0, 2, 0], color: '#5dff8a', label: '2', opacity: 0.8 },
        { id: 'cz', from: [0, 2, 0], to: [0, 2, 2], color: '#5aa7ff', label: '2', opacity: 0.8 },
      ],
      formula: 'v = B − A = (1, 2, 2)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.2.06',
    section: '2.2 Typy wektorów',
    title: 'Trzy składowe',
    mode: 'goal',
    narration: say(
      'Dotknij kolejno trzech klocków strzałki: w bok, w górę i w głąb.',
      'Dotknij kolejno składowej X, składowej Y i składowej Z wektora v.',
      'Dotknij kolejno składowej X, składowej Y i składowej Z wektora v.',
    ),
    scene: s({
      vectors: [
        v('v', V, { color: '#ffd166', label: 'v', opacity: 0.45 }),
        v('comp-x', [1, 0, 0], { color: '#ff5a5a', label: 'vₓ' }),
        { id: 'comp-y', from: [1, 0, 0], to: [1, 2, 0], color: '#5dff8a', label: 'vᵧ' },
        { id: 'comp-z', from: [1, 2, 0], to: V, color: '#5aa7ff', label: 'v_z' },
      ],
    }),
    goal: { type: 'touch-all', ids: ['comp-x', 'comp-y', 'comp-z'] },
  },
  {
    id: '2.2.07',
    section: '2.2 Typy wektorów',
    title: 'Długość wektora',
    mode: 'explore',
    narration: say(
      'Dla v = (1, 2, 2) długość wychodzi 3 — trzy liczby pod pierwiastkiem.',
      'Długość liczymy ze wzoru |v| = √(vx² + vy² + vz²). Dla v = (1, 2, 2) wychodzi 3.',
      'Długość wektora v=(1,2,2) obliczamy z twierdzenia Pitagorasa w przestrzeni: |v| = √(1²+2²+2²) = √9 = 3.',
    ),
    scene: s({
      vectors: [v('v', V, { color: '#66f0ff', label: 'v' })],
      formula: '|v| = √(1²+2²+2²) = 3',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.2.08',
    section: '2.2 Typy wektorów',
    title: 'Linia działania',
    mode: 'goal',
    narration: say(
      'Różowa linia to tor strzałki. Przenieś strzałkę razem z torem, potem dotknij linii.',
      'Linia działania to prosta, na której leży wektor. Przenieś wektor razem z linią, a następnie dotknij linii.',
      'Linia działania to prosta, na której leży wektor. Każde przesunięcie wektora swobodnego oznacza w przestrzeni inną prostą. Chwyć trzon i swobodnie przenieś wektor razem z jego linią działania, a następnie dotknij linii. Wektor ślizgowy będzie mógł poruszać się tylko po tej prostej.',
    ),
    hint: 'Przesuń wektor, potem dotknij różowej prostej.',
    scene: s({
      vectors: [
        v('free', V, {
          color: '#ff4dcd',
          label: 'v',
          constraint: 'free',
          lineOfAction: true,
          from: [0.5, 0.2, 0.2],
        }),
      ],
    }),
    goal: { type: 'touch', id: 'line-free' },
  },
  {
    id: '2.2.09',
    section: '2.2 Typy wektorów',
    title: 'Wektor ślizgowy',
    mode: 'goal',
    narration: say(
      'Teraz strzałka ślizga się tylko po linii. Przesuń ją wzdłuż toru.',
      'Nakładamy kolejne ograniczenie: ustalona linia działania. Zostaje jeden stopień swobody — ruch wzdłuż prostej. To wektor ślizgowy. Przesuń go wzdłuż linii.',
      'Nakładamy kolejne ograniczenie ruchu wektora — ustalamy konkretną linię działania. Z trzech stopni swobody, które miał wektor swobodny, zabieramy możliwość zejścia z tej prostej. Zostaje tylko jeden stopień swobody — ruch wzdłuż linii działania. W ten sposób powstał wektor ślizgowy. Przesuń go wzdłuż prostej i upuść w dowolnym miejscu.',
    ),
    scene: s({
      vectors: [
        v('sliding', V, {
          color: '#ff4dcd',
          label: 'ślizgowy',
          constraint: 'line',
          lineOfAction: true,
        }),
      ],
      snaps: [{ id: 'slide-3d', position: [-1, -2, -2], forObject: 'sliding', anchor: 'tail', radius: 0.55 }],
      formula: '1 stopień swobody',
    }),
    goal: { type: 'snap', objectId: 'sliding', zoneId: 'slide-3d' },
  },
  {
    id: '2.2.10',
    section: '2.2 Typy wektorów',
    title: 'Wektor zaczepiony',
    mode: 'goal',
    narration: say(
      'Strzałka z A do B jest przyklejona do startu. Umieść jej początek w punkcie A.',
      'Wektor zaczepiony ma ustalony początek. Umieść jego początek w punkcie A.',
      'Ostatnie ograniczenie, jakie możemy nałożyć na wektor, to ustalenie konkretnego punktu zaczepienia. Odbieramy mu pozostały stopień swobody: nie wolno już nawet ślizgać się po prostej. Powstał wektor zaczepiony. Umieść jego początek w punkcie A.',
    ),
    scene: s({
      points: [{ id: 'A', position: [-1, 0, 0], label: 'A', color: '#ffd166' }],
      vectors: [
        {
          id: 'hooked',
          from: [-2, -2, -2],
          to: [-1, 0, 0],
          color: '#ffd166',
          label: 'zaczepiony',
          constraint: 'line',
          lineOfAction: true,
        },
      ],
      snaps: [{ id: 'hook-A', position: [-1, 0, 0], forObject: 'hooked', anchor: 'tail', radius: 0.65 }],
    }),
    goal: { type: 'snap', objectId: 'hooked', zoneId: 'hook-A' },
  },
  {
    id: '2.2.11',
    section: '2.2 Typy wektorów',
    title: 'Zaczepienie w O',
    mode: 'explore',
    narration: say(
      'Dwa kroki są równe, gdy robią to samo — nieważne skąd. Dla wygody często startujemy z O.',
      'Dwa wektory swobodne są równe, gdy mają tę samą długość, kierunek i zwrot. Miejsce zaczepienia nie ma znaczenia. Dla wygody często zaczepiamy wektor w O.',
      'W praktyce często przyjmujemy wygodną umowę: dla wektorów zaczepionych jako punkt zaczepienia wybieramy początek układu współrzędnych O. Dzięki temu składowe wektora pokrywają się ze współrzędnymi punktu końcowego, zapis jest prostszy, a rysunek czytelniejszy. Pamiętajcie: to umowa o wygodzie, a nie zmiana definicji.',
    ),
    scene: s({
      vectors: [v('hooked', V, { color: '#ffd166', label: 'v w O' })],
      formula: 'umowa: początek w O',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.2.12',
    section: '2.2 Typy wektorów',
    title: 'Porównanie typów',
    mode: 'explore',
    narration: say(
      'Trzy rodzaje strzałek: przyklejona do startu, ślizgająca się po linii i wolna do przenoszenia. Długość może być ta sama — różni się, co wolno z nimi zrobić.',
      'Rodzaje wektorów różnią się więzami. Swobodny: wolno przenosić równolegle. Ślizgowy: tylko po linii. Zaczepiony: ustalony początek. Współrzędne mogą być te same.',
      'Rodzaje wektorów różnią się tym, ile ruchu im zostawiamy. Wektor swobodny: ustalone są długość i zwrot; wolno go przenosić wyłącznie równolegle. Wektor ślizgowy: ustalona jest linia działania. Wektor zaczepiony: ustalony jest punkt zaczepienia. Współrzędne i długość mogą być u wszystkich trzech takie same. Różnica leży wyłącznie w więzach: co wolno z wektorem zrobić.',
    ),
    scene: s({
      vectors: [
        v('hooked', V, { color: '#ffd166', label: 'zaczepiony' }),
        {
          id: 'sliding',
          from: [-2.5, 0, 0],
          to: [-1.5, 2, 2],
          color: '#ff4dcd',
          label: 'ślizgowy',
          lineOfAction: true,
        },
        {
          id: 'free',
          from: [1.5, -1.5, 0],
          to: [2.5, 0.5, 2],
          color: '#66f0ff',
          label: 'swobodny',
          bivector: true,
        },
      ],
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '2.3.04',
    section: '2.3 Działania',
    title: 'Dodawanie i odejmowanie',
    mode: 'explore',
    narration: say(
      'Teraz dołożymy drugą strzałkę na koniec pierwszej.',
      'Mając te podstawy, przechodzimy do dodawania i odejmowania wektorów.',
      'Mając te podstawy, możemy przejść do podstawowych operacji na wektorach: dodawania i odejmowania.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        v('b', B, { color: '#66f0ff', label: 'b' }),
      ],
      formula: 'a = (2,1,1),  b = (−1,2,1)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.3.05',
    section: '2.3 Działania',
    title: 'Dodawanie — wykonanie',
    mode: 'goal',
    narration: say(
      'Dołóż b na koniec a. Osie dodajesz osobno. Wynik: (1, 3, 2). Kolejność nie szkodzi. Przesuń początek b na koniec a.',
      'Sumę liczymy składowymi, każdą oś osobno. W metodzie trójkąta kładziemy początek b na końcu a. Wynik to a + b = (1, 3, 2). Kolejność dodawania nie zmienia sumy. Przesuń początek b na koniec a.',
      'Zaczynamy od wektorów a=(2,1,1) oraz b=(−1,2,1). Podobnie jak w układzie dwuwymiarowym, żeby dodać je do siebie, sumujemy osobno ich współrzędne w kierunku każdej z osi. Zobacz jak to wygląda w przestrzeni. Przesuń wektor b, tak żeby jego początek znalazł się na końcu wektora a.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        v('b', B, { color: '#66f0ff', label: 'b', constraint: 'free' }),
      ],
      snaps: [{ id: 'b-on-a', position: A, forObject: 'b', anchor: 'tail', radius: 0.75 }],
    }),
    goal: { type: 'snap', objectId: 'b', zoneId: 'b-on-a' },
  },
  {
    id: '2.3.06',
    section: '2.3 Działania',
    title: 'Wynik dodawania',
    mode: 'explore',
    narration: say(
      'Wynik prowadzi od startu pierwszej strzałki do końca drugiej. Tu (1, 3, 2). Kolejność nie szkodzi.',
      'Wektor wynikowy a+b prowadzi od początku a do końca przesuniętego b. Otrzymujemy a+b = (1, 3, 2). Dodawanie jest przemienne.',
      'Wektor wynikowy a+b prowadzi od początku wektora a do końca przesuniętego wektora b. Otrzymujemy a+b=(2−1,1+2,1+1)=(1,3,2). Zauważ, że to działanie jest przemienne.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        { id: 'b', from: A, to: SUM, color: '#66f0ff', label: 'b' },
        v('sum', SUM, { color: '#5dff8a', label: 'a+b' }),
      ],
      formula: 'a + b = (1, 3, 2)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.3.07',
    section: '2.3 Działania',
    title: 'Odejmowanie — wykonanie',
    mode: 'goal',
    narration: say(
      'Odwróć b i dołóż. Wynik: (3, −1, 0). Zamiana kolejności odwraca wynik. Przesuń −b na koniec a.',
      'Różnica to suma z wektorem przeciwnym: a − b = a + (−b). Dostajemy a − b = (3, −1, 0). Odejmowanie czuje kolejność. Przesuń −b na koniec a.',
      'Wróćmy do wektorów a=(2,1,1) oraz b=(−1,2,1). Żeby odjąć wektor b od wektora a, musimy dodać do niego wektor przeciwny −b. Przesuń wektor −b tak, żeby jego początek znalazł się na końcu wektora a.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        v('neg-b', NEG_B, { color: '#ff6b6b', label: '−b', constraint: 'free' }),
      ],
      snaps: [{ id: 'negb-on-a', position: A, forObject: 'neg-b', anchor: 'tail', radius: 0.75 }],
    }),
    goal: { type: 'snap', objectId: 'neg-b', zoneId: 'negb-on-a' },
  },
  {
    id: '2.3.08',
    section: '2.3 Działania',
    title: 'Wynik odejmowania',
    mode: 'explore',
    narration: say(
      'Wynik odejmowania: (3, −1, 0). Zamiana kolejności odwraca strzałkę.',
      'Wektor a−b prowadzi od początku a do końca przesuniętego −b. Otrzymujemy a−b = (3, −1, 0). Odejmowanie czuje kolejność.',
      'Wektor wynikowy a−b prowadzi od początku wektora a do końca przesuniętego wektora przeciwnego −b. Otrzymujemy a−b=(2+1,1−2,1−1)=(3,−1,0). Odejmowanie wektorów nie jest przemienne. Zmieniając ich kolejność, otrzymujemy przeciwny zwrot wektora wynikowego.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        { id: 'neg-b', from: A, to: DIFF, color: '#ff6b6b', label: '−b' },
        v('diff', DIFF, { color: '#5dff8a', label: 'a−b' }),
        v('other', [-3, 1, 0], { color: '#9aa7c2', label: 'b−a', opacity: 0.7 }),
      ],
      formula: 'a − b = (3, −1, 0)  ≠  b − a',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.4.01',
    section: '2.4 Wersory osi',
    title: 'Czym jest wersor osi',
    mode: 'explore',
    narration: say(
      'Trzy klocki długości 1: czerwony i, zielony j, niebieski k.',
      'Wersor osi ma długość jeden i dodatni zwrot osi. Oznaczamy je î, ĵ i k̂.',
      'Wersor to wektor o długości dokładnie 1 zwrócony w dodatnim kierunku osi. Wersory dodatnich osi układu współrzędnych oznaczamy i, j i k. Można o nich myśleć jak o trzech małych, kolorowych strzałkach: każda skierowana w inną stronę i mająca swój kolor (i – czerwony, j – zielony, k – niebieski). Są one jak cegiełki — podstawowe elementy, z których zbudujemy dowolny wektor w przestrzeni.',
    ),
    scene: s({
      vectors: [
        v('i', [1, 0, 0], { color: '#ff5a5a', label: 'i' }),
        v('j', [0, 1, 0], { color: '#5dff8a', label: 'j' }),
        v('k', [0, 0, 1], { color: '#5aa7ff', label: 'k' }),
      ],
      formula: '|i| = |j| = |k| = 1',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.4.02',
    section: '2.4 Wersory osi',
    title: 'Wersor i',
    mode: 'goal',
    narration: say(
      'Dotknij czerwonego klocka — to i, krok długości 1 w prawo.',
      'Dotknij wersora î. Ma długość jeden i dodatni zwrot osi X.',
      'Dotknij czerwonej cegiełki – wersora i = (1, 0, 0). Wskazuje on dodatni kierunek osi X i ma długość 1.',
    ),
    scene: s({
      vectors: [
        v('i', [1, 0, 0], { color: '#ff5a5a', label: 'i' }),
        v('j', [0, 1, 0], { color: '#5dff8a', label: 'j', opacity: 0.35 }),
        v('k', [0, 0, 1], { color: '#5aa7ff', label: 'k', opacity: 0.35 }),
      ],
    }),
    goal: { type: 'touch', id: 'i' },
  },
  {
    id: '2.4.03',
    section: '2.4 Wersory osi',
    title: 'Wersor j',
    mode: 'goal',
    narration: say(
      'Dotknij zielonego klocka — to j, krok długości 1 w górę.',
      'Dotknij wersora ĵ. Ma długość jeden i dodatni zwrot osi Y.',
      'Dotknij zielonej cegiełki – wersora j = (0, 1, 0). Wskazuje on dodatni kierunek osi Y i ma długość 1.',
    ),
    scene: s({
      vectors: [
        v('i', [1, 0, 0], { color: '#ff5a5a', label: 'i', opacity: 0.35 }),
        v('j', [0, 1, 0], { color: '#5dff8a', label: 'j' }),
        v('k', [0, 0, 1], { color: '#5aa7ff', label: 'k', opacity: 0.35 }),
      ],
    }),
    goal: { type: 'touch', id: 'j' },
  },
  {
    id: '2.4.04',
    section: '2.4 Wersory osi',
    title: 'Wersor k',
    mode: 'goal',
    narration: say(
      'Dotknij niebieskiego klocka — to k, krok długości 1 w głąb.',
      'Dotknij wersora k̂. Ma długość jeden i dodatni zwrot osi Z.',
      'Dotknij niebieskiej cegiełki – wersora k = (0, 0, 1). Wskazuje on dodatni kierunek osi Z i ma długość 1.',
    ),
    scene: s({
      vectors: [
        v('i', [1, 0, 0], { color: '#ff5a5a', label: 'i', opacity: 0.35 }),
        v('j', [0, 1, 0], { color: '#5dff8a', label: 'j', opacity: 0.35 }),
        v('k', [0, 0, 1], { color: '#5aa7ff', label: 'k' }),
      ],
    }),
    goal: { type: 'touch', id: 'k' },
  },
  {
    id: '2.4.05',
    section: '2.4 Wersory osi',
    title: 'Przypisz etykiety i, j, k',
    mode: 'goal',
    narration: say(
      'Przypisz klocki do osi: czerwony i, zielony j, niebieski k.',
      'Przypisz oznaczenia î, ĵ i k̂ do właściwych osi. Każdy kolorowy wersor musi trafić na swoją oś.',
      'Przypisz oznaczenia i, j i k do właściwych osi. Każdy kolorowy wersor musi trafić na swoją oś.',
    ),
    hint: 'Dotknij kolejno: czerwonego i, zielonego j, niebieskiego k.',
    scene: s({
      vectors: [
        v('i', [1, 0, 0], { color: '#ff5a5a', label: '?' }),
        v('j', [0, 1, 0], { color: '#5dff8a', label: '?' }),
        v('k', [0, 0, 1], { color: '#5aa7ff', label: '?' }),
      ],
    }),
    goal: { type: 'touch-all', ids: ['i', 'j', 'k'] },
  },
  {
    id: '2.4.06',
    section: '2.4 Wersory osi',
    title: 'Budowa z klocków-wersorów',
    mode: 'explore',
    narration: say(
      'Złóż z klocków a = (2, 1, 3): dwa czerwone, jeden zielony, trzy niebieskie.',
      'Złóż wektor a = (2, 1, 3) z klocków 2î, ĵ oraz 3k̂. Ten sam wektor: a = (2, 1, 3) oraz a = 2î + ĵ + 3k̂.',
      'Zbudujemy wektor a = (2, 1, 3) z wersorów-cegiełek. Najpierw pojawia się 2·i – dwa czerwone wersory ułożone wzdłuż osi X. Potem dokładamy 1·j – jeden zielony wersor w kierunku Y. Na końcu 3·k – trzy niebieskie wersory wzdłuż Z. Wersory układają się jeden za drugim jak cegiełki budujące wektor. Gdy wszystkie będą na miejscu, powstaje wektor wynikowy a.',
    ),
    scene: s({
      bricks: { i: 2, j: 1, k: 3 },
      formula: 'a = 2i + j + 3k',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.4.07',
    section: '2.4 Wersory osi',
    title: 'Rozkład na wersory',
    mode: 'explore',
    narration: say(
      'Ten sam wektor: trzy liczby (2, 1, 3) albo klocki — dwa czerwone, jeden zielony, trzy niebieskie.',
      'Ten sam wektor: a = (2, 1, 3) oraz a = 2î + ĵ + 3k̂. Pierwszy zapis mówi ile w każdym kierunku, drugi — z jakich klocków.',
      'Każdy wektor w R³ można zapisać na dwa równoważne sposoby: przez trzy składowe a = (2, 1, 3) oraz jako kombinację liniową wersorów a = 2i + 1j + 3k. Pierwszy zapis mówi „ile w każdym kierunku”, drugi pokazuje, z jakich cegiełek-wersorów wektor jest zbudowany. Oba opisy niosą dokładnie tę samą informację.',
    ),
    scene: s({
      bricks: { i: 2, j: 1, k: 3, merge: true },
      vectors: [v('a', BUILD, { color: '#ffd166', label: 'a' })],
      formula: 'a = (2, 1, 3) = 2i + j + 3k',
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '2.5.01',
    section: '2.5 Suma w R³',
    title: 'Dodawanie współczynników',
    mode: 'explore',
    narration: say(
      'Dodawanie w pokoju to dokładanie klocków tego samego koloru. Czerwone do czerwonych, zielone do zielonych, niebieskie do niebieskich.',
      'W R³ dodajemy osobno współrzędne. Geometrycznie składamy przemieszczenia. Każdy wektor to kombinacja wersorów osi.',
      'W R³ dodawanie przebiega przez dodanie odpowiadających sobie współrzędnych. Ponieważ każdy wektor jest kombinacją liniową wersorów (a = aₓ i + aᵧ j + a_z k), dodawanie wektorów to po prostu dodawanie współczynników przy tych samych wersorach. Geometrycznie składamy przemieszczenia w przestrzeni.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        v('b', B, { color: '#66f0ff', label: 'b' }),
      ],
      formula: 'a + b = (aₓ+bₓ)i + (aᵧ+bᵧ)j + (a_z+b_z)k',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.5.02',
    section: '2.5 Suma w R³',
    title: 'Metoda trójkąta',
    mode: 'goal',
    narration: say(
      'Dołóż drugą strzałkę na koniec pierwszej. Powstaje jeden duży krok. Przesuń początek b na koniec a.',
      'W metodzie trójkąta kładziemy początek jednego wektora na końcu drugiego. Przesuń początek b na koniec a.',
      'Aby dodać wektory metodą trójkąta, przesuwamy początek jednego wektora na koniec drugiego. Powstaje łańcuch przemieszczeń. Wektor wynikowy prowadzi od początku pierwszego do końca drugiego. Przesuń początek wektora b na koniec wektora a.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        v('b', B, { color: '#66f0ff', label: 'b', constraint: 'free' }),
      ],
      snaps: [{ id: 'tri', position: A, forObject: 'b', anchor: 'tail', radius: 0.75 }],
    }),
    goal: { type: 'snap', objectId: 'b', zoneId: 'tri' },
  },
  {
    id: '2.5.03',
    section: '2.5 Suma w R³',
    title: 'Wynik a + b',
    mode: 'explore',
    narration: say(
      'Suma to jeden duży krok: jeden czerwony, trzy zielone, dwa niebieskie.',
      'Wektor a+b prowadzi od początku a do końca przesuniętego b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a+b=(1,3,2). Dodałeś klocki osobno.',
      'Wektor a+b prowadzi od początku a do końca przesuniętego b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a+b=(1,3,2), czyli 1·i + 3·j + 2·k. Zauważ, że dodaliśmy osobno klocki czerwone, zielone i niebieskie. To to samo dodawanie, które widzieliśmy wcześniej jako przekątną równoległoboku.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        { id: 'b', from: A, to: SUM, color: '#66f0ff', label: 'b' },
        v('sum', SUM, { color: '#5dff8a', label: 'a+b' }),
      ],
      bricks: { i: 1, j: 3, k: 2, merge: true },
      formula: 'a + b = 1 i + 3 j + 2 k',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.5.04',
    section: '2.5 Suma w R³',
    title: 'Dodanie wektora przeciwnego',
    mode: 'goal',
    narration: say(
      'Krok wstecz ma klocki z minusem. Przenieś początek −b na koniec b.',
      'Wektor przeciwny −b ma przeciwne współczynniki. Przenieś początek −b na koniec b.',
      'Wektor przeciwny −b ma przeciwne wartości współczynników przy wersorach. Przenieś początek −b na koniec b.',
    ),
    scene: s({
      vectors: [
        v('b', B, { color: '#66f0ff', label: 'b' }),
        v('neg-b', NEG_B, { color: '#ff6b6b', label: '−b', constraint: 'free' }),
      ],
      snaps: [{ id: 'opp', position: B, forObject: 'neg-b', anchor: 'tail', radius: 0.75 }],
    }),
    goal: { type: 'snap', objectId: 'neg-b', zoneId: 'opp' },
  },
  {
    id: '2.5.05',
    section: '2.5 Suma w R³',
    title: 'Wektor zerowy jako suma',
    mode: 'explore',
    narration: say(
      'Krok w przód i taki sam wstecz — wracasz na start. To wektor zerowy.',
      'Suma wektora i wektora przeciwnego to wektor zerowy: b + (−b) = 0.',
      'Kombinacja liniowa wersorów wektora oraz wektora do niego przeciwnego sumuje się do zera.',
    ),
    scene: s({
      vectors: [
        v('b', B, { color: '#66f0ff', label: 'b' }),
        { id: 'neg-b', from: B, to: O, color: '#ff6b6b', label: '−b' },
      ],
      formula: 'b + (−b) = 0',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.5.06',
    section: '2.5 Suma w R³',
    title: 'Odejmowanie',
    mode: 'goal',
    narration: say(
      'Żeby odjąć, odwróć drugi krok i dołóż. Przenieś −b na koniec a.',
      'Odejmowanie to suma z wektorem przeciwnym. Przenieś początek −b na koniec a.',
      'Podobnie odejmowanie jest złożeniem wersorów wektora a od przeciwieństwa b. Przenieś początek wektora przeciwnego −b na koniec wektora a.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        v('neg-b', NEG_B, { color: '#ff6b6b', label: '−b', constraint: 'free' }),
      ],
      snaps: [{ id: 'sub', position: A, forObject: 'neg-b', anchor: 'tail', radius: 0.75 }],
    }),
    goal: { type: 'snap', objectId: 'neg-b', zoneId: 'sub' },
  },
  {
    id: '2.5.07',
    section: '2.5 Suma w R³',
    title: 'Wynik a − b',
    mode: 'explore',
    narration: say(
      'Wynik: trzy czerwone i jeden zielony wstecz. Zamiana kolejności odwraca strzałkę.',
      'Wektor a−b prowadzi od początku a do końca przesuniętego −b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a−b=(3,−1,0).',
      'Wektor a−b prowadzi od początku a do końca przesuniętego wektora przeciwnego −b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a−b=(3,−1,0), czyli 3·i − j. Współczynniki przy tych samych wektorach odejmujemy osobno.',
    ),
    scene: s({
      vectors: [
        v('a', A, { color: '#ffd166', label: 'a' }),
        { id: 'neg-b', from: A, to: DIFF, color: '#ff6b6b', label: '−b' },
        v('diff', DIFF, { color: '#5dff8a', label: 'a−b' }),
      ],
      formula: 'a − b = 3i − j',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.5.08',
    section: '2.5 Suma w R³',
    title: 'Łączność dodawania',
    mode: 'explore',
    narration: say(
      'Trzy strzałki można składać w dowolnej kolejności. Wynik ten sam.',
      'Dodawanie wektorów jest łączne: (a+b)+c = a+(b+c). Kolejność dodawania nie zmienia sumy.',
      'Dodawanie wektorów jest łączne, czyli kolejność ich dodawania nie wpływa na wynik. (a+b)+c = a+(b+c) = (a+c)+b.',
    ),
    scene: s({
      vectors: [
        v('a', [2, 0, 0], { color: '#ff5a5a', label: 'a' }),
        { id: 'b', from: [2, 0, 0], to: [2, 2, 0], color: '#5dff8a', label: 'b' },
        { id: 'c', from: [2, 2, 0], to: [2, 2, 2], color: '#5aa7ff', label: 'c' },
        v('sum', [2, 2, 2], { color: '#ffd166', label: 'a+b+c' }),
      ],
      formula: '(a+b)+c = a+(b+c)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.6.01',
    section: '2.6 Wersor wektora',
    title: 'Wersor dowolnego wektora',
    mode: 'explore',
    narration: say(
      'Podziel strzałkę przez jej długość — zostaje sama strona świata, długość 1.',
      'Wersor â ma długość jeden i ten sam zwrot co a: â = a/|a|. Normalizacja zostawia czysty kierunek.',
      'Dla każdego niezerowego wektora możemy wyznaczyć wersor o tym samym kierunku i zwrocie. Wersor to „uniwersalna strzałka” o długości dokładnie 1, skierowana tak samo jak oryginalny wektor. Normalizacja odfiltrowuje długość i pozostawia czystą informację o kierunku i zwrocie.',
    ),
    scene: s({
      vectors: [v('a', NA, { color: '#66f0ff', label: 'a' })],
      formula: 'a = (1, 2, 2),  |a| = 3',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.6.02',
    section: '2.6 Wersor wektora',
    title: 'Długość a',
    mode: 'explore',
    narration: say(
      'Dla a = (1, 2, 2) długość wynosi 3. Przez tę trójkę będziemy dzielić.',
      'Dla a=(1,2,2) długość wynosi |a|=3. Przez tę wartość dzielimy, aby dostać długość 1.',
      'Dla a=(1,2,2) długość wynosi |a|=√(1²+2²+2²)=3. To właśnie przez tę wartość będziemy dzielić, aby otrzymać klocek o długości 1.',
    ),
    scene: s({
      vectors: [v('a', NA, { color: '#66f0ff', label: 'a' })],
      formula: '|a| = 3',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.6.03',
    section: '2.6 Wersor wektora',
    title: 'Normalizacja',
    mode: 'goal',
    narration: say(
      'Skróć strzałkę do długości 1. Suwak mówi, ile razy jedna jest drugą.',
      'Pomnóż a przez 1/|a| = 1/3, aby długość stała się 1. Skróć a do długości 1.',
      'Pomnóż wektor a przez 1/|a| = 1/3, aby jego długość stała się równa 1. Współrzędne nowego wektora to składowe a podzielone przez długość. Skróć a do długości 1.',
    ),
    hint: 'Chwyć grot i skróć strzałkę do długości 1 (λ = 1/3).',
    scene: s({
      vectors: [
        v('original-a', NA, { color: '#9aa7c2', label: 'a', dashed: true }),
        v('scaled-a', NA, { color: '#66f0ff', label: 'λa', constraint: 'scale', grabAnchor: 'tip' }),
      ],
      snaps: [
        {
          id: 'unit-tip',
          position: [1 / 3, 2 / 3, 2 / 3],
          forObject: 'scaled-a',
          anchor: 'tip',
          radius: 0.28,
        },
      ],
      lambdaControl: true,
      formula: 'â = a / |a|',
    }),
    goal: { type: 'lambda', value: 1 / 3, tolerance: 0.08 },
  },
  {
    id: '2.6.04',
    section: '2.6 Wersor wektora',
    title: 'Wynik normalizacji',
    mode: 'explore',
    narration: say(
      'Zostaje sama strona świata: (⅓, ⅔, ⅔). Długość 1.',
      'Otrzymujemy â = a/|a| = (1/3, 2/3, 2/3). Ten sam zwrot co a, długość 1.',
      'Otrzymujemy â = a/|a| = (1/3, 2/3, 2/3). Wektor â ma ten sam kierunek i zwrot co a, ale długość 1. Możemy go zapisać na dwa równoważne sposoby: przez składowe oraz jako kombinację wersorów osi. To uniwersalny klocek w kierunku wektora a.',
    ),
    scene: s({
      vectors: [
        v('a', NA, { color: '#9aa7c2', label: 'a', opacity: 0.45 }),
        v('ahat', [1 / 3, 2 / 3, 2 / 3], { color: '#ffd166', label: 'â' }),
      ],
      formula: 'â = (1/3)i + (2/3)j + (2/3)k',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.6.05',
    section: '2.6 Wersor wektora',
    title: 'Wyjątek: zero',
    mode: 'explore',
    narration: say(
      'Kropki nie da się podzielić — nie ma strony świata. Wektora zerowego nie skracamy do 1.',
      'Wektora zerowego nie można znormalizować: |0| = 0, a dzielić przez zero nie wolno.',
      'Wektora zerowego nie można znormalizować, ponieważ jego długość wynosi 0. Dzielenie przez zero nie ma sensu – wektor zerowy nie wyznacza żadnego kierunku.',
    ),
    scene: s({
      formula: '0 / |0|  —  niedozwolone',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '2.6.06',
    section: '2.6 Wersor wektora',
    title: 'Koniec Modułu 2',
    mode: 'explore',
    narration: say(
      'Umiesz już chodzić po pokoju, składać klocki i skracać strzałkę do 1. Dalej: ile dwie strzałki idą w tę samą stronę.',
      'Potrafisz opisywać punkty i wektory w R³, rozróżniać typy, składać wersory i normalizować. Fundament pod iloczyn skalarny.',
      'Potrafisz opisywać punkty i wektory w R³, rozróżniać typy wektorów (zaczepiony, ślizgowy, swobodny), posługiwać się wersorami osi, dodawać wektory jako składanie współczynników przy wersorach oraz normalizować dowolny niezerowy wektor. Te umiejętności będą fundamentem do analizy iloczynu skalarnego, wektorowego i mieszanego.',
    ),
    scene: s({
      vectors: [
        v('i', [1, 0, 0], { color: '#ff5a5a', label: 'i' }),
        v('j', [0, 1, 0], { color: '#5dff8a', label: 'j' }),
        v('k', [0, 0, 1], { color: '#5aa7ff', label: 'k' }),
        v('a', NA, { color: '#ffd166', label: 'a' }),
      ],
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
]
