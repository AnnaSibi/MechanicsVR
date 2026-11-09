# Lekcje — trzy ścieżki narracji i tabela interakcji

Dokument do korekty ze studentami. Każdy krok ma **tę samą scenę i ten sam gest**, inne słowa na ścieżkach A / B / C.

- **A — młodzież:** plansza, strzałka, klocek, ramka, pudełko; bez wzorów i żargonu tomu.
- **B — student:** TTS ze scenariusza v4.0 słowo w słowo. W module 3: „tabela dziewięciu iloczynów”, **bez słowa „tensor”**. Nigdy „odwrotny” — tylko **przeciwny**.
- **C — student+:** język tomu (wersory, a⊗b i ślad, biwektor a∧b, Sarrus, iloczyn mieszany).

Kolumny **A≠B** / **B≠C** w tabeli spisu mówią, czy teksty naprawdę się różnią. Pole *Korekta* pod kartą zostaw puste albo wpisz poprawkę.

Źródło: `docs/lekcje` (teoria i doklejone `kroki` ćwiczeń), tak jak sala. Autor: dr inż. Anna Sibilska. Konsultacja modułów 1–5: Maria Bogusz..

## Legenda celów (silnik)

| Typ celu | Co zalicza krok |
|---|---|
| `none` | krok sam przechodzi dalej |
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
| `moved-any` | porusz dowolny z wymienionych grotów |
| `menu` | jeszcze raz, następne ćwiczenie albo sala |
| `play-motion` | odtwórz ruch na scenie |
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

## Moduł 1 — Wektor w 2D

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `1.1.01` | 1.1 Układ R² | Aktywacja laboratorium | auto | `none` | automatycznie | — | — |
| `1.1.02` | 1.1 Układ R² | Dotknij początku układu | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | tak |
| `1.1.03` | 1.1 Układ R² | Początek O | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `1.1.04` | 1.1 Układ R² | Oś X | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.05` | 1.1 Układ R² | Dotknij osi X | goal | `touch` | dotknij wskazany obiekt (id: axis-x) | — | tak |
| `1.1.06` | 1.1 Układ R² | Podziałka osi X | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `1.1.07` | 1.1 Układ R² | Oś Y | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `1.1.08` | 1.1 Układ R² | Dotknij osi Y | goal | `touch` | dotknij wskazany obiekt (id: axis-y) | — | tak |
| `1.1.09` | 1.1 Układ R² | Współrzędne punktu | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.10` | 1.1 Układ R² | Wybierz punkt x = 2 | goal | `touch-any` | wybierz właściwy punkt (id: p1 \| p2) | tak | tak |
| `1.1.11` | 1.1 Układ R² | Wskaż punkt (−2, −1) | goal | `touch` | dotknij wskazany obiekt (id: p5) | tak | tak |
| `1.1.12` | 1.1 Układ R² | Koniec 1.1 | explore | `continue` | przeczytaj i idź dalej | — | tak |
| `1.2.01` | 1.2 Definicja wektora | Aktywacja 1.2 | auto | `none` | automatycznie | — | — |
| `1.2.02` | 1.2 Definicja wektora | Zlokalizuj punkt (2, 3) | goal | `touch` | dotknij wskazany obiekt (id: p1) | tak | — |
| `1.2.04` | 1.2 Definicja wektora | Wektor zaczepiony | goal | `touch` | dotknij wskazany obiekt (id: hooked) | tak | tak |
| `1.2.05` | 1.2 Definicja wektora | Składowa Y | goal | `touch` | dotknij wskazany obiekt (id: comp-y) | tak | tak |
| `1.2.06` | 1.2 Definicja wektora | Składowa X | goal | `touch` | dotknij wskazany obiekt (id: comp-x) | tak | — |
| `1.2.07` | 1.2 Definicja wektora | Moduł wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.2.08` | 1.2 Definicja wektora | Wektor ślizgowy | goal | `snap` | przeciągnij do świecącego pierścienia (sliding → slide-zone). Scena: a(ℓ): ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `1.2.09` | 1.2 Definicja wektora | Wektor swobodny | goal | `snap` | przeciągnij do świecącego pierścienia (free → free-zone). Scena: a: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.2.10` | 1.2 Definicja wektora | Koniec 1.2 | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.3.01` | 1.3 Skalowanie | Wprowadzenie do skalowania | explore | `continue` | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `1.3.02` | 1.3 Skalowanie | Skalowanie λ > 0 | goal | `snap` | przeciągnij do świecącego pierścienia (scaled-a → tip-plus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.3.03` | 1.3 Skalowanie | Liczba ujemna | goal | `snap` | przeciągnij do świecącego pierścienia (scaled-a → tip-minus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.3.04` | 1.3 Skalowanie | Wektor przeciwny | goal | `snap` | przeciągnij do świecącego pierścienia (scaled-a → tip-reverse). Scena: suwak λ; −a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.3.05` | 1.3 Skalowanie | Koniec 1.3 | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.4.01` | 1.4 Dodawanie | Wprowadzenie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.4.02` | 1.4 Dodawanie | Metoda trójkąta | goal | `snap` | przeciągnij do świecącego pierścienia (b → b-right). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.4.02b` | 1.4 Dodawanie | Wynik a + b | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok; bez odczytów na żywo | tak | tak |
| `1.4.03` | 1.4 Dodawanie | a + (−a) → zero | goal | `snap` | przeciągnij do świecącego pierścienia (neg-a → neg-on-a). Scena: −a: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.4.04` | 1.4 Dodawanie | Wektor zerowy | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | tak |
| `1.4.05` | 1.4 Dodawanie | Odejmowanie = dodaj przeciwny | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → negb-right). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.4.06` | 1.4 Dodawanie | Wskaż a − b | goal | `touch` | dotknij wskazany obiekt (id: diff) | tak | tak |
| `1.4.07` | 1.4 Dodawanie | Koniec Modułu 1 | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | — |
| `1.e.01` | Ćwiczenia | Punkt (−2, −1) | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `1.e.02` | Ćwiczenia | Para współrzędnych | goal | `quiz` | wybierz odpowiedź: ✓ (3, 1); ○ (1, 3); ○ (−3, 1); ○ (3, −1). Scena: bez odczytów na żywo; tablica: Współrzędne | tak | tak |
| `1.e.03` | Ćwiczenia | Składowe | goal | `quiz` | wybierz odpowiedź: ✓ (3, 4); ○ (5, 8); ○ (4, 6); ○ (1, 2). Scena: bez odczytów na żywo; tablica: Składowe | tak | tak |
| `1.e.04` | Ćwiczenia | Wektor (2, 1) | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `1.e.05` | Ćwiczenia | Kąt prosty | goal | `quiz` | wybierz odpowiedź: ✓ (0, 2); ○ (3, 1); ○ (1, 0); ○ (−2, 1). Scena: bez odczytów na żywo; tablica: Kąt prosty | tak | tak |
| `1.e.06` | Ćwiczenia | Długość | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 7; ○ 12; ○ 1. Scena: bez odczytów na żywo; tablica: Długość | tak | tak |
| `1.e.07` | Ćwiczenia | Złóż sumę | goal | `snap` | przeciągnij do świecącego pierścienia (b → ogon-b). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.e.08` | Ćwiczenia | Suma | goal | `quiz` | wybierz odpowiedź: ✓ (1, 2); ○ (1, 0); ○ (0, 2); ○ (2, 1). Scena: bez odczytów na żywo; tablica: Suma | tak | tak |
| `1.e.09` | Ćwiczenia | Trójkąt | goal | `quiz` | wybierz odpowiedź: ✓ (2, 2); ○ (2, 0); ○ (0, 0); ○ (0, 4). Scena: bez odczytów na żywo; tablica: Trójkąt | tak | tak |
| `1.e.10` | Ćwiczenia | Złóż różnicę | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → ogon-neg). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.e.11` | Ćwiczenia | Różnica | goal | `quiz` | wybierz odpowiedź: ✓ (3, 0); ○ (5, 2); ○ (4, 1); ○ (3, 2). Scena: bez odczytów na żywo; tablica: Różnica | tak | tak |
| `1.e.12` | Ćwiczenia | Skalar ujemny | goal | `quiz` | wybierz odpowiedź: ✓ (−2, 0); ○ (2, 0); ○ (0, −2); ○ (−1, 0). Scena: bez odczytów na żywo; tablica: Skalar ujemny | tak | tak |
| `1.e.13` | Ćwiczenia | Strzałka równoległa | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `1.e.14` | Ćwiczenia | Równoległe | goal | `quiz` | wybierz odpowiedź: ✓ (4, 0); ○ (0, 2); ○ (1, 1); ○ (0, −1). Scena: bez odczytów na żywo; tablica: Równoległe | tak | tak |
| `1.e.15` | Ćwiczenia | Prostopadłe | goal | `quiz` | wybierz odpowiedź: ✓ (0, 3); ○ (1, 0); ○ (4, 0); ○ (2, 1). Scena: bez odczytów na żywo; tablica: Prostopadłe | tak | tak |
| `1.e.16` | Ćwiczenia | Wektor przeciwny | goal | `snap` | przeciągnij do świecącego pierścienia (odwrot → grot-minus). Scena: bez odczytów na żywo; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `1.e.17` | Ćwiczenia | Wektor zerowy | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0); ○ (1, 0); ○ (0, 1); ○ (1, 1). Scena: bez odczytów na żywo; tablica: Wektor zerowy | tak | tak |
| `1.e.18` | Ćwiczenia | Długość po skalowaniu | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 5; ○ 3; ○ 9. Scena: bez odczytów na żywo; tablica: Długość po skalowaniu | tak | tak |

### Karty kroków (A / B / C)

### 1.1.01 — Aktywacja laboratorium

| | |
|---|---|
| Lp. | 1 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | auto |
| Cel (silnik) | `none` |
| Cel w GUI | — |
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
| Lp. | 2 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij złotej sfery w środku — to początek układu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zacznij od tego punktu. To O — punkt, od którego mierzymy wszystko na planszy. Dotknij go.

**B — student (TTS v4.0)**

> Witaj na wirtualnej lekcji algebry wektorowej. Na wstępie zagłębimy się w tajemnice dwuwymiarowego układu współrzędnych, oznaczanego jako R².

**C — student+ (tom)**

> Witaj w wirtualnym laboratorium. Ten punkt to początek układu współrzędnych, oznaczany literą O (origin). Dotknij go, aby wyruszyć ku R².

_Korekta (A / B / C / interakcja):_

---

### 1.1.03 — Początek O

| | |
|---|---|
| Lp. | 3 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> To O — punkt, od którego mierzymy wszystko na planszy.

**B — student (TTS v4.0)**

> Ten punkt to początek układu współrzędnych, oznaczany często literą O (origin). Jest to punkt odniesienia dla wszystkich obiektów w tej przestrzeni.

**C — student+ (tom)**

> Ten punkt to początek układu współrzędnych, oznaczany często literą O (origin). Jest to punkt odniesienia dla wszystkich obiektów w tej przestrzeni.

_Korekta (A / B / C / interakcja):_

---

### 1.1.04 — Oś X

| | |
|---|---|
| Lp. | 4 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś X leży poziomo. W prawo rosną liczby dodatnie, w lewo — ujemne. Odległość od O to wartość bezwzględna liczby.

**B — student (TTS v4.0)**

> Przez punkt O przechodzi oś X. Jest to pozioma oś układu współrzędnych.

**C — student+ (tom)**

> Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.

_Korekta (A / B / C / interakcja):_

---

### 1.1.05 — Dotknij osi X

| | |
|---|---|
| Lp. | 5 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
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
| Lp. | 6 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś X leży poziomo. W prawo rosną liczby dodatnie, w lewo — ujemne. Odległość od O to wartość bezwzględna liczby.

**B — student (TTS v4.0)**

> Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.

**C — student+ (tom)**

> Punkty osi X stanowią odwzorowanie zbioru liczb rzeczywistych. Każdy punkt reprezentuje jedną liczbę; wartość bezwzględna to odległość od początku układu. Oś rozciąga się do nieskończoności w obu kierunkach.

_Korekta (A / B / C / interakcja):_

---

### 1.1.07 — Oś Y

| | |
|---|---|
| Lp. | 7 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś Y stoi pionowo, prostopadle do osi X. Razem tworzą kratkę planszy.

**B — student (TTS v4.0)**

> Oś Y jest prostopadła do osi X. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych — układ kartezjański.

**C — student+ (tom)**

> Oś Y jest prostopadła do osi X. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych — układ kartezjański.

_Korekta (A / B / C / interakcja):_

---

### 1.1.08 — Dotknij osi Y

| | |
|---|---|
| Lp. | 8 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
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
| Lp. | 9 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Każde pole planszy ma dwie liczby: najpierw w bok (oś X), potem w górę albo w dół (oś Y).

**B — student (TTS v4.0)**

> Położenie dowolnego punktu w układzie zdefiniowane jest przez dwie liczby, współrzędną poziomą iks i pionową igrek.

**C — student+ (tom)**

> W dwuwymiarowym układzie punkt reprezentowany jest przez parę współrzędnych x i y.

_Korekta (A / B / C / interakcja):_

---

### 1.1.10 — Wybierz punkt x = 2

| | |
|---|---|
| Lp. | 10 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch-any` |
| Cel w GUI | — |
| Interakcja | wybierz właściwy punkt (id: p1 \| p2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Szukamy punktu leżącego na pionowej prostej x = 2. |
| Wzór na tablicy | — |
| Po błędzie | To nie jest punkt o współrzędnej x = 2. Spróbuj ponownie. |

**A — młodzież**

> Najpierw idź w bok. Wybierz pole, które ma pierwszą liczbę równą 2.

**B — student (TTS v4.0)**

> Pierwsza liczba to współrzędna na osi X, np. x równe dwa. Wybierz odpowiadający temu punkt.

**C — student+ (tom)**

> Pierwsza współrzędna to x. Wybierz punkt leżący na prostej x = 2.

_Korekta (A / B / C / interakcja):_

---

### 1.1.11 — Wskaż punkt (−2, −1)

| | |
|---|---|
| Lp. | 11 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: p5) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Trzeci oktant płaszczyzny: x ujemne, y ujemne. |
| Wzór na tablicy | — |
| Po błędzie | To nie jest poprawny punkt. |

**A — młodzież**

> Wskaż pole (−2, −1). Ujemne liczby leżą na lewo i w dół od O.

**B — student (TTS v4.0)**

> Kolejność jest ustalona: pierwsza liczba to x = −2, druga to y = −1. Dotknij ten punkt.

**C — student+ (tom)**

> W dwuwymiarowym układzie punkt reprezentowany jest przez parę współrzędnych x i y. Np. x minus dwa i y minus jeden. Dotknij odpowiadający temu punkt.

_Korekta (A / B / C / interakcja):_

---

### 1.1.12 — Koniec 1.1

| | |
|---|---|
| Lp. | 12 / 52 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 13 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | auto |
| Cel (silnik) | `none` |
| Cel w GUI | — |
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
| Lp. | 14 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: p1) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest poprawny punkt. |

**A — młodzież**

> Zlokalizuj pole, które ma liczby dwa i trzy.

**B — student (TTS v4.0)**

> Zlokalizuj punkt o współrzędnych dwa i trzy.

**C — student+ (tom)**

> Zlokalizuj punkt o współrzędnych dwa i trzy.

_Korekta (A / B / C / interakcja):_

---

### 1.2.04 — Wektor zaczepiony

| | |
|---|---|
| Lp. | 15 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: hooked) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Składowe przy starcie w O.** a = B − O = (2, 3) |
| Po błędzie | — |

**A — młodzież**

> Strzałka startuje w O i kończy w B = (2, 3). Jest przyklejona do O — to wektor zaczepiony. Składowe a są równe współrzędnym B, bo początek ma same zera. Dotknij strzałkę.

**B — student (TTS v4.0)**

> Punkt B = (2, 3) to miejsce końca. Składowe wektora a = B − O wynoszą (2, 3). Liczby są te same, bo początek leży w O. Dotknij wektor.

**C — student+ (tom)**

> Współrzędne punktu B to (2, 3). Składowe a = B − O to też (2, 3), bo początek jest w O. Gdyby start leżał gdzie indziej, składowe byłyby różnicą koniec minus początek. Dotknij wektor.

_Korekta (A / B / C / interakcja):_

---

### 1.2.05 — Składowa Y

| | |
|---|---|
| Lp. | 16 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: comp-y) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Składowe wektora.** a = (aₓ, aᵧ) = (2, 3) |
| Po błędzie | — |

**A — młodzież**

> Krok dzieli się na składowe: aₓ = 2 w prawo i aᵧ = 3 w górę. Zgadzają się ze współrzędnymi końca B, bo start jest w O. Dotknij pionowej składowej aᵧ.

**B — student (TTS v4.0)**

> Składowe aₓ i aᵧ to koniec minus początek, tu (2, 3). Współrzędne punktu B są takie same tylko dlatego, że początek leży w O. Dotknij pionowej składowej aᵧ.

**C — student+ (tom)**

> Składowe to przesunięcia wzdłuż osi: aₓ = 2, aᵧ = 3. Równają się współrzędnym końca, ponieważ początek wektora leży w O. Dotknij składowej aᵧ.

_Korekta (A / B / C / interakcja):_

---

### 1.2.06 — Składowa X

| | |
|---|---|
| Lp. | 17 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: comp-x) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij poziomej składowej aₓ — tej, która idzie w bok.

**B — student (TTS v4.0)**

> Dotknij poziomej składowej aₓ.

**C — student+ (tom)**

> Dotknij poziomej składowej aₓ.

_Korekta (A / B / C / interakcja):_

---

### 1.2.07 — Moduł wektora

| | |
|---|---|
| Lp. | 18 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Twierdzenie Pitagorasa.** \|a\| = √(aₓ² + aᵧ²) = √13 = \|v\|.  v = Q − P = (2, 3), Q = (3, 2) |
| Po błędzie | — |

**A — młodzież**

> Długość liczymy ze składowych. Złota ma aₓ = 2 i aᵧ = 3. Błękitna ma te same składowe, więc tę samą długość, ale startuje w P i jej koniec Q = (3, 2) to inne miejsce.

**B — student (TTS v4.0)**

> Długość liczymy ze składowych: |a| = √(aₓ² + aᵧ²). Złota strzałka startuje w O, więc jej składowe są równe współrzędnym końca B. Błękitna ma te same składowe (2, 3), więc |v| = |a|, a współrzędne jej końca Q to (3, 2).

**C — student+ (tom)**

> Moduł zależy tylko od składowych. Równość składowych i współrzędnych końca zachodzi dla strzałki z O: a = B − O. Dla v = Q − P składowe to (2, 3), więc |v| = |a| = √13, a punkt Q leży w (3, 2).

_Korekta (A / B / C / interakcja):_

---

### 1.2.08 — Wektor ślizgowy

| | |
|---|---|
| Lp. | 19 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (sliding → slide-zone). Scena: a(ℓ): ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć trzon strzałki. Wolno jej jechać wyłącznie po różowej prostej — do świecącego pierścienia. |
| Wzór na tablicy | 1 stopień swobody: ruch wzdłuż linii działania |
| Po błędzie | — |

**A — młodzież**

> Wektor ślizgowy to krok, który możemy przesuwać tylko wzdłuż jednej prostej linii. Przesuń go po tej linii.

**B — student (TTS v4.0)**

