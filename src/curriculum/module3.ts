/** Archiwum. Aplikacja czyta kroki z docs/lekcje/*-teoria.yaml, nie z tego pliku. */
import { say, scene3d, type SceneSpec, type Step, type VectorSpec } from './types'
import type { Vec3 } from '../lib/vec'

const O: Vec3 = [0, 0, 0]
const A: Vec3 = [1, 2, 2]
const A2: Vec3 = [2, 1, 3]
const B2: Vec3 = [3, 2, 1]
const N: Vec3 = [3, 3, 3]
const PP: Vec3 = [3, -3, 0]
const QQ: Vec3 = [3, 0, -3]
const AT: Vec3 = [3, 3, 0]
const BT: Vec3 = [3, 0, 3]

function s(partial: Partial<SceneSpec> = {}): SceneSpec {
  return scene3d(partial)
}

function v(id: string, to: Vec3, extra: Partial<VectorSpec> = {}): VectorSpec {
  return { id, from: O, to, color: '#66f0ff', ...extra }
}

export const module3Steps: Step[] = [
  {
    id: '3.1.01',
    section: '3.1 Intensywność',
    title: 'Skalowanie jako intensywność',
    mode: 'explore',
    narration: say(
      'Suwak wydłuża strzałkę, skraca ją, odwraca albo gasi do kropki. Kierunek zostaje, dopóki suwak nie stoi na zerze.',
      'Suwakiem λ zmieniasz długość wektora. Kierunek zostaje niezmieniony, dopóki λ jest różne od zera.',
      'Każdy wektor ma długość, a odpowiadający mu biwektor pole — są one ze sobą ściśle związane i będziemy je razem nazywać intensywnością. Możemy ją dowolnie zmieniać, mnożąc cały wektor przez dowolną liczbę λ. Robiliśmy to już przy okazji normalizacji wektora.',
    ),
    scene: s({
      vectors: [
        v('original-a', A, { color: '#9aa7c2', label: 'a', dashed: true }),
        v('scaled-a', A, {
          color: '#66f0ff',
          label: 'λa',
          constraint: 'scale',
          grabAnchor: 'tip',
          bivector: true,
        }),
      ],
      lambdaControl: true,
      formula: 'intensywność = (|a|, pole biwektora)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.1.02',
    section: '3.1 Intensywność',
    title: 'λ = 2',
    mode: 'goal',
    narration: say(
      'Suwak w plus wydłuża strzałkę. Ustaw λ = 2.',
      'Suwakiem λ zmieniasz długość wektora. Ustaw λ = 2. Kierunek zostaje.',
      'Pomnóż wektor przez λ = 2, ustawiając odpowiednią wartość na suwaku. Z wektora a = (1, 2, 2) otrzymujemy wektor 2a = (2, 4, 4). Zobacz, że rośnie zarówno strzałka, jak i płaszczyzna. Kierunek i zwrot pozostają te same, zmienia się tylko „moc” obiektu.',
    ),
    scene: s({
      vectors: [
        v('original-a', A, { color: '#9aa7c2', label: 'a', dashed: true }),
        v('scaled-a', A, {
          color: '#66f0ff',
          label: 'λa',
          constraint: 'scale',
          grabAnchor: 'tip',
          bivector: true,
        }),
      ],
      lambdaControl: true,
      formula: '2a = (2, 4, 4)',
    }),
    goal: { type: 'lambda', value: 2, tolerance: 0.12 },
  },
  {
    id: '3.1.03',
    section: '3.1 Intensywność',
    title: 'λ = 1/2',
    mode: 'goal',
    narration: say(
      'Ustaw suwak na połowę. Strzałka jest krótsza, strona zostaje.',
      'Ustaw λ = 0,5. Wektor jest o połowę krótszy. Kierunek i zwrot zostają.',
      'Ustaw λ = 0,5. Otrzymujemy wektor o połowę krótszy: 0,5a. Znowu intensywność spada, ale kierunek i zwrot pozostają takie same.',
    ),
    scene: s({
      vectors: [
        v('original-a', A, { color: '#9aa7c2', label: 'a', dashed: true }),
        v('scaled-a', A, {
          color: '#66f0ff',
          label: 'λa',
          constraint: 'scale',
          grabAnchor: 'tip',
          bivector: true,
        }),
      ],
      lambdaControl: true,
      formula: '0,5 a = (0,5, 1, 1)',
    }),
    goal: { type: 'lambda', value: 0.5, tolerance: 0.1 },
  },
  {
    id: '3.1.04',
    section: '3.1 Intensywność',
    title: 'λ = −1',
    mode: 'goal',
    narration: say(
      'Ustaw suwak na minus jeden. Strzałka odwraca się na drugą stronę.',
      'Ustaw λ = −1. Dostajesz wektor przeciwny −a. Zwrot się odwraca.',
      'Ustaw λ = −1. Otrzymujemy wektor przeciwny −a. Strzałka odwraca swój zwrot, a płaszczyzna orientację.',
    ),
    scene: s({
      vectors: [
        v('original-a', A, { color: '#9aa7c2', label: 'a', dashed: true }),
        v('scaled-a', A, {
          color: '#ff6b6b',
          label: 'λa',
          constraint: 'scale',
          grabAnchor: 'tip',
          bivector: true,
        }),
      ],
      lambdaControl: true,
      formula: '−a = (−1, −2, −2)',
    }),
    goal: { type: 'lambda', value: -1, tolerance: 0.12 },
  },
  {
    id: '3.1.05',
    section: '3.1 Intensywność',
    title: 'λ = 0',
    mode: 'goal',
    narration: say(
      'Ustaw suwak na zero. Strzałka gaśnie do kropki. Kropka nie ma strony.',
      'Ustaw λ = 0. Zostaje wektor zerowy — punkt, który nie wyznacza kierunku.',
      'Ustaw λ = 0. Wektor i płaszczyzna gasną — zostaje tylko punkt nazywany wektorem zerowym. Nie wyznacza on żadnego kierunku.',
    ),
    scene: s({
      vectors: [
        v('original-a', A, { color: '#9aa7c2', label: 'a', dashed: true }),
        v('scaled-a', A, {
          color: '#66f0ff',
          label: 'λa',
          constraint: 'scale',
          grabAnchor: 'tip',
          bivector: true,
        }),
      ],
      lambdaControl: true,
      formula: '0 · a = 0',
    }),
    goal: { type: 'lambda', value: 0, tolerance: 0.08 },
  },
  {
    id: '3.1.06',
    section: '3.1 Intensywność',
    title: 'Podsumowanie skalowania',
    mode: 'explore',
    narration: say(
      'Suwak wydłuża, skraca, odwraca albo gasi strzałkę. Kierunek zostaje, dopóki suwak nie stoi na zerze.',
      'Skalowanie to suwak długości: λ = 2 wydłuża, 1/2 skraca, −1 odwraca, 0 gasi. Kierunek zostaje, gdy λ jest różne od zera.',
      'Skalowanie traktujemy jak suwak, którym możemy zmniejszać lub zwiększać intensywność — długość wektora i powierzchnię biwektora, bez zmiany ich kierunku.',
    ),
    scene: s({
      vectors: [
        v('scaled-a', A, { color: '#66f0ff', label: 'a', bivector: true, constraint: 'scale', grabAnchor: 'tip' }),
      ],
      lambdaControl: true,
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '3.2.01',
    section: '3.2 Iloczyn tensorowy',
    title: 'Pełne mnożenie dwóch wektorów',
    mode: 'explore',
    narration: say(
      'Z dwóch strzałek powstaje kratka dziewięciu okienek. W każdym okienku mnożymy jedną liczbę z pierwszej strzałki przez jedną z drugiej.',
      'Komórka w i-tym wierszu i j-tej kolumnie to iloczyn a_i b_j. Każda para składowych ma swoje miejsce.',
      'Wiesz już jak pomnożyć wektor przez liczbę, ale czy da się pomnożyć dwa wektory? Można to zrobić na kilka sposobów, a najpełniejszym z nich jest iloczyn tensorowy a⊗b. Jego wynikiem jest macierz 3×3 — zamiast jednej liczby, otrzymujemy całą tablicę dziewięciu liczb.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'off' },
      formula: 'a ⊗ b  →  macierz 3×3',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.2.02',
    section: '3.2 Iloczyn tensorowy',
    title: 'Powstanie macierzy',
    mode: 'explore',
    narration: say(
      'W każdym okienku kratki mnożymy jedną liczbę z pierwszej strzałki przez jedną z drugiej.',
      'Komórka w i-tym wierszu i j-tej kolumnie to iloczyn a_i b_j. Każda para składowych ma swoje miejsce.',
      'Macierz wypełnia się zgodnie z regułą (a⊗b)ij = aibj — element w i-tym wierszu i j-tej kolumnie jest równy aibj. Każda jej komórka to iloczyn jednej składowej wektora a przez jedną składową wektora b.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb' },
      formula: '(a ⊗ b)ᵢⱼ = aᵢ bⱼ',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.2.03',
    section: '3.2 Iloczyn tensorowy',
    title: 'Odczyt klatki aᵧ b_z',
    mode: 'goal',
    narration: say(
      'Dotknij okienka ay bz — tam mnożymy y z pierwszej strzałki przez z z drugiej.',
      'Dotknij komórki ay bz. To iloczyn a_y b_z.',
      'Wskaż komórkę macierzy leżącą na przecięciu wiersza aᵧ oraz kolumny b_z. Jej wartość to iloczyn właśnie składowej y wektora a i składowej z wektora b.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'aybz' },
    }),
    goal: { type: 'touch', id: 'cell-12' },
  },
  {
    id: '3.2.04',
    section: '3.2 Iloczyn tensorowy',
    title: 'Macierz na żywo',
    mode: 'goal',
    narration: say(
      'Porusz strzałkami. Kratka liczy się od razu. Ustaw tak, by okienko ax bx pokazało 6.',
      'Ustaw wektory tak, żeby w klatce ax bx = 6.',
      'Porusz wektorem a lub b. Zobacz, że macierz przelicza się na żywo — pokazuje na bieżąco jak zmienia się wzajemne położenie wektorów i relacja między nimi. Ustaw wektory tak, żeby w klatce aₓbₓ uzyskać wartość 6.',
    ),
    hint: 'Chwyć grot a lub b. Szukamy aₓ · bₓ = 6. Na starcie 2·3 = 6 — delikatnie wróć, jeśli zejdziesz z wartości.',
    scene: s({
      vectors: [
        v('ta', [1, 1, 3], { color: '#ffd166', label: 'a', constraint: 'scale', grabAnchor: 'tip' }),
        v('tb', [2, 2, 1], { color: '#66f0ff', label: 'b', constraint: 'scale', grabAnchor: 'tip' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'axbx' },
      formula: 'aₓ bₓ = 6',
    }),
    goal: { type: 'product-xx', value: 6 },
  },
  {
    id: '3.2.05',
    section: '3.2 Iloczyn tensorowy',
    title: 'Podsumowanie tensora',
    mode: 'explore',
    narration: say(
      'Kratka dziewięciu okienek pokazuje wszystkie pary liczb z obu strzałek.',
      'Tabela dziewięciu iloczynów pokazuje pełną relację dwóch wektorów — wszystkie pary składowych.',
      'Iloczyn tensorowy a⊗b pokazuje pełną relację dwóch wektorów — wszystkie pary składowych.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb' },
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '3.3.01',
    section: '3.3 Mapa intensywności',
    title: 'Norma Frobeniusa',
    mode: 'explore',
    narration: say(
      'Żeby kolory były porównywalne, dzielimy kratkę przez jej „moc”. Potem okienka mieszczą się między minus jeden a plus jeden.',
      'Żeby porównać tabele, dzielimy każdą komórkę przez pierwiastek z sumy kwadratów wszystkich dziewięciu iloczynów. Wartości mieszczą się wtedy od −1 do 1.',
      'Teraz dokonamy normalizacji macierzy tak, aby wartości wszystkich komórek mieściły się w zakresie od −1 do 1. Gdy normalizowaliśmy wektor, dzieliliśmy go przez jego długość. W przypadku macierzy dzielimy ją przez tak zwaną normę Frobeniusa ‖A‖F. Obliczamy ją jako pierwiastek z sumy kwadratów wszystkich dziewięciu komórek.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb' },
      formula: '‖A‖F = √(Σ Aᵢⱼ²)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.3.02',
    section: '3.3 Mapa intensywności',
    title: 'Normalizacja macierzy',
    mode: 'goal',
    narration: say(
      'Włącz wyrównanie kolorów. Zostaje układ plusów i minusów — bez wielkości całej kratki.',
      'Uruchom normalizację. Tabela ma ustaloną całkowitą moc; zostaje tylko układ znaków i proporcji.',
      'Uruchom normalizację. Macierz Ã = A / ‖A‖F ma sumę kwadratów wszystkich komórek równą 1. Całkowita intensywność jest ustalona i została nam tylko struktura relacji.',
    ),
    hint: 'Włącz przełącznik normalizacji pod kratką.',
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', normalized: true },
      formula: 'Ã = A / ‖A‖F',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.3.03',
    section: '3.3 Mapa intensywności',
    title: 'Mapa kolorów',
    mode: 'explore',
    narration: say(
      'Duża liczba — mocny kolor. Plus czerwony, minus niebieski.',
      'Czerwony oznacza wartość dodatnią, niebieski — ujemną. Im intensywniejszy kolor, tym większa wartość bezwzględna.',
      'Znormalizowane wyrazy pokazujemy kolorami: czerwony oznacza wartość dodatnią, niebieski – ujemną. Intensywność koloru jest proporcjonalna do wartości bezwzględnej.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', normalized: true },
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.3.04',
    section: '3.3 Mapa intensywności',
    title: 'Równolegle i prostopadle',
    mode: 'goal',
    narration: say(
      'Gdy strzałki idą razem, świeci się skos kratki. Gdy stoją prosto, skos gaśnie. Ustaw najpierw razem, potem prosto.',
      'Ustaw wektory równolegle, a następnie prostopadle. Przy równoległości przekątna się wyróżnia. Przy prostopadłości jej wartości dążą do zera.',
      'Zmień kąt między wektorami. Ustaw wektory równolegle — zobacz, że cała „moc” skupia się na przekątnej macierzy. Następnie ustaw je prostopadle — przekątna gaśnie — wektory nie mają zgodnych składowych w tych samych kierunkach.',
    ),
    hint: 'Obróć grot b. Najpierw ustaw b równolegle do a, potem prostopadle (iloczyn skalarny ≈ 0).',
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b', constraint: 'orbit', grabAnchor: 'tip' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', normalized: true, highlight: 'diag' },
      angleControl: true,
    }),
    goal: { type: 'orientation', mode: 'perpendicular', aId: 'ta', bId: 'tb' },
  },
  {
    id: '3.3.05',
    section: '3.3 Mapa intensywności',
    title: 'Podsumowanie mapy',
    mode: 'explore',
    narration: say(
      'Po wyrównaniu kolorów widać, które pary idą razem. Z kratki wyciągniemy jedną liczbę — iloczyn skalarny.',
      'Po znormalizowaniu tabeli znamy relacje wszystkich par składowych. Zaczniemy od iloczynu skalarnego — sumy trzech komórek na przekątnej.',
      'Po znormalizowaniu macierzy znamy relacje pomiędzy wszystkimi parami składowych. Możemy z niej wyłuskać różne informacje; zaczniemy od iloczynu skalarnego.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', normalized: true, highlight: 'diag' },
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.4.01',
    section: '3.4 Ślad = a·b',
    title: 'Co to jest ślad?',
    mode: 'explore',
    narration: say(
      'Z całej kratki bierzemy tylko trzy okienka na skos: x·x, y·y, z·z. Dodaj je — to jedna liczba, iloczyn skalarny.',
      'Iloczyn skalarny to suma trzech iloczynów składowych o tym samym indeksie: ax bx + ay by + az bz. Tylko one wchodzą do a·b.',
      'Iloczyn skalarny definiujemy jako ślad macierzy a⊗b, czyli sumę wyrazów na przekątnej. Od angielskiego słowa “trace” oznaczamy go jako tr(A) = Axx + Ayy + Azz. Wyłuskujemy tę część relacji, która odpowiada współliniowości wektorów, czyli na ile ich kierunek oraz zwrot się pokrywają. Współliniowość nazywana jest w matematyce kolinearnością.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
      formula: 'a·b = tr(a ⊗ b)',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.4.02',
    section: '3.4 Ślad = a·b',
    title: 'Wskaż przekątną',
    mode: 'goal',
    narration: say(
      'Wskaż te trzy okienka na skos: x·x, y·y, z·z.',
      'Wskaż po kolei trzy komórki na przekątnej. Tylko one wchodzą do a·b.',
      'Wskaż trzy komórki na przekątnej: Axx = ax bx, Ayy = ay by, Azz = az bz.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
    }),
    goal: { type: 'touch-all', ids: ['cell-00', 'cell-11', 'cell-22'] },
  },
  {
    id: '3.4.03',
    section: '3.4 Ślad = a·b',
    title: 'Obliczenie śladu',
    mode: 'goal',
    narration: say(
      'Dodaj trzy liczby ze skosu. To jedna liczba — ile obie strzałki idą w tę samą stronę. Wybierz wynik.',
      'Dodaj trzy iloczyny z przekątnej. Wynik to iloczyn skalarny — wybierz właściwą odpowiedź.',
      'Dodaj trzy liczby z przekątnej. Wynik, który otrzymałeś, to właśnie iloczyn skalarny — wybierz właściwą odpowiedź.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
      formula: '2·3 + 1·2 + 3·1 = ?',
    }),
    goal: {
      type: 'quiz',
      options: ['6', '9', '11', '0'],
      correct: 2,
    },
  },
  {
    id: '3.4.04',
    section: '3.4 Ślad = a·b',
    title: 'Ślad a pełna macierz',
    mode: 'explore',
    narration: say(
      'Iloczyn skalarny bierze tylko trzy okienka na skos. Reszta kratki czeka na inną historię.',
      'Porównaj mapę z podświetloną przekątną. Iloczyn skalarny bierze tylko trzy komórki — część zgodnego kierunku, nie całą tabelę.',
      'Porównaj mapę intensywności z podświetloną przekątną. Iloczyn skalarny bierze tylko trzy komórki diagonalne — nie opisuje całej relacji pomiędzy a i b, ale tylko jej część współbieżną.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.4.05',
    section: '3.4 Ślad = a·b',
    title: 'Wzór współrzędnościowy',
    mode: 'explore',
    narration: say(
      'Na co dzień zapisujemy to prościej: trzy iloczyny liczb o tych samych osiach, dodane do siebie.',
      'W praktyce zapisujemy a·b = ax bx + ay by + az bz — suma trzech iloczynów składowych o tym samym indeksie.',
      'W praktyce często pomijamy zapis pełnej tabeli i wykorzystujemy a·b = ax bx + ay by + az bz. Na ścieżce zaawansowanej ten sam wzór to ślad macierzy a⊗b.',
    ),
    scene: s({
      vectors: [
        v('ta', A2, { color: '#ffd166', label: 'a' }),
        v('tb', B2, { color: '#66f0ff', label: 'b' }),
      ],
      formula: 'a · b = aₓbₓ + aᵧbᵧ + a_z b_z = 11',
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
  {
    id: '3.5.01',
    section: '3.5 Kąt i rzut',
    title: 'Prostopadłość ze śladu',
    mode: 'goal',
    narration: say(
      'Obróć drugą strzałkę, aż liczba spadnie do zera. Wtedy stoi w poprzek pierwszej.',
      'Niezerowe wektory są prostopadłe wtedy i tylko wtedy, gdy a·b = 0. Obróć wektor b, aż ta wartość wyniesie zero.',
      'Wektory a i b są prostopadłe wtedy i tylko wtedy, gdy ślad macierzy a⊗b, czyli iloczyn skalarny a·b wynosi 0. Obróć wektor b tak, żeby ślad zanikł — zobacz, że wektory mają zupełnie różne składowe.',
    ),
    scene: s({
      vectors: [
        v('ta', [2, 1, 0], { color: '#ffd166', label: 'a' }),
        v('tb', [1, 2, 0], { color: '#66f0ff', label: 'b', constraint: 'orbit', grabAnchor: 'tip' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
      angleControl: true,
      formula: 'a · b = 0  ⇔  a ⊥ b',
    }),
    goal: { type: 'dot-zero', aId: 'ta', bId: 'tb', tolerance: 0.18 },
  },
  {
    id: '3.5.02',
    section: '3.5 Kąt i rzut',
    title: 'Nieskończenie wiele prostopadłych',
    mode: 'explore',
    narration: say(
      'Wokoło strzałki jest cały wianuszek kierunków w poprzek.',
      'W przestrzeni istnieje nieskończenie wiele kierunków prostopadłych do a. Końce takich wektorów o ustalonej długości leżą na okręgu w płaszczyźnie prostopadłej do a.',
      'W przestrzeni istnieje nieskończenie wiele kierunków prostopadłych do danego wektora. Ich końce tworzą okrąg w płaszczyźnie prostopadłej do a.',
    ),
    scene: s({
      vectors: [
        v('ta', [0, 0, 2], { color: '#ffd166', label: 'a' }),
        v('tb', [2, 0, 0], { color: '#66f0ff', label: 'b' }),
      ],
      formula: 'płaszczyzna ⊥ a',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.5.03',
    section: '3.5 Kąt i rzut',
    title: 'Wektor normalny płaszczyzny',
    mode: 'explore',
    narration: say(
      'Strzałka stercząca prosto z kartki to normalna tej kartki.',
      'Wektor prostopadły do płaszczyzny nazywamy wektorem normalnym.',
      'Wektor prostopadły do płaszczyzny nazywamy jej wektorem normalnym. Mamy wektory n, p i q. Korzystając ze wzoru na współrzędnych, policzmy iloczyny skalarne n·p i n·q. Zauważ, że oba są równe 0, czyli rzeczywiście oba wektory p i q leżą w płaszczyźnie prostopadłej do n.',
    ),
    scene: s({
      vectors: [
        v('n', N, { color: '#ffd166', label: 'n' }),
        v('p', PP, { color: '#5dff8a', label: 'p' }),
        v('q', QQ, { color: '#66f0ff', label: 'q' }),
      ],
      formula: 'n·p = 9−9+0 = 0,   n·q = 9−9+0 = 0',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.5.04',
    section: '3.5 Kąt i rzut',
    title: 'Znak iloczynu a rodzaj kąta',
    mode: 'goal',
    narration: say(
      'Ostry kąt — liczba na plus. Kąt prosty — zero. Rozwarty — minus. Przesuń suwak i ustaw 60°.',
      'Dwa wektory o wspólnym początku wyznaczają kąt. Przy kącie prostym iloczyn skalarny wynosi zero, przy ostrym jest dodatni, przy rozwartym — ujemny. Przesuń suwak i ustaw kąt 60°.',
      'Dwa wektory zaczepione w jednym punkcie wyznaczają płaszczyznę i właśnie w tej płaszczyźnie wyznaczamy kąt alfa. Wiemy już, że iloczyn skalarny wynosi zero przy prostopadłości. A co dzieje się przy innych kątach? Przesuń slider na inne wartości kąta i zauważ, że im mniejszy kąt, tym większy iloczyn skalarny otrzymujemy. Kąt ostry między wektorami zawsze będzie dawał dodatni wynik, kąt prosty da 0, a kąt rozwarty da wynik ujemny. Żeby przejść dalej, ustaw kąt z powrotem na 60°.',
    ),
    scene: s({
      vectors: [
        v('ta', [2.2, 0, 0], { color: '#ffd166', label: 'a' }),
        v('tb', [1.1, 1.905, 0], { color: '#66f0ff', label: 'b', constraint: 'orbit', grabAnchor: 'tip' }),
      ],
      angleControl: true,
      formula: 'α ostry → a·b > 0;   α = 90° → 0;   α rozwarty → < 0',
    }),
    goal: { type: 'angle', value: 60, tolerance: 6 },
  },
  {
    id: '3.5.05',
    section: '3.5 Kąt i rzut',
    title: 'Rzut na kierunek',
    mode: 'goal',
    narration: say(
      'Cień jednej strzałki na drugą. Przy 90° cień znika. Przy 120° cień patrzy w tył. Ustaw 120°.',
      'Iloczyn skalarny wersora â i wektora b jest równy długości rzutu b na prostą wyznaczoną przez a. Przy kącie 90° rzut znika. Przy kącie rozwartym rzut ma przeciwny zwrot. Ustaw kąt 120°.',
      'Jeżeli pomnożymy cosα przez długość wektora b, to obliczymy rzut wektora b na kierunek wyznaczony przez â, gdzie â jest wersorem wektora a. Iloczyn skalarny wektora b oraz wersora a wskazuje długość cienia rzucanego przez b. Teraz za pomocą suwaka zmodyfikuj zarówno kąt jak i długość cienia. Zwróć uwagę, że dla kąta prostego wektor nie rzuca żadnego cienia — â·b = 0, a dla kąta rozwartego cień pada na drugą stronę — â·b jest ujemny. Żeby przejść dalej, ustaw kąt na 120°.',
    ),
    scene: s({
      vectors: [
        v('ta', [2.4, 0, 0], { color: '#ffd166', label: 'a' }),
        v('tb', [-1.2, 2.078, 0], { color: '#66f0ff', label: 'b', constraint: 'orbit', grabAnchor: 'tip' }),
        v('proj', [-1.2, 0, 0], { color: '#5dff8a', label: 'rzut', dashed: true }),
      ],
      angleControl: true,
      formula: 'â · b = |b| cos α',
    }),
    goal: { type: 'angle', value: 120, tolerance: 6 },
  },
  {
    id: '3.5.06',
    section: '3.5 Kąt i rzut',
    title: 'Wzór trygonometryczny',
    mode: 'explore',
    narration: say(
      'Tę samą liczbę dostajesz ze wzoru z cosinusem. Tutaj cosα = 1/2.',
      'Tę samą liczbę zapisujemy wzorem a·b = |a| |b| cosα. Tutaj |a| = |b| = √18 oraz a·b = 9, więc cosα = 0,5.',
      'Jeżeli rzut pomnożymy przez długość wektora a, to dojdziemy do alternatywnego sposobu na obliczenie iloczynu skalarnego dwóch wektorów: a·b = |a|·|b|·cosα. Te dwa wzory pozwalają na obliczenie kąta pomiędzy wektorami. W widocznym przykładzie długości obu wektorów to √18, zatem podstawiając do wzoru: cosα = 0.5. Zwróć uwagę, że gdy wektory skurczymy do wersorów (o długości 1), to ślad staje się czystym cosinusem kąta: cosα = â·b̂ = tr(â⊗b̂).',
    ),
    scene: s({
      vectors: [
        v('ta', AT, { color: '#ffd166', label: 'a' }),
        v('tb', BT, { color: '#66f0ff', label: 'b' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
      formula: 'cos α = 9 / 18 = 1/2   →   α = 60°',
    }),
    goal: { type: 'continue' },
  },
  {
    id: '3.5.07',
    section: '3.5 Kąt i rzut',
    title: 'Jedna liczba, wiele zastosowań',
    mode: 'explore',
    narration: say(
      'Jedna liczba mówi, ile dwie strzałki idą w tę samą stronę. W fizyce nazywamy ją pracą, gdy strzałki to siła i droga. Kąt prosty — zero. Ostry — plus. Rozwarty — minus.',
      'Zaczęliśmy od trzech komórek na przekątnej, potem wzór ze składowych, na końcu cosinus — ta sama liczba. Gdy siła i droga idą razem, tę liczbę nazywamy pracą. Zawsze pytanie: na ile wektory wskazują ten sam kierunek.',
      'Zwróć uwagę, że zaczęliśmy od przekątnej macierzy iloczynu tensorowego, potem przeszliśmy do wzoru współrzędnościowego, a zakończyliśmy na trygonometrii — wszystkie te metody dały nam tę samą liczbę — iloczyn skalarny. Gdy w fizyce mówimy o sile i drodze, tę liczbę nazywamy pracą — jej wartość zależy od zgodności kierunków użytej siły i pokonanej drogi. Z tych samych wzorów korzystamy, gdy szukamy kąta pomiędzy wektorami. W tych wszystkich przypadkach odpowiadamy na jedno pytanie o kolinearność wektorów, czyli na ile wskazują one ten sam kierunek?',
    ),
    scene: s({
      vectors: [
        v('ta', [2, 1, 0], { color: '#ffd166', label: 'F' }),
        v('tb', [-1, 2, 0], { color: '#66f0ff', label: 's' }),
      ],
      matrix: { visible: true, aId: 'ta', bId: 'tb', highlight: 'diag' },
      formula: 'W = F · s',
    }),
    goal: { type: 'continue' },
    celebrate: true,
  },
]
