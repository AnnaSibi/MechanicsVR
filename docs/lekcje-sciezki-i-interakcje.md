# Lekcje — trzy ścieżki narracji i tabela interakcji

Dokument do korekty ze studentami. Każdy krok ma **tę samą scenę i ten sam gest**, inne słowa na ścieżkach A / B / C.

- **A — młodzież:** plansza, strzałka, klocek, ramka, pudełko; bez wzorów i żargonu tomu.
- **B — student:** TTS ze scenariusza v4.0 słowo w słowo. W module 3: „tabela dziewięciu iloczynów”, **bez słowa „tensor”**. Nigdy „odwrotny” — tylko **przeciwny**.
- **C — student+:** język tomu (wersory, a⊗b i ślad, biwektor a∧b, Sarrus, iloczyn mieszany).

Kolumny **A≠B** / **B≠C** w tabeli spisu mówią, czy teksty naprawdę się różnią. Pole *Korekta* pod kartą zostaw puste albo wpisz poprawkę.

Źródło: `src/curriculum/module1.ts` … `module5.ts`. Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: moduły 1–5 — Maria Bogusz; pozostałe moduły — puste.

## Legenda celów (silnik)

| Typ celu | Co zalicza krok |
|---|---|
| `continue` | przeczytaj i Dalej |
| `touch` | klik / laser na jednym obiekcie |
| `touch-any` | dowolny z listy (np. normalna albo przeciwna) |
| `touch-all` | wszystkie, czasem w kolejności |
| `snap` | przeciągnij ogon lub grot do świecącego pierścienia |
| `place` | ustaw grot / punkt na współrzędnych |
| `lambda` | suwak lub grot, wartość λ |
| `length` | ustaw długość wektora |
| `quiz` | wybór spośród opcji |
| `dot-zero` / `dot-value` | iloczyn skalarny na żywo |
| `angle` | kąt między wektorami |
| `product-xx` | komórka aₓbₓ |
| `orientation` | równoległe albo prostopadłe |
| `toggle-antisym` | włącz antysymetrię kratki |
| `moved-both` | porusz grotami a i b |
| `area-extrema` | max pole, potem min |
| `swap-cross` | włącz b×a |
| `triple-volume` | objętość / znak / zero |
| `permutation` | wypróbuj kolejności (a×b)·c |
| `components` | ustaw składowe |
| `area-value` | pole równoległoboku (długość a×b) |

## Spis ścieżek

- **Ścieżka A (Młodzież).** Jeden obraz na krok, drugie zdanie to polecenie gestu. Bez wzorów i żargonu: plansza, strzałka, klocek, pudełko.
- **Ścieżka B (Student).** TTS ze scenariusza v4.0 słowo w słowo. W module 3 tabela dziewięciu iloczynów — bez słowa „tensor”.
- **Ścieżka C (Student+).** Język tomu: wersory, a⊗b i ślad, biwektor a∧b, Sarrus, iloczyn mieszany i orientacja trójki.

## Moduł 1 — Wektory w R²

Konsultacje studenckie: Maria Bogusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `1.1.01` | 1.1 Układ R² | Aktywacja laboratorium | auto | `none` | automatycznie | — | — |
| `1.1.02` | 1.1 Układ R² | Dotknij początku układu | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | tak |
| `1.1.03` | 1.1 Układ R² | Początek O | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.04` | 1.1 Układ R² | Oś X | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.05` | 1.1 Układ R² | Dotknij osi X | goal | `touch` | dotknij wskazany obiekt (id: axis-x) | — | tak |
| `1.1.06` | 1.1 Układ R² | Podziałka osi X | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.07` | 1.1 Układ R² | Oś Y | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.08` | 1.1 Układ R² | Dotknij osi Y | goal | `touch` | dotknij wskazany obiekt (id: axis-y) | — | tak |
| `1.1.09` | 1.1 Układ R² | Współrzędne punktu | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.10` | 1.1 Układ R² | Wybierz punkt x = 2 | goal | `touch-any` | wybierz właściwy punkt (id: p1 \| p2) | tak | tak |
| `1.1.11` | 1.1 Układ R² | Wskaż punkt (−2, −1) | goal | `touch` | dotknij wskazany obiekt (id: p5) | tak | tak |
| `1.1.12` | 1.1 Układ R² | Koniec 1.1 | explore | `continue` | przeczytaj i idź dalej | — | tak |
| `1.2.01` | 1.2 Definicja wektora | Aktywacja 1.2 | auto | `none` | automatycznie | — | — |
| `1.2.02` | 1.2 Definicja wektora | Zlokalizuj punkt (2, 3) | goal | `touch` | dotknij wskazany obiekt (id: p1) | tak | — |
| `1.2.04` | 1.2 Definicja wektora | Wektor zaczepiony | goal | `touch` | dotknij wskazany obiekt (id: hooked) | tak | tak |
| `1.2.05` | 1.2 Definicja wektora | Składowa Y | goal | `touch` | dotknij wskazany obiekt (id: comp-y) | tak | tak |
| `1.2.06` | 1.2 Definicja wektora | Składowa X | goal | `touch` | dotknij wskazany obiekt (id: comp-x) | tak | tak |
| `1.2.07` | 1.2 Definicja wektora | Moduł wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.2.08` | 1.2 Definicja wektora | Wektor ślizgowy | goal | `snap` | przeciągnij do świecącego pierścienia (sliding → slide-zone). Scena: ślizgowy: ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `1.2.09` | 1.2 Definicja wektora | Wektor swobodny | goal | `snap` | przeciągnij do świecącego pierścienia (free → free-zone). Scena: swobodny: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.2.10` | 1.2 Definicja wektora | Koniec 1.2 | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `1.3.01` | 1.3 Skalowanie | Wprowadzenie do skalowania | explore | `continue` | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `1.3.02` | 1.3 Skalowanie | Skalowanie λ > 0 | goal | `snap` | przeciągnij do świecącego pierścienia (scaled-a → tip-plus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.3.03` | 1.3 Skalowanie | Liczba ujemna | goal | `snap` | przeciągnij do świecącego pierścienia (scaled-a → tip-minus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.3.04` | 1.3 Skalowanie | Wektor przeciwny | goal | `snap` | przeciągnij do świecącego pierścienia (scaled-a → tip-reverse). Scena: suwak λ; −a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.3.05` | 1.3 Skalowanie | Koniec 1.3 | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.4.01` | 1.4 Dodawanie | Wprowadzenie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.4.02` | 1.4 Dodawanie | Metoda trójkąta | goal | `snap` | przeciągnij do świecącego pierścienia (b → b-right). Scena: b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.4.02b` | 1.4 Dodawanie | Wynik a + b | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.4.03` | 1.4 Dodawanie | a + (−a) → zero | goal | `snap` | przeciągnij do świecącego pierścienia (neg-a → neg-on-a). Scena: −a: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.4.04` | 1.4 Dodawanie | Wektor zerowy | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | tak |
| `1.4.05` | 1.4 Dodawanie | Odejmowanie = dodaj przeciwny | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → negb-right). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.4.06` | 1.4 Dodawanie | Wskaż a − b | goal | `touch` | dotknij wskazany obiekt (id: diff) | tak | tak |
| `1.4.07` | 1.4 Dodawanie | Koniec Modułu 1 | explore | `continue` | przeczytaj i idź dalej | tak | tak |

### Karty kroków (A / B / C)

### 1.1.01 — Aktywacja laboratorium

| | |
|---|---|
| Lp. | 1 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | auto |
| Cel (silnik) | `none` |
| Interakcja | automatycznie |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> 

**B — student (TTS v4.0)**

> 

**C — student+ (tom)**

> 

_Korekta (A / B / C / interakcja):_

---

### 1.1.02 — Dotknij początku układu

| | |
|---|---|
| Lp. | 2 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij złotej sfery w środku — to początek układu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zacznij od tego punktu. To O — miejsce, od którego liczymy wszystko na planszy. Dotknij go.

**B — student (TTS v4.0)**

> To jest początek układu, punkt O. Stąd liczymy wszystkie współrzędne. Dotknij go.

**C — student+ (tom)**

> Witaj w wirtualnym laboratorium. Ten punkt to początek układu współrzędnych, oznaczany literą O (origin). Dotknij go, aby wyruszyć ku R².

_Korekta (A / B / C / interakcja):_

---

### 1.1.03 — Początek O

| | |
|---|---|
| Lp. | 3 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> To O — miejsce, od którego liczymy wszystko na planszy.

**B — student (TTS v4.0)**

> To jest początek układu, punkt O. Stąd liczymy wszystkie współrzędne.

**C — student+ (tom)**

> Ten punkt to początek układu współrzędnych, oznaczany często literą O (origin). Jest to punkt odniesienia dla wszystkich obiektów w tej przestrzeni.

_Korekta (A / B / C / interakcja):_

---

### 1.1.04 — Oś X

| | |
|---|---|
| Lp. | 4 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś X leży poziomo. W prawo rosną liczby dodatnie, w lewo — ujemne.

**B — student (TTS v4.0)**

> Oś X jest pozioma i biegnie w obie strony — leżą na niej liczby rzeczywiste.

**C — student+ (tom)**

> Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.

_Korekta (A / B / C / interakcja):_

---

### 1.1.05 — Dotknij osi X

| | |
|---|---|
| Lp. | 5 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: axis-x) |
| A ≠ B | nie |
| B ≠ C | tak |
| Hint | Czerwona pozioma oś — kliknij lub dotknij laserem. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij osi X.

**B — student (TTS v4.0)**

> Dotknij osi X.

**C — student+ (tom)**

> Dotknij osi X — poziomej osi układu kartezjańskiego.

_Korekta (A / B / C / interakcja):_

---

### 1.1.06 — Podziałka osi X

| | |
|---|---|
| Lp. | 6 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś X leży poziomo. W prawo rosną liczby dodatnie, w lewo — ujemne.

**B — student (TTS v4.0)**

> Oś X jest pozioma i biegnie w obie strony — leżą na niej liczby rzeczywiste.

**C — student+ (tom)**

> Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.

_Korekta (A / B / C / interakcja):_

---

### 1.1.07 — Oś Y

| | |
|---|---|
| Lp. | 7 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś Y stoi pionowo, prosto do osi X. Razem robią kratkę planszy.

**B — student (TTS v4.0)**

> Oś Y stoi prostopadle do osi X. Razem tworzą płaszczyznę R².

**C — student+ (tom)**

> Oś Y jest prostopadła do osi X. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych — układ kartezjański.

_Korekta (A / B / C / interakcja):_

---

### 1.1.08 — Dotknij osi Y

| | |
|---|---|
| Lp. | 8 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: axis-y) |
| A ≠ B | nie |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij osi Y.

**B — student (TTS v4.0)**

> Dotknij osi Y.

**C — student+ (tom)**

> Dotknij osi Y — pionowej osi układu kartezjańskiego.

_Korekta (A / B / C / interakcja):_

---

### 1.1.09 — Współrzędne punktu

| | |
|---|---|
| Lp. | 9 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Każde pole planszy ma dwie liczby: najpierw w bok, potem w górę albo w dół.

**B — student (TTS v4.0)**

> Każdy punkt na płaszczyźnie zapisujemy parą liczb (x, y).

**C — student+ (tom)**

> W dwuwymiarowym układzie punkt reprezentowany jest przez parę współrzędnych x i y.

_Korekta (A / B / C / interakcja):_

---

### 1.1.10 — Wybierz punkt x = 2