> Wektor przesuwny, po angielsku sliding, nazywamy też ślizgowym. Wolno go przesuwać tylko wzdłuż jednej prostej, czyli linii działania. Długość, kierunek i zwrot zostają. Przesuń a(ℓ) po tej prostej.

**C — student+ (tom)**

> Wektor ślizgowy, inaczej przesuwny, ma ustaloną prostą działania. Wolno zmieniać tylko położenie wzdłuż tej prostej. Przesuń a(ℓ).

_Korekta (A / B / C / interakcja):_

---

### 1.2.09 — Wektor swobodny

| | |
|---|---|
| Lp. | 20 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (free → free-zone). Scena: a: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć i przenieś strzałkę równolegle — kierunek zostaje zamrożony. |
| Wzór na tablicy | Translacja równoległa: \|a\|, kierunek i zwrot stałe |
| Po błędzie | — |

**A — młodzież**

> Tę samą strzałkę wolno przenieść na inne pole. Długość, kierunek i zwrot zostają takie same — to wektor swobodny. Przesuń go.

**B — student (TTS v4.0)**

> To ta sama strzałka co a(ℓ), o składowych (2, 1). Wektor swobodny wolno przenieść równolegle: długość, kierunek i zwrot zostają. Złap a i przesuń go do pierścienia.

**C — student+ (tom)**

> Wektor swobodny przenosimy równolegle po płaszczyźnie. Długość, kierunek i zwrot są ustalone; zmienia się tylko położenie. Składowe zostają (2, 1). Złap a i przesuń go.

_Korekta (A / B / C / interakcja):_

---

### 1.2.10 — Koniec 1.2

| | |
|---|---|
| Lp. | 21 / 52 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> a(p) zostaje przy punkcie, a(ℓ) jedzie po prostej, a przenosisz równolegle. Tu wszystkie trzy mają tę samą długość. Dalej: wydłużanie i dokładanie kroków.

**B — student (TTS v4.0)**

> a(p) ma ustalony punkt zaczepienia, a(ℓ) ustaloną prostą, a przenosisz równolegle. Na tej scenie składowe wszystkich trzech to (2, 3). Dalej: mnożenie przez skalar i suma.

**C — student+ (tom)**

> Więzy rozróżniają typy: a(p) jest zaczepione w punkcie, a(ℓ) ślizga się po prostej, a jest swobodne. Na tej scenie składowe wszystkich trzech to (2, 3), więc typ nie wynika ze składowych. Dalej: mnożenie przez skalar i suma.

_Korekta (A / B / C / interakcja):_

---

### 1.3.01 — Wprowadzenie do skalowania

| | |
|---|---|
| Lp. | 22 / 52 |
| Sekcja | 1.3 Skalowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 23 / 52 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-plus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot cyjanowej strzałki i wyciągnij ją do świecącego pierścienia (λ ≈ 2). |
| Wzór na tablicy | λ > 0 → ten sam kierunek i zwrot, \|λa\| = λ\|a\| |
| Po błędzie | — |

**A — młodzież**

> Suwak powyżej 1 wydłuża krok i nie zmienia strony. Między 0 a 1 krok się skraca. Ustaw λ = 2.

**B — student (TTS v4.0)**

> Dla λ > 0 mnożymy każdą składową przez λ. Kierunek i zwrot zostają, a długość staje się λ|a|. Przy λ = 1 długość się nie zmienia. Ustaw λ = 2.

**C — student+ (tom)**

> Mnożenie przez skalar λ > 0 mnoży każdą składową przez λ. Kierunek i zwrot zostają, |λa| = λ|a|. Długość rośnie tylko dla λ > 1. Ustaw λ = 2.

_Korekta (A / B / C / interakcja):_

---

### 1.3.03 — Liczba ujemna

| | |
|---|---|
| Lp. | 24 / 52 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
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
| Lp. | 25 / 52 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-reverse). Scena: suwak λ; −a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | −a = (−1) · a |
| Po błędzie | — |

**A — młodzież**

> Krok wstecz o tej samej długości to wektor przeciwny. Ustaw λ = −1.

**B — student (TTS v4.0)**

> Wektor przeciwny to wektor pomnożony przez −1. Ma tę samą długość i ten sam kierunek, a zwrot przeciwny.

**C — student+ (tom)**

> Wektor przeciwny do a to (−1)·a. Składowe zmieniają znak, długość i kierunek zostają, zwrot się odwraca.

_Korekta (A / B / C / interakcja):_

---

### 1.3.05 — Koniec 1.3

| | |
|---|---|
| Lp. | 26 / 52 |
| Sekcja | 1.3 Skalowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Suwak umie wydłużyć, skrócić albo odwrócić krok. Dalej: dokładanie kroków.

**B — student (TTS v4.0)**

> W tym rozdziale nauczyliśmy się skalowania wektora. Dalej czeka nas dodawanie i odejmowanie wektorów.

**C — student+ (tom)**

> W tym rozdziale nauczyliśmy się skalowania dwuwymiarowego wektora. Dalej: dodawanie i odejmowanie.

_Korekta (A / B / C / interakcja):_

---

### 1.4.01 — Wprowadzenie

| | |
|---|---|
| Lp. | 27 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 28 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (b → b-right). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć jasną kulkę na wektorze b i dociągnij ogon do grotu a (świecący pierścień). Zielona strzałka pokazuje sumę. |
| Wzór na tablicy | a + b = (aₓ + bₓ, aᵧ + bᵧ) |
| Po błędzie | — |

**A — młodzież**

> Dołóż drugi krok na koniec pierwszego. Razem dają jeden duży krok — sumę. Przeciągnij b na koniec a.

**B — student (TTS v4.0)**

> Dodając wektory, sumujemy osobno ich poziome i pionowe składowe. Chwyć wektor b i przeciągnij go, żeby stworzyć trójkąt z drugim wektorem. Sumę wektorów liczymy, dodając osobno składowe wzdłuż osi X i Y. Graficznie widać to w metodzie trójkąta: początek wektora b zaczepiamy na końcu wektora a.

**C — student+ (tom)**

> Rachunkowo dodawanie polega na dodaniu odpowiednich składowych, a graficznie korzystamy z metody trójkąta. Chwyć wektor b i przeciągnij go na koniec wektora a.

_Korekta (A / B / C / interakcja):_

---

### 1.4.02b — Wynik a + b

| | |
|---|---|
| Lp. | 29 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (2+1, 1+2) = (3, 3) |
| Po błędzie | — |

**A — młodzież**

> Z dwóch kroków złóż ramkę. Przekątna ramki to ta sama suma.

**B — student (TTS v4.0)**

> Ta sama suma jest też przekątną równoległoboku zbudowanego na wektorach a i b.

**C — student+ (tom)**

> Ta sama suma jest przekątną równoległoboku zbudowanego na wektorach a i b — druga metoda graficzna obok trójkąta. Dla a = (2, 1) i b = (1, 2) otrzymujemy a + b = (3, 3).

_Korekta (A / B / C / interakcja):_

---

### 1.4.03 — a + (−a) → zero

| | |
|---|---|
| Lp. | 30 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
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
| Lp. | 31 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wektor zerowy.** składowe 0 = (0, 0) |
| Po błędzie | — |

**A — młodzież**

> Wektor zerowy ma pokrywające się początek i koniec. Dotknij O.

**B — student (TTS v4.0)**

> Wektor zerowy ma początek i koniec w tym samym punkcie. Jego składowe to (0, 0), długość wynosi zero i nie wyznacza kierunku ani zwrotu. Dotknij O.

**C — student+ (tom)**

> Wektor zerowy zaczepiony w O ma początek i koniec w O. Jego składowe to (0, 0). Punkt O nie jest tym wektorem; jest miejscem, w którym początek i koniec się pokrywają. Dotknij O.

_Korekta (A / B / C / interakcja):_

---

### 1.4.05 — Odejmowanie = dodaj przeciwny

| | |
|---|---|
| Lp. | 32 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → negb-right). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a − b = a + (−b) |
| Po błędzie | — |

**A — młodzież**

> Żeby odjąć b, odwróć ten krok i dołóż go na koniec a.

**B — student (TTS v4.0)**

> Odejmowanie wektorów jest równoważne dodaniu wektora przeciwnego.

**C — student+ (tom)**

> Odjęcie wektora jest równoważne dodaniu wektora przeciwnego.

_Korekta (A / B / C / interakcja):_

---

### 1.4.06 — Wskaż a − b

| | |
|---|---|
| Lp. | 33 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: diff) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a − b = (2−1, 1−2) = (1, −1) |
| Po błędzie | To nie jest wektor różnicy. Szukamy przekątnej od O do końca −b. |

**A — młodzież**

> Wskaż a − b — duży krok po odwróceniu b.

**B — student (TTS v4.0)**

> Zlokalizuj i dotknij wektor będący różnicą wektorów a i b.

**C — student+ (tom)**

> Zlokalizuj i dotknij wektora będącego różnicą a i b.

_Korekta (A / B / C / interakcja):_

---

### 1.4.07 — Koniec Modułu 1

| | |
|---|---|
| Lp. | 34 / 52 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Koniec planszy. Dalej: pokój z trzecią osią. Brawo!

**B — student (TTS v4.0)**

> Na tym kończymy wprowadzenie do R² i podstaw wektorów. W kolejnym module — układ trójwymiarowy i wersory. Gratulacje!

**C — student+ (tom)**

> Na tym kończymy wprowadzenie do R² i podstaw wektorów. W kolejnym module — układ trójwymiarowy i wersory. Gratulacje!

_Korekta (A / B / C / interakcja):_

---

### 1.e.01 — Punkt (−2, −1)

| | |
|---|---|
| Lp. | 35 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dwie kratki w lewo i jedna w dół. |
| Wzór na tablicy | — |
| Po błędzie | To inny punkt. Policz kratki od O. |

**A — młodzież**

> Wskaż pole (−2, −1). Ujemne liczby są na lewo i w dół od O.

**B — student (TTS v4.0)**

> Dotknij punkt o współrzędnych (−2, −1).

**C — student+ (tom)**

> Wskaż punkt (x, y) = (−2, −1).

_Korekta (A / B / C / interakcja):_

---

### 1.e.02 — Para współrzędnych

| | |
|---|---|
| Lp. | 36 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (3, 1); ○ (1, 3); ○ (−3, 1); ○ (3, −1). Scena: bez odczytów na żywo; tablica: Współrzędne |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw x, potem y. |

**A — młodzież**

> Punkt leży trzy kroki w prawo i jeden w górę od O. Którą parę liczb wybierzesz?

**B — student (TTS v4.0)**

> Która para opisuje punkt trzy jednostki w prawo i jedną w górę?

**C — student+ (tom)**

> Najpierw odczytaj składową wzdłuż osi x, potem wzdłuż osi y. Wskaż parę tego punktu.

_Korekta (A / B / C / interakcja):_

---

### 1.e.03 — Składowe

| | |
|---|---|
| Lp. | 37 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (3, 4); ○ (5, 8); ○ (4, 6); ○ (1, 2). Scena: bez odczytów na żywo; tablica: Składowe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Odejmij współrzędne początku od końca. |

**A — młodzież**

> P = (1, 2) i Q = (4, 6) to miejsca. Składowe to Q − P. Wskaż je.

**B — student (TTS v4.0)**

> Wektor od P = (1, 2) do Q = (4, 6). Wskaż Q − P.

**C — student+ (tom)**

> W R² składowe to (x_Q − x_P, y_Q − y_P). Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 1.e.04 — Wektor (2, 1)

| | |
|---|---|
| Lp. | 38 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dwie kratki w prawo, jedna w górę. |
| Wzór na tablicy | — |
| Po błędzie | Porównaj grot z kratkami: szukamy (2, 1). |

**A — młodzież**

> Która strzałka robi dwa kroki w bok i jeden w górę?

**B — student (TTS v4.0)**

> Wskaż wektor o składowych (2, 1).

**C — student+ (tom)**

> Wskaż wektor (2, 1) zaczepiony w początku układu.

_Korekta (A / B / C / interakcja):_

---

### 1.e.05 — Kąt prosty

| | |
|---|---|
| Lp. | 39 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 2); ○ (3, 1); ○ (1, 0); ○ (−2, 1). Scena: bez odczytów na żywo; tablica: Kąt prosty |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kąt prosty rozpoznasz po strzałce pionowej względem złotej. |

**A — młodzież**

> Złota strzałka leży w poziomie. Która z pozostałych stoi do niej pod kątem prostym?

**B — student (TTS v4.0)**

> Który wektor jest prostopadły do (3, 0)?

**C — student+ (tom)**

> Szukamy wektora, który z poziomym (3, 0) tworzy kąt prosty. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 1.e.06 — Długość

| | |
|---|---|
| Lp. | 40 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 7; ○ 12; ○ 1. Scena: bez odczytów na żywo; tablica: Długość |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trójkąt 3-4-5. Długość wynosi 5. |

**A — młodzież**

> Jak długa jest strzałka (3, 4)?

**B — student (TTS v4.0)**

> Oblicz |(3, 4)|.

**C — student+ (tom)**

> |(3, 4)| = √(3² + 4²). Wskaż wartość.

_Korekta (A / B / C / interakcja):_

---

### 1.e.07 — Złóż sumę

| | |
|---|---|
| Lp. | 41 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (b → ogon-b). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć b i dociągnij ogon do cienkiego pierścienia na grocie a. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dołóż niebieską strzałkę na koniec złotej. Razem idą do (2, 2).

**B — student (TTS v4.0)**

> Przeciągnij b tak, aby jego początek znalazł się na końcu a. Suma to (2, 2).

**C — student+ (tom)**

> Metoda trójkąta: zaczep ogon b na grocie a = (2, 0).

_Korekta (A / B / C / interakcja):_

---

### 1.e.08 — Suma

| | |
|---|---|
| Lp. | 42 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (1, 2); ○ (1, 0); ○ (0, 2); ○ (2, 1). Scena: bez odczytów na żywo; tablica: Suma |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodaj x do x oraz y do y. |

**A — młodzież**

> Jedna strzałka to krok w prawo, druga dwa kroki w górę. Dokąd prowadzi suma?

**B — student (TTS v4.0)**

> Oblicz (1, 0) + (0, 2).

**C — student+ (tom)**

> Suma wektorów dodaje składowe osobno. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 1.e.09 — Trójkąt

| | |
|---|---|
| Lp. | 43 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (2, 2); ○ (2, 0); ○ (0, 0); ○ (0, 4). Scena: bez odczytów na żywo; tablica: Trójkąt |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ustaw drugą strzałkę na grocie pierwszej. |

**A — młodzież**

> Najpierw (2, 0), potem (0, 2). Jaki jest wypadkowy krok?

**B — student (TTS v4.0)**

> Metoda trójkąta: (2, 0) + (0, 2). Wskaż sumę.

**C — student+ (tom)**

> Grot sumy domyka trójkąt. Wskaż wektor wypadkowy.

_Korekta (A / B / C / interakcja):_

---

### 1.e.10 — Złóż różnicę

| | |
|---|---|
| Lp. | 44 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → ogon-neg). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Ogon czerwonej strzałki ma trafić w pierścień na grocie a. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Czerwona strzałka to krok wstecz. Dołóż ją na koniec złotej.

**B — student (TTS v4.0)**

> Przeciągnij −b na koniec a. Dostaniesz różnicę a − b.

**C — student+ (tom)**

> a − b = a + (−b). Zaczep ogon −b na grocie a.

_Korekta (A / B / C / interakcja):_

---

### 1.e.11 — Różnica

| | |
|---|---|
| Lp. | 45 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (3, 0); ○ (5, 2); ○ (4, 1); ○ (3, 2). Scena: bez odczytów na żywo; tablica: Różnica |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Odejmij składowe po kolei. |

**A — młodzież**

> Od (4, 1) odejmij (1, 1). Co zostaje?

**B — student (TTS v4.0)**

> Oblicz (4, 1) − (1, 1).

**C — student+ (tom)**

> Różnica a − b = (a_x − b_x, a_y − b_y). Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 1.e.12 — Skalar ujemny

| | |
|---|---|
| Lp. | 46 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (−2, 0); ○ (2, 0); ○ (0, −2); ○ (−1, 0). Scena: bez odczytów na żywo; tablica: Skalar ujemny |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każdą składową pomnóż przez −1. |

**A — młodzież**

> Strzałka (2, 0) pomnożona przez −1. Dokąd wskazuje?

**B — student (TTS v4.0)**

> Oblicz −1 · (2, 0).

**C — student+ (tom)**

> λ = −1 odwraca zwrot i zostawia długość. Wskaż λa.

_Korekta (A / B / C / interakcja):_

---

### 1.e.13 — Strzałka równoległa

| | |
|---|---|
| Lp. | 47 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Szukaj strzałki wzdłuż poziomego kierunku, przesuniętej w górę. |
| Wzór na tablicy | — |
| Po błędzie | Ta strzałka skręca. Równoległa zostaje w poziomie. |

**A — młodzież**

> Złota strzałka idzie w prawo. Dotknij drugą, która idzie tak samo.

**B — student (TTS v4.0)**

> Złoty wektor to (2, 0). Dotknij wektor do niego równoległy.

**C — student+ (tom)**

> Równoległy wektor jest liczbową krotnością (2, 0). Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 1.e.14 — Równoległe

| | |
|---|---|
| Lp. | 48 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (4, 0); ○ (0, 2); ○ (1, 1); ○ (0, −1). Scena: bez odczytów na żywo; tablica: Równoległe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Szukaj strzałki wzdłuż tej samej prostej. |

**A — młodzież**

> Która strzałka jest równoległa do (2, 0)?

**B — student (TTS v4.0)**

> Który wektor jest równoległy do (2, 0)?

**C — student+ (tom)**

> Równoległość: jeden wektor jest liczbową krotnością drugiego. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 1.e.15 — Prostopadłe

| | |
|---|---|
| Lp. | 49 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 3); ○ (1, 0); ○ (4, 0); ○ (2, 1). Scena: bez odczytów na żywo; tablica: Prostopadłe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Prostopadła do osi x stoi w pionie. |

**A — młodzież**

> Która strzałka jest prostopadła do (2, 0)?

**B — student (TTS v4.0)**

> Który wektor stoi pod kątem prostym do (2, 0)?

**C — student+ (tom)**

> Wskaż wektor, który z poziomym (2, 0) tworzy kąt prosty.

_Korekta (A / B / C / interakcja):_

---

### 1.e.16 — Wektor przeciwny

| | |
|---|---|
| Lp. | 50 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (odwrot → grot-minus). Scena: bez odczytów na żywo; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot i przeciągnij go przez O na lewą stronę osi X. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Odwróć krok: ta sama długość, druga strona. Dociągnij grot do pierścienia.

**B — student (TTS v4.0)**

> Przeciągnij grot tak, aby otrzymać wektor przeciwny, λ = −1.

**C — student+ (tom)**

> Ustaw grot w (−2, 0). To (−1) · (2, 0).

_Korekta (A / B / C / interakcja):_

---

### 1.e.17 — Wektor zerowy

| | |
|---|---|
| Lp. | 51 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 0); ○ (1, 0); ○ (0, 1); ○ (1, 1). Scena: bez odczytów na żywo; tablica: Wektor zerowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Długość zero mają tylko obie składowe równe zero. |

**A — młodzież**

> Która strzałka ma długość zero?

**B — student (TTS v4.0)**

> Który wektor jest wektorem zerowym?

**C — student+ (tom)**

> 0 ma obie składowe równe zero. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 1.e.18 — Długość po skalowaniu

