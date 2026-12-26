# Lekcje — teoria i ćwiczenia

Sala czyta pliki `*-teoria.yaml`, a potem dokleja listę `kroki` z bliźniaczego `*-cwiczenia.yaml`. Klucz `cwiczenia` (zapis `gen`) zostaje szablonem losowanego banku. Losowany zestaw 1.1–5.6 i egzamin nadal powstają w `src/exercises` i `src/exam`.

## Nazwa pliku

```
RR-nazwa-rozdzialu-LL-nazwa-lekcji-teoria.yaml
RR-nazwa-rozdzialu-LL-nazwa-lekcji-cwiczenia.yaml
```

`RR` to numer rozdziału, `LL` to numer lekcji w tym rozdziale. Para `RR` + `LL` jest unikalnym identyfikatorem dokumentu. Przy niej stoi nazwa rozdziału, potem nazwa lekcji, na końcu rodzaj pliku.

| RR | Rozdział |
|---|---|
| 01 | preliminaria matematyczne |
| 02 | preliminaria fizyczne |
| 03 | statyka |
| 04 | kinematyka |
| 05 | dynamika |

Egzamin nie jest lekcją rozdziału: [00-egzamin-cwiczenia.yaml](00-egzamin-cwiczenia.yaml).

Pole `id` wewnątrz YAML zostaje identyfikatorem sali. Od niego zależą banki w kodzie. Nazwa pliku go nie zastępuje.

Na ekranie krok ma numer swojej pozycji na liście lekcji: „Krok N”. Ten sam N jest na liście w menu i w nazwie pliku lektora `NNN.mp3`. Zestawienie modułów 1–5: [numeracja-krokow-1-5.md](../numeracja-krokow-1-5.md).

Pole `konsultacjeStudenckie` jest slotem konsultacji studenckich. Przy lekcjach 01–05 preliminariów matematycznych stoi Maria Bogusz, a przy lekcjach 01–04 dopisani są studenci, którzy te moduły opracowywali. Przy pozostałych lekcjach pole jest puste i kafelek tej linii nie pokazuje.

Napis jest jedną osobą, bez notatki:

```yaml
konsultacjeStudenckie: "Maria Bogusz"
```

Kolejne osoby dopisuje się listą. `imie` jest wymagane. `notatka` jest opcjonalnym komentarzem i stoi pod imieniem na kafelku:

```yaml
konsultacjeStudenckie:
  - imie: Maria Bogusz
  - imie: Imię Nazwisko
    notatka: krótki komentarz
```

Pusty napis, pusta lista albo brak pola dają pusty slot.

Wykaz lekcji matematyki, fizyki i statyki ma w pliku ćwiczeń co najmniej 12 kroków pod kluczem `kroki`. Rzut wektora i rozkład w bazie zostają jako lekcje 9 i 10 preliminariów matematycznych. Kinematyka i dynamika mają dotychczasowy układ.