| | |
|---|---|
| Lp. | 10 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch-any` |
| Interakcja | wybierz właściwy punkt (id: p1 \| p2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Szukamy punktu leżącego na pionowej prostej x = 2. |
| Wzór na tablicy | — |
| Po błędzie | To nie jest punkt o współrzędnej x = 2. Spróbuj ponownie. |

**A — młodzież**

> Najpierw idź w bok. Wybierz pole, które ma pierwszą liczbę równą 2.

**B — student (TTS v4.0)**

> Pierwsza liczba pary to x. Wybierz punkt o współrzędnej x = 2.

**C — student+ (tom)**

> Pierwsza współrzędna to x. Wybierz punkt leżący na prostej x = 2.

_Korekta (A / B / C / interakcja):_

---

### 1.1.11 — Wskaż punkt (−2, −1)

| | |
|---|---|
| Lp. | 11 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p5) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Trzeci oktant płaszczyzny: x ujemne, y ujemne. |
| Wzór na tablicy | — |
| Po błędzie | To nie jest poprawny punkt. |

**A — młodzież**

> Wskaż pole (−2, −1). Ujemne liczby leżą na lewo i w dół od O.

**B — student (TTS v4.0)**

> Każdy punkt na płaszczyźnie zapisujemy parą liczb (x, y). Dotknij punktu (−2, −1).

**C — student+ (tom)**

> W dwuwymiarowym układzie punkt reprezentowany jest przez parę współrzędnych x i y. Np. x minus dwa i y minus jeden. Dotknij odpowiadający temu punkt.

_Korekta (A / B / C / interakcja):_

---

### 1.1.12 — Koniec 1.1

| | |
|---|---|
| Lp. | 12 / 34 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | nie |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Brawo, mamy już za sobą podstawy. Przejdziemy teraz do definicji wektorów.

**B — student (TTS v4.0)**

> Brawo, mamy już za sobą podstawy. Przejdziemy teraz do definicji wektorów.

**C — student+ (tom)**

> Mamy już za sobą podstawy. Przejdziemy teraz do definicji wektorów.

_Korekta (A / B / C / interakcja):_

---

### 1.2.01 — Aktywacja 1.2

| | |
|---|---|
| Lp. | 13 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | auto |
| Cel (silnik) | `none` |
| Interakcja | automatycznie |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> 

**B — student (TTS v4.0)**

> 

**C — student+ (tom)**

> 

_Korekta (A / B / C / interakcja):_

---

### 1.2.02 — Zlokalizuj punkt (2, 3)

| | |
|---|---|
| Lp. | 14 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p1) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest poprawny punkt. |

**A — młodzież**

> Zlokalizuj pole o liczbach dwa i trzy.

**B — student (TTS v4.0)**

> Zlokalizuj punkt o współrzędnych dwa i trzy.

**C — student+ (tom)**

> Zlokalizuj punkt o współrzędnych dwa i trzy.

_Korekta (A / B / C / interakcja):_

---

### 1.2.04 — Wektor zaczepiony

| | |
|---|---|
| Lp. | 15 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: hooked) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wektor zaczepiony w O.** a = (2, 3) |
| Po błędzie | — |

**A — młodzież**

> Połącz O z tym polem. Ta strzałka jest przyklejona do startu — to wektor zaczepiony. Dotknij go.

**B — student (TTS v4.0)**

> Strzałka z O do (2, 3) to wektor zaczepiony: ma ustalony początek. Zapisujemy go a = (2, 3). Dotknij go.

**C — student+ (tom)**

> Jeżeli ten punkt połączymy z początkiem układu, otrzymamy wektor zaczepiony w tym punkcie. Dotknij wektor.

_Korekta (A / B / C / interakcja):_

---

### 1.2.05 — Składowa Y

| | |
|---|---|
| Lp. | 16 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: comp-y) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (aₓ, aᵧ) = (2, 3) |
| Po błędzie | — |

**A — młodzież**

> Wektor traktujemy jak krok po planszy. Opisuje go kierunek, czyli linia, po której się poruszamy, zwrot, który mówi, w którą stronę po linii idziemy oraz długość kroku. Możemy go podzielić na składowe, które mówią o ruchu w poziomie i pionie, np. 2 w prawo i 3 w górę. Dotknij pionowej składowej wektora o długości |y|.

**B — student (TTS v4.0)**

> Wektor w 2D jest zbiorem punktów między punktem zaczepienia a końcem. Najczęściej przedstawiamy go jako strzałkę i opisujemy dwiema liczbami — składowymi x oraz y. Dotknij pionowej składowej o długości |y|.

**C — student+ (tom)**

> Wektor to uporządkowana para punktów opisująca przemieszczenie lub wielkość skierowaną. Charakteryzują go kierunek, czyli prosta, w której wektor się zawiera, zwrot oraz moduł. Definiujemy go przez dwie liczby — przesunięcia między punktem początkowym a końcowym względem osi x oraz y. Dotknij pionowej składowej wektora o długości |y|.

_Korekta (A / B / C / interakcja):_

---

### 1.2.06 — Składowa X

| | |
|---|---|
| Lp. | 17 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: comp-x) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij poziomej części kroku — tej w bok.

**B — student (TTS v4.0)**

> Dotknij poziomej składowej o długości |x|.

**C — student+ (tom)**

> Dotknij poziomej składowej wektora o długości |x|.

_Korekta (A / B / C / interakcja):_

---

### 1.2.07 — Moduł wektora

| | |
|---|---|
| Lp. | 18 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Twierdzenie Pitagorasa.** \|a\| = √(2² + 3²) = √13 |
| Po błędzie | — |

**A — młodzież**

> Długość kroku liczymy z dwóch przyprostokątnych. Dla a = (3, 4) trójkąt 3–4–5 daje długość 5. Tu a = (2, 3).

**B — student (TTS v4.0)**

> Długość wektora liczymy ze wzoru |a| = √(ax² + ay²).

**C — student+ (tom)**

> Długość wektora zaczepionego (moduł) wyznaczamy z długości składowych x i y oraz twierdzenia Pitagorasa.

_Korekta (A / B / C / interakcja):_

---

### 1.2.08 — Wektor ślizgowy

| | |
|---|---|
| Lp. | 19 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (sliding → slide-zone). Scena: ślizgowy: ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć trzon strzałki. Wolno jej jechać wyłącznie po różowej prostej — do świecącego pierścienia. |
| Wzór na tablicy | 1 stopień swobody: ruch wzdłuż linii działania |
| Po błędzie | — |

**A — młodzież**

> Wektorem ślizgowym nazywamy krok, który możemy wykonywać tylko wzdłuż określonej linii. Przesuń go wzdłuż tej linii.

**B — student (TTS v4.0)**

> Wektor ślizgowy (przesuwny) można przesuwać wzdłuż linii prostej. Przykład: wektor przyspieszenia. Przesuń go wzdłuż linii działania.

**C — student+ (tom)**

> Wektor ślizgowy, lub inaczej przesuwny, to taki wektor, który możemy swobodnie przesuwać wzdłuż linii prostej. Przesuń go wzdłuż linii działania.

_Korekta (A / B / C / interakcja):_

---

### 1.2.09 — Wektor swobodny

| | |
|---|---|
| Lp. | 20 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (free → free-zone). Scena: swobodny: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć i przenieś strzałkę równolegle — kierunek zostaje zamrożony. |
| Wzór na tablicy | Translacja równoległa: \|a\|, kierunek i zwrot stałe |
| Po błędzie | — |

**A — młodzież**

> Tę samą strzałkę wolno przesunąć na inne pole. Długość i kierunek zostają — to wektor swobodny. Przesuń go.

**B — student (TTS v4.0)**

> Wektor swobodny wolno przesunąć w inne miejsce. Długość, kierunek i zwrot zostają bez zmian. Przesuń go.

**C — student+ (tom)**

> Wektor swobodny to taki, który możemy swobodnie przemieszczać w przestrzeni, ale jego długość, kierunek i zwrot pozostają niezmienne. Złap wektor i przesuń go w przestrzeni.

_Korekta (A / B / C / interakcja):_

---

### 1.2.10 — Koniec 1.2

| | |
|---|---|
| Lp. | 21 / 34 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Gratuluję, poznałeś definicję wektora i potrafisz rozróżnić wektor zaczepiony, ślizgowy i swobodny. Przejdziemy teraz do podstawowych operacji na wektorach — skalowania i sumowania.

**B — student (TTS v4.0)**

> Gratulacje — znasz definicję wektora i rozróżniasz zaczepiony, ślizgowy i swobodny. Dalej: skalowanie i sumowanie.

**C — student+ (tom)**

> Gratulacje — znasz definicję wektora i rozróżniasz zaczepiony, ślizgowy i swobodny. Dalej: skalowanie i sumowanie.

_Korekta (A / B / C / interakcja):_

---

### 1.3.01 — Wprowadzenie do skalowania

| | |
|---|---|
| Lp. | 22 / 34 |
| Sekcja | 1.3 Skalowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | λa = (λ aₓ, λ aᵧ) |
| Po błędzie | — |

**A — młodzież**

> Teraz suwak będzie wydłużał i skracał krok.

**B — student (TTS v4.0)**

> W tej części nauczymy się skalowania wektorów.

**C — student+ (tom)**

> W tej części nauczymy się skalowania wektorów — mnożenia przez skalar λ.

_Korekta (A / B / C / interakcja):_

---

### 1.3.02 — Skalowanie λ > 0

| | |
|---|---|
| Lp. | 23 / 34 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-plus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot cyjanowej strzałki i wyciągnij ją do świecącego pierścienia (λ ≈ 2). |
| Wzór na tablicy | λ > 0  →  ten sam zwrot, inna długość |
| Po błędzie | — |

**A — młodzież**

> Suwak w plus wydłuża krok, nie zmieniając strony. Ustaw λ = 2.

**B — student (TTS v4.0)**

> Mnożenie przez liczbę λ zmienia długość wektora, a zwrot zostaje. Ustaw λ = 2.

**C — student+ (tom)**

> Skalowaniem nazywamy mnożenie wektora przez skalar. Zmienia ono normę wektora, ale zachowuje jego kierunek. Ustaw λ = 2.

_Korekta (A / B / C / interakcja):_

---

### 1.3.03 — Liczba ujemna

| | |
|---|---|
| Lp. | 24 / 34 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-minus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przeciągnij grot przez początek układu, na ujemną półprostą. |
| Wzór na tablicy | λ < 0  →  ten sam kierunek, przeciwny zwrot |
| Po błędzie | — |

**A — młodzież**

> Suwak na minus odwraca krok: ta sama linia, druga strona. Ustaw wartość ujemną.

**B — student (TTS v4.0)**

> Gdy λ jest ujemna, zwrot odwraca się, ale prosta zostaje ta sama. Ustaw wartość ujemną na suwaku.

**C — student+ (tom)**

> Pomnożenie wektora przez liczbę ujemną powoduje odwrócenie jego zwrotu, ale zachowanie kierunku.

_Korekta (A / B / C / interakcja):_

---

### 1.3.04 — Wektor przeciwny

| | |
|---|---|
| Lp. | 25 / 34 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-reverse). Scena: suwak λ; −a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | −a = (−1) · a |
| Po błędzie | — |

**A — młodzież**

> Krok wstecz o tej samej długości to wektor przeciwny. Ustaw λ = −1.

**B — student (TTS v4.0)**

> Wektor przeciwny to (−1)·a, czyli −a. Ma tę samą długość i kierunek, a zwrot przeciwny.

**C — student+ (tom)**

> Wektor przeskalowany przez wartość minus jeden nazywamy wektorem przeciwnym do wektora początkowego.

_Korekta (A / B / C / interakcja):_

---

### 1.3.05 — Koniec 1.3

| | |
|---|---|
| Lp. | 26 / 34 |
| Sekcja | 1.3 Skalowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Suwak umie wydłużyć, skrócić albo odwrócić krok. Dalej: dokładanie kroków.

**B — student (TTS v4.0)**

> W tym rozdziale nauczyliśmy się skalowania wektora. Dalej: dodawanie i odejmowanie.

**C — student+ (tom)**

> W tym rozdziale nauczyliśmy się skalowania dwuwymiarowego wektora. Dalej: dodawanie i odejmowanie.

_Korekta (A / B / C / interakcja):_

---

### 1.4.01 — Wprowadzenie

| | |
|---|---|
| Lp. | 27 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2, 1) |
| Po błędzie | — |

**A — młodzież**

> Teraz dołożymy drugi krok na koniec pierwszego.

**B — student (TTS v4.0)**

> W tej części nauczymy się dodawania i odejmowania wektorów.

**C — student+ (tom)**

> W tej części nauczymy się dodawania i odejmowania wektorów — metoda trójkąta i wektor przeciwny.

_Korekta (A / B / C / interakcja):_

---

### 1.4.02 — Metoda trójkąta

| | |
|---|---|
| Lp. | 28 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (b → b-right). Scena: b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć jasną kulkę na wektorze b i dociągnij ogon do grotu a (świecący pierścień). Zielona strzałka pokazuje sumę. |
| Wzór na tablicy | a + b = (aₓ + bₓ, aᵧ + bᵧ) |
| Po błędzie | — |

**A — młodzież**

> Dołóż drugi krok na koniec pierwszego. Razem dają jeden duży krok — sumę. Przeciągnij b na koniec a.

**B — student (TTS v4.0)**

> Sumę wektorów liczymy, dodając osobno składowe wzdłuż osi. Graficznie widać to w metodzie trójkąta: początek b kładziemy na końcu a.

**C — student+ (tom)**

> Rachunkowo dodawanie polega na dodaniu odpowiednich składowych, a graficznie korzystamy z metody trójkąta. Chwyć wektor b i przeciągnij go na koniec wektora a.

_Korekta (A / B / C / interakcja):_

---

### 1.4.02b — Wynik a + b

| | |
|---|---|
| Lp. | 29 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (2+1, 1+2) = (3, 3) |
| Po błędzie | — |

**A — młodzież**

> Z dwóch kroków złóż ramkę. Przekątna ramki to ta sama suma.

**B — student (TTS v4.0)**

> Ta sama suma jest przekątną równoległoboku zbudowanego na wektorach a i b.

**C — student+ (tom)**

> Ta sama suma jest przekątną równoległoboku zbudowanego na wektorach a i b — druga metoda graficzna obok trójkąta. Dla a = (2, 1) i b = (1, 2) otrzymujemy a + b = (3, 3).

_Korekta (A / B / C / interakcja):_

---

### 1.4.03 — a + (−a) → zero

| | |
|---|---|
| Lp. | 30 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-a → neg-on-a). Scena: −a: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + (−a) = 0 |
| Po błędzie | — |

**A — młodzież**

> Krok w przód i taki sam wstecz — wracasz na start. To wektor zerowy: początek i koniec w jednym punkcie.

**B — student (TTS v4.0)**

> Suma wektora i wektora do niego przeciwnego jest wektorem zerowym: a + (−a) = 0.

**C — student+ (tom)**

> Gdy dodamy do siebie wektory przeciwne, otrzymamy wektor zerowy.

_Korekta (A / B / C / interakcja):_

---

### 1.4.04 — Wektor zerowy

| | |
|---|---|
| Lp. | 31 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 0 = (0, 0) |
| Po błędzie | — |

**A — młodzież**

> Wektor zerowy ma pokrywające się początek i koniec. Dotknij O.

**B — student (TTS v4.0)**

> Wektor zerowy ma pokrywający się początek i koniec. Jego długość wynosi zero i nie wyznacza żadnego kierunku. Dotknij O.

**C — student+ (tom)**

> Wektor zerowy ma pokrywające się początek i koniec. Dotknij początek układu reprezentujący wektor zerowy.

_Korekta (A / B / C / interakcja):_

---

### 1.4.05 — Odejmowanie = dodaj przeciwny

| | |
|---|---|
| Lp. | 32 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → negb-right). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a − b = a + (−b) |
| Po błędzie | — |

**A — młodzież**

> Żeby odjąć b, odwróć ten krok i dołóż go na koniec a.

**B — student (TTS v4.0)**

> Różnica wektorów to suma z wektorem przeciwnym: a − b = a + (−b).

**C — student+ (tom)**

> Odjęcie wektora jest równoważne dodaniu wektora przeciwnego.

_Korekta (A / B / C / interakcja):_

---

### 1.4.06 — Wskaż a − b

| | |
|---|---|
| Lp. | 33 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: diff) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a − b = (2−1, 1−2) = (1, −1) |
| Po błędzie | To nie jest wektor różnicy. Szukamy przekątnej od O do końca −b. |

**A — młodzież**

> Wskaż a − b — duży krok po odwróceniu b.

**B — student (TTS v4.0)**

> Wskaż wektor a − b.

**C — student+ (tom)**

> Zlokalizuj i dotknij wektora będącego różnicą a i b.

_Korekta (A / B / C / interakcja):_

---

### 1.4.07 — Koniec Modułu 1

| | |
|---|---|
| Lp. | 34 / 34 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Koniec planszy. Dalej: pokój z trzecią osią. Brawo!

**B — student (TTS v4.0)**

> Na tym kończymy R². W kolejnym module — przestrzeń R³ i wersory. Gratulacje!

**C — student+ (tom)**

> Na tym kończymy wprowadzenie do R² i podstaw wektorów. W kolejnym module — układ trójwymiarowy i wersory. Gratulacje!

_Korekta (A / B / C / interakcja):_

---

## Moduł 2 — Wektory w R³ i wersory

Konsultacje studenckie: Maria Bogusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `2.1.01` | 2.1 Układ R³ | Z R² do R³ | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.1.02` | 2.1 Układ R³ | Powstanie osi Z | explore | `continue` | przeczytaj i idź dalej. Scena: reguła prawej dłoni | tak | tak |
| `2.1.03` | 2.1 Układ R³ | Rozpoznanie osi Z | goal | `touch` | dotknij wskazany obiekt (id: axis-z) | tak | tak |
| `2.1.04` | 2.1 Układ R³ | Współrzędne punktu P | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.1.05` | 2.1 Układ R³ | Wskaż punkt P | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `2.1.06` | 2.1 Układ R³ | Ujemna współrzędna Z | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.1.07` | 2.1 Układ R³ | Wskaż punkt Q | goal | `touch` | dotknij wskazany obiekt (id: Q) | tak | tak |
| `2.1.08` | 2.1 Układ R³ | Ustaw punkt R | goal | `place` | przenieś punkt do celu (R-handle → (1, -2, 2), tolerancja 0.45). Scena: ślizg punktu: punkt | tak | — |
| `2.1.09` | 2.1 Układ R³ | Podsumowanie R³ | explore | `continue` | przeczytaj i idź dalej. Scena: reguła prawej dłoni | tak | tak |
| `2.2.01` | 2.2 Typy wektorów | Sześć stopni swobody | goal | `snap` | przeciągnij do świecącego pierścienia (full → full-zone). Scena: obiekt: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.2.02` | 2.2 Typy wektorów | Ustalenie kierunku | goal | `snap` | przeciągnij do świecącego pierścienia (free → free-zone). Scena: v: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.2.03` | 2.2 Typy wektorów | Wektor swobodny i biwektor | goal | `touch` | dotknij wskazany obiekt (id: bivector-free) | tak | tak |
| `2.2.04` | 2.2 Typy wektorów | Przenoszenie wektora swobodnego | goal | `snap` | przeciągnij do świecącego pierścienia (free → carry-zone). Scena: v: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.2.05` | 2.2 Typy wektorów | Współrzędne wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.2.06` | 2.2 Typy wektorów | Trzy składowe | goal | `touch-all` | dotknij wszystkie wskazane obiekty (comp-x, comp-y, comp-z) | tak | — |
| `2.2.07` | 2.2 Typy wektorów | Długość wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.2.08` | 2.2 Typy wektorów | Linia działania | goal | `touch` | dotknij wskazany obiekt (id: line-free). Scena: v: przenieś całą strzałkę | tak | tak |
| `2.2.09` | 2.2 Typy wektorów | Wektor ślizgowy | goal | `snap` | przeciągnij do świecącego pierścienia (sliding → slide-3d). Scena: ślizgowy: ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `2.2.10` | 2.2 Typy wektorów | Wektor zaczepiony | goal | `snap` | przeciągnij do świecącego pierścienia (hooked → hook-A). Scena: zaczepiony: ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `2.2.11` | 2.2 Typy wektorów | Zaczepienie w O | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.2.12` | 2.2 Typy wektorów | Porównanie typów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.3.04` | 2.3 Działania | Dodawanie i odejmowanie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.3.05` | 2.3 Działania | Dodawanie — wykonanie | goal | `snap` | przeciągnij do świecącego pierścienia (b → b-on-a). Scena: b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.3.06` | 2.3 Działania | Wynik dodawania | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.3.07` | 2.3 Działania | Odejmowanie — wykonanie | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → negb-on-a). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.3.08` | 2.3 Działania | Wynik odejmowania | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.01` | 2.4 Wersory osi | Czym jest wersor osi | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.02` | 2.4 Wersory osi | Wersor i | goal | `touch` | dotknij wskazany obiekt (id: i) | tak | tak |
| `2.4.03` | 2.4 Wersory osi | Wersor j | goal | `touch` | dotknij wskazany obiekt (id: j) | tak | tak |
| `2.4.04` | 2.4 Wersory osi | Wersor k | goal | `touch` | dotknij wskazany obiekt (id: k) | tak | tak |
| `2.4.05` | 2.4 Wersory osi | Przypisz etykiety i, j, k | goal | `touch-all` | dotknij wszystkie wskazane obiekty (i, j, k) | tak | tak |
| `2.4.06` | 2.4 Wersory osi | Budowa z klocków-wersorów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.07` | 2.4 Wersory osi | Rozkład na wersory | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.01` | 2.5 Suma w R³ | Dodawanie współczynników | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.02` | 2.5 Suma w R³ | Metoda trójkąta | goal | `snap` | przeciągnij do świecącego pierścienia (b → tri). Scena: b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.03` | 2.5 Suma w R³ | Wynik a + b | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.04` | 2.5 Suma w R³ | Dodanie wektora przeciwnego | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → opp). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.05` | 2.5 Suma w R³ | Wektor zerowy jako suma | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.06` | 2.5 Suma w R³ | Odejmowanie | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → sub). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.07` | 2.5 Suma w R³ | Wynik a − b | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.08` | 2.5 Suma w R³ | Łączność dodawania | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.01` | 2.6 Wersor wektora | Wersor dowolnego wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.02` | 2.6 Wersor wektora | Długość a | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.03` | 2.6 Wersor wektora | Normalizacja | goal | `lambda` | ustaw λ ≈ 0.33 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `2.6.04` | 2.6 Wersor wektora | Wynik normalizacji | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.05` | 2.6 Wersor wektora | Wyjątek: zero | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.06` | 2.6 Wersor wektora | Koniec Modułu 2 | explore | `continue` | przeczytaj i idź dalej | tak | tak |

### Karty kroków (A / B / C)

### 2.1.01 — Z R² do R³

| | |
|---|---|
| Lp. | 1 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotąd chodziliśmy po kartce. Teraz dokładamy trzecią oś — do przodu i do tyłu. Tak powstaje przestrzeń R³.

**B — student (TTS v4.0)**

> Dwie współrzędne opisują płaszczyznę. Żeby wejść w przestrzeń, potrzebujemy trzeciej osi — tak powstaje R³.

**C — student+ (tom)**

> W układzie R² położenie punktu opisują dwie współrzędne. Aby opisać przestrzeń, potrzebujemy trzeciej osi i trzeciej współrzędnej. Taki układ oznaczamy jako R³.

_Korekta (A / B / C / interakcja):_

---

### 2.1.02 — Powstanie osi Z

| | |
|---|---|
| Lp. | 2 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś Z wystaje z kartki i stoi prosto do X i do Y. Układ jest prawoskrętny: palce od X do Y, kciuk pokazuje plus Z.

**B — student (TTS v4.0)**

> Oś Z jest prostopadła do osi X i do osi Y. Układ jest prawoskrętny.

**C — student+ (tom)**

> Przez punkt O przechodzi trzecia oś, oznaczana literą Z. Jest ona prostopadła zarówno do osi X, jak i do osi Y. Trzy osie tworzą prostokątny układ współrzędnych w przestrzeni. Zwróć uwagę: oś Z może być skierowana w dwóch przeciwnych kierunkach. Określa to skrętność układu. W tej symulacji korzystamy z układu prawoskrętnego. Łatwo jest go zapamiętać dzięki regule prawej dłoni: ustaw prawą dłoń tak, aby zgięte palce obracały się od osi X w kierunku osi Y. Wyprostowany kciuk wskaże dodatni kierunek osi Z.

_Korekta (A / B / C / interakcja):_

---

### 2.1.03 — Rozpoznanie osi Z

| | |
|---|---|
| Lp. | 3 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: axis-z) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest oś Z. Szukamy niebieskiej osi, prostopadłej do X i Y. |

**A — młodzież**

> Oś Z wystaje z kartki i stoi prosto do X i do Y. Dotknij osi Z.

**B — student (TTS v4.0)**

> Oś Z jest prostopadła do osi X i do osi Y. Dotknij jej.

**C — student+ (tom)**

> Dotknij osi Z. Jest prostopadła zarówno do osi X, jak i do osi Y.

_Korekta (A / B / C / interakcja):_

---

### 2.1.04 — Współrzędne punktu P

| | |
|---|---|
| Lp. | 4 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | P = (x, y, z) = (2, 1, 3) |
| Po błędzie | — |

**A — młodzież**

> Punkt w pokoju ma trzy liczby: w bok, w górę, w głąb. Tu P = (2, 1, 3).

**B — student (TTS v4.0)**

> Punkt w przestrzeni zapisujemy trójką liczb (x, y, z). Tu P = (2, 1, 3).

**C — student+ (tom)**

> Położenie punktu w R³ opisujemy trzema liczbami zapisanymi w ustalonej kolejności: x, y, z. Punkt P=(2,1,3) ma współrzędną x równą 2, współrzędną y równą 1 i współrzędną z równą 3.

_Korekta (A / B / C / interakcja):_

---

### 2.1.05 — Wskaż punkt P

| | |
|---|---|
| Lp. | 5 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest P. Sprawdź znaki wszystkich trzech współrzędnych. |

**A — młodzież**

> Punkt w pokoju ma trzy liczby: w bok, w górę, w głąb. Wskaż P = (2, 1, 3).

**B — student (TTS v4.0)**

> Punkt w przestrzeni zapisujemy trójką liczb (x, y, z). Wskaż punkt P = (2, 1, 3).

**C — student+ (tom)**

> Położenie punktu w R³ opisujemy trzema liczbami w ustalonej kolejności: x, y, z. Wskaż punkt o współrzędnych P = (2, 1, 3).

_Korekta (A / B / C / interakcja):_

---

### 2.1.06 — Ujemna współrzędna Z

| | |
|---|---|
| Lp. | 6 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Q = (−1, 2, −2) |
| Po błędzie | — |

**A — młodzież**

> Liczby mogą być na minusie. Tu Q = (−1, 2, −2).

**B — student (TTS v4.0)**

> Współrzędne mogą być ujemne. Tu Q = (−1, 2, −2).

**C — student+ (tom)**

> Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q=(−1,2,−2) leży po ujemnej stronie osi X, po dodatniej stronie osi Y i po ujemnej stronie osi Z.

_Korekta (A / B / C / interakcja):_

---

### 2.1.07 — Wskaż punkt Q

| | |
|---|---|
| Lp. | 7 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: Q) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest Q. |

**A — młodzież**

> Liczby mogą być na minusie. Wskaż Q = (−1, 2, −2).

**B — student (TTS v4.0)**

> Współrzędne mogą być ujemne. Wskaż punkt Q = (−1, 2, −2).

**C — student+ (tom)**

> Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q = (−1, 2, −2) leży po ujemnej stronie osi X, po dodatniej Y i po ujemnej Z. Wskaż Q.

_Korekta (A / B / C / interakcja):_

---

### 2.1.08 — Ustaw punkt R

| | |
|---|---|
| Lp. | 8 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (R-handle → (1, -2, 2), tolerancja 0.45). Scena: ślizg punktu: punkt |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | Chwyć ruchomy punkt i dociągnij go do półprzezroczystego celu. |
| Wzór na tablicy | R = (1, −2, 2) |
| Po błędzie | — |

**A — młodzież**

> Przenieś pionek na pole R = (1, −2, 2).

**B — student (TTS v4.0)**

> Przenieś punkt do położenia R = (1, −2, 2).

**C — student+ (tom)**

> Przenieś punkt do położenia R = (1, −2, 2).

_Korekta (A / B / C / interakcja):_

---

### 2.1.09 — Podsumowanie R³

| | |
|---|---|
| Lp. | 9 / 47 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> W pokoju każdy punkt ma trzy liczby. Prawa dłoń pokazuje, w którą stronę sterczy plus Z.

**B — student (TTS v4.0)**

> W R³ każdy punkt jest trójką liczb (x, y, z). Układ jest prawoskrętny: palce od X do Y, kciuk pokazuje plus Z.

**C — student+ (tom)**

> W R³ każdy punkt jest opisany uporządkowaną trójką liczb. Zmiana jednej współrzędnej przesuwa punkt wyłącznie wzdłuż odpowiadającej jej osi. Skrętność układu jest kluczowa: w matematyce i fizyce obowiązuje układ prawoskrętny. Różnica względem układów lewoskrętnych ujawni się później przy znaku iloczynu wektorowego i mieszanego.

_Korekta (A / B / C / interakcja):_

---

### 2.2.01 — Sześć stopni swobody

| | |
|---|---|
| Lp. | 10 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (full → full-zone). Scena: obiekt: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć strzałkę i przenieś jej ogon do świecącego celu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ta strzałka może latać i kręcić się. Przenieś ją we wskazane miejsce.

**B — student (TTS v4.0)**

> Zaczynamy od wektora, który może się dowolnie obracać i przemieszczać. Umieść go we wskazanym miejscu.

**C — student+ (tom)**

> Dowolny obiekt w przestrzeni ma 6 stopni swobody, czyli może się poruszać góra/dół, lewo/prawo, przód/tył oraz obracać wokół każdej z trzech osi. Zaczynamy od wektora, który może się dowolnie obracać i przemieszczać. Umieść wektor we wskazanym miejscu.

_Korekta (A / B / C / interakcja):_

---

### 2.2.02 — Ustalenie kierunku

| | |
|---|---|
| Lp. | 11 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (free → free-zone). Scena: v: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = (1, 2, 2)  — kierunek zamrożony |
| Po błędzie | — |

**A — młodzież**

> Tę samą strzałkę wolno przenieść w inne miejsce pokoju. Długość i strona zostają. Przesuń ją.

**B — student (TTS v4.0)**

> Wektor swobodny wolno przesunąć w inne miejsce. Długość, kierunek i zwrot zostają bez zmian.

**C — student+ (tom)**

> Nakładamy pierwsze ograniczenie: ustalamy stały kierunek i zwrot wektora w przestrzeni. Od tej chwili strzałka nie może się już obracać; może się tylko przesuwać równolegle. Umieść wektor we wskazanym miejscu.

_Korekta (A / B / C / interakcja):_

---

### 2.2.03 — Wektor swobodny i biwektor

| | |
|---|---|
| Lp. | 12 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: bivector-free) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | pole biwektora = \|v\| = 3 |
| Po błędzie | — |

**A — młodzież**

> Przy strzałce widać kartkę w poprzek. Pole kartki to długość strzałki. Dotknij kartki.

**B — student (TTS v4.0)**

> Po ustaleniu kierunku powstał wektor swobodny. Towarzyszy mu płaszczyzna prostopadła do wektora, o polu równym jego długości. Dotknij tej płaszczyzny.

**C — student+ (tom)**

> Po ustaleniu kierunku powstał wektor swobodny. Towarzyszy mu płaszczyzna nazywana biwektorem. Jest ona zorientowana prostopadle do wektora, a jej powierzchnia równa jest jego długości. Aby przejść dalej, dotknij biwektora.

_Korekta (A / B / C / interakcja):_

---

### 2.2.04 — Przenoszenie wektora swobodnego

| | |
|---|---|
| Lp. | 13 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (free → carry-zone). Scena: v: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przenieś strzałkę. Kartka jedzie razem z nią, ale nie kręci się. Dociągnij do celu.

**B — student (TTS v4.0)**

> Poruszaj wektorem. Płaszczyzna jedzie razem z nim; kierunek zostaje. Przenieś wektor do zaznaczonego miejsca.

**C — student+ (tom)**

> Poruszaj wektorem w przestrzeni. Razem z nim podróżuje biwektor. Zwróć uwagę, że ich orientacje pozostają stałe; zmienia się tylko położenie. To właśnie te 3 stopnie swobody, które wektorowi jeszcze zostały po nałożeniu pierwszego więzu. Przenieś cały wektor do zaznaczonego miejsca.

_Korekta (A / B / C / interakcja):_

---

### 2.2.05 — Współrzędne wektora

| | |
|---|---|
| Lp. | 14 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = B − A = (1, 2, 2) |
| Po błędzie | — |

**A — młodzież**

> Składowe to koniec minus start. Dla v = (1, 2, 2) długość wychodzi 3.

**B — student (TTS v4.0)**

> Składowe wektora to różnica współrzędnych końca i początku. Długość liczymy ze wzoru |v| = √(vx² + vy² + vz²). Dla v = (1, 2, 2) wychodzi 3.

**C — student+ (tom)**

> Współrzędne wektora otrzymujemy, odejmując współrzędne początku od współrzędnych końca. Dla A=(−1,0,0) i B=(0,2,2) otrzymujemy v=(1,2,2). Te trzy liczby nie zależą od tego, gdzie wektor jest zaczepiony — opisują jego orientację w przestrzeni.

_Korekta (A / B / C / interakcja):_

---

### 2.2.06 — Trzy składowe

| | |
|---|---|
| Lp. | 15 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (comp-x, comp-y, comp-z) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij kolejno trzech klocków strzałki: w bok, w górę i w głąb.

**B — student (TTS v4.0)**

> Dotknij kolejno składowej X, składowej Y i składowej Z wektora v.

**C — student+ (tom)**

> Dotknij kolejno składowej X, składowej Y i składowej Z wektora v.

_Korekta (A / B / C / interakcja):_

---

### 2.2.07 — Długość wektora

| | |
|---|---|
| Lp. | 16 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|v\| = √(1²+2²+2²) = 3 |
| Po błędzie | — |

**A — młodzież**

> Dla v = (1, 2, 2) długość wychodzi 3 — trzy liczby pod pierwiastkiem.

**B — student (TTS v4.0)**

> Długość liczymy ze wzoru |v| = √(vx² + vy² + vz²). Dla v = (1, 2, 2) wychodzi 3.

**C — student+ (tom)**

> Długość wektora v=(1,2,2) obliczamy z twierdzenia Pitagorasa w przestrzeni: |v| = √(1²+2²+2²) = √9 = 3.

_Korekta (A / B / C / interakcja):_

---

### 2.2.08 — Linia działania

| | |
|---|---|
| Lp. | 17 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: line-free). Scena: v: przenieś całą strzałkę |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przesuń wektor, potem dotknij różowej prostej. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Różowa linia to tor strzałki. Przenieś strzałkę razem z torem, potem dotknij linii.

**B — student (TTS v4.0)**

> Linia działania to prosta, na której leży wektor. Przenieś wektor razem z linią, a następnie dotknij linii.

**C — student+ (tom)**

> Linia działania to prosta, na której leży wektor. Każde przesunięcie wektora swobodnego oznacza w przestrzeni inną prostą. Chwyć trzon i swobodnie przenieś wektor razem z jego linią działania, a następnie dotknij linii. Wektor ślizgowy będzie mógł poruszać się tylko po tej prostej.

_Korekta (A / B / C / interakcja):_

---

### 2.2.09 — Wektor ślizgowy

| | |
|---|---|
| Lp. | 18 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (sliding → slide-3d). Scena: ślizgowy: ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 1 stopień swobody |
| Po błędzie | — |

**A — młodzież**

> Teraz strzałka ślizga się tylko po linii. Przesuń ją wzdłuż toru.

**B — student (TTS v4.0)**

> Nakładamy kolejne ograniczenie: ustalona linia działania. Zostaje jeden stopień swobody — ruch wzdłuż prostej. To wektor ślizgowy. Przesuń go wzdłuż linii.

**C — student+ (tom)**

> Nakładamy kolejne ograniczenie ruchu wektora — ustalamy konkretną linię działania. Z trzech stopni swobody, które miał wektor swobodny, zabieramy możliwość zejścia z tej prostej. Zostaje tylko jeden stopień swobody — ruch wzdłuż linii działania. W ten sposób powstał wektor ślizgowy. Przesuń go wzdłuż prostej i upuść w dowolnym miejscu.

_Korekta (A / B / C / interakcja):_

---

### 2.2.10 — Wektor zaczepiony

| | |
|---|---|
| Lp. | 19 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (hooked → hook-A). Scena: zaczepiony: ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Strzałka z A do B jest przyklejona do startu. Umieść jej początek w punkcie A.

**B — student (TTS v4.0)**

> Wektor zaczepiony ma ustalony początek. Umieść jego początek w punkcie A.

**C — student+ (tom)**

> Ostatnie ograniczenie, jakie możemy nałożyć na wektor, to ustalenie konkretnego punktu zaczepienia. Odbieramy mu pozostały stopień swobody: nie wolno już nawet ślizgać się po prostej. Powstał wektor zaczepiony. Umieść jego początek w punkcie A.

_Korekta (A / B / C / interakcja):_

---

### 2.2.11 — Zaczepienie w O

| | |
|---|---|
| Lp. | 20 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | umowa: początek w O |
| Po błędzie | — |

**A — młodzież**

> Dwa kroki są równe, gdy robią to samo — nieważne skąd. Dla wygody często startujemy z O.

**B — student (TTS v4.0)**

> Dwa wektory swobodne są równe, gdy mają tę samą długość, kierunek i zwrot. Miejsce zaczepienia nie ma znaczenia. Dla wygody często zaczepiamy wektor w O.

**C — student+ (tom)**

> W praktyce często przyjmujemy wygodną umowę: dla wektorów zaczepionych jako punkt zaczepienia wybieramy początek układu współrzędnych O. Dzięki temu składowe wektora pokrywają się ze współrzędnymi punktu końcowego, zapis jest prostszy, a rysunek czytelniejszy. Pamiętajcie: to umowa o wygodzie, a nie zmiana definicji.

_Korekta (A / B / C / interakcja):_

---

### 2.2.12 — Porównanie typów

| | |
|---|---|
| Lp. | 21 / 47 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Trzy rodzaje strzałek: przyklejona do startu, ślizgająca się po linii i wolna do przenoszenia. Długość może być ta sama — różni się, co wolno z nimi zrobić.

**B — student (TTS v4.0)**

> Rodzaje wektorów różnią się więzami. Swobodny: wolno przenosić równolegle. Ślizgowy: tylko po linii. Zaczepiony: ustalony początek. Współrzędne mogą być te same.

**C — student+ (tom)**

> Rodzaje wektorów różnią się tym, ile ruchu im zostawiamy. Wektor swobodny: ustalone są długość i zwrot; wolno go przenosić wyłącznie równolegle. Wektor ślizgowy: ustalona jest linia działania. Wektor zaczepiony: ustalony jest punkt zaczepienia. Współrzędne i długość mogą być u wszystkich trzech takie same. Różnica leży wyłącznie w więzach: co wolno z wektorem zrobić.

_Korekta (A / B / C / interakcja):_

---

### 2.3.04 — Dodawanie i odejmowanie

| | |
|---|---|
| Lp. | 22 / 47 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2,1,1),  b = (−1,2,1) |
| Po błędzie | — |

**A — młodzież**

> Teraz dołożymy drugą strzałkę na koniec pierwszej.

**B — student (TTS v4.0)**

> Mając te podstawy, przechodzimy do dodawania i odejmowania wektorów.

**C — student+ (tom)**

> Mając te podstawy, możemy przejść do podstawowych operacji na wektorach: dodawania i odejmowania.

_Korekta (A / B / C / interakcja):_

---

### 2.3.05 — Dodawanie — wykonanie

| | |
|---|---|
| Lp. | 23 / 47 |
| Sekcja | 2.3 Działania |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (b → b-on-a). Scena: b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dołóż b na koniec a. Osie dodajesz osobno. Wynik: (1, 3, 2). Kolejność nie szkodzi. Przesuń początek b na koniec a.

**B — student (TTS v4.0)**

> Sumę liczymy składowymi, każdą oś osobno. W metodzie trójkąta kładziemy początek b na końcu a. Wynik to a + b = (1, 3, 2). Kolejność dodawania nie zmienia sumy. Przesuń początek b na koniec a.

**C — student+ (tom)**

> Zaczynamy od wektorów a=(2,1,1) oraz b=(−1,2,1). Podobnie jak w układzie dwuwymiarowym, żeby dodać je do siebie, sumujemy osobno ich współrzędne w kierunku każdej z osi. Zobacz jak to wygląda w przestrzeni. Przesuń wektor b, tak żeby jego początek znalazł się na końcu wektora a.

_Korekta (A / B / C / interakcja):_

---

### 2.3.06 — Wynik dodawania

| | |
|---|---|
| Lp. | 24 / 47 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (1, 3, 2) |
| Po błędzie | — |

**A — młodzież**

> Wynik prowadzi od startu pierwszej strzałki do końca drugiej. Tu (1, 3, 2). Kolejność nie szkodzi.

**B — student (TTS v4.0)**

> Wektor wynikowy a+b prowadzi od początku a do końca przesuniętego b. Otrzymujemy a+b = (1, 3, 2). Dodawanie jest przemienne.

**C — student+ (tom)**

> Wektor wynikowy a+b prowadzi od początku wektora a do końca przesuniętego wektora b. Otrzymujemy a+b=(2−1,1+2,1+1)=(1,3,2). Zauważ, że to działanie jest przemienne.

_Korekta (A / B / C / interakcja):_

---

### 2.3.07 — Odejmowanie — wykonanie

| | |
|---|---|
| Lp. | 25 / 47 |
| Sekcja | 2.3 Działania |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → negb-on-a). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Odwróć b i dołóż. Wynik: (3, −1, 0). Zamiana kolejności odwraca wynik. Przesuń −b na koniec a.

**B — student (TTS v4.0)**

> Różnica to suma z wektorem przeciwnym: a − b = a + (−b). Dostajemy a − b = (3, −1, 0). Odejmowanie czuje kolejność. Przesuń −b na koniec a.

**C — student+ (tom)**

> Wróćmy do wektorów a=(2,1,1) oraz b=(−1,2,1). Żeby odjąć wektor b od wektora a, musimy dodać do niego wektor przeciwny −b. Przesuń wektor −b tak, żeby jego początek znalazł się na końcu wektora a.

_Korekta (A / B / C / interakcja):_

---

### 2.3.08 — Wynik odejmowania

| | |
|---|---|
| Lp. | 26 / 47 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a − b = (3, −1, 0)  ≠  b − a |
| Po błędzie | — |

**A — młodzież**

> Wynik odejmowania: (3, −1, 0). Zamiana kolejności odwraca strzałkę.

**B — student (TTS v4.0)**

> Wektor a−b prowadzi od początku a do końca przesuniętego −b. Otrzymujemy a−b = (3, −1, 0). Odejmowanie czuje kolejność.

**C — student+ (tom)**

> Wektor wynikowy a−b prowadzi od początku wektora a do końca przesuniętego wektora przeciwnego −b. Otrzymujemy a−b=(2+1,1−2,1−1)=(3,−1,0). Odejmowanie wektorów nie jest przemienne. Zmieniając ich kolejność, otrzymujemy przeciwny zwrot wektora wynikowego.

_Korekta (A / B / C / interakcja):_

---

### 2.4.01 — Czym jest wersor osi

| | |
|---|---|
| Lp. | 27 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|i\| = \|j\| = \|k\| = 1 |
| Po błędzie | — |

**A — młodzież**

> Trzy klocki długości 1: czerwony i, zielony j, niebieski k.

**B — student (TTS v4.0)**

> Wersor osi ma długość jeden i dodatni zwrot osi. Oznaczamy je î, ĵ i k̂.

**C — student+ (tom)**

> Wersor to wektor o długości dokładnie 1 zwrócony w dodatnim kierunku osi. Wersory dodatnich osi układu współrzędnych oznaczamy i, j i k. Można o nich myśleć jak o trzech małych, kolorowych strzałkach: każda skierowana w inną stronę i mająca swój kolor (i – czerwony, j – zielony, k – niebieski). Są one jak cegiełki — podstawowe elementy, z których zbudujemy dowolny wektor w przestrzeni.

_Korekta (A / B / C / interakcja):_

---

### 2.4.02 — Wersor i

| | |
|---|---|
| Lp. | 28 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: i) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij czerwonego klocka — to i, krok długości 1 w prawo.

**B — student (TTS v4.0)**

> Dotknij wersora î. Ma długość jeden i dodatni zwrot osi X.

**C — student+ (tom)**

> Dotknij czerwonej cegiełki – wersora i = (1, 0, 0). Wskazuje on dodatni kierunek osi X i ma długość 1.

_Korekta (A / B / C / interakcja):_

---

### 2.4.03 — Wersor j

| | |
|---|---|
| Lp. | 29 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: j) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij zielonego klocka — to j, krok długości 1 w górę.

**B — student (TTS v4.0)**

> Dotknij wersora ĵ. Ma długość jeden i dodatni zwrot osi Y.

**C — student+ (tom)**

> Dotknij zielonej cegiełki – wersora j = (0, 1, 0). Wskazuje on dodatni kierunek osi Y i ma długość 1.

_Korekta (A / B / C / interakcja):_

---

### 2.4.04 — Wersor k

| | |
|---|---|
| Lp. | 30 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: k) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij niebieskiego klocka — to k, krok długości 1 w głąb.

**B — student (TTS v4.0)**

> Dotknij wersora k̂. Ma długość jeden i dodatni zwrot osi Z.

**C — student+ (tom)**

> Dotknij niebieskiej cegiełki – wersora k = (0, 0, 1). Wskazuje on dodatni kierunek osi Z i ma długość 1.

_Korekta (A / B / C / interakcja):_

---

### 2.4.05 — Przypisz etykiety i, j, k

| | |
|---|---|
| Lp. | 31 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (i, j, k) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij kolejno: czerwonego i, zielonego j, niebieskiego k. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przypisz klocki do osi: czerwony i, zielony j, niebieski k.

**B — student (TTS v4.0)**

> Przypisz oznaczenia î, ĵ i k̂ do właściwych osi. Każdy kolorowy wersor musi trafić na swoją oś.

**C — student+ (tom)**

> Przypisz oznaczenia i, j i k do właściwych osi. Każdy kolorowy wersor musi trafić na swoją oś.

_Korekta (A / B / C / interakcja):_

---

### 2.4.06 — Budowa z klocków-wersorów

| | |
|---|---|
| Lp. | 32 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = 2i + j + 3k |
| Po błędzie | — |

**A — młodzież**

> Złóż z klocków a = (2, 1, 3): dwa czerwone, jeden zielony, trzy niebieskie.

**B — student (TTS v4.0)**

> Złóż wektor a = (2, 1, 3) z klocków 2î, ĵ oraz 3k̂. Ten sam wektor: a = (2, 1, 3) oraz a = 2î + ĵ + 3k̂.

**C — student+ (tom)**

> Zbudujemy wektor a = (2, 1, 3) z wersorów-cegiełek. Najpierw pojawia się 2·i – dwa czerwone wersory ułożone wzdłuż osi X. Potem dokładamy 1·j – jeden zielony wersor w kierunku Y. Na końcu 3·k – trzy niebieskie wersory wzdłuż Z. Wersory układają się jeden za drugim jak cegiełki budujące wektor. Gdy wszystkie będą na miejscu, powstaje wektor wynikowy a.

_Korekta (A / B / C / interakcja):_

---

### 2.4.07 — Rozkład na wersory

| | |
|---|---|
| Lp. | 33 / 47 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2, 1, 3) = 2i + j + 3k |
| Po błędzie | — |

**A — młodzież**

> Ten sam wektor: trzy liczby (2, 1, 3) albo klocki — dwa czerwone, jeden zielony, trzy niebieskie.

**B — student (TTS v4.0)**

> Ten sam wektor: a = (2, 1, 3) oraz a = 2î + ĵ + 3k̂. Pierwszy zapis mówi ile w każdym kierunku, drugi — z jakich klocków.

**C — student+ (tom)**

> Każdy wektor w R³ można zapisać na dwa równoważne sposoby: przez trzy składowe a = (2, 1, 3) oraz jako kombinację liniową wersorów a = 2i + 1j + 3k. Pierwszy zapis mówi „ile w każdym kierunku”, drugi pokazuje, z jakich cegiełek-wersorów wektor jest zbudowany. Oba opisy niosą dokładnie tę samą informację.

_Korekta (A / B / C / interakcja):_

---

### 2.5.01 — Dodawanie współczynników

| | |
|---|---|
| Lp. | 34 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (aₓ+bₓ)i + (aᵧ+bᵧ)j + (a_z+b_z)k |
| Po błędzie | — |

**A — młodzież**

> Dodawanie w pokoju to dokładanie klocków tego samego koloru. Czerwone do czerwonych, zielone do zielonych, niebieskie do niebieskich.

**B — student (TTS v4.0)**

> W R³ dodajemy osobno współrzędne. Geometrycznie składamy przemieszczenia. Każdy wektor to kombinacja wersorów osi.

**C — student+ (tom)**

> W R³ dodawanie przebiega przez dodanie odpowiadających sobie współrzędnych. Ponieważ każdy wektor jest kombinacją liniową wersorów (a = aₓ i + aᵧ j + a_z k), dodawanie wektorów to po prostu dodawanie współczynników przy tych samych wersorach. Geometrycznie składamy przemieszczenia w przestrzeni.

_Korekta (A / B / C / interakcja):_

---

### 2.5.02 — Metoda trójkąta

| | |
|---|---|
| Lp. | 35 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (b → tri). Scena: b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dołóż drugą strzałkę na koniec pierwszej. Powstaje jeden duży krok. Przesuń początek b na koniec a.

**B — student (TTS v4.0)**

> W metodzie trójkąta kładziemy początek jednego wektora na końcu drugiego. Przesuń początek b na koniec a.

**C — student+ (tom)**

> Aby dodać wektory metodą trójkąta, przesuwamy początek jednego wektora na koniec drugiego. Powstaje łańcuch przemieszczeń. Wektor wynikowy prowadzi od początku pierwszego do końca drugiego. Przesuń początek wektora b na koniec wektora a.

_Korekta (A / B / C / interakcja):_

---

### 2.5.03 — Wynik a + b

| | |
|---|---|
| Lp. | 36 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = 1 i + 3 j + 2 k |
| Po błędzie | — |

**A — młodzież**

> Suma to jeden duży krok: jeden czerwony, trzy zielone, dwa niebieskie.

**B — student (TTS v4.0)**

> Wektor a+b prowadzi od początku a do końca przesuniętego b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a+b=(1,3,2). Dodałeś klocki osobno.

**C — student+ (tom)**

> Wektor a+b prowadzi od początku a do końca przesuniętego b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a+b=(1,3,2), czyli 1·i + 3·j + 2·k. Zauważ, że dodaliśmy osobno klocki czerwone, zielone i niebieskie. To to samo dodawanie, które widzieliśmy wcześniej jako przekątną równoległoboku.

_Korekta (A / B / C / interakcja):_

---

### 2.5.04 — Dodanie wektora przeciwnego

| | |
|---|---|
| Lp. | 37 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → opp). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Krok wstecz ma klocki z minusem. Przenieś początek −b na koniec b.

**B — student (TTS v4.0)**

> Wektor przeciwny −b ma przeciwne współczynniki. Przenieś początek −b na koniec b.

**C — student+ (tom)**

> Wektor przeciwny −b ma przeciwne wartości współczynników przy wersorach. Przenieś początek −b na koniec b.

_Korekta (A / B / C / interakcja):_

---

### 2.5.05 — Wektor zerowy jako suma

| | |
|---|---|
| Lp. | 38 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | b + (−b) = 0 |
| Po błędzie | — |

**A — młodzież**

> Krok w przód i taki sam wstecz — wracasz na start. To wektor zerowy.

**B — student (TTS v4.0)**

> Suma wektora i wektora przeciwnego to wektor zerowy: b + (−b) = 0.

**C — student+ (tom)**

> Kombinacja liniowa wersorów wektora oraz wektora do niego przeciwnego sumuje się do zera.

_Korekta (A / B / C / interakcja):_

---

### 2.5.06 — Odejmowanie

| | |
|---|---|
| Lp. | 39 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → sub). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Żeby odjąć, odwróć drugi krok i dołóż. Przenieś −b na koniec a.

**B — student (TTS v4.0)**

> Odejmowanie to suma z wektorem przeciwnym. Przenieś początek −b na koniec a.

**C — student+ (tom)**

> Podobnie odejmowanie jest złożeniem wersorów wektora a od przeciwieństwa b. Przenieś początek wektora przeciwnego −b na koniec wektora a.

_Korekta (A / B / C / interakcja):_

---

### 2.5.07 — Wynik a − b

| | |
|---|---|
| Lp. | 40 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a − b = 3i − j |
| Po błędzie | — |

**A — młodzież**

> Wynik: trzy czerwone i jeden zielony wstecz. Zamiana kolejności odwraca strzałkę.

**B — student (TTS v4.0)**

> Wektor a−b prowadzi od początku a do końca przesuniętego −b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a−b=(3,−1,0).

**C — student+ (tom)**

> Wektor a−b prowadzi od początku a do końca przesuniętego wektora przeciwnego −b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a−b=(3,−1,0), czyli 3·i − j. Współczynniki przy tych samych wektorach odejmujemy osobno.

_Korekta (A / B / C / interakcja):_

---

### 2.5.08 — Łączność dodawania

| | |
|---|---|
| Lp. | 41 / 47 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a+b)+c = a+(b+c) |
| Po błędzie | — |

**A — młodzież**

> Trzy strzałki można składać w dowolnej kolejności. Wynik ten sam.

**B — student (TTS v4.0)**

> Dodawanie wektorów jest łączne: (a+b)+c = a+(b+c). Kolejność dodawania nie zmienia sumy.

**C — student+ (tom)**

> Dodawanie wektorów jest łączne, czyli kolejność ich dodawania nie wpływa na wynik. (a+b)+c = a+(b+c) = (a+c)+b.

_Korekta (A / B / C / interakcja):_

---

### 2.6.01 — Wersor dowolnego wektora

| | |
|---|---|
| Lp. | 42 / 47 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (1, 2, 2),  \|a\| = 3 |
| Po błędzie | — |

**A — młodzież**

> Podziel strzałkę przez jej długość — zostaje sama strona świata, długość 1.

**B — student (TTS v4.0)**

> Wersor â ma długość jeden i ten sam zwrot co a: â = a/|a|. Normalizacja zostawia czysty kierunek.

**C — student+ (tom)**

> Dla każdego niezerowego wektora możemy wyznaczyć wersor o tym samym kierunku i zwrocie. Wersor to „uniwersalna strzałka” o długości dokładnie 1, skierowana tak samo jak oryginalny wektor. Normalizacja odfiltrowuje długość i pozostawia czystą informację o kierunku i zwrocie.

_Korekta (A / B / C / interakcja):_

---

### 2.6.02 — Długość a

| | |
|---|---|
| Lp. | 43 / 47 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|a\| = 3 |
| Po błędzie | — |

**A — młodzież**

> Dla a = (1, 2, 2) długość wynosi 3. Przez tę trójkę będziemy dzielić.

**B — student (TTS v4.0)**

> Dla a=(1,2,2) długość wynosi |a|=3. Przez tę wartość dzielimy, aby dostać długość 1.

**C — student+ (tom)**

> Dla a=(1,2,2) długość wynosi |a|=√(1²+2²+2²)=3. To właśnie przez tę wartość będziemy dzielić, aby otrzymać klocek o długości 1.

_Korekta (A / B / C / interakcja):_

---

### 2.6.03 — Normalizacja

| | |
|---|---|
| Lp. | 44 / 47 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ 0.33 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot i skróć strzałkę do długości 1 (λ = 1/3). |
| Wzór na tablicy | â = a / \|a\| |
| Po błędzie | — |

**A — młodzież**

> Skróć strzałkę do długości 1. Suwak mówi, ile razy jedna jest drugą.

**B — student (TTS v4.0)**

> Pomnóż a przez 1/|a| = 1/3, aby długość stała się 1. Skróć a do długości 1.

**C — student+ (tom)**

> Pomnóż wektor a przez 1/|a| = 1/3, aby jego długość stała się równa 1. Współrzędne nowego wektora to składowe a podzielone przez długość. Skróć a do długości 1.

_Korekta (A / B / C / interakcja):_

---

### 2.6.04 — Wynik normalizacji

| | |
|---|---|
| Lp. | 45 / 47 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | â = (1/3)i + (2/3)j + (2/3)k |
| Po błędzie | — |

**A — młodzież**

> Zostaje sama strona świata: (⅓, ⅔, ⅔). Długość 1.

**B — student (TTS v4.0)**

> Otrzymujemy â = a/|a| = (1/3, 2/3, 2/3). Ten sam zwrot co a, długość 1.

**C — student+ (tom)**

> Otrzymujemy â = a/|a| = (1/3, 2/3, 2/3). Wektor â ma ten sam kierunek i zwrot co a, ale długość 1. Możemy go zapisać na dwa równoważne sposoby: przez składowe oraz jako kombinację wersorów osi. To uniwersalny klocek w kierunku wektora a.

_Korekta (A / B / C / interakcja):_

---

### 2.6.05 — Wyjątek: zero

| | |
|---|---|
| Lp. | 46 / 47 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 0 / \|0\|  —  niedozwolone |
| Po błędzie | — |

**A — młodzież**

> Kropki nie da się podzielić — nie ma strony świata. Wektora zerowego nie skracamy do 1.

**B — student (TTS v4.0)**

> Wektora zerowego nie można znormalizować: |0| = 0, a dzielić przez zero nie wolno.

**C — student+ (tom)**

> Wektora zerowego nie można znormalizować, ponieważ jego długość wynosi 0. Dzielenie przez zero nie ma sensu – wektor zerowy nie wyznacza żadnego kierunku.

_Korekta (A / B / C / interakcja):_

---

### 2.6.06 — Koniec Modułu 2

| | |
|---|---|
| Lp. | 47 / 47 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Umiesz już chodzić po pokoju, składać klocki i skracać strzałkę do 1. Dalej: ile dwie strzałki idą w tę samą stronę.

**B — student (TTS v4.0)**

> Potrafisz opisywać punkty i wektory w R³, rozróżniać typy, składać wersory i normalizować. Fundament pod iloczyn skalarny.

**C — student+ (tom)**

> Potrafisz opisywać punkty i wektory w R³, rozróżniać typy wektorów (zaczepiony, ślizgowy, swobodny), posługiwać się wersorami osi, dodawać wektory jako składanie współczynników przy wersorach oraz normalizować dowolny niezerowy wektor. Te umiejętności będą fundamentem do analizy iloczynu skalarnego, wektorowego i mieszanego.

_Korekta (A / B / C / interakcja):_

---

## Moduł 3 — Iloczyn skalarny

Konsultacje studenckie: Maria Bogusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `3.1.01` | 3.1 Intensywność | Skalowanie jako intensywność | explore | `continue` | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.1.02` | 3.1 Intensywność | λ = 2 | goal | `lambda` | ustaw λ ≈ 2 (tolerancja 0.12). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.1.03` | 3.1 Intensywność | λ = 1/2 | goal | `lambda` | ustaw λ ≈ 0.5 (tolerancja 0.1). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.1.04` | 3.1 Intensywność | λ = −1 | goal | `lambda` | ustaw λ ≈ -1 (tolerancja 0.12). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.1.05` | 3.1 Intensywność | λ = 0 | goal | `lambda` | ustaw λ ≈ 0 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.1.06` | 3.1 Intensywność | Podsumowanie skalowania | explore | `continue` | przeczytaj i idź dalej. Scena: suwak λ; a: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.2.01` | 3.2 Iloczyn tensorowy | Pełne mnożenie dwóch wektorów | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.02` | 3.2 Iloczyn tensorowy | Powstanie macierzy | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.03` | 3.2 Iloczyn tensorowy | Odczyt klatki aᵧ b_z | goal | `touch` | dotknij wskazany obiekt (id: cell-12). Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.04` | 3.2 Iloczyn tensorowy | Macierz na żywo | goal | `product-xx` | uzyskaj aₓbₓ = 6. Scena: macierz 3×3 na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); b: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `3.2.05` | 3.2 Iloczyn tensorowy | Podsumowanie tensora | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.01` | 3.3 Mapa intensywności | Norma Frobeniusa | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.02` | 3.3 Mapa intensywności | Normalizacja macierzy | goal | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.03` | 3.3 Mapa intensywności | Mapa kolorów | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.04` | 3.3 Mapa intensywności | Równolegle i prostopadle | goal | `orientation` | ustaw wektory prostopadle (perpendicular, ta i tb). Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) | tak | tak |
| `3.3.05` | 3.3 Mapa intensywności | Podsumowanie mapy | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.4.01` | 3.4 Ślad = a·b | Co to jest ślad? | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.4.02` | 3.4 Ślad = a·b | Wskaż przekątną | goal | `touch-all` | dotknij wszystkie wskazane obiekty (cell-00, cell-11, cell-22). Scena: macierz 3×3 na żywo | tak | tak |
| `3.4.03` | 3.4 Ślad = a·b | Obliczenie śladu | goal | `quiz` | wybierz odpowiedź: ○ 6; ○ 9; ✓ 11; ○ 0. Scena: macierz 3×3 na żywo | tak | tak |
| `3.4.04` | 3.4 Ślad = a·b | Ślad a pełna macierz | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.4.05` | 3.4 Ślad = a·b | Wzór współrzędnościowy | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `3.5.01` | 3.5 Kąt i rzut | Prostopadłość ze śladu | goal | `dot-zero` | obróć b aż a·b ≈ 0. Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) | tak | tak |
| `3.5.02` | 3.5 Kąt i rzut | Nieskończenie wiele prostopadłych | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `3.5.03` | 3.5 Kąt i rzut | Wektor normalny płaszczyzny | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `3.5.04` | 3.5 Kąt i rzut | Znak iloczynu a rodzaj kąta | goal | `angle` | ustaw kąt ≈ 60° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) | tak | tak |
| `3.5.05` | 3.5 Kąt i rzut | Rzut na kierunek | goal | `angle` | ustaw kąt ≈ 120° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) | tak | tak |
| `3.5.06` | 3.5 Kąt i rzut | Wzór trygonometryczny | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.5.07` | 3.5 Kąt i rzut | Jedna liczba, wiele zastosowań | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |

### Karty kroków (A / B / C)

### 3.1.01 — Skalowanie jako intensywność

| | |
|---|---|
| Lp. | 1 / 28 |
| Sekcja | 3.1 Intensywność |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | intensywność = (\|a\|, pole biwektora) |
| Po błędzie | — |

**A — młodzież**

> Suwak wydłuża strzałkę, skraca ją, odwraca albo gasi do kropki. Kierunek zostaje, dopóki suwak nie stoi na zerze.

**B — student (TTS v4.0)**

> Suwakiem λ zmieniasz długość wektora. Kierunek zostaje niezmieniony, dopóki λ jest różne od zera.

**C — student+ (tom)**

> Każdy wektor ma długość, a odpowiadający mu biwektor pole — są one ze sobą ściśle związane i będziemy je razem nazywać intensywnością. Możemy ją dowolnie zmieniać, mnożąc cały wektor przez dowolną liczbę λ. Robiliśmy to już przy okazji normalizacji wektora.

_Korekta (A / B / C / interakcja):_

---

### 3.1.02 — λ = 2

| | |
|---|---|
| Lp. | 2 / 28 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ 2 (tolerancja 0.12). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 2a = (2, 4, 4) |
| Po błędzie | — |

**A — młodzież**

> Suwak w plus wydłuża strzałkę. Ustaw λ = 2.