| | |
|---|---|
| Lp. | 52 / 52 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 5; ○ 3; ○ 9. Scena: bez odczytów na żywo; tablica: Długość po skalowaniu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Długość mnożysz przez wartość bezwzględną λ. |

**A — młodzież**

> Strzałka ma długość 3. Rozciągasz ją dwa razy. Jaka jest nowa długość?

**B — student (TTS v4.0)**

> |(2a)| przy |a| = 3. Wskaż wynik.

**C — student+ (tom)**

> |λa| = |λ| |a|. Dla λ = 2 i |a| = 3 wskaż długość.

_Korekta (A / B / C / interakcja):_

---

## Moduł 2 — Wektor w 3D

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `2.1.01` | 2.1 Układ R³ | Z R² do R³ | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `2.1.02` | 2.1 Układ R³ | Powstanie osi Z | explore | `continue` | przeczytaj i idź dalej. Scena: reguła prawej dłoni | tak | tak |
| `2.1.03` | 2.1 Układ R³ | Rozpoznanie osi Z | goal | `touch` | dotknij wskazany obiekt (id: axis-z) | tak | tak |
| `2.1.04` | 2.1 Układ R³ | Współrzędne punktu P | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `2.1.05` | 2.1 Układ R³ | Wskaż punkt P | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `2.1.06` | 2.1 Układ R³ | Ujemna współrzędna Z | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.1.07` | 2.1 Układ R³ | Wskaż punkt Q | goal | `touch` | dotknij wskazany obiekt (id: Q) | tak | tak |
| `2.1.08` | 2.1 Układ R³ | Ustaw punkt R | goal | `snap` | przeciągnij do świecącego pierścienia (R-handle → R-ok). Scena: siatka całkowita; ślizg punktu: R-handle; strefa przyciągania (5) | tak | tak |
| `2.1.09` | 2.1 Układ R³ | Podsumowanie R³ | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.2.01` | 2.2 Typy wektorów | Swoboda strzałki | goal | `snap` | przeciągnij do świecącego pierścienia (full → full-zone). Scena: obiekt: chwyć koniec: przesunięcie równoległe; strefa przyciągania (1) | tak | tak |
| `2.2.02` | 2.2 Typy wektorów | Ustalenie kierunku | goal | `components` | ustaw składowe wektora (free → (1, 1, 1)). Scena: v: chwyć środek: obrót | tak | tak |
| `2.2.03` | 2.2 Typy wektorów | Wektor swobodny i biwektor | goal | `touch` | dotknij wskazany obiekt (id: bivector-free) | tak | tak |
| `2.2.04` | 2.2 Typy wektorów | Przenoszenie wektora swobodnego | goal | `snap` | przeciągnij do świecącego pierścienia (free → carry-zone). Scena: v: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.2.05` | 2.2 Typy wektorów | Składowe wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.2.06` | 2.2 Typy wektorów | Trzy składowe | goal | `touch-all` | dotknij wszystkie wskazane obiekty (comp-x, comp-y, comp-z) | tak | — |
| `2.2.07` | 2.2 Typy wektorów | Długość wektora | goal | `touch` | dotknij wskazany obiekt (id: v). Scena: bez odczytów na żywo | tak | tak |
| `2.2.08` | 2.2 Typy wektorów | Linia działania | goal | `touch` | dotknij wskazany obiekt (id: line-free). Scena: v: koniec przesuwa, środek obraca | tak | tak |
| `2.2.09` | 2.2 Typy wektorów | Wektor ślizgowy | goal | `snap` | przeciągnij do świecącego pierścienia (sliding → slide-3d). Scena: a(ℓ): przenieś całą strzałkę; strefa przyciągania (9) | tak | tak |
| `2.2.10` | 2.2 Typy wektorów | Wektor zaczepiony | goal | `snap` | przeciągnij do świecącego pierścienia (hooked → hook-A). Scena: a(p): ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `2.2.11` | 2.2 Typy wektorów | Zaczepienie w O | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.2.12` | 2.2 Typy wektorów | Porównanie typów | explore | `continue` | przeczytaj i idź dalej. Scena: a(ℓ): ślizg wzdłuż linii działania; a: przenieś całą strzałkę | tak | tak |
| `2.3.04` | 2.3 Działania | Dodawanie i odejmowanie | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.3.05` | 2.3 Działania | Dodawanie — wykonanie | goal | `snap` | przeciągnij do świecącego pierścienia (b → b-on-a). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.3.06` | 2.3 Działania | Wynik dodawania | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.3.07` | 2.3 Działania | Odejmowanie — wykonanie | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → negb-on-a). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.3.08` | 2.3 Działania | Wynik odejmowania | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.01` | 2.4 Wersory osi | Czym jest wersor osi | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.02` | 2.4 Wersory osi | Wersor i | goal | `touch` | dotknij wskazany obiekt (id: i) | tak | tak |
| `2.4.03` | 2.4 Wersory osi | Wersor j | goal | `touch` | dotknij wskazany obiekt (id: j) | tak | tak |
| `2.4.04` | 2.4 Wersory osi | Wersor k | goal | `touch` | dotknij wskazany obiekt (id: k) | tak | tak |
| `2.4.05` | 2.4 Wersory osi | Przypisz etykiety i, j, k | goal | `touch-all` | dotknij wszystkie wskazane obiekty (i, j, k) | tak | tak |
| `2.4.06` | 2.4 Wersory osi | Budowa z klocków-wersorów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.07` | 2.4 Wersory osi | Rozkład na wersory | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.01` | 2.5 Suma w R³ | Dodawanie współczynników | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.5.02` | 2.5 Suma w R³ | Metoda trójkąta | goal | `snap` | przeciągnij do świecącego pierścienia (b → tri). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.03` | 2.5 Suma w R³ | Wynik a + b | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.5.04` | 2.5 Suma w R³ | Dodanie wektora przeciwnego | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → opp). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.05` | 2.5 Suma w R³ | Wektor zerowy jako suma | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.06` | 2.5 Suma w R³ | Odejmowanie | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → sub). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.07` | 2.5 Suma w R³ | Wynik a − b | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.08` | 2.5 Suma w R³ | Łączność dodawania | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.6.01` | 2.6 Wersor wektora | Wersor dowolnego wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.02` | 2.6 Wersor wektora | Długość a | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.03` | 2.6 Wersor wektora | Normalizacja | goal | `lambda` | ustaw λ ≈ 0.33 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `2.6.04` | 2.6 Wersor wektora | Wynik normalizacji | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.05` | 2.6 Wersor wektora | Wyjątek: zero | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.6.06` | 2.6 Wersor wektora | Koniec Modułu 2 | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.i.01` | Ćwiczenia | Punkt (1, 0, 2) | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `2.c.01` | Ćwiczenia | Składowe w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ (3, 2, 0); ○ (5, 2, 4); ○ (4, 2, 2); ○ (1, 0, 2). Scena: bez odczytów na żywo; tablica: Składowe w przestrzeni | tak | tak |
| `2.c.02` | Ćwiczenia | Długość 1-2-2 | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 5; ○ √5; ○ 2. Scena: bez odczytów na żywo; tablica: Długość 1-2-2 | tak | tak |
| `2.i.02` | Ćwiczenia | Wersor k | goal | `touch` | dotknij wskazany obiekt (id: k). Scena: bez odczytów na żywo | tak | tak |
| `2.c.03` | Ćwiczenia | Wersor osi | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0, 1); ○ (0, 1, 0); ○ (1, 0, 0); ○ (1, 1, 1). Scena: bez odczytów na żywo; tablica: Wersor osi | tak | tak |
| `2.c.04` | Ćwiczenia | Rozkład | goal | `quiz` | wybierz odpowiedź: ✓ (2, 0, −1); ○ (2, −1, 0); ○ (0, 2, −1); ○ (2, 1, 0). Scena: bez odczytów na żywo; tablica: Rozkład | tak | tak |
| `2.i.03` | Ćwiczenia | Złóż sumę | goal | `snap` | przeciągnij do świecącego pierścienia (b → ogon-b). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.c.05` | Ćwiczenia | Suma w R3 | goal | `quiz` | wybierz odpowiedź: ✓ (1, 1, 1); ○ (1, 0, 1); ○ (0, 1, 1); ○ (2, 1, 1). Scena: bez odczytów na żywo; tablica: Suma w R3 | tak | tak |
| `2.c.06` | Ćwiczenia | Długość wersora | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 0; ○ 3; ○ √3. Scena: bez odczytów na żywo; tablica: Długość wersora | tak | tak |
| `2.i.04` | Ćwiczenia | Wektor zerowy | goal | `touch` | dotknij wskazany obiekt (id: origin). Scena: bez odczytów na żywo | tak | tak |
| `2.c.07` | Ćwiczenia | Wektor zerowy | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0, 0); ○ (0, 0, 1); ○ (1, 0, 0); ○ (0, 1, 0). Scena: bez odczytów na żywo; tablica: Wektor zerowy | tak | tak |
| `2.c.08` | Ćwiczenia | Prawa ręka | goal | `quiz` | wybierz odpowiedź: ✓ x, y, z; ○ x, z, y; ○ y, x, z; ○ z, y, x. Scena: reguła prawej dłoni; bez odczytów na żywo; tablica: Prawa ręka | tak | tak |
| `2.i.05` | Ćwiczenia | Skróć do jedynki | goal | `snap` | przeciągnij do świecącego pierścienia (a → grot). Scena: bez odczytów na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `2.c.09` | Ćwiczenia | Normalizacja | goal | `quiz` | wybierz odpowiedź: ✓ (0, 1, 0); ○ (0, 3, 0); ○ (0, 0, 1); ○ (1, 0, 0). Scena: bez odczytów na żywo; tablica: Normalizacja | tak | tak |
| `2.c.10` | Ćwiczenia | Różnica | goal | `quiz` | wybierz odpowiedź: ✓ (0, 2, 1); ○ (0, 2, 3); ○ (4, 2, 3); ○ (2, 2, 1). Scena: bez odczytów na żywo; tablica: Różnica | tak | tak |
| `2.i.06` | Ćwiczenia | Wektor przeciwny | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `2.c.11` | Ćwiczenia | Przeciwny | goal | `quiz` | wybierz odpowiedź: ✓ (−1, 2, −3); ○ (1, 2, 3); ○ (−1, −2, −3); ○ (1, −2, 3). Scena: bez odczytów na żywo; tablica: Przeciwny | tak | tak |
| `2.c.12` | Ćwiczenia | Długość kwadratu | goal | `quiz` | wybierz odpowiedź: ✓ √5; ○ 5; ○ 3; ○ √3. Scena: bez odczytów na żywo; tablica: Długość kwadratu | tak | tak |

### Karty kroków (A / B / C)

### 2.1.01 — Z R² do R³

| | |
|---|---|
| Lp. | 1 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotąd chodziliśmy po kartce. Teraz dokładamy trzecią oś — do przodu i do tyłu. Tak powstaje przestrzeń, w której każdy punkt ma trzy liczby.

**B — student (TTS v4.0)**

> W układzie R² położenie punktu opisują dwie współrzędne. Aby opisać przestrzeń, potrzebujemy trzeciej osi i trzeciej współrzędnej. Taki układ oznaczamy jako R³.

**C — student+ (tom)**

> W układzie R² położenie punktu opisują dwie współrzędne. Aby opisać przestrzeń, potrzebujemy trzeciej osi i trzeciej współrzędnej. Taki układ oznaczamy jako R³.

_Korekta (A / B / C / interakcja):_

---

### 2.1.02 — Powstanie osi Z

| | |
|---|---|
| Lp. | 2 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Oś Z wystaje z kartki i stoi prosto do X i do Y. Palce prawej ręki od X do Y, kciuk pokazuje plus Z. Tak zapamiętujemy kierunek.

**B — student (TTS v4.0)**

> Przez punkt O przechodzi trzecia oś, oznaczana literą Z. Jest ona prostopadła zarówno do osi X, jak i do osi Y. Trzy osie tworzą prostokątny układ współrzędnych w przestrzeni. Zwróć uwagę: oś Z może być skierowana w dwóch przeciwnych kierunkach. Wybór kierunku osi Z determinuje tzw. skrętność układu. W matematyce klasycznej i w naszej symulacji standardem jest układ prawoskrętny (gdy palce prawej dłoni wskazują od X do Y, kciuk pokazuje dodatnią oś Z).

**C — student+ (tom)**

> Przez punkt O przechodzi trzecia oś, oznaczana literą Z. Jest ona prostopadła zarówno do osi X, jak i do osi Y. Trzy osie tworzą prostokątny układ współrzędnych w przestrzeni. Zwróć uwagę: oś Z może być skierowana w dwóch przeciwnych kierunkach. Określa to skrętność układu. W tej symulacji korzystamy z układu prawoskrętnego. Łatwo jest go zapamiętać dzięki regule prawej dłoni: ustaw prawą dłoń tak, aby zgięte palce obracały się od osi X w kierunku osi Y. Wyprostowany kciuk wskaże dodatni kierunek osi Z.

_Korekta (A / B / C / interakcja):_

---

### 2.1.03 — Rozpoznanie osi Z

| | |
|---|---|
| Lp. | 3 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: axis-z) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest oś Z. Szukamy niebieskiej osi, prostopadłej do X i Y. |

**A — młodzież**

> Oś Z wystaje z kartki i stoi prosto do X i do Y. Dotknij osi Z.

**B — student (TTS v4.0)**

> Dotknij osi Z.

**C — student+ (tom)**

> Dotknij osi Z. Jest prostopadła zarówno do osi X, jak i do osi Y.

_Korekta (A / B / C / interakcja):_

---

### 2.1.04 — Współrzędne punktu P

| | |
|---|---|
| Lp. | 4 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | P = (x, y, z) = (2, 1, 3) |
| Po błędzie | — |

**A — młodzież**

> Punkt w pokoju ma trzy liczby: najpierw w bok, potem w górę, na końcu w głąb. Tu P = (2, 1, 3).

**B — student (TTS v4.0)**

> Położenie punktu w R³ opisujemy trzema liczbami zapisanymi w ustalonej kolejności: x, y, z. Punkt P=(2,1,3) ma współrzędną x równą 2, współrzędną y równą 1 i współrzędną z równą 3.

**C — student+ (tom)**

> Położenie punktu w R³ opisujemy trzema liczbami zapisanymi w ustalonej kolejności: x, y, z. Punkt P=(2,1,3) ma współrzędną x równą 2, współrzędną y równą 1 i współrzędną z równą 3.

_Korekta (A / B / C / interakcja):_

---

### 2.1.05 — Wskaż punkt P

| | |
|---|---|
| Lp. | 5 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest P. Sprawdź znaki wszystkich trzech współrzędnych. |

**A — młodzież**

> Punkt w pokoju ma trzy liczby: w bok, w górę, w głąb. Wskaż P = (2, 1, 3).

**B — student (TTS v4.0)**

> Wskaż punkt o współrzędnych P=(2,1,3).

**C — student+ (tom)**

> Położenie punktu w R³ opisujemy trzema liczbami w ustalonej kolejności: x, y, z. Wskaż punkt o współrzędnych P = (2, 1, 3).

_Korekta (A / B / C / interakcja):_

---

### 2.1.06 — Ujemna współrzędna Z

| | |
|---|---|
| Lp. | 6 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Q = (−1, 2, −2) |
| Po błędzie | — |

**A — młodzież**

> Liczby mogą być na minusie. Tu Q = (−1, 2, −2).

**B — student (TTS v4.0)**

> Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q=(-1,2,-2) leży po ujemnej stronie osi X, po dodatniej stronie osi Y i po ujemnej stronie osi Z.

**C — student+ (tom)**

> Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q=(−1,2,−2) leży po ujemnej stronie osi X, po dodatniej stronie osi Y i po ujemnej stronie osi Z.

_Korekta (A / B / C / interakcja):_

---

### 2.1.07 — Wskaż punkt Q

| | |
|---|---|
| Lp. | 7 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: Q) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest Q. |

**A — młodzież**

> Liczby mogą być na minusie. Wskaż Q = (−1, 2, −2).

**B — student (TTS v4.0)**

> Wskaż punkt o współrzędnych Q=(-1,2,-2).

**C — student+ (tom)**

> Współrzędne mogą być dodatnie, ujemne albo równe 0. Punkt Q = (−1, 2, −2) leży po ujemnej stronie osi X, po dodatniej Y i po ujemnej Z. Wskaż Q.

_Korekta (A / B / C / interakcja):_

---

### 2.1.08 — Ustaw punkt R

| | |
|---|---|
| Lp. | 8 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (R-handle → R-ok). Scena: siatka całkowita; ślizg punktu: R-handle; strefa przyciągania (5) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć punkt. Skacze po całkowitych węzłach. Szukaj R = (1, −2, 2). |
| Wzór na tablicy | R = (1, −2, 2) |
| Po błędzie | To inny węzeł. R ma współrzędne (1, −2, 2). |

**A — młodzież**

> Przenieś pionek na pole R = (1, −2, 2).

**B — student (TTS v4.0)**

> Przenieś punkt do położenia R=(1,-2,2).

**C — student+ (tom)**

> Przenieś punkt do położenia R = (1, −2, 2).

_Korekta (A / B / C / interakcja):_

---

### 2.1.09 — Podsumowanie R³

| | |
|---|---|
| Lp. | 9 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> W pokoju każdy punkt ma trzy liczby. Plus Z sterczy w tę stronę, którą wskazuje układ prawoskrętny.

**B — student (TTS v4.0)**

> W R³ każdy punkt jest opisany uporządkowaną trójką (x, y, z). Zmiana jednej współrzędnej przesuwa punkt wyłącznie wzdłuż odpowiadającej jej osi. Standardem w matematyce i fizyce jest układ prawoskrętny. W układzie lewoskrętnym wzór na iloczyn wektorowy ze składowych daje wektor przeciwny do reguły prawej dłoni, a iloczyn mieszany zmienia znak. Dalej liczymy w układzie prawoskrętnym.

**C — student+ (tom)**

> W R³ każdy punkt jest opisany uporządkowaną trójką liczb. Zmiana jednej współrzędnej przesuwa punkt wyłącznie wzdłuż odpowiadającej jej osi. W matematyce i fizyce obowiązuje układ prawoskrętny. W układzie lewoskrętnym ten sam wzór na składowe daje przeciwny iloczyn wektorowy i zmienia znak iloczynu mieszanego.

_Korekta (A / B / C / interakcja):_

---

### 2.2.01 — Swoboda strzałki

| | |
|---|---|
| Lp. | 10 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (full → full-zone). Scena: obiekt: chwyć koniec: przesunięcie równoległe; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć biały koniec. Początek strzałki ma trafić w pierścień. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Chwyć biały koniec strzałki i dociągnij jej początek do świecącego pierścienia.

**B — student (TTS v4.0)**

> Zaczynamy od wektora, który można przenieść. Chwyć koniec strzałki i zaczep jej początek we wskazanym punkcie.

**C — student+ (tom)**

> Bryła sztywna ma sześć stopni swobody: trzy przesunięcia i trzy obroty. Strzałka wektora nie ma skręcenia wokół własnej osi. Zostają trzy przesunięcia i dwa stopnie swobody grotu na sferze, razem pięć. Chwyć koniec i zaczep początek we wskazanym punkcie.

_Korekta (A / B / C / interakcja):_

---

### 2.2.02 — Ustalenie kierunku

| | |
|---|---|
| Lp. | 11 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `components` |
| Cel w GUI | — |
| Interakcja | ustaw składowe wektora (free → (1, 1, 1)). Scena: v: chwyć środek: obrót |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | obrót wokół początku, długość bez zmian |
| Po błędzie | — |

**A — młodzież**

> Złap biały punkt na środku strzałki i obróć ją, aż wskaże to samo co jasny wzór.

**B — student (TTS v4.0)**

> Wektor z poprzedniego kroku obracasz, łapiąc za środkowy punkt. Długość zostaje, początek stoi w miejscu, zmienia się kierunek. Ustaw strzałkę tak jak jasny wzór.

**C — student+ (tom)**

> Chwyt za środek obraca wektor wokół ustalonego początku. Długość zostaje. Obrót o kąt, który nie jest wielokrotnością pełnego obrotu, zmienia kierunek, czyli prostą grotu. Wyjątkiem jest pół obrotu: prosta zostaje, a zwrot się odwraca. Doprowadź wektor do jasnego wzoru.

_Korekta (A / B / C / interakcja):_

---

### 2.2.03 — Wektor swobodny i biwektor

| | |
|---|---|
| Lp. | 12 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: bivector-free) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Obraz jednego wektora.** miara kartki = \|v\| = 3. To nie jest \|a×b\| |
| Po błędzie | — |

**A — młodzież**

> Kartka stoi w poprzek tej jednej strzałki. Jej pole ustawiliśmy na długość |v|. To jeszcze nie jest iloczyn dwóch wektorów. Dotknij kartki.

**B — student (TTS v4.0)**

> Kierunek, zwrot i długość są ustalone. Został wektor swobodny: wolno go przenieść równolegle, zostają 3 przesunięcia. Kartka to dualna zorientowana płaszczyzna, prostopadła do v. Jej miarę rysujemy jako liczbę |v|. To nie jest |a×b|.

**C — student+ (tom)**

> Wektor swobodny ma ustalone długość, kierunek i zwrot. Towarzysząca mu płaszczyzna jest dualna do tego jednego wektora i prostopadła do niego. Jej miarę przyjmujemy równą |v|. Nie jest to |a×b|, czyli pole równoległoboku rozpiętego przez dwa wektory. Dotknij tej płaszczyzny.

_Korekta (A / B / C / interakcja):_

---

### 2.2.04 — Przenoszenie wektora swobodnego

| | |
|---|---|
| Lp. | 13 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (free → carry-zone). Scena: v: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przenieś strzałkę. Kartka jedzie razem z nią, ale nie kręci się. Dociągnij do celu.

**B — student (TTS v4.0)**

> Przenieś wektor swobodny równolegle do zaznaczonego miejsca. Razem z nim podróżuje dualna płaszczyzna — biwektor. Orientacja wektora i biwektora pozostają stałe; zmienia się tylko położenie. To właśnie te 3 translacyjne stopnie swobody, które wektorowi jeszcze zostały po ustaleniu kierunku.

**C — student+ (tom)**

> Poruszaj wektorem w przestrzeni. Razem z nim podróżuje biwektor. Zwróć uwagę, że ich orientacje pozostają stałe; zmienia się tylko położenie. To właśnie te 3 stopnie swobody, które wektorowi jeszcze zostały po ustaleniu kierunku. Przenieś cały wektor do zaznaczonego miejsca.

_Korekta (A / B / C / interakcja):_

---

### 2.2.05 — Składowe wektora

| | |
|---|---|
| Lp. | 14 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Składowe i współrzędne punktu.** B = (0, 2, 2),  v = B − A = (1, 2, 2) |
| Po błędzie | — |

**A — młodzież**

> Składowe v = (1, 2, 2) to koniec minus początek. Punkt B leży w (0, 2, 2). Start nie jest w O, więc to dwie różne trójki.

**B — student (TTS v4.0)**

> Składowe wektora to różnica: współrzędne końca minus współrzędne początku. Punkt B = (0, 2, 2), początek A = (−1, 0, 0), więc v = B − A = (1, 2, 2). Te składowe opisują krok. Współrzędne punktu B opisują miejsce. Te trójki pokrywają się tylko wtedy, gdy początek leży w początku układu.

**C — student+ (tom)**

> Składowe vₓ, vᵧ, v_z liczymy jako koniec minus początek. Dla A = (−1, 0, 0) i B = (0, 2, 2) składowe to (1, 2, 2), a współrzędne punktu B zostają (0, 2, 2). Obie trójki są równe wyłącznie wtedy, gdy początek wektora leży w O.

_Korekta (A / B / C / interakcja):_

---

### 2.2.06 — Trzy składowe

| | |
|---|---|
| Lp. | 15 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 16 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: v). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ta strzałka ma inną długość. Szukaj \|v\| = 3. |

**A — młodzież**

> Jedna ze strzałek ma długość 3. Dotknij właśnie jej.

**B — student (TTS v4.0)**

> Długość liczymy z twierdzenia Pitagorasa w przestrzeni. Dotknij wektor, którego długość wynosi 3. Pozostałe strzałki są krótsze albo dłuższe.

**C — student+ (tom)**

> Długość wektora v = (1, 2, 2) to √(1²+2²+2²) = 3. Dotknij wektor o tej długości.

_Korekta (A / B / C / interakcja):_

---

### 2.2.08 — Linia działania

| | |
|---|---|
| Lp. | 17 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: line-free). Scena: v: koniec przesuwa, środek obraca |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Koniec przesuwa, środek obraca. Zakończenie: dotknij różowej prostej. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Biały koniec przesuwa strzałkę równolegle. Biały środek ją obraca. Żeby iść dalej, dotknij różowej prostej.

**B — student (TTS v4.0)**

> Linia działania to prosta wyznaczona przez kierunek wektora i dowolny jego punkt. Zwrot mówi, w którą stronę tej prostej idzie strzałka, ale prostej nie zmienia. Koniec strzałki przesuwa ją równolegle, środek ją obraca. Krok kończy samo dotknięcie tej prostej.

**C — student+ (tom)**

> Linia działania to prosta, na której leży wektor. Chwyt za koniec przesuwa wektor równolegle, chwyt za środek obraca go. Dotknij prostej, aby przejść dalej.

_Korekta (A / B / C / interakcja):_

---

### 2.2.09 — Wektor ślizgowy

| | |
|---|---|
| Lp. | 18 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (sliding → slide-3d). Scena: a(ℓ): przenieś całą strzałkę; strefa przyciągania (9) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przesuwaj strzałkę równolegle, aż różowa prosta wpadnie w początek układu. |
| Wzór na tablicy | linia działania przez O |
| Po błędzie | — |

**A — młodzież**

> Przesuń strzałkę równolegle, aż różowa prosta przejdzie przez środek. Od tej chwili wolno jej jechać tylko po tej prostej.

**B — student (TTS v4.0)**

> Kierunek jest już ustalony. Teraz wybierasz prostą: przesuń strzałkę równolegle, aż linia działania przejdzie przez początek układu O. Potem wektor ślizgowy ma jeden stopień swobody, ruch wzdłuż tej prostej.

**C — student+ (tom)**

> Linia działania nie jest jeszcze wybrana. Przesuń wektor równolegle, aż prosta przejdzie przez O. Od tej chwili jest ustalona i zostaje jeden stopień swobody: przesunięcie wzdłuż niej.

_Korekta (A / B / C / interakcja):_

---

### 2.2.10 — Wektor zaczepiony

| | |
|---|---|
| Lp. | 19 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (hooked → hook-A). Scena: a(p): ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Strzałka z A do B jest przyklejona do startu. Umieść jej początek w punkcie A.

**B — student (TTS v4.0)**

> Ostatni więź, jaki możemy nałożyć na wektor, to ustalenie punktu zaczepienia. Odbieramy mu pozostały stopień swobody: nie wolno już nawet ślizgać się po prostej. Linia działania przechodzi przez wybrany punkt, a początek wektora zostaje w tym punkcie unieruchomiony. To odpowiednik bryły całkowicie unieruchomionej — zero stopni swobody ruchu. Powstał wektor zaczepiony. Umieść jego początek w punkcie A.

**C — student+ (tom)**

> Ostatnie ograniczenie, jakie możemy nałożyć na wektor, to ustalenie konkretnego punktu zaczepienia. Odbieramy mu pozostały stopień swobody: nie wolno już nawet ślizgać się po prostej. Powstał wektor zaczepiony. Umieść jego początek w punkcie A.

_Korekta (A / B / C / interakcja):_

---

### 2.2.11 — Zaczepienie w O

| | |
|---|---|
| Lp. | 20 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Składowe równe współrzędnym B.** v = B − O = (1, 2, 2) |
| Po błędzie | — |

**A — młodzież**

> Start w O. Składowe v i współrzędne punktu B to ta sama trójka (1, 2, 2), bo początek ma same zera.

**B — student (TTS v4.0)**

> Umowa wygodna: wektor zaczepiony często startuje w O. Wtedy v = B − O, więc składowe vₓ, vᵧ, v_z równają się współrzędnym punktu B. Definicja zostaje ta sama: składowe to zawsze koniec minus początek. Przy starcie w początku układu początek ma same zera, stąd równość liczb.

**C — student+ (tom)**

> Dla wektora zaczepionego w O zachodzi v = B − O, więc składowe pokrywają się ze współrzędnymi punktu końcowego. To równość liczb przy tej umowie. Składowe nadal liczymy jako koniec minus początek.

_Korekta (A / B / C / interakcja):_

---

### 2.2.12 — Porównanie typów

| | |
|---|---|
| Lp. | 21 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: a(ℓ): ślizg wzdłuż linii działania; a: przenieś całą strzałkę |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> a(p) zostaje przy punkcie, a(ℓ) jedzie po prostej, a przenosisz równolegle. Tu długość wszystkich trzech jest ta sama. Różni się tylko to, co wolno z nimi zrobić.

**B — student (TTS v4.0)**

> Rodzaje wektorów różnią się więzami. Wektor swobodny a: ustalone są długość, kierunek i zwrot; wolno go przenieść równolegle i nie ma jednej stałej prostej. Kartka przy nim jest obrazem tego jednego wektora, nie iloczynem dwóch. Wektor ślizgowy a(ℓ) jedzie tylko wzdłuż ustalonej prostej. Wektor zaczepiony a(p) ma ustalony punkt zaczepienia. Składowe równają się współrzędnym końca tylko wtedy, gdy początek leży w O. Na tej scenie składowe wszystkich trzech to (1, 2, 2).

**C — student+ (tom)**

> Wektor swobodny a ma ustalone długość, kierunek i zwrot; wolno go przenieść równolegle. Wektor ślizgowy a(ℓ) ma ustaloną prostą działania. Wektor zaczepiony a(p) ma ustalony punkt zaczepienia. Na tej scenie składowe wszystkich trzech to (1, 2, 2), więc i długość jest ta sama. Różnica leży w więzach.

_Korekta (A / B / C / interakcja):_

---

### 2.3.04 — Dodawanie i odejmowanie

| | |
|---|---|
| Lp. | 22 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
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
| Lp. | 23 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (b → b-on-a). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dołóż b na koniec a. Składowe na każdej osi dodajesz osobno. Kolejność dodawania nie zmienia sumy. Przesuń początek b na koniec a.

**B — student (TTS v4.0)**

> Sumę liczymy składowymi, każdą oś osobno. W metodzie trójkąta kładziemy początek b na końcu a. Kolejność dodawania nie zmienia sumy. Przesuń początek b na koniec a.

**C — student+ (tom)**

> Zaczynamy od składowych a = (2, 1, 1) oraz b = (−1, 2, 1). Sumę liczymy osobno na każdej osi, tak jak na płaszczyźnie. Przesuń początek b na koniec a.

_Korekta (A / B / C / interakcja):_

---

### 2.3.06 — Wynik dodawania

| | |
|---|---|
| Lp. | 24 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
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
| Lp. | 25 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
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

> Wróćmy do składowych a = (2, 1, 1) oraz b = (−1, 2, 1). Różnica a − b to suma a + (−b). Przesuń początek −b na koniec a.

_Korekta (A / B / C / interakcja):_

---

### 2.3.08 — Wynik odejmowania

| | |
|---|---|
| Lp. | 26 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> Wektor a−b prowadzi od początku a do końca przesuniętego −b. Składowe: (2−(−1), 1−2, 1−1) = (3, −1, 0). Odejmowanie nie jest przemienne: b − a = −(a − b).

_Korekta (A / B / C / interakcja):_

---

### 2.4.01 — Czym jest wersor osi

| | |
|---|---|
| Lp. | 27 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 28 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: i) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij czerwonego klocka. To i — krok długości 1 w prawo.

**B — student (TTS v4.0)**

> Dotknij wersora î. Ma długość jeden i dodatni zwrot osi X.

**C — student+ (tom)**

> Dotknij czerwonej cegiełki – wersora i = (1, 0, 0). Wskazuje on dodatni kierunek osi X i ma długość 1.

_Korekta (A / B / C / interakcja):_

---

### 2.4.03 — Wersor j

| | |
|---|---|
| Lp. | 29 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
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
| Lp. | 30 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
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
| Lp. | 31 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 32 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 33 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2, 1, 3) = 2i + j + 3k |
| Po błędzie | — |

**A — młodzież**

> Ten sam wektor: składowe (2, 1, 3) albo klocki — dwa czerwone, jeden zielony, trzy niebieskie.

**B — student (TTS v4.0)**

> Ten sam wektor: składowe a = (2, 1, 3) oraz a = 2î + ĵ + 3k̂. Pierwszy zapis podaje składowe wzdłuż osi, drugi — współczynniki przy wersorach.

**C — student+ (tom)**

> Każdy wektor w R³ zapisujemy na dwa równoważne sposoby: składowymi a = (2, 1, 3) albo kombinacją wersorów a = 2i + j + 3k. Oba opisy niosą tę samą informację. Te składowe są współrzędnymi końca wtedy i tylko wtedy, gdy początek leży w O. Na tej scenie początek jest w O.

_Korekta (A / B / C / interakcja):_

---

### 2.5.01 — Dodawanie współczynników

| | |
|---|---|
| Lp. | 34 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (aₓ+bₓ)i + (aᵧ+bᵧ)j + (a_z+b_z)k |
| Po błędzie | — |

**A — młodzież**

> To samo dodawanie co składanie strzałek. Dokładasz klocki tego samego koloru: czerwone do czerwonych, zielone do zielonych, niebieskie do niebieskich.

**B — student (TTS v4.0)**

> To samo dodawanie co w metodzie trójkąta: osobno składowe wzdłuż każdej osi. Teraz widać je jako współczynniki przy wersorach i, j, k.

**C — student+ (tom)**

> To ten sam rachunek co przy składaniu strzałek. Dodajemy odpowiadające sobie składowe, czyli współczynniki przy tych samych wersorach. Wektor zapisujemy jako a = aₓ i + aᵧ j + a_z k.

_Korekta (A / B / C / interakcja):_

---

### 2.5.02 — Metoda trójkąta

| | |
|---|---|
| Lp. | 35 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (b → tri). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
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
| Lp. | 36 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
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

> Wektor a+b prowadzi od początku a do końca przesuniętego b. Dla a=(2,1,1) i b=(−1,2,1) otrzymujemy a+b=(1,3,2), czyli 1·i + 3·j + 2·k. Zauważ, że dodaliśmy osobno klocki czerwone, zielone i niebieskie. To to samo dodawanie składowych co w metodzie trójkąta.

_Korekta (A / B / C / interakcja):_

---

### 2.5.04 — Dodanie wektora przeciwnego

| | |
|---|---|
| Lp. | 37 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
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
| Lp. | 38 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> b + (−b) = 0. Współczynniki przy tych samych wersorach sumują się do zera.

_Korekta (A / B / C / interakcja):_

---

### 2.5.06 — Odejmowanie

| | |
|---|---|
| Lp. | 39 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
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

> Odejmowanie to dodanie wektora przeciwnego: a − b = a + (−b). Przesuń początek −b na koniec a.

_Korekta (A / B / C / interakcja):_

---

### 2.5.07 — Wynik a − b

| | |
|---|---|
| Lp. | 40 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> Wektor a−b prowadzi od początku a do końca przesuniętego −b. Dla składowych a = (2, 1, 1) i b = (−1, 2, 1) wychodzi a−b = (3, −1, 0), czyli 3i − j. Odejmujemy współczynniki przy tych samych wersorach.

_Korekta (A / B / C / interakcja):_

---

### 2.5.08 — Łączność dodawania

| | |
|---|---|
| Lp. | 41 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a+b)+c = a+(b+c) |
| Po błędzie | — |

**A — młodzież**

> Najpierw sklejasz dwie pierwsze strzałki albo dwie ostatnie. Wynik ten sam.

**B — student (TTS v4.0)**

> Dodawanie wektorów jest łączne: (a+b)+c = a+(b+c). Zmiana nawiasów nie zmienia sumy.

**C — student+ (tom)**

> Dodawanie jest łączne: (a+b)+c = a+(b+c). Jest też przemienne, dlatego (a+b)+c = (a+c)+b.

_Korekta (A / B / C / interakcja):_

---

### 2.6.01 — Wersor dowolnego wektora

| | |
|---|---|
| Lp. | 42 / 65 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (1, 2, 2),  \|a\| = 3 |
| Po błędzie | — |

**A — młodzież**

> Podziel strzałkę przez jej długość. Zostaje ta sama prosta i ta sama strona, a długość wynosi 1.

**B — student (TTS v4.0)**

> Wersor â ma długość jeden oraz ten sam kierunek i zwrot co a: â = a/|a|. Dzielimy przez |a|, więc długość staje się 1, a pierwotna długość znika z wyniku.

**C — student+ (tom)**

> Dla każdego niezerowego wektora możemy wyznaczyć wersor o tym samym kierunku i zwrocie. Wersor to „uniwersalna strzałka” o długości dokładnie 1, skierowana tak samo jak oryginalny wektor. Normalizacja zastępuje długość jedynką i zostawia kierunek oraz zwrot.

_Korekta (A / B / C / interakcja):_

---

### 2.6.02 — Długość a

| | |
|---|---|
| Lp. | 43 / 65 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 44 / 65 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Cel w GUI | — |
| Interakcja | ustaw λ ≈ 0.33 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot i skróć strzałkę do długości 1 (λ = 1/3). |
| Wzór na tablicy | â = a / \|a\| |
| Po błędzie | — |

**A — młodzież**

> Skróć strzałkę tak, żeby miała długość 1. Zostaje ta sama prosta i ta sama strona.

**B — student (TTS v4.0)**

> Pomnóż a przez 1/|a| = 1/3, aby długość stała się 1. Skróć a do długości 1.

**C — student+ (tom)**

> Pomnóż a przez 1/|a| = 1/3. Składowe â to składowe a podzielone przez |a|. Długość staje się 1, kierunek i zwrot zostają. Skróć a do długości 1.

_Korekta (A / B / C / interakcja):_

---

### 2.6.04 — Wynik normalizacji

| | |
|---|---|
| Lp. | 45 / 65 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | â = (1/3)i + (2/3)j + (2/3)k |
| Po błędzie | — |

**A — młodzież**

> Zostają składowe (1/3, 2/3, 2/3). Ta sama prosta, ta sama strona, długość 1.

**B — student (TTS v4.0)**

> Otrzymujemy â = a/|a| = (1/3, 2/3, 2/3). Ten sam kierunek i zwrot co a, długość 1.

**C — student+ (tom)**

> Otrzymujemy â = a/|a| = (1/3, 2/3, 2/3). Wektor â ma ten sam kierunek i zwrot co a, ale długość 1. Możemy go zapisać na dwa równoważne sposoby: przez składowe oraz jako kombinację wersorów osi. To uniwersalny klocek w kierunku wektora a.

_Korekta (A / B / C / interakcja):_

---

### 2.6.05 — Wyjątek: zero

| | |
|---|---|
| Lp. | 46 / 65 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> Wektora zerowego nie można znormalizować: |0| = 0, a dzielenie przez zero nie jest określone. Wektor zerowy nie wyznacza kierunku ani zwrotu.

_Korekta (A / B / C / interakcja):_

---

### 2.6.06 — Koniec Modułu 2

| | |
|---|---|
| Lp. | 47 / 65 |
| Sekcja | 2.6 Wersor wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

### 2.i.01 — Punkt (1, 0, 2)

| | |
|---|---|
| Lp. | 48 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Oś X w prawo, oś Z w głąb. |
| Wzór na tablicy | — |
| Po błędzie | Porównaj kropkę z podziałką X i Z. |

**A — młodzież**

> Znajdź kropkę: jeden w prawo i dwa w głąb.

**B — student (TTS v4.0)**

> Dotknij punkt P = (1, 0, 2).

**C — student+ (tom)**

> Wskaż punkt o wektorze wodzącym (1, 0, 2).

_Korekta (A / B / C / interakcja):_

---

### 2.c.01 — Składowe w przestrzeni

| | |
|---|---|
| Lp. | 49 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (3, 2, 0); ○ (5, 2, 4); ○ (4, 2, 2); ○ (1, 0, 2). Scena: bez odczytów na żywo; tablica: Składowe w przestrzeni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Odejmij współrzędne początku od końca, także na z. |

**A — młodzież**

> P = (1, 0, 2) i Q = (4, 2, 2) to miejsca. Składowe to Q − P. Wskaż je.

**B — student (TTS v4.0)**

> Wektor od P = (1, 0, 2) do Q = (4, 2, 2). Wskaż Q − P.

**C — student+ (tom)**

> Składowe to Q − P, każda oś osobno. Współrzędne punktu Q zostają (4, 2, 2).

_Korekta (A / B / C / interakcja):_

---

### 2.c.02 — Długość 1-2-2

| | |
|---|---|
| Lp. | 50 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 5; ○ √5; ○ 2. Scena: bez odczytów na żywo; tablica: Długość 1-2-2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Suma kwadratów składowych wynosi 9. |

**A — młodzież**

> Jak długa jest strzałka (1, 2, 2)?

**B — student (TTS v4.0)**

> Oblicz |(1, 2, 2)|.

**C — student+ (tom)**

> √(1+4+4) = 3. Wskaż długość.

_Korekta (A / B / C / interakcja):_

---

### 2.i.02 — Wersor k

| | |
|---|---|
| Lp. | 51 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: k). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Leży na osi Z i ma długość 1. |
| Wzór na tablicy | — |
| Po błędzie | k jest równoległy do osi Z. |

**A — młodzież**

> Która strzałka idzie wzdłuż niebieskiej osi Z?

**B — student (TTS v4.0)**

> Wskaż wektor k, wersor osi Z.

**C — student+ (tom)**

> Wskaż k = (0, 0, 1).

_Korekta (A / B / C / interakcja):_

---

### 2.c.03 — Wersor osi

| | |
|---|---|
| Lp. | 52 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 0, 1); ○ (0, 1, 0); ○ (1, 0, 0); ○ (1, 1, 1). Scena: bez odczytów na żywo; tablica: Wersor osi |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wersor ma długość 1 i leży na osi. |

**A — młodzież**

> Która strzałka jest wersorem osi z?

**B — student (TTS v4.0)**

> Który wektor jest równy k?

**C — student+ (tom)**

> k = (0, 0, 1), |k| = 1. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 2.c.04 — Rozkład

| | |
|---|---|
| Lp. | 53 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (2, 0, −1); ○ (2, −1, 0); ○ (0, 2, −1); ○ (2, 1, 0). Scena: bez odczytów na żywo; tablica: Rozkład |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | i to x, j to y, k to z. |

**A — młodzież**

> Strzałka 2 w prawo i 1 w tył. Jakie ma składowe?

**B — student (TTS v4.0)**

> Zapisz 2i − k.

**C — student+ (tom)**

> 2i − k = (2, 0, −1). Wskaż składowe.

_Korekta (A / B / C / interakcja):_

---

### 2.i.03 — Złóż sumę

| | |
|---|---|
| Lp. | 54 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (b → ogon-b). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dociągnij ogon b do pierścienia na grocie i. |
| Wzór na tablicy | — |
| Po błędzie | Początek b ma stanąć w (1, 0, 0). |

**A — młodzież**

> Dołóż niebieską strzałkę na koniec złotej. Razem dochodzą do (1, 1, 1).

**B — student (TTS v4.0)**

> Przeciągnij b tak, aby jego początek znalazł się na końcu i. Suma to (1, 1, 1).

**C — student+ (tom)**

> Metoda trójkąta: zaczep ogon b = (0, 1, 1) na grocie i.

_Korekta (A / B / C / interakcja):_

---

### 2.c.05 — Suma w R3

| | |
|---|---|
| Lp. | 55 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (1, 1, 1); ○ (1, 0, 1); ○ (0, 1, 1); ○ (2, 1, 1). Scena: bez odczytów na żywo; tablica: Suma w R3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodaj trzy składowe osobno. |

**A — młodzież**

> Dodaj (1, 0, 0) i (0, 1, 1). Co wychodzi?

**B — student (TTS v4.0)**

> Oblicz i + j + k w składowych, jeśli druga strzałka to (0, 1, 1).

**C — student+ (tom)**

> (1, 0, 0) + (0, 1, 1). Wskaż sumę.

_Korekta (A / B / C / interakcja):_

---

### 2.c.06 — Długość wersora

| | |
|---|---|
| Lp. | 56 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 0; ○ 3; ○ √3. Scena: bez odczytów na żywo; tablica: Długość wersora |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wersor ma długość jeden. |

**A — młodzież**

> Jaką długość ma wersor i?

**B — student (TTS v4.0)**

> Oblicz |i|.

**C — student+ (tom)**

> Wersor z definicji jest unormowany. Wskaż |i|.

_Korekta (A / B / C / interakcja):_

---

### 2.i.04 — Wektor zerowy

| | |
|---|---|
| Lp. | 57 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: origin). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Złota kula w przecięciu osi. |
| Wzór na tablicy | — |
| Po błędzie | Szukamy punktu O, nie strzałki. |

**A — młodzież**

> Wektor zerowy siedzi w złotym początku. Dotknij O.

**B — student (TTS v4.0)**

> Wektor zerowy ma początek i koniec w jednym punkcie. Dotknij O.

**C — student+ (tom)**

> Dotknij początek układu. To reprezentacja wektora zerowego.

_Korekta (A / B / C / interakcja):_

---

### 2.c.07 — Wektor zerowy

| | |
|---|---|
| Lp. | 58 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 0, 0); ○ (0, 0, 1); ○ (1, 0, 0); ○ (0, 1, 0). Scena: bez odczytów na żywo; tablica: Wektor zerowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna niezerowa składowa już daje długość dodatnią. |

**A — młodzież**

> Który zapis jest wektorem zerowym w R³?

**B — student (TTS v4.0)**

> Wskaż 0.

**C — student+ (tom)**

> Wszystkie trzy składowe są zerem. Wskaż wektor.

_Korekta (A / B / C / interakcja):_

---

### 2.c.08 — Prawa ręka

| | |
|---|---|
| Lp. | 59 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ x, y, z; ○ x, z, y; ○ y, x, z; ○ z, y, x. Scena: reguła prawej dłoni; bez odczytów na żywo; tablica: Prawa ręka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kciuk, palec i dłoń zamykają x, y, z. |

**A — młodzież**

> Osie x, y, z ustawione prawą ręką. Która trójka jest w tej kolejności?

**B — student (TTS v4.0)**

> Która baza jest prawoskrętna w kolejności i, j, k?

**C — student+ (tom)**

> Układ prawoskrętny: i, j, k. Wskaż kolejność osi.

_Korekta (A / B / C / interakcja):_

---

### 2.i.05 — Skróć do jedynki

| | |
|---|---|
| Lp. | 60 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (a → grot). Scena: bez odczytów na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Grot ma stanąć na osi Y w punkcie 1. |
| Wzór na tablicy | — |
| Po błędzie | Wersor ma długość 1. |

**A — młodzież**

> Złap grot i skróć strzałkę, aż sięgnie pierścienia na wysokości 1.

**B — student (TTS v4.0)**

> Przeciągnij grot a = (0, 3, 0) do (0, 1, 0). To a/|a|.

**C — student+ (tom)**

> Znormalizuj a = (0, 3, 0): ustaw grot w (0, 1, 0).

_Korekta (A / B / C / interakcja):_

---

### 2.c.09 — Normalizacja

| | |
|---|---|
| Lp. | 61 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 1, 0); ○ (0, 3, 0); ○ (0, 0, 1); ○ (1, 0, 0). Scena: bez odczytów na żywo; tablica: Normalizacja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Podziel każdą składową przez długość. |

**A — młodzież**

> Strzałka (0, 3, 0). Jaki jest jej wersor?

**B — student (TTS v4.0)**

> Oblicz a/|a| dla a = (0, 3, 0).

**C — student+ (tom)**

> |a| = 3, więc â = a/3. Wskaż wersor.

_Korekta (A / B / C / interakcja):_

---

### 2.c.10 — Różnica

| | |
|---|---|
| Lp. | 62 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 2, 1); ○ (0, 2, 3); ○ (4, 2, 3); ○ (2, 2, 1). Scena: bez odczytów na żywo; tablica: Różnica |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na x zostaje zero, na y dwa, na z jeden. |

**A — młodzież**

> Od (2, 2, 2) odejmij (2, 0, 1). Co zostaje?

**B — student (TTS v4.0)**

> Oblicz (2, 2, 2) − (2, 0, 1).

**C — student+ (tom)**

> Odejmij składowe. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 2.i.06 — Wektor przeciwny

| | |
|---|---|
| Lp. | 63 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Ten sam kierunek, przeciwny zwrot. |
| Wzór na tablicy | — |
| Po błędzie | Zmień znak każdej składowej a. |

**A — młodzież**

> Złota strzałka to a. Wskaż strzałkę w drugą stronę, o tej samej długości.

**B — student (TTS v4.0)**

> Wskaż −a dla a = (1, −2, 3).

**C — student+ (tom)**

> Wskaż wektor przeciwny (−1, 2, −3).

_Korekta (A / B / C / interakcja):_

---

### 2.c.11 — Przeciwny

| | |
|---|---|
| Lp. | 64 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (−1, 2, −3); ○ (1, 2, 3); ○ (−1, −2, −3); ○ (1, −2, 3). Scena: bez odczytów na żywo; tablica: Przeciwny |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zmień znak przy każdej składowej. |

**A — młodzież**

> Strzałka (1, −2, 3). Jaki wektor ma przeciwny zwrot?

**B — student (TTS v4.0)**

> Wskaż −a dla a = (1, −2, 3).

**C — student+ (tom)**

> −a zmienia znak każdej składowej. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 2.c.12 — Długość kwadratu

| | |
|---|---|
| Lp. | 65 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ √5; ○ 5; ○ 3; ○ √3. Scena: bez odczytów na żywo; tablica: Długość kwadratu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Długość to pierwiastek z sumy kwadratów. |

**A — młodzież**

> Suma kwadratów składowych (0, 1, 2) wynosi 5. Jaka jest długość?

**B — student (TTS v4.0)**

> Oblicz |(0, 1, 2)|.

**C — student+ (tom)**

> √5. Wskaż długość.

_Korekta (A / B / C / interakcja):_

---

## Moduł 3 — Iloczyn skalarny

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
| `3.2.04` | 3.2 Iloczyn tensorowy | Macierz na żywo | goal | `product-xx` | uzyskaj aₓbₓ = 6. Scena: macierz 3×3 na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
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
| `3.i.01` | Ćwiczenia | Kąt prosty | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.01` | Ćwiczenia | Kąt prosty | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 1; ○ \|a\|\|b\|; ○ −1. Scena: bez odczytów na żywo; tablica: Kąt prosty | tak | tak |
| `3.c.02` | Ćwiczenia | Liczby | goal | `quiz` | wybierz odpowiedź: ✓ 11; ○ 7; ○ 14; ○ 5. Scena: bez odczytów na żywo; tablica: Liczby | tak | tak |
| `3.i.02` | Ćwiczenia | Ten sam zwrot | goal | `touch` | dotknij wskazany obiekt (id: zgodny). Scena: bez odczytów na żywo | tak | tak |
| `3.c.03` | Ćwiczenia | Zgodny zwrot | goal | `quiz` | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ zależy od koloru. Scena: bez odczytów na żywo; tablica: Zgodny zwrot | tak | tak |
| `3.c.04` | Ćwiczenia | Przeciwny zwrot | goal | `quiz` | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy sumie długości. Scena: bez odczytów na żywo; tablica: Przeciwny zwrot | tak | tak |
| `3.i.03` | Ćwiczenia | Rzut na oś X | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.05` | Ćwiczenia | Wzór z cosinusem | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 5; ○ 0. Scena: bez odczytów na żywo; tablica: Wzór z cosinusem | tak | tak |
| `3.c.06` | Ćwiczenia | Rzut | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 4; ○ 5; ○ 0. Scena: bez odczytów na żywo; tablica: Rzut | tak | tak |
| `3.i.04` | Ćwiczenia | Wersory prostopadłe | goal | `touch` | dotknij wskazany obiekt (id: j). Scena: bez odczytów na żywo | tak | tak |
| `3.c.07` | Ćwiczenia | Wersory osi | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 1; ○ −1; ○ 2. Scena: bez odczytów na żywo; tablica: Wersory osi | tak | tak |
| `3.c.08` | Ćwiczenia | Kwadrat długości | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 3; ○ √5; ○ 1. Scena: bez odczytów na żywo; tablica: Kwadrat długości | tak | tak |
| `3.i.05` | Ćwiczenia | Iloczyn zero | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.09` | Ćwiczenia | Zero i niezerowy | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 10; ○ 7; ○ 2. Scena: bez odczytów na żywo; tablica: Zero i niezerowy | tak | tak |
| `3.c.10` | Ćwiczenia | Skalowanie | goal | `quiz` | wybierz odpowiedź: ✓ 8; ○ 4; ○ 6; ○ 2. Scena: bez odczytów na żywo; tablica: Skalowanie | tak | tak |
| `3.i.06` | Ćwiczenia | Kąt ostry | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.11` | Ćwiczenia | Kąt ostry | goal | `quiz` | wybierz odpowiedź: ✓ ostry; ○ prosty; ○ rozwarty; ○ pełny. Scena: bez odczytów na żywo; tablica: Kąt ostry | tak | tak |
| `3.c.12` | Ćwiczenia | Jednostki pracy | goal | `quiz` | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ równy masie. Scena: bez odczytów na żywo; tablica: Jednostki pracy | tak | tak |

### Karty kroków (A / B / C)

### 3.1.01 — Skalowanie jako intensywność

| | |
|---|---|
| Lp. | 1 / 46 |
| Sekcja | 3.1 Intensywność |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 2 / 46 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Cel w GUI | — |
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
| Lp. | 3 / 46 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Cel w GUI | — |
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
| Lp. | 4 / 46 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Cel w GUI | — |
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
| Lp. | 5 / 46 |
| Sekcja | 3.1 Intensywność |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Cel w GUI | — |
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
| Lp. | 6 / 46 |
| Sekcja | 3.1 Intensywność |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 7 / 46 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> Wiesz już jak pomnożyć wektor przez liczbę. Dwa wektory można pomnożyć na kilka sposobów. Najpełniejszym jest iloczyn zewnętrzny (tensorowy) a⊗b. Jego wynikiem jest macierz 3×3 — cała tablica dziewięciu liczb, która opisuje pełną relację między składowymi obu wektorów.

_Korekta (A / B / C / interakcja):_

---

### 3.2.02 — Powstanie macierzy

| | |
|---|---|
| Lp. | 8 / 46 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> Iloczyn zewnętrzny a⊗b wypełnia macierz według reguły (a⊗b)ij = ai bj. Każda komórka to iloczyn jednej składowej a przez jedną składową b. To najogólniejszy iloczyn dwóch wektorów — z niego wyprowadzimy później zarówno iloczyn skalarny, jak i wektorowy.

_Korekta (A / B / C / interakcja):_

---

### 3.2.03 — Odczyt klatki aᵧ b_z

| | |
|---|---|
| Lp. | 9 / 46 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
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
| Lp. | 10 / 46 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | goal |
| Cel (silnik) | `product-xx` |
| Cel w GUI | — |
| Interakcja | uzyskaj aₓbₓ = 6. Scena: macierz 3×3 na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot złotej strzałki i dociągnij go do pierścienia. Leży na osi X, w trójce. bₓ = 2, więc iloczyn wynosi 6. |
| Wzór na tablicy | aₓ bₓ = 6 |
| Po błędzie | — |

**A — młodzież**

> Niebieska strzałka ma na osi X liczbę 2. Dociągnij złoty grot do pierścienia. Kratka ma pokazać 6.

**B — student (TTS v4.0)**

> Składowa bₓ jest równa 2 i zostaje. Dociągnij grot a do pierścienia na osi X, w punkcie 3. Wtedy aₓ bₓ = 3 · 2 = 6.

**C — student+ (tom)**

> Macierz liczy się na żywo. Wektor b ma bₓ = 2 i nie zmienia kierunku. Wektor a skalujesz wzdłuż osi X. Cel to pierścień w (3, 0, 0): wtedy aₓ = 3 i aₓ bₓ = 6.

_Korekta (A / B / C / interakcja):_

---

### 3.2.05 — Podsumowanie tensora

| | |
|---|---|
| Lp. | 11 / 46 |
| Sekcja | 3.2 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

> Iloczyn zewnętrzny a⊗b pokazuje pełną relację dwóch wektorów — wszystkie pary składowych. Część symetryczna tej macierzy prowadzi do iloczynu skalarnego, a część antysymetryczna do iloczynu wektorowego.

_Korekta (A / B / C / interakcja):_

---

### 3.3.01 — Norma Frobeniusa

| | |
|---|---|
| Lp. | 12 / 46 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 13 / 46 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 14 / 46 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 15 / 46 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `orientation` |
| Cel w GUI | — |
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
| Lp. | 16 / 46 |
| Sekcja | 3.3 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 17 / 46 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 18 / 46 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 19 / 46 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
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
| Lp. | 20 / 46 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 21 / 46 |
| Sekcja | 3.4 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 22 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `dot-zero` |
| Cel w GUI | — |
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
| Lp. | 23 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 24 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 25 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Cel w GUI | — |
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
| Lp. | 26 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Cel w GUI | — |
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
| Lp. | 27 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 28 / 46 |
| Sekcja | 3.5 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

### 3.i.01 — Kąt prosty

| | |
|---|---|
| Lp. | 29 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Prostopadły do osi X stoi wzdłuż osi Y. |
| Wzór na tablicy | — |
| Po błędzie | Iloczyn skalarny z (2, 0) ma wyjść zero. |

**A — młodzież**

> Złota strzałka idzie w prawo. Wskaż strzałkę, która stoi do niej pod kątem prostym.

**B — student (TTS v4.0)**

> Wskaż wektor prostopadły do a = (2, 0).

**C — student+ (tom)**

> Wskaż b takie, że a · b = 0.

_Korekta (A / B / C / interakcja):_

---

### 3.c.01 — Kąt prosty

| | |
|---|---|
| Lp. | 30 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 1; ○ \|a\|\|b\|; ○ −1. Scena: bez odczytów na żywo; tablica: Kąt prosty |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy kącie prostym iloczyn skalarny znika. |

**A — młodzież**

> Dwie strzałki tworzą kąt prosty. Ile wynosi ich iloczyn skalarny?

**B — student (TTS v4.0)**

> a · b przy kącie 90°. Wskaż wartość.

**C — student+ (tom)**

> cos 90° = 0, więc a · b = 0. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 3.c.02 — Liczby

| | |
|---|---|
| Lp. | 31 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 11; ○ 7; ○ 14; ○ 5. Scena: bez odczytów na żywo; tablica: Liczby |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pomnóż składowe parami i dodaj. |

**A — młodzież**

> Oblicz (1, 2) · (3, 4).

**B — student (TTS v4.0)**

> a · b = a_x b_x + a_y b_y. Wskaż (1, 2) · (3, 4).

**C — student+ (tom)**

> 1·3 + 2·4. Wskaż sumę.

_Korekta (A / B / C / interakcja):_

---

### 3.i.02 — Ten sam zwrot

| | |
|---|---|
| Lp. | 32 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: zgodny). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Szukamy strzałki w prawo, równoległej do a. |
| Wzór na tablicy | — |
| Po błędzie | Zwrot ma być ten sam co u złotej strzałki. |

**A — młodzież**

> Wskaż strzałkę, która idzie w tę samą stronę co złota.

**B — student (TTS v4.0)**

> Wskaż wektor o tym samym kierunku i zwrocie co a.

**C — student+ (tom)**

> Wskaż wektor zgodnie równoległy do a = (2, 0).

_Korekta (A / B / C / interakcja):_

---

### 3.c.03 — Zgodny zwrot

| | |
|---|---|
| Lp. | 33 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ zależy od koloru. Scena: bez odczytów na żywo; tablica: Zgodny zwrot |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ostry kąt daje dodatni iloczyn. |

**A — młodzież**

> Dwie strzałki w tę samą stronę, kąt 0°. Jaki znak ma iloczyn skalarny, gdy obie są niezerowe?

**B — student (TTS v4.0)**

> sgn(a · b) przy θ = 0 i a, b ≠ 0.

**C — student+ (tom)**

> cos 0° = 1, więc iloczyn jest dodatni. Wskaż znak.

_Korekta (A / B / C / interakcja):_

---

### 3.c.04 — Przeciwny zwrot

| | |
|---|---|
| Lp. | 34 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy sumie długości. Scena: bez odczytów na żywo; tablica: Przeciwny zwrot |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kąt rozwarty daje ujemny iloczyn. |

**A — młodzież**

> Strzałki w przeciwne strony, kąt 180°. Jaki znak ma iloczyn?

**B — student (TTS v4.0)**

> sgn(a · b) przy θ = 180°.

**C — student+ (tom)**

> cos 180° = −1. Wskaż znak iloczynu niezerowych strzałek.

_Korekta (A / B / C / interakcja):_

---

### 3.i.03 — Rzut na oś X

| | |
|---|---|
| Lp. | 35 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Zostaje składowa pozioma. |
| Wzór na tablicy | — |
| Po błędzie | Rzut na i zostawia tylko x. |

**A — młodzież**

> Niebieska strzałka jest ukośna. Wskaż jej cień na osi X.

**B — student (TTS v4.0)**

> Wskaż rzut a = (3, 4) na oś X.

**C — student+ (tom)**

> Wskaż (a · i) i dla a = (3, 4).

_Korekta (A / B / C / interakcja):_

---

### 3.c.05 — Wzór z cosinusem

| | |
|---|---|
| Lp. | 36 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 5; ○ 0. Scena: bez odczytów na żywo; tablica: Wzór z cosinusem |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa razy trzy razy jedna druga. |

**A — młodzież**

> a · b = |a| |b| cos θ. |a| = 2, |b| = 3, θ = 60°. Ile wynosi iloczyn?

**B — student (TTS v4.0)**

> Oblicz 2 · 3 · cos 60°.

**C — student+ (tom)**

> cos 60° = 1/2, więc wynik to 3. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 3.c.06 — Rzut

| | |
|---|---|
| Lp. | 37 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 4; ○ 5; ○ 0. Scena: bez odczytów na żywo; tablica: Rzut |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na oś x zostaje pierwsza składowa. |

**A — młodzież**

> Jak długa jest składowa (3, 4) wzdłuż osi x?

**B — student (TTS v4.0)**

> Rzut (3, 4) na i = (1, 0). Wskaż a · i.

**C — student+ (tom)**

> a · i = a_x. Wskaż tę składową.

_Korekta (A / B / C / interakcja):_

---

### 3.i.04 — Wersory prostopadłe

| | |
|---|---|
| Lp. | 38 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: j). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | j leży na osi Y. |
| Wzór na tablicy | — |
| Po błędzie | i · j = 0. |

**A — młodzież**

> Czerwona strzałka to i. Wskaż j, który stoi do niej pod kątem prostym.

**B — student (TTS v4.0)**

> Wskaż j. Wiadomo, że i · j = 0.

**C — student+ (tom)**

> Wskaż wersor j prostopadły do i.

_Korekta (A / B / C / interakcja):_

---

### 3.c.07 — Wersory osi

| | |
|---|---|
| Lp. | 39 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 1; ○ −1; ○ 2. Scena: bez odczytów na żywo; tablica: Wersory osi |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Osie x i y są prostopadłe. |

**A — młodzież**

> Ile wynosi i · j?

**B — student (TTS v4.0)**

> i · j dla prostopadłych wersorów. Wskaż wartość.

**C — student+ (tom)**

> Baza ortonormalna: i · j = 0. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 3.c.08 — Kwadrat długości

| | |
|---|---|
| Lp. | 40 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 3; ○ √5; ○ 1. Scena: bez odczytów na żywo; tablica: Kwadrat długości |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Iloczyn strzałki przez siebie samą to kwadrat długości. |

**A — młodzież**

> a · a dla a = (2, −1). Ile wychodzi?

**B — student (TTS v4.0)**

> Oblicz a · a.

**C — student+ (tom)**

> |a|² = 4 + 1 = 5. Wskaż a · a.

_Korekta (A / B / C / interakcja):_

---

### 3.i.05 — Iloczyn zero

| | |
|---|---|
| Lp. | 41 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Jedna składowa pozioma, druga pionowa. |
| Wzór na tablicy | — |
| Po błędzie | Składowe mają być na różnych osiach. |

**A — młodzież**

> Złota strzałka idzie w prawo. Wskaż pionową.

**B — student (TTS v4.0)**

> Wskaż wektor prostopadły do a = (2, 0). Ich iloczyn skalarny wynosi zero.

**C — student+ (tom)**

> Wskaż b takie, że (2, 0) · b = 0.

_Korekta (A / B / C / interakcja):_

---

### 3.c.09 — Zero i niezerowy

| | |
|---|---|
| Lp. | 42 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 10; ○ 7; ○ 2. Scena: bez odczytów na żywo; tablica: Zero i niezerowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna stoi w poziomie, druga w pionie. |

**A — młodzież**

> (2, 0) · (0, 5). Jaki jest wynik?

**B — student (TTS v4.0)**

> Oblicz iloczyn tych dwóch wektorów.

**C — student+ (tom)**

> 2·0 + 0·5 = 0. Są prostopadłe. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 3.c.10 — Skalowanie

| | |
|---|---|
| Lp. | 43 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 8; ○ 4; ○ 6; ○ 2. Scena: bez odczytów na żywo; tablica: Skalowanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczbę wolno wyjąć przed kropkę. |

**A — młodzież**

> (2a) · b przy a · b = 4. Ile wynosi?

**B — student (TTS v4.0)**

> Wyciągnij stałą przed iloczyn.

**C — student+ (tom)**

> 2 (a · b) = 8. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 3.i.06 — Kąt ostry

| | |
|---|---|
| Lp. | 44 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kąt ostry jest mniejszy od kąta między osiami. |
| Wzór na tablicy | — |
| Po błędzie | Dodatni iloczyn skalarny i kąt poniżej 90°. |

**A — młodzież**

> Wskaż strzałkę, która z złotą tworzy kąt mniejszy niż prosty.

**B — student (TTS v4.0)**

> Wskaż wektor, który z a = (2, 0) tworzy kąt ostry.

**C — student+ (tom)**

> Wskaż b takie, że a · b > 0 i wektory nie są równoległe.

_Korekta (A / B / C / interakcja):_

---

### 3.c.11 — Kąt ostry

| | |
|---|---|
| Lp. | 45 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ ostry; ○ prosty; ○ rozwarty; ○ pełny. Scena: bez odczytów na żywo; tablica: Kąt ostry |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodatni cosinus oznacza kąt mniejszy niż prosty. |

**A — młodzież**

> Iloczyn skalarny dwóch niezerowych strzałek jest dodatni. Jaki jest kąt między nimi?

**B — student (TTS v4.0)**

> θ przy a · b > 0.

**C — student+ (tom)**

> cos θ > 0, więc kąt jest ostry. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 3.c.12 — Jednostki pracy

| | |
|---|---|
| Lp. | 46 / 46 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ równy masie. Scena: bez odczytów na żywo; tablica: Jednostki pracy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zgodne zwroty dają dodatnią pracę. |

**A — młodzież**

> Siła i przesunięcie w tę samą stronę. Jaki znak ma iloczyn, który liczy pracę?

**B — student (TTS v4.0)**

> sgn(F · dr) przy zgodnych zwrotach.

**C — student+ (tom)**

> Praca F · dr jest dodatnia, gdy siła pomaga przesunięciu. Wskaż znak.

_Korekta (A / B / C / interakcja):_

---

## Moduł 4 — Iloczyn wektorowy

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
| `4.i.01` | Ćwiczenia | Strzałka z ramki | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo | tak | tak |
| `4.c.01` | Ćwiczenia | Pole | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 5; ○ 0; ○ 1. Scena: równoległobok; bez odczytów na żywo; tablica: Pole | tak | tak |
| `4.c.02` | Ćwiczenia | Równoległe | goal | `quiz` | wybierz odpowiedź: ✓ wektor zerowy; ○ suma a + b; ○ iloczyn skalarny; ○ wersor k. Scena: bez odczytów na żywo; tablica: Równoległe | tak | tak |
| `4.i.02` | Ćwiczenia | Równoległe | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `4.c.03` | Ćwiczenia | Kierunek | goal | `quiz` | wybierz odpowiedź: ✓ wzdłuż osi z; ○ wzdłuż osi x; ○ wzdłuż a; ○ wzdłuż b. Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo; tablica: Kierunek | tak | tak |
| `4.c.04` | Ćwiczenia | Antysymetria | goal | `quiz` | wybierz odpowiedź: ✓ −(a × b); ○ a × b; ○ a · b; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Antysymetria | tak | tak |
| `4.i.03` | Ćwiczenia | i × j | goal | `touch` | dotknij wskazany obiekt (id: k). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo | tak | tak |
| `4.c.05` | Ćwiczenia | Składowa z | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0, 1); ○ (0, 0, −1); ○ (1, 1, 0); ○ (0, 0, 0). Scena: równoległobok; bez odczytów na żywo; tablica: Składowa z | tak | tak |
| `4.c.06` | Ćwiczenia | Sinus | goal | `quiz` | wybierz odpowiedź: ✓ 4; ○ 8; ○ 2; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Sinus | tak | tak |
| `4.i.04` | Ćwiczenia | Iloczyn z samym sobą | goal | `touch` | dotknij wskazany obiekt (id: origin). Scena: bez odczytów na żywo | tak | tak |
| `4.c.07` | Ćwiczenia | Z samym sobą | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ a; ○ \|a\|²; ○ k. Scena: bez odczytów na żywo; tablica: Z samym sobą | tak | tak |
| `4.c.08` | Ćwiczenia | Liczba przed strzałką | goal | `quiz` | wybierz odpowiedź: ✓ 2k; ○ k; ○ 0; ○ a. Scena: równoległobok; bez odczytów na żywo; tablica: Liczba przed strzałką | tak | tak |
| `4.i.05` | Ćwiczenia | Prostopadły do a | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo | tak | tak |
| `4.c.09` | Ćwiczenia | Prostopadłość wyniku | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ \|a\|²; ○ 1; ○ \|a × b\|. Scena: równoległobok; bez odczytów na żywo; tablica: Prostopadłość wyniku | tak | tak |
| `4.c.10` | Ćwiczenia | Kolejność osi | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0, −1); ○ (0, 0, 1); ○ (1, 0, 0); ○ (0, 1, 0). Scena: bez odczytów na żywo; tablica: Kolejność osi | tak | tak |
| `4.i.06` | Ćwiczenia | Pole 2 na 3 | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: równoległobok; bez odczytów na żywo | tak | tak |
| `4.c.11` | Ćwiczenia | Pole równoległoboku | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 5; ○ 1; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Pole równoległoboku | tak | tak |
| `4.c.12` | Ćwiczenia | Jednostka pola | goal | `quiz` | wybierz odpowiedź: ✓ wektor; ○ liczba bez zwrotu; ○ kąt; ○ masa. Scena: równoległobok; bez odczytów na żywo; tablica: Jednostka pola | tak | tak |

### Karty kroków (A / B / C)

### 4.1.01 — Macierz a⊗b

| | |
|---|---|
| Lp. | 1 / 44 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (1, 2, 0), b = (0, 1, 2) |
| Po błędzie | — |

**A — młodzież**

> W poprzednim module braliśmy trzy okienka na skosie kratki. Teraz patrzymy na resztę. Kolejność strzałek ma znaczenie — zaraz zamienimy je miejscami.

**B — student (TTS v4.0)**

> W poprzednim module braliśmy trzy komórki na przekątnej tabeli dziewięciu iloczynów. Teraz reszta tabeli. Kolejność wektorów ma znaczenie. Sprawdźmy, co się zmieni, gdy zamienimy a i b miejscami.

**C — student+ (tom)**

> W poprzednim module poznaliśmy macierz iloczynu tensorowego a⊗b. Jej główna przekątna prowadziła nas do iloczynu skalarnego. Teraz przyjrzymy się elementom poza przekątną. Zauważ, że w iloczynie a⊗b kolejność wektorów ma znaczenie. Sprawdźmy więc, co zmieni się, gdy zamienimy a i b miejscami.

_Korekta (A / B / C / interakcja):_

---

### 4.1.02 — Część antysymetryczna

| | |
|---|---|
| Lp. | 2 / 44 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | goal |
| Cel (silnik) | `toggle-antisym` |
| Cel w GUI | — |
| Interakcja | włącz antysymetrię. Scena: przełącznik antysymetrii; macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Włącz przełącznik antysymetrii przy tablicy macierzy. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Po zamianie kratka wygląda inaczej. Odejmij jedną od drugiej — zostaje tylko to, co zależy od kolejności strzałek. Włącz obliczenia.

**B — student (TTS v4.0)**

> Po zamianie porównaj obie tabele. Odejmując jedną od drugiej, usuwamy część wspólną i zostawiamy to, co zależy od kolejności. Włącz obliczenia.

**C — student+ (tom)**

> Po zamianie otrzymujemy b⊗a. Porównajmy oba wyniki. Odejmując b⊗a od a⊗b, usuwamy część wspólną i pozostawiamy tę część, która zależy od kolejności wektorów. Włącz obliczenia i obserwuj ich wykonanie.

_Korekta (A / B / C / interakcja):_

---

### 4.1.03 — Wynik a⊗b − b⊗a

| | |
|---|---|
| Lp. | 3 / 44 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a⊗b − b⊗a  jest antysymetryczna |
| Po błędzie | — |

**A — młodzież**

> Skos zgasł. Okienka po dwóch stronach skosu są takie same co do wartości, ale mają przeciwny znak. To lustrzane odbicie.

**B — student (TTS v4.0)**

> Przekątna zniknęła. Pozostałe komórki są swoim przeciwnym odbiciem względem przekątnej.

**C — student+ (tom)**

> Spójrz na nową macierz. Jej przekątna zniknęła, a pozostałe elementy są swoim przeciwnym lustrzanym odbiciem względem przekątnej — to właśnie nazywamy antysymetrią.

_Korekta (A / B / C / interakcja):_

---

### 4.1.04 — Płaszczyzna rozpięta na a i b

| | |
|---|---|
| Lp. | 4 / 44 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dwie strzałki rozpinają ramkę (płaszczyznę). Szukamy trzeciej strzałki, która wystaje prosto z tej ramki.

**B — student (TTS v4.0)**

> Dwa wektory rozpinają płaszczyznę i równoległobok. Szukamy strzałki prostopadłej do obu.

**C — student+ (tom)**

> Ta macierz jest związana z płaszczyzną rozpiętą przez a i b. Płaszczyzna jest zorientowana — ma przód i tył. Jest biwektorem a∧b.

_Korekta (A / B / C / interakcja):_

---

### 4.1.05 — Biwektor a∧b i strzałka a×b

| | |
|---|---|
| Lp. | 5 / 44 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 6 / 44 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 7 / 44 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | goal |
| Cel (silnik) | `moved-both` |
| Cel w GUI | — |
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
| Lp. | 8 / 44 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | goal |
| Cel (silnik) | `area-extrema` |
| Cel w GUI | — |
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
| Lp. | 9 / 44 |
| Sekcja | 4.2 Biwektor: pole i dualna strzałka |
| Tryb | goal |
| Cel (silnik) | `swap-cross` |
| Cel w GUI | — |
| Interakcja | włącz b×a. Scena: przełącznik a×b ↔ b×a; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Włącz przełącznik a×b ↔ b×a. |
| Wzór na tablicy | b×a = −(a×b) |
| Po błędzie | — |

**A — młodzież**

> Zamień kolejność strzałek. Wystająca strzałka odwraca się na drugą stronę ramki.

**B — student (TTS v4.0)**

> Zamień kolejność czynników. Wektor obraca się o sto osiemdziesiąt stopni, bo b×a = −(a×b).

**C — student+ (tom)**

> Zamień kolejność a×b na b×a. Wektor zmienia zwrot, płaszczyzna zmienia orientację. Antysymetria: b×a = −(a×b).

_Korekta (A / B / C / interakcja):_

---

### 4.3.01 — Trzy składowe płaszczyzny

| | |
|---|---|
| Lp. | 10 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ramka rzuca trzy cienie na trzy ściany pokoju. Każdy cień odpowiada jednej liczbie wystającej strzałki.

**B — student (TTS v4.0)**

> Równoległobok rzuca trzy cienie na ściany YZ, XZ i XY. Każdy cień to jedna składowa a×b.

**C — student+ (tom)**

> Tak jak wektory dzieliliśmy na składowe w kierunkach osi, tak samo możemy podzielić równoległobok. Osie układu wyznaczają trzy płaszczyzny: czerwoną YZ, zieloną XZ i niebieską XY. Na każdą z nich równoległobok rzuca cień — te cienie nazywamy rzutami.

_Korekta (A / B / C / interakcja):_

---

### 4.3.02 — Trzy ściany, trzy wyznaczniki

| | |
|---|---|
| Lp. | 11 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 12 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)ₓ = aᵧb_z − a_zbᵧ = 4 |
| Po błędzie | — |

**A — młodzież**

> Cień na ścianie YZ daje pierwszą liczbę wystającej strzałki. Tu wychodzi 4.

**B — student (TTS v4.0)**

> Pierwsza składowa to ay bz minus az by. Dla a = (1, 2, 0) i b = (0, 1, 2) wychodzi 4.

**C — student+ (tom)**

> Zaczniemy od ściany YZ. Macierz budujemy ze składowych Y i Z obu wektorów. Obliczamy iloczyny wyrazów na przekątnych i je od siebie odejmujemy — tak liczymy wyznacznik. Jego wartość równa jest zorientowanemu polu powierzchni tego rzutu.

_Korekta (A / B / C / interakcja):_

---

### 4.3.04 — Składowa Y z cienia XZ

| | |
|---|---|
| Lp. | 13 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)ᵧ = a_zbₓ − aₓb_z = −2 |
| Po błędzie | — |

**A — młodzież**

> Cień na ścianie XZ daje drugą liczbę. Tu wychodzi minus 2.

**B — student (TTS v4.0)**

> Druga składowa to az bx minus ax bz. Tu wychodzi −2.

**C — student+ (tom)**

> Teraz ściana XZ. Tym razem bierzemy składowe X i Z obu wektorów. Znowu wymnażamy liczby na przekątnych i je odejmujemy. Mamy drugi wyznacznik, czyli zorientowane pole drugiego rzutu.

_Korekta (A / B / C / interakcja):_

---

### 4.3.05 — Składowa Z z cienia XY

| | |
|---|---|
| Lp. | 14 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 15 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 16 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 17 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 18 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 19 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 20 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 21 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 22 / 44 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 23 / 44 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 24 / 44 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 25 / 44 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 26 / 44 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

### 4.i.01 — Strzałka z ramki

| | |
|---|---|
| Lp. | 27 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wynik stoi prostopadle do ramki. |
| Wzór na tablicy | — |
| Po błędzie | a×b jest prostopadły do płaszczyzny a i b. |

**A — młodzież**

> Dwie strzałki leżą na planszy. Wskaż tę, która wystaje do góry.

**B — student (TTS v4.0)**

> Wskaż wektor prostopadły do ramki rozpiętej przez a i b.

**C — student+ (tom)**

> Wskaż kierunek a × b zgodny z regułą prawej dłoni.

_Korekta (A / B / C / interakcja):_

---

### 4.c.01 — Pole

| | |
|---|---|
| Lp. | 28 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 5; ○ 0; ○ 1. Scena: równoległobok; bez odczytów na żywo; tablica: Pole |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy kącie prostym sinus wynosi jeden. |

**A — młodzież**

> Dwie strzałki o długości 2 i 3 tworzą kąt prosty. Jakie pole ma rozpięta ramka?

**B — student (TTS v4.0)**

> |a × b| przy |a| = 2, |b| = 3, θ = 90°.

**C — student+ (tom)**

> |a × b| = |a||b| sin θ = 6. Wskaż pole.

_Korekta (A / B / C / interakcja):_

---

### 4.c.02 — Równoległe

| | |
|---|---|
| Lp. | 29 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ wektor zerowy; ○ suma a + b; ○ iloczyn skalarny; ○ wersor k. Scena: bez odczytów na żywo; tablica: Równoległe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ramka z dwóch równoległych strzałek nie ma pola. |

**A — młodzież**

> Dwie strzałki leżą na jednej prostej. Jaki jest ich iloczyn wektorowy?

**B — student (TTS v4.0)**

> a × b przy sin θ = 0.

**C — student+ (tom)**

> sin 0° = 0, więc a × b = 0. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 4.i.02 — Równoległe

| | |
|---|---|
| Lp. | 30 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Leży na tej samej prostej co a, tylko wyżej. |
| Wzór na tablicy | — |
| Po błędzie | sin θ = 0 tylko dla równoległych. |

**A — młodzież**

> Wskaż strzałkę równoległą do złotej.

**B — student (TTS v4.0)**

> Wskaż wektor równoległy do a. Ich iloczyn wektorowy jest zerem.

**C — student+ (tom)**

> Wskaż b równoległy do a = (2, 0, 0).

_Korekta (A / B / C / interakcja):_

---

### 4.c.03 — Kierunek

| | |
|---|---|
| Lp. | 31 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ wzdłuż osi z; ○ wzdłuż osi x; ○ wzdłuż a; ○ wzdłuż b. Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo; tablica: Kierunek |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Strzałka wyniku wystaje z ramki. |

**A — młodzież**

> Ramka leży na płaszczyźnie stołu. W którą stronę sterczy iloczyn wektorowy przy prawej dłoni?

**B — student (TTS v4.0)**

> Zwrot a × b dla ramki w płaszczyźnie xy.

**C — student+ (tom)**

> Prawa dłoń: palce od a do b, kciuk daje zwrot. Wskaż oś.

_Korekta (A / B / C / interakcja):_

---

### 4.c.04 — Antysymetria

| | |
|---|---|
| Lp. | 32 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ −(a × b); ○ a × b; ○ a · b; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Antysymetria |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zamiana kolejności odwraca zwrot. |

**A — młodzież**

> Znasz a × b. Czemu równa się b × a?

**B — student (TTS v4.0)**

> Użyj antysymetrii iloczynu wektorowego.

**C — student+ (tom)**

> b × a = −(a × b). Wskaż związek.

_Korekta (A / B / C / interakcja):_

---

### 4.i.03 — i × j

| | |
|---|---|
| Lp. | 33 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: k). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Prawa dłoń: od i do j, kciuk wzdłuż Z. |
| Wzór na tablicy | — |
| Po błędzie | i × j = k. |

**A — młodzież**

> Czerwona i zielona leżą na planszy. Wskaż k, które z nich wychodzi.

**B — student (TTS v4.0)**

> Wskaż i × j.

**C — student+ (tom)**

> Wskaż k = i × j.

_Korekta (A / B / C / interakcja):_

---

### 4.c.05 — Składowa z

| | |
|---|---|
| Lp. | 34 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 0, 1); ○ (0, 0, −1); ○ (1, 1, 0); ○ (0, 0, 0). Scena: równoległobok; bez odczytów na żywo; tablica: Składowa z |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Osie x i y dają oś z. |

**A — młodzież**

> a = (1, 0, 0), b = (0, 1, 0). Jaki jest a × b?

**B — student (TTS v4.0)**

> Oblicz i × j.

**C — student+ (tom)**

> i × j = k = (0, 0, 1). Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 4.c.06 — Sinus

| | |
|---|---|
| Lp. | 35 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 4; ○ 8; ○ 2; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Sinus |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole to iloczyn długości i sinusa kąta. |

**A — młodzież**

> |a| = 4, |b| = 2, kąt 30°. Jakie jest pole ramki?

**B — student (TTS v4.0)**

> Oblicz |a × b|.

**C — student+ (tom)**

> sin 30° = 1/2, więc 4·2·1/2 = 4. Wskaż pole.

_Korekta (A / B / C / interakcja):_

---

### 4.i.04 — Iloczyn z samym sobą

| | |
|---|---|
| Lp. | 36 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: origin). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wektor zerowy siedzi w początku układu. |
| Wzór na tablicy | — |
| Po błędzie | Ramka o zerowym polu. |

**A — młodzież**

> Strzałka razy ta sama strzałka nie rozpina ramki. Dotknij początek, czyli zero.

**B — student (TTS v4.0)**

> a × a = 0. Dotknij O.

**C — student+ (tom)**

> Iloczyn wektorowy wektora przez siebie jest wektorem zerowym. Dotknij O.

_Korekta (A / B / C / interakcja):_

---

### 4.c.07 — Z samym sobą

| | |
|---|---|
| Lp. | 37 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ a; ○ \|a\|²; ○ k. Scena: bez odczytów na żywo; tablica: Z samym sobą |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Strzałka ze sobą nie rozpina ramki. |

**A — młodzież**

> Ile wynosi a × a?

**B — student (TTS v4.0)**

> Iloczyn wektorowy wektora przez siebie.

**C — student+ (tom)**

> sin 0° = 0. Wskaż a × a.

_Korekta (A / B / C / interakcja):_

---

### 4.c.08 — Liczba przed strzałką

| | |
|---|---|
| Lp. | 38 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 2k; ○ k; ○ 0; ○ a. Scena: równoległobok; bez odczytów na żywo; tablica: Liczba przed strzałką |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczbę wolno wyjąć przed krzyżyk. |

**A — młodzież**

> (2a) × b przy a × b = k. Jaki jest wynik?

**B — student (TTS v4.0)**

> Wyciągnij skalar przed iloczyn wektorowy.

**C — student+ (tom)**

> 2(a × b) = 2k. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 4.i.05 — Prostopadły do a

| | |
|---|---|
| Lp. | 39 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wynik stoi prostopadle do ramki. |
| Wzór na tablicy | — |
| Po błędzie | a×b jest prostopadły do płaszczyzny a i b. |

**A — młodzież**

> Wskaż strzałkę, która sterczy z ramki. Jest prostopadła do złotej.

**B — student (TTS v4.0)**

> Wskaż a × b. Sprawdź, że jest prostopadły do a.

**C — student+ (tom)**

> Wskaż wektor prostopadły do płaszczyzny a i b.

_Korekta (A / B / C / interakcja):_

---

### 4.c.09 — Prostopadłość wyniku

| | |
|---|---|
| Lp. | 40 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ \|a\|²; ○ 1; ○ \|a × b\|. Scena: równoległobok; bez odczytów na żywo; tablica: Prostopadłość wyniku |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Strzałka wystająca z ramki jest prostopadła do ramki. |

**A — młodzież**

> a × b jest prostopadły do a. Jaki jest iloczyn skalarny a · (a × b)?

**B — student (TTS v4.0)**

> Sprawdź a · (a × b).

**C — student+ (tom)**

> Wynik iloczynu wektorowego jest prostopadły do obu czynników. Wskaż iloczyn skalarny.

_Korekta (A / B / C / interakcja):_

---

### 4.c.10 — Kolejność osi

| | |
|---|---|
| Lp. | 41 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 0, −1); ○ (0, 0, 1); ○ (1, 0, 0); ○ (0, 1, 0). Scena: bez odczytów na żywo; tablica: Kolejność osi |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zamiana osi odwraca kciuk. |

**A — młodzież**

> j × i. Jaki jest wynik?

**B — student (TTS v4.0)**

> Zamień kolejność w i × j = k.

**C — student+ (tom)**

> j × i = −k. Wskaż wektor.

_Korekta (A / B / C / interakcja):_

---

### 4.i.06 — Pole 2 na 3

| | |
|---|---|
| Lp. | 42 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: równoległobok; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wynik jest wzdłuż osi Z. |
| Wzór na tablicy | — |
| Po błędzie | Iloczyn dwóch osi na planszy wychodzi wzdłuż trzeciej. |

**A — młodzież**

> Ramka ma boki 2 i 3. Wskaż strzałkę, która z niej wystaje.

**B — student (TTS v4.0)**

> Wskaż kierunek (2, 0, 0) × (0, 3, 0).

**C — student+ (tom)**

> Wskaż wektor normalny do równoległoboku o bokach 2 i 3.

_Korekta (A / B / C / interakcja):_

---

### 4.c.11 — Pole równoległoboku

| | |
|---|---|
| Lp. | 43 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 5; ○ 1; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Pole równoległoboku |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Boki 2 i 3 przy kącie prostym. |

**A — młodzież**

> Wektory (2, 0, 0) i (0, 3, 0). Jakie pole ma równoległobok?

**B — student (TTS v4.0)**

> Oblicz |(2, 0, 0) × (0, 3, 0)|.

**C — student+ (tom)**

> Wynik to (0, 0, 6), długość 6. Wskaż pole.

_Korekta (A / B / C / interakcja):_

---

### 4.c.12 — Jednostka pola

| | |
|---|---|
| Lp. | 44 / 44 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ wektor; ○ liczba bez zwrotu; ○ kąt; ○ masa. Scena: równoległobok; bez odczytów na żywo; tablica: Jednostka pola |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole jest długością tej strzałki, a zwrot daje prawa dłoń. |

**A — młodzież**

> Iloczyn wektorowy dwóch przemieszczeń daje pole. Jakiego typu wielkością jest sam wynik a × b?

**B — student (TTS v4.0)**

> a × b jest wektorem. Wskaż typ.

**C — student+ (tom)**

> Wynik ma zwrot i długość równą polu. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

## Moduł 5 — Iloczyn mieszany

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `5.1.01` | 5.1 Wstęp do iloczynu mieszanego | Trzy wektory i wzór | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (a, b, c). Scena: bez odczytów na żywo | tak | tak |
| `5.1.02` | 5.1 Wstęp do iloczynu mieszanego | Równoległościan | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0, 1), (3, 0, 0), (0, 4, 0); ○ (0, 0, 1), (0, 4, 0), (3, 0, 0); ○ (1, 0, 0), (0, 3, 0), (0, 0, 4); ○ (0, 1, 0), (3, 0, 0), (0, 0, 4). Scena: równoległobok; równoległościan; bez odczytów na żywo; tablica: Wektory | tak | tak |
| `5.2.01` | 5.2 Równoległościan — kąty proste | Zbuduj podstawę | goal | `quiz` | wybierz odpowiedź: ✓ (0, 3, 0); ○ (0, 0, 3); ○ (3, 0, 0); ○ (0, −3, 0). Scena: równoległobok; bez odczytów na żywo; tablica: Iloczyn wektorowy | tak | tak |
| `5.2.02` | 5.2 Równoległościan — kąty proste | Wektor pola a×b | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (axb, bivector-axb). Scena: równoległobok | tak | tak |
| `5.2.03` | 5.2 Równoległościan — kąty proste | Zbuduj równoległościan | goal | `place` | przenieś punkt do celu (lid-handle → (0, 4, 0), tolerancja 0.55). Scena: równoległobok; ślizg punktu: lid-handle; strefa przyciągania (1) | tak | tak |
| `5.2.04` | 5.2 Równoległościan — kąty proste | V = (a×b)·c | goal | `quiz` | wybierz odpowiedź: ✓ 12; ○ 7; ○ 3; ○ −12. Scena: żywy wektor a×b; równoległobok; równoległościan; bez odczytów na żywo; tablica: Iloczyn mieszany | tak | tak |
| `5.3.01` | 5.3 Nachylone wektory | c nachylone | goal | `triple-volume` | obróć c aż V ≈ Vmax/2 (half). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.3.02` | 5.3 Nachylone wektory | Długość i kierunek | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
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
| `5.i.01` | Ćwiczenia | Wysokość pudełka | goal | `touch` | dotknij wskazany obiekt (id: c). Scena: równoległościan; bez odczytów na żywo | tak | tak |
| `5.c.01` | Ćwiczenia | Objętość | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 5; ○ 1; ○ 0. Scena: równoległościan; bez odczytów na żywo; tablica: Objętość | tak | tak |
| `5.c.02` | Ćwiczenia | Płaskie | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 1; ○ \|a\|\|b\|\|c\|; ○ 6. Scena: równoległościan; bez odczytów na żywo; tablica: Płaskie | tak | tak |
| `5.i.02` | Ćwiczenia | Leży na planszy | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `5.c.03` | Ćwiczenia | Znak | goal | `quiz` | wybierz odpowiedź: ✓ −4; ○ 4; ○ 0; ○ 8. Scena: równoległościan; bez odczytów na żywo; tablica: Znak | tak | tak |
| `5.c.04` | Ćwiczenia | Czworościan | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 6; ○ 3; ○ 2. Scena: równoległościan; bez odczytów na żywo; tablica: Czworościan | tak | tak |
| `5.i.03` | Ćwiczenia | Domknięcie bazy | goal | `touch` | dotknij wskazany obiekt (id: k). Scena: reguła prawej dłoni; bez odczytów na żywo | tak | tak |
| `5.c.05` | Ćwiczenia | Kolejność cykliczna | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ −5; ○ 0; ○ 15. Scena: równoległościan; bez odczytów na żywo; tablica: Kolejność cykliczna | tak | tak |
| `5.c.06` | Ćwiczenia | Zero w iloczynie | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ \|a\|; ○ 1; ○ a · b. Scena: bez odczytów na żywo; tablica: Zero w iloczynie | tak | tak |
| `5.i.04` | Ćwiczenia | Trzy na jednej planszy | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: równoległobok; bez odczytów na żywo | tak | tak |
| `5.c.07` | Ćwiczenia | Współpłaszczyznowość | goal | `quiz` | wybierz odpowiedź: ✓ a · (b × c) = 0; ○ a · b = 1; ○ \|a × b\| = 1; ○ a + b + c = 0. Scena: równoległościan; bez odczytów na żywo; tablica: Współpłaszczyznowość | tak | tak |
| `5.c.08` | Ćwiczenia | Jednostkowe osie | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 0; ○ −1; ○ 3. Scena: równoległościan; reguła prawej dłoni; bez odczytów na żywo; tablica: Jednostkowe osie | tak | tak |
| `5.i.05` | Ćwiczenia | Przeciwny kciuk | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `5.c.09` | Ćwiczenia | Odwrotna ręka | goal | `quiz` | wybierz odpowiedź: ✓ −1; ○ 1; ○ 0; ○ k. Scena: równoległościan; bez odczytów na żywo; tablica: Odwrotna ręka | tak | tak |
| `5.c.10` | Ćwiczenia | Liczba | goal | `quiz` | wybierz odpowiedź: ✓ liczba; ○ strzałka; ○ ramka; ○ punkt. Scena: równoległościan; bez odczytów na żywo; tablica: Liczba | tak | tak |
| `5.i.06` | Ćwiczenia | Podwój krawędź | goal | `snap` | przeciągnij do świecącego pierścienia (a → grot). Scena: równoległościan; bez odczytów na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `5.c.11` | Ćwiczenia | Wysokość | goal | `quiz` | wybierz odpowiedź: ✓ 8; ○ 6; ○ 2; ○ 16. Scena: równoległościan; bez odczytów na żywo; tablica: Wysokość | tak | tak |
| `5.c.12` | Ćwiczenia | Podwojenie krawędzi | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 5; ○ 9. Scena: bez odczytów na żywo; tablica: Podwojenie krawędzi | tak | tak |