| Dokument | RR | Rozdział | LL | Lekcja | Konsultacje studenckie |
|---|---|---|---|---|---|
| `01-preliminaria-matematyczne-01-wektor-w-2d` | 01 | preliminaria-matematyczne | 01 | wektor-w-2d | Maria Bogusz, Nina Sitnik |
| `01-preliminaria-matematyczne-02-wektor-w-3d` | 01 | preliminaria-matematyczne | 02 | wektor-w-3d | Maria Bogusz, Ważny Wiktor, Nina Sitnik |
| `01-preliminaria-matematyczne-03-iloczyn-skalarny` | 01 | preliminaria-matematyczne | 03 | iloczyn-skalarny | Maria Bogusz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz, Końka Tomasz, Dudek Tomasz, Uziembło Kacper |
| `01-preliminaria-matematyczne-04-iloczyn-wektorowy` | 01 | preliminaria-matematyczne | 04 | iloczyn-wektorowy | Maria Bogusz, Uziembło Kacper, Końka Tomasz, Dudek Tomasz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz |
| `01-preliminaria-matematyczne-05-iloczyn-mieszany` | 01 | preliminaria-matematyczne | 05 | iloczyn-mieszany | Maria Bogusz, Ważny Wiktor, Valellis Mateusz, Uziembło Kacper |
| `01-preliminaria-matematyczne-06-skalar-wektor-tensor` | 01 | preliminaria-matematyczne | 06 | skalar-wektor-tensor |  |
| `01-preliminaria-matematyczne-07-pole-skalarne-i-wektorowe` | 01 | preliminaria-matematyczne | 07 | pole-skalarne-i-wektorowe |  |
| `01-preliminaria-matematyczne-08-dywergencja-i-rotacja` | 01 | preliminaria-matematyczne | 08 | dywergencja-i-rotacja |  |
| `01-preliminaria-matematyczne-09-rzut-wektora` | 01 | preliminaria-matematyczne | 09 | rzut-wektora |  |
| `01-preliminaria-matematyczne-10-rozklad-w-bazie` | 01 | preliminaria-matematyczne | 10 | rozklad-w-bazie |  |
| `02-preliminaria-fizyczne-01-sila-i-dynamika-newtona` | 02 | preliminaria-fizyczne | 01 | sila-i-dynamika-newtona |  |
| `02-preliminaria-fizyczne-02-moment-i-ruch` | 02 | preliminaria-fizyczne | 02 | moment-i-ruch |  |
| `02-preliminaria-fizyczne-03-energia-i-praca` | 02 | preliminaria-fizyczne | 03 | energia-i-praca |  |
| `02-preliminaria-fizyczne-04-ped-sila-energia` | 02 | preliminaria-fizyczne | 04 | ped-sila-energia |  |
| `02-preliminaria-fizyczne-05-pole-silowe-grawitacja` | 02 | preliminaria-fizyczne | 05 | pole-silowe-grawitacja |  |
| `03-statyka-01-stopnie-swobody` | 03 | statyka | 01 | stopnie-swobody |  |
| `03-statyka-02-reakcje-wiezy-podpory` | 03 | statyka | 02 | reakcje-wiezy-podpory |  |
| `03-statyka-03-warunki-rownowagi` | 03 | statyka | 03 | warunki-rownowagi |  |
| `03-statyka-04-redukcja-ukladu-sil` | 03 | statyka | 04 | redukcja-ukladu-sil |  |
| `03-statyka-05-belka-i-reakcje` | 03 | statyka | 05 | belka-i-reakcje |  |
| `03-statyka-06-most-dwuprzeslowy` | 03 | statyka | 06 | most-dwuprzeslowy |  |
| `03-statyka-07-kratownice` | 03 | statyka | 07 | kratownice |  |
| `03-statyka-08-rama` | 03 | statyka | 08 | rama |  |
| `03-statyka-09-redukcja-w-3d` | 03 | statyka | 09 | redukcja-w-3d |  |
| `03-statyka-10-rownowaga-w-3d` | 03 | statyka | 10 | rownowaga-w-3d |  |
| `04-kinematyka-01-kinematyka-punktu` | 04 | kinematyka | 01 | kinematyka-punktu |  |
| `04-kinematyka-02-ruch-krzywoliniowy` | 04 | kinematyka | 02 | ruch-krzywoliniowy |  |
| `04-kinematyka-03-cialo-sztywne` | 04 | kinematyka | 03 | cialo-sztywne |  |
| `04-kinematyka-04-rzut-ukosny` | 04 | kinematyka | 04 | rzut-ukosny |  |
| `04-kinematyka-05-toczenie-i-icr` | 04 | kinematyka | 05 | toczenie-i-icr |  |
| `05-dynamika-01-zasady-newtona` | 05 | dynamika | 01 | zasady-newtona |  |
| `05-dynamika-02-ped-i-poped` | 05 | dynamika | 02 | ped-i-poped |  |
| `05-dynamika-03-praca-i-energia` | 05 | dynamika | 03 | praca-i-energia |  |
| `05-dynamika-04-moment-pedu` | 05 | dynamika | 04 | moment-pedu |  |
| `05-dynamika-05-zderzenia` | 05 | dynamika | 05 | zderzenia |  |
| `05-dynamika-06-uklad-bryl-sztywnych` | 05 | dynamika | 06 | uklad-bryl-sztywnych |  |

Każdy wiersz ma dwa pliki: `…-teoria.yaml` i `…-cwiczenia.yaml`. Sala dokleja klucz `kroki` na koniec lekcji. Gdy te kroki mają sekcję Ćwiczenia, karta lekcji dostaje przycisk Ćwiczenia. Przy lekcjach 1–5 ten przycisk nadal losuje bank z kodu. Wykaz matematyki, fizyki i statyki ma co najmniej dwanaście takich kroków. Kinematyka i dynamika nie mają jeszcze tej listy.