**B — student (TTS v4.0)**

> Suwakiem λ zmieniasz długość wektora. Ustaw λ = 2. Kierunek zostaje.

**C — student+ (tom)**

> Pomnóż wektor przez λ = 2, ustawiając odpowiednią wartość na suwaku. Z wektora a = (1, 2, 2) otrzymujemy wektor 2a = (2, 4, 4). Zobacz, że rośnie zarówno strzałka, jak i płaszczyzna. Kierunek i zwrot pozostają te same, zmienia się tylko „moc” obiektu.

_Korekta (A / B / C / interakcja):_

---

### 3.1.03 — λ = 1/2

| | |
|---|---|
| Lp. | 3 / 28 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ 0.5 (tolerancja 0.1). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 0,5 a = (0,5, 1, 1) |
| Po błędzie | — |

**A — młodzież**

> Ustaw suwak na połowę. Strzałka jest krótsza, strona zostaje.

**B — student (TTS v4.0)**

> Ustaw λ = 0,5. Wektor jest o połowę krótszy. Kierunek i zwrot zostają.

**C — student+ (tom)**

> Ustaw λ = 0,5. Otrzymujemy wektor o połowę krótszy: 0,5a. Znowu intensywność spada, ale kierunek i zwrot pozostają takie same.

_Korekta (A / B / C / interakcja):_