### Karty kroków (A / B / C)

### 5.1.01 — Trzy wektory i wzór

| | |
|---|---|
| Lp. | 1 / 40 |
| Sekcja | 5.1 Wstęp do iloczynu mieszanego |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (a, b, c). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kolejność: a, potem b, na końcu c. |
| Wzór na tablicy | — |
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
| Lp. | 2 / 40 |
| Sekcja | 5.1 Wstęp do iloczynu mieszanego |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 0, 1), (3, 0, 0), (0, 4, 0); ○ (0, 0, 1), (0, 4, 0), (3, 0, 0); ○ (1, 0, 0), (0, 3, 0), (0, 0, 4); ○ (0, 1, 0), (3, 0, 0), (0, 0, 4). Scena: równoległobok; równoległościan; bez odczytów na żywo; tablica: Wektory |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Porównaj każdą strzałkę z osiami. |

**A — młodzież**

> Ta liczba mówi, jak duże jest pudełko na trzech strzałkach. Minus znaczy tylko „na drugą stronę”.

**B — student (TTS v4.0)**

> Ta liczba to zorientowana objętość równoległościanu. Geometryczna objętość jest jej wartością bezwzględną. Który zapis podaje wektory a, b i c?

**C — student+ (tom)**

> Trzy wektory wyznaczają równoległościan. Pole podstawy razy wysokość daje zorientowaną objętość S = (a×b)·c. Wartość bezwzględna to geometryczna objętość V.

