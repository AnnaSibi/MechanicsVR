import { say, scene3d, type SceneSpec, type Step, type VectorSpec } from './types'
import type { Vec3 } from '../lib/vec'

const O: Vec3 = [0, 0, 0]
const A: Vec3 = [1, 2, 0]
const B: Vec3 = [0, 1, 2]
const AXB: Vec3 = [4, -2, 1]

function s(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene3d({ axisRange: 5, ...partial })
}

function va(extra: Partial<VectorSpec> = {}): VectorSpec {
  return { id: 'a', from: O, to: A, color: '#ffd166', label: 'a', ...extra }
}

function vb(extra: Partial<VectorSpec> = {}): VectorSpec {
  return { id: 'b', from: O, to: B, color: '#66f0ff', label: 'b', ...extra }
}

const tips: Partial<VectorSpec> = { constraint: 'tip', grabAnchor: 'tip' }

function ab(partial: Partial<SceneSpec> = {}): SceneSpec {
  return s({
    vectors: [va(), vb()],
    parallelogram: { aId: 'a', bId: 'b' },
    crossProduct: true,
    ...partial,
  })
}

export const module4Steps: Step[] = [
  {
    id: '4.1.01',
    section: '4.1 Antysymetria i a∧b',
    title: 'Macierz a⊗b',
    mode: 'explore',
    narration: say(
      'W poprzednim module poznaliśmy macierz iloczynu tensorowego a⊗b. Jej główna przekątna prowadziła nas do iloczynu skalarnego. Teraz przyjrzymy się elementom poza przekątną. Zauważ, że w iloczynie a⊗b kolejność wektorów ma znaczenie. Sprawdźmy więc, co zmieni się, gdy zamienimy a i b miejscami.',
    ),
    scene: s({
      vectors: [va(), vb()],
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'tensor' },
      formula: 'a = (1, 2, 0), b = (0, 1, 2)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.1.02',
    section: '4.1 Antysymetria i a∧b',
    title: 'Część antysymetryczna',
    mode: 'goal',
    narration: say(
      'Po zamianie otrzymujemy b⊗a. Porównajmy oba wyniki. Odejmując b⊗a od a⊗b, usuwamy część wspólną i pozostawiamy tę część, która zależy od kolejności wektorów. Włącz obliczenia i obserwuj ich wykonanie.',
    ),
    hint: 'Włącz przełącznik antysymetrii przy tablicy macierzy.',
    scene: s({
      vectors: [va(), vb()],
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'compare' },
      antisymToggle: true,
    }),
    goal: { type: 'toggle-antisym' },
  },
  {
    id: '4.1.03',
    section: '4.1 Antysymetria i a∧b',
    title: 'Wynik a⊗b − b⊗a',
    mode: 'explore',
    narration: say(
      'Spójrz na nową macierz. Jej przekątna zniknęła, a pozostałe elementy są swoim przeciwnym lustrzanym odbiciem względem przekątnej — to właśnie nazywamy antysymetrią.',
    ),
    scene: s({
      vectors: [va(), vb()],
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'antisym', highlight: 'antisym' },
      formula: 'a⊗b − b⊗a  jest antysymetryczna',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.1.04',
    section: '4.1 Antysymetria i a∧b',
    title: 'Płaszczyzna rozpięta na a i b',
    mode: 'explore',
    narration: say(
      'Ta macierz jest ściśle związana z płaszczyzną rozpiętą przez a i b. W kolejnych krokach omówimy tę relację. O płaszczyźnie mówimy, że jest ona zorientowana, czyli ma swój przód i tył. Jest ona biwektorem — tak jak płaszczyzna „przypięta” do wektora swobodnego, którą omawialiśmy wcześniej.',
    ),
    scene: s({
      vectors: [va(), vb()],
      parallelogram: { aId: 'a', bId: 'b' },
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'antisym', highlight: 'off' },
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.1.05',
    section: '4.1 Antysymetria i a∧b',
    title: 'Biwektor a∧b i strzałka a×b',
    mode: 'explore',
    narration: say(
      'Ten biwektor też ma odpowiadającą mu strzałkę. Stoi ona prostopadle do powierzchni, a jej długość odpowiada polu rozpiętego równoległoboku. W R³ tę strzałkę nazywamy iloczynem wektorowym a i b, a oznaczamy ją a×b.',
    ),
    scene: ab({ formula: 'a∧b  ↔  a×b' }),
    goal: { type: 'continue' },
  },
  {
    id: '4.2.01',
    section: '4.2 Biwektor: pole i dualna strzałka',
    title: 'Pole i długość — pokaz',
    mode: 'explore',
    narration: say(
      'Zobacz, jak zmieniają się strzałka i równoległobok, gdy zmieniamy wzajemne położenie wektorów.',
    ),
    scene: ab({
      vectors: [va(), vb()],
      demoOrbit: true,
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.2.02',
    section: '4.2 Biwektor: pole i dualna strzałka',
    title: 'Pole i długość — manipulacja',
    mode: 'goal',
    narration: say(
      'Porusz końcem wektora a i końcem wektora b. Obserwuj, jak zmienia się równoległobok przez nie rozpięty, powierzchnia biwektora oraz długość strzałki.',
    ),
    hint: 'Chwyć groty a i b — białe kule — i przeciągnij oba.',
    scene: ab({
      vectors: [va(tips), vb(tips)],
    }),
    goal: { type: 'moved-both', ids: ['a', 'b'] },
  },
  {
    id: '4.2.03',
    section: '4.2 Biwektor: pole i dualna strzałka',
    title: 'Duże pole i pole bliskie zeru',
    mode: 'goal',
    narration: say(
      'Ustaw b tak, żeby równoległobok był jak największy, a potem, żeby był jak najmniejszy. Zwróć uwagę, jak silnie płaszczyzna-iloczyn zewnętrzny i strzałka-iloczyn wektorowy są ze sobą związane. Gdy kąt rośnie ku prostemu, pole i długość rosną. Gdy a i b są prawie równoległe, biwektor gaśnie.',
    ),
    hint: 'Najpierw ustaw b prawie prostopadle do a, potem prawie równolegle.',
    scene: ab({
      vectors: [va(tips), vb(tips)],
    }),
    goal: { type: 'area-extrema' },
  },
  {
    id: '4.2.04',
    section: '4.2 Biwektor: pole i dualna strzałka',
    title: 'Orientacja biwektora',
    mode: 'goal',
    narration: say(
      'Zamień kolejność działania a×b na b×a. Zobacz, że wektor zmienia zwrot, czyli płaszczyzna zmienia orientację. Znowu widzimy antysymetryczność: b×a = −(a×b).',
    ),
    hint: 'Włącz przełącznik a×b ↔ b×a.',
    scene: ab({
      vectors: [va(), vb()],
      swapCrossToggle: true,
      formula: 'b×a = −(a×b)',
    }),
    goal: { type: 'swap-cross' },
  },
  {
    id: '4.3.01',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Trzy składowe płaszczyzny',
    mode: 'explore',
    narration: say(
      'Tak jak wektory dzieliliśmy na składowe w kierunkach osi, tak samo możemy podzielić równoległobok. Osie układu wyznaczają trzy płaszczyzny: czerwoną YZ, zieloną XZ i niebieską XY. Na każdą z nich równoległobok rzuca cień — te cienie nazywamy rzutami.',
    ),
    scene: ab({ faceShadows: true }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.02',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Trzy ściany, trzy wyznaczniki',
    mode: 'explore',
    narration: say(
      'Pole każdego z tych cieni opisane jest komórką macierzy antysymetrycznej. Wzór ten wyprowadzić możemy też jako wyznacznik macierzy 2×2 złożonej z odpowiednich składowych wektorów.',
    ),
    scene: ab({
      faceShadows: true,
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'antisym', highlight: 'antisym' },
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.03',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Składowa X z cienia YZ',
    mode: 'explore',
    narration: say(
      'Zaczniemy od ściany YZ. Macierz budujemy ze składowych Y i Z obu wektorów. Obliczamy iloczyny wyrazów na przekątnych i je od siebie odejmujemy — tak liczymy wyznacznik. Jego wartość równa jest zorientowanemu polu powierzchni tego rzutu.',
    ),
    scene: ab({
      faceShadows: true,
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'antisym', highlight: 'yz' },
      formula: '(a×b)ₓ = aᵧb_z − a_zbᵧ = 4',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.04',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Składowa Y z cienia XZ',
    mode: 'explore',
    narration: say(
      'Teraz ściana XZ. Tym razem bierzemy składowe X i Z obu wektorów. Znowu wymnażamy liczby na przekątnych i je odejmujemy. Mamy drugi wyznacznik, czyli zorientowane pole drugiego rzutu.',
    ),
    scene: ab({
      faceShadows: true,
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'antisym', highlight: 'xz' },
      formula: '(a×b)ᵧ = a_zbₓ − aₓb_z = −2',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.05',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Składowa Z z cienia XY',
    mode: 'explore',
    narration: say(
      'Pozostaje ściana XY. Bierzemy składowe X i Y obu wektorów i tworzymy z nich macierz. Tak jak poprzednio liczymy wyznacznik i otrzymujemy zorientowane pole trzeciego rzutu.',
    ),
    scene: ab({
      faceShadows: true,
      matrix: { visible: true, aId: 'a', bId: 'b', mode: 'antisym', highlight: 'xy' },
      formula: '(a×b)_z = aₓbᵧ − aᵧbₓ = 1',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.06',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Trzy strzałki składowe',
    mode: 'explore',
    narration: say(
      'Każdy z rzutów ma odpowiadającą mu prostopadłą strzałkę o długości równej polu powierzchni równoległoboku. W rozpatrywanym przykładzie otrzymujemy trzy strzałki o długościach 4, 2 i 1 i o zwrotach odpowiadających orientacji pól.',
    ),
    scene: s({
      vectors: [
        va(),
        vb(),
        { id: 'comp-x', from: O, to: [4, 0, 0], color: '#ff5a5a', label: '4 î' },
        { id: 'comp-y', from: O, to: [0, -2, 0], color: '#5dff8a', label: '−2 ĵ' },
        { id: 'comp-z', from: O, to: [0, 0, 1], color: '#5aa7ff', label: '1 k̂' },
      ],
      parallelogram: { aId: 'a', bId: 'b' },
      formula: '|det YZ| = 4,  |det XZ| = 2,  |det XY| = 1',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.07',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Wskaż źródło składowych',
    mode: 'goal',
    narration: say(
      'Wskaż kolejno trzy obliczone składowe. Zacznij od składowej X, potem Y, a na końcu Z.',
    ),
    hint: 'Kolejność: czerwona 4 î, potem zielona −2 ĵ, na końcu niebieska k̂.',
    wrongText: 'Inna kolejność. Najpierw X (YZ), potem Y (XZ), na końcu Z (XY).',
    scene: s({
      vectors: [
        va({ opacity: 0.45 }),
        vb({ opacity: 0.45 }),
        { id: 'comp-x', from: O, to: [4, 0, 0], color: '#ff5a5a', label: 'X ← YZ' },
        { id: 'comp-y', from: O, to: [0, -2, 0], color: '#5dff8a', label: 'Y ← XZ' },
        { id: 'comp-z', from: O, to: [0, 0, 1], color: '#5aa7ff', label: 'Z ← XY' },
      ],
      parallelogram: { aId: 'a', bId: 'b' },
      formula: 'a=(1,2,0), b=(0,1,2) → (4, −2, 1)',
    }),
    goal: { type: 'touch-all', ids: ['comp-x', 'comp-y', 'comp-z'], ordered: true },
  },
  {
    id: '4.3.08',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Złożone składowe w a×b',
    mode: 'explore',
    narration: say(
      'Teraz dodamy do siebie te trzy wektory — składowe X, Y i Z ustawiają się kolejno koniec do początku. Żółta strzałka wynikowa to właśnie wynik iloczynu wektorowego a×b.',
    ),
    scene: s({
      vectors: [va({ opacity: 0.35 }), vb({ opacity: 0.35 })],
      parallelogram: { aId: 'a', bId: 'b' },
      chainComponents: true,
      formula: 'a×b = (4, −2, 1)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.09',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Wyznacznik 3×3',
    mode: 'explore',
    narration: say(
      'Z trzech cieni otrzymaliśmy trzy składowe wektora a×b. Ten sam wynik możemy otrzymać w inny sposób — licząc wyznacznik macierzy 3×3. W górnym wierszu umieszczamy wersory osi î, ĵ, k̂, a pozostałe wiersze wypełniamy wektorami a i b. Ta jedna macierz zastępuje trzy minory 2×2, które liczyliśmy na ścianach.',
    ),
    scene: ab({
      sarrus: 'cross-frame',
      vectors: [va(), vb(), { id: 'cross-fixed', from: O, to: AXB, color: '#ffd166', label: 'a×b', opacity: 0.7 }],
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.10',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Sarrus — dopisz dwie kolumny',
    mode: 'explore',
    narration: say(
      'Wyznacznik takiej macierzy możemy policzyć za pomocą tzw. reguły Sarrusa. Zaczynamy od przepisania dwóch pierwszych kolumn obok macierzy.',
    ),
    scene: ab({ sarrus: 'cross-copy' }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.11',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Trzy iloczyny S₊',
    mode: 'explore',
    narration: say(
      'Do liczenia wyznacznika 2×2 wykorzystywaliśmy przekątne macierzy — tutaj będzie podobnie — ale zamiast dwóch przekątnych, będzie ich sześć. Najpierw liczymy sumę zielonych iloczynów, oznaczymy ją jako S₊.',
    ),
    scene: ab({ sarrus: 'cross-plus', formula: 'S₊ = 4î + 0ĵ + 1k̂' }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.12',
    section: '4.3 Trzy ściany, trzy det',
    title: 'Trzy iloczyny S₋',
    mode: 'explore',
    narration: say(
      'Podobnie obliczamy sumę czerwonych iloczynów. Ją oznaczymy jako S₋.',
    ),
    scene: ab({ sarrus: 'cross-minus', formula: 'S₋ = 0î + 2ĵ + 0k̂' }),
    goal: { type: 'continue' },
  },
  {
    id: '4.3.13',
    section: '4.3 Trzy ściany, trzy det',
    title: 'S₊ − S₋ = a×b',
    mode: 'explore',
    narration: say(
      'Na koniec od sumy S₊ odejmujemy S₋. Wynik to właśnie wyznacznik macierzy 3×3. Zwróć uwagę, że jest to po prostu wersorowy zapis wektora a×b.',
    ),
    scene: ab({
      sarrus: 'cross-result',
      vectors: [va(), vb(), { id: 'cross-fixed', from: O, to: AXB, color: '#ffd166', label: 'a×b' }],
      formula: '4î − 2ĵ + k̂ = (4, −2, 1)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.4.01',
    section: '4.4 Własności a×b',
    title: 'Pole równoległoboku = |a×b|',
    mode: 'explore',
    narration: say(
      'Długość policzonego wektora a×b możemy obliczyć z klasycznego wzoru. Otrzymujemy wynik √21. Sprawdźmy, czy rzeczywiście odpowiada to polu równoległoboku rozpiętego przez a i b. Korzystając z iloczynu skalarnego, możemy wyznaczyć sinus kąta α między nimi, a to pozwala nam na skorzystanie z klasycznego wzoru na pole równoległoboku: P = |a|·|b|·sin α. Zobacz, że otrzymaliśmy te same wyniki, czyli rzeczywiście długość wektora a×b jest równoznaczna z powierzchnią równoległoboku rozpiętego na tych wektorach.',
    ),
    scene: ab({
      vectors: [va(), vb(), { id: 'cross-fixed', from: O, to: AXB, color: '#ffd166', label: '|a×b|=√21' }],
      formula:
        '|a×b| = √(16+4+1) = √21\nP = |a|·|b|·sin α = √21\na·b = 2,  cos α = 2/5,  sin α = √21/5',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.4.02',
    section: '4.4 Własności a×b',
    title: 'Prostopadłość',
    mode: 'explore',
    narration: say(
      'Wynikowy wektor powinien być prostopadły do płaszczyzny, w której leży równoległobok, a więc także do wektorów a i b. Sprawdźmy to: iloczyn skalarny z każdym z nich daje dokładnie zero — rozpisane działania widzisz na tablicy. To dowód, że a×b stoi prostopadle zarówno do a, jak i do b.',
    ),
    scene: ab({
      vectors: [va(), vb(), { id: 'cross-fixed', from: O, to: AXB, color: '#ffd166', label: 'a×b' }],
      formula: '(a×b)·a = 4−4+0 = 0\n(a×b)·b = 0−2+2 = 0',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.4.03',
    section: '4.4 Własności a×b',
    title: 'Zwrot — reguła prawej dłoni',
    mode: 'explore',
    narration: say(
      'Pozostała już tylko kwestia zwrotu wektora a×b — wyznaczamy go zgodnie z regułą prawej dłoni. Gdy palce zawijamy od wektora a do b, wyprostowany kciuk wskazuje zwrot a×b. Zobacz teraz, co się stanie, gdy odwrócimy kolejność działania. Teraz palce zawijamy od wektora b do wektora a, a wektor wynikowy odwraca zwrot — zgodnie z regułą antysymetrii: a×b = −(b×a).',
    ),
    scene: ab({
      rightHand: true,
      swapCrossToggle: true,
      vectors: [va(), vb(), { id: 'cross-fixed', from: O, to: AXB, color: '#ffd166', label: 'a×b' }],
      formula: 'b×a = (−4, 2, −1) = −(a×b)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '4.4.04',
    section: '4.4 Własności a×b',
    title: 'Podsumowanie',
    mode: 'explore',
    narration: say(
      'Zapamiętaj trzy najważniejsze informacje o iloczynie wektorowym: 1) długość a×b to pole równoległoboku rozpiętego na wektorach, 2) a×b jest prostopadły zarówno do a, jak i do b, 3) zwrot a×b ustala reguła prawej dłoni, a zamiana kolejności odwraca wektor. W następnym module dojdzie trzeci wektor c i wykorzystując iloczyn mieszany, policzymy objętość.',
    ),
    scene: ab({
      vectors: [va(), vb(), { id: 'cross-fixed', from: O, to: AXB, color: '#ffd166', label: 'a×b' }],
      formula: '|a×b| = P\n(a×b)·a = (a×b)·b = 0\na×b = −(b×a)',
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
]