---

### 3.1.04 — λ = −1

| | |
|---|---|
| Lp. | 4 / 28 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ -1 (tolerancja 0.12). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | −a = (−1, −2, −2) |
| Po błędzie | — |

**A — młodzież**

> Ustaw suwak na minus jeden. Strzałka odwraca się na drugą stronę.

**B — student (TTS v4.0)**

> Ustaw λ = −1. Dostajesz wektor przeciwny −a. Zwrot się odwraca.

**C — student+ (tom)**

> Ustaw λ = −1. Otrzymujemy wektor przeciwny −a. Strzałka odwraca swój zwrot, a płaszczyzna orientację.

_Korekta (A / B / C / interakcja):_

---

### 3.1.05 — λ = 0

| | |
|---|---|
| Lp. | 5 / 28 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ 0 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 0 · a = 0 |
| Po błędzie | — |

**A — młodzież**

> Ustaw suwak na zero. Strzałka gaśnie do kropki. Kropka nie ma strony.

**B — student (TTS v4.0)**

> Ustaw λ = 0. Zostaje wektor zerowy — punkt, który nie wyznacza kierunku.

**C — student+ (tom)**

> Ustaw λ = 0. Wektor i płaszczyzna gasną — zostaje tylko punkt nazywany wektorem zerowym. Nie wyznacza on żadnego kierunku.

_Korekta (A / B / C / interakcja):_

---

### 3.1.06 — Podsumowanie skalowania

| | |
|---|---|
| Lp. | 6 / 28 |
| Sekcja | 3.1 Intensywność |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: suwak λ; a: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Suwak wydłuża, skraca, odwraca albo gasi strzałkę. Kierunek zostaje, dopóki suwak nie stoi na zerze.

**B — student (TTS v4.0)**

> Skalowanie to suwak długości: λ = 2 wydłuża, 1/2 skraca, −1 odwraca, 0 gasi. Kierunek zostaje, gdy λ jest różne od zera.

**C — student+ (tom)**

> Skalowanie traktujemy jak suwak, którym możemy zmniejszać lub zwiększać intensywność — długość wektora i powierzchnię biwektora, bez zmiany ich kierunku.

_Korekta (A / B / C / interakcja):_

---

### 3.2.01 — Pełne mnożenie dwóch wektorów

| | |
|---|---|
| Lp. | 7 / 28 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a ⊗ b  →  macierz 3×3 |
| Po błędzie | — |

**A — młodzież**

> Z dwóch strzałek powstaje kratka dziewięciu okienek. W każdym okienku mnożymy jedną liczbę z pierwszej strzałki przez jedną z drugiej.

**B — student (TTS v4.0)**

> Komórka w i-tym wierszu i j-tej kolumnie to iloczyn a_i b_j. Każda para składowych ma swoje miejsce.

**C — student+ (tom)**

> Wiesz już jak pomnożyć wektor przez liczbę, ale czy da się pomnożyć dwa wektory? Można to zrobić na kilka sposobów, a najpełniejszym z nich jest iloczyn tensorowy a⊗b. Jego wynikiem jest macierz 3×3 — zamiast jednej liczby, otrzymujemy całą tablicę dziewięciu liczb.

_Korekta (A / B / C / interakcja):_

---

### 3.2.02 — Powstanie macierzy

| | |
|---|---|
| Lp. | 8 / 28 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a ⊗ b)ᵢⱼ = aᵢ bⱼ |
| Po błędzie | — |

**A — młodzież**

> W każdym okienku kratki mnożymy jedną liczbę z pierwszej strzałki przez jedną z drugiej.

**B — student (TTS v4.0)**

> Komórka w i-tym wierszu i j-tej kolumnie to iloczyn a_i b_j. Każda para składowych ma swoje miejsce.

**C — student+ (tom)**

> Macierz wypełnia się zgodnie z regułą (a⊗b)ij = aibj — element w i-tym wierszu i j-tej kolumnie jest równy aibj. Każda jej komórka to iloczyn jednej składowej wektora a przez jedną składową wektora b.

_Korekta (A / B / C / interakcja):_

---

### 3.2.03 — Odczyt klatki aᵧ b_z

| | |
|---|---|
| Lp. | 9 / 28 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cell-12). Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij okienka ay bz — tam mnożymy y z pierwszej strzałki przez z z drugiej.

**B — student (TTS v4.0)**

> Dotknij komórki ay bz. To iloczyn a_y b_z.

**C — student+ (tom)**

> Wskaż komórkę macierzy leżącą na przecięciu wiersza aᵧ oraz kolumny b_z. Jej wartość to iloczyn właśnie składowej y wektora a i składowej z wektora b.

_Korekta (A / B / C / interakcja):_

---

### 3.2.04 — Macierz na żywo

| | |
|---|---|
| Lp. | 10 / 28 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | goal |
| Cel (silnik) | `product-xx` |
| Interakcja | uzyskaj aₓbₓ = 6. Scena: macierz 3×3 na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); b: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot a lub b. Szukamy aₓ · bₓ = 6. Na starcie 2·3 = 6 — delikatnie wróć, jeśli zejdziesz z wartości. |
| Wzór na tablicy | aₓ bₓ = 6 |
| Po błędzie | — |

**A — młodzież**

> Porusz strzałkami. Kratka liczy się od razu. Ustaw tak, by okienko ax bx pokazało 6.

**B — student (TTS v4.0)**

> Ustaw wektory tak, żeby w klatce ax bx = 6.

**C — student+ (tom)**

> Porusz wektorem a lub b. Zobacz, że macierz przelicza się na żywo — pokazuje na bieżąco jak zmienia się wzajemne położenie wektorów i relacja między nimi. Ustaw wektory tak, żeby w klatce aₓbₓ uzyskać wartość 6.

_Korekta (A / B / C / interakcja):_

---

### 3.2.05 — Podsumowanie tensora

| | |
|---|---|
| Lp. | 11 / 28 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Kratka dziewięciu okienek pokazuje wszystkie pary liczb z obu strzałek.

**B — student (TTS v4.0)**

> Tabela dziewięciu iloczynów pokazuje pełną relację dwóch wektorów — wszystkie pary składowych.

**C — student+ (tom)**

> Iloczyn tensorowy a⊗b pokazuje pełną relację dwóch wektorów — wszystkie pary składowych.

_Korekta (A / B / C / interakcja):_

---

### 3.3.01 — Norma Frobeniusa

| | |
|---|---|
| Lp. | 12 / 28 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ‖A‖F = √(Σ Aᵢⱼ²) |
| Po błędzie | — |

**A — młodzież**

> Żeby kolory były porównywalne, dzielimy kratkę przez jej „moc”. Potem okienka mieszczą się między minus jeden a plus jeden.

**B — student (TTS v4.0)**

> Żeby porównać tabele, dzielimy każdą komórkę przez pierwiastek z sumy kwadratów wszystkich dziewięciu iloczynów. Wartości mieszczą się wtedy od −1 do 1.

**C — student+ (tom)**

> Teraz dokonamy normalizacji macierzy tak, aby wartości wszystkich komórek mieściły się w zakresie od −1 do 1. Gdy normalizowaliśmy wektor, dzieliliśmy go przez jego długość. W przypadku macierzy dzielimy ją przez tak zwaną normę Frobeniusa ‖A‖F. Obliczamy ją jako pierwiastek z sumy kwadratów wszystkich dziewięciu komórek.

_Korekta (A / B / C / interakcja):_

---

### 3.3.02 — Normalizacja macierzy

| | |
|---|---|
| Lp. | 13 / 28 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Włącz przełącznik normalizacji pod kratką. |
| Wzór na tablicy | Ã = A / ‖A‖F |
| Po błędzie | — |

**A — młodzież**

> Włącz wyrównanie kolorów. Zostaje układ plusów i minusów — bez wielkości całej kratki.

**B — student (TTS v4.0)**

> Uruchom normalizację. Tabela ma ustaloną całkowitą moc; zostaje tylko układ znaków i proporcji.

**C — student+ (tom)**

> Uruchom normalizację. Macierz Ã = A / ‖A‖F ma sumę kwadratów wszystkich komórek równą 1. Całkowita intensywność jest ustalona i została nam tylko struktura relacji.

_Korekta (A / B / C / interakcja):_

---

### 3.3.03 — Mapa kolorów

| | |
|---|---|
| Lp. | 14 / 28 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Duża liczba — mocny kolor. Plus czerwony, minus niebieski.

**B — student (TTS v4.0)**

> Czerwony oznacza wartość dodatnią, niebieski — ujemną. Im intensywniejszy kolor, tym większa wartość bezwzględna.

**C — student+ (tom)**

> Znormalizowane wyrazy pokazujemy kolorami: czerwony oznacza wartość dodatnią, niebieski – ujemną. Intensywność koloru jest proporcjonalna do wartości bezwzględnej.

_Korekta (A / B / C / interakcja):_

---

### 3.3.04 — Równolegle i prostopadle

| | |
|---|---|
| Lp. | 15 / 28 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `orientation` |
| Interakcja | ustaw wektory prostopadle (perpendicular, ta i tb). Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Obróć grot b. Najpierw ustaw b równolegle do a, potem prostopadle (iloczyn skalarny ≈ 0). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Gdy strzałki idą razem, świeci się skos kratki. Gdy stoją prosto, skos gaśnie. Ustaw najpierw razem, potem prosto.

**B — student (TTS v4.0)**

> Ustaw wektory równolegle, a następnie prostopadle. Przy równoległości przekątna się wyróżnia. Przy prostopadłości jej wartości dążą do zera.

**C — student+ (tom)**

> Zmień kąt między wektorami. Ustaw wektory równolegle — zobacz, że cała „moc” skupia się na przekątnej macierzy. Następnie ustaw je prostopadle — przekątna gaśnie — wektory nie mają zgodnych składowych w tych samych kierunkach.

_Korekta (A / B / C / interakcja):_

---

### 3.3.05 — Podsumowanie mapy

| | |
|---|---|
| Lp. | 16 / 28 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Po wyrównaniu kolorów widać, które pary idą razem. Z kratki wyciągniemy jedną liczbę — iloczyn skalarny.

**B — student (TTS v4.0)**

> Po znormalizowaniu tabeli znamy relacje wszystkich par składowych. Zaczniemy od iloczynu skalarnego — sumy trzech komórek na przekątnej.

**C — student+ (tom)**

> Po znormalizowaniu macierzy znamy relacje pomiędzy wszystkimi parami składowych. Możemy z niej wyłuskać różne informacje; zaczniemy od iloczynu skalarnego.

_Korekta (A / B / C / interakcja):_

---

### 3.4.01 — Co to jest ślad?

| | |
|---|---|
| Lp. | 17 / 28 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a·b = tr(a ⊗ b) |
| Po błędzie | — |

**A — młodzież**

> Z całej kratki bierzemy tylko trzy okienka na skos: x·x, y·y, z·z. Dodaj je — to jedna liczba, iloczyn skalarny.

**B — student (TTS v4.0)**

> Iloczyn skalarny to suma trzech iloczynów składowych o tym samym indeksie: ax bx + ay by + az bz. Tylko one wchodzą do a·b.

**C — student+ (tom)**

> Iloczyn skalarny definiujemy jako ślad macierzy a⊗b, czyli sumę wyrazów na przekątnej. Od angielskiego słowa “trace” oznaczamy go jako tr(A) = Axx + Ayy + Azz. Wyłuskujemy tę część relacji, która odpowiada współliniowości wektorów, czyli na ile ich kierunek oraz zwrot się pokrywają. Współliniowość nazywana jest w matematyce kolinearnością.

_Korekta (A / B / C / interakcja):_

---

### 3.4.02 — Wskaż przekątną

| | |
|---|---|
| Lp. | 18 / 28 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (cell-00, cell-11, cell-22). Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Wskaż te trzy okienka na skos: x·x, y·y, z·z.

**B — student (TTS v4.0)**

> Wskaż po kolei trzy komórki na przekątnej. Tylko one wchodzą do a·b.

**C — student+ (tom)**

> Wskaż trzy komórki na przekątnej: Axx = ax bx, Ayy = ay by, Azz = az bz.

_Korekta (A / B / C / interakcja):_

---

### 3.4.03 — Obliczenie śladu

| | |
|---|---|
| Lp. | 19 / 28 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 6; ○ 9; ✓ 11; ○ 0. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 2·3 + 1·2 + 3·1 = ? |
| Po błędzie | — |

**A — młodzież**

> Dodaj trzy liczby ze skosu. To jedna liczba — ile obie strzałki idą w tę samą stronę. Wybierz wynik.

**B — student (TTS v4.0)**

> Dodaj trzy iloczyny z przekątnej. Wynik to iloczyn skalarny — wybierz właściwą odpowiedź.

**C — student+ (tom)**

> Dodaj trzy liczby z przekątnej. Wynik, który otrzymałeś, to właśnie iloczyn skalarny — wybierz właściwą odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 3.4.04 — Ślad a pełna macierz

| | |
|---|---|
| Lp. | 20 / 28 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Iloczyn skalarny bierze tylko trzy okienka na skos. Reszta kratki czeka na inną historię.

**B — student (TTS v4.0)**

> Porównaj mapę z podświetloną przekątną. Iloczyn skalarny bierze tylko trzy komórki — część zgodnego kierunku, nie całą tabelę.

**C — student+ (tom)**

> Porównaj mapę intensywności z podświetloną przekątną. Iloczyn skalarny bierze tylko trzy komórki diagonalne — nie opisuje całej relacji pomiędzy a i b, ale tylko jej część współbieżną.

_Korekta (A / B / C / interakcja):_

---

### 3.4.05 — Wzór współrzędnościowy

| | |
|---|---|
| Lp. | 21 / 28 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a · b = aₓbₓ + aᵧbᵧ + a_z b_z = 11 |
| Po błędzie | — |

**A — młodzież**

> Na co dzień zapisujemy to prościej: trzy iloczyny liczb o tych samych osiach, dodane do siebie.

**B — student (TTS v4.0)**

> W praktyce zapisujemy a·b = ax bx + ay by + az bz — suma trzech iloczynów składowych o tym samym indeksie.

**C — student+ (tom)**

> W praktyce często pomijamy zapis pełnej tabeli i wykorzystujemy a·b = ax bx + ay by + az bz. Na ścieżce zaawansowanej ten sam wzór to ślad macierzy a⊗b.

_Korekta (A / B / C / interakcja):_

---

### 3.5.01 — Prostopadłość ze śladu

| | |
|---|---|
| Lp. | 22 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `dot-zero` |
| Interakcja | obróć b aż a·b ≈ 0. Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a · b = 0  ⇔  a ⊥ b |
| Po błędzie | — |

**A — młodzież**

> Obróć drugą strzałkę, aż liczba spadnie do zera. Wtedy stoi w poprzek pierwszej.

**B — student (TTS v4.0)**

> Niezerowe wektory są prostopadłe wtedy i tylko wtedy, gdy a·b = 0. Obróć wektor b, aż ta wartość wyniesie zero.

**C — student+ (tom)**

> Wektory a i b są prostopadłe wtedy i tylko wtedy, gdy ślad macierzy a⊗b, czyli iloczyn skalarny a·b wynosi 0. Obróć wektor b tak, żeby ślad zanikł — zobacz, że wektory mają zupełnie różne składowe.