## Notacja `gen`

Zakresy są **domknięte** (tak jak `irand`: od `lo` do `hi` włącznie).

| Zapis | Znaczenie |
|---|---|
| `gen(int, 0, 3)` | liczba całkowita 0, 1, 2 albo 3 |
| `gen(float, -2, 2)` | liczba rzeczywista z przedziału \[−2, 2\] |
| `gen(choice, 2, -1, 0.5)` | jeden element listy, każdy z równym prawdopodobieństwem |
| `gen(coin, 0.5)` | prawda, gdy los z \[0, 1) wypadnie poniżej progu |

`gen(float, lo, hi)` jest w notacji, bo tak oznaczamy ciągły przedział. **Ten bank go nie używa.** Jedyna niecałkowita liczba w losowaniu to λ = 0.5 w ćwiczeniu 1.4 — i to jest element `gen(choice, 2, -1, 0.5)`, a nie przedział. Tolerancje (0.22, 0.35, …), promień pierścienia 0.6, pozycja startowa (1.2, 0.8) i skala płaszczyzny 2.4 są stałymi geometrii.

Wektor całkowity zapisuję składowymi:

```yaml
P:
  x: gen(int, -3, 3)
  y: gen(int, -3, 3)
  z: 0
  odrzuc: wektor zerowy
```

`odrzuc: wektor zerowy` to 40 prób; gdy żadna nie wpadnie, generator wstawia (1, 0, 0). To samo robi kod (`ivec`).

Pozostałe predykaty, których nie niesie sam `gen`:

| Zapis obok `gen` | Reguła |
|---|---|
| `para: niewspółliniowa` | \|a × b\| ≥ 1, do 50 prób; awaryjnie (2,1,0) i (1,2,0) na planszy albo (1,0,0) i (0,1,0) w R³ |
| `pole: calkowite` | \|a × b\| jest dodatnią liczbą całkowitą, do 80 prób; awaryjnie a=(3,0,0), b=(0,2,0), pole 6 |
| `niezalezny_od: [a, b]` | \|[a, b, c]\| ≥ 1, do 60 prób; awaryjnie (0, 0, 1) |
| `unikalne: 10` | zbiór różnych wektorów, potem tasowanie; wymagany cel jest w zbiorze |
| `wabiki: 4` | wektory spoza listy zakazanej |
| `tasuj` | kolejność Fishera–Yatesa; indeks poprawnej odpowiedzi jest wynikiem tasowania |
| `quiz` | opcje tasowane; gdy poprawna odpowiedź jest liczbą, generator dopycha wabiki do **czterech** napisów: −n (albo n+3, gdy n=0), n+4, n−5, n+7, n−3, oraz 0 (albo 2, gdy n=0) |

Narracja wstawia wylosowany wektor: `{fmt(P)}` to współrzędne, `{combo(t)}` to zapis typu `2i − k`.

Po każdym ćwiczeniu (nie po egzaminie) dokleja się menu: **Jeszcze raz**, **Następne ćwiczenie**, **Sala**. Ostatnie ćwiczenie modułu nie ma „następnego”.

## Z którymi elementami jest problem

Gest i widget, które silnik już rysuje, da się zapisać nazwą — tak jak w lekcji. Poniżej jest lista tego, czego **nie** da się uczciwie złożyć z samego `gen(int)` / `gen(float)` i stałego `goal.id`.

### Da się zapisać wprost

Gest: `touch`, `touch-any`, `touch-all` (kolejność znaczeniowa), `snap`, `place`, `length`, `lambda`, `dot-value`, `area-value`, `triple-volume`, `continue`, `menu`, oraz `quiz` o stałej liście odpowiedzi (3.2, 3.5, 5.6, egzamin e6 A, e7, e9 A, e10 A i B).

Widget: `integerSnap`, `guideRadius`, `lambdaControl`, `angleControl`, `matrix` (podświetlenie przekątnej), `hideReadouts`, `rightHand`, `parallelogram`, `parallelepiped`, `sarrus`, `chips`, `plane`, `snaps`, `sumGhost`, `formula`, `board`. Ograniczenie strzałki: `place`, `tip`, `scale`, `orbit`.

### 1. Identyfikator celu po tasowaniu