_Korekta (A / B / C / interakcja):_

---

### 5.2.01 — Zbuduj podstawę

| | |
|---|---|
| Lp. | 3 / 40 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ (0, 3, 0); ○ (0, 0, 3); ○ (3, 0, 0); ○ (0, −3, 0). Scena: równoległobok; bez odczytów na żywo; tablica: Iloczyn wektorowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | a×b jest prostopadły do a i do b. Tu wskazuje oś Y. |

**A — młodzież**

> Dwie strzałki rozpinają ramkę, która jest dnem pudełka.

**B — student (TTS v4.0)**

> Na wektorach a i b rozpięty jest równoległobok — podstawa bryły. Wektor a×b stoi do niej prostopadle. Wskaż a×b.

**C — student+ (tom)**

> Na wektorach a i b rozpięty jest równoległobok.

_Korekta (A / B / C / interakcja):_

---

### 5.2.02 — Wektor pola a×b

| | |
|---|---|
| Lp. | 4 / 40 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (axb, bivector-axb). Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Najpierw strzałka a×b, potem płaszczyzna biwektora. |
| Wzór na tablicy | a×b = (0, 3, 0),  \|a×b\| = 3 |
| Po błędzie | Najpierw a×b, potem biwektor. |

**A — młodzież**

> Strzałka wystająca z ramki ma długość równą polu dna. Tu ta długość wynosi 3.