_Korekta (A / B / C / interakcja):_

---

### 3.5.02 — Nieskończenie wiele prostopadłych

| | |
|---|---|
| Lp. | 23 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | płaszczyzna ⊥ a |
| Po błędzie | — |

**A — młodzież**

> Wokoło strzałki jest cały wianuszek kierunków w poprzek.

**B — student (TTS v4.0)**

> W przestrzeni istnieje nieskończenie wiele kierunków prostopadłych do a. Końce takich wektorów o ustalonej długości leżą na okręgu w płaszczyźnie prostopadłej do a.

**C — student+ (tom)**

> W przestrzeni istnieje nieskończenie wiele kierunków prostopadłych do danego wektora. Ich końce tworzą okrąg w płaszczyźnie prostopadłej do a.

_Korekta (A / B / C / interakcja):_

---

### 3.5.03 — Wektor normalny płaszczyzny

| | |
|---|---|
| Lp. | 24 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | n·p = 9−9+0 = 0,   n·q = 9−9+0 = 0 |
| Po błędzie | — |

**A — młodzież**

> Strzałka stercząca prosto z kartki to normalna tej kartki.

**B — student (TTS v4.0)**

> Wektor prostopadły do płaszczyzny nazywamy wektorem normalnym.

**C — student+ (tom)**

> Wektor prostopadły do płaszczyzny nazywamy jej wektorem normalnym. Mamy wektory n, p i q. Korzystając ze wzoru na współrzędnych, policzmy iloczyny skalarne n·p i n·q. Zauważ, że oba są równe 0, czyli rzeczywiście oba wektory p i q leżą w płaszczyźnie prostopadłej do n.

_Korekta (A / B / C / interakcja):_

---

### 3.5.04 — Znak iloczynu a rodzaj kąta

| | |
|---|---|
| Lp. | 25 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Interakcja | ustaw kąt ≈ 60° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | α ostry → a·b > 0;   α = 90° → 0;   α rozwarty → < 0 |
| Po błędzie | — |

**A — młodzież**

> Ostry kąt — liczba na plus. Kąt prosty — zero. Rozwarty — minus. Przesuń suwak i ustaw 60°.

**B — student (TTS v4.0)**

> Dwa wektory o wspólnym początku wyznaczają kąt. Przy kącie prostym iloczyn skalarny wynosi zero, przy ostrym jest dodatni, przy rozwartym — ujemny. Przesuń suwak i ustaw kąt 60°.

**C — student+ (tom)**

> Dwa wektory zaczepione w jednym punkcie wyznaczają płaszczyznę i właśnie w tej płaszczyźnie wyznaczamy kąt alfa. Wiemy już, że iloczyn skalarny wynosi zero przy prostopadłości. A co dzieje się przy innych kątach? Przesuń slider na inne wartości kąta i zauważ, że im mniejszy kąt, tym większy iloczyn skalarny otrzymujemy. Kąt ostry między wektorami zawsze będzie dawał dodatni wynik, kąt prosty da 0, a kąt rozwarty da wynik ujemny. Żeby przejść dalej, ustaw kąt z powrotem na 60°.

_Korekta (A / B / C / interakcja):_

---

### 3.5.05 — Rzut na kierunek

| | |
|---|---|
| Lp. | 26 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Interakcja | ustaw kąt ≈ 120° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | â · b = \|b\| cos α |
| Po błędzie | — |

**A — młodzież**

> Cień jednej strzałki na drugą. Przy 90° cień znika. Przy 120° cień patrzy w tył. Ustaw 120°.

**B — student (TTS v4.0)**

> Iloczyn skalarny wersora â i wektora b jest równy długości rzutu b na prostą wyznaczoną przez a. Przy kącie 90° rzut znika. Przy kącie rozwartym rzut ma przeciwny zwrot. Ustaw kąt 120°.

**C — student+ (tom)**

> Jeżeli pomnożymy cosα przez długość wektora b, to obliczymy rzut wektora b na kierunek wyznaczony przez â, gdzie â jest wersorem wektora a. Iloczyn skalarny wektora b oraz wersora a wskazuje długość cienia rzucanego przez b. Teraz za pomocą suwaka zmodyfikuj zarówno kąt jak i długość cienia. Zwróć uwagę, że dla kąta prostego wektor nie rzuca żadnego cienia — â·b = 0, a dla kąta rozwartego cień pada na drugą stronę — â·b jest ujemny. Żeby przejść dalej, ustaw kąt na 120°.

_Korekta (A / B / C / interakcja):_

---

### 3.5.06 — Wzór trygonometryczny

| | |
|---|---|
| Lp. | 27 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | cos α = 9 / 18 = 1/2   →   α = 60° |
| Po błędzie | — |

**A — młodzież**

> Tę samą liczbę dostajesz ze wzoru z cosinusem. Tutaj cosα = 1/2.

**B — student (TTS v4.0)**

> Tę samą liczbę zapisujemy wzorem a·b = |a| |b| cosα. Tutaj |a| = |b| = √18 oraz a·b = 9, więc cosα = 0,5.

**C — student+ (tom)**

> Jeżeli rzut pomnożymy przez długość wektora a, to dojdziemy do alternatywnego sposobu na obliczenie iloczynu skalarnego dwóch wektorów: a·b = |a|·|b|·cosα. Te dwa wzory pozwalają na obliczenie kąta pomiędzy wektorami. W widocznym przykładzie długości obu wektorów to √18, zatem podstawiając do wzoru: cosα = 0.5. Zwróć uwagę, że gdy wektory skurczymy do wersorów (o długości 1), to ślad staje się czystym cosinusem kąta: cosα = â·b̂ = tr(â⊗b̂).

_Korekta (A / B / C / interakcja):_

---

### 3.5.07 — Jedna liczba, wiele zastosowań

| | |
|---|---|
| Lp. | 28 / 28 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | W = F · s |
| Po błędzie | — |

**A — młodzież**

> Jedna liczba mówi, ile dwie strzałki idą w tę samą stronę. W fizyce nazywamy ją pracą, gdy strzałki to siła i droga. Kąt prosty — zero. Ostry — plus. Rozwarty — minus.

**B — student (TTS v4.0)**

> Zaczęliśmy od trzech komórek na przekątnej, potem wzór ze składowych, na końcu cosinus — ta sama liczba. Gdy siła i droga idą razem, tę liczbę nazywamy pracą. Zawsze pytanie: na ile wektory wskazują ten sam kierunek.

**C — student+ (tom)**

> Zwróć uwagę, że zaczęliśmy od przekątnej macierzy iloczynu tensorowego, potem przeszliśmy do wzoru współrzędnościowego, a zakończyliśmy na trygonometrii — wszystkie te metody dały nam tę samą liczbę — iloczyn skalarny. Gdy w fizyce mówimy o sile i drodze, tę liczbę nazywamy pracą — jej wartość zależy od zgodności kierunków użytej siły i pokonanej drogi. Z tych samych wzorów korzystamy, gdy szukamy kąta pomiędzy wektorami. W tych wszystkich przypadkach odpowiadamy na jedno pytanie o kolinearność wektorów, czyli na ile wskazują one ten sam kierunek?

_Korekta (A / B / C / interakcja):_

---

## Moduł 4 — Iloczyn wektorowy

Konsultacje studenckie: Maria Bogusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `4.1.01` | 4.1 Antysymetria i a∧b | Macierz a⊗b | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `4.1.02` | 4.1 Antysymetria i a∧b | Część antysymetryczna | goal | `toggle-antisym` | włącz antysymetrię. Scena: przełącznik antysymetrii; macierz 3×3 na żywo | tak | tak |
| `4.1.03` | 4.1 Antysymetria i a∧b | Wynik a⊗b − b⊗a | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `4.1.04` | 4.1 Antysymetria i a∧b | Płaszczyzna rozpięta na a i b | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; równoległobok | tak | tak |
| `4.1.05` | 4.1 Antysymetria i a∧b | Biwektor a∧b i strzałka a×b | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok | tak | tak |
| `4.2.01` | 4.2 Biwektor: pole i dualna strzałka | Pole i długość — pokaz | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok | tak | tak |
| `4.2.02` | 4.2 Biwektor: pole i dualna strzałka | Pole i długość — manipulacja | goal | `moved-both` | porusz grotami a i b (a, b). Scena: żywy wektor a×b; równoległobok; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość) | tak | tak |
| `4.2.03` | 4.2 Biwektor: pole i dualna strzałka | Duże pole i pole bliskie zeru | goal | `area-extrema` | ustaw maksymalne pole, potem minimalne. Scena: żywy wektor a×b; równoległobok; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość) | tak | tak |
| `4.2.04` | 4.2 Biwektor: pole i dualna strzałka | Orientacja biwektora | goal | `swap-cross` | włącz b×a. Scena: przełącznik a×b ↔ b×a; żywy wektor a×b; równoległobok | tak | tak |
| `4.3.01` | 4.3 Trzy ściany, trzy det | Trzy składowe płaszczyzny | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok | tak | tak |
| `4.3.02` | 4.3 Trzy ściany, trzy det | Trzy ściany, trzy wyznaczniki | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok | tak | tak |
| `4.3.03` | 4.3 Trzy ściany, trzy det | Składowa X z cienia YZ | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok | tak | tak |
| `4.3.04` | 4.3 Trzy ściany, trzy det | Składowa Y z cienia XZ | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok | tak | tak |
| `4.3.05` | 4.3 Trzy ściany, trzy det | Składowa Z z cienia XY | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok | tak | tak |
| `4.3.06` | 4.3 Trzy ściany, trzy det | Trzy strzałki składowe | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok | tak | tak |
| `4.3.07` | 4.3 Trzy ściany, trzy det | Wskaż źródło składowych | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (comp-x, comp-y, comp-z). Scena: równoległobok | tak | tak |
| `4.3.08` | 4.3 Trzy ściany, trzy det | Złożone składowe w a×b | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok | tak | tak |
| `4.3.09` | 4.3 Trzy ściany, trzy det | Wyznacznik 3×3 | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-frame) | tak | tak |
| `4.3.10` | 4.3 Trzy ściany, trzy det | Sarrus — dopisz dwie kolumny | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-copy) | tak | tak |
| `4.3.11` | 4.3 Trzy ściany, trzy det | Trzy iloczyny S₊ | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-plus) | tak | tak |
| `4.3.12` | 4.3 Trzy ściany, trzy det | Trzy iloczyny S₋ | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-minus) | tak | tak |
| `4.3.13` | 4.3 Trzy ściany, trzy det | S₊ − S₋ = a×b | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-result) | tak | tak |
| `4.4.01` | 4.4 Własności a×b | Pole równoległoboku = \|a×b\| | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok | tak | tak |
| `4.4.02` | 4.4 Własności a×b | Prostopadłość | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok | tak | tak |
| `4.4.03` | 4.4 Własności a×b | Zwrot — reguła prawej dłoni | explore | `continue` | przeczytaj i idź dalej. Scena: przełącznik a×b ↔ b×a; żywy wektor a×b; równoległobok; reguła prawej dłoni | tak | tak |
| `4.4.04` | 4.4 Własności a×b | Podsumowanie | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok | tak | tak |

### Karty kroków (A / B / C)

### 4.1.01 — Macierz a⊗b

| | |
|---|---|
| Lp. | 1 / 26 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (1, 2, 0), b = (0, 1, 2) |
| Po błędzie | — |

**A — młodzież**

> W poprzednim module braliśmy trzy okienka na skos kratki. Teraz patrzymy na resztę. Kolejność strzałek ma znaczenie — zaraz zamienimy je miejscami.

**B — student (TTS v4.0)**

> W poprzednim module braliśmy trzy komórki na przekątnej tabeli dziewięciu iloczynów. Teraz reszta tabeli. Kolejność wektorów ma znaczenie. Sprawdźmy, co się zmieni, gdy zamienimy a i b miejscami.

**C — student+ (tom)**

> W poprzednim module poznaliśmy macierz iloczynu tensorowego a⊗b. Jej główna przekątna prowadziła nas do iloczynu skalarnego. Teraz przyjrzymy się elementom poza przekątną. Zauważ, że w iloczynie a⊗b kolejność wektorów ma znaczenie. Sprawdźmy więc, co zmieni się, gdy zamienimy a i b miejscami.

_Korekta (A / B / C / interakcja):_

---

### 4.1.02 — Część antysymetryczna

| | |
|---|---|
| Lp. | 2 / 26 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | goal |
| Cel (silnik) | `toggle-antisym` |
| Interakcja | włącz antysymetrię. Scena: przełącznik antysymetrii; macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Włącz przełącznik antysymetrii przy tablicy macierzy. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Po zamianie kratka wygląda inaczej. Odejmij jedną od drugiej — zostaje to, co zależy od kolejności. Włącz obliczenia.

**B — student (TTS v4.0)**

> Po zamianie porównaj obie tabele. Odejmując jedną od drugiej, usuwamy część wspólną i zostawiamy to, co zależy od kolejności. Włącz obliczenia.

**C — student+ (tom)**

> Po zamianie otrzymujemy b⊗a. Porównajmy oba wyniki. Odejmując b⊗a od a⊗b, usuwamy część wspólną i pozostawiamy tę część, która zależy od kolejności wektorów. Włącz obliczenia i obserwuj ich wykonanie.

_Korekta (A / B / C / interakcja):_

---

### 4.1.03 — Wynik a⊗b − b⊗a

| | |
|---|---|
| Lp. | 3 / 26 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a⊗b − b⊗a  jest antysymetryczna |
| Po błędzie | — |

**A — młodzież**

> Skos zgasł. Okienka po dwóch stronach skosu są takie same, tylko z minusem. To lustrzane odbicie.

**B — student (TTS v4.0)**

> Przekątna zniknęła. Pozostałe komórki są swoim przeciwnym odbiciem względem przekątnej.

**C — student+ (tom)**

> Spójrz na nową macierz. Jej przekątna zniknęła, a pozostałe elementy są swoim przeciwnym lustrzanym odbiciem względem przekątnej — to właśnie nazywamy antysymetrią.

_Korekta (A / B / C / interakcja):_

---

### 4.1.04 — Płaszczyzna rozpięta na a i b

| | |
|---|---|
| Lp. | 4 / 26 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dwie strzałki rozpinają ramkę. Szukamy trzeciej strzałki, która wystaje prosto z ramki.

**B — student (TTS v4.0)**

> Dwa wektory rozpinają płaszczyznę i równoległobok. Szukamy strzałki prostopadłej do obu.

**C — student+ (tom)**

> Ta macierz jest związana z płaszczyzną rozpiętą przez a i b. Płaszczyzna jest zorientowana — ma przód i tył. Jest biwektorem a∧b.

_Korekta (A / B / C / interakcja):_

---

### 4.1.05 — Biwektor a∧b i strzałka a×b

| | |
|---|---|
| Lp. | 5 / 26 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a∧b  ↔  a×b |
| Po błędzie | — |

**A — młodzież**

> Ta wystająca strzałka to iloczyn wektorowy. Stoi w poprzek obu i ma długość równą polu ramki.

**B — student (TTS v4.0)**

> Ta strzałka to iloczyn wektorowy a×b. Stoi prostopadle do płaszczyzny rozpiętej na a i b.

**C — student+ (tom)**

> Ten biwektor ma odpowiadającą mu strzałkę. Stoi prostopadle do powierzchni, a jej długość odpowiada polu rozpiętego równoległoboku. W R³ nazywamy ją iloczynem wektorowym a×b.

_Korekta (A / B / C / interakcja):_

---

### 4.2.01 — Pole i długość — pokaz

| | |
|---|---|
| Lp. | 6 / 26 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Patrz, jak ramka i wystająca strzałka rosną albo gasną, gdy strzałki na ramce się ruszają.

**B — student (TTS v4.0)**

> Zobacz, jak zmieniają się strzałka i równoległobok, gdy zmieniamy wzajemne położenie wektorów.

**C — student+ (tom)**

> Zobacz, jak zmieniają się dualna strzałka a×b i równoległobok-biwektor, gdy zmieniamy wzajemne położenie wektorów a i b.

_Korekta (A / B / C / interakcja):_

---

### 4.2.02 — Pole i długość — manipulacja

| | |
|---|---|
| Lp. | 7 / 26 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | goal |
| Cel (silnik) | `moved-both` |
| Interakcja | porusz grotami a i b (a, b). Scena: żywy wektor a×b; równoległobok; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć groty a i b — białe kule — i przeciągnij oba. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Pociągnij groty obu strzałek. Patrz, jak puchnie ramka i jak długa jest strzałka wystająca z ramki.

**B — student (TTS v4.0)**

> Porusz końcem wektora a i końcem wektora b. Obserwuj, jak zmienia się równoległobok i długość a×b.

**C — student+ (tom)**

> Porusz końcem wektora a i końcem wektora b. Obserwuj, jak zmienia się równoległobok przez nie rozpięty, powierzchnia biwektora oraz długość strzałki.

_Korekta (A / B / C / interakcja):_

---

### 4.2.03 — Duże pole i pole bliskie zeru

| | |
|---|---|
| Lp. | 8 / 26 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | goal |
| Cel (silnik) | `area-extrema` |
| Interakcja | ustaw maksymalne pole, potem minimalne. Scena: żywy wektor a×b; równoległobok; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Najpierw ustaw b prawie prostopadle do a, potem prawie równolegle. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Im bliżej kąta prostego, tym dłuższa wystająca strzałka. Przy 0° i 180° znika. Ustaw ramkę dużą, potem małą.

**B — student (TTS v4.0)**

> Długość iloczynu zależy od kąta: |a×b| = |a| |b| sinθ. Jest największa przy kącie prostym, a znika przy 0° i 180°. Ustaw ekstremum.

**C — student+ (tom)**

> Ustaw b tak, żeby równoległobok był jak największy, a potem, żeby był jak najmniejszy. Zwróć uwagę, jak silnie płaszczyzna-iloczyn zewnętrzny i strzałka-iloczyn wektorowy są ze sobą związane. Gdy kąt rośnie ku prostemu, pole i długość rosną. Gdy a i b są prawie równoległe, biwektor gaśnie.

_Korekta (A / B / C / interakcja):_

---

### 4.2.04 — Orientacja biwektora

| | |
|---|---|
| Lp. | 9 / 26 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | goal |
| Cel (silnik) | `swap-cross` |
| Interakcja | włącz b×a. Scena: przełącznik a×b ↔ b×a; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Włącz przełącznik a×b ↔ b×a. |
| Wzór na tablicy | b×a = −(a×b) |
| Po błędzie | — |