Gest `touch` jest znany. Nieznane z góry jest `id` obiektu: `c3`, `p5`. Indeks powstaje, gdy pula kandydatów (cel + wabiki) zostanie potasowana. W szablonie cel brzmi „kandydat równy wektorowi wynikowemu”, a nie „dotknij c3”. To samo dotyczy `touch-any` w ćwiczeniu 2.5 (normalna albo wektor przeciwny — dwa indeksy w potasowanej puli).

### 2. Quiz z tasowanym indeksem i doliczanymi wabikami

Gdy `quiz()` tasuje opcje, pole `correct: 2` w pliku byłoby kłamstwem: dwójka jest pozycją po tasowaniu. Dotyczy 3.4, 4.3b, 5.3b, 5.4, 5.5d, quizów 5.5 oraz egzaminu e5 B/C, e6 B/C, e8 C, e9 B/C, e10 C.

Osobny kłopot: długość w e5 B/C bywa niewymierna. Na przycisku ląduje napis z dwoma miejscami po przecinku, a nie surowa liczba z `gen`.

### 3. Losowanie z odrzuceniem

`gen(int, -3, 3)` na trzech składowych dopuszcza wektor zerowy, parę równoległą i pole √n. Kod odrzuca takie losy. Predykat trzeba zapisać obok przedziału (tabela wyżej). Najciaśniejszy przypadek to ćwiczenie 4.2: wabik nie może być brakującym czynnikiem **ani** dawać tego samego a × b. To warunek na wygenerowany wektor, nie zakres.

### 4. Inny kształt pytania na ścieżce, nie tylko inne liczby

Egzamin A jest inną sceną niż B i C. Przykład e8: A każe dotknąć strzałki wystającej z planszy przy stałych a=(2,0,0), b=(0,2,0); B każe wskazać a × b wśród wabików; C każe wybrać współrzędne w quizie i pokazuje Sarrusa. Jeden krok z `gen` na współrzędnych zgubiłby gest.

To samo w e1 (6 kropek na planszy albo 8 punktów w R³), e5 (wskaż strzałkę albo policz długość), e6 (relacja jakościowa albo liczba a · b), e9 (pytanie o kąt prosty albo wartość pola), e10 (czy pudełko jest płaskie, czy współpłaszczyznowość, czy liczba [a, b, c]).

### 5. Geometria pochodna, nie los

- Start grota (`startTip`) omija punkt docelowy, żeby krok nie był zaliczony od razu. Ćwiczenie 1.2 dodatkowo odsuwa grot od pierścienia Q, gdy odległość spadnie poniżej 0.55.
- Płaszczyzna w 2.5: osie u, w to unormowany iloczyn wektorowy normalnej, długość 2.4. Widget `plane` ma nazwę. Współrzędne u, w nie są `gen(float, -2, 2)`.
- Kąt w 3.3 i pole w 4.5: długości są zablokowane, uczeń kręci orbitą. Liczba docelowa jest z `gen(choice)`, pozycja startowa jest tak dobrana, żeby cel nie był już spełniony.
- Ćwiczenie 3.1: start b to (0,1,0), a gdy iloczyn skalarny jest już blisko celu (różnica < 0.4), start przeskakuje na (0,0,1), potem na (1,1,0).

### 6. Rzut monetą

`gen(coin, 0.5)` wybiera gałąź, nie liczbę z kratki: ćwiczenie 5.1 (c = a+b albo trzeci niezależny wektor), egzamin e3 na ścieżce B (a+b albo a−b), e10 A (pudełko płaskie albo nie), e10 B (współpłaszczyznowość z progiem 0.45).

### 7. Gest albo widget, którego silnik nie ma

Nowy `goal.type` albo nowy rysunek sceny wymaga kodu w `src/store/session.ts` i w rendererze — tak samo jak w lekcjach. Gest `play-motion` jest w teorii kinematyki (ruch krzywoliniowy). Sam opis w pliku ćwiczeń nie rysuje śladu okręgu, spirali ani prostej — to nadal liczy kod sceny.

Kolejność etykiet Sarrusa (4.3, 5.3) jest do zapisania: `chips` są tasowane wizualnie, a `touch-all` wymaga stałej kolejności aₓ…a_z, bₓ…b_z, (cₓ…c_z). Rozdzielenie „kolejność na ekranie” od „kolejność zaliczenia” jest w szablonie. Silnik musi tę różnicę już znać.