**B — student (TTS v4.0)**

> Zorientowane pole podstawy wyraża a×b. Długość tej strzałki to pole równoległoboku. Najpierw dotknij a×b, potem jego biwektor.

**C — student+ (tom)**

> Wiesz już, że zorientowane pole tego równoległoboku jest wyrażone przez iloczyn wektorowy a×b. Jego wynikiem jest wektor o długości równej geometrycznemu polu równoległoboku i zwrocie odpowiadającemu jego orientacji.

_Korekta (A / B / C / interakcja):_

---

### 5.2.03 — Zbuduj równoległościan

| | |
|---|---|
| Lp. | 5 / 40 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `place` |
| Cel w GUI | — |
| Interakcja | przenieś punkt do celu (lid-handle → (0, 4, 0), tolerancja 0.55). Scena: równoległobok; ślizg punktu: lid-handle; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć zieloną ramkę i przesuń ją wzdłuż c aż do grotu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przenieś kopię ramki na koniec trzeciej strzałki. W ten sposób powstaje pudełko. Przykład: 2, 3 i 4 dają 24 — tu 3 razy 4 daje 12.

**B — student (TTS v4.0)**

> Przenieś kopię podstawy na drugi koniec wektora c. Powstaje równoległościan. Objętość liczy się na żywo.