**A — młodzież**

> Zamień kolejność. Strzałka odwraca się na drugą stronę ramki.

**B — student (TTS v4.0)**

> Zamień kolejność czynników. Wektor obraca się o sto osiemdziesiąt stopni, bo b×a = −(a×b).

**C — student+ (tom)**

> Zamień kolejność a×b na b×a. Wektor zmienia zwrot, płaszczyzna zmienia orientację. Antysymetria: b×a = −(a×b).

_Korekta (A / B / C / interakcja):_

---

### 4.3.01 — Trzy składowe płaszczyzny

| | |
|---|---|
| Lp. | 10 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ramka rzuca trzy cienie: na trzy ściany pokoju. Każdy cień to jedna liczba wystającej strzałki.

**B — student (TTS v4.0)**

> Równoległobok rzuca trzy cienie na ściany YZ, XZ i XY. Każdy cień to jedna składowa a×b.

**C — student+ (tom)**

> Tak jak wektory dzieliliśmy na składowe w kierunkach osi, tak samo możemy podzielić równoległobok. Osie układu wyznaczają trzy płaszczyzny: czerwoną YZ, zieloną XZ i niebieską XY. Na każdą z nich równoległobok rzuca cień — te cienie nazywamy rzutami.

_Korekta (A / B / C / interakcja):_

---

### 4.3.02 — Trzy ściany, trzy wyznaczniki

| | |
|---|---|
| Lp. | 11 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Trzy liczby strzałki liczymy ze składowych: każda to „kratka minus kratka”. Wynik jest strzałką, nie liczbą.

**B — student (TTS v4.0)**

> Składowe liczymy ze wzoru (ay bz − az by, az bx − ax bz, ax by − ay bx). Wynikiem jest wektor, nie liczba.

**C — student+ (tom)**

> Pole każdego z tych cieni opisane jest komórką macierzy antysymetrycznej. Wzór ten wyprowadzić możemy też jako wyznacznik macierzy 2×2 złożonej z odpowiednich składowych wektorów. Składowe a×b to zorientowane pola cieni na ścianach YZ, XZ i XY — minory 2×2.

_Korekta (A / B / C / interakcja):_

---

### 4.3.03 — Składowa X z cienia YZ

| | |
|---|---|
| Lp. | 12 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)ₓ = aᵧb_z − a_zbᵧ = 4 |
| Po błędzie | — |

**A — młodzież**

> Cień na ścianie yz daje pierwszą liczbę wystającej strzałki. Tu wychodzi 4.

**B — student (TTS v4.0)**

> Pierwsza składowa to ay bz minus az by. Dla a = (1, 2, 0) i b = (0, 1, 2) wychodzi 4.

**C — student+ (tom)**

> Zaczniemy od ściany YZ. Macierz budujemy ze składowych Y i Z obu wektorów. Obliczamy iloczyny wyrazów na przekątnych i je od siebie odejmujemy — tak liczymy wyznacznik. Jego wartość równa jest zorientowanemu polu powierzchni tego rzutu.

_Korekta (A / B / C / interakcja):_

---

### 4.3.04 — Składowa Y z cienia XZ

| | |
|---|---|
| Lp. | 13 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)ᵧ = a_zbₓ − aₓb_z = −2 |
| Po błędzie | — |

**A — młodzież**

> Cień na ścianie xz daje drugą liczbę. Tu wychodzi minus 2.

**B — student (TTS v4.0)**

> Druga składowa to az bx minus ax bz. Tu wychodzi −2.

**C — student+ (tom)**

> Teraz ściana XZ. Tym razem bierzemy składowe X i Z obu wektorów. Znowu wymnażamy liczby na przekątnych i je odejmujemy. Mamy drugi wyznacznik, czyli zorientowane pole drugiego rzutu.

_Korekta (A / B / C / interakcja):_

---

### 4.3.05 — Składowa Z z cienia XY

| | |
|---|---|
| Lp. | 14 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)_z = aₓbᵧ − aᵧbₓ = 1 |
| Po błędzie | — |

**A — młodzież**

> Cień na ścianie xy daje trzecią liczbę. Tu wychodzi 1.

**B — student (TTS v4.0)**

> Trzecia składowa to ax by minus ay bx. Tu wychodzi 1.

**C — student+ (tom)**

> Pozostaje ściana XY. Bierzemy składowe X i Y obu wektorów i tworzymy z nich macierz. Tak jak poprzednio liczymy wyznacznik i otrzymujemy zorientowane pole trzeciego rzutu.

_Korekta (A / B / C / interakcja):_

---

### 4.3.06 — Trzy strzałki składowe

| | |
|---|---|
| Lp. | 15 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|det YZ\| = 4,  \|det XZ\| = 2,  \|det XY\| = 1 |
| Po błędzie | — |

**A — młodzież**

> Trzy cienie dają trzy klocki: 4, minus 2 i 1. Z nich składa się wystająca strzałka.

**B — student (TTS v4.0)**

> Trzy cienie dają trzy składowe: 4, −2 i 1. Z nich składa się a×b.

**C — student+ (tom)**

> Każdy z rzutów ma odpowiadającą mu prostopadłą strzałkę o długości równej polu powierzchni równoległoboku. W rozpatrywanym przykładzie otrzymujemy trzy strzałki o długościach 4, 2 i 1 i o zwrotach odpowiadających orientacji pól.

_Korekta (A / B / C / interakcja):_

---

### 4.3.07 — Wskaż źródło składowych

| | |
|---|---|
| Lp. | 16 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (comp-x, comp-y, comp-z). Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kolejność: czerwona 4 î, potem zielona −2 ĵ, na końcu niebieska k̂. |
| Wzór na tablicy | a=(1,2,0), b=(0,1,2) → (4, −2, 1) |
| Po błędzie | Inna kolejność. Najpierw X (YZ), potem Y (XZ), na końcu Z (XY). |

**A — młodzież**

> Dla a = (1, 2, 0) i b = (0, 1, 2) wskaż strzałki 4, minus 2 i 1. Inne są pułapkami.

**B — student (TTS v4.0)**

> Dla a = (1, 2, 0) i b = (0, 1, 2) wskaż kolejno trzy składowe wyniku (4, −2, 1).

**C — student+ (tom)**

> Wskaż kolejno trzy obliczone składowe, potem wektor wynikowy. Dla a = (1, 2, 0), b = (0, 1, 2) poprawna wartość to (4, −2, 1). Zacznij od składowej X, potem Y, a na końcu Z.

_Korekta (A / B / C / interakcja):_

---

### 4.3.08 — Złożone składowe w a×b

| | |
|---|---|
| Lp. | 17 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a×b = (4, −2, 1) |
| Po błędzie | — |

**A — młodzież**

> Złóż trzy klocki koniec do początku. Żółta strzałka to wynik: (4, −2, 1).

**B — student (TTS v4.0)**

> Dodaj trzy składowe. Żółta strzałka to a×b = (4, −2, 1).

**C — student+ (tom)**

> Teraz dodamy do siebie te trzy wektory — składowe X, Y i Z ustawiają się kolejno koniec do początku. Żółta strzałka wynikowa to właśnie wynik iloczynu wektorowego a×b.

_Korekta (A / B / C / interakcja):_

---

### 4.3.09 — Wyznacznik 3×3

| | |
|---|---|
| Lp. | 18 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-frame) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Tę samą strzałkę można odczytać z jednej tabeli trzech wierszy. Nie musisz układać skomplikowanego rachunku — wystarczy wiedzieć, że to ten sam wynik.

**B — student (TTS v4.0)**

> Ten sam wektor dostajemy z jednej tabeli, której wiersze to wersory, a i b. To ten sam wynik co trzy cienie.

**C — student+ (tom)**

> Z trzech cieni otrzymaliśmy trzy składowe wektora a×b. Ten sam wynik możemy otrzymać w inny sposób — licząc wyznacznik macierzy 3×3. W górnym wierszu umieszczamy wersory osi î, ĵ, k̂, a pozostałe wiersze wypełniamy wektorami a i b. Ta jedna macierz zastępuje trzy minory 2×2, które liczyliśmy na ścianach.

_Korekta (A / B / C / interakcja):_

---

### 4.3.10 — Sarrus — dopisz dwie kolumny

| | |
|---|---|
| Lp. | 19 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-copy) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na tablicy widać rachunek. Dla tej sali wystarczy wynik — to ta sama wystająca strzałka.

**B — student (TTS v4.0)**

> Na tablicy widać rozwinięcie tabeli. W sali v4.0 nie układamy tego rachunku jako osobnego toku — to ten sam wektor (4, −2, 1).

**C — student+ (tom)**

> Wyznacznik takiej macierzy możemy policzyć za pomocą tzw. reguły Sarrusa. Zaczynamy od przepisania dwóch pierwszych kolumn obok macierzy.

_Korekta (A / B / C / interakcja):_

---

### 4.3.11 — Trzy iloczyny S₊

| | |
|---|---|
| Lp. | 20 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-plus) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | S₊ = 4î + 0ĵ + 1k̂ |
| Po błędzie | — |

**A — młodzież**

> Zielone linie na tablicy dają część plus. Zapamiętaj wynik, nie nazwę rachunku.

**B — student (TTS v4.0)**

> Zielone iloczyny dają część plus wyniku. To wciąż ten sam wektor a×b.

**C — student+ (tom)**

> Do liczenia wyznacznika 2×2 wykorzystywaliśmy przekątne macierzy — tutaj będzie podobnie — ale zamiast dwóch przekątnych, będzie ich sześć. Najpierw liczymy sumę zielonych iloczynów, oznaczymy ją jako S₊.

_Korekta (A / B / C / interakcja):_

---

### 4.3.12 — Trzy iloczyny S₋

| | |
|---|---|
| Lp. | 21 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-minus) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | S₋ = 0î + 2ĵ + 0k̂ |
| Po błędzie | — |

**A — młodzież**

> Czerwone linie dają część minus.

**B — student (TTS v4.0)**

> Czerwone iloczyny dają część minus wyniku.

**C — student+ (tom)**

> Podobnie obliczamy sumę czerwonych iloczynów. Ją oznaczymy jako S₋.

_Korekta (A / B / C / interakcja):_

---

### 4.3.13 — S₊ − S₋ = a×b

| | |
|---|---|
| Lp. | 22 / 26 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; schemat Sarrusa (cross-result) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 4î − 2ĵ + k̂ = (4, −2, 1) |
| Po błędzie | — |

**A — młodzież**

> Plus minus minus daje wystającą strzałkę: (4, −2, 1). To ten sam wynik co z trzech cieni.

**B — student (TTS v4.0)**

> Różnica obu części to a×b = (4, −2, 1). To ten sam wektor co z trzech cieni.

**C — student+ (tom)**

> Na koniec od sumy S₊ odejmujemy S₋. Wynik to właśnie wyznacznik macierzy 3×3. Zwróć uwagę, że jest to po prostu wersorowy zapis wektora a×b.

_Korekta (A / B / C / interakcja):_

---

### 4.4.01 — Pole równoległoboku = |a×b|

| | |
|---|---|
| Lp. | 23 / 26 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|a×b\| = √(16+4+1) = √21 / P = \|a\|·\|b\|·sin α = √21 / a·b = 2,  cos α = 2/5,  sin α = √21/5 |
| Po błędzie | — |

**A — młodzież**

> Długość wystającej strzałki to pole ramki. Przekątna tnie ramkę na pół — trójkąt ma połowę pola.

**B — student (TTS v4.0)**

> Pole równoległoboku rozpiętego na a i b jest równe długości a×b. Pole trójkąta to połowa: ½ |a×b|.

**C — student+ (tom)**

> Długość a×b odpowiada polu równoległoboku. W przykładzie |a×b| = √21 = |a|·|b|·sinα. Przekątna dzieli równoległobok na dwa trójkąty o polu ½ |a×b|.

_Korekta (A / B / C / interakcja):_

---

### 4.4.02 — Prostopadłość

| | |
|---|---|
| Lp. | 24 / 26 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)·a = 4−4+0 = 0 / (a×b)·b = 0−2+2 = 0 |
| Po błędzie | — |

**A — młodzież**

> Wystająca strzałka stoi w poprzek obu strzałek ramki. Nie leży na ramce.

**B — student (TTS v4.0)**

> a×b jest prostopadły do a i do b. Iloczyn skalarny z każdym z nich wynosi zero.

**C — student+ (tom)**

> Wynikowy wektor powinien być prostopadły do płaszczyzny, w której leży równoległobok, a więc także do wektorów a i b. Sprawdźmy to: iloczyn skalarny z każdym z nich daje dokładnie zero — rozpisane działania widzisz na tablicy. To dowód, że a×b stoi prostopadle zarówno do a, jak i do b.

_Korekta (A / B / C / interakcja):_

---

### 4.4.03 — Zwrot — reguła prawej dłoni

| | |
|---|---|
| Lp. | 25 / 26 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: przełącznik a×b ↔ b×a; żywy wektor a×b; równoległobok; reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | b×a = (−4, 2, −1) = −(a×b) |
| Po błędzie | — |

**A — młodzież**

> Prawa dłoń: palce od pierwszej strzałki do drugiej, kciuk pokazuje wynik. Złóż strzałki na jedną linię — ramka znika, wystająca strzałka ma długość zero.

**B — student (TTS v4.0)**

> Zwrot ustalamy regułą prawej dłoni: palce zawijamy od a do b, a kciuk wskazuje a×b. Niezerowe wektory są równoległe wtedy i tylko wtedy, gdy a×b = 0.

**C — student+ (tom)**

> Pozostała już tylko kwestia zwrotu wektora a×b — wyznaczamy go zgodnie z regułą prawej dłoni. Gdy palce zawijamy od wektora a do b, wyprostowany kciuk wskazuje zwrot a×b. Zobacz teraz, co się stanie, gdy odwrócimy kolejność działania. Teraz palce zawijamy od wektora b do wektora a, a wektor wynikowy odwraca zwrot — zgodnie z regułą antysymetrii: a×b = −(b×a).

_Korekta (A / B / C / interakcja):_

---

### 4.4.04 — Podsumowanie

| | |
|---|---|
| Lp. | 26 / 26 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|a×b\| = P / (a×b)·a = (a×b)·b = 0 / a×b = −(b×a) |
| Po błędzie | — |

**A — młodzież**

> Zapamiętaj trzy rzeczy: długość to pole, strzałka stoi w poprzek obu, zwrot daje prawa dłoń.

**B — student (TTS v4.0)**

> Zapamiętaj trzy fakty: długość to pole, a×b jest prostopadły do a i do b, a zwrot daje prawa dłoń.

**C — student+ (tom)**

> Zapamiętaj trzy najważniejsze informacje: (1) długość a×b to pole równoległoboku; (2) a×b jest prostopadły do a i do b; (3) zwrot ustala reguła prawej dłoni. W następnym module dojdzie trzeci wektor c i iloczyn mieszany — objętość.

_Korekta (A / B / C / interakcja):_

---

## Moduł 5 — Iloczyn mieszany

Konsultacje studenckie: Maria Bogusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `5.1.01` | 5.1 Wstęp do iloczynu mieszanego | Trzy wektory i wzór | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (a, b, c) | tak | tak |
| `5.1.02` | 5.1 Wstęp do iloczynu mieszanego | Równoległościan | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok; równoległościan | tak | tak |
| `5.2.01` | 5.2 Równoległościan — kąty proste | Zbuduj podstawę | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok | tak | tak |
| `5.2.02` | 5.2 Równoległościan — kąty proste | Wektor pola a×b | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok | tak | tak |
| `5.2.03` | 5.2 Równoległościan — kąty proste | Zbuduj równoległościan | goal | `place` | przenieś punkt do celu (lid-handle → (0, 4, 0), tolerancja 0.55). Scena: równoległobok; ślizg punktu: kopia podstawy; strefa przyciągania (1) | tak | tak |
| `5.2.04` | 5.2 Równoległościan — kąty proste | V = (a×b)·c | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.3.01` | 5.3 Nachylone wektory | c nachylone | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.3.02` | 5.3 Nachylone wektory | Zbuduj podstawę | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok | tak | tak |
| `5.3.03` | 5.3 Nachylone wektory | Narysuj wysokość | goal | `place` | przenieś punkt do celu (height-handle → (-1, 0, 0), tolerancja 0.5). Scena: żywy wektor a×b; równoległobok; równoległościan; ślizg punktu: h; strefa przyciągania (1) | tak | tak |
| `5.3.04` | 5.3 Nachylone wektory | V = (a×b)·c | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.3.05` | 5.3 Nachylone wektory | Objętość maksymalna | goal | `triple-volume` | obróć c aż V = Vmax (max). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.3.06` | 5.3 Nachylone wektory | V o połowę | goal | `triple-volume` | obróć c aż V ≈ Vmax/2 (half). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | — |
| `5.3.07` | 5.3 Nachylone wektory | Wektory komplanarne | goal | `triple-volume` | ustaw S ≈ 0 (koplanarność) (zero). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.3.08` | 5.3 Nachylone wektory | Ujemny iloczyn mieszany | goal | `triple-volume` | obróć c aż S < 0 (negative). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.4.01` | 5.4 Czworościan 1/6 | Przekrój po przekątnej | goal | `touch-all` | dotknij wszystkie wskazane obiekty (a, b). Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.4.02` | 5.4 Czworościan 1/6 | Wskaż czworościan | goal | `touch-all` | dotknij wszystkie wskazane obiekty (origin, a, b, c). Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.4.03` | 5.4 Czworościan 1/6 | 1 → 1/2 → 1/6 | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (solid-1, solid-half, solid-sixth). Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.5.01` | 5.5 Wyznacznik macierzy | Wyznacznik ze współrzędnych | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple) | tak | tak |
| `5.5.02` | 5.5 Wyznacznik macierzy | Sarrus i objętość 15 | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple) | tak | tak |
| `5.5.03` | 5.5 Wyznacznik macierzy | Kolejność wektorów | goal | `permutation` | wypróbuj 4 kolejności. Scena: tablica 6 permutacji; żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.5.04` | 5.5 Wyznacznik macierzy | Koplanarność | goal | `triple-volume` | ustaw S ≈ 0 (koplanarność) (zero). Scena: tablica 6 permutacji; żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
| `5.6.01` | 5.6 Podsumowanie | Dwa sposoby, jedna liczba | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; reguła prawej dłoni | tak | tak |