**C — student+ (tom)**

> Przenieś kopię podstawy na drugi koniec wektora c. W ten sposób powstaje równoległościan. Gdy c jest prostopadły do podstawy, jest to graniastosłup prosty, a długość c jest jego wysokością.

_Korekta (A / B / C / interakcja):_

---

### 5.2.04 — V = (a×b)·c

| | |
|---|---|
| Lp. | 6 / 40 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 12; ○ 7; ○ 3; ○ −12. Scena: żywy wektor a×b; równoległobok; równoległościan; bez odczytów na żywo; tablica: Iloczyn mieszany |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole podstawy razy wysokość. Tu podstawa ma pole 3, a wysokość 4. |

**A — młodzież**

> Pole dna razy wysokość to wielkość pudełka. Wskaż tę liczbę. Minus znaczyłby tylko „na drugą stronę”.

**B — student (TTS v4.0)**

> Pole podstawy razy wysokość to zorientowana objętość. Geometryczna objętość jest jej wartością bezwzględną. Wskaż wartość iloczynu mieszanego.

**C — student+ (tom)**

> Pole podstawy pomnożone przez wysokość daje objętość równoległościanu. Dlatego iloczyn mieszany (a×b)·c daje zorientowaną objętość bryły S. Jej wartość bezwzględna jest równa geometrycznej objętości równoległościanu.

_Korekta (A / B / C / interakcja):_

---

### 5.3.01 — c nachylone

| | |
|---|---|
| Lp. | 7 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Cel w GUI | — |
| Interakcja | obróć c aż V ≈ Vmax/2 (half). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Obróć grot c. Przejście następuje, gdy objętość jest około połowy wartości początkowej. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Pociągnij grot. Pudełko powiększa się albo spłaszcza — liczba zmienia się od razu. Teraz trzecia strzałka jest nachylona.

**B — student (TTS v4.0)**

> Objętość bryły jest podświetlona. Obróć wektor c tak, żeby ta objętość spadła o połowę.

**C — student+ (tom)**

> Dla pochyłych wektorów iloczyn mieszany nadal oznacza objętość: pole podstawy razy rzut c na kierunek a×b. Porusz wektorami; V liczy się na żywo.

_Korekta (A / B / C / interakcja):_

---

### 5.3.02 — Długość i kierunek

| | |
|---|---|
| Lp. | 8 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Pociągnij grot. Długość i kierunek zmieniają się razem. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Znowu budujemy ramkę z dwóch strzałek. Wystająca strzałka ma długość 5.

**B — student (TTS v4.0)**

> Chwyć grot a, b albo c. Możesz zmienić długość i kierunek każdej z trzech strzałek. Bryła podąża za nimi.

**C — student+ (tom)**

> Znowu zacznij od podstawy — równoległoboku rozpiętego na wektorach a i b. Jego zorientowane pole nadal jest wyrażone przez iloczyn wektorowy a×b.

_Korekta (A / B / C / interakcja):_

---

### 5.3.03 — Narysuj wysokość

| | |
|---|---|
| Lp. | 9 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `place` |
| Cel w GUI | — |
| Interakcja | przenieś punkt do celu (height-handle → (-1, 0, 0), tolerancja 0.5). Scena: żywy wektor a×b; równoległobok; równoległościan; ślizg punktu: h; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć punkt h albo biały słup i przesuń prostopadle na podstawę — do świecącego pierścienia. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Trzecia strzałka jest nachylona, więc wysokość to jej cień na wystającą strzałkę. Narysuj ten cień na dno.

**B — student (TTS v4.0)**

> c nie jest już wysokością, tylko nachyloną krawędzią. Rzut c na a×b to wysokość. Narysuj ją na podstawę.

**C — student+ (tom)**

> Wektor c nie jest już wysokością tej bryły, ale jej nachyloną krawędzią boczną. Dlatego korzystamy z iloczynu skalarnego i otrzymujemy rzut wektora c na kierunek a×b, czyli prostopadły do podstawy. Narysuj wysokość biegnącą z końca c prostopadle na podstawę.

_Korekta (A / B / C / interakcja):_

---

### 5.3.04 — V = (a×b)·c

| | |
|---|---|
| Lp. | 10 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | S = (a×b)·c = 15,   V = \|S\| = 15 |
| Po błędzie | — |

**A — młodzież**

> Ta sama liczba: pole ramki razy wysokość (cień). Tu pudełko ma objętość 15.

**B — student (TTS v4.0)**

> Iloczyn skalarny łączy pole podstawy z rzutem c. Dostajemy zorientowaną objętość. Tu V = 15.

**C — student+ (tom)**

> Iloczyn skalarny łączy zorientowane pole podstawy z rzutem wektora c na kierunek normalny. Otrzymujemy S, czyli zorientowaną objętość równoległościanu. Jej wartość bezwzględna jest geometryczną objętością bryły.

_Korekta (A / B / C / interakcja):_

---

### 5.3.05 — Objętość maksymalna

| | |
|---|---|
| Lp. | 11 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Cel w GUI | — |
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
| Lp. | 12 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Cel w GUI | — |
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
| Lp. | 13 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Cel w GUI | — |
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
| Lp. | 14 / 40 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Cel w GUI | — |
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
| Lp. | 15 / 40 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 16 / 40 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 17 / 40 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Cel w GUI | — |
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
| Lp. | 18 / 40 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 19 / 40 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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
| Lp. | 20 / 40 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | goal |
| Cel (silnik) | `permutation` |
| Cel w GUI | — |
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
| Lp. | 21 / 40 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Cel w GUI | — |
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
| Lp. | 22 / 40 |
| Sekcja | 5.6 Podsumowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Cel w GUI | — |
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

### 5.i.01 — Wysokość pudełka

| | |
|---|---|
| Lp. | 23 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: c). Scena: równoległościan; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wysokość jest równoległa do osi Z. |
| Wzór na tablicy | — |
| Po błędzie | c ma być prostopadłe do płaszczyzny a i b. |

**A — młodzież**

> Dwie krawędzie leżą na planszy. Wskaż trzecią, która sterczy do góry.

**B — student (TTS v4.0)**

> Wskaż krawędź c = (0, 0, 3) pudełka o podstawie a i b.

**C — student+ (tom)**

> Wskaż wektor wysokości prostopadły do podstawy.

_Korekta (A / B / C / interakcja):_

---

### 5.c.01 — Objętość

| | |
|---|---|
| Lp. | 24 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 5; ○ 1; ○ 0. Scena: równoległościan; bez odczytów na żywo; tablica: Objętość |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | 1 · 2 · 3 przy krawędziach wzdłuż osi. |

**A — młodzież**

> Trzy krawędzie pudełka: (1, 0, 0), (0, 2, 0), (0, 0, 3). Jaka jest objętość?

**B — student (TTS v4.0)**

> Oblicz [a, b, c] = a · (b × c).

**C — student+ (tom)**

> Iloczyn mieszany równa się wyznacznikowi z tych kolumn. Wskaż objętość.

_Korekta (A / B / C / interakcja):_

---

### 5.c.02 — Płaskie

| | |
|---|---|
| Lp. | 25 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 1; ○ \|a\|\|b\|\|c\|; ○ 6. Scena: równoległościan; bez odczytów na żywo; tablica: Płaskie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Płaskie pudełko nie ma wysokości. |

**A — młodzież**

> Trzecia strzałka leży w ramce dwóch pierwszych. Jaka jest objętość pudełka?

**B — student (TTS v4.0)**

> [a, b, c] przy c w płaszczyźnie a, b.

**C — student+ (tom)**

> Wektory są liniowo zależne, wyznacznik znika. Wskaż objętość.

_Korekta (A / B / C / interakcja):_

---

### 5.i.02 — Leży na planszy

| | |
|---|---|
| Lp. | 26 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Płaska strzałka nie odrywa się od planszy. |
| Wzór na tablicy | — |
| Po błędzie | Wektor w płaszczyźnie a i b daje iloczyn mieszany zero. |

**A — młodzież**

> Wskaż strzałkę, która leży płasko razem ze złotą i niebieską.

**B — student (TTS v4.0)**

> Wskaż wektor leżący w płaszczyźnie a i b. Objętość pudełka z nim wynosi zero.

**C — student+ (tom)**

> Wskaż c współpłaszczyznowe z a i b.

_Korekta (A / B / C / interakcja):_

---

### 5.c.03 — Znak

| | |
|---|---|
| Lp. | 27 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ −4; ○ 4; ○ 0; ○ 8. Scena: równoległościan; bez odczytów na żywo; tablica: Znak |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zamiana dwóch argumentów odwraca orientację. |

**A — młodzież**

> Zamiana dwóch krawędzi zmienia znak objętości. Co dostajesz z [b, a, c], gdy [a, b, c] = 4?

**B — student (TTS v4.0)**

> Użyj antysymetrii iloczynu mieszanego.

**C — student+ (tom)**

> Jedna transpozycja zmienia znak. Wskaż [b, a, c].

_Korekta (A / B / C / interakcja):_

---

### 5.c.04 — Czworościan

| | |
|---|---|
| Lp. | 28 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 6; ○ 3; ○ 2. Scena: równoległościan; bez odczytów na żywo; tablica: Czworościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw połowa graniastosłupa, potem jeszcze jedna trzecia. |

**A — młodzież**

> Pudełko ma objętość 6. Jaką objętość ma czworościan na tych samych trzech krawędziach?

**B — student (TTS v4.0)**

> Objętość czworościanu to jedna szósta |[a, b, c]|.

**C — student+ (tom)**

> V = (1/6) |a · (b × c)|. Wskaż objętość.

_Korekta (A / B / C / interakcja):_

---

### 5.i.03 — Domknięcie bazy

| | |
|---|---|
| Lp. | 29 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: k). Scena: reguła prawej dłoni; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kciuk prawej dłoni celuje w dodatnią oś Z. |
| Wzór na tablicy | — |
| Po błędzie | [i, j, k] = 1. |

**A — młodzież**

> Masz i oraz j. Wskaż k, które domyka prawą rękę.

**B — student (TTS v4.0)**

> Wskaż k takie, że [i, j, k] = 1.

**C — student+ (tom)**

> Wskaż trzeci wersor bazy prawoskrętnej.

_Korekta (A / B / C / interakcja):_

---

### 5.c.05 — Kolejność cykliczna

| | |
|---|---|
| Lp. | 30 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ −5; ○ 0; ○ 15. Scena: równoległościan; bez odczytów na żywo; tablica: Kolejność cykliczna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przesunięcie w kółko zostawia orientację. |

**A — młodzież**

> [a, b, c] = 5. Ile wynosi [b, c, a]?

**B — student (TTS v4.0)**

> Cykliczne przestawienie zachowuje znak.

**C — student+ (tom)**

> Parzysta permutacja. Wskaż [b, c, a].

_Korekta (A / B / C / interakcja):_

---

### 5.c.06 — Zero w iloczynie

| | |
|---|---|
| Lp. | 31 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ \|a\|; ○ 1; ○ a · b. Scena: bez odczytów na żywo; tablica: Zero w iloczynie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Skalar z wektorem zerowym jest zerem. |

**A — młodzież**

> b × c = 0. Ile wynosi a · (b × c)?

**B — student (TTS v4.0)**

> Podstaw wektor zerowy do iloczynu skalarnego.

**C — student+ (tom)**

> Iloczyn mieszany znika. Wskaż wartość.

_Korekta (A / B / C / interakcja):_

---

### 5.i.04 — Trzy na jednej planszy

| | |
|---|---|
| Lp. | 32 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: równoległobok; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wspólna płaszczyzna znaczy brak wysokości. |
| Wzór na tablicy | — |
| Po błędzie | Wektor wystający z planszy daje niezerową objętość. |

**A — młodzież**

> Wskaż trzecią strzałkę, z którą pudełko robi się płaskie.

**B — student (TTS v4.0)**

> Wskaż c współpłaszczyznowe z a i b.

**C — student+ (tom)**

> Wskaż c, dla którego [a, b, c] = 0.

_Korekta (A / B / C / interakcja):_

---

### 5.c.07 — Współpłaszczyznowość

| | |
|---|---|
| Lp. | 33 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ a · (b × c) = 0; ○ a · b = 1; ○ \|a × b\| = 1; ○ a + b + c = 0. Scena: równoległościan; bez odczytów na żywo; tablica: Współpłaszczyznowość |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Objętość zero oznacza brak wysokości. |

**A — młodzież**

> Który warunek mówi, że trzy strzałki leżą w jednej płaszczyźnie?

**B — student (TTS v4.0)**

> Warunek współpłaszczyznowości a, b, c.

**C — student+ (tom)**

> [a, b, c] = 0. Wskaż zapis.

_Korekta (A / B / C / interakcja):_

---

### 5.c.08 — Jednostkowe osie

| | |
|---|---|
| Lp. | 34 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 0; ○ −1; ○ 3. Scena: równoległościan; reguła prawej dłoni; bez odczytów na żywo; tablica: Jednostkowe osie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wersory osi w kolejności prawej dłoni dają jeden. |

**A — młodzież**

> Oblicz i · (j × k).

**B — student (TTS v4.0)**

> Baza prawoskrętna. Wskaż [i, j, k].

**C — student+ (tom)**

> j × k = i, potem i · i = 1. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 5.i.05 — Przeciwny kciuk

| | |
|---|---|
| Lp. | 35 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Cel w GUI | — |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Minus k wskazuje w ujemną stronę osi Z. |
| Wzór na tablicy | — |
| Po błędzie | Szukamy zwrotu przeciwnego do osi Z. |

**A — młodzież**

> i oraz k są już na miejscu. Wskaż strzałkę w dół, przeciwną do prawej ręki.

**B — student (TTS v4.0)**

> Wskaż −k. Przy kolejności i, k, j objętość zmienia znak.

**C — student+ (tom)**

> Wskaż wektor (0, 0, −1).

_Korekta (A / B / C / interakcja):_

---

### 5.c.09 — Odwrotna ręka

| | |
|---|---|
| Lp. | 36 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ −1; ○ 1; ○ 0; ○ k. Scena: równoległościan; bez odczytów na żywo; tablica: Odwrotna ręka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Lewa kolejność daje minus jeden. |

**A — młodzież**

> Ile wynosi i · (k × j)?

**B — student (TTS v4.0)**

> Zamień j z k względem poprzedniego zadania.

**C — student+ (tom)**

> Jedna zamiana zmienia znak. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 5.c.10 — Liczba

| | |
|---|---|
| Lp. | 37 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ liczba; ○ strzałka; ○ ramka; ○ punkt. Scena: równoległościan; bez odczytów na żywo; tablica: Liczba |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na końcu stoi iloczyn skalarny, więc zostaje liczba. |

**A — młodzież**

> Jakiego typu wielkością jest iloczyn mieszany trzech strzałek?

**B — student (TTS v4.0)**

> a · (b × c) jest skalarem. Wskaż typ.

**C — student+ (tom)**

> Wynik to liczba ze znakiem, objętość ze zwrotem. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

### 5.i.06 — Podwój krawędź

| | |
|---|---|
| Lp. | 38 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Cel w GUI | — |
| Interakcja | przeciągnij do świecącego pierścienia (a → grot). Scena: równoległościan; bez odczytów na żywo; a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Pierścień jest na osi X w punkcie 4. |
| Wzór na tablicy | — |
| Po błędzie | Nowa krawędź kończy się w (4, 0, 0). |

**A — młodzież**

> Złap grot złotej krawędzi i dociągnij go do pierścienia. Krawędź ma być dwa razy dłuższa.

**B — student (TTS v4.0)**

> Przeciągnij grot a = (2, 0, 0) do (4, 0, 0).

**C — student+ (tom)**

> Ustaw 2a. Objętość pudełka podwoi się.

_Korekta (A / B / C / interakcja):_

---

### 5.c.11 — Wysokość

| | |
|---|---|
| Lp. | 39 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 8; ○ 6; ○ 2; ○ 16. Scena: równoległościan; bez odczytów na żywo; tablica: Wysokość |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Objętość to pole podstawy razy wysokość. |

**A — młodzież**

> Pole podstawy wynosi 4, wysokość pudełka 2, kąt między wysokością a podstawą jest prosty. Jaka jest objętość?

**B — student (TTS v4.0)**

> |[a, b, c]| = pole podstawy razy wysokość. Wskaż objętość.

**C — student+ (tom)**

> 4 · 2 = 8. Wskaż |a · (b × c)|.

_Korekta (A / B / C / interakcja):_

---

### 5.c.12 — Podwojenie krawędzi

| | |
|---|---|
| Lp. | 40 / 40 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Cel w GUI | — |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 5; ○ 9. Scena: bez odczytów na żywo; tablica: Podwojenie krawędzi |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna krawędź dwa razy dłuższa podwaja objętość. |

**A — młodzież**

> [a, b, c] = 3. Ile wynosi [2a, b, c]?

**B — student (TTS v4.0)**

> Skalar wolno wyjąć z iloczynu mieszanego.

**C — student+ (tom)**

> 2 · 3 = 6. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---