### Karty kroków (A / B / C)

### 5.1.01 — Trzy wektory i wzór

| | |
|---|---|
| Lp. | 1 / 22 |
| Sekcja | 5.1 Wstęp do iloczynu mieszanego |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (a, b, c) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kolejność: a, potem b, na końcu c. |
| Wzór na tablicy | [a, b, c] = (a×b)·c |
| Po błędzie | Dotykaj kolejno a, b i c. |

**A — młodzież**

> Trzem strzałkom dajemy jedną liczbę: najpierw wystająca z dwóch, potem „ile trzecia idzie w tę stronę”. Dotknij kolejno a, b i c.

**B — student (TTS v4.0)**

> Trzem wektorom iloczyn mieszany przypisuje jedną liczbę: [a, b, c] = a·(b×c). Dotknij kolejno a, b i c.

**C — student+ (tom)**

> Iloczyn mieszany dotyczy trzech wektorów w R³ i zapisujemy go jako (a×b)·c. Najpierw tworzymy iloczyn wektorowy, a potem mnożymy go skalarnie przez trzeci wektor. Dotknij kolejno trzech wektorów.

_Korekta (A / B / C / interakcja):_

---

### 5.1.02 — Równoległościan

| | |
|---|---|
| Lp. | 2 / 22 |
| Sekcja | 5.1 Wstęp do iloczynu mieszanego |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a=(0,0,1), b=(3,0,0), c=(0,4,0) |
| Po błędzie | — |

**A — młodzież**

> Ta liczba mówi, jak duże jest pudełko na trzech strzałkach. Minus znaczy tylko „na drugą stronę”.

**B — student (TTS v4.0)**

> Ta liczba to zorientowana objętość równoległościanu. Geometryczna objętość jest jej wartością bezwzględną.

**C — student+ (tom)**

> Trzy wektory wyznaczają równoległościan. Pole podstawy razy wysokość daje zorientowaną objętość S = (a×b)·c. Wartość bezwzględna to geometryczna objętość V.

_Korekta (A / B / C / interakcja):_

---

### 5.2.01 — Zbuduj podstawę

| | |
|---|---|
| Lp. | 3 / 22 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dwie strzałki rozpinają ramkę — dno pudełka.

**B — student (TTS v4.0)**

> Na wektorach a i b rozpięty jest równoległobok — podstawa bryły.

**C — student+ (tom)**

> Na wektorach a i b rozpięty jest równoległobok.

_Korekta (A / B / C / interakcja):_

---

### 5.2.02 — Wektor pola a×b

| | |
|---|---|
| Lp. | 4 / 22 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a×b = (0, 3, 0),  \|a×b\| = 3 |
| Po błędzie | — |

**A — młodzież**

> Strzałka wystająca z ramki ma długość równą polu dna. Tu długość wynosi 3.

**B — student (TTS v4.0)**

> Zorientowane pole podstawy wyraża a×b. Długość tej strzałki to pole równoległoboku.

**C — student+ (tom)**

> Wiesz już, że zorientowane pole tego równoległoboku jest wyrażone przez iloczyn wektorowy a×b. Jego wynikiem jest wektor o długości równej geometrycznemu polu równoległoboku i zwrocie odpowiadającemu jego orientacji.

_Korekta (A / B / C / interakcja):_

---

### 5.2.03 — Zbuduj równoległościan

| | |
|---|---|
| Lp. | 5 / 22 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (lid-handle → (0, 4, 0), tolerancja 0.55). Scena: równoległobok; ślizg punktu: kopia podstawy; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć zieloną kopię ramki albo słup i przesuń wzdłuż c aż do grotu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przenieś kopię ramki na koniec trzeciej strzałki. Powstaje pudełko. Przykład: 2, 3 i 4 dają 24 — tu 3 razy 4 daje 12.

**B — student (TTS v4.0)**

> Przenieś kopię podstawy na drugi koniec wektora c. Powstaje równoległościan. Objętość liczy się na żywo.

**C — student+ (tom)**

> Przenieś kopię podstawy na drugi koniec wektora c. W ten sposób powstaje równoległościan. Gdy c jest prostopadły do podstawy, jest to graniastosłup prosty, a długość c jest jego wysokością.

_Korekta (A / B / C / interakcja):_

---

### 5.2.04 — V = (a×b)·c

| | |
|---|---|
| Lp. | 6 / 22 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | S = (a×b)·c = 12,   V = \|S\| = 12 |
| Po błędzie | — |

**A — młodzież**

> Pole dna razy wysokość to wielkość pudełka. Tu liczba wynosi 12. Minus znaczyłby tylko „na drugą stronę”.

**B — student (TTS v4.0)**

> Pole podstawy razy wysokość to zorientowana objętość. Geometryczna objętość jest wartością bezwzględną. Tu V = 12.

**C — student+ (tom)**

> Pole podstawy pomnożone przez wysokość daje objętość równoległościanu. Dlatego iloczyn mieszany (a×b)·c daje zorientowaną objętość bryły S. Jej wartość bezwzględna jest równa geometrycznej objętości równoległościanu.

_Korekta (A / B / C / interakcja):_

---

### 5.3.01 — c nachylone

| | |
|---|---|
| Lp. | 7 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a=(2,0,1), b=(3,0,−1), c=(−1,3,0) |
| Po błędzie | — |

**A — młodzież**

> Pociągnij grot. Pudełko puchnie albo spłaszcza się — liczba zmienia się od razu. Teraz trzecia strzałka jest pochyła.

**B — student (TTS v4.0)**

> Porusz wektorami i patrz, jak zmienia się bryła. Objętość liczy się na żywo. Teraz c nie jest prostopadłe do podstawy.

**C — student+ (tom)**

> Dla pochyłych wektorów iloczyn mieszany nadal oznacza objętość: pole podstawy razy rzut c na kierunek a×b. Porusz wektorami; V liczy się na żywo.

_Korekta (A / B / C / interakcja):_

---

### 5.3.02 — Zbuduj podstawę

| | |
|---|---|
| Lp. | 8 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a×b = (0, 5, 0) |
| Po błędzie | — |

**A — młodzież**

> Znowu ramka z dwóch strzałek. Wystająca strzałka ma długość 5.

**B — student (TTS v4.0)**

> Znowu podstawa — równoległobok na a i b. Jego pole nadal wyraża a×b.

**C — student+ (tom)**

> Znowu zacznij od podstawy — równoległoboku rozpiętego na wektorach a i b. Jego zorientowane pole nadal jest wyrażone przez iloczyn wektorowy a×b.

_Korekta (A / B / C / interakcja):_

---

### 5.3.03 — Narysuj wysokość

| | |
|---|---|
| Lp. | 9 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (height-handle → (-1, 0, 0), tolerancja 0.5). Scena: żywy wektor a×b; równoległobok; równoległościan; ślizg punktu: h; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć punkt h albo biały słup i przesuń prostopadle na podstawę — do świecącego pierścienia. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Trzecia strzałka jest pochyła, więc wysokość to cień na wystającą strzałkę. Narysuj ten cień na dno.

**B — student (TTS v4.0)**

> c nie jest już wysokością, tylko nachyloną krawędzią. Rzut c na a×b to wysokość. Narysuj ją na podstawę.

**C — student+ (tom)**

> Wektor c nie jest już wysokością tej bryły, ale jej nachyloną krawędzią boczną. Dlatego korzystamy z iloczynu skalarnego i otrzymujemy rzut wektora c na kierunek a×b, czyli prostopadły do podstawy. Narysuj wysokość biegnącą z końca c prostopadle na podstawę.

_Korekta (A / B / C / interakcja):_

---

### 5.3.04 — V = (a×b)·c

| | |
|---|---|
| Lp. | 10 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | S = (a×b)·c = 15,   V = \|S\| = 15 |
| Po błędzie | — |

**A — młodzież**

> Ta sama liczba: pole ramki razy wysokość-cień. Tu pudełko ma 15.

**B — student (TTS v4.0)**

> Iloczyn skalarny łączy pole podstawy z rzutem c. Dostajemy zorientowaną objętość. Tu V = 15.

**C — student+ (tom)**

> Iloczyn skalarny łączy zorientowane pole podstawy z rzutem wektora c na kierunek normalny. Otrzymujemy S, czyli zorientowaną objętość równoległościanu. Jej wartość bezwzględna jest geometryczną objętością bryły.

_Korekta (A / B / C / interakcja):_

---

### 5.3.05 — Objętość maksymalna

| | |
|---|---|
| Lp. | 11 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | obróć c aż V = Vmax (max). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot c i obracaj, aż strzałka a×b i c będą prawie równoległe. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Obróć trzecią strzałkę, aż pudełko będzie największe. Największe jest, gdy stoi prosto na ramce.

**B — student (TTS v4.0)**

> Obróć c tak, żeby bryła miała jak największą objętość. Dzieje się tak, gdy c jest prostopadłe do podstawy.

**C — student+ (tom)**

> Długości wektorów pozostają stałe. Obróć c tak, żeby bryła miała jak największą objętość. Dzieje się tak, gdy jest on prostopadły do podstawy — cos α wynosi wtedy 1. Gdy c przechyla się od kierunku prostopadłego w stronę płaszczyzny podstawy, α rośnie od 0° do 90°, a geometryczna objętość maleje do zera.

_Korekta (A / B / C / interakcja):_

---

### 5.3.06 — V o połowę

| | |
|---|---|
| Lp. | 12 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | obróć c aż V ≈ Vmax/2 (half). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | Nachyl c, aż V ≈ Vmax / 2. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Teraz nachyl trzecią strzałkę, aż pudełko będzie o połowę mniejsze.

**B — student (TTS v4.0)**

> Teraz obróć c tak, żeby geometryczna objętość bryły spadła o połowę.

**C — student+ (tom)**

> Teraz obróć c tak, żeby geometryczna objętość bryły spadła o połowę.

_Korekta (A / B / C / interakcja):_

---

### 5.3.07 — Wektory komplanarne

| | |
|---|---|
| Lp. | 13 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | ustaw S ≈ 0 (koplanarność) (zero). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Połóż c na płaszczyźnie podstawy — S ≈ 0. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Połóż trzecią strzałkę na ramce dwóch pierwszych. Pudełko staje się płaskie — liczba zero.

**B — student (TTS v4.0)**

> Obróć wektor c tak, aby znalazł się w płaszczyźnie rozpiętej przez a i b. Wysokość spada do zera, więc iloczyn mieszany też wynosi zero. Wektory są wtedy komplanarne.

**C — student+ (tom)**

> Obróć c tak, żeby znalazł się w płaszczyźnie a i b. Trzy wektory są komplanarne. Wysokość spada do zera, objętość i iloczyn mieszany też.

_Korekta (A / B / C / interakcja):_

---

### 5.3.08 — Ujemny iloczyn mieszany

| | |
|---|---|
| Lp. | 14 / 22 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | obróć c aż S < 0 (negative). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przenieś c pod płaszczyznę podstawy, aż S < 0. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zamień stronę trzeciej strzałki. Pudełko wygląda tak samo, liczba zmienia znak.

**B — student (TTS v4.0)**

> Zamień miejscami stronę c. Objętość zostaje ta sama, a znak iloczynu się odwraca.

**C — student+ (tom)**

> Obróć wektor c tak, żeby przeszedł na drugą stronę płaszczyzny podstawy — kąt pomiędzy wektorem c a kierunkiem a×b będzie wtedy rozwarty, a cos α będzie ujemny. Cały iloczyn mieszany również zmienił znak na minus. Geometryczna objętość nadal jest wartością bezwzględną iloczynu mieszanego. Zmiana znaku oznacza zmianę orientacji uporządkowanej trójki wektorów.

_Korekta (A / B / C / interakcja):_

---

### 5.4.01 — Przekrój po przekątnej

| | |
|---|---|
| Lp. | 15 / 22 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (a, b). Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Wróćmy do plusa. Przetnij pudełko po przekątnej na pół. Dotknij grotów a i b.

**B — student (TTS v4.0)**

> Wróćmy do dodatniego znaku. Dotknij grotów a i b, żeby przeciąć równoległościan wzdłuż przekątnej podstawy na pół.

**C — student+ (tom)**

> Wróćmy do przypadku dodatniego. Taką bryłę możemy podzielić na mniejsze części. Dotknij grotów wektorów a i b, żeby przeciąć równoległościan wzdłuż przekątnej podstawy na pół.

_Korekta (A / B / C / interakcja):_

---

### 5.4.02 — Wskaż czworościan

| | |
|---|---|
| Lp. | 16 / 22 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (origin, a, b, c). Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij O oraz grotów a, b i c. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Połówkę tniemy na trzy ostrosłupy. Piramidka na a, b i c to jedna szósta pudełka. Dotknij jej wierzchołków.

**B — student (TTS v4.0)**

> Powstał graniastosłup o trójkątnej podstawie. Można go podzielić na trzy ostrosłupy o tej samej objętości. Czworościan na a, b i c ma jedną szóstą objętości równoległościanu. Dotknij wierzchołków.

**C — student+ (tom)**

> Powstał graniastosłup o trójkątnej podstawie. Można go podzielić na trzy ostrosłupy o tej samej objętości. Jeden z nich zbudowany bezpośrednio na wektorach a, b i c. Dotknij jego wierzchołków.

_Korekta (A / B / C / interakcja):_

---

### 5.4.03 — 1 → 1/2 → 1/6

| | |
|---|---|
| Lp. | 17 / 22 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (solid-1, solid-half, solid-sixth). Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kolejność: najpierw całość (1), potem połowa, na końcu czworościan 1/6. |

**A — młodzież**

> Dotknij brył 1, ½ i ⅙. Piramidka to jedna szósta pudełka.

**B — student (TTS v4.0)**

> Dotknij kolejno brył: 1, 1/2, 1/6. Czworościan ma jedną szóstą objętości równoległościanu.

**C — student+ (tom)**

> Najpierw podzieliliśmy objętość przez dwa, potem przez trzy. Czworościan ma w takim razie jedną szóstą objętości równoległościanu z iloczynu mieszanego. Dotknij kolejno brył: 1, 1/2, 1/6.

_Korekta (A / B / C / interakcja):_

---

### 5.5.01 — Wyznacznik ze współrzędnych

| | |
|---|---|
| Lp. | 18 / 22 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Tę samą liczbę można odczytać z tabeli trzech wierszy. W sali nie układamy skomplikowanego rachunku — wystarczy wiedzieć, że to ten sam wynik.

**B — student (TTS v4.0)**

> Iloczyn mieszany [a, b, c] jest równy wyznacznikowi macierzy, której wiersze to a, b i c.

**C — student+ (tom)**

> Klasyczne obliczenia zastępujemy wyznacznikiem macierzy o wierszach a, b i c. Wynik to to samo S. Reguła Sarrusa zostaje w implementacji jako opcja rachunku, nie jako osobny tok sali v4.0.

_Korekta (A / B / C / interakcja):_

---

### 5.5.02 — Sarrus i objętość 15

| | |
|---|---|
| Lp. | 19 / 22 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)·c = S = 15 / det = 15 / \|S\| = V = 15 |
| Po błędzie | — |

**A — młodzież**

> Z tabeli wychodzi 15 — tyle samo co z pudełka.

**B — student (TTS v4.0)**

> Wynik to ta sama zorientowana objętość: 15. Oba zapisy dają tę samą liczbę.

**C — student+ (tom)**

> Wynik to zorientowana objętość bryły — to samo S, które liczyliśmy za pomocą iloczynu mieszanego jako pole podstawy razy wysokość. Oba zapisy dają nam ten sam wynik — 15. Minory 2×2 w rozwinięciu reguły Sarrusa to składowe iloczynu wektorowego, które pojawiły się w poprzednim rozdziale.

_Korekta (A / B / C / interakcja):_

---

### 5.5.03 — Kolejność wektorów

| | |
|---|---|
| Lp. | 20 / 22 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | goal |
| Cel (silnik) | `permutation` |
| Interakcja | wypróbuj 4 kolejności. Scena: tablica 6 permutacji; żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Zielone przyciski to parzyste permutacje (+), czerwone — nieparzyste (−). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przesuń nazwy w kółko: plus zostaje. Jedna zamiana — minus. Wypróbuj cztery ustawienia.

**B — student (TTS v4.0)**

> Przy przestawieniu cyklicznym znak zostaje. Dwie zamiany dają plus, jedna — minus. Wypróbuj cztery konfiguracje.

**C — student+ (tom)**

> Przesunięcie cykliczne znaku nie zmienia. Parzysta liczba zamian daje plus, nieparzysta — minus. Naciskając przyciski zmieniasz kolejność wektorów. Wypróbuj 4 różne konfiguracje.

_Korekta (A / B / C / interakcja):_

---

### 5.5.04 — Koplanarność

| | |
|---|---|
| Lp. | 21 / 22 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | ustaw S ≈ 0 (koplanarność) (zero). Scena: tablica 6 permutacji; żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Cztery pinezki leżą na jednej kartce, gdy trzy kroki między nimi dają puste pudełko. Połóż c na ramce a i b.

**B — student (TTS v4.0)**

> Cztery punkty leżą na jednej płaszczyźnie, gdy iloczyn mieszany wektorów AB, AC i AD wynosi zero. Tu: połóż c w płaszczyźnie a i b.

**C — student+ (tom)**

> Współpłaszczyznowość punktów A, B, C, D jest równoważna komplanarności wektorów AB, AC i AD, czyli [AB, AC, AD] = 0. Ustaw c w płaszczyźnie a i b — objętość i iloczyn mieszany wynoszą wtedy zero.

_Korekta (A / B / C / interakcja):_

---

### 5.6.01 — Dwa sposoby, jedna liczba

| | |
|---|---|
| Lp. | 22 / 22 |
| Sekcja | 5.6 Podsumowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | [a, b, c] = (a×b)·c = det[a; b; c] |
| Po błędzie | — |

**A — młodzież**

> Jedna liczba opisuje trójkę. Jej wielkość to objętość, zero — wszystko leży płasko. Koniec kursu. Brawo!

**B — student (TTS v4.0)**

> Jedna liczba opisuje trójkę wektorów. Jej wartość bezwzględna to objętość, a zero oznacza, że wektory leżą w jednej płaszczyźnie. Koniec kursu.

**C — student+ (tom)**

> Na tym kończymy kurs: od R² i R³ przez wektory aż do iloczynów skalarnego, wektorowego i mieszanego. Zero iloczynu mieszanego to komplanarność; wartość bezwzględna to objętość. Gratulacje!

_Korekta (A / B / C / interakcja):_

---
