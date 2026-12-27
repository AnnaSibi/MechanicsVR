# Lekcje — trzy ścieżki narracji i tabela interakcji

Dokument do korekty ze studentami. Każdy krok ma **tę samą scenę i ten sam gest**, inne słowa na ścieżkach A / B / C.

- **A — młodzież:** plansza, strzałka, klocek, ramka, pudełko; bez wzorów i żargonu tomu.
- **B — student:** TTS ze scenariusza v4.0 słowo w słowo. W module 3: „tabela dziewięciu iloczynów”, **bez słowa „tensor”**. Nigdy „odwrotny” — tylko **przeciwny**.
- **C — student+:** język tomu (wersory, a⊗b i ślad, biwektor a∧b, Sarrus, iloczyn mieszany).

Kolumny **A≠B** / **B≠C** w tabeli spisu mówią, czy teksty naprawdę się różnią. Pole *Korekta* pod kartą zostaw puste albo wpisz poprawkę.

Źródło: `docs/lekcje/*-teoria.yaml`. Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: moduł 1 — Maria Bogusz, Nina Sitnik; moduł 2 — Maria Bogusz, Ważny Wiktor, Nina Sitnik; moduł 3 — Maria Bogusz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz, Końka Tomasz, Dudek Tomasz, Uziembło Kacper; moduł 4 — Maria Bogusz, Uziembło Kacper, Końka Tomasz, Dudek Tomasz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz; moduł 5 — Maria Bogusz, Ważny Wiktor, Valellis Mateusz, Uziembło Kacper; pozostałe moduły — puste..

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

## Lekcja 1 — Wektor w 2D

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Nina Sitnik

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `1.1.02` | 1.1 Układ R² | Dotknij początku układu | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | tak |
| `1.1.03` | 1.1 Układ R² | Początek O | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `1.1.04` | 1.1 Układ R² | Oś X | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.05` | 1.1 Układ R² | Dotknij osi X | goal | `touch` | dotknij wskazany obiekt (id: axis-x) | — | tak |
| `1.1.06` | 1.1 Układ R² | Podziałka osi X | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `1.1.07` | 1.1 Układ R² | Oś Y | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.08` | 1.1 Układ R² | Dotknij osi Y | goal | `touch` | dotknij wskazany obiekt (id: axis-y) | — | tak |
| `1.1.09` | 1.1 Układ R² | Współrzędne punktu | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.1.10` | 1.1 Układ R² | Wybierz punkt x = 2 | goal | `touch-any` | wybierz właściwy punkt (id: p1 \| p2) | tak | tak |
| `1.1.11` | 1.1 Układ R² | Wskaż punkt (−2, −1) | goal | `touch` | dotknij wskazany obiekt (id: p5) | tak | tak |
| `1.1.12` | 1.1 Układ R² | Koniec 1.1 | explore | `continue` | przeczytaj i idź dalej | — | tak |
| `1.2.02` | 1.2 Definicja wektora | Zlokalizuj punkt (2, 3) | goal | `touch` | dotknij wskazany obiekt (id: p1) | tak | — |
| `1.2.04` | 1.2 Definicja wektora | Wektor zaczepiony | goal | `touch` | dotknij wskazany obiekt (id: hooked) | tak | tak |
| `1.2.05` | 1.2 Definicja wektora | Składowa Y | goal | `touch` | dotknij wskazany obiekt (id: comp-y) | tak | tak |
| `1.2.06` | 1.2 Definicja wektora | Składowa X | goal | `touch` | dotknij wskazany obiekt (id: comp-x) | tak | — |
| `1.2.07` | 1.2 Definicja wektora | Moduł wektora | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `1.2.08` | 1.2 Definicja wektora | Wektor ślizgowy | goal | `snap` | przeciągnij do świecącego pierścienia (sliding → slide-zone). Scena: a(ℓ): ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `1.2.09` | 1.2 Definicja wektora | Wektor swobodny | goal | `snap` | przeciągnij do świecącego pierścienia (free → free-zone). Scena: a: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.2.10` | 1.2 Definicja wektora | Koniec 1.2 | explore | `continue` | przeczytaj i idź dalej. Scena: a(ℓ): ślizg wzdłuż linii działania; a: przenieś całą strzałkę | tak | tak |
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
| `1.e.02` | Ćwiczenia | Para współrzędnych | goal | `quiz` | wybierz odpowiedź: ✓ (3, 1); ○ (1, 3); ○ (−3, 1); ○ (3, −1). Scena: bez odczytów na żywo | tak | tak |
| `1.e.03` | Ćwiczenia | Składowe | goal | `quiz` | wybierz odpowiedź: ✓ (3, 4); ○ (5, 8); ○ (4, 6); ○ (1, 2). Scena: bez odczytów na żywo | tak | tak |
| `1.e.04` | Ćwiczenia | Wektor (2, 1) | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `1.e.05` | Ćwiczenia | Kąt prosty | goal | `quiz` | wybierz odpowiedź: ✓ (0, 2); ○ (3, 1); ○ (1, 0); ○ (−2, 1). Scena: bez odczytów na żywo | tak | tak |
| `1.e.06` | Ćwiczenia | Długość | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 7; ○ 12; ○ 1. Scena: bez odczytów na żywo | tak | tak |
| `1.e.07` | Ćwiczenia | Złóż sumę | goal | `snap` | przeciągnij do świecącego pierścienia (b → ogon-b). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `1.e.08` | Ćwiczenia | Suma | goal | `quiz` | wybierz odpowiedź: ✓ (1, 2); ○ (1, 0); ○ (0, 2); ○ (2, 1). Scena: bez odczytów na żywo | tak | tak |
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

### 1.1.02 — Dotknij początku układu

| | |
|---|---|
| Lp. | 1 / 50 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zacznij od tego punktu. To O — punkt, od którego mierzymy wszystko na planszy. Dotknij go.

**B — student (TTS v4.0)**

> Witaj na wirtualnej lekcji algebry wektorowej. Na wstępie zagłębimy się w tajemnice dwuwymiarowego układu współrzędnych, oznaczanego jako R². Dotknij złotej sfery w środku układu współrzędnych.

**C — student+ (tom)**

> Witaj w wirtualnym laboratorium. Ten punkt to początek układu współrzędnych, oznaczany literą O (origin). Dotknij go, aby wyruszyć ku R².

_Korekta (A / B / C / interakcja):_

---

### 1.1.03 — Początek O

| | |
|---|---|
| Lp. | 2 / 50 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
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
| Lp. | 3 / 50 |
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
| Lp. | 4 / 50 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: axis-x) |
| A ≠ B | nie |
| B ≠ C | tak |
| Hint | — |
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
| Lp. | 5 / 50 |
| Sekcja | 1.1 Układ R² |
| Tryb | explore |
| Cel (silnik) | `continue` |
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
| Lp. | 6 / 50 |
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

> Oś Y stoi pionowo, prostopadle do osi X. Razem tworzą kratkę planszy.

**B — student (TTS v4.0)**

> Oś igrek jest prostopadła do osi iks. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych, układ kartezjański.

**C — student+ (tom)**

> Oś Y jest prostopadła do osi X. Razem tworzą dwuwymiarowy prostokątny układ współrzędnych — układ kartezjański.

_Korekta (A / B / C / interakcja):_

---

### 1.1.08 — Dotknij osi Y

| | |
|---|---|
| Lp. | 7 / 50 |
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
| Lp. | 8 / 50 |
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
| Lp. | 9 / 50 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch-any` |
| Interakcja | wybierz właściwy punkt (id: p1 \| p2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | x = 2 |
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
| Lp. | 10 / 50 |
| Sekcja | 1.1 Układ R² |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p5) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | x = -2; y = -1 |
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
| Lp. | 11 / 50 |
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

### 1.2.02 — Zlokalizuj punkt (2, 3)

| | |
|---|---|
| Lp. | 12 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p1) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | (2,3) |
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
| Lp. | 13 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: hooked) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | B = (2, 3) / O = (0, 0) / a = B − O = (2, 3) - (0, 0) = (2, 3) |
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
| Lp. | 14 / 50 |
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

> Krok dzieli się na składowe: aₓ = 2 w prawo i aᵧ = 3 w górę. Zgadzają się ze współrzędnymi końca B, bo start jest w O. Dotknij pionowej składowej aᵧ.

**B — student (TTS v4.0)**

> Składowe a iks i a igrek to koniec minus początek, tu dwa i trzy. Współrzędne punktu B są takie same tylko dlatego, że początek leży w O. Dotknij pionowej składowej a igrek.

**C — student+ (tom)**

> Składowe to przesunięcia wzdłuż osi: aₓ = 2, aᵧ = 3. Równają się współrzędnym końca, ponieważ początek wektora leży w O. Dotknij składowej aᵧ.

_Korekta (A / B / C / interakcja):_

---

### 1.2.06 — Składowa X

| | |
|---|---|
| Lp. | 15 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: comp-x) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | a = (aₓ, aᵧ) = (2, 3) |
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
| Lp. | 16 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (aₓ, aᵧ) = (2, 3) / \|a\| = √(aₓ² + aᵧ²) = √(4 + 9) = √13 / Q = (3, 2) / P = (1, -1) / v = Q − P = (3, 2) - (1, -1) = (2, 3) / \|a\| = \|v\| |
| Po błędzie | — |

**A — młodzież**

> Długość liczymy ze składowych. Złota ma aₓ = 2 i aᵧ = 3. Błękitna ma te same składowe, więc tę samą długość, ale startuje w P i jej koniec Q = (3, 2) to inne miejsce.

**B — student (TTS v4.0)**

> Długość liczymy ze składowych. Długość wektora a to pierwiastek z sumy: a iks do kwadratu plus a igrek do kwadratu. Złota strzałka startuje w O, więc jej składowe są równe współrzędnym końca B. Błękitna ma te same składowe, dwa i trzy, więc długość wektora v równa się długości wektora a, a współrzędne jej końca Q to trzy, dwa.

**C — student+ (tom)**

> Moduł zależy tylko od składowych. Równość składowych i współrzędnych końca zachodzi dla strzałki z O: a = B − O. Dla v = Q − P składowe to (2, 3), więc |v| = |a| = √13, a punkt Q leży w (3, 2).

_Korekta (A / B / C / interakcja):_

---

### 1.2.08 — Wektor ślizgowy

| | |
|---|---|
| Lp. | 17 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (sliding → slide-zone). Scena: a(ℓ): ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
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
| Lp. | 18 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (free → free-zone). Scena: a: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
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
| Lp. | 19 / 50 |
| Sekcja | 1.2 Definicja wektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: a(ℓ): ślizg wzdłuż linii działania; a: przenieś całą strzałkę |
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
| Lp. | 20 / 50 |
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
| Lp. | 21 / 50 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-plus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | λa = (λ aₓ, λ aᵧ) |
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
| Lp. | 22 / 50 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-minus). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | λa = (λ aₓ, λ aᵧ) |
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
| Lp. | 23 / 50 |
| Sekcja | 1.3 Skalowanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (scaled-a → tip-reverse). Scena: suwak λ; −a: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (-1)a = (- aₓ, - aᵧ) |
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
| Lp. | 24 / 50 |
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

> W tym rozdziale nauczyliśmy się skalowania wektora. Dalej czeka nas dodawanie i odejmowanie wektorów.

**C — student+ (tom)**

> W tym rozdziale nauczyliśmy się skalowania dwuwymiarowego wektora. Dalej: dodawanie i odejmowanie.

_Korekta (A / B / C / interakcja):_

---

### 1.4.01 — Wprowadzenie

| | |
|---|---|
| Lp. | 25 / 50 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2, 1) / b = (1, 2) |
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
| Lp. | 26 / 50 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (b → b-right). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (aₓ + bₓ, aᵧ + bᵧ) |
| Po błędzie | — |

**A — młodzież**

> Dołóż drugi krok na koniec pierwszego. Razem dają jeden duży krok — sumę. Przeciągnij b na koniec a.

**B — student (TTS v4.0)**

> Dodając wektory, sumujemy osobno ich poziome i pionowe składowe. Chwyć wektor b i przeciągnij go, żeby stworzyć trójkąt z drugim wektorem. Sumę wektorów liczymy, dodając osobno składowe wzdłuż osi iks i osi igrek. Graficznie widać to w metodzie trójkąta: początek wektora b zaczepiamy na końcu wektora a.

**C — student+ (tom)**

> Rachunkowo dodawanie polega na dodaniu odpowiednich składowych, a graficznie korzystamy z metody trójkąta. Chwyć wektor b i przeciągnij go na koniec wektora a.

_Korekta (A / B / C / interakcja):_

---

### 1.4.02b — Wynik a + b

| | |
|---|---|
| Lp. | 27 / 50 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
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
| Lp. | 28 / 50 |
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
| Lp. | 29 / 50 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | O = (0, 0) |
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
| Lp. | 30 / 50 |
| Sekcja | 1.4 Dodawanie |
| Tryb | goal |
| Cel (silnik) | `snap` |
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
| Lp. | 31 / 50 |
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

> Zlokalizuj i dotknij wektor będący różnicą wektorów a i b.

**C — student+ (tom)**

> Zlokalizuj i dotknij wektora będącego różnicą a i b.

_Korekta (A / B / C / interakcja):_

---

### 1.4.07 — Koniec Modułu 1

| | |
|---|---|
| Lp. | 32 / 50 |
| Sekcja | 1.4 Dodawanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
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
| Lp. | 33 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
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
| Lp. | 34 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (3, 1); ○ (1, 3); ○ (−3, 1); ○ (3, −1). Scena: bez odczytów na żywo |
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
| Lp. | 35 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (3, 4); ○ (5, 8); ○ (4, 6); ○ (1, 2). Scena: bez odczytów na żywo |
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
| Lp. | 36 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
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
| Lp. | 37 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (0, 2); ○ (3, 1); ○ (1, 0); ○ (−2, 1). Scena: bez odczytów na żywo |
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
| Lp. | 38 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 7; ○ 12; ○ 1. Scena: bez odczytów na żywo |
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
| Lp. | 39 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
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
| Lp. | 40 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (1, 2); ○ (1, 0); ○ (0, 2); ○ (2, 1). Scena: bez odczytów na żywo |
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
| Lp. | 41 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 42 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → ogon-neg). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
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
| Lp. | 43 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 44 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 45 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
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
| Lp. | 46 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 47 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 48 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `snap` |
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
| Lp. | 49 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 50 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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

## Lekcja 2 — Wektor w 3D

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Ważny Wiktor, Nina Sitnik

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `2.1.01` | 2.1 Układ R³ | Z R² do R³ | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | — |
| `2.1.02` | 2.1 Układ R³ | Powstanie osi Z | goal | `touch` | dotknij wskazany obiekt (id: hand). Scena: reguła prawej dłoni | tak | tak |
| `2.1.03` | 2.1 Układ R³ | Rozpoznanie osi Z | goal | `touch` | dotknij wskazany obiekt (id: axis-z) | tak | tak |
| `2.1.04` | 2.1 Układ R³ | Współrzędne punktu P | explore | `continue` | przeczytaj i idź dalej | tak | — |
| `2.1.05` | 2.1 Układ R³ | Wskaż punkt P | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `2.1.06` | 2.1 Układ R³ | Ujemna współrzędna Z | goal | `touch` | dotknij wskazany obiekt (id: Q) | tak | tak |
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
| `2.3.06` | 2.3 Działania | Wynik dodawania | explore | `continue` | przeczytaj i idź dalej. Scena: równoległobok; bez odczytów na żywo | tak | tak |
| `2.3.07` | 2.3 Działania | Odejmowanie — wykonanie | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → negb-on-a). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.3.08` | 2.3 Działania | Wynik odejmowania | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.01` | 2.4 Wersory osi | Czym jest wersor osi | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.02` | 2.4 Wersory osi | Wersor i | goal | `touch` | dotknij wskazany obiekt (id: i) | tak | tak |
| `2.4.03` | 2.4 Wersory osi | Wersor j | goal | `touch` | dotknij wskazany obiekt (id: j) | tak | tak |
| `2.4.04` | 2.4 Wersory osi | Wersor k | goal | `touch` | dotknij wskazany obiekt (id: k) | tak | tak |
| `2.4.05` | 2.4 Wersory osi | Punkt jako kombinacja wersorów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.06` | 2.4 Wersory osi | Budowa z klocków-wersorów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.4.07` | 2.4 Wersory osi | Rozkład na wersory | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.01` | 2.5 Suma w R³ | Dodawanie współczynników | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.5.02` | 2.5 Suma w R³ | Metoda trójkąta | goal | `snap` | przeciągnij do świecącego pierścienia (b → tri). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.03` | 2.5 Suma w R³ | Wynik a + b | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.5.04` | 2.5 Suma w R³ | Dodanie wektora przeciwnego | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → opp). Scena: −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.05` | 2.5 Suma w R³ | Wektor zerowy jako suma | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `2.5.06` | 2.5 Suma w R³ | Odejmowanie | goal | `snap` | przeciągnij do świecącego pierścienia (neg-b → sub). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `2.5.07` | 2.5 Suma w R³ | Wynik a − b | explore | `continue` | przeczytaj i idź dalej. Scena: bez odczytów na żywo | tak | tak |
| `2.5.08` | 2.5 Suma w R³ | Łączność dodawania | explore | `continue` | przeczytaj i idź dalej. Scena: siatka całkowita; bez odczytów na żywo; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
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
| `2.c.11` | Ćwiczenia | Przeciwny | goal | `quiz` | wybierz odpowiedź: ✓ (−1, 2, −3); ○ (1, 2, 3); ○ (−1, −2, −3); ○ (1, −2, 3); ○ (1, −2, −3); ○ (−1, 2, 3); ○ (−2, 4, −6). Scena: bez odczytów na żywo; tablica: Przeciwny | tak | tak |
| `2.c.12` | Ćwiczenia | Długość kwadratu | goal | `quiz` | wybierz odpowiedź: ✓ √5; ○ 5; ○ 3; ○ √3. Scena: bez odczytów na żywo; tablica: Długość kwadratu | tak | tak |

### Karty kroków (A / B / C)

### 2.1.01 — Z R² do R³

| | |
|---|---|
| Lp. | 1 / 65 |
| Sekcja | 2.1 Układ R³ |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest punkt O. |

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
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: hand). Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To nie jest prawa dłoń. |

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
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: Q) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Q = (−1, 2, −2) |
| Po błędzie | To nie jest punkt Q. |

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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> W pokoju każdy punkt ma trzy liczby. Plus Z sterczy w tę stronę, którą wskazuje układ prawoskrętny.

**B — student (TTS v4.0)**

> W R³ każdy punkt jest opisany uporządkowaną trójką (x, y, z). Standardem w matematyce i fizyce jest układ prawoskrętny.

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
| Interakcja | przeciągnij do świecącego pierścienia (full → full-zone). Scena: obiekt: chwyć koniec: przesunięcie równoległe; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Biały grot ma trafić w środek okręgu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Chwyć biały grot i wprowadź go w środek świecącego okręgu. Cała strzałka jedzie razem z grotem.

**B — student (TTS v4.0)**

> Wektor można przesunąć w całości, bez obrotu. Chwyć biały grot i nakieruj go na oznaczony okrąg.

**C — student+ (tom)**

> Przesunięcie nie zmienia długości ani kierunku strzałki. Chwyć grot i wprowadź go w środek okręgu.

_Korekta (A / B / C / interakcja):_

---

### 2.2.02 — Ustalenie kierunku

| | |
|---|---|
| Lp. | 11 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `components` |
| Interakcja | ustaw składowe wektora (free → (1, 1, 1)). Scena: v: chwyć środek: obrót |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Złap biały punkt na środku strzałki i obróć ją, aż wskaże to samo co jasny wzór.

**B — student (TTS v4.0)**

> Wektor z poprzedniego kroku obracasz, łapiąc za środkowy punkt. Długość i punkt zaczepienia wektora pozostają niezmienne, a modyfikujemy tylko kierunek i zwrot wektora. Ustaw wektor zgodnie z jasnym wzorem.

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
| Interakcja | dotknij wskazany obiekt (id: bivector-free) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|v\| = 3 |
| Po błędzie | — |

**A — młodzież**

> Kartka stoi w poprzek tej jednej strzałki. Jej pole jest równe długości |v|. To jeszcze nie jest iloczyn dwóch wektorów. Dotknij kartki.

**B — student (TTS v4.0)**

> Kierunek, zwrot i długość są ustalone. Został wektor swobodny: wolno go przenieść równolegle, zostają 3 przesunięcia w przestrzeni. Kartka to dualna zorientowana płaszczyzna, prostopadła do v. Jej miarę rysujemy jako liczbę |v|. To nie jest iloczyn wektorowy oznaczany wzorem |a×b|. Dotknij kartki.

**C — student+ (tom)**

> Wektor swobodny ma ustalone długość, kierunek i zwrot. Płaszczyzna przy nim jest prostopadła do tego jednego wektora, a jej miara wynosi |v|. Nie jest to |a×b|, czyli pole równoległoboku dwóch wektorów. Dotknij tej płaszczyzny.

_Korekta (A / B / C / interakcja):_

---

### 2.2.04 — Przenoszenie wektora swobodnego

| | |
|---|---|
| Lp. | 13 / 65 |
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

> Przenieś wektor swobodny równolegle do zaznaczonego miejsca. Razem z nim podróżuje dualna płaszczyzna zwana biwektorem. Orientacja wektora i biwektora pozostają stałe w wyniku przemieszczenia. Te trzy niezależne ruchy to 3 translacyjne stopnie swobody.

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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | B = (0, 2, 2),  v = B − A = (1, 2, 2) |
| Po błędzie | — |

**A — młodzież**

> Składowe v = (1, 2, 2) to koniec minus początek. Punkt B jest w (0, 2, 2). Start nie leży w O, więc to dwie różne trójki.

**B — student (TTS v4.0)**

> Składowe wektora liczymy jako różnicę współrzędnych punktu początku i końca wektora. Dla A = (−1, 0, 0) i B = (0, 2, 2) wyliczymy v = B − A = (1, 2, 2). Te składowe opisują krok, a współrzędne punktu B opisują punkt zaczepienia trzonu wektora. Wartości B i v są równe tylko wtedy, gdy początek wektora A leży w początku układu współrzędnych.

**C — student+ (tom)**

> Składowe vₓ, vᵧ i v_z to koniec minus początek. Dla A = (−1, 0, 0) i B = (0, 2, 2) wychodzi v = (1, 2, 2), a punkt B zostaje w (0, 2, 2). Obie trójki pokrywają się wyłącznie wtedy, gdy początek wektora leży w O.

_Korekta (A / B / C / interakcja):_

---

### 2.2.06 — Trzy składowe

| | |
|---|---|
| Lp. | 15 / 65 |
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
| Lp. | 16 / 65 |
| Sekcja | 2.2 Typy wektorów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: v). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ten wektor ma inną długość. Szukaj \|v\| = 3. |

**A — młodzież**

> Jedna ze strzałek ma długość 3. Dotknij właśnie jej.

**B — student (TTS v4.0)**

> Długość wektora liczymy z twierdzenia Pitagorasa pierwiastkując sumę kwadratów poszczególnych współrzędnych wektora. Zlokalizuj wektor, którego długość wynosi 3.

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
| Interakcja | dotknij wskazany obiekt (id: line-free). Scena: v: koniec przesuwa, środek obraca |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Koniec przesuwa, środek obraca. Zakończenie: dotknij różowej prostej. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Biały koniec przesuwa strzałkę równolegle. Biały środek ją obraca. Żeby iść dalej, dotknij różowej prostej.

**B — student (TTS v4.0)**

> Linia działania wektora to prosta wyznaczona przez kierunek wektora. Dotykając końca wektora możemy go przesuwać równolegle. Manipulując środkiem wektora możemy go obracać. Krok kończy dotknięcie tej prostej - linii działania wektora.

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
| Interakcja | przeciągnij do świecącego pierścienia (sliding → slide-3d). Scena: a(ℓ): przenieś całą strzałkę; strefa przyciągania (9) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przesuwaj strzałkę równolegle, aż różowa prosta wpadnie w początek układu. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Przesuń strzałkę równolegle, aż różowa prosta przejdzie przez środek. Od tej chwili wolno jej jechać tylko po tej prostej.

**B — student (TTS v4.0)**

> Wektor przesuwny, inaczej ślizgowy możemy swobodnie przesuwać wzdłuż linii działania. Teraz wybierasz położenie prostej, której kierunek jest już ustalony. Przesuń wektor równolegle, aż linia działania przejdzie przez początek układu O. Potem wektor ślizgowy ma jeden stopień swobody, ruch wzdłuż tej prostej.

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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = B − O = (1, 2, 2) |
| Po błędzie | — |

**A — młodzież**

> Start w O. Składowe v i współrzędne punktu B to ta sama trójka (1, 2, 2), bo początek ma same zera.

**B — student (TTS v4.0)**

> Przyjmijmy dla wygody umowę, wektor zaczepiony często startuje w O. Wtedy v = B − O, więc składowe x, y i z wektora równają się współrzędnym punktu B.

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
| Interakcja | przeczytaj i idź dalej. Scena: a(ℓ): ślizg wzdłuż linii działania; a: przenieś całą strzałkę |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> a(p) zostaje przy punkcie, a(ℓ) jedzie po prostej, a przenosisz równolegle. Tu długość wszystkich trzech jest ta sama. Różni się tylko to, co wolno z nimi zrobić.

**B — student (TTS v4.0)**

> Rodzaje wektorów różnią się więzami. Wektor swobodny a ma ustaloną długość, kierunek i zwrot; wolno go przenieść równolegle i nie ma jednej stałej prostej działania. Dualny do niego biwektor wizualizujemy jako prostopadłą płaszczyznę. Wektor ślizgowy a(ℓ) przesuwa się tylko wzdłuż ustalonej prostej. Wektor zaczepiony a(p) ma ustalony punkt zaczepienia. Składowe wektora równają się współrzędnym końca tylko wtedy, gdy początek leży w O. Na tej scenie składowe wszystkich trzech wektorów są takie same i równe (1, 2, 2).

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
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2,1,1),  b = (−1,2,1) |
| Po błędzie | — |

**A — młodzież**

> Teraz dołożymy drugą strzałkę na koniec pierwszej.

**B — student (TTS v4.0)**

> Znając te podstawy, nauczymy się dodawania i odejmowania wektorów.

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
| Interakcja | przeciągnij do świecącego pierścienia (b → b-on-a). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dołóż b na koniec a. Na osi X, Y i Z dodajesz liczby osobno. Kolejność nie zmienia sumy. Przesuń początek b na koniec a.

**B — student (TTS v4.0)**

> Przy dodawaniu wektorów sumujemy osobno poszczególne składowe osi. Wynik sumy nie zależy od kolejności dodawania. W wizualizacji metody trójkąta początek wektora b odkładamy na końcu wektora a. Przesuń początek b na koniec a.

**C — student+ (tom)**

> Wektory a = (2, 1, 1) i b = (−1, 2, 1) dodajemy, licząc każdą oś z osobna. W metodzie trójkąta początek b wędruje na koniec a. Przesuń początek b.

_Korekta (A / B / C / interakcja):_

---

### 2.3.06 — Wynik dodawania

| | |
|---|---|
| Lp. | 24 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: równoległobok; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = b + a = (1, 3, 2) |
| Po błędzie | — |

**A — młodzież**

> Dwie drogi, jeden przekątny krok. Złota i niebieska idą na dwa sposoby, a zielona suma jest ta sama. a+b = b+a.

**B — student (TTS v4.0)**

> Równoległobok pokazuje obie kolejności. Jedna droga to a, potem b. Druga to b, potem a. Przekątna a+b = (1, 3, 2) jest wspólna, więc dodawanie jest przemienne.

**C — student+ (tom)**

> Na równoległoboku widać a+b i b+a. Obie łamane zaczynają się w O i kończą w tym samym punkcie (1, 3, 2). Dodawanie wektorów jest przemienne.

_Korekta (A / B / C / interakcja):_

---

### 2.3.07 — Odejmowanie — wykonanie

| | |
|---|---|
| Lp. | 25 / 65 |
| Sekcja | 2.3 Działania |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → negb-on-a). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Odwróć b i dołóż. Wynik: (3, −1, 0). Zamiana kolejności odwraca wynik. Przesuń −b na koniec a.

**B — student (TTS v4.0)**

> Różnica to suma z wektorem przeciwnym: a − b = a + (−b). Cyjanowa strzałka to b, czerwona to −b. Przesuń −b na koniec a.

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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|a−b\| = \|b−a\| |
| Po błędzie | — |

**A — młodzież**

> Zielona i pomarańczowa strzałka są tak samo długie i leżą na jednej prostej. Groty wskazują w przeciwne strony. Odejmowanie nie jest przemienne.

**B — student (TTS v4.0)**

> Odejmowanie nie jest przemienne. Wektory a−b i b−a mają taką samą długość (|a−b| = |b−a|), ten sam kierunek, ale przeciwny zwrot. Na scenie widać to wprost: jeden wektor jest odbiciem drugiego.

**C — student+ (tom)**

> a−b = (3, −1, 0), a b−a = (−3, 1, 0). Długości są równe, kierunek jest wspólny, zwrot jest przeciwny. Dlatego odejmowanie nie jest przemienne.

_Korekta (A / B / C / interakcja):_

---

### 2.4.01 — Czym jest wersor osi

| | |
|---|---|
| Lp. | 27 / 65 |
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
| Lp. | 28 / 65 |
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

### 2.4.05 — Punkt jako kombinacja wersorów

| | |
|---|---|
| Lp. | 31 / 65 |
| Sekcja | 2.4 Wersory osi |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | P = (2, 1, 3) = 2i + j + 3k |
| Po błędzie | — |

**A — młodzież**

> Każdy punkt to trzy liczby przy wersorach. Tu P = (2, 1, 3) = 2i + j + 3k. Schodki prowadzą z O do P.

**B — student (TTS v4.0)**

> Położenie dowolnego punktu w przestrzeni zapisujemy jako kombinację liniową wersorów. Dla P = (2, 1, 3) jest P = 2î + ĵ + 3k̂.

**C — student+ (tom)**

> Wektor wodzący OP punktu P = (2, 1, 3) to kombinacja liniowa OP = 2i + j + 3k. Te same liczby opisują miejsce punktu i skład wersorów od O do P.

_Korekta (A / B / C / interakcja):_

---

### 2.4.06 — Budowa z klocków-wersorów

| | |
|---|---|
| Lp. | 32 / 65 |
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

> Złóż z klocków a = (2, 1, 3): dwa czerwone, jeden zielony, trzy niebieskie.

**B — student (TTS v4.0)**

> Wektor a = (2, 1, 3) przedstawiamy jako sumę wersorów 2î, ĵ oraz 3k̂.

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
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2, 1, 1) = 2i + j + k,   b = (−1, 2, 1) = −i + 2j + k |
| Po błędzie | — |

**A — młodzież**

> Schodki wersorów prowadzą do grotów a i b. Czerwone, zielone i niebieskie klocki to i, j, k.

**B — student (TTS v4.0)**

> Wersory układają się w schodki od O do końca a i od O do końca b. a = (2, 1, 1) = 2i + j + k, b = (−1, 2, 1) = −i + 2j + k.

**C — student+ (tom)**

> Każdy wektor to schodki wersorów. Dla a są to 2i, j i k. Dla b są to −i, 2j i k. Te same liczby są składowymi i współczynnikami przy wersorach.

_Korekta (A / B / C / interakcja):_

---

### 2.5.02 — Metoda trójkąta

| | |
|---|---|
| Lp. | 35 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (b → tri). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (2, 1, 1) = 2i + j + k,   b = (−1, 2, 1) = −i + 2j + k |
| Po błędzie | — |

**A — młodzież**

> a = (2, 1, 1) = 2i + j + k. b = (−1, 2, 1) = −i + 2j + k. Animacja dokłada wersory a, potem wersory b. Przesuń początek b na koniec a.

**B — student (TTS v4.0)**

> Animacja przedstawia po kolei wersory a, a potem wersory b, aż powstanie suma wektorów. Przesuń początek wektora b na koniec a.

**C — student+ (tom)**

> Wektor a zapisujemy jako a = (2, 1, 1) albo a = 2i + j + k. Wektor b: b = (−1, 2, 1) albo b = −i + 2j + k. Animacja składa wersory a i wersory b w wektor wynikowy. Przesuń początek b na koniec a.

_Korekta (A / B / C / interakcja):_

---

### 2.5.03 — Wynik a + b

| | |
|---|---|
| Lp. | 36 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a + b = (1, 3, 2) = i + 3j + 2k |
| Po błędzie | — |

**A — młodzież**

> Animacja dokłada wersory a, potem wersory b. a = (2, 1, 1) = 2i + j + k, b = (−1, 2, 1) = −i + 2j + k. Suma a + b = (1, 3, 2) = i + 3j + 2k.

**B — student (TTS v4.0)**

> Najpierw pojawiają się wersory a, potem wersory b, aż powstaje ścieżka prowadząca do końca wektora a + b.

**C — student+ (tom)**

> Animacja składa wersory a = 2i + j + k i wersory b = −i + 2j + k. Wektor a+b = (1, 3, 2) = i + 3j + 2k prowadzi od początku a do końca przesuniętego b.

_Korekta (A / B / C / interakcja):_

---

### 2.5.04 — Dodanie wektora przeciwnego

| | |
|---|---|
| Lp. | 37 / 65 |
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
| Lp. | 38 / 65 |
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
| Interakcja | przeciągnij do świecącego pierścienia (neg-b → sub). Scena: bez odczytów na żywo; −b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Widać a, b i schodki ich wersorów. Żeby odjąć, przenieś −b na koniec a.

**B — student (TTS v4.0)**

> Odejmowanie wektorów to a + (−b). Przenieś początek −b na koniec wektora a.

**C — student+ (tom)**

> a = (2, 1, 1) = 2i + j + k, b = (−1, 2, 1) = −i + 2j + k. Na scenie są oba wektory i ich wersory. Przesuń początek −b na koniec a.

_Korekta (A / B / C / interakcja):_

---

### 2.5.07 — Wynik a − b

| | |
|---|---|
| Lp. | 40 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 2i − (−i) = 3i / j − 2j = −j / k − k = 0 / a − b = (3, −1, 0) = 3i − j |
| Po błędzie | — |

**A — młodzież**

> Na każdej osi połóż wersory a obok wersorów b, potem zostaw różnicę. Na X zostają trzy czerwone, na Y jeden zielony wstecz, na Z oba klocki znikają.

**B — student (TTS v4.0)**

> Odejmując wektory odejmujemy współczynniki przy tych samych wersorach. Złota strzałka pokazuje wynik działania: a−b.

**C — student+ (tom)**

> Animacja zestawia wersory a i b na jednej osi, odejmuje je i przechodzi do następnej. a = (2, 1, 1) = 2i + j + k, b = (−1, 2, 1) = −i + 2j + k, a−b = (3, −1, 0) = 3i − j.

_Korekta (A / B / C / interakcja):_

---

### 2.5.08 — Łączność dodawania

| | |
|---|---|
| Lp. | 41 / 65 |
| Sekcja | 2.5 Suma w R³ |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: siatka całkowita; bez odczytów na żywo; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a+b+c = a+c+b = b+a+c = b+c+a = c+a+b = c+b+a |
| Po błędzie | — |

**A — młodzież**

> Złoty odcinek to a, błękitny to b, zielony to c. Sześć dróg wychodzi z O i schodzi się w jednym punkcie. Kolejność nie zmienia sumy.

**B — student (TTS v4.0)**

> Dodawanie wektorów jest łączne i nie zależy od kolejności składników.

**C — student+ (tom)**

> Sześć permutacji a, b i c daje ten sam wektor (2, 2, 2). Dodawanie jest łączne i przemienne, dlatego nawiasy i kolejność nie zmieniają sumy.

_Korekta (A / B / C / interakcja):_

---

### 2.6.01 — Wersor dowolnego wektora

| | |
|---|---|
| Lp. | 42 / 65 |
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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | â = (1/3)i + (2/3)j + (2/3)k |
| Po błędzie | — |

**A — młodzież**

> Zostają składowe (1/3, 2/3, 2/3). Ta sama prosta, ta sama strona, długość 1.

**B — student (TTS v4.0)**

> Otrzymujemy wektor jednostkowy â = a/|a| = (1/3, 2/3, 2/3) = (1/3)i + (2/3)j + (2/3)k, który ma ten sam kierunek i zwrot co wektor a, ale długość równą 1.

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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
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
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Umiesz już chodzić po pokoju, składać klocki i skracać strzałkę do 1. Dalej: ile dwie strzałki idą w tę samą stronę.

**B — student (TTS v4.0)**

> Brawo, potrafisz już opisywać punkty i wektory w R³, rozróżniać typy, składać wersory i normalizować. Są to fundamenty pod iloczyn skalarny, wektorowy i mieszany.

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
| Interakcja | przeciągnij do świecącego pierścienia (b → ogon-b). Scena: bez odczytów na żywo; b: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Początek niebieskiej strzałki ma stanąć na grocie złotej. |
| Wzór na tablicy | — |
| Po błędzie | Początek b ma stanąć w (1, 0, 0). |

**A — młodzież**

> Złota strzałka to i = (1, 0, 0). Niebieska to b = (0, 1, 1). Przesuń początek niebieskiej na grot złotej.

**B — student (TTS v4.0)**

> Złóż i = (1, 0, 0) oraz b = (0, 1, 1). Przeciągnij początek niebieskiej strzałki na koniec złotej.

**C — student+ (tom)**

> Metoda trójkąta: początek b = (0, 1, 1) stawiasz na końcu i = (1, 0, 0). Suma ma wtedy składowe (1, 1, 1).

_Korekta (A / B / C / interakcja):_

---

### 2.c.05 — Suma w R3

| | |
|---|---|
| Lp. | 55 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (1, 1, 1); ○ (1, 0, 1); ○ (0, 1, 1); ○ (2, 1, 1). Scena: bez odczytów na żywo; tablica: Suma w R3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodaj trzy składowe osobno. |

**A — młodzież**

> Złota strzałka to (1, 0, 0), niebieska to (0, 1, 1). Która trójka jest ich sumą?

**B — student (TTS v4.0)**

> Dodaj składowe złotej (1, 0, 0) i niebieskiej (0, 1, 1). Niebieska to j + k, złota to i.

**C — student+ (tom)**

> Na każdej osi osobno: (1+0, 0+1, 0+1). Wskaż sumę.

_Korekta (A / B / C / interakcja):_

---

### 2.c.06 — Długość wersora

| | |
|---|---|
| Lp. | 56 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Ten sam kierunek, przeciwny zwrot. |
| Wzór na tablicy | — |
| Po błędzie | Zmień znak każdej składowej a. |

**A — młodzież**

> Złota strzałka to a = (1, −2, 3). Wskaż strzałkę o tej samej długości i przeciwnym zwrocie. Żadna nie jest podpisana.

**B — student (TTS v4.0)**

> a = (1, −2, 3) jest złote i bez napisu. Wskaż −a: ta sama długość, przeciwny zwrot.

**C — student+ (tom)**

> Wektor przeciwny zmienia znak każdej składowej. Wskaż (−1, 2, −3). Dłuższa strzałka w tę samą stronę nie jest odpowiedzią.

_Korekta (A / B / C / interakcja):_

---

### 2.c.11 — Przeciwny

| | |
|---|---|
| Lp. | 64 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (−1, 2, −3); ○ (1, 2, 3); ○ (−1, −2, −3); ○ (1, −2, 3); ○ (1, −2, −3); ○ (−1, 2, 3); ○ (−2, 4, −6). Scena: bez odczytów na żywo; tablica: Przeciwny |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zmień znak przy każdej składowej. |

**A — młodzież**

> Złota strzałka ma składowe (1, −2, 3). Która trójka ma przeciwny zwrot i tę samą długość?

**B — student (TTS v4.0)**

> a = (1, −2, 3). Wskaż wektor przeciwny. Napisy a i −a zostały zdjęte, na scenie jest kilka strzałek.

**C — student+ (tom)**

> −a zmienia znak każdej składowej a = (1, −2, 3). Wskaż (−1, 2, −3).

_Korekta (A / B / C / interakcja):_

---

### 2.c.12 — Długość kwadratu

| | |
|---|---|
| Lp. | 65 / 65 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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

## Lekcja 3 — Iloczyn skalarny

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz, Końka Tomasz, Dudek Tomasz, Uziembło Kacper

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `3.1.01` | 3.1 Iloczyn tensorowy | Zgodność na jednej osi | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.1.02` | 3.1 Iloczyn tensorowy | Sprzężenie dwóch osi | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.1.03` | 3.1 Iloczyn tensorowy | Kwadraty na przekątnej | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.1.04` | 3.1 Iloczyn tensorowy | Prostopadłe, kratka żyje | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.1.05` | 3.1 Iloczyn tensorowy | Nowa składowa, nowa kolumna | goal | `product-xx` | uzyskaj aₓbᵧ = 12. Scena: macierz 3×3 na żywo; b: przeciągnij grot (kierunek i długość); strefa przyciągania (1) | tak | tak |
| `3.1.06` | 3.1 Iloczyn tensorowy | Mały przeciek z osi | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.1.07` | 3.1 Iloczyn tensorowy | Aktywność poza przekątną | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.1.08` | 3.1 Iloczyn tensorowy | Reguła wiersza i kolumny | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość) | tak | tak |
| `3.2.01` | 3.2 Mapa intensywności | Norma Frobeniusa, krótkie i razem | goal | `quiz` | wybierz odpowiedź: ○ blisko zera; ✓ rzędu 1; ○ rzędu 5; ○ rzędu 15. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.01b` | 3.2 Mapa intensywności | Norma Frobeniusa, średnie i w poprzek | goal | `quiz` | wybierz odpowiedź: ○ blisko zera; ○ rzędu 1; ✓ rzędu 5; ○ rzędu 15. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.01c` | 3.2 Mapa intensywności | Norma Frobeniusa, długie i skośne | goal | `quiz` | wybierz odpowiedź: ○ blisko zera; ○ rzędu 1; ○ rzędu 5; ✓ rzędu 15. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.02` | 3.2 Mapa intensywności | Normalizacja macierzy | goal | `toggle-normalize` | włącz normalizację tabeli. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.03` | 3.2 Mapa intensywności | Mapa kolorów | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.2.04` | 3.2 Mapa intensywności | Równolegle i prostopadle | goal | `orientation` | ustaw wektory prostopadle (perpendicular, ta i tb). Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) | tak | tak |
| `3.2.05` | 3.2 Mapa intensywności | Podsumowanie mapy | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.01` | 3.3 Ślad = a·b | Co to jest ślad? | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.02` | 3.3 Ślad = a·b | Wskaż przekątną | goal | `touch-all` | dotknij wszystkie wskazane obiekty (cell-00, cell-11, cell-22). Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.03` | 3.3 Ślad = a·b | Obliczenie śladu | goal | `quiz` | wybierz odpowiedź: ○ 6; ○ 9; ✓ 11; ○ 0. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.04` | 3.3 Ślad = a·b | Ślad a pełna macierz | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.3.05` | 3.3 Ślad = a·b | Wzór współrzędnościowy | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `3.4.01` | 3.4 Kąt i rzut | Prostopadłość ze śladu | goal | `dot-zero` | obróć b aż a·b ≈ 0. Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) | tak | tak |
| `3.4.02` | 3.4 Kąt i rzut | Nieskończenie wiele prostopadłych | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `3.4.03` | 3.4 Kąt i rzut | Wektor normalny płaszczyzny | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `3.4.04` | 3.4 Kąt i rzut | Znak iloczynu a rodzaj kąta | goal | `angle` | ustaw kąt ≈ 60° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) | tak | tak |
| `3.4.05` | 3.4 Kąt i rzut | Rzut na kierunek | goal | `angle` | ustaw kąt ≈ 120° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) | tak | tak |
| `3.4.06` | 3.4 Kąt i rzut | Wzór trygonometryczny | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.4.07` | 3.4 Kąt i rzut | Jedna liczba, wiele zastosowań | explore | `continue` | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo | tak | tak |
| `3.i.01` | Ćwiczenia | Kąt prosty | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.01` | Ćwiczenia | Kąt prosty | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 1; ○ \|a\|\|b\|; ○ −1. Scena: bez odczytów na żywo; tablica: Kąt prosty | tak | tak |
| `3.c.02` | Ćwiczenia | Liczby | goal | `quiz` | wybierz odpowiedź: ✓ 11; ○ 7; ○ 14; ○ 5. Scena: bez odczytów na żywo; tablica: Liczby | tak | tak |
| `3.i.02` | Ćwiczenia | Ten sam zwrot | goal | `touch` | dotknij wskazany obiekt (id: zgodny). Scena: bez odczytów na żywo | tak | tak |
| `3.c.03` | Ćwiczenia | Zgodny zwrot | goal | `quiz` | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ zależy od długości wektorów. Scena: bez odczytów na żywo; tablica: Zgodny zwrot | tak | tak |
| `3.c.04` | Ćwiczenia | Przeciwny zwrot | goal | `quiz` | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy sumie długości. Scena: bez odczytów na żywo; tablica: Przeciwny zwrot | tak | tak |
| `3.i.03` | Ćwiczenia | Rzut na oś X | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.05` | Ćwiczenia | Wzór z cosinusem | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 5; ○ 0. Scena: bez odczytów na żywo; tablica: Wzór z cosinusem | tak | tak |
| `3.c.06` | Ćwiczenia | Rzut | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 4; ○ 5; ○ 0. Scena: bez odczytów na żywo; tablica: Rzut | tak | tak |
| `3.i.04` | Ćwiczenia | Wersory prostopadłe | goal | `touch` | dotknij wskazany obiekt (id: j). Scena: bez odczytów na żywo | tak | tak |
| `3.c.07` | Ćwiczenia | Wersory osi | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 1; ○ −1; ○ 2. Scena: bez odczytów na żywo; tablica: Wersory osi | tak | tak |
| `3.c.08` | Ćwiczenia | Kwadrat długości | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 3; ○ √5; ○ 1. Scena: bez odczytów na żywo; tablica: Kwadrat długości | tak | tak |
| `3.i.05` | Ćwiczenia | Iloczyn zero | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.09` | Ćwiczenia | Wektory prostopadłe | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 10; ○ 7; ○ 2. Scena: bez odczytów na żywo; tablica: Wektory prostopadłe | tak | tak |
| `3.c.10` | Ćwiczenia | Skalowanie | goal | `quiz` | wybierz odpowiedź: ✓ 8; ○ 4; ○ 6; ○ 2. Scena: bez odczytów na żywo; tablica: Skalowanie | tak | tak |
| `3.i.06` | Ćwiczenia | Kąt ostry | goal | `touch` | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo | tak | tak |
| `3.c.11` | Ćwiczenia | Kąt ostry | goal | `quiz` | wybierz odpowiedź: ✓ ostry; ○ prosty; ○ rozwarty; ○ pełny. Scena: bez odczytów na żywo; tablica: Kąt ostry | tak | tak |
| `3.c.12` | Ćwiczenia | Znak pracy | goal | `quiz` | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ zależy od masy. Scena: bez odczytów na żywo; tablica: Znak pracy | tak | tak |

### Karty kroków (A / B / C)

### 3.1.01 — Zgodność na jednej osi

| | |
|---|---|
| Lp. | 1 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | aₓ bₓ = 8 |
| Po błędzie | — |

**A — młodzież**

> Wiesz już, jak pomnożyć strzałkę przez liczbę. Dwie strzałki też da się pomnożyć i wtedy zamiast jednej liczby dostajesz kratkę. Tu obie leżą na czerwonej osi, więc świeci tylko lewe górne okienko, liczba 8.

**B — student (TTS v4.0)**

> Wiesz już, jak pomnożyć wektor przez liczbę. Dwa wektory też da się pomnożyć, na kilka sposobów. Najpełniejsze mnożenie daje tablicę 3×3, dziewięć liczb zamiast jednej. Tu a = (4, 0, 0) i b = (2, 0, 0), więc zostaje tylko aₓ bₓ = 8. Reszta gaśnie, bo pozostałe składowe są zerowe.

**C — student+ (tom)**

> Wiesz już, jak pomnożyć wektor przez liczbę. Dwa wektory mnoży się na kilka sposobów, a najpełniejszym jest iloczyn tensorowy a⊗b. Wynikiem jest macierz 3×3. Tu niezerowy jest wyłącznie aₓ bₓ = 8, bo składowe na Y i na Z są zerowe u obu wektorów.

_Korekta (A / B / C / interakcja):_

---

### 3.1.02 — Sprzężenie dwóch osi

| | |
|---|---|
| Lp. | 2 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | aₓ bᵧ = 12 |
| Po błędzie | — |

**A — młodzież**

> Każde okienko to jedna składowa złotej razy jedna składowa niebieskiej. Złota zostaje na X, niebieska stoi na Y. Świeci bok, liczba 12.

**B — student (TTS v4.0)**

> Każde okienko jest iloczynem jednej składowej a i jednej składowej b. Wiersz bierze składową a, kolumna składową b. Tu a = (4, 0, 0) i b = (0, 3, 0), więc zostaje aₓ bᵧ = 12, już poza przekątną.

**C — student+ (tom)**

> Macierz wypełnia się według reguły (a⊗b)ᵢⱼ = aᵢ bⱼ. Komórka w i-tym wierszu i j-tej kolumnie jest iloczynem jednej składowej a i jednej składowej b. Tu jedyna niezerowa to aₓ bᵧ = 12.

_Korekta (A / B / C / interakcja):_

---

### 3.1.03 — Kwadraty na przekątnej

| | |
|---|---|
| Lp. | 3 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | aᵧ b_z = 6 |
| Po błędzie | — |

**A — młodzież**

> Obie strzałki idą tak samo. Na skosie stoją kwadraty 1, 4 i 9. Okienko na przecięciu wiersza Y i kolumny Z to 2 razy 3, czyli 6.

**B — student (TTS v4.0)**

> a = b = (1, 2, 3). Przekątna to kwadraty składowych: 1, 4 i 9. Komórka na przecięciu wiersza aᵧ i kolumny b_z jest równa 2·3 = 6. Kratka jest symetryczna, bo oba wektory mają te same składowe.

**C — student+ (tom)**

> Dla a = b = (1, 2, 3) iloczyn a⊗b ma na przekątnej kwadraty aᵢ²: 1, 4 i 9. Komórka na przecięciu wiersza aᵧ i kolumny b_z to aᵧ b_z = 6.

_Korekta (A / B / C / interakcja):_

---

### 3.1.04 — Prostopadłe, kratka żyje

| | |
|---|---|
| Lp. | 4 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | tr(a⊗b) = −2 + 2 + 0 = 0 |
| Po błędzie | — |

**A — młodzież**

> Strzałki są do siebie prostopadłe. Suma po przekątnej wynosi zero, a okienka obok przekątnej nadal mają liczby.

**B — student (TTS v4.0)**

> a = (1, 2, 0), b = (−2, 1, 0). Suma przekątnej to −2 + 2 = 0, więc strzałki są prostopadłe. Okienka aₓ bᵧ = 1 i aᵧ bₓ = −4 zostają. Prostopadłość gasi sumę przekątnej, a nie sprzężenia między osiami.

**C — student+ (tom)**

> Ślad a⊗b jest równy a·b = 0. Macierz i tak ma pozadiagonalne −4 i 1. Prostopadłość nie zeruje sprzężeń między różnymi osiami.

_Korekta (A / B / C / interakcja):_

---

### 3.1.05 — Nowa składowa, nowa kolumna

| | |
|---|---|
| Lp. | 5 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | goal |
| Cel (silnik) | `product-xx` |
| Interakcja | uzyskaj aₓbᵧ = 12. Scena: macierz 3×3 na żywo; b: przeciągnij grot (kierunek i długość); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć niebieski grot i dociągnij go do pierścienia na wysokości 4. Ma zapalić się kolumna Y. |
| Wzór na tablicy | aₓ bᵧ = 12, aᵧ bᵧ = 4 |
| Po błędzie | — |

**A — młodzież**

> Rusz niebieskim grotem. Kratka liczy się od razu. Dociągnij go do pierścienia, aż górne okienko kolumny Y dojdzie do 12.

**B — student (TTS v4.0)**

> Porusz wektorem b. Tablica przelicza się na żywo i pokazuje, jak zmienia się relacja strzałek. a = (3, 1, 0) stoi, a b startuje jako (2, 0, 0). Dociągnij grot b do (2, 4, 0). Nowa składowa zapala całą kolumnę: aₓ bᵧ = 12 i aᵧ bᵧ = 4. Pierwsza kolumna zostaje 6 i 2.

**C — student+ (tom)**

> Porusz a albo b. Macierz a⊗b przelicza się na żywo. Nowa składowa bⱼ odpala kolumnę j, bo ta kolumna jest przez nią mnożona. Tu bᵧ rośnie do 4, więc pojawiają się aₓ bᵧ = 12 oraz aᵧ bᵧ = 4. aₓ bₓ = 6 i aᵧ bₓ = 2 zostają.

_Korekta (A / B / C / interakcja):_

---

### 3.1.06 — Mały przeciek z osi

| | |
|---|---|
| Lp. | 6 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | aₓ bₓ = 25, aₓ bᵧ = 1, aᵧ bᵧ = 0,04 |
| Po błędzie | — |

**A — młodzież**

> Strzałki są prawie na osi X, z maleńkim zejściem na Y. Dominuje lewe górne 25. Obok jest jedynka, a na przekątnej Y tylko 0,04.

**B — student (TTS v4.0)**

> a = b = (5; 0,2; 0). Duże składowe na X dają 25. Małe składowe na Y dają sprzężenie 1 i kwadrat 0,04. Przeciek na inną oś widać, ale jest o rząd mniejszy.

**C — student+ (tom)**

> a ⊗ b dla wektorów prawie wzdłuż osi X ma dominujący element aₓ bₓ = 25. Składowe 0,2 na Y produkują aₓ bᵧ = 1 i aᵧ bᵧ = 0,04.

_Korekta (A / B / C / interakcja):_

---

### 3.1.07 — Aktywność poza przekątną

| | |
|---|---|
| Lp. | 7 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a_z b_z = 2 |
| Po błędzie | — |

**A — młodzież**

> Złota żyje na X i na Z, niebieska na Y i na Z. Przekątna jest prawie pusta. Liczby siedzą obok niej.

**B — student (TTS v4.0)**

> a = (1, 0, 2), b = (0, 3, 1). Na przekątnej zostaje tylko a_z b_z = 2. Reszta aktywności jest poza przekątną, bo strzałki nie mają wspólnej osi X ani wspólnej osi Y.

**C — student+ (tom)**

> a ⊗ b ma prawie pustą przekątną: jedyny niezerowy element diagonalny to a_z b_z = 2. Wektory żyją na różnych osiach, więc sprzężenia aₓ bᵧ, aₓ b_z i a_z bᵧ są niezerowe.

_Korekta (A / B / C / interakcja):_

---

### 3.1.08 — Reguła wiersza i kolumny

| | |
|---|---|
| Lp. | 8 / 45 |
| Sekcja | 3.1 Iloczyn tensorowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a⊗b)ᵢⱼ = aᵢ bⱼ |
| Po błędzie | — |

**A — młodzież**

> Górna karta to a, dolna to b. Rusz dowolnym grotem. Ruch a przepisuje wiersz, ruch b przepisuje kolumnę. Kratka pokazuje wszystkie pary naraz.

**B — student (TTS v4.0)**

> Ta tablica pokazuje pełną relację dwóch wektorów, wszystkie pary składowych. Zmiana składowej a przepisuje cały jej wiersz, zmiana składowej b całą kolumnę. Ta sama oś daje przekątną, różne osie dają okienka obok.

**C — student+ (tom)**

> Iloczyn tensorowy a⊗b pokazuje pełną relację dwóch wektorów, wszystkie pary składowych. Wiersz bierze się z a, kolumna z b. Część symetryczna tej macierzy prowadzi do iloczynu skalarnego, a część antysymetryczna do iloczynu wektorowego.

_Korekta (A / B / C / interakcja):_

---

### 3.2.01 — Norma Frobeniusa, krótkie i razem

| | |
|---|---|
| Lp. | 9 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ blisko zera; ✓ rzędu 1; ○ rzędu 5; ○ rzędu 15. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Za blisko albo za daleko. Patrz na długości obu strzałek i na to, jak głośne są okienka. Szukaj rzędu wielkości. |

**A — młodzież**

> Obie strzałki są krótkie i leżą na jednej osi. Wielkość całej kratki to pierwiastek z sumy kwadratów dziewięciu okienek. Oszacuj rząd, nie licz co do jedności.

**B — student (TTS v4.0)**

> Norma Frobeniusa to długość całej tabeli: pierwiastek z sumy kwadratów wszystkich dziewięciu komórek. a i b są krótkie i równoległe. Wybierz rząd wielkości.

**C — student+ (tom)**

> ‖A‖F jest pierwiastkiem z sumy kwadratów wszystkich dziewięciu komórek a⊗b i rośnie razem z długościami obu wektorów. Tu oba są krótkie, więc tabela jest cicha. Oszacuj rząd.

_Korekta (A / B / C / interakcja):_

---

### 3.2.01b — Norma Frobeniusa, średnie i w poprzek

| | |
|---|---|
| Lp. | 10 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ blisko zera; ○ rzędu 1; ✓ rzędu 5; ○ rzędu 15. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Za blisko albo za daleko. Patrz na długości obu strzałek i na to, jak głośne są okienka. Szukaj rzędu wielkości. |

**A — młodzież**

> Strzałki stoją w poprzek i są wyraźnie dłuższe niż przed chwilą. Oszacuj wielkość całej kratki.

**B — student (TTS v4.0)**

> a leży na X, a b idzie w bok i w górę. Okienka poza skosem ożyły. Oszacuj normę Frobeniusa co do rzędu, nie co do jedności.

**C — student+ (tom)**

> Kąt prosty przenosi głośność poza przekątną a⊗b, ale norma i tak bierze się z długości. Te strzałki są średnie. Oszacuj rząd ‖A‖F.

_Korekta (A / B / C / interakcja):_

---

### 3.2.01c — Norma Frobeniusa, długie i skośne

| | |
|---|---|
| Lp. | 11 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ blisko zera; ○ rzędu 1; ○ rzędu 5; ✓ rzędu 15. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Za blisko albo za daleko. Patrz na długości obu strzałek i na to, jak głośne są okienka. Szukaj rzędu wielkości. |

**A — młodzież**

> Obie strzałki są długie i idą skośnie. Kratka krzyczy wieloma okienkami. Oszacuj, jak duża jest cała.

**B — student (TTS v4.0)**

> a i b są długie i ustawione skośnie. Dużo okienek jest głośnych naraz. Oszacuj normę Frobeniusa rzędem wielkości.

**C — student+ (tom)**

> Długie wektory pod kątem ostrym rozjaśniają wiele komórek a⊗b. ‖A‖F jest wtedy wyraźnie większa niż przy krótkich strzałkach. Oszacuj rząd.

_Korekta (A / B / C / interakcja):_

---

### 3.2.02 — Normalizacja macierzy

| | |
|---|---|
| Lp. | 12 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `toggle-normalize` |
| Interakcja | włącz normalizację tabeli. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Włącz przełącznik normalizacji. Do tej pory kratka pokazywała surowe iloczyny. |
| Wzór na tablicy | Ã = A / ‖A‖F |
| Po błędzie | — |

**A — młodzież**

> Włącz wyrównanie. Okienka schodzą do przedziału od minus jeden do jeden. Zostaje układ relacji. Czerwony to plus, niebieski to minus.

**B — student (TTS v4.0)**

> Włącz normalizację. Tak jak wektor dzielimy przez jego długość, tablicę dzielimy przez normę Frobeniusa. Po tym wszystkie okienka mieszczą się od −1 do 1, suma ich kwadratów wynosi 1, a całkowita intensywność jest ustalona. Zostaje struktura relacji.

**C — student+ (tom)**

> Włącz normalizację. ‖A‖F jest dla macierzy tym, czym długość dla wektora. Ã = A / ‖A‖F mieści każdy wyraz w przedziale od −1 do 1 i ma sumę kwadratów komórek równą 1. Całkowita intensywność jest ustalona. Zostaje struktura relacji a⊗b.

_Korekta (A / B / C / interakcja):_

---

### 3.2.03 — Mapa kolorów

| | |
|---|---|
| Lp. | 13 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Czerwony oznacza plus, niebieski minus. Im większa wartość bezwzględna, tym mocniejszy kolor. Kolumna w głąb jest ujemna, więc jest niebieska.

**B — student (TTS v4.0)**

> Znormalizowane okienka pokazujemy kolorami. Czerwony oznacza wartość dodatnią, niebieski ujemną. Intensywność koloru jest proporcjonalna do wartości bezwzględnej.

**C — student+ (tom)**

> Znormalizowane wyrazy a⊗b malujemy kolorami: czerwony, gdy wartość jest dodatnia, niebieski, gdy ujemna. Intensywność koloru jest proporcjonalna do wartości bezwzględnej.

_Korekta (A / B / C / interakcja):_

---

### 3.2.04 — Równolegle i prostopadle

| | |
|---|---|
| Lp. | 14 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | goal |
| Cel (silnik) | `orientation` |
| Interakcja | ustaw wektory prostopadle (perpendicular, ta i tb). Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Obróć grot b. Najpierw wzdłuż a, potem w poprzek. Patrz na skos kratki. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ustaw niebieską wzdłuż złotej. Cała moc siada na skosie. Potem ustaw ją w poprzek i patrz, jak skos gaśnie.

**B — student (TTS v4.0)**

> Zmień kąt między wektorami. Ustaw je równolegle: cała moc skupia się na przekątnej. Potem prostopadle: suma komórek na przekątnej, czyli ślad, spada do zera. Poszczególne komórki przekątnej nie muszą wtedy gasnąć.

**C — student+ (tom)**

> Ustaw wektory równolegle: cała moc a⊗b skupia się na przekątnej. Potem prostopadle: przekątna gaśnie, bo wektory nie mają zgodnych składowych w tych samych kierunkach.

_Korekta (A / B / C / interakcja):_

---

### 3.2.05 — Podsumowanie mapy

| | |
|---|---|
| Lp. | 15 / 45 |
| Sekcja | 3.2 Mapa intensywności |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Po wyrównaniu widać, które pary idą razem. Z tej kratki wyciągniemy teraz jedną liczbę.

**B — student (TTS v4.0)**

> Po znormalizowaniu znamy relacje pomiędzy wszystkimi parami składowych. Możemy z niej wyłuskać różne informacje. Zaczniemy od iloczynu skalarnego.

**C — student+ (tom)**

> Po znormalizowaniu macierzy a⊗b znamy relacje wszystkich par składowych. Wyłuskamy z niej iloczyn skalarny, czyli ślad.

_Korekta (A / B / C / interakcja):_

---

### 3.3.01 — Co to jest ślad?

| | |
|---|---|
| Lp. | 16 / 45 |
| Sekcja | 3.3 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a·b = tr(A) = Aₓₓ + Aᵧᵧ + A_zz |
| Po błędzie | — |

**A — młodzież**

> Dodaj trzy okienka na skosie. Ta suma mówi, na ile strzałki są współliniowe, czyli na ile idą w tę samą stronę.

**B — student (TTS v4.0)**

> Iloczyn skalarny to ślad tablicy, suma trzech okienek na przekątnej. Od angielskiego trace piszemy tr(A) = Aₓₓ + Aᵧᵧ + A_zz. Bierzemy część relacji, która mierzy współliniowość: na ile kierunek i zwrot się pokrywają. Współliniowość nazywamy kolinearnością.

**C — student+ (tom)**

> Iloczyn skalarny definiujemy jako ślad macierzy a⊗b, czyli sumę wyrazów na przekątnej. Od angielskiego trace piszemy tr(A) = Aₓₓ + Aᵧᵧ + A_zz. Wyłuskujemy część odpowiadającą współliniowości, czyli kolinearności.

_Korekta (A / B / C / interakcja):_

---

### 3.3.02 — Wskaż przekątną

| | |
|---|---|
| Lp. | 17 / 45 |
| Sekcja | 3.3 Ślad = a·b |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (cell-00, cell-11, cell-22). Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij po kolei trzech okienek na skosie: x z x, y z y, z z z.

**B — student (TTS v4.0)**

> Wskaż trzy komórki na przekątnej: Aₓₓ = aₓ bₓ, Aᵧᵧ = aᵧ bᵧ oraz A_zz = a_z b_z.

**C — student+ (tom)**

> Wskaż trzy komórki na przekątnej a⊗b: Aₓₓ = aₓ bₓ, Aᵧᵧ = aᵧ bᵧ oraz A_zz = a_z b_z. Ich suma jest śladem.

_Korekta (A / B / C / interakcja):_

---

### 3.3.03 — Obliczenie śladu

| | |
|---|---|
| Lp. | 18 / 45 |
| Sekcja | 3.3 Ślad = a·b |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 6; ○ 9; ✓ 11; ○ 0. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | 2·3 + 1·2 + 3·1 = ? |
| Po błędzie | — |

**A — młodzież**

> Dodaj trzy liczby ze skosu. Wynik to iloczyn skalarny. Wybierz właściwą odpowiedź.

**B — student (TTS v4.0)**

> Dodaj trzy liczby z przekątnej. Wynik, który otrzymasz, to właśnie iloczyn skalarny. Wybierz właściwą odpowiedź.

**C — student+ (tom)**

> Dodaj trzy liczby z przekątnej a⊗b. Ta suma jest śladem i iloczynem skalarnym. Wybierz właściwą odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 3.3.04 — Ślad a pełna macierz

| | |
|---|---|
| Lp. | 19 / 45 |
| Sekcja | 3.3 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Porównaj kolorową kratkę z podświetlonym skosem. Jedna liczba wzięła tylko trzy okienka. Reszta opisuje coś innego.

**B — student (TTS v4.0)**

> Porównaj mapę intensywności z podświetloną przekątną. Iloczyn skalarny bierze tylko trzy komórki na skosie. Nie opisuje całej relacji, tylko jej część współbieżną.

**C — student+ (tom)**

> Porównaj mapę intensywności z podświetloną przekątną a⊗b. Ślad bierze tylko trzy komórki diagonalne. Nie opisuje całej relacji, tylko jej część współbieżną.

_Korekta (A / B / C / interakcja):_

---

### 3.3.05 — Wzór współrzędnościowy

| | |
|---|---|
| Lp. | 20 / 45 |
| Sekcja | 3.3 Ślad = a·b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a · b = aₓbₓ + aᵧbᵧ + a_z b_z = 11 |
| Po błędzie | — |

**A — młodzież**

> Na co dzień piszesz krócej. Dodajesz trzy pary z tych samych osi. Dla tych strzałek wychodzi jedenaście.

**B — student (TTS v4.0)**

> Na co dzień piszemy a·b = aₓ bₓ + aᵧ bᵧ + a_z b_z. Tutaj 2·3 + 1·2 + 3·1 = 11.

**C — student+ (tom)**

> W praktyce często pomijamy zapis tensorowy i piszemy a·b = aₓ bₓ + aᵧ bᵧ + a_z b_z. To ten sam ślad a⊗b. Dla a = (2, 1, 3) i b = (3, 2, 1) wychodzi 11.

_Korekta (A / B / C / interakcja):_

---

### 3.4.01 — Prostopadłość ze śladu

| | |
|---|---|
| Lp. | 21 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `dot-zero` |
| Interakcja | obróć b aż a·b ≈ 0. Scena: suwak kąta α; macierz 3×3 na żywo; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a · b = 0  ⇔  a ⊥ b |
| Po błędzie | — |

**A — młodzież**

> Obróć niebieską, aż suma ze skosu spadnie do zera. Strzałki mają wtedy zupełnie różne składowe i stoją w poprzek.

**B — student (TTS v4.0)**

> Niezerowe wektory są prostopadłe wtedy i tylko wtedy, gdy a·b = 0. Obróć b, aż ta suma zaniknie.

**C — student+ (tom)**

> Wektory a i b są prostopadłe wtedy i tylko wtedy, gdy ślad macierzy a⊗b, czyli a·b, wynosi 0. Obróć b, aż ślad zaniknie. Wektory mają wtedy zupełnie różne składowe.

_Korekta (A / B / C / interakcja):_

---

### 3.4.02 — Nieskończenie wiele prostopadłych

| | |
|---|---|
| Lp. | 22 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Wokół złotej jest cały wachlarz kierunków w poprzek. Końce takich strzałek leżą na okręgu.

**B — student (TTS v4.0)**

> W przestrzeni jest nieskończenie wiele wektorów prostopadłych do a. Wszystkie takie kierunki leżą w jednej płaszczyźnie prostopadłej do a. Końce wektorów prostopadłych o tej samej długości tworzą okrąg w tej płaszczyźnie.

**C — student+ (tom)**

> Istnieje nieskończenie wiele kierunków o śladzie a⊗b równym 0. Ich końce tworzą okrąg w płaszczyźnie prostopadłej do a.

_Korekta (A / B / C / interakcja):_

---

### 3.4.03 — Wektor normalny płaszczyzny

| | |
|---|---|
| Lp. | 23 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | n·p = 9−9+0 = 0,   n·q = 9+0−9 = 0 |
| Po błędzie | — |

**A — młodzież**

> Złota strzałka sterczy z kartki. Zielona i niebieska leżą na kartce. Złota jest ich wektorem normalnym: stoi prostopadle do obu.

**B — student (TTS v4.0)**

> Wektor prostopadły do płaszczyzny nazywamy jej wektorem normalnym. n = (3, 3, 3), p = (3, −3, 0), q = (3, 0, −3). Ze składowych n·p = 9−9+0 = 0 oraz n·q = 9+0−9 = 0, więc p i q leżą w płaszczyźnie prostopadłej do n.

**C — student+ (tom)**

> n jest wektorem normalnym płaszczyzny rozpiętej przez p i q. n·p = 3·3 + 3·(−3) + 3·0 = 9−9+0 = 0, a n·q = 3·3 + 3·0 + 3·(−3) = 9+0−9 = 0. Oba iloczyny są zerem.

_Korekta (A / B / C / interakcja):_

---

### 3.4.04 — Znak iloczynu a rodzaj kąta

| | |
|---|---|
| Lp. | 24 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Interakcja | ustaw kąt ≈ 60° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | α < 90° → a·b > 0;   α = 90° → 0;   α > 90° → a·b < 0 |
| Po błędzie | — |

**A — młodzież**

> Dwie strzałki z jednego punktu rysują kartkę i na niej kąt. Suwakiem zmieniaj go. Ostry daje plus, prosty zero, rozwarty minus. Ustaw 60 stopni.

**B — student (TTS v4.0)**

> Dwa wektory zaczepione w jednym punkcie wyznaczają płaszczyznę i w niej mierzymy kąt α. Im mniejszy kąt, tym większe a·b. Kąt ostry daje plus, prosty zero, rozwarty minus. Ustaw suwak z powrotem na 60°.

**C — student+ (tom)**

> Dwa wektory z jednego punktu wyznaczają płaszczyznę, a w niej kąt alfa. Ślad a⊗b maleje, gdy kąt rośnie: dodatni przy ostrym, zero przy prostym, ujemny przy rozwartym. Ustaw 60°.

_Korekta (A / B / C / interakcja):_

---

### 3.4.05 — Rzut na kierunek

| | |
|---|---|
| Lp. | 25 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Interakcja | ustaw kąt ≈ 120° (tolerancja 6°). Scena: suwak kąta α; b: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | â · b = \|b\| cos α |
| Po błędzie | — |

**A — młodzież**

> Pomnóż kosinus kąta przez długość niebieskiej. Zielona kreska to jej cień na złotą. Przy kącie prostym cień znika, przy rozwartym pada do tyłu. Ustaw kąt 120°.

**B — student (TTS v4.0)**

> Jeżeli pomnożymy kosinus α przez długość b, dostaniemy rzut b na kierunek wersora a. Iloczyn skalarny b i tego wersora jest długością cienia. Przy kącie prostym cienia nie ma i wynik jest zerem. Przy rozwartym cień pada na drugą stronę i wynik jest ujemny. Ustaw kąt 120°.

**C — student+ (tom)**

> â·b = |b| cos α jest długością cienia b na kierunku wersora a i zgadza się ze śladem, gdy a jest wersorem. Przy 90° cień znika, â·b = 0. Przy kącie rozwartym cień pada na drugą stronę. Ustaw kąt 120°.

_Korekta (A / B / C / interakcja):_

---

### 3.4.06 — Wzór trygonometryczny

| | |
|---|---|
| Lp. | 26 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|a\| = \|b\| = √18,   18 cos α = 9,   α = 60° |
| Po błędzie | — |

**A — młodzież**

> Tę samą liczbę daje też kąt. Długości są równe pierwiastkowi z 18, iloczyn wynosi 9, więc kąt ma 60 stopni.

**B — student (TTS v4.0)**

> Iloczyn rzutu i długości a daje a·b = |a| |b| cos α. Tu a = (3, 3, 0), b = (3, 0, 3), a·b = 9, a |a| = |b| = √18. Stąd 18 cos α = 9 i cos α = 1/2, więc α = 60°. Gdy skrócimy obie strzałki do wersorów, ślad staje się samym kosinusem.

**C — student+ (tom)**

> a·b = |a| |b| cos α liczy tę samą liczbę co ślad a⊗b. |a| = |b| = √18 i a·b = 9, więc 18 cos α = 9 i cos α = 1/2. Gdy wektory skurczymy do wersorów, ślad staje się czystym kosinusem: cos α = â·b̂ = tr(â⊗b̂).

_Korekta (A / B / C / interakcja):_

---

### 3.4.07 — Jedna liczba, wiele zastosowań

| | |
|---|---|
| Lp. | 27 / 45 |
| Sekcja | 3.4 Kąt i rzut |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | W = F · s |
| Po błędzie | — |

**A — młodzież**

> Jedna liczba mówi, na ile dwie strzałki wskazują ten sam kierunek. Gdy są siłą i drogą, nazywamy ją pracą.

**B — student (TTS v4.0)**

> Zaczęliśmy od przekątnej, potem był wzór ze składowych, a na końcu kosinus. Wszystkie dają tę samą liczbę. Dla siły i drogi nazywamy ją pracą. Zależy ona od zgodności siły i przesunięcia. Tym samym wzorem szukamy kąta. Zawsze pytamy o kolinearność, czyli na ile wektory wskazują ten sam kierunek.

**C — student+ (tom)**

> Zaczęliśmy od przekątnej iloczynu tensorowego a⊗b, potem był wzór współrzędnościowy, a na końcu trygonometria. Ślad, suma aᵢ bᵢ oraz |a| |b| cos α dają tę samą liczbę. Dla siły i drogi jest nią praca. We wszystkich przypadkach pytamy o kolinearność.

_Korekta (A / B / C / interakcja):_

---

### 3.i.01 — Kąt prosty

| | |
|---|---|
| Lp. | 28 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 29 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 30 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 11; ○ 7; ○ 14; ○ 5. Scena: bez odczytów na żywo; tablica: Liczby |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pomnóż składowe parami i dodaj. |

**A — młodzież**

> Oblicz (1, 2) · (3, 4).

**B — student (TTS v4.0)**

> a · b = aₓ bₓ + aᵧ bᵧ. Wskaż (1, 2) · (3, 4).

**C — student+ (tom)**

> 1·3 + 2·4. Wskaż sumę.

_Korekta (A / B / C / interakcja):_

---

### 3.i.02 — Ten sam zwrot

| | |
|---|---|
| Lp. | 31 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 32 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ zależy od długości wektorów. Scena: bez odczytów na żywo; tablica: Zgodny zwrot |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ostry kąt daje dodatni iloczyn. |

**A — młodzież**

> Dwie strzałki w tę samą stronę, kąt 0°. Jaki znak ma iloczyn skalarny, gdy obie są niezerowe?

**B — student (TTS v4.0)**

> Jaki znak ma a · b przy α = 0°, gdy a i b są niezerowe?

**C — student+ (tom)**

> cos 0° = 1, więc iloczyn jest dodatni. Wskaż znak.

_Korekta (A / B / C / interakcja):_

---

### 3.c.04 — Przeciwny zwrot

| | |
|---|---|
| Lp. | 33 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy sumie długości. Scena: bez odczytów na żywo; tablica: Przeciwny zwrot |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kąt rozwarty daje ujemny iloczyn. |

**A — młodzież**

> Strzałki w przeciwne strony, kąt 180°. Jaki znak ma iloczyn?

**B — student (TTS v4.0)**

> Jaki znak ma a · b przy α = 180°?

**C — student+ (tom)**

> cos 180° = −1. Wskaż znak iloczynu niezerowych strzałek.

_Korekta (A / B / C / interakcja):_

---

### 3.i.03 — Rzut na oś X

| | |
|---|---|
| Lp. | 34 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 35 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 36 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 37 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 38 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 39 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 3; ○ √5; ○ 1. Scena: bez odczytów na żywo; tablica: Kwadrat długości |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Iloczyn strzałki przez siebie samą to kwadrat długości. |

**A — młodzież**

> a · a dla a = (2, −1). Ile wychodzi?

**B — student (TTS v4.0)**

> Dla a = (2, −1) oblicz a · a.

**C — student+ (tom)**

> |a|² = 4 + 1 = 5. Wskaż a · a.

_Korekta (A / B / C / interakcja):_

---

### 3.i.05 — Iloczyn zero

| | |
|---|---|
| Lp. | 40 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Jedna składowa pozioma, druga pionowa. |
| Wzór na tablicy | — |
| Po błędzie | Składowe mają być na różnych osiach. |

**A — młodzież**

> Złota strzałka idzie w prawo. Wskaż pionową.

**B — student (TTS v4.0)**

> Wskaż wektor prostopadły do a = (1, 2). Ich iloczyn skalarny wynosi zero.

**C — student+ (tom)**

> Wskaż b takie, że (2, 0) · b = 0.

_Korekta (A / B / C / interakcja):_

---

### 3.c.09 — Wektory prostopadłe

| | |
|---|---|
| Lp. | 41 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 10; ○ 7; ○ 2. Scena: bez odczytów na żywo; tablica: Wektory prostopadłe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna stoi w poziomie, druga w pionie. |

**A — młodzież**

> (2, 0) · (0, 5). Jaki jest wynik?

**B — student (TTS v4.0)**

> Dla a = (2, 0) i b = (0, 5) oblicz iloczyn skalarny a · b.

**C — student+ (tom)**

> 2·0 + 0·5 = 0. Są prostopadłe. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 3.c.10 — Skalowanie

| | |
|---|---|
| Lp. | 42 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 8; ○ 4; ○ 6; ○ 2. Scena: bez odczytów na żywo; tablica: Skalowanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczbę wolno wyjąć przed kropkę. |

**A — młodzież**

> (2a) · b przy a · b = 4. Ile wynosi?

**B — student (TTS v4.0)**

> Dla a = (2, 0) i b = (2, 0) oblicz (2a) · b.

**C — student+ (tom)**

> 2 (a · b) = 8. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 3.i.06 — Kąt ostry

| | |
|---|---|
| Lp. | 43 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 44 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ostry; ○ prosty; ○ rozwarty; ○ pełny. Scena: bez odczytów na żywo; tablica: Kąt ostry |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodatni cosinus oznacza kąt mniejszy niż prosty. |

**A — młodzież**

> Iloczyn skalarny dwóch niezerowych strzałek jest dodatni. Jaki jest kąt między nimi?

**B — student (TTS v4.0)**

> Jaki jest kąt α, gdy a · b > 0?

**C — student+ (tom)**

> cos θ > 0, więc kąt jest ostry. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 3.c.12 — Znak pracy

| | |
|---|---|
| Lp. | 45 / 45 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ zależy od masy. Scena: bez odczytów na żywo; tablica: Znak pracy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zgodne zwroty dają dodatnią pracę. |

**A — młodzież**

> Siła i przesunięcie w tę samą stronę. Jaki znak ma iloczyn, który liczy pracę?

**B — student (TTS v4.0)**

> Jaki znak ma F · dr, gdy siła i przesunięcie mają zgodne zwroty?

**C — student+ (tom)**

> Praca F · dr jest dodatnia, gdy siła pomaga przesunięciu. Wskaż znak.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 4 — Iloczyn wektorowy

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Uziembło Kacper, Końka Tomasz, Dudek Tomasz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `4.0.01` | 4.0 Intensywność wektora i biwektora | Skalowanie jako intensywność | explore | `continue` | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `4.0.02` | 4.0 Intensywność wektora i biwektora | λ = 2 | goal | `lambda` | ustaw λ ≈ 2 (tolerancja 0.12). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `4.0.03` | 4.0 Intensywność wektora i biwektora | λ = 1/2 | goal | `lambda` | ustaw λ ≈ 0.5 (tolerancja 0.1). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `4.0.04` | 4.0 Intensywność wektora i biwektora | λ = −1 | goal | `lambda` | ustaw λ ≈ -1 (tolerancja 0.12). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `4.0.05` | 4.0 Intensywność wektora i biwektora | λ = 0 | goal | `lambda` | ustaw λ ≈ 0 (tolerancja 0.08). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `4.0.06` | 4.0 Intensywność wektora i biwektora | Podsumowanie skalowania | explore | `continue` | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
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
| `4.c.12` | Ćwiczenia | Typ wyniku | goal | `quiz` | wybierz odpowiedź: ✓ wektor (pseudowektor); ○ skalar (liczba); ○ kąt; ○ macierz 3×3. Scena: równoległobok; bez odczytów na żywo; tablica: Typ wyniku | tak | tak |

### Karty kroków (A / B / C)

### 4.0.01 — Skalowanie jako intensywność

| | |
|---|---|
| Lp. | 1 / 50 |
| Sekcja | 4.0 Intensywność wektora i biwektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|λa\| = \|λ\| \|a\| |
| Po błędzie | — |

**A — młodzież**

> Zanim złożymy ramkę z dwóch strzałek, zobacz suwak. Wydłuża strzałkę, skraca ją, odwraca albo gasi do kropki. Razem ze strzałką zmienia się pole płaszczyzny.

**B — student (TTS v4.0)**

> Suwakiem λ zmieniasz długość wektora i pole biwektora. Kierunek zostaje, dopóki λ jest różne od zera.

**C — student+ (tom)**

> Długość wektora i pole odpowiadającego mu biwektora nazywamy intensywnością. Mnożenie przez λ zmienia oba naraz, bez zmiany kierunku. Tę płaszczyznę zaraz rozepniemy na dwóch krawędziach.

_Korekta (A / B / C / interakcja):_

---

### 4.0.02 — λ = 2

| | |
|---|---|
| Lp. | 2 / 50 |
| Sekcja | 4.0 Intensywność wektora i biwektora |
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

### 4.0.03 — λ = 1/2

| | |
|---|---|
| Lp. | 3 / 50 |
| Sekcja | 4.0 Intensywność wektora i biwektora |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ 0.5 (tolerancja 0.1). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ½ a = (½, 1, 1) |
| Po błędzie | — |

**A — młodzież**

> Ustaw suwak na połowę. Strzałka jest krótsza, strona zostaje.

**B — student (TTS v4.0)**

> Ustaw λ = 0,5. Wektor jest o połowę krótszy. Kierunek i zwrot zostają.

**C — student+ (tom)**

> Ustaw λ = 0,5. Otrzymujemy wektor o połowę krótszy: 0,5a. Znowu intensywność spada, ale kierunek i zwrot pozostają takie same.

_Korekta (A / B / C / interakcja):_

---

### 4.0.04 — λ = −1

| | |
|---|---|
| Lp. | 4 / 50 |
| Sekcja | 4.0 Intensywność wektora i biwektora |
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

### 4.0.05 — λ = 0

| | |
|---|---|
| Lp. | 5 / 50 |
| Sekcja | 4.0 Intensywność wektora i biwektora |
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

### 4.0.06 — Podsumowanie skalowania

| | |
|---|---|
| Lp. | 6 / 50 |
| Sekcja | 4.0 Intensywność wektora i biwektora |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Suwak wydłuża, skraca, odwraca albo gasi strzałkę i jej płaszczyznę. Kierunek zostaje, dopóki suwak nie stoi na zerze.

**B — student (TTS v4.0)**

> Skalowanie to suwak intensywności: λ = 2 wydłuża, 1/2 skraca, −1 odwraca, 0 gasi. Kierunek zostaje, gdy λ jest różne od zera.

**C — student+ (tom)**

> Suwak zmienia długość wektora i pole biwektora, a kierunek zostawia w spokoju. Od następnego kroku tę płaszczyznę złożymy z dwóch strzałek.

_Korekta (A / B / C / interakcja):_

---

### 4.1.01 — Macierz a⊗b

| | |
|---|---|
| Lp. | 7 / 50 |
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
| Lp. | 8 / 50 |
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
| Lp. | 9 / 50 |
| Sekcja | 4.1 Antysymetria i a∧b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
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
| Lp. | 10 / 50 |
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

> Dwie strzałki rozpinają ramkę (płaszczyznę). Szukamy trzeciej strzałki, która wystaje prosto z tej ramki.

**B — student (TTS v4.0)**

> Dwa wektory rozpinają płaszczyznę i równoległobok. Szukamy strzałki prostopadłej do obu.

**C — student+ (tom)**

> Ta macierz jest ściśle związana z płaszczyzną rozpiętą przez a i b. W kolejnych krokach omówimy tę relację. Płaszczyzna jest zorientowana — ma przód i tył. Jest biwektorem, tak jak płaszczyzna przypięta do wektora swobodnego, którą omawialiśmy wcześniej.

_Korekta (A / B / C / interakcja):_

---

### 4.1.05 — Biwektor a∧b i strzałka a×b

| | |
|---|---|
| Lp. | 11 / 50 |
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

> Ten biwektor też ma odpowiadającą mu strzałkę. Stoi ona prostopadle do powierzchni, a jej długość odpowiada polu rozpiętego równoległoboku. W R³ tę strzałkę nazywamy iloczynem wektorowym a i b i oznaczamy a×b.

_Korekta (A / B / C / interakcja):_

---

### 4.2.01 — Pole i długość — pokaz

| | |
|---|---|
| Lp. | 12 / 50 |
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
| Lp. | 13 / 50 |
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
| Lp. | 14 / 50 |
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

> Długość iloczynu zależy od kąta: |a×b| = |a| |b| sin α. Jest największa przy kącie prostym, a znika przy 0° i 180°. Ustaw wektory tak, aby ich iloczyn wektorowy był największy, a potem równy 0.

**C — student+ (tom)**

> Ustaw b tak, żeby równoległobok był jak największy, a potem, żeby był jak najmniejszy. Zwróć uwagę, jak silnie płaszczyzna-iloczyn zewnętrzny i strzałka-iloczyn wektorowy są ze sobą związane. Gdy kąt rośnie ku prostemu, pole i długość rosną. Gdy a i b są prawie równoległe, biwektor gaśnie.

_Korekta (A / B / C / interakcja):_

---

### 4.2.04 — Orientacja biwektora

| | |
|---|---|
| Lp. | 15 / 50 |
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

> Zamień kolejność strzałek. Wystająca strzałka odwraca się na drugą stronę ramki.

**B — student (TTS v4.0)**

> Zamień kolejność czynników. Wektor obraca się o sto osiemdziesiąt stopni, bo b×a = −(a×b).

**C — student+ (tom)**

> Zamień kolejność działania a×b na b×a. Wektor zmienia zwrot, czyli płaszczyzna zmienia orientację. Znowu widać antysymetrię: b×a = −(a×b).

_Korekta (A / B / C / interakcja):_

---

### 4.3.01 — Trzy składowe płaszczyzny

| | |
|---|---|
| Lp. | 16 / 50 |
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
| Lp. | 17 / 50 |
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

> Trzy kratki liczą trzy liczby strzałki.
> Osie idą w kółko, jak karuzela.
> X, potem Y, potem Z, i znowu X.
> Przy każdej kratce zostawiamy znak plus.
> 

**B — student (TTS v4.0)**

> Składowa x bierze kolumny Y i Z. Składowa y bierze kolumny Z i X. Składowa z bierze kolumny X i Y. Każdy wyznacznik stoi ze znakiem plus.

**C — student+ (tom)**

> Kolejność kolumn jest cyklem x, y, z.
> To trzy parzyste permutacje wskaźników.
> Każda dostaje znak plus.
> Resztę znaku tłumaczy krok o składowej y.
> 

_Korekta (A / B / C / interakcja):_

---

### 4.3.03 — Składowa X z cienia YZ

| | |
|---|---|
| Lp. | 18 / 50 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)ₓ = aᵧ b_z − a_z bᵧ = 4 |
| Po błędzie | — |

**A — młodzież**

> Na czerwonej ścianie YZ kratka daje 4. To pole cienia i pierwsza liczba wystającej strzałki.

**B — student (TTS v4.0)**

> Ściana YZ. Minor ze składowych Y i Z ma wyznacznik aᵧ b_z − a_z bᵧ = 4. Ta liczba jest zorientowanym polem cienia i składową (a×b)ₓ.

**C — student+ (tom)**

> Zaczniemy od ściany YZ. Macierz budujemy ze składowych Y i Z obu wektorów. Obliczamy iloczyny wyrazów na przekątnych i je od siebie odejmujemy — tak liczymy wyznacznik. Dla a = (1, 2, 0) i b = (0, 1, 2) wychodzi 4, i tyle wynosi zorientowane pole tego rzutu oraz (a×b)ₓ.

_Korekta (A / B / C / interakcja):_

---

### 4.3.04 — Składowa Y z cienia XZ

| | |
|---|---|
| Lp. | 19 / 50 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: macierz 3×3 na żywo; żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)_y = +(a_z b_x − a_x b_z) = −2 |
| Po błędzie | — |

**A — młodzież**

> Karuzela osi kręci się w jedną stronę.
> Po X jest Y. Po Y jest Z. Po Z wracamy do X.
> Przy Y bierzemy więc Z, a potem X.
> Gdyby wziąć X, a potem Z, karuzela kręciłaby się wstecz.
> Zamiana tych dwóch kolumn odwraca znak kratki.
> Minus znika.
> Zostaje plus, a liczba jest ta sama.
> 

**B — student (TTS v4.0)**

> Rozwinięcie Laplace'a przy j ma znak (−1) do potęgi 1+2, czyli −1. Minor kolumn X i Z stałby więc z minusem. Zamiana dwóch kolumn zmienia znak wyznacznika. Po zamianie zostaje minor kolumn Z i X, a przed nim stoi plus. (a×b)_y = a_z b_x − a_x b_z. Wynik liczbowy się nie zmienia.

**C — student+ (tom)**

> Składowa to suma ε_ijk a_j b_k.
> Symbol Leviego-Civity ε_ijk jest równy 1 dla parzystej permutacji, a −1 dla nieparzystej.
> Cykl 2, 3, 1 jest parzysty, więc przy y stoi plus.
> Permutacja 1, 3, 2 jest nieparzysta.
> Dlatego i×k = −j, a k×i = +j.
> Zamiana kolumn X i Z jest tą transpozycją.
> Minor |a_z a_x; b_z b_x| stoi ze znakiem plus.
> Układ jest prawoskrętny.
> 

_Korekta (A / B / C / interakcja):_

---

### 4.3.05 — Składowa Z z cienia XY

| | |
|---|---|
| Lp. | 20 / 50 |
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

> Na niebieskiej ścianie XY kratka daje 1. To pole cienia i trzecia liczba strzałki.

**B — student (TTS v4.0)**

> Ściana XY. Minor ze składowych X i Y ma wyznacznik aₓbᵧ − aᵧbₓ = 1. Ta liczba jest zorientowanym polem cienia i składową (a×b)_z.

**C — student+ (tom)**

> Pozostaje ściana XY. Bierzemy składowe X i Y obu wektorów i tworzymy z nich macierz. Wyznacznik aₓbᵧ − aᵧbₓ = 1, i tyle wynosi zorientowane pole trzeciego rzutu oraz (a×b)_z.

_Korekta (A / B / C / interakcja):_

---

### 4.3.06 — Trzy strzałki składowe

| | |
|---|---|
| Lp. | 21 / 50 |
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

> Trzy cienie mają pola 4, minus 2 i 1. Strzałki prostopadłe do ścian mają te długości i te zwroty.

**B — student (TTS v4.0)**

> Każda strzałka stoi prostopadle do swojej ściany. Jej długość to wartość bezwzględna pola cienia, a zwrot bierze się ze znaku. Stąd składowe 4, −2 i 1.

**C — student+ (tom)**

> Każdy z rzutów ma odpowiadającą mu prostopadłą strzałkę. Długość bierzemy z modułu wyznacznika, a zwrot ze znaku pola cienia. W tym przykładzie są to strzałki o długościach 4, 2 i 1.

_Korekta (A / B / C / interakcja):_

---

### 4.3.07 — Wskaż źródło składowych

| | |
|---|---|
| Lp. | 22 / 50 |
| Sekcja | 4.3 Trzy ściany, trzy det |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (comp-x, comp-y, comp-z). Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kolejność: X ← YZ, potem Y ← XZ, na końcu Z ← XY. |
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
| Lp. | 23 / 50 |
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
| Lp. | 24 / 50 |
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
| Lp. | 25 / 50 |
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

> Reguła Sarrusa dopisuje dwie pierwsze kolumny obok macierzy i zbiera iloczyny wzdłuż przekątnych. Wynik to ten sam wektor (4, −2, 1).

**C — student+ (tom)**

> Wyznacznik takiej macierzy możemy policzyć za pomocą tzw. reguły Sarrusa. Zaczynamy od przepisania dwóch pierwszych kolumn obok macierzy.

_Korekta (A / B / C / interakcja):_

---

### 4.3.11 — Trzy iloczyny S₊

| | |
|---|---|
| Lp. | 26 / 50 |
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
| Lp. | 27 / 50 |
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
| Lp. | 28 / 50 |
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
| Lp. | 29 / 50 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a×b = (4, −2, 1) / \|a×b\| = √(16+4+1) = √21 / a·b = 0+2+0 = 2,  cos α = 2/5 / sin α = √(21/25) = √21/5 / P = √5·√5·√21/5 = √21 |
| Po błędzie | — |

**A — młodzież**

> Długość wystającej strzałki to pole ramki. Przekątna tnie ramkę na pół — trójkąt ma połowę pola.

**B — student (TTS v4.0)**

> Długość a×b to √(16+4+1) = √21. To samo wychodzi z P = |a|·|b|·sin α, bo sin α = √21/5. Pole równoległoboku równa się długości a×b.

**C — student+ (tom)**

> Długość a×b liczymy ze wzoru na długość i dostajemy √21. Z iloczynu skalarnego wyznaczamy sinus kąta α między a i b, a potem pole P = |a|·|b|·sin α. Oba rachunki dają √21, więc długość a×b jest polem równoległoboku rozpiętego na tych wektorach. Przekątna dzieli go na dwa trójkąty o polu połowy.

_Korekta (A / B / C / interakcja):_

---

### 4.4.02 — Prostopadłość

| | |
|---|---|
| Lp. | 30 / 50 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (a×b)·a = 4·1 + (−2)·2 + 1·0 = 4−4+0 = 0 / (a×b)·b = 4·0 + (−2)·1 + 1·2 = 0−2+2 = 0 |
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
| Lp. | 31 / 50 |
| Sekcja | 4.4 Własności a×b |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: przełącznik a×b ↔ b×a; żywy wektor a×b; równoległobok; reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | b×a = (−4, 2, −1) / −(a×b) = (−4, 2, −1) / b×a = −(a×b) |
| Po błędzie | — |

**A — młodzież**

> Prawa dłoń: palce od pierwszej strzałki do drugiej, kciuk pokazuje wynik. Złóż strzałki na jedną linię — ramka znika, wystająca strzałka ma długość zero.

**B — student (TTS v4.0)**

> Zwrot ustalamy regułą prawej dłoni: palce zawijamy od a do b, a kciuk wskazuje a×b. Niezerowe wektory są równoległe wtedy i tylko wtedy, gdy a×b = 0. Zamiana kolejności daje b×a = −(a×b).

**C — student+ (tom)**

> Pozostała już tylko kwestia zwrotu wektora a×b — wyznaczamy go zgodnie z regułą prawej dłoni. Gdy palce zawijamy od wektora a do b, wyprostowany kciuk wskazuje zwrot a×b. Zobacz teraz, co się stanie, gdy odwrócimy kolejność działania. Teraz palce zawijamy od wektora b do wektora a, a wektor wynikowy odwraca zwrot — zgodnie z regułą antysymetrii: a×b = −(b×a).

_Korekta (A / B / C / interakcja):_

---

### 4.4.04 — Podsumowanie

| | |
|---|---|
| Lp. | 32 / 50 |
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

> Zapamiętaj trzy najważniejsze informacje: (1) długość a×b to pole równoległoboku rozpiętego na wektorach; (2) a×b jest prostopadły do a i do b; (3) zwrot ustala reguła prawej dłoni, a zamiana kolejności odwraca wektor. W następnym module dojdzie trzeci wektor c i iloczynem mieszanym policzymy objętość.

_Korekta (A / B / C / interakcja):_

---

### 4.i.01 — Strzałka z ramki

| | |
|---|---|
| Lp. | 33 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cel). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Wynik stoi prostopadle do ramki. |
| Wzór na tablicy | — |
| Po błędzie | a×b jest prostopadły do płaszczyzny a i b. |

**A — młodzież**

> Dwie strzałki leżą na planszy. Wskaż tę, która wystaje do góry.

**B — student (TTS v4.0)**

> Wskaż wektor a × b zgodny z regułą prawej dłoni.

**C — student+ (tom)**

> Wskaż kierunek a × b zgodny z regułą prawej dłoni.

_Korekta (A / B / C / interakcja):_

---

### 4.c.01 — Pole

| | |
|---|---|
| Lp. | 34 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 5; ○ 0; ○ 1. Scena: równoległobok; bez odczytów na żywo; tablica: Pole |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy kącie prostym sinus wynosi jeden. |

**A — młodzież**

> Dwie strzałki o długości 2 i 3 tworzą kąt prosty. Jakie pole ma rozpięta ramka?

**B — student (TTS v4.0)**

> |a × b| przy |a| = 2, |b| = 3, α = 90°.

**C — student+ (tom)**

> |a × b| = |a||b| sin θ = 6. Wskaż pole.

_Korekta (A / B / C / interakcja):_

---

### 4.c.02 — Równoległe

| | |
|---|---|
| Lp. | 35 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wektor zerowy; ○ suma a + b; ○ iloczyn skalarny; ○ wersor k. Scena: bez odczytów na żywo; tablica: Równoległe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ramka z dwóch równoległych strzałek nie ma pola. |

**A — młodzież**

> Dwie strzałki leżą na jednej prostej. Jaki jest ich iloczyn wektorowy?

**B — student (TTS v4.0)**

> a × b przy sin α = 0.

**C — student+ (tom)**

> sin 0° = 0, więc a × b = 0. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 4.i.02 — Równoległe

| | |
|---|---|
| Lp. | 36 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 37 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wzdłuż osi z; ○ wzdłuż osi x; ○ wzdłuż a; ○ wzdłuż b. Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo; tablica: Kierunek |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Strzałka wyniku wystaje z ramki. |

**A — młodzież**

> Ramka leży na płaszczyźnie stołu. W którą stronę sterczy iloczyn wektorowy przy prawej dłoni?

**B — student (TTS v4.0)**

> Kierunek a × b dla ramki w płaszczyźnie xy.

**C — student+ (tom)**

> Prawa dłoń: palce od a do b, kciuk daje zwrot. Wskaż oś.

_Korekta (A / B / C / interakcja):_

---

### 4.c.04 — Antysymetria

| | |
|---|---|
| Lp. | 38 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −(a × b); ○ a × b; ○ a · b; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Antysymetria |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zamiana kolejności odwraca zwrot. |

**A — młodzież**

> Znasz a × b. Czemu równa się b × a?

**B — student (TTS v4.0)**

> Czemu równy jest iloczyn b × a?

**C — student+ (tom)**

> b × a = −(a × b). Wskaż związek.

_Korekta (A / B / C / interakcja):_

---

### 4.i.03 — i × j

| | |
|---|---|
| Lp. | 39 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 40 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 41 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 4; ○ 8; ○ 2; ○ 0. Scena: równoległobok; bez odczytów na żywo; tablica: Sinus |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole to iloczyn długości i sinusa kąta. |

**A — młodzież**

> a = (4, 0, 0), b = (√3, 1, 0). |a| = 4, |b| = 2, kąt 30°. Jakie jest pole ramki?

**B — student (TTS v4.0)**

> a = (4, 0, 0), b = (√3, 1, 0). Oblicz |a × b|.

**C — student+ (tom)**

> a = (4, 0, 0), b = (√3, 1, 0). sin 30° = 1/2, więc 4·2·1/2 = 4. Wskaż pole.

_Korekta (A / B / C / interakcja):_

---

### 4.i.04 — Iloczyn z samym sobą

| | |
|---|---|
| Lp. | 42 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 43 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 44 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2k; ○ k; ○ 0; ○ a. Scena: równoległobok; bez odczytów na żywo; tablica: Liczba przed strzałką |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczbę wolno wyjąć przed krzyżyk. |

**A — młodzież**

> (2a) × b przy a × b = k. Jaki jest wynik?

**B — student (TTS v4.0)**

> Dla a = i oraz b = j oblicz (2a) × b.

**C — student+ (tom)**

> 2(a × b) = 2k. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 4.i.05 — Prostopadły do a

| | |
|---|---|
| Lp. | 45 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 46 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 47 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 48 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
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
| Lp. | 49 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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

### 4.c.12 — Typ wyniku

| | |
|---|---|
| Lp. | 50 / 50 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wektor (pseudowektor); ○ skalar (liczba); ○ kąt; ○ macierz 3×3. Scena: równoległobok; bez odczytów na żywo; tablica: Typ wyniku |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole jest długością tej strzałki, a zwrot daje prawa dłoń. |

**A — młodzież**

> Iloczyn wektorowy dwóch przemieszczeń daje pole. Jakiego typu wielkością jest sam wynik a × b?

**B — student (TTS v4.0)**

> Jakim obiektem jest wynik iloczynu wektorowego a × b?

**C — student+ (tom)**

> Wynik ma zwrot i długość równą polu. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 5 — Iloczyn mieszany

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Ważny Wiktor, Valellis Mateusz, Uziembło Kacper

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `5.1.01` | 5.1 Wstęp do iloczynu mieszanego | Trzy wektory i wzór | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (a, b, c). Scena: bez odczytów na żywo | tak | tak |
| `5.1.02` | 5.1 Wstęp do iloczynu mieszanego | Równoległościan | goal | `quiz` | wybierz odpowiedź: ○ a = (1, 0, 0) b = (0, 3, 0) c = (0, 0, 4); ○ a = (0, 0, 1) b = (0, 4, 0) c = (3, 0, 0); ○ a = (0, 1, 0) b = (3, 0, 0) c = (0, 0, 4); ✓ a = (0, 0, 1) b = (3, 0, 0) c = (0, 4, 0); ○ a = (0, 0, 1) b = (3, 0, 0) c = (0, −4, 0); ○ a = (0, 0, −1) b = (−3, 0, 0) c = (0, 4, 0). Scena: równoległobok; równoległościan; bez odczytów na żywo; tablica: Wektory | tak | tak |
| `5.2.01` | 5.2 Równoległościan — kąty proste | Zbuduj podstawę | goal | `quiz` | wybierz odpowiedź: ✓ (0, 3, 0); ○ (0, 0, 3); ○ (3, 0, 0); ○ (0, −3, 0). Scena: równoległobok; bez odczytów na żywo; tablica: Iloczyn wektorowy | tak | tak |
| `5.2.02` | 5.2 Równoległościan — kąty proste | Wektor pola a×b | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (axb, bivector-axb). Scena: bez odczytów na żywo | tak | tak |
| `5.2.03` | 5.2 Równoległościan — kąty proste | Zbuduj równoległościan | goal | `place` | przenieś punkt do celu (lid-handle → (0, 4, 0), tolerancja 0.55). Scena: równoległobok; bez odczytów na żywo; ślizg punktu: lid-handle; strefa przyciągania (1) | tak | tak |
| `5.2.04` | 5.2 Równoległościan — kąty proste | V = (a×b)·c | goal | `quiz` | wybierz odpowiedź: ✓ 12; ○ 7; ○ 3; ○ −12. Scena: żywy wektor a×b; równoległobok; równoległościan; bez odczytów na żywo; tablica: Iloczyn mieszany | tak | tak |
| `5.3.01` | 5.3 Nachylone wektory | c nachylone | goal | `triple-volume` | ustaw objętość od 7 do 8 (band). Scena: żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
| `5.3.02` | 5.3 Nachylone wektory | Długość i kierunek | goal | `triple-volume` | ustaw 24 < V < 26 (band). Scena: żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
| `5.3.03` | 5.3 Nachylone wektory | Narysuj wysokość | goal | `touch` | dotknij wskazany obiekt (id: height). Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.3.04` | 5.3 Nachylone wektory | V = (a×b)·c | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.3.05` | 5.3 Nachylone wektory | Objętość maksymalna | goal | `triple-volume` | obróć c aż cosinus wynosi 1 (max). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.3.06` | 5.3 Nachylone wektory | V o połowę | goal | `triple-volume` | obróć c aż V ≈ Vmax/2 (half). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | — |
| `5.3.07` | 5.3 Nachylone wektory | Wektory komplanarne | goal | `triple-volume` | ustaw S ≈ 0 (koplanarność) (zero). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.3.08` | 5.3 Nachylone wektory | Ujemny iloczyn mieszany | goal | `triple-volume` | obróć c aż S < 0 (negative). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) | tak | tak |
| `5.4.01` | 5.4 Czworościan 1/6 | Przekrój po przekątnej | goal | `touch` | dotknij wskazany obiekt (id: cut). Scena: równoległościan | tak | tak |
| `5.4.02` | 5.4 Czworościan 1/6 | Dwie równe połówki | goal | `moved-any` | zmień położenie dowolnego wektora. Scena: równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
| `5.4.03` | 5.4 Czworościan 1/6 | Graniastosłup i ostrosłup | explore | `touch` | dotknij wskazany obiekt (id: tips). Scena: równoległościan | tak | tak |
| `5.4.04` | 5.4 Czworościan 1/6 | Trzy ostrosłupy | goal | `touch-all` | dotknij wszystkie wskazane obiekty (solid-a, solid-b, solid-c). Scena: równoległościan | tak | tak |
| `5.4.05` | 5.4 Czworościan 1/6 | 1 → 1/2 → 1/6 | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (solid-1, solid-half, solid-sixth). Scena: równoległościan | tak | tak |
| `5.5.01` | 5.5 Wyznacznik macierzy | Wyznacznik ze współrzędnych | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple) | tak | tak |
| `5.5.02` | 5.5 Wyznacznik macierzy | Sarrus i objętość 15 | goal | `moved-any` | zmień położenie dowolnego wektora. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple); siatka całkowita; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
| `5.5.03` | 5.5 Wyznacznik macierzy | Kolejność wektorów | goal | `permutation` | wypróbuj 4 kolejności. Scena: tablica 6 permutacji; żywy wektor a×b; równoległobok; równoległościan | tak | tak |
| `5.5.04` | 5.5 Wyznacznik macierzy | Koplanarność | goal | `triple-volume` | ustaw S ≈ 0 (koplanarność) (zero). Scena: tablica 6 permutacji; żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) | tak | tak |
| `5.6.01` | 5.6 Podsumowanie | Dwa sposoby, jedna liczba | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; reguła prawej dłoni | tak | tak |
| `5.c.01` | Ćwiczenia | Równoległościan na prostopadłych krawędziach | goal | `quiz` | wybierz odpowiedź: ○ 1; ✓ 6; ○ 2; ○ 3. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.c.02` | Ćwiczenia | Równoległościan na dłuższych krawędziach | goal | `quiz` | wybierz odpowiedź: ○ 4; ✓ 24; ○ 8; ○ 2. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.t.01` | Ćwiczenia | Równoległościan na ukośnych krawędziach | goal | `quiz` | wybierz odpowiedź: ○ 2; ✓ 12; ○ 6; ○ 1. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.c.04` | Ćwiczenia | Czworościan o objętości 1 | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 6; ○ 2; ○ 3. Scena: bez odczytów na żywo | — | — |
| `5.t.02` | Ćwiczenia | Czworościan o objętości 4 | goal | `quiz` | wybierz odpowiedź: ✓ 4; ○ 24; ○ 12; ○ 2. Scena: bez odczytów na żywo | — | — |
| `5.t.03` | Ćwiczenia | Czworościan na ukośnej trójce | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 12; ○ 6; ○ 4. Scena: bez odczytów na żywo | — | — |
| `5.t.04` | Ćwiczenia | Czworościan o objętości 3 | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 18; ○ 6; ○ 9. Scena: bez odczytów na żywo | — | — |
| `5.c.07` | Ćwiczenia | Współpłaszczyznowość | goal | `quiz` | wybierz odpowiedź: ✓ a · (b × c) = 0; ○ a · b = 1; ○ \|a × b\| = 1; ○ a + b + c = 0. Scena: bez odczytów na żywo | — | — |

### Karty kroków (A / B / C)

### 5.1.01 — Trzy wektory i wzór

| | |
|---|---|
| Lp. | 1 / 32 |
| Sekcja | 5.1 Wstęp do iloczynu mieszanego |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (a, b, c). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kolejność: a, potem b, na końcu c. |
| Wzór na tablicy | — |
| Po błędzie | Dotykaj kolejno a, b i c. |

**A — młodzież**

> Trzem strzałkom dajemy jedną liczbę: najpierw wystająca z dwóch, potem „ile trzecia idzie w tę stronę”. Dotknij kolejno a, b i c.

**B — student (TTS v4.0)**

> Iloczyn mieszany dotyczy trzech wektorów i zapisujemy go jako (a×b)·c. Najpierw iloczyn wektorowy, potem mnożenie skalarne przez trzeci wektor. Dotknij kolejno a, b i c.

**C — student+ (tom)**

> Iloczyn mieszany dotyczy trzech wektorów w R³ i zapisujemy go jako (a×b)·c. Najpierw tworzymy iloczyn wektorowy, a potem mnożymy go skalarnie przez trzeci wektor. Dotknij kolejno a, b i c.

_Korekta (A / B / C / interakcja):_

---

### 5.1.02 — Równoległościan

| | |
|---|---|
| Lp. | 2 / 32 |
| Sekcja | 5.1 Wstęp do iloczynu mieszanego |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ a = (1, 0, 0) b = (0, 3, 0) c = (0, 0, 4); ○ a = (0, 0, 1) b = (0, 4, 0) c = (3, 0, 0); ○ a = (0, 1, 0) b = (3, 0, 0) c = (0, 0, 4); ✓ a = (0, 0, 1) b = (3, 0, 0) c = (0, 4, 0); ○ a = (0, 0, 1) b = (3, 0, 0) c = (0, −4, 0); ○ a = (0, 0, −1) b = (−3, 0, 0) c = (0, 4, 0). Scena: równoległobok; równoległościan; bez odczytów na żywo; tablica: Wektory |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Porównaj każdą strzałkę z osiami. Najpierw a, potem b, na końcu c. |

**A — młodzież**

> Trzy strzałki, które nie leżą na jednej kartce, robią pudełko. Ta liczba mówi, jak jest duże. Minus znaczy tylko „na drugą stronę”.

**B — student (TTS v4.0)**

> Trzy wektory wyznaczają równoległościan. Jeżeli nie leżą w jednej płaszczyźnie, objętość jest niezerowa. Z a i b powstaje podstawa, a c wyznacza trzeci kierunek. Ta liczba to zorientowana objętość równoległościanu, a geometryczna jest jej wartością bezwzględną. Który zapis podaje wektory a, b i c?

**C — student+ (tom)**

> Trzy wektory w przestrzeni wyznaczają równoległościan. Z a i b tworzymy podstawę, a c wyznacza trzeci kierunek i drugą podstawę. Iloczyn mieszany (a×b)·c daje zorientowaną objętość. Jej wartość bezwzględna jest geometryczną objętością bryły.

_Korekta (A / B / C / interakcja):_

---

### 5.2.01 — Zbuduj podstawę

| | |
|---|---|
| Lp. | 3 / 32 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 4 / 32 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (axb, bivector-axb). Scena: bez odczytów na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a×b = (0, 3, 0) / \|a×b\| = 3 |
| Po błędzie | Najpierw a×b, potem biwektor. |

**A — młodzież**

> Strzałka wystająca z ramki ma długość równą polu dna. Tu ta długość wynosi 3.

**B — student (TTS v4.0)**

> Zorientowane pole podstawy wyraża a×b. Długość tej strzałki to geometryczne pole równoległoboku, a zwrot odpowiada orientacji. Najpierw dotknij a×b, potem jego biwektor.

**C — student+ (tom)**

> Wiesz już, że zorientowane pole tego równoległoboku jest wyrażone przez iloczyn wektorowy a×b. Jego wynikiem jest wektor o długości równej geometrycznemu polu równoległoboku i zwrocie odpowiadającemu jego orientacji.

_Korekta (A / B / C / interakcja):_

---

### 5.2.03 — Zbuduj równoległościan

| | |
|---|---|
| Lp. | 5 / 32 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (lid-handle → (0, 4, 0), tolerancja 0.55). Scena: równoległobok; bez odczytów na żywo; ślizg punktu: lid-handle; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć zieloną ramkę i przesuń ją wzdłuż c aż do grotu. |
| Wzór na tablicy | a×b = (0, 3, 0) / c = (0, 4, 0) / (a×b) · c = 0 + 12 + 0 = 12 / V = 12 |
| Po błędzie | — |

**A — młodzież**

> Przenieś kopię ramki na koniec trzeciej strzałki. W ten sposób powstaje pudełko. Przykład: 2, 3 i 4 dają 24 — tu 3 razy 4 daje 12.

**B — student (TTS v4.0)**

> Przenieś kopię podstawy na drugi koniec wektora c. Powstaje równoległościan. Gdy c jest prostopadłe do podstawy, jest to graniastosłup prosty, a długość c jest jego wysokością.

**C — student+ (tom)**

> Przenieś kopię podstawy na drugi koniec wektora c. W ten sposób powstaje równoległościan. Gdy c jest prostopadły do podstawy, jest to graniastosłup prosty, a długość c jest jego wysokością.

_Korekta (A / B / C / interakcja):_

---

### 5.2.04 — V = (a×b)·c

| | |
|---|---|
| Lp. | 6 / 32 |
| Sekcja | 5.2 Równoległościan — kąty proste |
| Tryb | goal |
| Cel (silnik) | `quiz` |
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
| Lp. | 7 / 32 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | ustaw objętość od 7 do 8 (band). Scena: żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Pociągnij grot. Pudełko powiększa się albo spłaszcza — liczba zmienia się od razu. Teraz trzecia strzałka jest nachylona.

**B — student (TTS v4.0)**

> Iloczyn mieszany oznacza objętość, również dla wektorów nie prostopadłych. Zmień położenie dowolnego wektora tak, aby ta objętość spadła o połowę.

**C — student+ (tom)**

> Dla pochyłych wektorów iloczyn mieszany nadal oznacza objętość: pole podstawy razy rzut c na kierunek a×b. Porusz wektorami; V liczy się na żywo.

_Korekta (A / B / C / interakcja):_

---

### 5.3.02 — Długość i kierunek

| | |
|---|---|
| Lp. | 8 / 32 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | ustaw 24 < V < 26 (band). Scena: żywy wektor a×b; równoległobok; równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Znowu budujemy ramkę z dwóch strzałek. Wystająca strzałka ma długość 5.

**B — student (TTS v4.0)**

> Możesz zmienić długość i kierunek każdego z trzech wektorów. Znajdź ich konfigurację, dla której wartość iloczynu mieszanego wynosi około 25.

**C — student+ (tom)**

> Znowu zacznij od podstawy — równoległoboku rozpiętego na wektorach a i b. Jego zorientowane pole nadal jest wyrażone przez iloczyn wektorowy a×b.

_Korekta (A / B / C / interakcja):_

---

### 5.3.03 — Narysuj wysokość

| | |
|---|---|
| Lp. | 9 / 32 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: height). Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Trzecia strzałka jest nachylona, więc wysokość to jej cień na wystającą strzałkę. Narysuj ten cień na dno.

**B — student (TTS v4.0)**

> Rzut wektora c na iloczyn wektorowy a×b to nic innego jak wysokość równoległościanu. Jej wartość wyliczamy korzystając z cosinusa kąta zawartego pomiędzy wektorem c i a×b. Wskaż odpowiedni odcinek.

**C — student+ (tom)**

> Wektor c nie jest już wysokością tej bryły, ale jej nachyloną krawędzią boczną. Dlatego korzystamy z iloczynu skalarnego i otrzymujemy rzut wektora c na kierunek a×b, czyli prostopadły do podstawy. Narysuj wysokość biegnącą z końca c prostopadle na podstawę.

_Korekta (A / B / C / interakcja):_

---

### 5.3.04 — V = (a×b)·c

| | |
|---|---|
| Lp. | 10 / 32 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ta sama liczba: pole ramki razy wysokość (cień). Tu pudełko ma objętość 15.

**B — student (TTS v4.0)**

> Reasumując, iloczyn mieszany mnoży pole podstawy i wysokość, będącą rzutem wektora c na kierunek prostopadły do podstawy. Wartość ta zależy od cosinusa kąta. Tu V = 15.

**C — student+ (tom)**

> Iloczyn skalarny łączy zorientowane pole podstawy z rzutem wektora c na kierunek normalny. Otrzymujemy S, czyli zorientowaną objętość równoległościanu. Jej wartość bezwzględna jest geometryczną objętością bryły.

_Korekta (A / B / C / interakcja):_

---

### 5.3.05 — Objętość maksymalna

| | |
|---|---|
| Lp. | 11 / 32 |
| Sekcja | 5.3 Nachylone wektory |
| Tryb | goal |
| Cel (silnik) | `triple-volume` |
| Interakcja | obróć c aż cosinus wynosi 1 (max). Scena: żywy wektor a×b; równoległobok; równoległościan; c: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot c i obracaj, aż strzałka a×b i c będą prawie równoległe. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Obróć trzecią strzałkę, aż pudełko będzie największe. Największe jest, gdy stoi prosto na ramce.

**B — student (TTS v4.0)**

> Obróć c tak, żeby bryła miała jak największą objętość. Dzieje się tak, gdy c jest prostopadłe do podstawy i cosinus kąta wynosi 1.

**C — student+ (tom)**

> Długości wektorów pozostają stałe. Obróć c tak, żeby bryła miała jak największą objętość. Dzieje się tak, gdy jest on prostopadły do podstawy — cos α wynosi wtedy 1. Gdy c przechyla się od kierunku prostopadłego w stronę płaszczyzny podstawy, α rośnie od 0° do 90°, a geometryczna objętość maleje do zera.

_Korekta (A / B / C / interakcja):_

---

### 5.3.06 — V o połowę

| | |
|---|---|
| Lp. | 12 / 32 |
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
| Lp. | 13 / 32 |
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
| Lp. | 14 / 32 |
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

> Obróć c na drugą stronę płaszczyzny podstawy. Kąt z kierunkiem a×b robi się rozwarty, cosinus jest ujemny i iloczyn mieszany zmienia znak. Geometryczna objętość zostaje wartością.

**C — student+ (tom)**

> Obróć wektor c tak, żeby przeszedł na drugą stronę płaszczyzny podstawy — kąt pomiędzy wektorem c a kierunkiem a×b będzie wtedy rozwarty, a cos α będzie ujemny. Cały iloczyn mieszany również zmienił znak na minus. Geometryczna objętość nadal jest wartością bezwzględną iloczynu mieszanego. Zmiana znaku oznacza zmianę orientacji uporządkowanej trójki wektorów.

_Korekta (A / B / C / interakcja):_

---

### 5.4.01 — Przekrój po przekątnej

| | |
|---|---|
| Lp. | 15 / 32 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: cut). Scena: równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Najpierw grot a, potem grot b. Po obu dotknięciach bryła sama się rozsuwa. |
| Wzór na tablicy | — |
| Po błędzie | Najpierw a, potem b. |

**A — młodzież**

> Wróćmy do plusa. Przekątna łączy groty a i b. Dotknij ich po kolei, a pudełko przetnie się na pół.

**B — student (TTS v4.0)**

> Przekątna podstawy łączy groty wektorów a i b. Razem z krawędzią równoległościanu tworzy płaszczyznę przecięcia bryły na pół. Przecięcie tworzy dwa graniastosłupy. Dotknij płaszczyznę cięcia.

**C — student+ (tom)**

> Wróćmy do przypadku dodatniego. Taką bryłę możemy podzielić na mniejsze części. Dotknij grotów a i b. Przekątna podstawy wyznacza cięcie, a równoległościan rozpada się na dwa graniastosłupy o trójkątnej podstawie.

_Korekta (A / B / C / interakcja):_

---

### 5.4.02 — Dwie równe połówki

| | |
|---|---|
| Lp. | 16 / 32 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `moved-any` |
| Interakcja | zmień położenie dowolnego wektora. Scena: równoległościan; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dwie połówki mają trójkątne dna o tym samym polu i tę samą wysokość. Każda to połowa pudełka.

**B — student (TTS v4.0)**

> Przekątna dzieli równoległobok podstawy na dwa trójkąty o równym polu. Oba graniastosłupy mają tę samą wysokość, więc każdy ma połowę objętości równoległościanu. Zmień położenie wektorów i zaobserwuj zmiany objętości.

**C — student+ (tom)**

> Przekątna podstawy przepoławia pole równoległoboku. Graniastosłup o trójkątnej podstawie ma objętość równą polu trójkąta razy wysokość, czyli połowę wartości bezwzględnej iloczynu mieszanego.

_Korekta (A / B / C / interakcja):_

---

### 5.4.03 — Graniastosłup i ostrosłup

| | |
|---|---|
| Lp. | 17 / 32 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | explore |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: tips). Scena: równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zostaje jedna połówka. Ostrosłup na tym samym trójkącie i o tej samej wysokości ma jedną trzecią tej połówki, czyli jedną szóstą pudełka.

**B — student (TTS v4.0)**

> Objętość graniastosłupa o trójkątnej podstawie to pole podstawy razy wysokość, czyli połowa objętości równoległościanu. Ostrosłup o tej samej podstawie i tej samej wysokości ma jedną trzecią tej objętości. Dlatego czworościan rozpięty na wektorach a, b i c ma jedną szóstą objętości równoległościanu.

**C — student+ (tom)**

> Graniastosłup trójkątny ma objętość połowy |(a×b)·c|. Ostrosłup o podstawie tego trójkąta i o tej samej wysokości ma jedną trzecią objętości graniastosłupa, czyli jedną szóstą. To czworościan zbudowany na a, b i c.

_Korekta (A / B / C / interakcja):_

---

### 5.4.04 — Trzy ostrosłupy

| | |
|---|---|
| Lp. | 18 / 32 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (solid-a, solid-b, solid-c). Scena: równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij O oraz grotów a, b i c. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Połówka rozpada się na trzy ostrosłupy o tej samej wielkości. Różowy stoi na a, b i c. Dotknij O oraz grotów.

**B — student (TTS v4.0)**

> Połówka rozpada się na trzy ostrosłupy o tej samej wielkości. Różowy stoi na a, b i c. Dotknij trzy ostrosłupy.

**C — student+ (tom)**

> Trzy ostrosłupy wypełniają graniastosłup bez szczelin i mają tę samą objętość. Czworościan na a, b i c jest jednym z nich. Dotknij jego wierzchołków.

_Korekta (A / B / C / interakcja):_

---

### 5.4.05 — 1 → 1/2 → 1/6

| | |
|---|---|
| Lp. | 19 / 32 |
| Sekcja | 5.4 Czworościan 1/6 |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (solid-1, solid-half, solid-sixth). Scena: równoległościan |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Kolejność: 1, potem 1/2, na końcu 1/6. |
| Wzór na tablicy | — |
| Po błędzie | Kolejność: najpierw całość (1), potem połowa, na końcu czworościan 1/6. |

**A — młodzież**

> Dotknij brył 1, ½ i ⅙. Piramidka to jedna szósta pudełka.

**B — student (TTS v4.0)**

> Najpierw całość, potem połowa graniastosłupa, na końcu ostrosłup. Dotknij kolejno 1, 1/2 i 1/6.

**C — student+ (tom)**

> Najpierw podzieliliśmy objętość przez dwa, potem przez trzy. Czworościan ma jedną szóstą objętości równoległościanu z iloczynu mieszanego. Dotknij kolejno brył: 1, 1/2, 1/6.

_Korekta (A / B / C / interakcja):_

---

### 5.5.01 — Wyznacznik ze współrzędnych

| | |
|---|---|
| Lp. | 20 / 32 |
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

> Tę samą liczbę można obliczyć za pomocą tabeli, czyli macierzy. Nie będziemy teraz jej rozwiązywać — wystarczy wiedzieć, że daje ona ten sam wynik.

**C — student+ (tom)**

> Podobnie jak przy iloczynie wektorowym, iloczyn mieszany liczymy jako wyznacznik macierzy o wierszach a, b i c. Znasz już regułę Sarrusa. Spójrz na obliczenia na tablicy.

_Korekta (A / B / C / interakcja):_

---

### 5.5.02 — Sarrus i objętość 15

| | |
|---|---|
| Lp. | 21 / 32 |
| Sekcja | 5.5 Wyznacznik macierzy |
| Tryb | goal |
| Cel (silnik) | `moved-any` |
| Interakcja | zmień położenie dowolnego wektora. Scena: żywy wektor a×b; równoległobok; równoległościan; schemat Sarrusa (triple); siatka całkowita; a: przeciągnij grot (kierunek i długość); b: przeciągnij grot (kierunek i długość); c: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Z tabeli wychodzi 15 — tyle samo co z pudełka.

**B — student (TTS v4.0)**

> Do wyliczenia wyznacznika wykorzystujemy widoczną na tablicy regułę Sarrusa. Wynik to ta sama zorientowana objętość. Zmień położenie wektorów i przeanalizuj obliczenia na tablicy.

**C — student+ (tom)**

> Wynik to zorientowana objętość bryły — to samo S, które liczyliśmy za pomocą iloczynu mieszanego jako pole podstawy razy wysokość. Oba zapisy dają nam ten sam wynik — 15. Minory 2×2 w rozwinięciu reguły Sarrusa to składowe iloczynu wektorowego, które pojawiły się w poprzednim rozdziale.

_Korekta (A / B / C / interakcja):_

---

### 5.5.03 — Kolejność wektorów

| | |
|---|---|
| Lp. | 22 / 32 |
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

> Znak objętości zależy od wzajemnego położenia wektorów c i a×b. Jeżeli wektory te mają ten sam zwrot, to znak jest dodatni. Gdy są przeciwne, mamy znak ujemny. Znak zmienia się przy cyklicznym przestawieniu kolejności działania. Dwie zamiany dają plus, jedna — minus. Wypróbuj cztery konfiguracje kolejności działań i zwróć uwagę na zwroty wektorów i wynikowy znak działania.

**C — student+ (tom)**

> Przesunięcie cykliczne znaku nie zmienia. Parzysta liczba zamian daje plus, nieparzysta — minus. Naciskając przyciski zmieniasz kolejność wektorów. Wypróbuj 4 różne konfiguracje.

_Korekta (A / B / C / interakcja):_

---

### 5.5.04 — Koplanarność

| | |
|---|---|
| Lp. | 23 / 32 |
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

> Komplanarność trzech wektorów oznacza, że leżą w jednej płaszczyźnie, czyli są współpłaszczyznowe. Ustaw c w płaszczyźnie wyznaczonej przez a i b. Objętość bryły i iloczyn mieszany wynoszą wtedy zero niezależnie od kolejności wykonania działania.

**C — student+ (tom)**

> Współpłaszczyznowość punktów A, B, C, D jest równoważna komplanarności wektorów AB, AC i AD, czyli [AB, AC, AD] = 0. Ustaw c w płaszczyźnie a i b — objętość i iloczyn mieszany wynoszą wtedy zero.

_Korekta (A / B / C / interakcja):_

---

### 5.6.01 — Dwa sposoby, jedna liczba

| | |
|---|---|
| Lp. | 24 / 32 |
| Sekcja | 5.6 Podsumowanie |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b; równoległobok; równoległościan; reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Jedna liczba opisuje trójkę. Jej wielkość to objętość, zero — wszystko leży płasko. Koniec kursu. Brawo!

**B — student (TTS v4.0)**

> Reasumując, iloczyn mieszany opisuje wzajemną relację trzech wektorów. Jej wartość bezwzględna to objętość, a zero oznacza, że wektory leżą w jednej płaszczyźnie. Na tym kończymy preliminaria matematyczne z algebry wektorowej na kursie mechaniki ogólnej. Gratulacje!

**C — student+ (tom)**

> Na tym kończymy ten krótki kurs. Przeszliśmy od układu dwuwymiarowego do trójwymiarowego, przez wektory, aż do iloczynów skalarnego, wektorowego i mieszanego. Zero iloczynu mieszanego to komplanarność, a wartość bezwzględna to objętość. Gratulacje!

_Korekta (A / B / C / interakcja):_

---

### 5.c.01 — Równoległościan na prostopadłych krawędziach

| | |
|---|---|
| Lp. | 25 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 1; ✓ 6; ○ 2; ○ 3. Scena: równoległościan; bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To objętość całego równoległościanu, czyli wartość bezwzględna iloczynu mieszanego. |

**A — młodzież**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.c.02 — Równoległościan na dłuższych krawędziach

| | |
|---|---|
| Lp. | 26 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 4; ✓ 24; ○ 8; ○ 2. Scena: równoległościan; bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Szukana liczba to wartość bezwzględna iloczynu mieszanego. |

**A — młodzież**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.t.01 — Równoległościan na ukośnych krawędziach

| | |
|---|---|
| Lp. | 27 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 2; ✓ 12; ○ 6; ○ 1. Scena: równoległościan; bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wektory nie są prostopadłe. Objętość równoległościanu to wartość bezwzględna iloczynu mieszanego. |

**A — młodzież**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość równoległościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.c.04 — Czworościan o objętości 1

| | |
|---|---|
| Lp. | 28 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 6; ○ 2; ○ 3. Scena: bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Bryła na rysunku jest czworościanem, nie całym pudełkiem. |

**A — młodzież**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.t.02 — Czworościan o objętości 4

| | |
|---|---|
| Lp. | 29 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 4; ○ 24; ○ 12; ○ 2. Scena: bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna szósta iloczynu mieszanego. |

**A — młodzież**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.t.03 — Czworościan na ukośnej trójce

| | |
|---|---|
| Lp. | 30 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 12; ○ 6; ○ 4. Scena: bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To czworościan rozpięty na a, b i c. |

**A — młodzież**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.t.04 — Czworościan o objętości 3

| | |
|---|---|
| Lp. | 31 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 18; ○ 6; ○ 9. Scena: bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna szósta objętości równoległościanu na tych krawędziach. |

**A — młodzież**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**B — student (TTS v4.0)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

**C — student+ (tom)**

> Jaka będzie objętość czworościanu rozpiętego na wektorach a, b i c?

_Korekta (A / B / C / interakcja):_

---

### 5.c.07 — Współpłaszczyznowość

| | |
|---|---|
| Lp. | 32 / 32 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ a · (b × c) = 0; ○ a · b = 1; ○ \|a × b\| = 1; ○ a + b + c = 0. Scena: bez odczytów na żywo |
| A ≠ B | nie |
| B ≠ C | nie |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Objętość zero oznacza, że trzy wektory leżą w jednej płaszczyźnie. |

**A — młodzież**

> Jak brzmi warunek współpłaszczyznowości a, b i c?

**B — student (TTS v4.0)**

> Jak brzmi warunek współpłaszczyznowości a, b i c?

**C — student+ (tom)**

> Jak brzmi warunek współpłaszczyznowości a, b i c?

_Korekta (A / B / C / interakcja):_

---

## Lekcja 6 — Dynamika układu brył sztywnych

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `6.1.01` | 6.1 Lokalizacja sił | Dziewięć brył | goal | `continue` | przeczytaj i idź dalej | tak | tak |
| `6.1.02` | 6.1 Lokalizacja sił | Nici i kategorie sił | goal | `quiz` | wybierz odpowiedź: ○ 7; ○ 8; ✓ 9; ○ 11 | tak | tak |
| `6.1.03` | 6.1 Lokalizacja sił | Diagram klocka 1 | goal | `touch` | dotknij wskazany obiekt (id: fbd-1) | tak | tak |
| `6.1.04` | 6.1 Lokalizacja sił | Diagram walca 2 | goal | `touch` | dotknij wskazany obiekt (id: fbd-2) | tak | tak |
| `6.1.05` | 6.1 Lokalizacja sił | Diagramy brył 3–9 | goal | `touch-all` | dotknij wszystkie wskazane obiekty (fbd-3, fbd-4, fbd-5, fbd-6, fbd-7, fbd-8, fbd-9) | tak | tak |
| `6.2.01` | 6.2 Lokalizacja przyspieszeń | Przyspieszenia brył | goal | `touch-all` | dotknij wszystkie wskazane obiekty (accel-1, accel-2, accel-3, accel-4, accel-5, accel-6, accel-7, accel-8, accel-9) | tak | tak |
| `6.3.01` | 6.3 Zliczenie równań sił | Ile równań dynamiki | goal | `quiz` | wybierz odpowiedź: ○ 18; ✓ 21; ○ 27; ○ 31 | tak | tak |
| `6.4.01` | 6.4 Równania brył | Klocek 1 | goal | `touch` | dotknij wskazany obiekt (id: body-1) | tak | tak |
| `6.4.02` | 6.4 Równania brył | Walec 2 | goal | `touch` | dotknij wskazany obiekt (id: body-2) | tak | tak |
| `6.4.03` | 6.4 Równania brył | Koła i zwisy | goal | `touch` | dotknij wskazany obiekt (id: body-7) | tak | tak |
| `6.5.01` | 6.5 Równania tarcia | Tarcie klocka i walca | goal | `touch` | dotknij wskazany obiekt (id: body-1) | tak | tak |
| `6.6.01` | 6.6 Zliczenie równań więzów | Pary brył | goal | `quiz` | wybierz odpowiedź: ○ 6; ○ 8; ✓ 9; ○ 11 | tak | tak |
| `6.6.02` | 6.6 Zliczenie równań więzów | Nić S3 | goal | `continue` | przeczytaj i idź dalej | tak | tak |
| `6.6.03` | 6.6 Zliczenie równań więzów | Nić S6 | goal | `continue` | przeczytaj i idź dalej | tak | tak |
| `6.6.04` | 6.6 Zliczenie równań więzów | Jojo i sufit | goal | `continue` | przeczytaj i idź dalej | tak | tak |
| `6.7.01` | 6.7 Równania więzów | Układanie więzów | goal | `touch` | dotknij wskazany obiekt (id: body-2) | tak | tak |
| `6.8.01` | 6.8 Podsumowanie | Bilans równań | goal | `continue` | przeczytaj i idź dalej | tak | tak |
| `6.9.01` | Ćwiczenia | Brakujący wektor | goal | `touch` | dotknij wskazany obiekt (id: T2) | tak | tak |
| `6.9.02` | Ćwiczenia | Więź nici S6 | goal | `quiz` | wybierz odpowiedź: ✓ ε6 r6 = −ε7 R7; ○ ε6 R6 = ε7 r7; ○ a1 = ε6 r6; ○ ε6 r6 = 2 ε7 R7 | tak | tak |
| `6.9.03` | Ćwiczenia | Najmocniejsza nić | goal | `quiz` | wybierz odpowiedź: ○ S4; ○ S6; ○ S8; ✓ S9 | tak | tak |

### Karty kroków (A / B / C)

### 6.1.01 — Dziewięć brył

| | |
|---|---|
| Lp. | 1 / 20 |
| Sekcja | 6.1 Lokalizacja sił |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na stole stoi jeden mechanizm. Klocek, walec, koła i ciężarki są związane nićmi. Naciśnij Dalej.

**B — student (TTS v4.0)**

> Układ ma dziewięć brył i dziewięć nici S1–S9. Najpierw lokalizujemy siły, potem przyspieszenia, a dopiero później układamy równania. Naciśnij Dalej.

**C — student+ (tom)**

> Więzy zostawiają jeden stopień swobody. Bilans domyka 31 niewiadomych. Najpierw rysujemy siły na osobnej planszy FBD. Naciśnij Dalej.

_Korekta (A / B / C / interakcja):_

---

### 6.1.02 — Nici i kategorie sił

| | |
|---|---|
| Lp. | 2 / 20 |
| Sekcja | 6.1 Lokalizacja sił |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 7; ○ 8; ✓ 9; ○ 11 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Policz nici, które łączą bryły. Wybierz odpowiedź.

**B — student (TTS v4.0)**

> Ile naciągów nici działa w całym układzie? Policz S1–S9 i wybierz odpowiedź.

**C — student+ (tom)**

> Każda nić daje jeden naciąg wspólny dla dwóch brył albo dla jojo i sufitu. Wybierz odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 6.1.03 — Diagram klocka 1

| | |
|---|---|
| Lp. | 3 / 20 |
| Sekcja | 6.1 Lokalizacja sił |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: fbd-1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij klocek 1 i zatwierdź jego diagram sił na planszy obok.

**B — student (TTS v4.0)**

> Na klocek 1 działają ciężar G1, N1, tarcie ślizgowe T1 i naciąg S1. Obejrzyj FBD z kropkami i grotami, potem zatwierdź diagram.

**C — student+ (tom)**

> FBD klocka 1 stoi na osobnej planszy. Ciężar idzie pionowo w dół i nie wchodzi w linię równi. Zatwierdź diagram.

_Korekta (A / B / C / interakcja):_

---

### 6.1.04 — Diagram walca 2

| | |
|---|---|
| Lp. | 4 / 20 |
| Sekcja | 6.1 Lokalizacja sił |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: fbd-2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na walcu jest też przesunięty nacisk. Zatwierdź diagram walca 2.

**B — student (TTS v4.0)**

> Walec 2 ma G2, N2, tarcie przyczepności T2 oraz nici S1 i S2. N2 jest przesunięte o ramię f. Zatwierdź FBD walca 2.

**C — student+ (tom)**

> Opór toczenia widać jako przesunięcie linii działania N2 o odcinek f. Zatwierdź diagram bryły 2.

_Korekta (A / B / C / interakcja):_

---

### 6.1.05 — Diagramy brył 3–9

| | |
|---|---|
| Lp. | 5 / 20 |
| Sekcja | 6.1 Lokalizacja sił |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (fbd-3, fbd-4, fbd-5, fbd-6, fbd-7, fbd-8, fbd-9) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Obejrzyj pozostałe bryły i zatwierdź każdy diagram.

**B — student (TTS v4.0)**

> Dla kół 3, 4, 6 i 7 są nici, ciężar i reakcje osi. Klocki 5 i 8 oraz jojo 9 mają ciężar i naciągi. Zatwierdź FBD brył 3, 4, 5, 6, 7, 8 i 9.

**C — student+ (tom)**

> Każda bryła ma własny komplet sił na planszy FBD. Poprawny diagram dostaje zielone oznaczenie. Zatwierdź bryły 3–9.

_Korekta (A / B / C / interakcja):_

---

### 6.2.01 — Przyspieszenia brył

| | |
|---|---|
| Lp. | 6 / 20 |
| Sekcja | 6.2 Lokalizacja przyspieszeń |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (accel-1, accel-2, accel-3, accel-4, accel-5, accel-6, accel-7, accel-8, accel-9) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Każda bryła ma swój ruch. Zatwierdź strzałki przyspieszeń.

**B — student (TTS v4.0)**

> Liniowe przyspieszenia to a1, a5, a8 i a9. Kątowe to ε2, ε3, ε4, ε6, ε7 i ε9. Koła stałe nie mają przyspieszenia środka. Zatwierdź przyspieszenia brył 1–9.

**C — student+ (tom)**

> Dodatnie a1 jest w dół równi, a5 i a8 w górę, a9 w dół. Dodatnie ε jest zgodne z opisem każdej bryły. Zatwierdź przyspieszenia 1–9.

_Korekta (A / B / C / interakcja):_

---

### 6.3.01 — Ile równań dynamiki

| | |
|---|---|
| Lp. | 7 / 20 |
| Sekcja | 6.3 Zliczenie równań sił |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 18; ✓ 21; ○ 27; ○ 31 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Policz równania sił i momentów wszystkich brył. Wybierz odpowiedź.

**B — student (TTS v4.0)**

> Bryły dają kolejno 2, 3, 3, 3, 1, 3, 3, 1 i 2 równania sił i momentów. Ile to razem? Wybierz odpowiedź.

**C — student+ (tom)**

> Do bilansu dynamiki wchodzą rzuty sił i równania momentów. Tarcie klocka i więzy policzymy później. Wybierz odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 6.4.01 — Klocek 1

| | |
|---|---|
| Lp. | 8 / 20 |
| Sekcja | 6.4 Równania brył |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: body-1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ułóż równania sił klocka 1. Dotknij klocek 1.

**B — student (TTS v4.0)**

> Z kafelków lewej i prawej strony ułóż dwa równania sił klocka 1. Tarcie ślizgowe zostaw na następny etap. Dotknij klocek 1.

**C — student+ (tom)**

> Rozdziel rzut wzdłuż równi i rzut prostopadły. Kafelki L i P są w osobnych grupach. Dotknij klocek 1.

_Korekta (A / B / C / interakcja):_

---

### 6.4.02 — Walec 2

| | |
|---|---|
| Lp. | 9 / 20 |
| Sekcja | 6.4 Równania brył |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: body-2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Walec ma siły i moment. Dotknij walec 2.

**B — student (TTS v4.0)**

> Ułóż trzy równania walca 2: dwa rzuty sił i moment z oporem toczenia. Więź toczenia zostaw na etap więzów. Dotknij walec 2.

**C — student+ (tom)**

> W momencie walca jest człon oporu toczenia z ramieniem f. Ułóż równania z kafelków. Dotknij walec 2.

_Korekta (A / B / C / interakcja):_

---

### 6.4.03 — Koła i zwisy

| | |
|---|---|
| Lp. | 10 / 20 |
| Sekcja | 6.4 Równania brył |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: body-7) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Koła i ciężarki mają swoje równania sił. Dotknij koło 7.

**B — student (TTS v4.0)**

> Ułóż równania sił i momentów kół 3, 4, 6 i 7 oraz klocków 5 i 8 i jojo 9. Więzy nici zostaw na później. Dotknij koło 7.

**C — student+ (tom)**

> Koło 7 jest stałe: S6 działa na prawym brzegu dużego stopnia, S7 i S8 na małym. Ułóż równania z kafelków. Dotknij koło 7.

_Korekta (A / B / C / interakcja):_

---

### 6.5.01 — Tarcie klocka i walca

| | |
|---|---|
| Lp. | 11 / 20 |
| Sekcja | 6.5 Równania tarcia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: body-1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Klocek ślizga się, a walec się toczy. Dotknij klocek 1.

**B — student (TTS v4.0)**

> Na klocku 1 tarcie jest ślizgowe i T1 zależy od μ oraz N1. Na walcu 2 tarcie T2 jest przyczepnością z więzu toczenia, a opór toczenia to osobny moment z ramieniem f. Ułóż równanie tarcia klocka. Dotknij klocek 1.

**C — student+ (tom)**

> Rozróżnij T1 od T2. T1 wynika z prawa tarcia ślizgowego. T2 wynika z warunku toczenia, a |T2| nie może przekroczyć μs N2. Moment f N2 jest oporem toczenia. Dotknij klocek 1.

_Korekta (A / B / C / interakcja):_

---

### 6.6.01 — Pary brył

| | |
|---|---|
| Lp. | 12 / 20 |
| Sekcja | 6.6 Zliczenie równań więzów |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 6; ○ 8; ✓ 9; ○ 11 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Każdy więź łączy dwie części mechanizmu. Policz więzy i wybierz odpowiedź.

**B — student (TTS v4.0)**

> Podświetlamy pary: 1 z 2, 2 z 3, 3 z 4, 4 z 5, 4 z 6, 6 z 7, 7 z 8, 7 z 9 oraz jojo 9 z sufitem. Ile jest równań więzów? Wybierz odpowiedź.

**C — student+ (tom)**

> Każda nić i warunek toczenia dają jeden więź kinematyczny. Wybierz odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 6.6.02 — Nić S3

| | |
|---|---|
| Lp. | 13 / 20 |
| Sekcja | 6.6 Zliczenie równań więzów |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Koła 3 i 4 łączy jedna nić. Naciśnij Dalej.

**B — student (TTS v4.0)**

> Para 3 i 4 pokazuje nić S3. Kropka na S3 jedzie zgodnie z ruchem nici w obie strony. Naciśnij Dalej.

**C — student+ (tom)**

> Więź nici S3 wiąże obroty małego stopnia 3 i dużego stopnia 4. Naciśnij Dalej.

_Korekta (A / B / C / interakcja):_

---

### 6.6.03 — Nić S6

| | |
|---|---|
| Lp. | 14 / 20 |
| Sekcja | 6.6 Zliczenie równań więzów |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Koła 6 i 7 łączy pionowa nić. Naciśnij Dalej.

**B — student (TTS v4.0)**

> Para 6 i 7: nić S6 biegnie z lewego brzegu małego koła 6 do prawego brzegu dużego koła 7. Naciśnij Dalej.

**C — student+ (tom)**

> Styczność S6 wymaga zgodności położeń obu krawędzi. Naciśnij Dalej.

_Korekta (A / B / C / interakcja):_

---

### 6.6.04 — Jojo i sufit

| | |
|---|---|
| Lp. | 15 / 20 |
| Sekcja | 6.6 Zliczenie równań więzów |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Jojo wisi na nici przy suficie. Naciśnij Dalej.

**B — student (TTS v4.0)**

> Para jojo 9 i sufit: nić S9 stoi, a jojo odwija się z niej. Naciśnij Dalej.

**C — student+ (tom)**

> Nieruchoma nić S9 daje chwilowy środek obrotu na prawym brzegu jojo. Naciśnij Dalej.

_Korekta (A / B / C / interakcja):_

---

### 6.7.01 — Układanie więzów

| | |
|---|---|
| Lp. | 16 / 20 |
| Sekcja | 6.7 Równania więzów |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: body-2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ułóż więzy z kafelków. Dotknij walec 2.

**B — student (TTS v4.0)**

> Ułóż dziewięć równań więzów. Przy każdym równaniu scena podświetla parę brył. Zacznij od toczenia walca 2. Dotknij walec 2.

**C — student+ (tom)**

> Więzy mają lewą i prawą stronę tak jak równania sił. Dotknij walec 2.

_Korekta (A / B / C / interakcja):_

---

### 6.8.01 — Bilans równań

| | |
|---|---|
| Lp. | 17 / 20 |
| Sekcja | 6.8 Podsumowanie |
| Tryb | goal |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Policzone równania zamykają ruch mechanizmu. Naciśnij Dalej.

**B — student (TTS v4.0)**

> Jest 21 równań sił i momentów, 1 równanie tarcia klocka i 9 równań więzów. Razem 31 równań na 31 niewiadomych. Suwaki pokazują rozwiązanie i bilans mocy. Naciśnij Dalej.

**C — student+ (tom)**

> Macierz 31×31 daje naciągi, reakcje i przyspieszenia. Bilans mocy porównuje pracę sił zewnętrznych z przyrostem energii kinetycznej. Naciśnij Dalej.

_Korekta (A / B / C / interakcja):_

---

### 6.9.01 — Brakujący wektor

| | |
|---|---|
| Lp. | 18 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: T2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | T2 |
| Po błędzie | — |

**A — młodzież**

> Na rysunku walca brakuje jednej strzałki. Dotknij miejsce tarcia.

**B — student (TTS v4.0)**

> Schemat walca 2 jest bez jednego wektora. Brakuje tarcia przyczepności T2 w punkcie styku z równią. Dotknij T2.

**C — student+ (tom)**

> W schemacie bryły 2 nie narysowano stycznego tarcia przyczepności. Uzupełnia je T2. Dotknij T2.

_Korekta (A / B / C / interakcja):_

---

### 6.9.02 — Więź nici S6

| | |
|---|---|
| Lp. | 19 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ε6 r6 = −ε7 R7; ○ ε6 R6 = ε7 r7; ○ a1 = ε6 r6; ○ ε6 r6 = 2 ε7 R7 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ε6 r6 = −ε7 R7 |
| Po błędzie | — |

**A — młodzież**

> Który zapis zgadza się z ruchem nici między kołami 6 i 7? Wybierz odpowiedź.

**B — student (TTS v4.0)**

> Który więź opisuje nić S6 przy zgodnych dodatnich obrotach kół 6 i 7? Wybierz odpowiedź.

**C — student+ (tom)**

> Nić S6 schodzi z lewego brzegu r6 i wchodzi na prawy brzeg R7. Wybierz odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 6.9.03 — Najmocniejsza nić

| | |
|---|---|
| Lp. | 20 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ S4; ○ S6; ○ S8; ✓ S9 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | S9 |
| Po błędzie | — |

**A — młodzież**

> Przy danych z laboratorium jedna nić niesie największy naciąg. Wybierz odpowiedź.

**B — student (TTS v4.0)**

> Dla danych domyślnych laboratorium porównaj naciągi S1–S9. Która nić jest najbardziej obciążona? Wybierz odpowiedź.

**C — student+ (tom)**

> Maksimum naciągu przy danych domyślnych przypada na nić zamocowania jojo. Wybierz odpowiedź.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 3 — Warunki równowagi

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `8.1.02` | 8.1 Równowaga | Punkt: suma pchań zero | goal | `touch-all` | dotknij wszystkie wskazane obiekty (F, minusF) | tak | tak |
| `8.1.03` | 8.1 Równowaga | Trzy siły w punkcie | goal | `touch` | dotknij wskazany obiekt (id: R) | tak | tak |
| `8.1.04` | 8.1 Równowaga | Bryła: jeszcze nie kręć | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Para | tak | tak |
| `8.1.05` | 8.1 Równowaga | Podpory | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `8.1.06` | 8.1 Równowaga | Punkt czy bryła? | goal | `quiz` | wybierz odpowiedź: ○ Tak, bo pchania się znoszą; ✓ Nie — para kręci bryłą; ○ Tylko jeśli siły przechodzą przez środek; ○ zależy od danych | tak | tak |
| `8.1.07` | 8.1 Równowaga | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `8.c.01` | Ćwiczenia | Punkt | goal | `quiz` | wybierz odpowiedź: ✓ suma sił równa zero; ○ suma momentów równa 5; ○ jedna siła niezerowa; ○ sama masa. Scena: tablica: Punkt | tak | tak |
| `8.c.02` | Ćwiczenia | Bryła płaska | goal | `quiz` | wybierz odpowiedź: ✓ dwie sumy sił i jedna suma momentów; ○ sama suma sił; ○ sześć sum momentów; ○ tylko energia. Scena: tablica: Bryła płaska | tak | tak |
| `8.c.03` | Ćwiczenia | Bryła w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 9. Scena: tablica: Bryła w przestrzeni | tak | tak |
| `8.c.04` | Ćwiczenia | Nie wystarcza siła | goal | `quiz` | wybierz odpowiedź: ✓ nie; ○ tak; ○ tylko gdy masa jest zero; ○ tylko na płaszczyźnie tak. Scena: tablica: Nie wystarcza siła | tak | tak |
| `8.c.05` | Ćwiczenia | Biegun | goal | `quiz` | wybierz odpowiedź: ✓ też jest zerem; ○ zawsze jest inne; ○ równa się ciężarowi; ○ nie da się policzyć. Scena: tablica: Biegun | tak | tak |
| `8.c.06` | Ćwiczenia | Jedna siła | goal | `quiz` | wybierz odpowiedź: ✓ nie; ○ tak; ○ tak, jeśli siła jest pionowa; ○ tak, jeśli ramię jest długie. Scena: tablica: Jedna siła | tak | tak |
| `8.c.07` | Ćwiczenia | Reakcje | goal | `quiz` | wybierz odpowiedź: ✓ niewiadome siły i momenty; ○ dane masy; ○ zera z definicji; ○ pola skalarne. Scena: tablica: Reakcje | tak | tak |
| `8.c.08` | Ćwiczenia | Płaszczyzna, liczba | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 6; ○ 1. Scena: tablica: Płaszczyzna, liczba | tak | tak |
| `8.c.09` | Ćwiczenia | Moment zgodny | goal | `quiz` | wybierz odpowiedź: ✓ równowaga; ○ czysta para o momencie 4; ○ przyspieszenie środka; ○ mechanizm. Scena: tablica: Moment zgodny | tak | tak |
| `8.c.10` | Ćwiczenia | Zły biegun nic nie psuje | goal | `quiz` | wybierz odpowiedź: ✓ żeby niewiadome na tym punkcie zniknęły z równania momentów; ○ żeby zwiększyć liczbę niewiadomych; ○ żeby pominąć dane obciążenie; ○ żeby zamienić siłę w masę. Scena: tablica: Zły biegun nic nie psuje | tak | tak |
| `8.c.11` | Ćwiczenia | Ciężar | goal | `quiz` | wybierz odpowiedź: ✓ znana siła w dół; ○ niewiadoma reakcja; ○ moment utwierdzenia; ○ więz. Scena: tablica: Ciężar | tak | tak |
| `8.c.12` | Ćwiczenia | Warunek konieczny płaski | goal | `quiz` | wybierz odpowiedź: ✓ ΣF_x = 0, ΣF_y = 0, ΣM = 0; ○ ΣF_x = 0; ○ ΣM = 0; ○ E_k = 0. Scena: tablica: Warunek konieczny płaski | tak | tak |

### Karty kroków (A / B / C)

### 8.1.02 — Punkt: suma pchań zero

| | |
|---|---|
| Lp. | 1 / 18 |
| Sekcja | 8.1 Równowaga |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (F, minusF) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Σ F = 0 |
| Po błędzie | — |

**A — młodzież**

> Kropka nie ruszy się, gdy pchania się znoszą. Dwie strzałki równe i przeciwne — dotknij obu.

**B — student (TTS v4.0)**

> Punkt materialny (lub ciało, przy którym siły są zbieżne) jest w równowadze, gdy ΣF = 0. Dotknij obu sił.

**C — student+ (tom)**

> Warunek konieczny i dostateczny równowagi punktu: Σ F_i = 0. W R² to dwa równania skalarne. Dotknij F i −F.

_Korekta (A / B / C / interakcja):_

---

### 8.1.03 — Trzy siły w punkcie

| | |
|---|---|
| Lp. | 2 / 18 |
| Sekcja | 8.1 Równowaga |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: R) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R = −(F₁ + F₂) |
| Po błędzie | — |

**A — młodzież**

> Trzy pchania z jednego punktu. Zielona ma znosić pozostałe dwie. Dotknij zielonej — to reakcja.

**B — student (TTS v4.0)**

> Jeśli F₁ + F₂ + R = 0, to R = −(F₁ + F₂). Reakcja domyka wielobok sił. Dotknij R.

**C — student+ (tom)**

> Zamknięty wielobok sił ⇔ ΣF = 0. R jest siłą zrównoważającą. Dotknij R.

_Korekta (A / B / C / interakcja):_

---

### 8.1.04 — Bryła: jeszcze nie kręć

| | |
|---|---|
| Lp. | 3 / 18 |
| Sekcja | 8.1 Równowaga |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Para |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Bryła.** Σ F = 0,  Σ M_O = 0 |
| Po błędzie | — |

**A — młodzież**

> Ciało-klocek może stać w miejscu, a i tak się obracać. Trzeba zgasić i pchania, i kręcenie wokół O.

**B — student (TTS v4.0)**

> Ciało sztywne: ΣF = 0 nie wystarcza. Potrzeba jeszcze ΣM_O = 0 (w płaszczyźnie jeden moment). Inaczej para ruszy obrót.

**C — student+ (tom)**

> Równowaga bryły w płaszczyźnie: trzy równania (ΣF_x, ΣF_y, ΣM_O). W przestrzeni: sześć. Torsor zerowy względem dowolnego bieguna.

_Korekta (A / B / C / interakcja):_

---

### 8.1.05 — Podpory

| | |
|---|---|
| Lp. | 4 / 18 |
| Sekcja | 8.1 Równowaga |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R_A + R_B − G = 0 |
| Po błędzie | — |

**A — młodzież**

> Ściana, przegub, ślizg — to podpory. One też pchają, tylko nie znamy z góry jak mocno. Tego uczymy się szukać z równań równowagi.

**B — student (TTS v4.0)**

> Podpory wprowadzają reakcje: przegub (dwie składowe), ślizg bez tarcia (jedna normalna), utwierdzenie (siła i moment). Niewiadome liczymy z ΣF = 0, ΣM = 0.

**C — student+ (tom)**

> Konstrukcja jest statycznie wyznaczalna, gdy liczba niewiadomych reakcji równa się liczbie niezależnych równań równowagi. Nadmiar to tarcie, cięgna albo układ statycznie niewyznaczalny.

_Korekta (A / B / C / interakcja):_

---

### 8.1.06 — Punkt czy bryła?

| | |
|---|---|
| Lp. | 5 / 18 |
| Sekcja | 8.1 Równowaga |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ Tak, bo pchania się znoszą; ✓ Nie — para kręci bryłą; ○ Tylko jeśli siły przechodzą przez środek; ○ zależy od danych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | ΣF = 0 nie gasi pary. Bryła potrzebuje także ΣM = 0. |

**A — młodzież**

> Klocek pchany dwoma równymi, przeciwnymi siłami na dwóch różnych liniach — stoi czy się kręci?

**B — student (TTS v4.0)**

> Ciało sztywne, para sił (R = 0, M ≠ 0). Czy jest w równowadze?

**C — student+ (tom)**

> Torsor (0, M) z M ≠ 0. Czy to równowaga ciała sztywnego?

_Korekta (A / B / C / interakcja):_

---

### 8.1.07 — Domknięcie

| | |
|---|---|
| Lp. | 6 / 18 |
| Sekcja | 8.1 Równowaga |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Punkt: zgaś pchania. Klocek: zgaś pchania i kręcenie. Podpory to ukryte pchania do policzenia.

**B — student (TTS v4.0)**

> Punkt: ΣF = 0. Bryła: ΣF = 0 i ΣM = 0. Dalej kinematyka — gdy równowagi nie ma i zaczyna się ruch.

**C — student+ (tom)**

> Równowaga ⇔ zerowy torsor. Statyka kończy się na reakcjach; kinematyka opisze ruch, gdy warunki nie są spełnione.

_Korekta (A / B / C / interakcja):_

---

### 8.c.01 — Punkt

| | |
|---|---|
| Lp. | 7 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ suma sił równa zero; ○ suma momentów równa 5; ○ jedna siła niezerowa; ○ sama masa. Scena: tablica: Punkt |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Punkt nie ma ramienia własnych sił zbieżnych. |

**A — młodzież**

> Punkt jest w równowadze. Który warunek wystarcza?

**B — student (TTS v4.0)**

> ΣF = 0. Wskaż warunek.

**C — student+ (tom)**

> Dla punktu momenty względem punktu przyłożenia znikają same. Wskaż warunek.

_Korekta (A / B / C / interakcja):_

---

### 8.c.02 — Bryła płaska

| | |
|---|---|
| Lp. | 8 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dwie sumy sił i jedna suma momentów; ○ sama suma sił; ○ sześć sum momentów; ○ tylko energia. Scena: tablica: Bryła płaska |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa przesunięcia i jeden obrót. |

**A — młodzież**

> Bryła na płaszczyźnie w równowadze. Który zestaw piszesz?

**B — student (TTS v4.0)**

> ΣF_x = 0, ΣF_y = 0, ΣM = 0. Wskaż zestaw.

**C — student+ (tom)**

> Trzy równania. Wskaż zestaw.

_Korekta (A / B / C / interakcja):_

---

### 8.c.03 — Bryła w przestrzeni

| | |
|---|---|
| Lp. | 9 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 9. Scena: tablica: Bryła w przestrzeni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy siły i trzy momenty. |

**A — młodzież**

> Ile niezależnych równań równowagi ma bryła w przestrzeni?

**B — student (TTS v4.0)**

> 3 + 3. Wskaż liczbę.

**C — student+ (tom)**

> ΣF = 0 i ΣM = 0 jako dwa równania wektorowe. Wskaż liczbę składowych.

_Korekta (A / B / C / interakcja):_

---

### 8.c.04 — Nie wystarcza siła

| | |
|---|---|
| Lp. | 10 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie; ○ tak; ○ tylko gdy masa jest zero; ○ tylko na płaszczyźnie tak. Scena: tablica: Nie wystarcza siła |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Czysta para kręci. |

**A — młodzież**

> Suma sił na bryle jest zerem, suma momentów nie. Czy bryła jest w równowadze?

**B — student (TTS v4.0)**

> R = 0, M ≠ 0. Wskaż odpowiedź.

**C — student+ (tom)**

> Zostaje para. Wskaż odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 8.c.05 — Biegun

| | |
|---|---|
| Lp. | 11 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ też jest zerem; ○ zawsze jest inne; ○ równa się ciężarowi; ○ nie da się policzyć. Scena: tablica: Biegun |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy zerowej wypadkowej moment nie zależy od bieguna. |

**A — młodzież**

> Suma sił jest zerem. Suma momentów względem O też. Co z momentem względem innego punktu A?

**B — student (TTS v4.0)**

> Gdy R = 0, M_A = M_O. Wskaż zdanie.

**C — student+ (tom)**

> Przeniesienie bieguna dokłada r × R = 0. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 8.c.06 — Jedna siła

| | |
|---|---|
| Lp. | 12 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie; ○ tak; ○ tak, jeśli siła jest pionowa; ○ tak, jeśli ramię jest długie. Scena: tablica: Jedna siła |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wypadkowa musi zniknąć. |

**A — młodzież**

> Na bryłę działa jedna niezerowa siła, innych brak. Czy jest równowaga?

**B — student (TTS v4.0)**

> R ≠ 0. Wskaż odpowiedź.

**C — student+ (tom)**

> ΣF ≠ 0. Wskaż odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 8.c.07 — Reakcje

| | |
|---|---|
| Lp. | 13 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ niewiadome siły i momenty; ○ dane masy; ○ zera z definicji; ○ pola skalarne. Scena: tablica: Reakcje |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Szukasz ich z równań. |

**A — młodzież**

> Podpory wchodzą do równań równowagi jako…

**B — student (TTS v4.0)**

> Reakcje są niewiadomymi siłami. Wskaż rolę.

**C — student+ (tom)**

> Na FBD reakcja jest siłą zewnętrzną. Wskaż rolę.

_Korekta (A / B / C / interakcja):_

---

### 8.c.08 — Płaszczyzna, liczba

| | |
|---|---|
| Lp. | 14 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 6; ○ 1. Scena: tablica: Płaszczyzna, liczba |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Nie pisz czwartego niezależnego. |

**A — młodzież**

> Ile równań masz na jedną bryłę płaską?

**B — student (TTS v4.0)**

> Wskaż 3.

**C — student+ (tom)**

> ΣF_x, ΣF_y, ΣM_O. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 8.c.09 — Moment zgodny

| | |
|---|---|
| Lp. | 15 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ równowaga; ○ czysta para o momencie 4; ○ przyspieszenie środka; ○ mechanizm. Scena: tablica: Moment zgodny |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Obie sumy znikają. |

**A — młodzież**

> Dwie siły dają momenty +4 i −4 względem O, suma sił zero. Jaki jest stan?

**B — student (TTS v4.0)**

> M_O = 0 i R = 0. Wskaż stan.

**C — student+ (tom)**

> Równowaga. Wskaż stan.

_Korekta (A / B / C / interakcja):_

---

### 8.c.10 — Zły biegun nic nie psuje

| | |
|---|---|
| Lp. | 16 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ żeby niewiadome na tym punkcie zniknęły z równania momentów; ○ żeby zwiększyć liczbę niewiadomych; ○ żeby pominąć dane obciążenie; ○ żeby zamienić siłę w masę. Scena: tablica: Zły biegun nic nie psuje |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła przez biegun nie daje momentu. |

**A — młodzież**

> Równania sił już znikają. Moment liczysz względem wygodnego punktu, przez który przechodzą nieznane siły. Po co?

**B — student (TTS v4.0)**

> Żeby wyrzucić niewiadome z równania momentów. Wskaż cel.

**C — student+ (tom)**

> Ramię zera. Wskaż cel.

_Korekta (A / B / C / interakcja):_

---

### 8.c.11 — Ciężar

| | |
|---|---|
| Lp. | 17 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ znana siła w dół; ○ niewiadoma reakcja; ○ moment utwierdzenia; ○ więz. Scena: tablica: Ciężar |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ciężar znasz, reakcji szukasz. |

**A — młodzież**

> Ciężar bryły w równowadze wchodzi do sumy pionowej jako…

**B — student (TTS v4.0)**

> G w dół, w środku ciężkości. Wskaż rolę.

**C — student+ (tom)**

> Siła czynna, znana. Wskaż rolę.

_Korekta (A / B / C / interakcja):_

---

### 8.c.12 — Warunek konieczny płaski

| | |
|---|---|
| Lp. | 18 / 18 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ΣF_x = 0, ΣF_y = 0, ΣM = 0; ○ ΣF_x = 0; ○ ΣM = 0; ○ E_k = 0. Scena: tablica: Warunek konieczny płaski |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Potrzebujesz całej trójki. |

**A — młodzież**

> Który zestaw jest warunkiem równowagi bryły płaskiej?

**B — student (TTS v4.0)**

> Wskaż trzy równania.

**C — student+ (tom)**

> Wszystkie trzy naraz. Wskaż zestaw.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 1 — Kinematyka punktu

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `9.1.02` | 9.1 Punkt | Wektor wodzący | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `9.1.03` | 9.1 Punkt | Tor i przesunięcie | goal | `touch` | dotknij wskazany obiekt (id: dr) | tak | tak |
| `9.1.04` | 9.1 Punkt | Prędkość | goal | `touch` | dotknij wskazany obiekt (id: v). Scena: okrąg przewodnik \|v\|=2.85 | tak | tak |
| `9.1.05` | 9.1 Punkt | Przyspieszenie | goal | `touch` | dotknij wskazany obiekt (id: a) | tak | tak |
| `9.1.06` | 9.1 Punkt | Co jest styczne do toru? | goal | `quiz` | wybierz odpowiedź: ○ Położenie r; ✓ Prędkość v; ○ Przyspieszenie a (zawsze); ○ żadna z tych | tak | tak |
| `9.1.07` | 9.1 Punkt | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |

### Karty kroków (A / B / C)

### 9.1.02 — Wektor wodzący

| | |
|---|---|
| Lp. | 1 / 6 |
| Sekcja | 9.1 Punkt |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Położenie.** r = OP |
| Po błędzie | — |

**A — młodzież**

> Kropka na planszy to miejsce, w którym jest pionek. Żółta strzałka z O mówi, gdzie on jest. Dotknij kropki.

**B — student (TTS v4.0)**

> Położenie punktu to wektor wodzący r = OP. Dotknij punktu P.

**C — student+ (tom)**

> Ruch punktu opisuje krzywa r(t) w układzie inercjalnym. Chwilowe położenie to r = OP. Dotknij P.

_Korekta (A / B / C / interakcja):_

---

### 9.1.03 — Tor i przesunięcie

| | |
|---|---|
| Lp. | 2 / 6 |
| Sekcja | 9.1 Punkt |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: dr) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Δr = r₂ − r₁ |
| Po błędzie | — |

**A — młodzież**

> Tor to ślad, po którym pionek jechał. Przesunięcie to krótka strzałka od startu do mety — niekoniecznie po śladzie. Dotknij niebieskiej strzałki.

**B — student (TTS v4.0)**

> Tor jest krzywą geometryczną. Przesunięcie Δr = r₂ − r₁ to wektor cięciwy, nie długość drogi. Dotknij Δr.

**C — student+ (tom)**

> Droga s jest skalarna (łuk). Przesunięcie jest wektorem. |Δr| ≤ Δs, równość tylko na odcinku prostym. Dotknij Δr.

_Korekta (A / B / C / interakcja):_

---

### 9.1.04 — Prędkość

| | |
|---|---|
| Lp. | 3 / 6 |
| Sekcja | 9.1 Punkt |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: v). Scena: okrąg przewodnik \|v\|=2.85 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = dr/dt |
| Po błędzie | — |

**A — młodzież**

> Niebieska strzałka mówi, jak szybko i dokąd pionek jedzie teraz. Leży wzdłuż toru. Dotknij jej.

**B — student (TTS v4.0)**

> Prędkość v = dr/dt jest styczna do toru. Grot pokazuje zwrot ruchu, długość — wartość v. Dotknij v.

**C — student+ (tom)**

> v = ṙ. W bazie naturalnej v = v e_t, v = ṡ. Dotknij v.

_Korekta (A / B / C / interakcja):_

---

### 9.1.05 — Przyspieszenie

| | |
|---|---|
| Lp. | 4 / 6 |
| Sekcja | 9.1 Punkt |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: a) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = dv/dt |
| Po błędzie | — |

**A — młodzież**

> Czerwona strzałka mówi, jak zmienia się jazda: szybciej, wolniej albo w bok (zakręt). Dotknij jej.

**B — student (TTS v4.0)**

> Przyspieszenie a = dv/dt. Ma część wzdłuż v (zmiana wartości) i w poprzek (zmiana kierunku). Dotknij a.

**C — student+ (tom)**

> a = v̇. W ogólnym ruchu a = a_t e_t + a_n e_n. Następna lekcja rozdzieli te składowe. Dotknij a.

_Korekta (A / B / C / interakcja):_

---

### 9.1.06 — Co jest styczne do toru?

| | |
|---|---|
| Lp. | 5 / 6 |
| Sekcja | 9.1 Punkt |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ Położenie r; ✓ Prędkość v; ○ Przyspieszenie a (zawsze); ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | v jest styczna. a jest styczna tylko w ruchu prostoliniowym. |

**A — młodzież**

> Która strzałka leży wzdłuż śladu jazdy — zawsze, nie tylko czasem?

**B — student (TTS v4.0)**

> Który wektor jest zawsze styczny do toru punktu?

**C — student+ (tom)**

> W bazie Freneta który wektor ma postać v e_t?

_Korekta (A / B / C / interakcja):_

---

### 9.1.07 — Domknięcie

| | |
|---|---|
| Lp. | 6 / 6 |
| Sekcja | 9.1 Punkt |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Pionek ma miejsce, ślad, strzałkę jazdy i strzałkę zmiany jazdy. Zakręt rozbijemy w następnej lekcji.

**B — student (TTS v4.0)**

> Punkt: r(t), tor, v styczna, a = dv/dt. Dalej: składowe styczna i normalna.

**C — student+ (tom)**

> Kinematyka punktu to geometria krzywej plus parametr t. Następna lekcja: a_t, a_n i krzywizna.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 2 — Ruch krzywoliniowy

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `10.1.02` | 10.1 Krzywoliniowy | Okrąg | goal | `touch` | dotknij wskazany obiekt (id: P). Scena: okrąg przewodnik \|v\|=3 | tak | tak |
| `10.1.03` | 10.1 Krzywoliniowy | Styczna | goal | `touch` | dotknij wskazany obiekt (id: v). Scena: okrąg przewodnik \|v\|=3 | tak | tak |
| `10.1.04` | 10.1 Krzywoliniowy | Do środka | goal | `touch` | dotknij wskazany obiekt (id: an). Scena: okrąg przewodnik \|v\|=3 | tak | tak |
| `10.1.05` | 10.1 Krzywoliniowy | Szybciej, wolniej | goal | `touch` | dotknij wskazany obiekt (id: at). Scena: okrąg przewodnik \|v\|=3 | tak | tak |
| `10.1.06` | 10.1 Krzywoliniowy | Gdzie jest a_n? | goal | `quiz` | wybierz odpowiedź: ○ Wzdłuż v; ✓ Do środka okręgu; ○ Od środka, na zewnątrz; ○ żadna z tych. Scena: okrąg przewodnik \|v\|=3 | tak | tak |
| `10.1.07` | 10.1 Krzywoliniowy | Co trzyma kółko | explore | `continue` | przeczytaj i idź dalej. Scena: okrąg przewodnik \|v\|=3 | tak | tak |
| `10.1.08` | 10.1 Krzywoliniowy | Stałe a_n, rosnące v | explore | `continue` | przeczytaj i idź dalej. Scena: v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `10.2.01` | 10.2 Laboratorium | Najpierw okrąg | goal | `play-motion` | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `10.2.02` | 10.2 Laboratorium | Potem spirala | goal | `play-motion` | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `10.2.03` | 10.2 Laboratorium | Potem prosta | goal | `play-motion` | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `10.2.04` | 10.2 Laboratorium | Ułóż sam | goal | `play-motion` | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `10.2.05` | 10.2 Laboratorium | Okrąg czy spirala? | goal | `quiz` | wybierz odpowiedź: ○ Zawsze okręgiem o ρ = v₀²/a_n; ✓ Spiralą logarytmiczną (ρ rośnie z v²); ○ Prostą, bo a_n nie skręca; ○ Hiperbolą w układzie Oxy. Scena: v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `10.2.06` | 10.2 Laboratorium | Domknięcie | explore | `continue` | przeczytaj i idź dalej. Scena: v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |

### Karty kroków (A / B / C)

### 10.1.02 — Okrąg

| | |
|---|---|
| Lp. | 1 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P). Scena: okrąg przewodnik \|v\|=3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ρ = const |
| Po błędzie | — |

**A — młodzież**

> Pionek jeździ po kółku. Dotknij kropki na obwodzie.

**B — student (TTS v4.0)**

> Ruch po okręgu to najprostszy ruch krzywoliniowy. Promień ρ jest stały. Dotknij P.

**C — student+ (tom)**

> Krzywizna okręgu κ = 1/ρ. W ogólnym torze ρ(s) jest promieniem krzywizny. Dotknij P.

_Korekta (A / B / C / interakcja):_

---

### 10.1.03 — Styczna

| | |
|---|---|
| Lp. | 2 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: v). Scena: okrąg przewodnik \|v\|=3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = v e_t |
| Po błędzie | — |

**A — młodzież**

> Niebieska strzałka jedzie wzdłuż kółka — to kierunek jazdy. Dotknij jej.

**B — student (TTS v4.0)**

> Wersor styczny e_t wskazuje zwrot ruchu. v = v e_t. Dotknij v.

**C — student+ (tom)**

> e_t = dr/ds. Prędkość nie ma składowej normalnej. Dotknij v.

_Korekta (A / B / C / interakcja):_

---

### 10.1.04 — Do środka

| | |
|---|---|
| Lp. | 3 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: an). Scena: okrąg przewodnik \|v\|=3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a_n = v² / ρ |
| Po błędzie | — |

**A — młodzież**

> Czerwona strzałka patrzy do środka kółka. Przy zakręcie zawsze jest pchanie zmiany kierunku — tu: do środka. Dotknij jej.

**B — student (TTS v4.0)**

> Składowa normalna przyspieszenia a_n = v²/ρ skierowana jest do środka krzywizny (główna normalna). Dotknij a_n.

**C — student+ (tom)**

> a = a_t e_t + a_n e_n, a_n = v²/ρ ≥ 0, e_n do centrum krzywizny. Na okręgu a_n = ω² ρ. Dotknij a_n.

_Korekta (A / B / C / interakcja):_

---

### 10.1.05 — Szybciej, wolniej

| | |
|---|---|
| Lp. | 4 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: at). Scena: okrąg przewodnik \|v\|=3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a_t = dv/dt |
| Po błędzie | — |

**A — młodzież**

> Pomarańczowa strzałka mówi: szybciej albo wolniej. Sama nie zakręca — tylko zmienia, jak mocno jedziesz. Dotknij jej.

**B — student (TTS v4.0)**

> a_t = dv/dt leży wzdłuż v. Zmienia wartość prędkości, nie kierunek. Dotknij a_t.

**C — student+ (tom)**

> Składowa styczna a_t = v̇. Krzywizny nie nadaje — to robi a_n. Dotknij a_t.

_Korekta (A / B / C / interakcja):_

---

### 10.1.06 — Gdzie jest a_n?

| | |
|---|---|
| Lp. | 5 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ Wzdłuż v; ✓ Do środka okręgu; ○ Od środka, na zewnątrz; ○ żadna z tych. Scena: okrąg przewodnik \|v\|=3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | a_n jest dośrodkowe. Odśrodkowe to siła pozorna w układzie wirującym. |

**A — młodzież**

> Przy jeździe po kółku ze stałą szybkością — w którą stronę patrzy strzałka zmiany kierunku?

**B — student (TTS v4.0)**

> W ruchu jednostajnym po okręgu wektor a ma kierunek:

**C — student+ (tom)**

> Dla v = const, ρ = const, a = a_n e_n. Zwrot e_n:

_Korekta (A / B / C / interakcja):_

---

### 10.1.07 — Co trzyma kółko

| | |
|---|---|
| Lp. | 6 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: okrąg przewodnik \|v\|=3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Krzywizna.** ρ = v² / a_n |
| Po błędzie | — |

**A — młodzież**

> Żeby pionek został na kółku, zakręt musi pasować do jazdy: im szybciej, tym mocniej do środka. Inaczej kółko się rozjedzie.

**B — student (TTS v4.0)**

> ρ = v²/a_n. Na okręgu ρ jest stałe, więc gdy v rośnie, a_n musi rosnąć jak v². Inaczej punkt zejdzie z okręgu.

**C — student+ (tom)**

> Więzy okręgu: a_n(t) = v(t)²/ρ przy ρ = const. Jeśli a_n nie śledzi v², krzywizna κ = a_n/v² przestaje być stała.

_Korekta (A / B / C / interakcja):_

---

### 10.1.08 — Stałe a_n, rosnące v

| | |
|---|---|
| Lp. | 7 / 13 |
| Sekcja | 10.1 Krzywoliniowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Cyjanowy ślad to tor z tych trzech strzałek. a_t nie jest zerem, więc to już nie kółko. |
| Wzór na tablicy | **Spirala.** a_t ≠ 0  ⇒  ρ rośnie z v² |
| Po błędzie | — |

**A — młodzież**

> Zostaw zakręt taki sam, a jazdę przyspiesz. Ślad przestaje być kółkiem — otwiera się jak muszla. To spirala. Zaraz puszczasz to krok po kroku: najpierw kółko, potem tę spiralę, na końcu prostą.

**B — student (TTS v4.0)**

> Przy stałym a_n i a_t ≠ 0 prędkość rośnie, więc ρ = v²/a_n rośnie. Tor jest spiralą. W laboratorium: a_t = 0 → okrąg, a_t ≠ 0 → spirala, a_n = 0 → prosta.

**C — student+ (tom)**

> Całka Freneta przy a_t, a_n = const ≠ 0: θ − θ₀ = (a_n/a_t) ln(v/v₀). To spirala logarytmiczna. Laboratorium pokaże trzy przypadki: a_t = 0, a_t ≠ 0, a_n = 0.

_Korekta (A / B / C / interakcja):_

---

### 10.2.01 — Najpierw okrąg

| | |
|---|---|
| Lp. | 8 / 13 |
| Sekcja | 10.2 Laboratorium |
| Tryb | goal |
| Cel (silnik) | `play-motion` |
| Interakcja | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Pomarańczowej strzałki nie ma — a_t = 0. Start. |
| Wzór na tablicy | **Okrąg.** a_t = 0  ⇒  ρ = const |
| Po błędzie | — |

**A — młodzież**

> Tu zakręt jest, a przyspieszania wzdłuż nie ma. Naciśnij Start i patrz na ślad — powinno wyjść kółko.

**B — student (TTS v4.0)**

> Najpierw a_t = 0, a_n ≠ 0. v jest stałe, więc ρ stałe. Naciśnij Start — punkt jedzie po okręgu.

**C — student+ (tom)**

> Warunek okręgu: v̇ = 0 ⇒ ρ = v²/a_n = const. Naciśnij Start i obejrzyj pełen łuk.

_Korekta (A / B / C / interakcja):_

---

### 10.2.02 — Potem spirala

| | |
|---|---|
| Lp. | 9 / 13 |
| Sekcja | 10.2 Laboratorium |
| Tryb | goal |
| Cel (silnik) | `play-motion` |
| Interakcja | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Nie ruszaj jeszcze grotów. Najpierw Start — zobacz, jak ρ rośnie w HUD. |
| Wzór na tablicy | **Spirala.** a_t ≠ 0  ⇒  ρ rośnie z v² |
| Po błędzie | — |

**A — młodzież**

> Teraz jest też pomarańczowa strzałka — szybciej. Naciśnij Start. Ślad już nie wraca po tym samym kółku, tylko wychodzi na zewnątrz.

**B — student (TTS v4.0)**

> Ta sama a_n, ale a_t ≠ 0. v rośnie, ρ = v²/a_n rośnie. Naciśnij Start — spirala.

**C — student+ (tom)**

> a_t = const ≠ 0 przy stałym a_n. Naciśnij Start i porównaj z poprzednim okręgiem.

_Korekta (A / B / C / interakcja):_

---

### 10.2.03 — Potem prosta

| | |
|---|---|
| Lp. | 10 / 13 |
| Sekcja | 10.2 Laboratorium |
| Tryb | goal |
| Cel (silnik) | `play-motion` |
| Interakcja | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przyspieszenie jest, a ślad nie zakręca — bo a_n = 0. Start. |
| Wzór na tablicy | **Prosta.** a_n = 0  ⇒  prosta |
| Po błędzie | — |

**A — młodzież**

> Czerwonej strzałki nie ma — nie ma zakrętu. Naciśnij Start. Ślad jest prosty, choć jedziesz coraz szybciej.

**B — student (TTS v4.0)**

> a_n = 0. Krzywizna κ = 0, więc tor jest prostą. a_t tylko przyspiesza wzdłuż v. Naciśnij Start.

**C — student+ (tom)**

> κ = a_n/v² = 0 ⇒ ρ = ∞. Ruch prostoliniowy, przyspieszony gdy a_t ≠ 0. Naciśnij Start.

_Korekta (A / B / C / interakcja):_

---

### 10.2.04 — Ułóż sam

| | |
|---|---|
| Lp. | 11 / 13 |
| Sekcja | 10.2 Laboratorium |
| Tryb | goal |
| Cel (silnik) | `play-motion` |
| Interakcja | naciśnij Start. Scena: przyciski etykiet (Start, Resetuj); v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Grot v i a_t chwyć na końcu strzałki. Zwrot w drugą stronę = jazda wspak. |
| Wzór na tablicy | **Krzywizna.** ρ = v² / a_n |
| Po błędzie | — |

**A — młodzież**

> Teraz Ty: ułóż trzy strzałki. Zgaś pomarańczową (grot do P) — kółko. Wydłuż ją — spirala. Zgaś czerwoną — prosta. Potem Start.

**B — student (TTS v4.0)**

> Chwyć groty v, a_t i a_n. Tor rysuje się na żywo z ρ = v²/a_n. Zgaś a_t — okrąg; wydłuż a_t — spirala; zgaś a_n — prosta. Naciśnij Start.

**C — student+ (tom)**

> Zadaj składowe Freneta: v̇ = a_t, θ̇ = a_n/v. Naciśnij Start, gdy ślad Ci odpowiada.

_Korekta (A / B / C / interakcja):_

---

### 10.2.05 — Okrąg czy spirala?

| | |
|---|---|
| Lp. | 12 / 13 |
| Sekcja | 10.2 Laboratorium |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ Zawsze okręgiem o ρ = v₀²/a_n; ✓ Spiralą logarytmiczną (ρ rośnie z v²); ○ Prostą, bo a_n nie skręca; ○ Hiperbolą w układzie Oxy. Scena: v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Krzywizna.** ρ = v² / a_n |
| Po błędzie | Okrąg wymaga v = const, czyli a_t = 0. Przy a_t ≠ 0 ρ = v²/a_n rośnie — spirala. |

**A — młodzież**

> Kiedy ślad jest kółkiem, a kiedy otwiera się jak muszla?

**B — student (TTS v4.0)**

> Przy stałych wartościach a_t i a_n tor punktu to:

**C — student+ (tom)**

> Dla a_t = const ≠ 0 oraz a_n = const ≠ 0 krzywa r(t) jest:

_Korekta (A / B / C / interakcja):_

---

### 10.2.06 — Domknięcie

| | |
|---|---|
| Lp. | 13 / 13 |
| Sekcja | 10.2 Laboratorium |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: v: przeciągnij grot wzdłuż prostej działania (λ); a_t: przeciągnij grot wzdłuż prostej działania (λ); aₙ: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Krzywizna.** ρ = v² / a_n |
| Po błędzie | — |

**A — młodzież**

> Najpierw kółko bez przyspieszania, potem spirala przy tym samym zakręcie, na końcu prosta bez zakrętu. Dalej: cały klocek, nie tylko pionek.

**B — student (TTS v4.0)**

> a_t = 0 i a_n ≠ 0 dają okrąg; a_t ≠ 0 i a_n ≠ 0 — spiralę; a_n = 0 — prostą. ρ = v²/a_n. Następna lekcja: ciało sztywne.

**C — student+ (tom)**

> Laboratorium Freneta: stałe a_t, a_n ≠ 0 to spirala logarytmiczna; a_n = 0 to prosta. Ciało sztywne doda pole prędkości v = ω × r.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 3 — Ciało sztywne

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `11.1.02` | 11.1 Ciało sztywne | Translacja | goal | `touch-any` | wybierz właściwy punkt (id: vA \| vB) | tak | tak |
| `11.1.03` | 11.1 Ciało sztywne | Obrót | goal | `touch` | dotknij wskazany obiekt (id: w). Scena: reguła prawej dłoni | tak | tak |
| `11.1.04` | 11.1 Ciało sztywne | v = ω × r | goal | `touch` | dotknij wskazany obiekt (id: axb). Scena: żywy wektor a×b | tak | tak |
| `11.1.05` | 11.1 Ciało sztywne | Translacja plus obrót | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `11.1.06` | 11.1 Ciało sztywne | Skąd prędkość punktu? | goal | `quiz` | wybierz odpowiedź: ○ v = r × ω; ✓ v = ω × r; ○ v = ω · r; ○ żadna z tych. Scena: żywy wektor a×b | tak | tak |
| `11.1.07` | 11.1 Ciało sztywne | Domknięcie | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b | tak | tak |

### Karty kroków (A / B / C)

### 11.1.02 — Translacja

| | |
|---|---|
| Lp. | 1 / 6 |
| Sekcja | 11.1 Ciało sztywne |
| Tryb | goal |
| Cel (silnik) | `touch-any` |
| Interakcja | wybierz właściwy punkt (id: vA \| vB) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_A = v_B |
| Po błędzie | — |

**A — młodzież**

> Cały klocek jedzie tak samo: każda kropka ma tę samą strzałkę jazdy. Dotknij którejkolwiek.

**B — student (TTS v4.0)**

> W translacji wszystkie punkty ciała mają tę samą prędkość v. Dotknij v przy A albo przy B.

**C — student+ (tom)**

> Translacja: tensor obrotu stały, v_A = v_B dla każdych A, B. Dotknij jednej z prędkości translacji.

_Korekta (A / B / C / interakcja):_

---

### 11.1.03 — Obrót

| | |
|---|---|
| Lp. | 2 / 6 |
| Sekcja | 11.1 Ciało sztywne |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: w). Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ω = ω k |
| Po błędzie | — |

**A — młodzież**

> Teraz klocek kręci się wokół O. Fioletowa strzałka wzdłuż osi mówi, wokół czego i w którą stronę. Dotknij jej.

**B — student (TTS v4.0)**

> Obrót opisuje wektor prędkości kątowej ω — wzdłuż osi, zwrot z prawej dłoni. Dotknij ω.

**C — student+ (tom)**

> ω jest wektorem swobodnym (w danej chwili) związanym z ciałem sztywnym. |ω| = dφ/dt. Dotknij ω.

_Korekta (A / B / C / interakcja):_

---

### 11.1.04 — v = ω × r

| | |
|---|---|
| Lp. | 3 / 6 |
| Sekcja | 11.1 Ciało sztywne |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: axb). Scena: żywy wektor a×b |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = ω × r |
| Po błędzie | — |

**A — młodzież**

> Niebieska strzałka przy P to jazda z kręcenia: prostopadła do osi i do ramienia. Dotknij jej. To ten sam iloczyn wektorowy co moment — inna historia.

**B — student (TTS v4.0)**

> Prędkość punktu ciała sztywnego w obrocie wokół stałej osi: v = ω × r. Dotknij v.

**C — student+ (tom)**

> Pole prędkości: v_P = ω × r_P (oś stała przez O). Ogólniej v_B = v_A + ω × r_AB (Chasles). Dotknij v.

_Korekta (A / B / C / interakcja):_

---

### 11.1.05 — Translacja plus obrót

| | |
|---|---|
| Lp. | 4 / 6 |
| Sekcja | 11.1 Ciało sztywne |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_P = v_A + ω × r_AP |
| Po błędzie | — |

**A — młodzież**

> Dowolny ruch klocka to: jedzie środek + kręci się wokół środka. Dwie strzałki przy P: jazda środka i jazda z kręcenia.

**B — student (TTS v4.0)**

> Chasles: ruch ciała sztywnego = translacja bieguna A plus obrót wokół A. v_P = v_A + ω × r_AP.

**C — student+ (tom)**

> Istnieje chwilowa oś śrubowa. W płaszczyźnie — chwilowy środek obrotu, gdzie v = 0.

_Korekta (A / B / C / interakcja):_

---

### 11.1.06 — Skąd prędkość punktu?

| | |
|---|---|
| Lp. | 5 / 6 |
| Sekcja | 11.1 Ciało sztywne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ v = r × ω; ✓ v = ω × r; ○ v = ω · r; ○ żadna z tych. Scena: żywy wektor a×b |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = ω × r |
| Po błędzie | Kolejność jak w momencie: pierwszy jest ω, drugi r. r × ω = −ω × r. |

**A — młodzież**

> Punkt ciała sztywnego, które kręci się wokół stałej osi przez O. Skąd bierze się jego strzałka jazdy?

**B — student (TTS v4.0)**

> Przy obrocie wokół stałej osi przez O prędkość punktu o wektorze wodzącym r to:

**C — student+ (tom)**

> v_P dla obrotu wokół osi ω przechodzącej przez O:

_Korekta (A / B / C / interakcja):_

---

### 11.1.07 — Domknięcie

| | |
|---|---|
| Lp. | 6 / 6 |
| Sekcja | 11.1 Ciało sztywne |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Klocek: wszyscy jadą tak samo albo kręcą się wokół osi. Jazda z kręcenia to ten sam trik co kręcenie z pchania — iloczyn wektorowy. Dalej: dlaczego tak jedzie (siły).

**B — student (TTS v4.0)**

> Translacja, ω, v = ω × r, Chasles. Dynamika odpowie, skąd a i ε: z sił i momentów.

**C — student+ (tom)**

> Pole prędkości ciała sztywnego jest ekwiskrętne. Dynamika: Newton dla środka masy i Euler dla obrotu.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 1 — Zasady Newtona

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `12.1.02` | 12.1 Newton | Bezwładność | goal | `touch` | dotknij wskazany obiekt (id: v) | tak | tak |
| `12.1.03` | 12.1 Newton | Siła i przyspieszenie | goal | `touch-all` | dotknij wszystkie wskazane obiekty (F, a) | tak | tak |
| `12.1.04` | 12.1 Newton | Akcja i reakcja | goal | `touch-all` | dotknij wszystkie wskazane obiekty (F, minusF) | tak | tak |
| `12.1.05` | 12.1 Newton | Czy a może być w poprzek F? | goal | `quiz` | wybierz odpowiedź: ○ Tak, przy zakręcie; ✓ Nie — a jest równoległe do ΣF; ○ Tylko gdy masa się zmienia; ○ zależy od danych | tak | tak |
| `12.1.06` | 12.1 Newton | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |

### Karty kroków (A / B / C)

### 12.1.02 — Bezwładność

| | |
|---|---|
| Lp. | 1 / 5 |
| Sekcja | 12.1 Newton |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: v) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **I zasada.** Σ F = 0  ⇒  v = const |
| Po błędzie | — |

**A — młodzież**

> Pionek, którego nikt nie pcha, jedzie prosto i równo — albo stoi. To pierwsza zasada. Dotknij strzałki jazdy.

**B — student (TTS v4.0)**

> I zasada Newtona: w układzie inercjalnym, gdy ΣF = 0, punkt spoczywa albo porusza się ruchem jednostajnym prostoliniowym. Dotknij v.

**C — student+ (tom)**

> Układ inercjalny to taki, w którym I zasada jest prawdziwa. v = const ⇔ a = 0 ⇔ ΣF = 0. Dotknij v.

_Korekta (A / B / C / interakcja):_

---

### 12.1.03 — Siła i przyspieszenie

| | |
|---|---|
| Lp. | 2 / 5 |
| Sekcja | 12.1 Newton |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (F, a) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **II zasada.** F = m a |
| Po błędzie | — |

**A — młodzież**

> Pchanie i zmiana jazdy patrzą w tę samą stronę. Mocniejsze pchanie albo lżejszy pionek — większa zmiana. Dotknij obu strzałek.

**B — student (TTS v4.0)**

> II zasada: ΣF = m a. Siła wypadkowa jest równoległa do przyspieszenia. Dotknij F i a.

**C — student+ (tom)**

> W postaci wektorowej F = m a (masa inercjalna m > 0). Dla punktu a ∥ F. Dotknij F oraz a.

_Korekta (A / B / C / interakcja):_

---

### 12.1.04 — Akcja i reakcja

| | |
|---|---|
| Lp. | 3 / 5 |
| Sekcja | 12.1 Newton |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (F, minusF) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **III zasada.** F_{AB} = − F_{BA} |
| Po błędzie | — |

**A — młodzież**

> Dwa pionki pchają się nawzajem: równe strzałki, przeciwne strony, jedna linia. Dotknij obu.

**B — student (TTS v4.0)**

> III zasada: siły wzajemnego oddziaływania dwóch punktów są równe, przeciwne i leżą na wspólnej nośnej. Dotknij F i −F.

**C — student+ (tom)**

> F_{12} = −F_{21}, wspólna linia działania (siły centralne). To nie „reakcja podpory” z języka statyki — to para oddziaływania. Dotknij obu.

_Korekta (A / B / C / interakcja):_

---

### 12.1.05 — Czy a może być w poprzek F?

| | |
|---|---|
| Lp. | 4 / 5 |
| Sekcja | 12.1 Newton |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ Tak, przy zakręcie; ✓ Nie — a jest równoległe do ΣF; ○ Tylko gdy masa się zmienia; ○ zależy od danych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a ∥ F |
| Po błędzie | Zakręt oznacza, że ΣF ma składową dośrodkową. Dla punktu a zawsze idzie za F. |

**A — młodzież**

> Pionek (nie klocek). Czy strzałka zmiany jazdy może patrzeć w inną stronę niż pchanie wypadkowe?

**B — student (TTS v4.0)**

> Dla punktu materialnego, czy wektor a może być nierównoległy do ΣF?

**C — student+ (tom)**

> W II zasadzie dla punktu F = m a. Czy istnieje składowa a prostopadła do F?

_Korekta (A / B / C / interakcja):_

---

### 12.1.06 — Domknięcie

| | |
|---|---|
| Lp. | 5 / 5 |
| Sekcja | 12.1 Newton |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Nikt nie pcha → jazda równo. Pchanie = masa razy zmiana jazdy. Dwa ciała pchają się równo i przeciwnie. Dalej: rozpęd.

**B — student (TTS v4.0)**

> I: inercja. II: F = ma. III: akcja–reakcja na jednej nośnej. Następna lekcja: pęd p = m v.

**C — student+ (tom)**

> Newton dla punktu. Dla bryły: ruch środka masy (ΣF = m a_C) oddzielimy od Eulera (momenty). Najpierw pęd.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 2 — Pęd i popęd

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `13.1.02` | 13.2 Pęd | p = m v | goal | `touch` | dotknij wskazany obiekt (id: p) | tak | tak |
| `13.1.03` | 13.2 Pęd | Siła zmienia pęd | goal | `touch` | dotknij wskazany obiekt (id: F) | tak | tak |
| `13.1.04` | 13.2 Pęd | Gdy sił wypadkowych brak | goal | `touch-all` | dotknij wszystkie wskazane obiekty (p1, p2) | tak | tak |
| `13.1.05` | 13.2 Pęd | Co jest zachowane? | goal | `quiz` | wybierz odpowiedź: ✓ Suma pędów p₁ + p₂; ○ Suma prędkości v₁ + v₂ (zawsze); ○ Każdy pęd osobno; ○ żadna z tych | tak | tak |
| `13.1.06` | 13.2 Pęd | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |

### Karty kroków (A / B / C)

### 13.1.02 — p = m v

| | |
|---|---|
| Lp. | 1 / 5 |
| Sekcja | 13.2 Pęd |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | p = m v |
| Po błędzie | — |

**A — młodzież**

> Różowa strzałka to rozpęd: masa razy jazda. Cięższy pionek przy tej samej jeździe ma większy rozpęd. Dotknij p.

**B — student (TTS v4.0)**

> Pęd punktu p = m v. Ma kierunek prędkości. Dotknij p.

**C — student+ (tom)**

> p = m v jest wektorem w T* związanym z ruchem. W II zasadzie F = ṗ (gdy m = const, F = m a). Dotknij p.

_Korekta (A / B / C / interakcja):_

---

### 13.1.03 — Siła zmienia pęd

| | |
|---|---|
| Lp. | 2 / 5 |
| Sekcja | 13.2 Pęd |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: F) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Twierdzenie o pędzie.** F = dp/dt |
| Po błędzie | — |

**A — młodzież**

> Pchanie nie „trzyma prędkości” — zmienia rozpęd. Im dłużej pchasz, tym większa zmiana. Dotknij F.

**B — student (TTS v4.0)**

> II zasada w postaci pędu: ΣF = dp/dt. Popęd ∫F dt = Δp. Dotknij F.

**C — student+ (tom)**

> Popęd elementarny dS = F dt = dp. Dla siły stałej S = F Δt = Δp. Dotknij F.

_Korekta (A / B / C / interakcja):_

---

### 13.1.04 — Gdy sił wypadkowych brak

| | |
|---|---|
| Lp. | 3 / 5 |
| Sekcja | 13.2 Pęd |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (p1, p2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | p₁ + p₂ = 0 |
| Po błędzie | — |

**A — młodzież**

> Nikt nie pcha z zewnątrz — rozpęd całego zestawu zostaje. Dwa pionki mogą się odepchnąć, strzałki rozpędu są przeciwne. Dotknij obu.

**B — student (TTS v4.0)**

> Gdy ΣF_zewn = 0, pęd układu jest zachowany. Wewnętrzne akcja–reakcja znoszą się (III zasada). Dotknij p₁ i p₂.

**C — student+ (tom)**

> Zasada zachowania pędu: Ṗ = F_zewn. Izolowany układ: P = const. Dotknij pędów obu punktów.

_Korekta (A / B / C / interakcja):_

---

### 13.1.05 — Co jest zachowane?

| | |
|---|---|
| Lp. | 4 / 5 |
| Sekcja | 13.2 Pęd |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Suma pędów p₁ + p₂; ○ Suma prędkości v₁ + v₂ (zawsze); ○ Każdy pęd osobno; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zachowany jest pęd układu, nie prędkości (masy mogą być różne) i nie pęd każdego z osobna. |

**A — młodzież**

> Dwa pionki na lodzie odpychają się. Brak tarcia, brak pchania z zewnątrz. Co zostaje takie samo?

**B — student (TTS v4.0)**

> Układ izolowany dwóch punktów. Która wielkość wektorowa jest stała?

**C — student+ (tom)**

> F_zewn = 0. Całka pierwsza ruchu to:

_Korekta (A / B / C / interakcja):_

---

### 13.1.06 — Domknięcie

| | |
|---|---|
| Lp. | 5 / 5 |
| Sekcja | 13.2 Pęd |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Rozpęd = masa × jazda. Pchanie zmienia rozpęd. Bez pchania z zewnątrz suma rozpędów stoi. Dalej: pchanie przez drogę — praca i zapasy.

**B — student (TTS v4.0)**

> p = mv, F = ṗ, zachowanie przy F_zewn = 0. Następna lekcja: praca F·dr i energia.

**C — student+ (tom)**

> Pęd jest addytywny. Energia kinetyczna — nie w ten sam sposób przy zderzeniach. To rozdział pracy i energii.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 3 — Praca i energia

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `14.1.02` | 14.3 Energia | Praca jako iloczyn skalarny | goal | `touch-all` | dotknij wszystkie wskazane obiekty (a, b) | tak | tak |
| `14.1.03` | 14.3 Energia | Energia kinetyczna | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `14.1.04` | 14.3 Energia | Zapas wysokości | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `14.1.05` | 14.3 Energia | Suma zapasów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `14.1.06` | 14.3 Energia | Kiedy praca jest zero? | goal | `quiz` | wybierz odpowiedź: ✓ Zero; ○ Maksimum; ○ Ujemna, bo zakręt; ○ żadna z tych | tak | tak |
| `14.1.07` | 14.3 Energia | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |

### Karty kroków (A / B / C)

### 14.1.02 — Praca jako iloczyn skalarny

| | |
|---|---|
| Lp. | 1 / 6 |
| Sekcja | 14.3 Energia |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (a, b) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Praca.** δW = F · dr |
| Po błędzie | — |

**A — młodzież**

> Pchanie przez drogę. Jeśli pchanie i krok są zgodne — robisz robotę. Jeśli w poprzek — zero. Dotknij obu strzałek i ustaw je myślą: to ten sam trik co w preliminariach przy a·b.

**B — student (TTS v4.0)**

> Praca elementarna δW = F · dr. To iloczyn skalarny z modułu 3. Dotknij F i przesunięcia dr.

**C — student+ (tom)**

> δW = F · dr = |F| |dr| cosα. Siła normalna do toru nie wykonuje pracy. Dotknij F oraz dr.

_Korekta (A / B / C / interakcja):_

---

### 14.1.03 — Energia kinetyczna

| | |
|---|---|
| Lp. | 2 / 6 |
| Sekcja | 14.3 Energia |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Energia kinetyczna.** E_k = ½ m v² |
| Po błędzie | — |

**A — młodzież**

> Zapas jazdy: im szybciej i ciężej, tym większy. Praca wypadkowa ten zapas powiększa albo pomniejsza.

**B — student (TTS v4.0)**

> Twierdzenie o energii kinetycznej: W_Σ = ΔE_k, gdzie E_k = ½ m v² (punkt).

**C — student+ (tom)**

> dE_k = F · dr. Dla punktu E_k = ½ m v² = p² / (2m). Siły więzów idealnych (v ⟂ R) nie pracują.

_Korekta (A / B / C / interakcja):_

---

### 14.1.04 — Zapas wysokości

| | |
|---|---|
| Lp. | 3 / 6 |
| Sekcja | 14.3 Energia |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | E_p = m g h |
| Po błędzie | — |

**A — młodzież**

> Ciężarek na górce ma zapas: może zamienić wysokość na jazdę. Żółta strzałka w dół to ciężar, droga w dół zwiększa jazdę.

**B — student (TTS v4.0)**

> Siła ciężkości jest zachowawcza: E_p = m g h (przy stałym g, oś w górę). W = −ΔE_p.

**C — student+ (tom)**

> Pole zachowawcze ⇔ F = −∇E_p ⇔ ∮ F·dr = 0. Ciężar jednorodny: E_p = m g y.

_Korekta (A / B / C / interakcja):_

---

### 14.1.05 — Suma zapasów

| | |
|---|---|
| Lp. | 4 / 6 |
| Sekcja | 14.3 Energia |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Energia mechaniczna.** E_k + E_p = const |
| Po błędzie | — |

**A — młodzież**

> Gdy działa tylko ciężar (albo sprężyna), suma zapasu jazdy i zapasu wysokości zostaje. Tarcie tę sumę zjada.

**B — student (TTS v4.0)**

> Zasada zachowania energii mechanicznej: E_k + E_p = const, gdy pracują wyłącznie siły zachowawcze.

**C — student+ (tom)**

> d(E_k + E_p) = δW_nc. Tarcie kinetyczne, opór: W_nc < 0. Więzy idealne: W_nc = 0.

_Korekta (A / B / C / interakcja):_

---

### 14.1.06 — Kiedy praca jest zero?

| | |
|---|---|
| Lp. | 5 / 6 |
| Sekcja | 14.3 Energia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Zero; ○ Maksimum; ○ Ujemna, bo zakręt; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | F · dr = 0 |
| Po błędzie | cos 90° = 0. Siła dośrodkowa na okręgu nie zmienia E_k. |

**A — młodzież**

> Pchanie jest, krok jest, ale strzałki są prostopadłe. Czy wykonano robotę?

**B — student (TTS v4.0)**

> F ⟂ dr. Ile wynosi δW = F · dr?

**C — student+ (tom)**

> Iloczyn skalarny siły i przesunięcia przy α = 90°:

_Korekta (A / B / C / interakcja):_

---

### 14.1.07 — Domknięcie

| | |
|---|---|
| Lp. | 6 / 6 |
| Sekcja | 14.3 Energia |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Robota to pchanie wzdłuż kroku. Zapas jazdy i zapas wysokości potrafią się wymieniać. To cztery rozdziały laboratorium: strzałki, spoczynek, jazda, przyczyny jazdy.

**B — student (TTS v4.0)**

> W = F·dr, E_k, E_p, zachowanie gdy brak pracy niezachowawczej. Kurs: preliminaria → statyka → kinematyka → dynamika.

**C — student+ (tom)**

> Praca jest 1-formą na przesunięciu. Energia mechaniczna jest całką pierwszą przy siłach potencjalnych. Tu zamykamy mapę czterech rozdziałów.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 9 — Rzut wektora

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `15.1.02` | 15.1 Rzut | Strzałka i jej cień | goal | `touch` | dotknij wskazany obiekt (id: a) | tak | tak |
| `15.1.03` | 15.1 Rzut | Składowa wzdłuż osi | goal | `touch` | dotknij wskazany obiekt (id: ax) | tak | tak |
| `15.2.01` | 15.2 Zadanie — rzut krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `15.2.02` | 15.2 Zadanie — rzut krok po kroku | Krok 1 — długość | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 7; ○ 12; ○ 6 | tak | tak |
| `15.2.03` | 15.2 Zadanie — rzut krok po kroku | Krok 2 — cień na X | goal | `touch` | dotknij wskazany obiekt (id: ax) | tak | tak |
| `15.2.04` | 15.2 Zadanie — rzut krok po kroku | Krok 3 — w górę | goal | `touch` | dotknij wskazany obiekt (id: ay) | tak | tak |
| `15.2.05` | 15.2 Zadanie — rzut krok po kroku | Krok 4 — składamy z powrotem | goal | `quiz` | wybierz odpowiedź: ✓ Tak, zawsze; ○ Tylko gdy \|a\| = 5; ○ Nie, brakuje składowej z; ○ zależy od danych | tak | tak |

### Karty kroków (A / B / C)

### 15.1.02 — Strzałka i jej cień

| | |
|---|---|
| Lp. | 1 / 7 |
| Sekcja | 15.1 Rzut |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: a) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = a_∥ + a_⊥ |
| Po błędzie | — |

**A — młodzież**

> Cień na osi X to kawałek kroku w bok. Reszta idzie w górę. Dotknij długiej strzałki.

**B — student (TTS v4.0)**

> Rzut prostokątny wektora a na oś to składowa równoległa do tej osi. Dotknij a.

**C — student+ (tom)**

> Proj_u a = ((a·û) û). W R² a = a_x i + a_y j, więc rzut na Ox to a_x i. Dotknij a.

_Korekta (A / B / C / interakcja):_

---

### 15.1.03 — Składowa wzdłuż osi

| | |
|---|---|
| Lp. | 2 / 7 |
| Sekcja | 15.1 Rzut |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: ax) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a_x = a · i |
| Po błędzie | — |

**A — młodzież**

> Zielona strzałka leży na osi X — to cień. Dotknij jej.

**B — student (TTS v4.0)**

> Dotknij rzutu a na oś X, czyli a_x i.

**C — student+ (tom)**

> Dotknij Proj_i a = (a·i) i.

_Korekta (A / B / C / interakcja):_

---

### 15.2.01 — Dane

| | |
|---|---|
| Lp. | 3 / 7 |
| Sekcja | 15.2 Zadanie — rzut krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (3, 4) |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Krok a = trzy w prawo i cztery w górę. Najpierw odczytaj długość, potem cień na osi X, potem resztę w górę. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. Dane a = (3, 4). Krok 1: odczytaj |a|. Krok 2: wskaż rzut na oś X. Krok 3: wskaż składową prostopadłą. Przeczytaj treść i idź dalej.

**C — student+ (tom)**

> Zadanie. a = 3i + 4j. Wyznacz |a|, Proj_i a oraz a_⊥ = a − Proj_i a. Przeczytaj i idź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 15.2.02 — Krok 1 — długość

| | |
|---|---|
| Lp. | 4 / 7 |
| Sekcja | 15.2 Zadanie — rzut krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 7; ○ 12; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|a\| = √(3² + 4²) |
| Po błędzie | Pitagoras: 3-4-5. \|a\| = 5, nie suma składowych. |

**A — młodzież**

> Ile kratek ma ten krok? Trójkąt 3–4–5.

**B — student (TTS v4.0)**

> Krok 1. Wybierz |a| = √(3²+4²).

**C — student+ (tom)**

> Krok 1. |a| = √(a·a). Wybierz wartość.

_Korekta (A / B / C / interakcja):_

---

### 15.2.03 — Krok 2 — cień na X

| | |
|---|---|
| Lp. | 5 / 7 |
| Sekcja | 15.2 Zadanie — rzut krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: ax) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rzut na Ox leży na osi X. |

**A — młodzież**

> Dotknij zielonego cienia na osi w prawo. To trzy kratki.

**B — student (TTS v4.0)**

> Krok 2. Dotknij rzutu a na oś X.

**C — student+ (tom)**

> Krok 2. Wskaż Proj_i a = 3i.

_Korekta (A / B / C / interakcja):_

---

### 15.2.04 — Krok 3 — w górę

| | |
|---|---|
| Lp. | 6 / 7 |
| Sekcja | 15.2 Zadanie — rzut krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: ay) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Składowa pionowa startuje z końca cienia na X. |

**A — młodzież**

> Dotknij czerwonej części w górę — to, czego cień na X nie zabrał.

**B — student (TTS v4.0)**

> Krok 3. Dotknij składowej prostopadłej do osi X.

**C — student+ (tom)**

> Krok 3. a_⊥ = a − Proj_i a = 4j. Dotknij jej.

_Korekta (A / B / C / interakcja):_

---

### 15.2.05 — Krok 4 — składamy z powrotem

| | |
|---|---|
| Lp. | 7 / 7 |
| Sekcja | 15.2 Zadanie — rzut krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak, zawsze; ○ Tylko gdy \|a\| = 5; ○ Nie, brakuje składowej z; ○ zależy od danych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = a_∥ + a_⊥ |
| Po błędzie | Rzut prostokątny rozcina a na równoległą i prostopadłą — suma wraca do a. |

**A — młodzież**

> Cień plus kawałek w górę dają z powrotem cały krok. Wybierz.

**B — student (TTS v4.0)**

> Krok 4. Czy a = a_∥ + a_⊥?

**C — student+ (tom)**

> Krok 4. Tożsamość rozkładu ortogonalnego:

_Korekta (A / B / C / interakcja):_

---

## Lekcja 10 — Rozkład w bazie

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `16.1.02` | 16.1 Baza | Klocki i oraz j | goal | `touch` | dotknij wskazany obiekt (id: i) | tak | tak |
| `16.1.03` | 16.1 Baza | Klocek w górę | goal | `touch` | dotknij wskazany obiekt (id: j) | tak | tak |
| `16.2.01` | 16.2 Zadanie — rozkład krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `16.2.02` | 16.2 Zadanie — rozkład krok po kroku | Krok 1 — dwa i | goal | `touch` | dotknij wskazany obiekt (id: vx) | tak | tak |
| `16.2.03` | 16.2 Zadanie — rozkład krok po kroku | Krok 2 — trzy j | goal | `touch` | dotknij wskazany obiekt (id: vy) | tak | tak |
| `16.2.04` | 16.2 Zadanie — rozkład krok po kroku | Krok 3 — zapis | goal | `quiz` | wybierz odpowiedź: ✓ v = 2i + 3j; ○ v = 3i + 2j; ○ v = 2i − 3j; ○ żadna z tych | tak | tak |

### Karty kroków (A / B / C)

### 16.1.02 — Klocki i oraz j

| | |
|---|---|
| Lp. | 1 / 6 |
| Sekcja | 16.1 Baza |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: i) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = v_x i + v_y j |
| Po błędzie | — |

**A — młodzież**

> Każdy krok na planszy to kilka klocków w prawo i kilka w górę. Dotknij krótkiej strzałki w prawo — to klocek i.

**B — student (TTS v4.0)**

> Wersory i, j to baza R². Każdy wektor v = v_x i + v_y j. Dotknij i.

**C — student+ (tom)**

> Baza kanoniczna {i, j} jest ortonormalna. v = (v·i)i + (v·j)j. Dotknij i.

_Korekta (A / B / C / interakcja):_

---

### 16.1.03 — Klocek w górę

| | |
|---|---|
| Lp. | 2 / 6 |
| Sekcja | 16.1 Baza |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: j) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij klocka w górę — to j.

**B — student (TTS v4.0)**

> Dotknij wersora j.

**C — student+ (tom)**

> Dotknij j.

_Korekta (A / B / C / interakcja):_

---

### 16.2.01 — Dane

| | |
|---|---|
| Lp. | 3 / 6 |
| Sekcja | 16.2 Zadanie — rozkład krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = (2, 3) |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Złóż krok dwa w prawo i trzy w górę z klocków i oraz j. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. Dane v = (2, 3). Krok 1: wskaż 2i. Krok 2: wskaż 3j. Krok 3: zapisz kombinację. Idź dalej.

**C — student+ (tom)**

> Zadanie. Rozłóż v = 2i + 3j w bazie kanonicznej. Przeczytaj i przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 16.2.02 — Krok 1 — dwa i

| | |
|---|---|
| Lp. | 4 / 6 |
| Sekcja | 16.2 Zadanie — rozkład krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: vx) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | 2i leży na osi X i ma długość 2. |

**A — młodzież**

> Dotknij poziomej części: dwa klocki i.

**B — student (TTS v4.0)**

> Krok 1. Dotknij wektora 2i.

**C — student+ (tom)**

> Krok 1. Wskaż (v·i)i = 2i.

_Korekta (A / B / C / interakcja):_

---

### 16.2.03 — Krok 2 — trzy j

| | |
|---|---|
| Lp. | 5 / 6 |
| Sekcja | 16.2 Zadanie — rozkład krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: vy) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | 3j jest pionowe, długość 3. |

**A — młodzież**

> Dotknij pionowej części: trzy klocki j.

**B — student (TTS v4.0)**

> Krok 2. Dotknij 3j.

**C — student+ (tom)**

> Krok 2. Wskaż (v·j)j = 3j.

_Korekta (A / B / C / interakcja):_

---

### 16.2.04 — Krok 3 — zapis

| | |
|---|---|
| Lp. | 6 / 6 |
| Sekcja | 16.2 Zadanie — rozkład krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ v = 2i + 3j; ○ v = 3i + 2j; ○ v = 2i − 3j; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v = 2i + 3j |
| Po błędzie | Najpierw składowa x (2), potem y (3). |

**A — młodzież**

> Jak zapisać ten krok z klocków i oraz j?

**B — student (TTS v4.0)**

> Krok 3. Wybierz poprawny rozkład v.

**C — student+ (tom)**

> Krok 3. v w bazie {i, j}:

_Korekta (A / B / C / interakcja):_

---

## Lekcja 4 — Redukcja układu sił

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `17.1.02` | 17.1 Redukcja | Wypadkowa i kręcenie | goal | `touch` | dotknij wskazany obiekt (id: R) | tak | tak |
| `17.2.01` | 17.2 Zadanie — redukcja krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `17.2.02` | 17.2 Zadanie — redukcja krok po kroku | Krok 1 — wypadkowa | goal | `touch` | dotknij wskazany obiekt (id: R) | tak | tak |
| `17.2.03` | 17.2 Zadanie — redukcja krok po kroku | Krok 2 — moment w O | goal | `quiz` | wybierz odpowiedź: ✓ +1 (k); ○ −1 (k); ○ 0; ○ żadna z tych | tak | tak |
| `17.2.04` | 17.2 Zadanie — redukcja krok po kroku | Krok 3 — wniosek | goal | `quiz` | wybierz odpowiedź: ✓ Wypadkowa plus moment w O; ○ Czysta para; ○ Siły się znoszą; ○ żadna z tych | tak | tak |
| `6.3.01` | Zasady statyki | Linia działania | goal | `snap` | przeciągnij do świecącego pierścienia (F → line-zone). Scena: F: ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `6.3.02` | Zasady statyki | Quiz: nośna | goal | `quiz` | wybierz odpowiedź: ✓ Tak; ○ Nie; ○ Tylko gdy F = 0; ○ Tylko w spoczynku. Scena: F: ślizg wzdłuż linii działania; strefa przyciągania (1) | tak | tak |
| `6.4.01` | Zasady statyki | Siły zbieżne | goal | `touch-all` | dotknij wszystkie wskazane obiekty (a, b). Scena: suwak kąta α; równoległobok; F₁: obróć grot (długość zablokowana); F₂: obróć grot (długość zablokowana) | tak | tak |
| `6.4.02` | Zasady statyki | Quiz: \|R\| | goal | `angle` | ustaw kąt ≈ 180° (tolerancja 14°). Scena: suwak kąta α; równoległobok; F₁: obróć grot (długość zablokowana); F₂: obróć grot (długość zablokowana) | tak | tak |
| `6.9.00` | Zasady statyki | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ dalej: równowaga; ○ dalej: energia; ○ dalej: tarcie; ○ koniec kursu. Scena: równoległobok | tak | tak |
| `17.3.01` | Zmiana bieguna | Ten sam układ, inny punkt | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Biegun | tak | tak |
| `17.3.02` | Zmiana bieguna | Liczba | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 4; ○ 6; ○ −2. Scena: tablica: Przykład | tak | tak |
| `17.3.03` | Zmiana bieguna | Gdy pchania brak | goal | `quiz` | wybierz odpowiedź: ✓ zostaje ten sam; ○ zawsze znika; ○ równa się ramieniu; ○ podwaja się przy każdym kroku | tak | tak |
| `17.c.01` | Ćwiczenia | Wypadkowa | goal | `quiz` | wybierz odpowiedź: ✓ (3, 2); ○ (3, 0); ○ (0, 2); ○ (2, 3). Scena: tablica: Wypadkowa | tak | tak |
| `17.c.02` | Ćwiczenia | Torsor | goal | `quiz` | wybierz odpowiedź: ✓ wypadkowej i momentu względem O; ○ samej masy; ○ samego pola skalarnego; ○ trzech podpór. Scena: tablica: Torsor | tak | tak |
| `17.c.03` | Ćwiczenia | Niezmiennik | goal | `quiz` | wybierz odpowiedź: ✓ wypadkowa sił; ○ moment względem O; ○ ramię; ○ współrzędna bieguna. Scena: tablica: Niezmiennik | tak | tak |
| `17.c.04` | Ćwiczenia | Przeniesienie | goal | `quiz` | wybierz odpowiedź: ✓ M_A = M_O + r × R; ○ M_A = M_O; ○ M_A = R; ○ M_A = r · R. Scena: tablica: Przeniesienie | tak | tak |
| `17.c.05` | Ćwiczenia | Liczba | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 4; ○ 6; ○ 0. Scena: tablica: Liczba | tak | tak |
| `17.c.06` | Ćwiczenia | Linia działania | goal | `quiz` | wybierz odpowiedź: ✓ przesunąć wzdłuż jej linii działania; ○ przesunąć równolegle w bok bez zmiany skutku; ○ zamienić w skalar; ○ usunąć. Scena: tablica: Linia działania | tak | tak |
| `17.c.07` | Ćwiczenia | Równoległobok | goal | `quiz` | wybierz odpowiedź: ✓ przekątną równoległoboku; ○ różnicę długości; ○ iloczyn skalarny; ○ poziomicę. Scena: tablica: Równoległobok | tak | tak |
| `17.c.08` | Ćwiczenia | Para | goal | `quiz` | wybierz odpowiedź: ✓ parą sił; ○ jedną siłą; ○ równowagą; ○ polem skalarnym. Scena: tablica: Para | tak | tak |
| `17.c.09` | Ćwiczenia | Siła wypadkowa | goal | `quiz` | wybierz odpowiedź: ✓ tak; ○ nie, moment jest zawsze wszędzie ten sam; ○ tylko w przestrzeni i nigdy na płaszczyźnie; ○ tylko gdy R = 0. Scena: tablica: Siła wypadkowa | tak | tak |
| `17.c.10` | Ćwiczenia | Biegun na sile | goal | `quiz` | wybierz odpowiedź: ✓ zero; ○ R; ○ zawsze M_O; ○ masa. Scena: tablica: Biegun na sile | tak | tak |
| `17.c.11` | Ćwiczenia | Dwie siły równoległe zgodne | goal | `quiz` | wybierz odpowiedź: ✓ 6 N w tę samą stronę; ○ 2 N; ○ 8 N przeciwnie; ○ 0. Scena: tablica: Dwie siły równoległe zgodne | tak | tak |
| `17.c.12` | Ćwiczenia | Równoległe przeciwne | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 10 N; ○ 5 N; ○ 25 N. Scena: tablica: Równoległe przeciwne | tak | tak |

### Karty kroków (A / B / C)

### 17.1.02 — Wypadkowa i kręcenie

| | |
|---|---|
| Lp. | 1 / 25 |
| Sekcja | 17.1 Redukcja |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: R) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R = Σ F,   M_O = Σ r × F |
| Po błędzie | — |

**A — młodzież**

> Wiele pchań można zastąpić jednym pchaniem w O i jednym kręceniem wokół O. Dotknij zielonej wypadkowej.

**B — student (TTS v4.0)**

> Układ sił redukujemy do bieguna O: R = ΣF oraz M_O = Σ (r_i × F_i). Dotknij R.

**C — student+ (tom)**

> Torsor w O to para (R, M_O). R jest niezmiennikiem. Dotknij R.

_Korekta (A / B / C / interakcja):_

---

### 17.2.01 — Dane

| | |
|---|---|
| Lp. | 2 / 25 |
| Sekcja | 17.2 Zadanie — redukcja krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Dwa pchania: F₁ = 3 w prawo na wysokości 1, F₂ = 2 w górę na x = 2. Krok po kroku: suma, potem kręcenie w O. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. F₁ = (3, 0) na prostej y = 1, F₂ = (0, 2) na prostej x = 2. Wyznacz R oraz M_O. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie. Zredukuj układ do O: R = F₁+F₂, M_O = r₁×F₁ + r₂×F₂. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 17.2.02 — Krok 1 — wypadkowa

| | |
|---|---|
| Lp. | 3 / 25 |
| Sekcja | 17.2 Zadanie — redukcja krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: R) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R = (3, 2) |
| Po błędzie | R to suma wektorów sił, niezależnie od nośnych. |

**A — młodzież**

> Dotknij zielonej strzałki: 3 w prawo i 2 w górę razem.

**B — student (TTS v4.0)**

> Krok 1. Dotknij R = F₁ + F₂ = (3, 2).

**C — student+ (tom)**

> Krok 1. Wskaż R = (3, 2).

_Korekta (A / B / C / interakcja):_

---

### 17.2.03 — Krok 2 — moment w O

| | |
|---|---|
| Lp. | 4 / 25 |
| Sekcja | 17.2 Zadanie — redukcja krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ +1 (k); ○ −1 (k); ○ 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | M_O = r₁×F₁ + r₂×F₂ |
| Po błędzie | −3 + 4 = +1. Momenty od obu sił nie znoszą się do zera. |

**A — młodzież**

> F₁ kręci w jedną stronę, F₂ w drugą. Wybierz M_O.

**B — student (TTS v4.0)**

> Krok 2. r₁=(0,1), F₁=(3,0) → r₁×F₁ = −3 k. r₂=(2,0), F₂=(0,2) → +4 k. Wybierz M_O · k.

**C — student+ (tom)**

> Krok 2. M_O = (−3 + 4) k. Wybierz składową z.

_Korekta (A / B / C / interakcja):_

---

### 17.2.04 — Krok 3 — wniosek

| | |
|---|---|
| Lp. | 5 / 25 |
| Sekcja | 17.2 Zadanie — redukcja krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Wypadkowa plus moment w O; ○ Czysta para; ○ Siły się znoszą; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (R, M_O) ≠ (0, M) |
| Po błędzie | Para wymaga R = 0. Tu R = (3, 2). |

**A — młodzież**

> Są i pchanie, i kręcenie w O. Czy to para (samo kręcenie)?

**B — student (TTS v4.0)**

> Krok 3. R ≠ 0 i M_O ≠ 0. Czym jest redukcja?

**C — student+ (tom)**

> Krok 3. Torsor (R, M_O) z R≠0. To nie czysta para.

_Korekta (A / B / C / interakcja):_

---

### 6.3.01 — Linia działania

| | |
|---|---|
| Lp. | 6 / 25 |
| Sekcja | Zasady statyki |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (F → line-zone). Scena: F: ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć trzon. Strzałka jedzie tylko po kresce ℓ, do B. |
| Wzór na tablicy | **Wektor przesuwny.** F(r) = F(r + λ n̂) |
| Po błędzie | To nie jest punkt na linii działania. |

**A — młodzież**

> Linia przerywana oznacza prostą, wzdłuż której wolno przesuwać strzałkę. Proszę dotknąć tej prostej, a następnie przesunąć siłę wzdłuż niej — nie w bok.

**B — student (TTS v4.0)**

> W statyce ciała sztywnego siła zewnętrzna jest wektorem przesuwnym. Przesunięcie wzdłuż linii działania nie narusza statycznej równoważności układu. Przesunięcie prostopadłe do tej linii zmienia moment siły. Proszę dotknąć linii działania, potem przesunąć F do B.

**C — student+ (tom)**

> Wektor przesuwny spełnia warunek F(r) = F(r + λ n̂), gdzie n̂ jest wersorem linii działania. Nie należy go mylić z wektorem swobodnym. Proszę dotknąć linii ℓ i przesunąć F do B.

_Korekta (A / B / C / interakcja):_

---

### 6.3.02 — Quiz: nośna

| | |
|---|---|
| Lp. | 7 / 25 |
| Sekcja | Zasady statyki |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak; ○ Nie; ○ Tylko gdy F = 0; ○ Tylko w spoczynku. Scena: F: ślizg wzdłuż linii działania; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wektor przesuwny.** F(r) = F(r + λ n̂) |
| Po błędzie | W statyce ciała sztywnego ślizg wzdłuż nośnej nie narusza równoważności. Bok zmienia moment. |

**A — młodzież**

> Po przesunięciu wzdłuż prostej: czy jest to nadal ta sama siła?

**B — student (TTS v4.0)**

> Przesunięcie siły wzdłuż linii działania, rozważane w statyce ciała sztywnego:

**C — student+ (tom)**

> Proszę zapisać warunek F(r) = F(r + λ n̂) i wskazać zakres stosowalności: siły zewnętrzne w statyce ciała sztywnego.

_Korekta (A / B / C / interakcja):_

---

### 6.4.01 — Siły zbieżne

| | |
|---|---|
| Lp. | 8 / 25 |
| Sekcja | Zasady statyki |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (a, b). Scena: suwak kąta α; równoległobok; F₁: obróć grot (długość zablokowana); F₂: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij F₁ i F₂. Suwakiem kąta zobaczysz, jak zmienia się R. |
| Wzór na tablicy | **Równoległobok.** R = F₁ + F₂ |
| Po błędzie | — |

**A — młodzież**

> Z jednego punktu wychodzą dwie strzałki. Przekątna równoległoboku przedstawia ich sumę. Zwroty zgodne wydłużają przekątną; zwroty przeciwne i równe długości — sprowadzają ją do punktu. Proszę dotknąć obu sił i zmienić kąt.

**B — student (TTS v4.0)**

> Siły zbieżne dodaje się według reguły równoległoboku. Dwie siły o wartości 10 N, tworzące kąt prosty, dają |R| = √200 ≈ 14,1 N, nie zaś 20 N. Proszę dotknąć F₁ i F₂, a następnie zmienić kąt.

**C — student+ (tom)**

> W składowych R_i = F₁i + F₂i. Moduł: |R| = √(F₁² + F₂² + 2 F₁ F₂ cos θ). Dla θ = 90° wzór sprowadza się do twierdzenia Pitagorasa; dla 0° siły są zgodnie równoległe, dla 180° — przeciwnie równoległe. Proszę zmienić kąt θ.

_Korekta (A / B / C / interakcja):_

---

### 6.4.02 — Quiz: |R|

| | |
|---|---|
| Lp. | 9 / 25 |
| Sekcja | Zasady statyki |
| Tryb | goal |
| Cel (silnik) | `angle` |
| Interakcja | ustaw kąt ≈ 180° (tolerancja 14°). Scena: suwak kąta α; równoległobok; F₁: obróć grot (długość zablokowana); F₂: obróć grot (długość zablokowana) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Naprzeciw: suwak kąta ≈ 180°. |
| Wzór na tablicy | **Równoległobok.** R = F₁ + F₂ |
| Po błędzie | Przy 90° \|R\| = 5√2 N, nie suma 10 i nie iloczyn 25. |

**A — młodzież**

> Proszę ustawić strzałki przeciwnie, o jednakowych długościach. Przekątna znika.

**B — student (TTS v4.0)**

> Dwie siły o wartości 5 N tworzą kąt 90°. Moduł wypadkowej wynosi:

**C — student+ (tom)**

> Proszę obliczyć |R| dla F₁ = F₂ = 8 N oraz θ = 120°. Wynik: 8 N.

_Korekta (A / B / C / interakcja):_

---

### 6.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 10 / 25 |
| Sekcja | Zasady statyki |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dalej: równowaga; ○ dalej: energia; ○ dalej: tarcie; ○ koniec kursu. Scena: równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Siłę wolno prowadzić wzdłuż zaznaczonej prostej, a pchania zbieżne składa się w równoległobok. Proszę wskazać kartę dalszego ciągu.

**B — student (TTS v4.0)**

> Zasady statyki: siła na ciele sztywnym jest wektorem przesuwnym, siły zbieżne sumuje równoległobok. Dalej są warunki równowagi.

**C — student+ (tom)**

> Przesunięcie siły wzdłuż linii działania zostawia moment względem punktów tej prostej. Przesunięcie w bok zmienia moment. Dalej są warunki równowagi.

_Korekta (A / B / C / interakcja):_

---

### 17.3.01 — Ten sam układ, inny punkt

| | |
|---|---|
| Lp. | 11 / 25 |
| Sekcja | Zmiana bieguna |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Biegun |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Układ sił umiesz zebrać przy punkcie O: jedno pchanie i jedno kręcenie. Przy innym punkcie pchanie zostaje, kręcenie zwykle się zmienia. Idź dalej.

**B — student (TTS v4.0)**

> R jest wspólne. M_A = M_O + r × R, gdzie r biegnie od A do O. Idź dalej.

**C — student+ (tom)**

> Zmiana bieguna: M_A = M_O + r_{A→O} × R. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 17.3.02 — Liczba

| | |
|---|---|
| Lp. | 12 / 25 |
| Sekcja | Zmiana bieguna |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 4; ○ 6; ○ −2. Scena: tablica: Przykład |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodaj moment wypadkowej do starego momentu. |

**A — młodzież**

> M_O ma składową 4, wypadkowa (0, −2), a od nowego punktu A do O jest krok (1, 0). Jaka jest nowa składowa momentu?

**B — student (TTS v4.0)**

> r × R dokłada 1·(−2). Wskaż M_A.

**C — student+ (tom)**

> 4 + (−2) = 2. Wskaż składową.

_Korekta (A / B / C / interakcja):_

---

### 17.3.03 — Gdy pchania brak

| | |
|---|---|
| Lp. | 13 / 25 |
| Sekcja | Zmiana bieguna |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zostaje ten sam; ○ zawsze znika; ○ równa się ramieniu; ○ podwaja się przy każdym kroku |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Nie ma siły, której ramię mogłoby dojść. |

**A — młodzież**

> Wypadkowa jest zerem. Moment przy zmianie bieguna…

**B — student (TTS v4.0)**

> r × R = 0. Wskaż los momentu.

**C — student+ (tom)**

> Para: moment swobodny. Wskaż los.

_Korekta (A / B / C / interakcja):_

---

### 17.c.01 — Wypadkowa

| | |
|---|---|
| Lp. | 14 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (3, 2); ○ (3, 0); ○ (0, 2); ○ (2, 3). Scena: tablica: Wypadkowa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodaj składowe. |

**A — młodzież**

> F1 = (3, 0), F2 = (0, 2). Jaka jest wypadkowa?

**B — student (TTS v4.0)**

> R = ΣF. Wskaż R.

**C — student+ (tom)**

> (3, 2). Wskaż wektor.

_Korekta (A / B / C / interakcja):_

---

### 17.c.02 — Torsor

| | |
|---|---|
| Lp. | 15 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wypadkowej i momentu względem O; ○ samej masy; ○ samego pola skalarnego; ○ trzech podpór. Scena: tablica: Torsor |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pchanie i kręcenie w wybranym punkcie. |

**A — młodzież**

> Redukcja do bieguna O składa się z…

**B — student (TTS v4.0)**

> Wskaż parę (R, M_O).

**C — student+ (tom)**

> R = ΣF, M_O = Σ r × F. Wskaż parę.

_Korekta (A / B / C / interakcja):_

---

### 17.c.03 — Niezmiennik

| | |
|---|---|
| Lp. | 16 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wypadkowa sił; ○ moment względem O; ○ ramię; ○ współrzędna bieguna. Scena: tablica: Niezmiennik |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Suma sił jest jedna. |

**A — młodzież**

> Która wielkość redukcji nie zależy od wyboru bieguna?

**B — student (TTS v4.0)**

> R jest niezmiennikiem. Wskaż ją.

**C — student+ (tom)**

> ΣF nie rusza się przy zmianie bieguna. Wskaż wielkość.

_Korekta (A / B / C / interakcja):_

---

### 17.c.04 — Przeniesienie

| | |
|---|---|
| Lp. | 17 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ M_A = M_O + r × R; ○ M_A = M_O; ○ M_A = R; ○ M_A = r · R. Scena: tablica: Przeniesienie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Nowe kręcenie = stare plus ramię wypadkowej. |

**A — młodzież**

> Wzór zmiany bieguna z O na A, gdy wektor od A do O oznaczysz r. Który zapis jest dobry?

**B — student (TTS v4.0)**

> M_A = M_O + r × R, r od nowego bieguna do starego. Wskaż wzór.

**C — student+ (tom)**

> Dokładasz moment wypadkowej przesuniętej o r. Wskaż wzór.

_Korekta (A / B / C / interakcja):_

---

### 17.c.05 — Liczba

| | |
|---|---|
| Lp. | 18 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 4; ○ 6; ○ 0. Scena: tablica: Liczba |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw iloczyn r × R, potem dodaj do starego momentu. |

**A — młodzież**

> M_O = 4 k, R = (0, −2), wektor od nowego bieguna A do O to (1, 0). Jaka jest składowa M_A?

**B — student (TTS v4.0)**

> r × R = 1·(−2) = −2, M_A = 4 − 2. Wskaż składową.

**C — student+ (tom)**

> 2. Wskaż M_A · k.

_Korekta (A / B / C / interakcja):_

---

### 17.c.06 — Linia działania

| | |
|---|---|
| Lp. | 19 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ przesunąć wzdłuż jej linii działania; ○ przesunąć równolegle w bok bez zmiany skutku; ○ zamienić w skalar; ○ usunąć. Scena: tablica: Linia działania |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W bok zmieniłby się moment. |

**A — młodzież**

> Siłę na ciele sztywnym wolno…

**B — student (TTS v4.0)**

> Wektor przesuwny. Wskaż dozwolony ruch.

**C — student+ (tom)**

> Przesunięcie wzdłuż nośnej nie zmienia momentu względem punktów. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 17.c.07 — Równoległobok

| | |
|---|---|
| Lp. | 20 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ przekątną równoległoboku; ○ różnicę długości; ○ iloczyn skalarny; ○ poziomicę. Scena: tablica: Równoległobok |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwie krawędzie, przekątna jest sumą. |

**A — młodzież**

> Dwie siły zbieżne. Wypadkową rysujesz jako…

**B — student (TTS v4.0)**

> Reguła równoległoboku. Wskaż konstrukcję.

**C — student+ (tom)**

> Przekątna. Wskaż konstrukcję.

_Korekta (A / B / C / interakcja):_

---

### 17.c.08 — Para

| | |
|---|---|
| Lp. | 21 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ parą sił; ○ jedną siłą; ○ równowagą; ○ polem skalarnym. Scena: tablica: Para |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zostaje samo kręcenie. |

**A — młodzież**

> R = 0 i M_O ≠ 0. Czym jest redukcja?

**B — student (TTS v4.0)**

> Czysta para. Wskaż nazwę.

**C — student+ (tom)**

> Moment nie zależy wtedy od bieguna. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 17.c.09 — Siła wypadkowa

| | |
|---|---|
| Lp. | 22 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ tak; ○ nie, moment jest zawsze wszędzie ten sam; ○ tylko w przestrzeni i nigdy na płaszczyźnie; ○ tylko gdy R = 0. Scena: tablica: Siła wypadkowa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siłę wypadkową ustawiasz tak, by jej ramię zjadło moment. |

**A — młodzież**

> R ≠ 0. Da się znaleźć linię, na której moment względem jej punktów znika?

**B — student (TTS v4.0)**

> Oś centralna. Wskaż odpowiedź.

**C — student+ (tom)**

> Redukcja do samej siły na właściwej prostej. Wskaż odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 17.c.10 — Biegun na sile

| | |
|---|---|
| Lp. | 23 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zero; ○ R; ○ zawsze M_O; ○ masa. Scena: tablica: Biegun na sile |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła przez A nie kręci wokół A, a pary brak. |

**A — młodzież**

> Wypadkowa przechodzi przez A. Czemu równa się M_A?

**B — student (TTS v4.0)**

> Ramię wypadkowej względem A jest zero, zostaje tylko to, co nie jest parą od R. Jeśli redukcja jest równoważna samej R na tej linii, M_A = 0. Wskaż moment.

**C — student+ (tom)**

> Dla układu równoważnego jednej sile na linii przez A. Wskaż M_A.

_Korekta (A / B / C / interakcja):_

---

### 17.c.11 — Dwie siły równoległe zgodne

| | |
|---|---|
| Lp. | 24 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6 N w tę samą stronę; ○ 2 N; ○ 8 N przeciwnie; ○ 0. Scena: tablica: Dwie siły równoległe zgodne |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zgodne zwroty dodają wartości. |

**A — młodzież**

> Dwie zgodne siły równoległe 2 N i 4 N. Jaka jest wypadkowa?

**B — student (TTS v4.0)**

> R = 6 N, zwrot zgodny. Wskaż R.

**C — student+ (tom)**

> Suma wartości przy zgodnych zwrotach. Wskaż R.

_Korekta (A / B / C / interakcja):_

---

### 17.c.12 — Równoległe przeciwne

| | |
|---|---|
| Lp. | 25 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 10 N; ○ 5 N; ○ 25 N. Scena: tablica: Równoległe przeciwne |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wartości równe, zwroty przeciwne. |

**A — młodzież**

> Siły równoległe 5 N i 5 N, przeciwne zwroty, różne linie. Jaka jest wypadkowa sił?

**B — student (TTS v4.0)**

> R = 0. Wskaż R.

**C — student+ (tom)**

> Zostaje para. Wskaż R.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 5 — Belka i reakcje

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `18.1.02` | 18.1 Belka | Dwie podpory | goal | `touch` | dotknij wskazany obiekt (id: G) | tak | tak |
| `18.2.01` | 18.2 Zadanie — belka krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `18.2.02` | 18.2 Zadanie — belka krok po kroku | Krok 1 — ciężar | goal | `touch` | dotknij wskazany obiekt (id: G) | tak | tak |
| `18.2.03` | 18.2 Zadanie — belka krok po kroku | Krok 2 — moment w A | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 10; ○ 2,5; ○ 6 | tak | tak |
| `18.2.04` | 18.2 Zadanie — belka krok po kroku | Krok 3 — suma pionowa | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 10; ○ 0; ○ 6 | tak | tak |
| `18.2.05` | 18.2 Zadanie — belka krok po kroku | Krok 4 — obie reakcje | goal | `touch-all` | dotknij wszystkie wskazane obiekty (RA, RB) | tak | tak |
| `18.3.01` | Obciążenie ciągłe i podpory | Deszcz sił | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: q | tak | tak |
| `18.3.02` | Obciążenie ciągłe i podpory | Wypadkowa q | goal | `quiz` | wybierz odpowiedź: ✓ 8 kN; ○ 2 kN; ○ 6 kN; ○ 4 kN | tak | tak |
| `18.3.03` | Obciążenie ciągłe i podpory | Gdzie ją postawić | goal | `quiz` | wybierz odpowiedź: ✓ w połowie długości; ○ zawsze na lewej podporze; ○ poza belką; ○ w nieskończoności | tak | tak |
| `18.3.04` | Obciążenie ciągłe i podpory | Trzy podpory | goal | `quiz` | wybierz odpowiedź: ✓ przesuwna, cylindryczna, zamurowanie; ○ kulista, nić, gradient; ○ węzeł, sekcja, pręt; ○ para, pęd, praca | tak | tak |
| `18.3.05` | Obciążenie ciągłe i podpory | Ile niewiadomych | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 4; ○ 1; ○ 6 | tak | tak |
| `18.3.06` | Obciążenie ciągłe i podpory | Wspornik | goal | `quiz` | wybierz odpowiedź: ✓ F L; ○ F / L; ○ F; ○ 0 | tak | tak |
| `18.9.00` | Obciążenie ciągłe i podpory | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ równania równowagi belki; ○ rotację pola; ○ metodę węzłów kratownicy; ○ zasadę pędu | tak | tak |
| `18.c.01` | Ćwiczenia | Dwie podpory | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 4; ○ 6. Scena: tablica: Dwie podpory | tak | tak |
| `18.c.02` | Ćwiczenia | Równania | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 1; ○ 2. Scena: tablica: Równania | tak | tak |
| `18.c.03` | Ćwiczenia | Ciężar skupiony | goal | `quiz` | wybierz odpowiedź: ✓ po 5 kN; ○ 10 i 0; ○ po 10 kN; ○ 0 i 0. Scena: tablica: Ciężar skupiony | tak | tak |
| `18.c.04` | Ćwiczenia | Moment w podporze | goal | `quiz` | wybierz odpowiedź: ✓ wyznaczyć reakcję, która nie przechodzi przez A; ○ wyznaczyć masę; ○ pominąć obciążenie; ○ dostać dywergencję. Scena: tablica: Moment w podporze | tak | tak |
| `18.c.05` | Ćwiczenia | Obciążenie ciągłe | goal | `quiz` | wybierz odpowiedź: ✓ qL; ○ q/L; ○ q; ○ 0. Scena: tablica: Obciążenie ciągłe | tak | tak |
| `18.c.06` | Ćwiczenia | Gdzie zaczepić | goal | `quiz` | wybierz odpowiedź: ✓ w połowie długości obciążenia; ○ na lewej podporze zawsze; ○ poza belką; ○ w utwierdzeniu tylko. Scena: tablica: Gdzie zaczepić | tak | tak |
| `18.c.07` | Ćwiczenia | Przesuwna | goal | `quiz` | wybierz odpowiedź: ✓ jedną, prostopadłą do toru; ○ dwie siły i moment; ○ sam moment; ○ żadnej. Scena: tablica: Przesuwna | tak | tak |
| `18.c.08` | Ćwiczenia | Cylindryczna | goal | `quiz` | wybierz odpowiedź: ✓ dwa przesunięcia i puszcza obrót; ○ tylko obrót; ○ trzy ruchy; ○ nic. Scena: tablica: Cylindryczna | tak | tak |
| `18.c.09` | Ćwiczenia | Zamurowanie | goal | `quiz` | wybierz odpowiedź: ✓ F L; ○ F / L; ○ F; ○ 0. Scena: tablica: Zamurowanie | tak | tak |
| `18.c.10` | Ćwiczenia | Reakcja wspornika | goal | `quiz` | wybierz odpowiedź: ✓ F; ○ F/2; ○ 0; ○ 2F. Scena: tablica: Reakcja wspornika | tak | tak |
| `18.c.11` | Ćwiczenia | q i skupiona | goal | `quiz` | wybierz odpowiedź: ✓ piszesz równania równowagi belki; ○ pomijasz podpory; ○ liczysz rotację pola; ○ dzielisz q przez masę. Scena: tablica: q i skupiona | tak | tak |
| `18.c.12` | Ćwiczenia | Trzy nazwy | goal | `quiz` | wybierz odpowiedź: ✓ przesuwna, cylindryczna, zamurowanie; ○ kulista, nić, pole; ○ dywergencja, rotacja, gradient; ○ para, pęd, energia. Scena: tablica: Trzy nazwy | tak | tak |

### Karty kroków (A / B / C)

### 18.1.02 — Dwie podpory

| | |
|---|---|
| Lp. | 1 / 25 |
| Sekcja | 18.1 Belka |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: G) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R_A + R_B = G |
| Po błędzie | — |

**A — młodzież**

> Deska na dwóch nogach, ciężar na środku. Nogi pchają do góry. Dotknij ciężaru.

**B — student (TTS v4.0)**

> Belka AB, podpory w A i B, ciężar G pośrodku. Reakcje R_A, R_B. Dotknij G.

**C — student+ (tom)**

> Belka swobodnie podparta, obciążenie skupione. Statycznie wyznaczalna: ΣF_y = 0, ΣM_A = 0. Dotknij G.

_Korekta (A / B / C / interakcja):_

---

### 18.2.01 — Dane

| | |
|---|---|
| Lp. | 2 / 25 |
| Sekcja | 18.2 Zadanie — belka krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Deska długości 4, ciężar 10 na środku. Szukamy pchań nóg. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. Belka L = 4, G = 10 w środku, podpory A i B na końcach. Wyznacz R_A, R_B. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie. AB = 4, G = 10 w x = 2 od A. ΣM_A = 0, potem ΣF_y = 0. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 18.2.02 — Krok 1 — ciężar

| | |
|---|---|
| Lp. | 3 / 25 |
| Sekcja | 18.2 Zadanie — belka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: G) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij ciężaru na środku deski.

**B — student (TTS v4.0)**

> Krok 1. Dotknij G — jedyne obciążenie dane.

**C — student+ (tom)**

> Krok 1. Wskaż siłę czynną G.

_Korekta (A / B / C / interakcja):_

---

### 18.2.03 — Krok 2 — moment w A

| | |
|---|---|
| Lp. | 4 / 25 |
| Sekcja | 18.2 Zadanie — belka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 10; ○ 2,5; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R_B · 4 = 10 · 2 |
| Po błędzie | R_B · 4 = 20, więc R_B = 5. Nie cały ciężar na B. |

**A — młodzież**

> Kręcenie ciężaru wokół A: ramię 2, ciężar 10. Noga B musi dać tyle samo. Ile wynosi R_B?

**B — student (TTS v4.0)**

> Krok 2. ΣM_A = 0: G · 2 − R_B · 4 = 0. Wybierz R_B.

**C — student+ (tom)**

> Krok 2. R_B = (G L/2) / L = G/2. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 18.2.04 — Krok 3 — suma pionowa

| | |
|---|---|
| Lp. | 5 / 25 |
| Sekcja | 18.2 Zadanie — belka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 10; ○ 0; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R_A + 5 − 10 = 0 |
| Po błędzie | Symetria: środek → R_A = R_B = 5. |

**A — młodzież**

> Ciężar 10 w dół, noga B daje 5 w górę. Ile musi dać noga A?

**B — student (TTS v4.0)**

> Krok 3. ΣF_y = 0: R_A + R_B − G = 0. Wybierz R_A.

**C — student+ (tom)**

> Krok 3. R_A = G − R_B. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 18.2.05 — Krok 4 — obie reakcje

| | |
|---|---|
| Lp. | 6 / 25 |
| Sekcja | 18.2 Zadanie — belka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (RA, RB) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dotknij obu nóg — obie pchają po 5 w górę.

**B — student (TTS v4.0)**

> Krok 4. Dotknij R_A i R_B. Sprawdzenie: 5+5=10.

**C — student+ (tom)**

> Krok 4. Wskaż obie reakcje. ΣF_y i ΣM są spełnione.

_Korekta (A / B / C / interakcja):_

---

### 18.3.01 — Deszcz sił

| | |
|---|---|
| Lp. | 7 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: q |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Obciążenie ciągłe q zamieniasz na jedną siłę q razy długość, zaczepioną w środku odcinka. Idź dalej.

**B — student (TTS v4.0)**

> Q = qL w środku ciężkości prostokąta obciążenia. Idź dalej.

**C — student+ (tom)**

> Dla q = const środek leży w połowie przedziału. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 18.3.02 — Wypadkowa q

| | |
|---|---|
| Lp. | 8 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 8 kN; ○ 2 kN; ○ 6 kN; ○ 4 kN |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wysokość razy szerokość prostokąta. |

**A — młodzież**

> q = 2 kN/m na 4 m. Jaka jest wypadkowa?

**B — student (TTS v4.0)**

> Oblicz qL.

**C — student+ (tom)**

> 8 kN. Wskaż Q.

_Korekta (A / B / C / interakcja):_

---

### 18.3.03 — Gdzie ją postawić

| | |
|---|---|
| Lp. | 9 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ w połowie długości; ○ zawsze na lewej podporze; ○ poza belką; ○ w nieskończoności |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Środek prostokąta jest w połowie. |

**A — młodzież**

> Jednostajne q na całej belce. Wypadkową stawiasz…

**B — student (TTS v4.0)**

> Wskaż punkt zaczepienia.

**C — student+ (tom)**

> Środek odcinka. Wskaż punkt.

_Korekta (A / B / C / interakcja):_

---

### 18.3.04 — Trzy podpory

| | |
|---|---|
| Lp. | 10 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ przesuwna, cylindryczna, zamurowanie; ○ kulista, nić, gradient; ○ węzeł, sekcja, pręt; ○ para, pęd, praca |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna, dwie albo trzy niewiadome. |

**A — młodzież**

> Która trójka jest podporami belki: rolka, przegub, ściana?

**B — student (TTS v4.0)**

> Wskaż nazwy.

**C — student+ (tom)**

> Przesuwna, cylindryczna, zamurowanie. Wskaż trójkę.

_Korekta (A / B / C / interakcja):_

---

### 18.3.05 — Ile niewiadomych

| | |
|---|---|
| Lp. | 11 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 4; ○ 1; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Tyle, ile równań belki płaskiej. |

**A — młodzież**

> Przegub i rolka. Ile reakcji?

**B — student (TTS v4.0)**

> 2 + 1. Wskaż sumę.

**C — student+ (tom)**

> Belka wyznaczalna. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 18.3.06 — Wspornik

| | |
|---|---|
| Lp. | 12 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ F L; ○ F / L; ○ F; ○ 0 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ramię od ściany do siły wynosi L. |

**A — młodzież**

> Ściana z lewej, siła pionowa F na końcu wspornika długości L. Jaki moment utwierdzenia?

**B — student (TTS v4.0)**

> |M| = FL. Wskaż wartość.

**C — student+ (tom)**

> ΣM w zamurowaniu. Wskaż |M|.

_Korekta (A / B / C / interakcja):_

---

### 18.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 13 / 25 |
| Sekcja | Obciążenie ciągłe i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ równania równowagi belki; ○ rotację pola; ○ metodę węzłów kratownicy; ○ zasadę pędu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wypadkowa q jest zwykłą siłą na rysunku. |

**A — młodzież**

> Po zamianie q na wypadkową piszesz…

**B — student (TTS v4.0)**

> Równania równowagi. Wskaż kolejny krok.

**C — student+ (tom)**

> ΣF = 0 i ΣM = 0. Wskaż krok.

_Korekta (A / B / C / interakcja):_

---

### 18.c.01 — Dwie podpory

| | |
|---|---|
| Lp. | 14 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 4; ○ 6. Scena: tablica: Dwie podpory |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub dwie, rolka jedna. |

**A — młodzież**

> Belka na przegubie A i rolce B. Ile niewiadomych reakcji?

**B — student (TTS v4.0)**

> 2 + 1. Wskaż liczbę.

**C — student+ (tom)**

> Statycznie wyznaczalna. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 18.c.02 — Równania

| | |
|---|---|
| Lp. | 15 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 1; ○ 2. Scena: tablica: Równania |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Belka jest jedną bryłą płaską. |

**A — młodzież**

> Ile równań równowagi piszesz dla jednej belki płaskiej?

**B — student (TTS v4.0)**

> Wskaż 3.

**C — student+ (tom)**

> ΣF_x, ΣF_y, ΣM. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 18.c.03 — Ciężar skupiony

| | |
|---|---|
| Lp. | 16 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ po 5 kN; ○ 10 i 0; ○ po 10 kN; ○ 0 i 0. Scena: tablica: Ciężar skupiony |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Środek dzieli belkę na pół. |

**A — młodzież**

> Ciężar 10 kN w środku belki o długości L, podpory na końcach, przegub i rolka, obciążenie pionowe. Reakcje pionowe są…

**B — student (TTS v4.0)**

> Z symetrii po 5 kN. Wskaż parę.

**C — student+ (tom)**

> ΣM i ΣF_y. Wskaż reakcje pionowe.

_Korekta (A / B / C / interakcja):_

---

### 18.c.04 — Moment w podporze

| | |
|---|---|
| Lp. | 17 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wyznaczyć reakcję, która nie przechodzi przez A; ○ wyznaczyć masę; ○ pominąć obciążenie; ○ dostać dywergencję. Scena: tablica: Moment w podporze |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zostaje moment obciążenia i drugiej podpory. |

**A — młodzież**

> Liczysz ΣM_A = 0, żeby…

**B — student (TTS v4.0)**

> Wyrzucić reakcje przechodzące przez A. Wskaż cel.

**C — student+ (tom)**

> R_A ma ramię zero. Wskaż cel.

_Korekta (A / B / C / interakcja):_

---

### 18.c.05 — Obciążenie ciągłe

| | |
|---|---|
| Lp. | 18 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ qL; ○ q/L; ○ q; ○ 0. Scena: tablica: Obciążenie ciągłe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Prostokąt obciążenia: wysokość q, szerokość L. |

**A — młodzież**

> Jednostajne q na długości L. Jaka jest wypadkowa obciążenia?

**B — student (TTS v4.0)**

> Q = qL. Wskaż wypadkową.

**C — student+ (tom)**

> Całka q dx. Wskaż Q.

_Korekta (A / B / C / interakcja):_

---

### 18.c.06 — Gdzie zaczepić

| | |
|---|---|
| Lp. | 19 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ w połowie długości obciążenia; ○ na lewej podporze zawsze; ○ poza belką; ○ w utwierdzeniu tylko. Scena: tablica: Gdzie zaczepić |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Środek prostokąta leży w połowie. |

**A — młodzież**

> Wypadkową jednostajnego q zaczepiasz…

**B — student (TTS v4.0)**

> W środku odcinka. Wskaż punkt.

**C — student+ (tom)**

> Środek ciężkości prostokąta. Wskaż punkt.

_Korekta (A / B / C / interakcja):_

---

### 18.c.07 — Przesuwna

| | |
|---|---|
| Lp. | 20 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ jedną, prostopadłą do toru; ○ dwie siły i moment; ○ sam moment; ○ żadnej. Scena: tablica: Przesuwna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rolka jedzie wzdłuż toru. |

**A — młodzież**

> Podpora przesuwna belki daje reakcję…

**B — student (TTS v4.0)**

> Prostopadłą do toru, zwykle pionową przy poziomym torze. Wskaż opis.

**C — student+ (tom)**

> Jedna niewiadoma. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 18.c.08 — Cylindryczna

| | |
|---|---|
| Lp. | 21 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dwa przesunięcia i puszcza obrót; ○ tylko obrót; ○ trzy ruchy; ○ nic. Scena: tablica: Cylindryczna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub nie przenosi momentu. |

**A — młodzież**

> Podpora cylindryczna belki płaskiej blokuje…

**B — student (TTS v4.0)**

> Dwa przesunięcia, puszcza obrót. Wskaż opis.

**C — student+ (tom)**

> R_x, R_y, M = 0. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 18.c.09 — Zamurowanie

| | |
|---|---|
| Lp. | 22 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ F L; ○ F / L; ○ F; ○ 0. Scena: tablica: Zamurowanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ramię od ściany do siły wynosi L. |

**A — młodzież**

> Wspornik zamurowany na lewym końcu, siła pionowa F na prawym, długość L. Jaki moment utwierdzenia?

**B — student (TTS v4.0)**

> |M| = F L. Wskaż wartość.

**C — student+ (tom)**

> ΣM w ścianie. Wskaż |M|.

_Korekta (A / B / C / interakcja):_

---

### 18.c.10 — Reakcja wspornika

| | |
|---|---|
| Lp. | 23 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ F; ○ F/2; ○ 0; ○ 2F. Scena: tablica: Reakcja wspornika |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ściana równoważy całą siłę. |

**A — młodzież**

> Ten sam wspornik, tylko pionowe F. Jaka jest reakcja pionowa ściany?

**B — student (TTS v4.0)**

> ΣF_y = 0 ⇒ R = F. Wskaż R.

**C — student+ (tom)**

> Przeciw zwrotowi F. Wskaż wartość.

_Korekta (A / B / C / interakcja):_

---

### 18.c.11 — q i skupiona

| | |
|---|---|
| Lp. | 24 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ piszesz równania równowagi belki; ○ pomijasz podpory; ○ liczysz rotację pola; ○ dzielisz q przez masę. Scena: tablica: q i skupiona |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wypadkowa q jest zwykłą siłą w równaniach. |

**A — młodzież**

> Najpierw zastępujesz q wypadkową, potem…

**B — student (TTS v4.0)**

> Piszesz ΣF i ΣM. Wskaż kolejność.

**C — student+ (tom)**

> Redukcja obciążenia, potem równowaga. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 18.c.12 — Trzy nazwy

| | |
|---|---|
| Lp. | 25 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ przesuwna, cylindryczna, zamurowanie; ○ kulista, nić, pole; ○ dywergencja, rotacja, gradient; ○ para, pęd, energia. Scena: tablica: Trzy nazwy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rolka, przegub i ściana. |

**A — młodzież**

> Która trójka jest trzema podporami belki z tej lekcji?

**B — student (TTS v4.0)**

> Wskaż zestaw.

**C — student+ (tom)**

> Przesuwna, cylindryczna, zamurowanie. Wskaż zestaw.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 4 — Rzut ukośny

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `19.1.02` | 19.1 Rzut ukośny | Start w bok i w górę | goal | `touch` | dotknij wskazany obiekt (id: v0) | tak | tak |
| `19.1.03` | 19.1 Rzut ukośny | W bok bez hamulca | goal | `touch` | dotknij wskazany obiekt (id: vx) | tak | tak |
| `19.1.04` | 19.1 Rzut ukośny | Grawitacja w dół | goal | `touch` | dotknij wskazany obiekt (id: a) | tak | tak |
| `19.2.01` | 19.2 Zadanie — zasięg krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `19.2.02` | 19.2 Zadanie — zasięg krok po kroku | Krok 1 — czas wznoszenia | goal | `quiz` | wybierz odpowiedź: ○ 0,6; ✓ 1; ○ 10; ○ 16 | tak | tak |
| `19.2.03` | 19.2 Zadanie — zasięg krok po kroku | Krok 2 — wysokość | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 10; ○ 50; ○ 100 | tak | tak |
| `19.2.04` | 19.2 Zadanie — zasięg krok po kroku | Krok 3 — czas lotu | goal | `quiz` | wybierz odpowiedź: ○ 1; ✓ 2; ○ 5; ○ 10. Scena: tablica: Lot | tak | tak |
| `19.2.05` | 19.2 Zadanie — zasięg krok po kroku | Krok 4 — zasięg | goal | `quiz` | wybierz odpowiedź: ○ 6; ○ 10; ✓ 12; ○ 20 | tak | tak |

### Karty kroków (A / B / C)

### 19.1.02 — Start w bok i w górę

| | |
|---|---|
| Lp. | 1 / 8 |
| Sekcja | 19.1 Rzut ukośny |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: v0) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v0 = vx + vy |
| Po błędzie | — |

**A — młodzież**

> Piłka wylatuje ukośnie: trochę w prawo, trochę w górę. Dotknij długiej strzałki startu.

**B — student (TTS v4.0)**

> Rzut ukośny: v₀ rozkładamy na v₀x (poziomo) i v₀y (pionowo). Dotknij v₀.

**C — student+ (tom)**

> Rzut ukośny w polu g: v₀ = v₀x i + v₀y j. Dotknij v₀.

_Korekta (A / B / C / interakcja):_

---

### 19.1.03 — W bok bez hamulca

| | |
|---|---|
| Lp. | 2 / 8 |
| Sekcja | 19.1 Rzut ukośny |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: vx) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_x = const |
| Po błędzie | — |

**A — młodzież**

> W bok nic nie ciągnie (pomijamy opór). Zielona strzałka w prawo zostaje taka sama przez cały lot. Dotknij jej.

**B — student (TTS v4.0)**

> Bez oporu v_x = v₀x = const. Dotknij składowej poziomej.

**C — student+ (tom)**

> a = (0, −g) ⇒ v_x(t) = v₀x. Dotknij v₀x.

_Korekta (A / B / C / interakcja):_

---

### 19.1.04 — Grawitacja w dół

| | |
|---|---|
| Lp. | 3 / 8 |
| Sekcja | 19.1 Rzut ukośny |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: a) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | a = (0, −g) |
| Po błędzie | — |

**A — młodzież**

> W górę ciągnie ziemia. Czerwona strzałka w dół to to pchanie. Dotknij jej.

**B — student (TTS v4.0)**

> Przyspieszenie to (0, −g). Dotknij a.

**C — student+ (tom)**

> a = −g j. Dotknij wektora przyspieszenia.

_Korekta (A / B / C / interakcja):_

---

### 19.2.01 — Dane

| | |
|---|---|
| Lp. | 4 / 8 |
| Sekcja | 19.2 Zadanie — zasięg krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | vx = 6,  vy = 10,  g = 10 |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Start: 6 w bok i 10 w górę. Ciąg w dół ma 10. Szukamy czasu wznoszenia, wysokości, czasu lotu i zasięgu. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. v₀x = 6, v₀y = 10, g = 10. Wyznacz t_wzn, H, t_lot, Z. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie. v_{0x}=6, v_{0y}=10, g=10. t_wzn = v_{0y}/g, H = v_{0y}²/(2g), t_lot = 2 t_wzn, Z = v_{0x} t_lot. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 19.2.02 — Krok 1 — czas wznoszenia

| | |
|---|---|
| Lp. | 5 / 8 |
| Sekcja | 19.2 Zadanie — zasięg krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 0,6; ✓ 1; ○ 10; ○ 16 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | t_wzn = vy / g |
| Po błędzie | 10 / 10 = 1. Nie mieszaj v₀x z v₀y. |

**A — młodzież**

> W górę jedziesz 10, ziemia zabiera 10 na sekundę. Po ilu sekundach strzałka w górę zgaśnie?

**B — student (TTS v4.0)**

> Krok 1. t_wzn = v₀y / g. Wybierz.

**C — student+ (tom)**

> Krok 1. t_wzn = v_{0y}/g = 10/10. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 19.2.03 — Krok 2 — wysokość

| | |
|---|---|
| Lp. | 6 / 8 |
| Sekcja | 19.2 Zadanie — zasięg krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 10; ○ 50; ○ 100 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | H = vy² / (2g) |
| Po błędzie | 100 / 20 = 5. To nie v₀y i nie v₀y². |

**A — młodzież**

> Zapas jazdy w górę to 10·10 / (2·10). Ile kratek w górę jest szczyt?

**B — student (TTS v4.0)**

> Krok 2. H = v₀y² / (2g) = 100 / 20. Wybierz.

**C — student+ (tom)**

> Krok 2. H = v_{0y}²/(2g) = 100/20. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 19.2.04 — Krok 3 — czas lotu

| | |
|---|---|
| Lp. | 7 / 8 |
| Sekcja | 19.2 Zadanie — zasięg krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 1; ✓ 2; ○ 5; ○ 10. Scena: tablica: Lot |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | t_lot = 2 t_wzn |
| Po błędzie | W górę 1 s i w dół 1 s, razem 2. |

**A — młodzież**

> W górę i z powrotem na tę samą deskę: dwa razy dłużej niż samo wznoszenie.

**B — student (TTS v4.0)**

> Krok 3. Przy lądowaniu na tej samej wysokości t_lot = 2 t_wzn. Wybierz.

**C — student+ (tom)**

> Krok 3. t_lot = 2 v_{0y}/g. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 19.2.05 — Krok 4 — zasięg

| | |
|---|---|
| Lp. | 8 / 8 |
| Sekcja | 19.2 Zadanie — zasięg krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 6; ○ 10; ✓ 12; ○ 20 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Z = vx · t_lot |
| Po błędzie | 6 · 2 = 12. Nie mieszaj z wysokością. |

**A — młodzież**

> W bok jedziesz równo 6 przez cały czas lotu. Ile w bok do lądowania?

**B — student (TTS v4.0)**

> Krok 4. Z = v₀x · t_lot = 6 · 2. Wybierz.

**C — student+ (tom)**

> Krok 4. Z = v_{0x} t_lot = 6·2. Wybierz.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 5 — Toczenie i ICR

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `20.1.02` | 20.1 Toczenie | Środek jedzie, koło się kręci | goal | `touch` | dotknij wskazany obiekt (id: vC). Scena: okrąg przewodnik \|v\|=2 | tak | tak |
| `20.1.03` | 20.1 Toczenie | Punkt styku stoi | goal | `touch` | dotknij wskazany obiekt (id: K). Scena: okrąg przewodnik \|v\|=2 | tak | tak |
| `20.1.04` | 20.1 Toczenie | Góra jedzie dwa razy szybciej | goal | `touch` | dotknij wskazany obiekt (id: vT). Scena: okrąg przewodnik \|v\|=2 | tak | tak |
| `20.2.01` | 20.2 Zadanie — toczenie krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie; okrąg przewodnik \|v\|=2 | tak | tak |
| `20.2.02` | 20.2 Zadanie — toczenie krok po kroku | Krok 1 — ω | goal | `quiz` | wybierz odpowiedź: ○ 0,5; ✓ 1; ○ 2; ○ 4. Scena: okrąg przewodnik \|v\|=2 | tak | tak |
| `20.2.03` | 20.2 Zadanie — toczenie krok po kroku | Krok 2 — szczyt | goal | `quiz` | wybierz odpowiedź: ○ 1; ○ 2; ✓ 4; ○ 8. Scena: okrąg przewodnik \|v\|=2 | tak | tak |
| `20.2.04` | 20.2 Zadanie — toczenie krok po kroku | Krok 3 — styk | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 2; ○ 4; ○ ωR. Scena: okrąg przewodnik \|v\|=2 | tak | tak |

### Karty kroków (A / B / C)

### 20.1.02 — Środek jedzie, koło się kręci

| | |
|---|---|
| Lp. | 1 / 7 |
| Sekcja | 20.1 Toczenie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: vC). Scena: okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_C = ω R |
| Po błędzie | — |

**A — młodzież**

> Koło toczy się: środek jedzie w prawo, a obręcz się kręci. Dotknij strzałki środka.

**B — student (TTS v4.0)**

> Toczenie: v_C środka plus obrót ω. Bez poślizgu v_C = ω R. Dotknij v_C.

**C — student+ (tom)**

> Pole prędkości: v_P = v_C + ω × r_{P/C}. Warunek toczenia: v_C = ω R. Dotknij v_C.

_Korekta (A / B / C / interakcja):_

---

### 20.1.03 — Punkt styku stoi

| | |
|---|---|
| Lp. | 2 / 7 |
| Sekcja | 20.1 Toczenie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: K). Scena: okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_styk = 0 |
| Po błędzie | — |

**A — młodzież**

> Gumka na dole w danej chwili nie ślizga się po podłodze — stoi. Dotknij kropki na dole.

**B — student (TTS v4.0)**

> Bez poślizgu prędkość punktu styku jest zerowa. Tam jest chwilowy środek obrotu (ICR). Dotknij styku.

**C — student+ (tom)**

> v_contact = 0 ⇒ ICR w styku z nieruchomym podłożem. Dotknij punktu styku.

_Korekta (A / B / C / interakcja):_

---

### 20.1.04 — Góra jedzie dwa razy szybciej

| | |
|---|---|
| Lp. | 3 / 7 |
| Sekcja | 20.1 Toczenie |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: vT). Scena: okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_szczyt = 2 v_C |
| Po błędzie | — |

**A — młodzież**

> Od podłogi do czubka jest dwa razy dalej niż do środka. Czubek jedzie dwa razy szybciej. Dotknij strzałki na górze.

**B — student (TTS v4.0)**

> Na szczycie v = 2 v_C, bo odległość od ICR wynosi 2R. Dotknij v na szczycie.

**C — student+ (tom)**

> v_P = ω × r_{P/ICR}, |v_top| = ω · 2R = 2 v_C. Dotknij v_top.

_Korekta (A / B / C / interakcja):_

---

### 20.2.01 — Dane

| | |
|---|---|
| Lp. | 4 / 7 |
| Sekcja | 20.2 Zadanie — toczenie krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie; okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | R = 2,  v_C = 2 |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Koło o promieniu 2, środek jedzie z prędkością 2, bez ślizgania. Szukamy kręcenia, jazdy czubka i jazdy styku. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. R = 2, v_C = 2, toczenie bez poślizgu. Wyznacz ω, v_szczyt, v_styk. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie. R=2, v_C=2. ω = v_C/R, v_top = 2 v_C, v_contact = 0. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 20.2.02 — Krok 1 — ω

| | |
|---|---|
| Lp. | 5 / 7 |
| Sekcja | 20.2 Zadanie — toczenie krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 0,5; ✓ 1; ○ 2; ○ 4. Scena: okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ω = v_C / R |
| Po błędzie | 2 / 2 = 1. Nie mnoż ω = v_C R. |

**A — młodzież**

> Środek 2, promień 2. Ile obrotów na sekundę w radianach? Kręcenie to jazda środka przez promień.

**B — student (TTS v4.0)**

> Krok 1. ω = v_C / R. Wybierz.

**C — student+ (tom)**

> Krok 1. ω = v_C/R = 2/2. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 20.2.03 — Krok 2 — szczyt

| | |
|---|---|
| Lp. | 6 / 7 |
| Sekcja | 20.2 Zadanie — toczenie krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 1; ○ 2; ✓ 4; ○ 8. Scena: okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_szczyt = 2 v_C |
| Po błędzie | 2 · 2 = 4. Szczyt nie jedzie jak środek. |

**A — młodzież**

> Czubek jest dwa razy dalej od podłogi niż środek. Jaka jego jazda?

**B — student (TTS v4.0)**

> Krok 2. v_szczyt = 2 v_C. Wybierz.

**C — student+ (tom)**

> Krok 2. v_top = 2 v_C = 4. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 20.2.04 — Krok 3 — styk

| | |
|---|---|
| Lp. | 7 / 7 |
| Sekcja | 20.2 Zadanie — toczenie krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 2; ○ 4; ○ ωR. Scena: okrąg przewodnik \|v\|=2 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | v_styk = 0 |
| Po błędzie | Bez poślizgu styk ma prędkość zerową. ωR to \|v_C\|, nie styk. |

**A — młodzież**

> Gumka na podłodze chwilowo stoi. Jaka prędkość styku?

**B — student (TTS v4.0)**

> Krok 3. v styku = 0 — to definicja toczenia bez poślizgu. Wybierz.

**C — student+ (tom)**

> Krok 3. v_contact = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 4 — Moment pędu

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `21.1.02` | 21.1 Moment pędu | Ramię i pęd | goal | `touch` | dotknij wskazany obiekt (id: r) | tak | tak |
| `21.1.03` | 21.1 Moment pędu | Iloczyn jak moment siły | goal | `touch` | dotknij wskazany obiekt (id: p). Scena: reguła prawej dłoni | tak | tak |
| `21.1.04` | 21.1 Moment pędu | Gdy nikt nie kręci | goal | `touch` | dotknij wskazany obiekt (id: L) | tak | tak |
| `21.2.01` | 21.2 Zadanie — moment pędu krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `21.2.02` | 21.2 Zadanie — moment pędu krok po kroku | Krok 1 — r | goal | `touch` | dotknij wskazany obiekt (id: r) | tak | tak |
| `21.2.03` | 21.2 Zadanie — moment pędu krok po kroku | Krok 2 — p | goal | `touch` | dotknij wskazany obiekt (id: p) | tak | tak |
| `21.2.04` | 21.2 Zadanie — moment pędu krok po kroku | Krok 3 — \|L\| | goal | `quiz` | wybierz odpowiedź: ○ 2; ○ 3; ○ 5; ✓ 6. Scena: reguła prawej dłoni | tak | tak |

### Karty kroków (A / B / C)

### 21.1.02 — Ramię i pęd

| | |
|---|---|
| Lp. | 1 / 7 |
| Sekcja | 21.1 Moment pędu |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: r) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | L = r × p |
| Po błędzie | — |

**A — młodzież**

> Żółta strzałka mówi gdzie jest pionek, różowa — jak jedzie (pęd). Razem dają kręcenie wokół O. Dotknij żółtej.

**B — student (TTS v4.0)**

> Moment pędu punktu: L_O = r × p. Dotknij wektora wodzącego r.

**C — student+ (tom)**

> L_O = r × p = r × (m v). Dotknij r.

_Korekta (A / B / C / interakcja):_

---

### 21.1.03 — Iloczyn jak moment siły

| | |
|---|---|
| Lp. | 2 / 7 |
| Sekcja | 21.1 Moment pędu |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p). Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | L = r × p |
| Po błędzie | — |

**A — młodzież**

> To ten sam trik co kręcenie z pchania: r razy p, prostopadle do planszy. Dotknij różowej strzałki pędu.

**B — student (TTS v4.0)**

> Kolejność jak w M = r × F: pierwszy r, drugi p. Dotknij p.

**C — student+ (tom)**

> |L| = |r| |p| sin φ. Dotknij p.

_Korekta (A / B / C / interakcja):_

---

### 21.1.04 — Gdy nikt nie kręci

| | |
|---|---|
| Lp. | 3 / 7 |
| Sekcja | 21.1 Moment pędu |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: L) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | M_O = 0  ⇒  L = const |
| Po błędzie | — |

**A — młodzież**

> Jeśli wokół O nic nie kręci (moment sił zero), zapas kręcenia zostaje. Dotknij strzałki L.

**B — student (TTS v4.0)**

> M_O = 0 ⇒ L_O = const. Siła wzdłuż r (centralna) nie zmienia L. Dotknij L.

**C — student+ (tom)**

> Tw. o momencie pędu: M_O = dL_O/dt. Siła centralna: M = 0 ⇒ L zachowane. Dotknij L.

_Korekta (A / B / C / interakcja):_

---

### 21.2.01 — Dane

| | |
|---|---|
| Lp. | 4 / 7 |
| Sekcja | 21.2 Zadanie — moment pędu krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | r = (3, 0),  p = (0, 2) |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Pionek w (3, 0), pęd 2 w górę. Szukamy |L|. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. r = (3, 0), p = (0, 2). Wyznacz |L_O|. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie. r=(3,0,0), p=(0,2,0). |L| = |r×p|. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 21.2.02 — Krok 1 — r

| | |
|---|---|
| Lp. | 5 / 7 |
| Sekcja | 21.2 Zadanie — moment pędu krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: r) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | r startuje w O i kończy się w P. |

**A — młodzież**

> Dotknij żółtej strzałki od O do pionka.

**B — student (TTS v4.0)**

> Krok 1. Dotknij r.

**C — student+ (tom)**

> Krok 1. Wskaż r = 3 i.

_Korekta (A / B / C / interakcja):_

---

### 21.2.03 — Krok 2 — p

| | |
|---|---|
| Lp. | 6 / 7 |
| Sekcja | 21.2 Zadanie — moment pędu krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | p jest zaczepione w P i idzie wzdłuż +y. |

**A — młodzież**

> Dotknij różowej strzałki jazdy — pęd w górę.

**B — student (TTS v4.0)**

> Krok 2. Dotknij p.

**C — student+ (tom)**

> Krok 2. Wskaż p = 2 j.

_Korekta (A / B / C / interakcja):_

---

### 21.2.04 — Krok 3 — |L|

| | |
|---|---|
| Lp. | 7 / 7 |
| Sekcja | 21.2 Zadanie — moment pędu krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 2; ○ 3; ○ 5; ✓ 6. Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|L\| = \|r\| \|p\| |
| Po błędzie | Przy kącie prostym \|L\| = 3·2 = 6, nie suma 5. |

**A — młodzież**

> Ramię 3, pęd 2, kąt prosty. Ile wynosi kręcenie? 3 razy 2.

**B — student (TTS v4.0)**

> Krok 3. |L| = |r| |p| sin 90° = 3 · 2. Wybierz.

**C — student+ (tom)**

> Krok 3. |r×p| = |i j k; 3 0 0; 0 2 0| = 6. Wybierz.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 5 — Zderzenia

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `22.1.02` | 22.1 Zderzenia | Krótki kontakt | goal | `touch-all` | dotknij wszystkie wskazane obiekty (A, B) | tak | tak |
| `22.1.03` | 22.1 Zderzenia | Sklejanie | goal | `touch` | dotknij wskazany obiekt (id: V) | tak | tak |
| `22.2.01` | 22.2 Zadanie — zderzenie krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie | tak | tak |
| `22.2.02` | 22.2 Zadanie — zderzenie krok po kroku | Krok 1 — pęd przed | goal | `quiz` | wybierz odpowiedź: ○ 2; ○ 4; ○ 6; ✓ 8 | tak | tak |
| `22.2.03` | 22.2 Zadanie — zderzenie krok po kroku | Krok 2 — wspólna prędkość | goal | `quiz` | wybierz odpowiedź: ○ 1; ✓ 2; ○ 4; ○ 8 | tak | tak |
| `22.2.04` | 22.2 Zadanie — zderzenie krok po kroku | Krok 3 — strata energii | goal | `quiz` | wybierz odpowiedź: ○ 0; ○ 4; ✓ 8; ○ 16 | tak | tak |

### Karty kroków (A / B / C)

### 22.1.02 — Krótki kontakt

| | |
|---|---|
| Lp. | 1 / 6 |
| Sekcja | 22.1 Zderzenia |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (A, B) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | p_przed = p_po |
| Po błędzie | — |

**A — młodzież**

> Dwa klocki się zderzają. Różowa strzałka to zapas jazdy pierwszego; drugi stoi. Dotknij obu klocków.

**B — student (TTS v4.0)**

> Zderzenie: impuls wewnętrzny ≫ impuls sił zewnętrznych, więc p_przed = p_po. Dotknij A i B.

**C — student+ (tom)**

> W izolacji pęd układu jest całką pierwszą zderzenia. Dotknij obu ciał.

_Korekta (A / B / C / interakcja):_

---

### 22.1.03 — Sklejanie

| | |
|---|---|
| Lp. | 2 / 6 |
| Sekcja | 22.1 Zderzenia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: V) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | (m₁+m₂) V = p_przed |
| Po błędzie | — |

**A — młodzież**

> Przy całkowicie miękkim zderzeniu klocki jadą dalej razem. Dotknij wspólnej strzałki po sklejeniu.

**B — student (TTS v4.0)**

> Zderzenie plastyczne (e = 0): wspólne V, pęd zachowany, energia kinetyczna — nie. Dotknij V.

**C — student+ (tom)**

> e = 0 ⇒ m₁u₁ + m₂u₂ = (m₁+m₂)V. T_po < T_przed. Dotknij V.

_Korekta (A / B / C / interakcja):_

---

### 22.2.01 — Dane

| | |
|---|---|
| Lp. | 3 / 6 |
| Sekcja | 22.2 Zadanie — zderzenie krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | m₁ = m₂ = 2,  u₁ = 4,  u₂ = 0 |
| Po błędzie | — |

**A — młodzież**

> Zadanie. Dwa jednakowe klocki, masa po 2. Pierwszy jedzie 4, drugi stoi. Potem się sklejają. Szukamy pędu, wspólnej jazdy i straty zapasu. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie. m₁ = m₂ = 2, u₁ = 4, u₂ = 0, zderzenie całkowicie niesprężyste. Wyznacz P, V, T_przed − T_po. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie. m=2, u₁=4, u₂=0, e=0. P = m u₁, V = P/(2m), ΔT = ½ m u₁² − ½ (2m) V². Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 22.2.02 — Krok 1 — pęd przed

| | |
|---|---|
| Lp. | 4 / 6 |
| Sekcja | 22.2 Zadanie — zderzenie krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 2; ○ 4; ○ 6; ✓ 8 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | P = m₁ u₁ + m₂ u₂ |
| Po błędzie | 2·4 = 8. Drugi stoi, więc nic nie dodaje. |

**A — młodzież**

> Jedzie tylko pierwszy: masa 2 razy jazda 4. Jaki pęd układu?

**B — student (TTS v4.0)**

> Krok 1. P = m₁ u₁ + m₂ u₂. Wybierz.

**C — student+ (tom)**

> Krok 1. P = 2·4 + 2·0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 22.2.03 — Krok 2 — wspólna prędkość

| | |
|---|---|
| Lp. | 5 / 6 |
| Sekcja | 22.2 Zadanie — zderzenie krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 1; ✓ 2; ○ 4; ○ 8 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | V = P / (m₁+m₂) |
| Po błędzie | 8 / 4 = 2. Nie zostaje u₁ = 4. |

**A — młodzież**

> Po sklejeniu masa to 4, pęd ten sam 8. Jaka wspólna jazda?

**B — student (TTS v4.0)**

> Krok 2. V = P / (m₁+m₂) = 8 / 4. Wybierz.

**C — student+ (tom)**

> Krok 2. V = 8/4. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 22.2.04 — Krok 3 — strata energii

| | |
|---|---|
| Lp. | 6 / 6 |
| Sekcja | 22.2 Zadanie — zderzenie krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 0; ○ 4; ✓ 8; ○ 16 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | ΔT = T_przed − T_po |
| Po błędzie | 16 − 8 = 8. Przy sklejaniu energia kinetyczna nie jest zachowana. |

**A — młodzież**

> Zapas jazdy przed: pół · 2 · 16 = 16. Po: pół · 4 · 4 = 8. Ile „zniknęło” w zgniataniu?

**B — student (TTS v4.0)**

> Krok 3. T_przed = ½·2·16 = 16, T_po = ½·4·4 = 8. Wybierz różnicę.

**C — student+ (tom)**

> Krok 3. ΔT = T_przed − T_po = 16 − 8. Wybierz.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 6 — Most dwuprzęsłowy

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `23.1.02` | 23.1 Most | Dwa przęsła i zawias | goal | `touch` | dotknij wskazany obiekt (id: C) | tak | tak |
| `23.1.03` | 23.1 Most | Podpory O₁ i O₂ | goal | `touch-all` | dotknij wszystkie wskazane obiekty (O1, O2) | tak | tak |
| `23.1.04` | 23.1 Most | Obciążenia | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `23.1.05` | 23.1 Most | Ile niewiadomych? | goal | `quiz` | wybierz odpowiedź: ✓ 4; ○ 3; ○ 6; ○ 5 | tak | tak |
| `23.2.01` | 23.2 Zadanie 21 — most krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie 21 | tak | tak |
| `23.2.02` | 23.2 Zadanie 21 — most krok po kroku | Krok 1 — schemat całego mostu | goal | `touch-all` | dotknij wszystkie wskazane obiekty (RxO1, RyO1, RxO2, RyO2) | tak | tak |
| `23.2.03` | 23.2 Zadanie 21 — most krok po kroku | Krok 2 — trzy równania | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 4; ○ 6; ○ 0 | tak | tak |
| `23.2.04` | 23.2 Zadanie 21 — most krok po kroku | Krok 3 — suma w poziomie | goal | `quiz` | wybierz odpowiedź: ✓ RₓO₁ − RₓO₂ − P = 0; ○ RₓO₁ + RₓO₂ + P = 0; ○ RₓO₁ − P = 0; ○ żadna z tych | tak | tak |
| `23.2.05` | 23.2 Zadanie 21 — most krok po kroku | Krok 4 — suma w pionie | goal | `quiz` | wybierz odpowiedź: ✓ RᵧO₁ + RᵧO₂ − qa − 2G = 0; ○ RᵧO₁ + RᵧO₂ − G = 0; ○ RᵧO₁ − RᵧO₂ − qa = 0; ○ żadna z tych | tak | tak |
| `23.2.06` | 23.2 Zadanie 21 — most krok po kroku | Krok 5 — kręcenie wokół C | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `23.2.07` | 23.2 Zadanie 21 — most krok po kroku | Krok 6 — czy ΣM_O₁ jest nowe? | goal | `quiz` | wybierz odpowiedź: ✓ Nie — wynika z poprzednich trzech; ○ Tak — to czwarte niezależne; ○ Tylko gdy P = 0; ○ zależy od danych. Scena: tablica: Zależność | tak | tak |
| `23.2.08` | 23.2 Zadanie 21 — most krok po kroku | Krok 7 — rozcinamy zawias | goal | `touch` | dotknij wskazany obiekt (id: C) | tak | tak |
| `23.2.09` | 23.2 Zadanie 21 — most krok po kroku | Krok 8 — lewe przęsło | goal | `touch` | dotknij wskazany obiekt (id: RxC) | tak | tak |
| `23.2.10` | 23.2 Zadanie 21 — most krok po kroku | Krok 9 — równanie lewej w poziomie | goal | `quiz` | wybierz odpowiedź: ✓ RₓO₁ − RₓC = 0; ○ RₓO₁ + RₓC − P = 0; ○ RₓC − P = 0; ○ żadna z tych | tak | tak |
| `23.2.11` | 23.2 Zadanie 21 — most krok po kroku | Krok 10 — prawe przęsło | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `23.2.12` | 23.2 Zadanie 21 — most krok po kroku | Krok 11 — akcja i reakcja w C | goal | `quiz` | wybierz odpowiedź: ✓ Tak — przeciwne, suma w C to zero; ○ Nie — te same zwroty po obu stronach; ○ Tylko RᵧC jest przeciwne; ○ zależy od danych. Scena: tablica: Cięcie C | tak | tak |
| `23.2.13` | 23.2 Zadanie 21 — most krok po kroku | Krok 12 — układ domknięty | goal | `quiz` | wybierz odpowiedź: ✓ Tak — 6 równań na 6 niewiadomych; ○ Nie — wciąż za mało równań; ○ Nie — za dużo równań, sprzeczność; ○ zależy od danych. Scena: tablica: Przykładowy zestaw | tak | tak |
| `23.c.01` | Ćwiczenia | Całość | goal | `quiz` | wybierz odpowiedź: ✓ 4; ○ 3; ○ 6; ○ 2. Scena: tablica: Całość | tak | tak |
| `23.c.02` | Ćwiczenia | Równania całości | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 4; ○ 6; ○ 1. Scena: tablica: Równania całości | tak | tak |
| `23.c.03` | Ćwiczenia | Niedomknięcie | goal | `quiz` | wybierz odpowiedź: ✓ trzeba rozciąć przegub; ○ układ jest już rozwiązany; ○ brakuje masy; ○ wystarczy pominąć jedną reakcję. Scena: tablica: Niedomknięcie | tak | tak |
| `23.c.04` | Ćwiczenia | Przegub | goal | `quiz` | wybierz odpowiedź: ✓ dwie siły i nie przenosi momentu; ○ moment i zero sił; ○ sześć składowych; ○ nic. Scena: tablica: Przegub | tak | tak |
| `23.c.05` | Ćwiczenia | Po cięciu | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 4; ○ 8. Scena: tablica: Po cięciu | tak | tak |
| `23.c.06` | Ćwiczenia | Niewiadome po cięciu | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 4; ○ 3; ○ 2. Scena: tablica: Niewiadome po cięciu | tak | tak |
| `23.c.07` | Ćwiczenia | Akcja | goal | `quiz` | wybierz odpowiedź: ✓ mają przeciwne zwroty; ○ mają ten sam zwrot; ○ są skalarami; ○ znikają. Scena: tablica: Akcja | tak | tak |
| `23.c.08` | Ćwiczenia | Moment w C | goal | `quiz` | wybierz odpowiedź: ✓ jest zerem; ○ równa się ciężarowi; ○ równa się qa; ○ jest czwartym stopniem swobody. Scena: tablica: Moment w C | tak | tak |
| `23.c.09` | Ćwiczenia | Deszcz | goal | `quiz` | wybierz odpowiedź: ✓ qa w dół; ○ q w górę; ○ zero; ○ moment M. Scena: tablica: Deszcz | tak | tak |
| `23.c.10` | Ćwiczenia | Ciężary symetryczne | goal | `quiz` | wybierz odpowiedź: ✓ znosi się; ○ równa się 2G a; ○ podwaja reakcję poziomą; ○ jest jedyną niewiadomą. Scena: tablica: Ciężary symetryczne | tak | tak |
| `23.c.11` | Ćwiczenia | Lewe przęsło | goal | `quiz` | wybierz odpowiedź: ✓ suma sił poziomych; ○ energia kinetyczna; ○ dywergencja; ○ długość wektora. Scena: tablica: Lewe przęsło | tak | tak |
| `23.c.12` | Ćwiczenia | Po złączeniu | goal | `quiz` | wybierz odpowiedź: ✓ znoszą się i zostają reakcje nóg oraz obciążenia; ○ podwajają się; ○ zamieniają się w masę; ○ zostają jedynymi niewiadomymi. Scena: tablica: Po złączeniu | tak | tak |

### Karty kroków (A / B / C)

### 23.1.02 — Dwa przęsła i zawias

| | |
|---|---|
| Lp. | 1 / 29 |
| Sekcja | 23.1 Most |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: C) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Most z dwóch jednakowych daszków. Na środku łączą się zawiasem C — tam wolno się zginać, nie wolno się rozerwać. Dotknij C.

**B — student (TTS v4.0)**

> Most ma dwa identyczne przęsła połączone przegubem cylindrycznym w C. Przegub przenosi siłę, nie przenosi momentu. Dotknij C.

**C — student+ (tom)**

> Układ Gerbera: dwa ciała sztywne, przegub cylindryczny w C (dwie składowe reakcji). Dotknij C.

_Korekta (A / B / C / interakcja):_

---

### 23.1.03 — Podpory O₁ i O₂

| | |
|---|---|
| Lp. | 2 / 29 |
| Sekcja | 23.1 Most |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (O1, O2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Daszki stoją na dwóch nogach: O₁ z lewej i O₂ z prawej. Każda noga może pchać w bok i w górę. Dotknij obu nóg.

**B — student (TTS v4.0)**

> Podpory w O₁ i O₂ to przeguby cylindryczne: w każdej po dwie niewiadome (Rₓ, Rᵧ). Dotknij O₁ i O₂.

**C — student+ (tom)**

> Każdy przegub cylindryczny na płaszczyźnie wnosi dwie składowe reakcji. Dotknij O₁ i O₂.

_Korekta (A / B / C / interakcja):_

---

### 23.1.04 — Obciążenia

| | |
|---|---|
| Lp. | 3 / 29 |
| Sekcja | 23.1 Most |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Lewe dach obciąża deszcz q i ciężar G. Prawe — ciężar G, poziome pchanie P i kręcenie M. Dotknij P.

**B — student (TTS v4.0)**

> Lewe przęsło: obciążenie ciągłe q i ciężar G (przesunięty o e). Prawe: G, moment M i siła pozioma P w odległości 2a/3 od O₂. Dotknij P.

**C — student+ (tom)**

> Obciążenie: q na O₁C, ciężary G z mimośrodem e, na CO₂ moment M oraz P pozioma w 2a/3 od O₂. Dane: q, G, e, a, M, P. Dotknij P.

_Korekta (A / B / C / interakcja):_

---

### 23.1.05 — Ile niewiadomych?

| | |
|---|---|
| Lp. | 4 / 29 |
| Sekcja | 23.1 Most |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 4; ○ 3; ○ 6; ○ 5 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każdy przegub daje Rₓ i Rᵧ. Dwa przeguby: 4 niewiadome. |

**A — młodzież**

> Patrzysz na cały most jak na jeden klocek. Dwie nogi, każda pcha w dwie strony. Ile strzałek reakcji nie znamy?

**B — student (TTS v4.0)**

> Cały most jako jedno ciało sztywne. Dwa przeguby cylindryczne O₁, O₂. Ile niewiadomych reakcji?

**C — student+ (tom)**

> Model sztywny (bez cięcia w C): niewiadome RₓO₁, RᵧO₁, RₓO₂, RᵧO₂. Ile to składowych?

_Korekta (A / B / C / interakcja):_

---

### 23.2.01 — Dane

| | |
|---|---|
| Lp. | 5 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie 21 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie 21. Dwa jednakowe daszki ciężaru G, zawias C, nogi O₁ i O₂. Z lewej deszcz q, z prawej kręcenie M i pchanie P. Szukamy pchań w nogach. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie 21. Most: dwa przęsła ciężaru G, przegub C, podpory cylindryczne O₁, O₂. Lewe: q. Prawe: M oraz P w 2a/3 od O₂. Ciężar przesunięty o e. Wyznacz równania równowagi. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie 21 (tutorial). Napisać układ równań równowagi mostu. Dane: q, G, e, a, M, P. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 23.2.02 — Krok 1 — schemat całego mostu

| | |
|---|---|
| Lp. | 6 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (RxO1, RyO1, RxO2, RyO2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zamień nogi na strzałki: w bok i w górę przy O₁ oraz O₂. Dotknij wszystkich czterech.

**B — student (TTS v4.0)**

> Krok 1. Na schemacie całego mostu zastąp przeguby O₁, O₂ dwiema składowymi. Niewiadome: RₓO₁, RᵧO₁, RₓO₂, RᵧO₂. Dotknij czterech reakcji.

**C — student+ (tom)**

> Krok 1. FBD całości: cztery składowe podpór. Dotknij RₓO₁, RᵧO₁, RₓO₂, RᵧO₂.

_Korekta (A / B / C / interakcja):_

---

### 23.2.03 — Krok 2 — trzy równania

| | |
|---|---|
| Lp. | 7 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 4; ○ 6; ○ 0 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Płaszczyzna.** ΣFₓ, ΣFᵧ, ΣM |
| Po błędzie | Na płaszczyźnie bryła ma 3 stopnie swobody — tylko 3 niezależne równania. 4 niewiadome się nie domykają. |

**A — młodzież**

> Klocek na stole może jechać w bok, w górę i się kręcić — trzy ruchy. Tyle niezależnych równań „nic się nie rusza”. Wybierz, ile.

**B — student (TTS v4.0)**

> Krok 2. Bryła sztywna na płaszczyźnie ma 3 stopnie swobody, więc tylko 3 liniowo niezależne równania równowagi. Wybierz ile.

**C — student+ (tom)**

> Krok 2. dim(SE(2)) = 3: ΣFₓ, ΣFᵧ, ΣM. Wybierz liczbę niezależnych równań dla całości.

_Korekta (A / B / C / interakcja):_

---

### 23.2.04 — Krok 3 — suma w poziomie

| | |
|---|---|
| Lp. | 8 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ RₓO₁ − RₓO₂ − P = 0; ○ RₓO₁ + RₓO₂ + P = 0; ○ RₓO₁ − P = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Cały most.** Σ Fₓᵢ = 0 |
| Po błędzie | Na FBD RₓO₂ jest w lewo, P w prawo: RₓO₁ − RₓO₂ − P = 0. |

**A — młodzież**

> W bok: noga O₁ w prawo, noga O₂ w lewo, pchanie P w prawo. Który zapis jest „suma w bok = 0”?

**B — student (TTS v4.0)**

> Krok 3. Wybierz ΣFₓ całego mostu (zwroty jak na schemacie: RₓO₂ w lewo, P w prawo).

**C — student+ (tom)**

> Krok 3. (1.21.1) ΣFₓᵢ = RₓO₁ − RₓO₂ − P = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 23.2.05 — Krok 4 — suma w pionie

| | |
|---|---|
| Lp. | 9 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ RᵧO₁ + RᵧO₂ − qa − 2G = 0; ○ RᵧO₁ + RᵧO₂ − G = 0; ○ RᵧO₁ − RᵧO₂ − qa = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Cały most.** Σ Fᵧᵢ = 0 |
| Po błędzie | Dwa ciężary i obciążenie qa na lewym przęśle: −qa − 2G. |

**A — młodzież**

> W górę: dwie nogi. W dół: deszcz q na długości a oraz dwa ciężary G. Który zapis?

**B — student (TTS v4.0)**

> Krok 4. Wybierz ΣFᵧ całego mostu. Wypadkowa q to qa w dół, plus 2G.

**C — student+ (tom)**

> Krok 4. (1.21.2) ΣFᵧᵢ = RᵧO₁ + RᵧO₂ − qa − 2G = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 23.2.06 — Krok 5 — kręcenie wokół C

| | |
|---|---|
| Lp. | 10 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Σ M_C.** −RᵧO₁ a + RᵧO₂ a + RₓO₁ a − RₓO₂ a + qa²/2 − Pa/3 + M = 0 |
| Po błędzie | — |

**A — młodzież**

> Trzecie równanie: kręcenie całego mostu wokół zawiasu C. Ciężary G się znoszą (ramiona a−e po obu stronach). Czytaj wzór i idź dalej.

**B — student (TTS v4.0)**

> Krok 5. ΣM_C: ramiona a przy reakcjach O₁, O₂; qa²/2 od obciążenia; Pa/3 od P; plus M. Ciężary G wypadają. Idź dalej.

**C — student+ (tom)**

> Krok 5. (1.21.3) ΣM_Cᵢ = −RᵧO₁ a + RᵧO₂ a + RₓO₁ a − RₓO₂ a + qa²/2 − Pa/3 + M = 0. G(a−e) z lewej znosi się z prawą.

_Korekta (A / B / C / interakcja):_

---

### 23.2.07 — Krok 6 — czy ΣM_O₁ jest nowe?

| | |
|---|---|
| Lp. | 11 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Nie — wynika z poprzednich trzech; ○ Tak — to czwarte niezależne; ○ Tylko gdy P = 0; ○ zależy od danych. Scena: tablica: Zależność |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | Σ M_O₁ ⇐ (1)–(3) |
| Po błędzie | Bryła na płaszczyźnie: tylko 3 niezależne równania. ΣM_O₁ i ΣM_O₂ są kombinacjami ΣF i ΣM_C. |

**A — młodzież**

> Równanie kręcenia wokół O₁ da się złożyć z trzech poprzednich (podstawiasz RₓO₁ i RᵧO₁). Czy to nowe, niezależne równanie?

**B — student (TTS v4.0)**

> Krok 6. ΣM_O₁ wynika z (1.21.1)–(1.21.3) przez podstawienie. Czy jest liniowo niezależne od tej trójki?

**C — student+ (tom)**

> Krok 6. (1.21.4) jest kombinacją (1.21.1)–(1.21.3). Czy dostarcza czwartego niezależnego warunku?

_Korekta (A / B / C / interakcja):_

---

### 23.2.08 — Krok 7 — rozcinamy zawias

| | |
|---|---|
| Lp. | 12 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: C) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Zawias C to miejsce cięcia. Po rozdzieleniu każda strona dostaje swoje RₓC, RᵧC. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Brakuje równania — most nie jest jednym klockiem, tylko dwoma daszkami ze wspólnym zawiasem. Rozetnij w C. Dotknij C.

**B — student (TTS v4.0)**

> Krok 7. 4 niewiadome, 3 równania — układ nie domknięty. Rozdziel most w przegubie C: pojawią się RₓC, RᵧC. Dotknij C.

**C — student+ (tom)**

> Krok 7. Statyczna niewyznaczalność modelu sztywnego (4>3). Cięcie w C dodaje 2 reakcje przegubu; dwa ciała × 3 równania = 6. Dotknij C.

_Korekta (A / B / C / interakcja):_

---

### 23.2.09 — Krok 8 — lewe przęsło

| | |
|---|---|
| Lp. | 13 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: RxC) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Lewe · ΣFₓ.** RₓO₁ − RₓC = 0 |
| Po błędzie | — |

**A — młodzież**

> Lewe dach samo. W C dorysuj pchania od prawego daszka: w bok i w górę. Dotknij błękitnej strzałki w bok przy C.

**B — student (TTS v4.0)**

> Krok 8. FBD lewego przęsła: reakcje O₁ oraz RₓC, RᵧC (odcięte prawe). Dotknij RₓC.

**C — student+ (tom)**

> Krok 8. (1.21.6)–(1.21.8): ΣFₓ = RₓO₁ − RₓC = 0, ΣFᵧ = RᵧO₁ + RᵧC − qa − G = 0, ΣM_O₁ = −Ge − qa²/2 + RᵧC a + RₓC a = 0. Dotknij RₓC.

_Korekta (A / B / C / interakcja):_

---

### 23.2.10 — Krok 9 — równanie lewej w poziomie

| | |
|---|---|
| Lp. | 14 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ RₓO₁ − RₓC = 0; ○ RₓO₁ + RₓC − P = 0; ○ RₓC − P = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Lewe przęsło.** Σ Fₓ = 0 |
| Po błędzie | P jest na prawym przęśle. Z lewej: tylko RₓO₁ i RₓC. |

**A — młodzież**

> Na lewym dachu w bok: noga O₁ i pchanie od zawiasu. Który zapis?

**B — student (TTS v4.0)**

> Krok 9. Wybierz ΣFₓ lewego przęsła.

**C — student+ (tom)**

> Krok 9. (1.21.6) ΣFₓᵢ = RₓO₁ − RₓC = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 23.2.11 — Krok 10 — prawe przęsło

| | |
|---|---|
| Lp. | 15 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Prawe · ΣFₓ.** −RₓO₂ + RₓC − P = 0 |
| Po błędzie | — |

**A — młodzież**

> Prawe dach. W C pchania od lewego są odwrotne — jak kłótnia: pchniesz w lewo, tamten czuje pchnięcie w prawo. Dotknij P.

**B — student (TTS v4.0)**

> Krok 10. FBD prawego: RₓC, RᵧC o zwrotach przeciwnych niż z lewej (akcja–reakcja). Plus P, M, G. Dotknij P.

**C — student+ (tom)**

> Krok 10. (1.21.10) ΣFₓ = −RₓO₂ + RₓC − P = 0. Po złączeniu FBD reakcje w C znoszą się. Dotknij P.

_Korekta (A / B / C / interakcja):_

---

### 23.2.12 — Krok 11 — akcja i reakcja w C

| | |
|---|---|
| Lp. | 16 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — przeciwne, suma w C to zero; ○ Nie — te same zwroty po obu stronach; ○ Tylko RᵧC jest przeciwne; ○ zależy od danych. Scena: tablica: Cięcie C |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Gdyby zwroty były zgodne, po sklejeniu w C została by siła — a przegub nie dodaje obciążenia zewnętrznego. |

**A — młodzież**

> Gdy skleisz oba daszki z powrotem, pchania w zawiasie muszą się znieść. Czy zwroty RₓC z lewej i z prawej są przeciwne?

**B — student (TTS v4.0)**

> Krok 11. Reakcje cięcia w C na obu FBD mają przeciwne zwroty. Suma po złączeniu wynosi 0. Wybierz.

**C — student+ (tom)**

> Krok 11. III zasada: para (RₓC, RᵧC) na O₁C jest przeciwna parze na CO₂. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 23.2.13 — Krok 12 — układ domknięty

| | |
|---|---|
| Lp. | 17 / 29 |
| Sekcja | 23.2 Zadanie 21 — most krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — 6 równań na 6 niewiadomych; ○ Nie — wciąż za mało równań; ○ Nie — za dużo równań, sprzeczność; ○ zależy od danych. Scena: tablica: Przykładowy zestaw |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wyznaczalność.** 6 niewiadomych = 6 równań |
| Po błędzie | Po cięciu w C masz dwa ciała i sześć niezależnych równań — tyle, ile składowych. |

**A — młodzież**

> Dwa daszki, każdy z trzema „nic się nie rusza”, i sześć strzałek do znalezienia. Da się policzyć wszystkie?

**B — student (TTS v4.0)**

> Krok 12. 6 niewiadomych (RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC) i 6 niezależnych równań (3+3 albo 3 na całość i 3 na jedną stronę). Wybierz.

**C — student+ (tom)**

> Krok 12. Układ jest statycznie wyznaczalny: 6 składowych, 6 liniowo niezależnych równań (np. 1.21.1–3 i 1.21.6–8). Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 23.c.01 — Całość

| | |
|---|---|
| Lp. | 18 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 4; ○ 3; ○ 6; ○ 2. Scena: tablica: Całość |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwie nogi razy dwie składowe. |

**A — młodzież**

> Na schemacie całego mostu z nogami O1 i O2, każda o dwóch składowych, ile jest niewiadomych reakcji podpór?

**B — student (TTS v4.0)**

> 4. Wskaż liczbę.

**C — student+ (tom)**

> R_xO1, R_yO1, R_xO2, R_yO2. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 23.c.02 — Równania całości

| | |
|---|---|
| Lp. | 19 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 4; ○ 6; ○ 1. Scena: tablica: Równania całości |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna bryła płaska, trzy równania. |

**A — młodzież**

> Ile niezależnych równań równowagi ma cały most jako jedna bryła płaska?

**B — student (TTS v4.0)**

> 3. Wskaż liczbę.

**C — student+ (tom)**

> ΣF_x, ΣF_y, ΣM. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 23.c.03 — Niedomknięcie

| | |
|---|---|
| Lp. | 20 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ trzeba rozciąć przegub; ○ układ jest już rozwiązany; ○ brakuje masy; ○ wystarczy pominąć jedną reakcję. Scena: tablica: Niedomknięcie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Czwartej reakcji nie wyciągniesz z trzech równań. |

**A — młodzież**

> 4 niewiadome i 3 równania na całości. Czego brakuje?

**B — student (TTS v4.0)**

> Jednego niezależnego równania. Wskaż diagnozę.

**C — student+ (tom)**

> Model sztywny całości jest za ubogi. Wskaż diagnozę.

_Korekta (A / B / C / interakcja):_

---

### 23.c.04 — Przegub

| | |
|---|---|
| Lp. | 21 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dwie siły i nie przenosi momentu; ○ moment i zero sił; ○ sześć składowych; ○ nic. Scena: tablica: Przegub |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zawias puszcza załamanie. |

**A — młodzież**

> Przegub C między przęsłami przenosi…

**B — student (TTS v4.0)**

> Dwie siły, moment zerowy. Wskaż opis.

**C — student+ (tom)**

> R_xC, R_yC, M_C = 0. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 23.c.05 — Po cięciu

| | |
|---|---|
| Lp. | 22 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 4; ○ 8. Scena: tablica: Po cięciu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każde przęsło daje trzy równania. |

**A — młodzież**

> Po rozcięciu w C dochodzą dwie reakcje przegubu, są dwa ciała. Ile jest równań?

**B — student (TTS v4.0)**

> 2 · 3 = 6. Wskaż liczbę.

**C — student+ (tom)**

> Sześć. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 23.c.06 — Niewiadome po cięciu

| | |
|---|---|
| Lp. | 23 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 4; ○ 3; ○ 2. Scena: tablica: Niewiadome po cięciu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Układ domyka się po cięciu. |

**A — młodzież**

> Cztery reakcje nóg plus dwie w przegubie. Ile niewiadomych?

**B — student (TTS v4.0)**

> 6. Wskaż liczbę.

**C — student+ (tom)**

> Zgadza się z liczbą równań. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 23.c.07 — Akcja

| | |
|---|---|
| Lp. | 24 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ mają przeciwne zwroty; ○ mają ten sam zwrot; ○ są skalarami; ○ znikają. Scena: tablica: Akcja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Co lewe pcha w prawo, prawe czuje w lewo. |

**A — młodzież**

> Reakcja przegubu na lewym przęśle i na prawym…

**B — student (TTS v4.0)**

> III zasada. Wskaż zwroty.

**C — student+ (tom)**

> Para przeciwna. Wskaż zwroty.

_Korekta (A / B / C / interakcja):_

---

### 23.c.08 — Moment w C

| | |
|---|---|
| Lp. | 25 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ jest zerem; ○ równa się ciężarowi; ○ równa się qa; ○ jest czwartym stopniem swobody. Scena: tablica: Moment w C |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła w punkcie C nie kręci wokół C. |

**A — młodzież**

> Na jednym przęśle moment od przegubu C względem punktu C…

**B — student (TTS v4.0)**

> Ramię zerowe. Wskaż wartość.

**C — student+ (tom)**

> Siły w C nie dają momentu względem C. Wskaż wartość.

_Korekta (A / B / C / interakcja):_

---

### 23.c.09 — Deszcz

| | |
|---|---|
| Lp. | 26 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ qa w dół; ○ q w górę; ○ zero; ○ moment M. Scena: tablica: Deszcz |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw zamień deszcz na jedną siłę. |

**A — młodzież**

> Obciążenie q na długości a wchodzi do sumy pionowej jako…

**B — student (TTS v4.0)**

> Wypadkowa qa w dół. Wskaż wkład.

**C — student+ (tom)**

> Całka q. Wskaż wkład do ΣF_y.

_Korekta (A / B / C / interakcja):_

---

### 23.c.10 — Ciężary symetryczne

| | |
|---|---|
| Lp. | 27 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ znosi się; ○ równa się 2G a; ○ podwaja reakcję poziomą; ○ jest jedyną niewiadomą. Scena: tablica: Ciężary symetryczne |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Symetria względem zawiasu zeruje ich kręcenie. |

**A — młodzież**

> Dwa równe ciężary G w równych odległościach od C po obu stronach. Ich moment względem C na całym moście…

**B — student (TTS v4.0)**

> Ramiona znoszą się. Wskaż moment.

**C — student+ (tom)**

> G(a−e) z lewej kasuje prawe. Wskaż wkład do ΣM_C.

_Korekta (A / B / C / interakcja):_

---

### 23.c.11 — Lewe przęsło

| | |
|---|---|
| Lp. | 28 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ suma sił poziomych; ○ energia kinetyczna; ○ dywergencja; ○ długość wektora. Scena: tablica: Lewe przęsło |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W bok liczą się tylko poziome strzałki. |

**A — młodzież**

> Na lewym FBD w poziomie zostają R_x podpory i R_x przegubu. Który typ równania je wiąże jako pierwsze?

**B — student (TTS v4.0)**

> ΣF_x = 0. Wskaż równanie.

**C — student+ (tom)**

> Suma pozioma lewego ciała. Wskaż je.

_Korekta (A / B / C / interakcja):_

---

### 23.c.12 — Po złączeniu

| | |
|---|---|
| Lp. | 29 / 29 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ znoszą się i zostają reakcje nóg oraz obciążenia; ○ podwajają się; ○ zamieniają się w masę; ○ zostają jedynymi niewiadomymi. Scena: tablica: Po złączeniu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siły wewnętrzne wypadają z bilansu całości. |

**A — młodzież**

> Gdy skleisz równania obu przęseł, reakcje w C…

**B — student (TTS v4.0)**

> Wewnętrzne, znoszą się. Wskaż los.

**C — student+ (tom)**

> Na całości ich nie widać. Wskaż los.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 7 — Kratownice

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `24.1.02` | 24.1 Kratownica | Pięć węzłów | goal | `touch` | dotknij wskazany obiekt (id: C) | tak | tak |
| `24.1.03` | 24.1 Kratownica | Podpory A i B | goal | `touch-all` | dotknij wszystkie wskazane obiekty (A, B) | tak | tak |
| `24.1.04` | 24.1 Kratownica | Obciążenia | goal | `touch` | dotknij wskazany obiekt (id: P3) | tak | tak |
| `24.1.05` | 24.1 Kratownica | Ile równań z węzłów? | goal | `quiz` | wybierz odpowiedź: ✓ 10; ○ 5; ○ 7; ○ 11 | tak | tak |
| `24.2.01` | 24.2 Zadanie 5 — kratownica krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie 5 | tak | tak |
| `24.2.02` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 1 — FBD podpór | goal | `touch-all` | dotknij wszystkie wskazane obiekty (RxA, RyA, RyB) | tak | tak |
| `24.2.03` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 2 — siły w prętach | goal | `quiz` | wybierz odpowiedź: ✓ 7; ○ 5; ○ 10; ○ 8 | tak | tak |
| `24.2.04` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 3 — ile łącznie? | goal | `quiz` | wybierz odpowiedź: ✓ 10; ○ 7; ○ 14; ○ 11 | tak | tak |
| `24.2.05` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 4 — węzeł A | goal | `touch` | dotknij wskazany obiekt (id: A) | tak | tak |
| `24.2.06` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 5 — ΣFₓ w A | goal | `quiz` | wybierz odpowiedź: ✓ RₓA + N₁ + 2P + N₃ cos 60° = 0; ○ RₓA + N₁ − 2P = 0; ○ RₓA + N₃ = 0; ○ żadna z tych | tak | tak |
| `24.2.07` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 6 — ΣFᵧ w A | goal | `quiz` | wybierz odpowiedź: ✓ RᵧA + N₃ sin 60° = 0; ○ RᵧA − 2P = 0; ○ RᵧA + N₁ = 0; ○ żadna z tych | tak | tak |
| `24.2.08` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 7 — węzeł B | goal | `quiz` | wybierz odpowiedź: ✓ −N₂ − N₄ cos 60° = 0; ○ N₂ + RᵧB = 0; ○ N₂ − N₄ = 0; ○ żadna z tych | tak | tak |
| `24.2.09` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 8 — węzeł C | goal | `quiz` | wybierz odpowiedź: ✓ N₅ sin 60° + N₆ sin 60° = 0; ○ N₁ + N₂ = 0; ○ N₅ − N₆ − 3P = 0; ○ żadna z tych | tak | tak |
| `24.2.10` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 9 — węzeł D | goal | `quiz` | wybierz odpowiedź: ✓ −3P − N₃ sin 60° − N₅ sin 60° = 0; ○ −3P + N₇ = 0; ○ N₃ + N₅ − P = 0; ○ żadna z tych | tak | tak |
| `24.2.11` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 10 — węzeł E | goal | `quiz` | wybierz odpowiedź: ✓ −N₇ + N₄ cos 60° − N₆ cos 60° = 0; ○ N₇ + P = 0; ○ N₄ + N₆ − N₇ = 0; ○ żadna z tych | tak | tak |
| `24.2.12` | 24.2 Zadanie 5 — kratownica krok po kroku | Krok 11 — układ domknięty | goal | `quiz` | wybierz odpowiedź: ✓ Tak — 10 równań na 10 niewiadomych; ○ Nie — za mało równań; ○ Nie — za dużo, sprzeczność; ○ zależy od danych. Scena: tablica: Zestaw | tak | tak |
| `24.3.01` | Metoda sekcji | Cięcie | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Sekcja | tak | tak |
| `24.3.02` | Metoda sekcji | Ile prętów | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 10; ○ 1; ○ 6 | tak | tak |
| `24.3.03` | Metoda sekcji | Biegun | goal | `quiz` | wybierz odpowiedź: ✓ trzeciego pręta, poza P; ○ obu prętów przez P naraz, bez rozdziału; ○ ciężaru Ziemi jako pręta; ○ podpory, którą już znasz i która nie wchodzi | tak | tak |
| `24.3.04` | Metoda sekcji | Kiedy która metoda | goal | `quiz` | wybierz odpowiedź: ✓ metodę sekcji; ○ tylko energię kinetyczną; ○ pole skalarne; ○ utwierdzenie ściany | tak | tak |
| `24.3.05` | Metoda sekcji | Węzeł na start | goal | `quiz` | wybierz odpowiedź: ✓ metodę węzłów; ○ cięcie przez dziesięć prętów; ○ zmianę bieguna pary; ○ prawo grawitacji | tak | tak |
| `24.9.00` | Metoda sekcji | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ węzeł liczy siły w punkcie, sekcja liczy równowagę odciętej części; ○ obie liczą temperaturę; ○ sekcja nie używa momentu; ○ węzeł przenosi moment utwierdzenia | tak | tak |
| `24.c.01` | Ćwiczenia | Węzeł | goal | `quiz` | wybierz odpowiedź: ✓ jeden węzeł; ○ całą ramę bez cięcia; ○ tylko podporę zamurowaną; ○ pole skalarne. Scena: tablica: Węzeł | tak | tak |
| `24.c.02` | Ćwiczenia | Pręt | goal | `quiz` | wybierz odpowiedź: ✓ siłę wzdłuż swojej osi; ○ dowolny moment utwierdzenia; ○ obciążenie ciągłe q; ○ sześć składowych. Scena: tablica: Pręt | tak | tak |
| `24.c.03` | Ćwiczenia | Dwa równania | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1. Scena: tablica: Dwa równania | tak | tak |
| `24.c.04` | Ćwiczenia | Pięć węzłów | goal | `quiz` | wybierz odpowiedź: ✓ 10; ○ 5; ○ 3; ○ 6. Scena: tablica: Pięć węzłów | tak | tak |
| `24.c.05` | Ćwiczenia | Sekcja | goal | `quiz` | wybierz odpowiedź: ✓ odciętej części kratownicy; ○ samego węzła zawsze; ○ punktu materialnego bez sił; ○ pola prędkości. Scena: tablica: Sekcja | tak | tak |
| `24.c.06` | Ćwiczenia | Trzy pręty | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 6; ○ 10. Scena: tablica: Trzy pręty | tak | tak |
| `24.c.07` | Ćwiczenia | Moment odcina | goal | `quiz` | wybierz odpowiedź: ✓ siłę pręta, który nie przechodzi przez P; ○ wszystkie trzy siły naraz bez rozdziału; ○ ciężar podpory; ○ dywergencję. Scena: tablica: Moment odcina | tak | tak |
| `24.c.08` | Ćwiczenia | Znak | goal | `quiz` | wybierz odpowiedź: ✓ rozciągany; ○ ściskany; ○ bez siły; ○ złamany momentem. Scena: tablica: Znak | tak | tak |
| `24.c.09` | Ćwiczenia | Kiedy sekcja | goal | `quiz` | wybierz odpowiedź: ✓ metodę sekcji; ○ tylko energię; ○ pole grawitacyjne; ○ normalizację wersora. Scena: tablica: Kiedy sekcja | tak | tak |
| `24.c.10` | Ćwiczenia | Kiedy węzeł | goal | `quiz` | wybierz odpowiedź: ✓ metoda węzłów; ○ metoda sekcji przez dziesięć prętów; ○ utwierdzenie; ○ redukcja pary. Scena: tablica: Kiedy węzeł | tak | tak |
| `24.c.11` | Ćwiczenia | Węzeł podporowy | goal | `quiz` | wybierz odpowiedź: ✓ reakcje podpory i siły prętów; ○ sama masa węzła; ○ moment utwierdzenia pręta przegubowego; ○ prędkość. Scena: tablica: Węzeł podporowy | tak | tak |
| `24.c.12` | Ćwiczenia | Zero pręta | goal | `quiz` | wybierz odpowiedź: ✓ jest zerem; ○ równa się reakcji podpory zawsze; ○ jest momentem; ○ równa się qL. Scena: tablica: Zero pręta | tak | tak |

### Karty kroków (A / B / C)

### 24.1.02 — Pięć węzłów

| | |
|---|---|
| Lp. | 1 / 34 |
| Sekcja | 24.1 Kratownica |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: C) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> To kratownica z prętów. Na dole trzy kropki: A, C, B. Na górze D i E. Dotknij środkowej C.

**B — student (TTS v4.0)**

> Kratownica płaska: pięć węzłów A, B, C, D, E. Pręty przenoszą tylko siły osiowe. Dotknij C.

**C — student+ (tom)**

> Układ prętowy: siły osiowe N_i (rozciąganie dodatnie). Węzeł C jest wewnętrzny. Dotknij C.

_Korekta (A / B / C / interakcja):_

---

### 24.1.03 — Podpory A i B

| | |
|---|---|
| Lp. | 2 / 34 |
| Sekcja | 24.1 Kratownica |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (A, B) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> A to noga, która może pchać w bok i w górę. B to rolka — tylko w górę. Dotknij obu podpór.

**B — student (TTS v4.0)**

> W A przegub (RₓA, RᵧA), w B łożysko przesuwne (tylko RᵧB). Dotknij A i B.

**C — student+ (tom)**

> Więzy: przegub cylindryczny w A (2 składowe), przesuw w B (1 składowa pionowa). Dotknij A i B.

_Korekta (A / B / C / interakcja):_

---

### 24.1.04 — Obciążenia

| | |
|---|---|
| Lp. | 3 / 34 |
| Sekcja | 24.1 Kratownica |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P3) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> W A ktoś pcha w prawo siłą 2P. Na D spada 3P, na E spada P. Dotknij strzałki 3P.

**B — student (TTS v4.0)**

> Obciążenia: 2P poziomo w A, 3P pionowo w D, P pionowo w E. Dane: a, P. Dotknij 3P.

**C — student+ (tom)**

> Siły węzłowe: 2P ê_x w A, −3P ê_y w D, −P ê_y w E. Kąty prętów 60°. Dotknij 3P.

_Korekta (A / B / C / interakcja):_

---

### 24.1.05 — Ile równań z węzłów?

| | |
|---|---|
| Lp. | 4 / 34 |
| Sekcja | 24.1 Kratownica |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 10; ○ 5; ○ 7; ○ 11 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pięć węzłów × dwa kierunki = 10 równań. |

**A — młodzież**

> Każda kropka na płaszczyźnie ma dwa „nic się nie rusza”: w bok i w górę. Pięć kropek — ile równań?

**B — student (TTS v4.0)**

> Metoda węzłów: w każdym węźle ΣFₓ = 0 i ΣFᵧ = 0. Pięć węzłów. Ile niezależnych równań?

**C — student+ (tom)**

> dim = 2 na węzeł. 5 węzłów daje 10 liniowo niezależnych równań równowagi. Ile?

_Korekta (A / B / C / interakcja):_

---

### 24.2.01 — Dane

| | |
|---|---|
| Lp. | 5 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie 5 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie 5. Kratownica z pięciu kropek, kąty 60°. Szukamy pchań w nogach i w prętach. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie 5. Metodą węzłów napisz równania równowagi. Dane: a, P. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie 5 (tutorial 2). Układ równań metody węzłów. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 24.2.02 — Krok 1 — FBD podpór

| | |
|---|---|
| Lp. | 6 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (RxA, RyA, RyB) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zamień nogi na strzałki: w A w bok i w górę, w B tylko w górę. Dotknij trzech reakcji.

**B — student (TTS v4.0)**

> Krok 1. FBD: RₓA, RᵧA, RᵧB. Dotknij trzech reakcji podpór.

**C — student+ (tom)**

> Krok 1. Reakcje więzów: RₓA, RᵧA, RᵧB. Dotknij ich.

_Korekta (A / B / C / interakcja):_

---

### 24.2.03 — Krok 2 — siły w prętach

| | |
|---|---|
| Lp. | 7 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 7; ○ 5; ○ 10; ○ 8 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Policz pręty: AC, CB, AD, DC, DE, CE, BE — siedem. |

**A — młodzież**

> Siedem prętów, w każdym pchanie albo ciągnięcie N. Ile niewiadomych sił w prętach?

**B — student (TTS v4.0)**

> Krok 2. Siedem prętów: N₁…N₇ (założone rozciąganie). Ile sił osiowych?

**C — student+ (tom)**

> Krok 2. N₁=AC, N₂=CB, N₃=AD, N₄=BE, N₅=DC, N₆=CE, N₇=DE. Ile składowych N?

_Korekta (A / B / C / interakcja):_

---

### 24.2.04 — Krok 3 — ile łącznie?

| | |
|---|---|
| Lp. | 8 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 10; ○ 7; ○ 14; ○ 11 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | 3 reakcje i 7 prętów: 10 niewiadomych. (Nie licz podwójnie końców pręta.) |

**A — młodzież**

> Trzy pchania w nogach plus siedem w prętach. Ile strzałek nie znamy?

**B — student (TTS v4.0)**

> Krok 3. 3 reakcje + 7 sił prętów. Ile niewiadomych razem?

**C — student+ (tom)**

> Krok 3. {RₓA, RᵧA, RᵧB, N₁…N₇}: 10 niewiadomych. Ile?

_Korekta (A / B / C / interakcja):_

---

### 24.2.05 — Krok 4 — węzeł A

| | |
|---|---|
| Lp. | 9 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: A) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zacznij od kropki A. Wychodzą stąd: noga, 2P, pręt do C i pręt do D. Dotknij A.

**B — student (TTS v4.0)**

> Krok 4. Węzeł A: pięć sił (RₓA, RᵧA, 2P, N₁, N₃). Dotknij A.

**C — student+ (tom)**

> Krok 4. (2.5.1)–(2.5.2) w A. Dotknij A.

_Korekta (A / B / C / interakcja):_

---

### 24.2.06 — Krok 5 — ΣFₓ w A

| | |
|---|---|
| Lp. | 10 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ RₓA + N₁ + 2P + N₃ cos 60° = 0; ○ RₓA + N₁ − 2P = 0; ○ RₓA + N₃ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Węzeł A.** Σ Fₓ = 0 |
| Po błędzie | 2P i N₁ są poziomo w prawo; N₃ ma składową N₃ cos 60°. |

**A — młodzież**

> W A w prawo: noga, 2P, pręt N₁ i pozioma część N₃ (cos 60°). Który zapis?

**B — student (TTS v4.0)**

> Krok 5. Wybierz ΣFₓ węzła A (N₃ pod 60°).

**C — student+ (tom)**

> Krok 5. (2.5.1) ΣFₓᵢ = RₓA + N₁ + 2P + N₃ cos 60° = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.2.07 — Krok 6 — ΣFᵧ w A

| | |
|---|---|
| Lp. | 11 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ RᵧA + N₃ sin 60° = 0; ○ RᵧA − 2P = 0; ○ RᵧA + N₁ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Węzeł A.** Σ Fᵧ = 0 |
| Po błędzie | 2P jest poziome. W pionie zostaje RᵧA i N₃ sin 60°. |

**A — młodzież**

> W A w górę: noga i pionowa część N₃. Który zapis?

**B — student (TTS v4.0)**

> Krok 6. Wybierz ΣFᵧ węzła A.

**C — student+ (tom)**

> Krok 6. (2.5.2) ΣFᵧᵢ = RᵧA + N₃ sin 60° = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.2.08 — Krok 7 — węzeł B

| | |
|---|---|
| Lp. | 12 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −N₂ − N₄ cos 60° = 0; ○ N₂ + RᵧB = 0; ○ N₂ − N₄ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Węzeł B.** Σ Fₓ = 0 |
| Po błędzie | N₂ ciągnie B w lewo; N₄ ma składową poziomą w lewo. |

**A — młodzież**

> W B trzy siły: rolka w górę, N₂ w lewo, N₄ pod 60°. Który zapis ΣFₓ?

**B — student (TTS v4.0)**

> Krok 7. Wybierz ΣFₓ węzła B.

**C — student+ (tom)**

> Krok 7. (2.5.3) ΣFₓᵢ = −N₂ − N₄ cos 60° = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.2.09 — Krok 8 — węzeł C

| | |
|---|---|
| Lp. | 13 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ N₅ sin 60° + N₆ sin 60° = 0; ○ N₁ + N₂ = 0; ○ N₅ − N₆ − 3P = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Węzeł C.** Σ Fᵧ = 0 |
| Po błędzie | W C nie ma obciążenia zewnętrznego. N₁ i N₂ są poziome. |

**A — młodzież**

> W C cztery pręty. W pionie tylko N₅ i N₆ (oba pod 60°). Który zapis ΣFᵧ?

**B — student (TTS v4.0)**

> Krok 8. Wybierz ΣFᵧ węzła C.

**C — student+ (tom)**

> Krok 8. (2.5.6) ΣFᵧᵢ = N₅ sin 60° + N₆ sin 60° = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.2.10 — Krok 9 — węzeł D

| | |
|---|---|
| Lp. | 14 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −3P − N₃ sin 60° − N₅ sin 60° = 0; ○ −3P + N₇ = 0; ○ N₃ + N₅ − P = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Węzeł D.** Σ Fᵧ = 0 |
| Po błędzie | 3P w dół; rozciąganie N₃ i N₅ też ciągnie D w dół. |

**A — młodzież**

> Na D spada 3P. Pręty N₃ i N₅ idą w dół pod 60°, N₇ w bok. Który zapis ΣFᵧ?

**B — student (TTS v4.0)**

> Krok 9. Wybierz ΣFᵧ węzła D.

**C — student+ (tom)**

> Krok 9. (2.5.8) ΣFᵧᵢ = −3P − N₃ sin 60° − N₅ sin 60° = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.2.11 — Krok 10 — węzeł E

| | |
|---|---|
| Lp. | 15 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −N₇ + N₄ cos 60° − N₆ cos 60° = 0; ○ N₇ + P = 0; ○ N₄ + N₆ − N₇ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Węzeł E.** Σ Fₓ = 0 |
| Po błędzie | N₇ ciągnie E w lewo; N₄ w prawo, N₆ w lewo (cos 60°). |

**A — młodzież**

> Na E spada P. N₇ w lewo, N₄ i N₆ pod 60°. Który zapis ΣFₓ?

**B — student (TTS v4.0)**

> Krok 10. Wybierz ΣFₓ węzła E.

**C — student+ (tom)**

> Krok 10. (2.5.9) ΣFₓᵢ = −N₇ + N₄ cos 60° − N₆ cos 60° = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.2.12 — Krok 11 — układ domknięty

| | |
|---|---|
| Lp. | 16 / 34 |
| Sekcja | 24.2 Zadanie 5 — kratownica krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — 10 równań na 10 niewiadomych; ○ Nie — za mało równań; ○ Nie — za dużo, sprzeczność; ○ zależy od danych. Scena: tablica: Zestaw |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wyznaczalność.** 10 niewiadomych = 10 równań |
| Po błędzie | Pięć węzłów × 2 i 3 reakcje + 7 prętów: układ kwadratowy. |

**A — młodzież**

> Dziesięć równań z pięciu kropek i dziesięć strzałek do znalezienia. Da się policzyć wszystkie?

**B — student (TTS v4.0)**

> Krok 11. 10 niewiadomych i 10 niezależnych równań (2.5.1)–(2.5.10). Wybierz.

**C — student+ (tom)**

> Krok 11. Kratownica jest statycznie wyznaczalna: 10 = 10. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 24.3.01 — Cięcie

| | |
|---|---|
| Lp. | 17 / 34 |
| Sekcja | Metoda sekcji |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Sekcja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zamiast iść węzeł po węźle, przecinasz kratownicę przez pręty i rysujesz jedną odciętą część. Idź dalej.

**B — student (TTS v4.0)**

> Metoda Rittera: równowaga części po jednej stronie cięcia. Idź dalej.

**C — student+ (tom)**

> Na płaszczyźnie trzy równania, więc trzy niewiadome siły w prętach. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 24.3.02 — Ile prętów

| | |
|---|---|
| Lp. | 18 / 34 |
| Sekcja | Metoda sekcji |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 10; ○ 1; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna bryła płaska. |

**A — młodzież**

> Podpory już znasz. Cięcie przez ile prętów domyka się trzema równaniami?

**B — student (TTS v4.0)**

> Wskaż liczbę.

**C — student+ (tom)**

> 3 niewiadome, 3 równania. Wskaż liczbę prętów.

_Korekta (A / B / C / interakcja):_

---

### 24.3.03 — Biegun

| | |
|---|---|
| Lp. | 19 / 34 |
| Sekcja | Metoda sekcji |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ trzeciego pręta, poza P; ○ obu prętów przez P naraz, bez rozdziału; ○ ciężaru Ziemi jako pręta; ○ podpory, którą już znasz i która nie wchodzi |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dlatego biegun stawiasz w przecięciu dwóch prętów. |

**A — młodzież**

> Dwa przecięte pręty schodzą się w P. Moment względem P zostawia siłę…

**B — student (TTS v4.0)**

> Wskaż pręt.

**C — student+ (tom)**

> Ramiona dwóch prętów przez P znikają. Wskaż pręt.

_Korekta (A / B / C / interakcja):_

---

### 24.3.04 — Kiedy która metoda

| | |
|---|---|
| Lp. | 20 / 34 |
| Sekcja | Metoda sekcji |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ metodę sekcji; ○ tylko energię kinetyczną; ○ pole skalarne; ○ utwierdzenie ściany |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedno cięcie zamiast marszu. |

**A — młodzież**

> Chcesz jeden pręt w środku, bez liczenia całej drogi węzłów. Bierzesz…

**B — student (TTS v4.0)**

> Wskaż metodę.

**C — student+ (tom)**

> Sekcja. Wskaż metodę.

_Korekta (A / B / C / interakcja):_

---

### 24.3.05 — Węzeł na start

| | |
|---|---|
| Lp. | 21 / 34 |
| Sekcja | Metoda sekcji |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ metodę węzłów; ○ cięcie przez dziesięć prętów; ○ zmianę bieguna pary; ○ prawo grawitacji |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Mały węzeł domyka się od razu. |

**A — młodzież**

> Dwa pręty i brak obciążenia w węźle. Bierzesz…

**B — student (TTS v4.0)**

> Dwa równania, dwie niewiadome. Wskaż metodę.

**C — student+ (tom)**

> Metoda węzłów. Wskaż ją.

_Korekta (A / B / C / interakcja):_

---

### 24.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 22 / 34 |
| Sekcja | Metoda sekcji |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ węzeł liczy siły w punkcie, sekcja liczy równowagę odciętej części; ○ obie liczą temperaturę; ○ sekcja nie używa momentu; ○ węzeł przenosi moment utwierdzenia |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa sposoby, te same siły w prętach. |

**A — młodzież**

> Które zdanie jest zgodne z obiema metodami?

**B — student (TTS v4.0)**

> Wskaż zdanie.

**C — student+ (tom)**

> Węzeł jest punktem, sekcja jest bryłą odciętej części. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 24.c.01 — Węzeł

| | |
|---|---|
| Lp. | 23 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ jeden węzeł; ○ całą ramę bez cięcia; ○ tylko podporę zamurowaną; ○ pole skalarne. Scena: tablica: Węzeł |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Węzeł jest punktem: dwie sumy sił na płaszczyźnie. |

**A — młodzież**

> W metodzie węzłów wycinamy…

**B — student (TTS v4.0)**

> Punkt, w którym schodzą się pręty. Wskaż obiekt.

**C — student+ (tom)**

> ΣF = 0 w węźle. Wskaż obiekt.

_Korekta (A / B / C / interakcja):_

---

### 24.c.02 — Pręt

| | |
|---|---|
| Lp. | 24 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ siłę wzdłuż swojej osi; ○ dowolny moment utwierdzenia; ○ obciążenie ciągłe q; ○ sześć składowych. Scena: tablica: Pręt |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pręt jest prętem dwuprętowym, prostym, przegubowym. |

**A — młodzież**

> Pręt kratownicy w modelu szkolnym przenosi…

**B — student (TTS v4.0)**

> Siła osiowa. Wskaż opis.

**C — student+ (tom)**

> Rozciąganie albo ściskanie, bez momentu w przegubie. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 24.c.03 — Dwa równania

| | |
|---|---|
| Lp. | 25 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1. Scena: tablica: Dwa równania |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Punkt na płaszczyźnie. |

**A — młodzież**

> Ile równań równowagi daje jeden węzeł płaski?

**B — student (TTS v4.0)**

> ΣF_x i ΣF_y. Wskaż liczbę.

**C — student+ (tom)**

> 2. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 24.c.04 — Pięć węzłów

| | |
|---|---|
| Lp. | 26 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 10; ○ 5; ○ 3; ○ 6. Scena: tablica: Pięć węzłów |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każdy węzeł dokłada dwie sumy. |

**A — młodzież**

> Pięć węzłów płaskich. Ile równań daje metoda węzłów, zanim odrzucisz zależności?

**B — student (TTS v4.0)**

> 5 · 2 = 10. Wskaż liczbę z lekcji.

**C — student+ (tom)**

> Lekcja liczy 10 równań węzłów. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 24.c.05 — Sekcja

| | |
|---|---|
| Lp. | 27 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ odciętej części kratownicy; ○ samego węzła zawsze; ○ punktu materialnego bez sił; ○ pola prędkości. Scena: tablica: Sekcja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zostaje bryła złożona z kilku prętów. |

**A — młodzież**

> Metoda Rittera tnie kratownicę przez pręty i pisze równowagę…

**B — student (TTS v4.0)**

> Jednej części. Wskaż obiekt.

**C — student+ (tom)**

> FBD odciętej części. Wskaż obiekt.

_Korekta (A / B / C / interakcja):_

---

### 24.c.06 — Trzy pręty

| | |
|---|---|
| Lp. | 28 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 6; ○ 10. Scena: tablica: Trzy pręty |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy pręty, trzy równania. |

**A — młodzież**

> Na płaszczyźnie cięcie przez trzy pręty daje ile niewiadomych sił w prętach, jeśli reakcje podpór już znasz?

**B — student (TTS v4.0)**

> 3. Wskaż liczbę.

**C — student+ (tom)**

> Tyle, ile równań bryły płaskiej. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 24.c.07 — Moment odcina

| | |
|---|---|
| Lp. | 29 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ siłę pręta, który nie przechodzi przez P; ○ wszystkie trzy siły naraz bez rozdziału; ○ ciężar podpory; ○ dywergencję. Scena: tablica: Moment odcina |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dlatego bierzesz biegun w przecięciu dwóch prętów. |

**A — młodzież**

> Dwa przecięte pręty schodzą się w punkcie P. Moment względem P na odciętej części zostawia…

**B — student (TTS v4.0)**

> Siłę trzeciego pręta. Wskaż niewiadomą.

**C — student+ (tom)**

> Ramiona dwóch prętów przez P znikają. Wskaż, co zostaje.

_Korekta (A / B / C / interakcja):_

---

### 24.c.08 — Znak

| | |
|---|---|
| Lp. | 30 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rozciągany; ○ ściskany; ○ bez siły; ○ złamany momentem. Scena: tablica: Znak |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Założenie i znak wyniku czytasz razem. |

**A — młodzież**

> Siła w pręcie wyszła dodatnia przy założeniu rozciągania. Pręt jest…

**B — student (TTS v4.0)**

> Rozciągany. Wskaż stan.

**C — student+ (tom)**

> Znak zgodny z założeniem. Wskaż stan.

_Korekta (A / B / C / interakcja):_

---

### 24.c.09 — Kiedy sekcja

| | |
|---|---|
| Lp. | 31 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ metodę sekcji; ○ tylko energię; ○ pole grawitacyjne; ○ normalizację wersora. Scena: tablica: Kiedy sekcja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedno cięcie zamiast marszu po węzłach. |

**A — młodzież**

> Szukasz jednego pręta w środku, bez liczenia wszystkich węzłów po drodze. Którą metodę bierzesz?

**B — student (TTS v4.0)**

> Metodę sekcji. Wskaż ją.

**C — student+ (tom)**

> Ritter. Wskaż metodę.

_Korekta (A / B / C / interakcja):_

---

### 24.c.10 — Kiedy węzeł

| | |
|---|---|
| Lp. | 32 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ metoda węzłów; ○ metoda sekcji przez dziesięć prętów; ○ utwierdzenie; ○ redukcja pary. Scena: tablica: Kiedy węzeł |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Mały węzeł domyka się od razu. |

**A — młodzież**

> Zaczynasz od węzła, w którym schodzą się dwa pręty. To jest…

**B — student (TTS v4.0)**

> Metoda węzłów. Wskaż metodę.

**C — student+ (tom)**

> Dwa równania, dwie niewiadome. Wskaż metodę.

_Korekta (A / B / C / interakcja):_

---

### 24.c.11 — Węzeł podporowy

| | |
|---|---|
| Lp. | 33 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ reakcje podpory i siły prętów; ○ sama masa węzła; ○ moment utwierdzenia pręta przegubowego; ○ prędkość. Scena: tablica: Węzeł podporowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Podpora też pcha węzeł. |

**A — młodzież**

> Na węźle podporowym do równań wchodzą…

**B — student (TTS v4.0)**

> Reakcje i siły prętów. Wskaż zestaw.

**C — student+ (tom)**

> FBD węzła. Wskaż zestaw.

_Korekta (A / B / C / interakcja):_

---

### 24.c.12 — Zero pręta

| | |
|---|---|
| Lp. | 34 / 34 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ jest zerem; ○ równa się reakcji podpory zawsze; ○ jest momentem; ○ równa się qL. Scena: tablica: Zero pręta |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Boczny pręt nie ma kto zrównoważyć. |

**A — młodzież**

> W nieobciążonym węźle schodzą się trzy pręty, dwa na jednej prostej, trzeci w bok, obciążenia brak. Siła w bocznym pręcie…

**B — student (TTS v4.0)**

> Z sumy prostopadłej. Wskaż siłę.

**C — student+ (tom)**

> Klasyczny pręt zerowy. Wskaż siłę.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 8 — Rama

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `25.1.02` | 25.1 Rama | Podpory A i B | goal | `touch-all` | dotknij wszystkie wskazane obiekty (A, B) | tak | tak |
| `25.1.03` | 25.1 Rama | Rolka C | goal | `touch` | dotknij wskazany obiekt (id: C) | tak | tak |
| `25.1.04` | 25.1 Rama | Ile reakcji podpór? | goal | `quiz` | wybierz odpowiedź: ✓ 5; ○ 3; ○ 9; ○ 6 | tak | tak |
| `25.1.05` | 25.1 Rama | Przeguby E i D | goal | `touch-all` | dotknij wszystkie wskazane obiekty (E, D) | tak | tak |
| `25.2.01` | 25.2 Zadanie 6 — rama krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie 6 | tak | tak |
| `25.2.02` | 25.2 Zadanie 6 — rama krok po kroku | Krok 1 — trzy ciała | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 4 | tak | tak |
| `25.2.03` | 25.2 Zadanie 6 — rama krok po kroku | Krok 2 — dziewięć niewiadomych | goal | `quiz` | wybierz odpowiedź: ✓ 9; ○ 5; ○ 6; ○ 10 | tak | tak |
| `25.2.04` | 25.2 Zadanie 6 — rama krok po kroku | Krok 3 — FBD lewej AE | goal | `touch` | dotknij wskazany obiekt (id: RxE) | tak | tak |
| `25.2.05` | 25.2 Zadanie 6 — rama krok po kroku | Krok 4 — kręcenie AE wokół A | goal | `quiz` | wybierz odpowiedź: ✓ 2qa² − 2a RₓE + a RᵧE = 0; ○ 2qa² + RₓA = 0; ○ a RₓE − 2a RᵧE = 0; ○ żadna z tych | tak | tak |
| `25.2.06` | 25.2 Zadanie 6 — rama krok po kroku | Krok 5 — FBD środka EB | goal | `touch` | dotknij wskazany obiekt (id: M1) | tak | tak |
| `25.2.07` | 25.2 Zadanie 6 — rama krok po kroku | Krok 6 — kręcenie EB wokół B | goal | `quiz` | wybierz odpowiedź: ✓ qa² + 2a RₓD + 3a RₓE + a RᵧE = 0; ○ qa² − RₓB = 0; ○ 2a RₓE + a RₓD = 0; ○ żadna z tych | tak | tak |
| `25.2.08` | 25.2 Zadanie 6 — rama krok po kroku | Krok 7 — FBD prawej DC | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `25.2.09` | 25.2 Zadanie 6 — rama krok po kroku | Krok 8 — kręcenie DC wokół C | goal | `quiz` | wybierz odpowiedź: ✓ 2qa² − 2a RᵧD − 2a RₓD = 0; ○ 2qa² + RᵧC = 0; ○ RₓD − RᵧC = 0; ○ żadna z tych | tak | tak |
| `25.2.10` | 25.2 Zadanie 6 — rama krok po kroku | Krok 9 — układ domknięty | goal | `quiz` | wybierz odpowiedź: ✓ Tak — 9 równań na 9 niewiadomych; ○ Nie — za mało równań; ○ Nie — za dużo, sprzeczność; ○ zależy od danych. Scena: tablica: Zestaw | tak | tak |
| `25.3.01` | Za dużo i za mało swobody | Trzy liczby | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Bilans | tak | tak |
| `25.3.02` | Za dużo i za mało swobody | Za dużo swobody | goal | `quiz` | wybierz odpowiedź: ✓ mechanizmem; ○ statycznie niewyznaczalny; ○ parą o zerowej wypadkowej; ○ polem skalarnym | tak | tak |
| `25.3.03` | Za dużo i za mało swobody | Za mało swobody | goal | `quiz` | wybierz odpowiedź: ✓ nie rozdzieli wszystkich reakcji; ○ zawsze daje same zera; ○ zamienia układ w mechanizm; ○ kasuje obciążenie | tak | tak |
| `25.3.04` | Za dużo i za mało swobody | W sam raz | goal | `quiz` | wybierz odpowiedź: ✓ statycznie wyznaczalny; ○ mechanizmem; ○ niewyznaczalny o dwa; ○ bez FBD | tak | tak |
| `25.3.05` | Za dużo i za mało swobody | Dodana rolka | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 0; ○ 3; ○ 6 | tak | tak |
| `25.3.06` | Za dużo i za mało swobody | Zabrana rolka | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 0; ○ −1; ○ 3 | tak | tak |
| `25.9.00` | Za dużo i za mało swobody | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ za dużo swobody to mechanizm, za mało to więzy nadliczbowe; ○ za dużo swobody to utwierdzenie; ○ obie sytuacje są wyznaczalne; ○ liczy się tylko energia | tak | tak |
| `25.c.01` | Ćwiczenia | Rama | goal | `quiz` | wybierz odpowiedź: ✓ statycznie wyznaczalna; ○ mechanizm bez podpór; ○ pole skalarne; ○ zderzenie. Scena: tablica: Rama | tak | tak |
| `25.c.02` | Ćwiczenia | Przegub ramy | goal | `quiz` | wybierz odpowiedź: ✓ dwie siły i zerowy moment; ○ pełne zamurowanie; ○ samą nić; ○ sześć momentów. Scena: tablica: Przegub ramy | tak | tak |
| `25.c.03` | Ćwiczenia | Za dużo swobody | goal | `quiz` | wybierz odpowiedź: ✓ mechanizmem; ○ układem statycznie niewyznaczalnym; ○ belką wyznaczalną; ○ parą o wypadkowej niezerowej. Scena: tablica: Za dużo swobody | tak | tak |
| `25.c.04` | Ćwiczenia | Za mało swobody | goal | `quiz` | wybierz odpowiedź: ✓ sama równowaga nie wystarczy do wszystkich reakcji; ○ brakuje podpór i wszystko jedzie; ○ równania jest więcej niż trzeba i reakcje są zerowe; ○ układ jest zawsze mechanizmem. Scena: tablica: Za mało swobody | tak | tak |
| `25.c.05` | Ćwiczenia | Wyznaczalny | goal | `quiz` | wybierz odpowiedź: ✓ statycznie wyznaczalny; ○ niewyznaczalny; ○ mechanizmem; ○ polem wektorowym. Scena: tablica: Wyznaczalny | tak | tak |
| `25.c.06` | Ćwiczenia | Jedna bryła płaska | goal | `quiz` | wybierz odpowiedź: ✓ domyka się; ○ ma cztery stopnie swobody; ○ wymaga metody sekcji kratownicy; ○ nie ma FBD. Scena: tablica: Jedna bryła płaska | tak | tak |
| `25.c.07` | Ćwiczenia | Dodatkowa rolka | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 0; ○ 3; ○ 6. Scena: tablica: Dodatkowa rolka | tak | tak |
| `25.c.08` | Ćwiczenia | Usunięta podpora | goal | `quiz` | wybierz odpowiedź: ✓ zostaje jeden; ○ zostaje minus jeden; ○ zostaje sześć reakcji; ○ układ jest zamurowany. Scena: tablica: Usunięta podpora | tak | tak |
| `25.c.09` | Ćwiczenia | Cięcie ramy | goal | `quiz` | wybierz odpowiedź: ✓ dopisać równania kawałków; ○ usunąć obciążenie; ○ zamienić ramę w pole skalarne; ○ pominąć reakcje. Scena: tablica: Cięcie ramy | tak | tak |
| `25.c.10` | Ćwiczenia | Moment przegubu | goal | `quiz` | wybierz odpowiedź: ✓ nie wchodzą; ○ podwajają się; ○ równe są qL; ○ zastępują ciężar. Scena: tablica: Moment przegubu | tak | tak |
| `25.c.11` | Ćwiczenia | Sztywna geometria | goal | `quiz` | wybierz odpowiedź: ✓ może być mechanizmem mimo zgodnych liczb; ○ zawsze jest wyznaczalny; ○ ma sześć stopni w płaszczyźnie; ○ nie ma równań. Scena: tablica: Sztywna geometria | tak | tak |
| `25.c.12` | Ćwiczenia | Słownik | goal | `quiz` | wybierz odpowiedź: ✓ więzy nadliczbowe; ○ brak równań sił; ○ para o zerowym momencie; ○ pole bez rotacji. Scena: tablica: Słownik | tak | tak |

### Karty kroków (A / B / C)

### 25.1.02 — Podpory A i B

| | |
|---|---|
| Lp. | 1 / 33 |
| Sekcja | 25.1 Rama |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (A, B) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Rama stoi na dwóch nogach-przegubach: A z lewej i B pod słupkiem. Każda pcha w bok i w górę. Dotknij A i B.

**B — student (TTS v4.0)**

> W A i B przeguby cylindryczne: po dwie składowe reakcji. Dotknij A i B.

**C — student+ (tom)**

> Przeguby A, B ∈ SE(2): po Rₓ, Rᵧ. Dotknij A i B.

_Korekta (A / B / C / interakcja):_

---

### 25.1.03 — Rolka C

| | |
|---|---|
| Lp. | 2 / 33 |
| Sekcja | 25.1 Rama |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: C) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Z prawej na dole rolka C — pcha tylko w górę. Dotknij C.

**B — student (TTS v4.0)**

> W C łożysko przesuwne: tylko RᵧC. Dotknij C.

**C — student+ (tom)**

> Przesuw w C usuwa jedną składową (RₓC = 0). Dotknij C.

_Korekta (A / B / C / interakcja):_

---

### 25.1.04 — Ile reakcji podpór?

| | |
|---|---|
| Lp. | 3 / 33 |
| Sekcja | 25.1 Rama |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 5; ○ 3; ○ 9; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | A i B po dwie, C jedna: 5. |

**A — młodzież**

> Dwie nogi-przeguby (po dwie strzałki) i rolka (jedna). Ile reakcji podpór nie znamy?

**B — student (TTS v4.0)**

> Cała rama bez cięcia: RₓA, RᵧA, RₓB, RᵧB, RᵧC. Ile niewiadomych podpór?

**C — student+ (tom)**

> Pięć składowych więzów zewnętrznych. Ile?

_Korekta (A / B / C / interakcja):_

---

### 25.1.05 — Przeguby E i D

| | |
|---|---|
| Lp. | 4 / 33 |
| Sekcja | 25.1 Rama |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (E, D) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Rama składa się z trzech kawałków, które spotykają się zawiasami E i D. Dotknij E i D.

**B — student (TTS v4.0)**

> Cięcie w przegubach E i D rozdziela ramę na AE, EB i DC. Dotknij E i D.

**C — student+ (tom)**

> Przeguby wewnętrzne E, D: po dwie składowe. Dotknij E i D.

_Korekta (A / B / C / interakcja):_

---

### 25.2.01 — Dane

| | |
|---|---|
| Lp. | 5 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie 6. Rama, deszcz q z lewej, pchanie P z prawej, kręcenie M na górze. P = 2qa, M = qa². Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie 6. Napisz równania równowagi ramy. Dane: a, q, P = 2qa, M = qa². Idź do kroku 1.

**C — student+ (tom)**

> Zadanie 6 (tutorial 2). Układ równań trzech ciał. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 25.2.02 — Krok 1 — trzy ciała

| | |
|---|---|
| Lp. | 6 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 4 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | AE, EB i DC — trzy FBD. |

**A — młodzież**

> Rozcinasz zawiasy E i D. Zostają trzy klocki: lewy AE, środkowy EB, prawy DC. Ile ciał?

**B — student (TTS v4.0)**

> Krok 1. Po cięciu: rama AE, rama EB, rama DC. Ile ciał sztywnych?

**C — student+ (tom)**

> Krok 1. Trzy elementy ∈ SE(2). Ile?

_Korekta (A / B / C / interakcja):_

---

### 25.2.03 — Krok 2 — dziewięć niewiadomych

| | |
|---|---|
| Lp. | 7 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 9; ○ 5; ○ 6; ○ 10 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | 5 na podporach i 4 w przegubach E, D. |

**A — młodzież**

> Pięć strzałek w nogach plus po dwie w zawiasach E i D. Ile łącznie?

**B — student (TTS v4.0)**

> Krok 2. 5 reakcji podpór + RₓE, RᵧE, RₓD, RᵧD. Ile niewiadomych?

**C — student+ (tom)**

> Krok 2. 9 składowych. Ile?

_Korekta (A / B / C / interakcja):_

---

### 25.2.04 — Krok 3 — FBD lewej AE

| | |
|---|---|
| Lp. | 8 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: RxE) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **AE · ΣFₓ.** RₓA + RₓE − 2qa = 0 |
| Po błędzie | — |

**A — młodzież**

> Lewy kawałek: nogi A i pchania od zawiasu E. Dotknij błękitnej strzałki w bok przy E.

**B — student (TTS v4.0)**

> Krok 3. FBD AE: RₓA, RᵧA oraz RₓE, RᵧE; wypadkowa q to 2qa w lewo. Dotknij RₓE.

**C — student+ (tom)**

> Krok 3. (2.6.1) ΣFₓ = RₓA + RₓE − 2qa = 0. Dotknij RₓE.

_Korekta (A / B / C / interakcja):_

---

### 25.2.05 — Krok 4 — kręcenie AE wokół A

| | |
|---|---|
| Lp. | 9 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2qa² − 2a RₓE + a RᵧE = 0; ○ 2qa² + RₓA = 0; ○ a RₓE − 2a RᵧE = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Rama AE.** Σ M_A = 0 |
| Po błędzie | Wypadkowa q: 2qa na ramieniu a. RₓE na ramieniu 2a, RᵧE na ramieniu a. |

**A — młodzież**

> Deszcz q na wysokości a od A daje 2qa². Zawias E jest o 2a wyżej i o a w prawo. Który zapis ΣM_A?

**B — student (TTS v4.0)**

> Krok 4. Wybierz ΣM_A ramy AE.

**C — student+ (tom)**

> Krok 4. (2.6.3) ΣM_Aᵢ = 2qa² − 2a RₓE + a RᵧE = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 25.2.06 — Krok 5 — FBD środka EB

| | |
|---|---|
| Lp. | 10 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: M1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Środkowy kawałek ma nogę B, kręcenie M i pchania od E oraz D (odwrotne niż z lewej). Dotknij M.

**B — student (TTS v4.0)**

> Krok 5. FBD EB: reakcje B, cięcia E i D (zwroty przeciwne niż na AE/DC), para M. Dotknij M.

**C — student+ (tom)**

> Krok 5. III zasada w E i D. Dotknij M.

_Korekta (A / B / C / interakcja):_

---

### 25.2.07 — Krok 6 — kręcenie EB wokół B

| | |
|---|---|
| Lp. | 11 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ qa² + 2a RₓD + 3a RₓE + a RᵧE = 0; ○ qa² − RₓB = 0; ○ 2a RₓE + a RₓD = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Rama EB.** Σ M_B = 0 |
| Po błędzie | Para M = qa². RₓD * 2a, RₓE * 3a, RᵧE * a — jak na FBD. |

**A — młodzież**

> M = qa², RₓD na wysokości 2a, RₓE na wysokości 3a, RᵧE o a w lewo od B. Który zapis ΣM_B?

**B — student (TTS v4.0)**

> Krok 6. Wybierz ΣM_B ramy EB.

**C — student+ (tom)**

> Krok 6. (2.6.6) ΣM_Bᵢ = qa² + 2a RₓD + 3a RₓE + a RᵧE = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 25.2.08 — Krok 7 — FBD prawej DC

| | |
|---|---|
| Lp. | 12 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **DC · ΣFₓ.** RₓD − 2qa = 0 |
| Po błędzie | — |

**A — młodzież**

> Prawy kawałek: rolka C i pchanie P w lewo. W D pchania od środka. Dotknij P.

**B — student (TTS v4.0)**

> Krok 7. FBD DC: RₓD, RᵧD, RᵧC oraz P = 2qa. Dotknij P.

**C — student+ (tom)**

> Krok 7. (2.6.7) ΣFₓ = RₓD − 2qa = 0. Dotknij P.

_Korekta (A / B / C / interakcja):_

---

### 25.2.09 — Krok 8 — kręcenie DC wokół C

| | |
|---|---|
| Lp. | 13 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2qa² − 2a RᵧD − 2a RₓD = 0; ○ 2qa² + RᵧC = 0; ○ RₓD − RᵧC = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Rama DC.** Σ M_C = 0 |
| Po błędzie | P * a = 2qa². RᵧD i RₓD mają ramiona 2a. |

**A — młodzież**

> P na wysokości a od C daje 2qa². D jest o 2a w lewo i o 2a w górę. Który zapis ΣM_C?

**B — student (TTS v4.0)**

> Krok 8. Wybierz ΣM_C ramy DC.

**C — student+ (tom)**

> Krok 8. (2.6.9) ΣM_Cᵢ = 2qa² − 2a RᵧD − 2a RₓD = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 25.2.10 — Krok 9 — układ domknięty

| | |
|---|---|
| Lp. | 14 / 33 |
| Sekcja | 25.2 Zadanie 6 — rama krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — 9 równań na 9 niewiadomych; ○ Nie — za mało równań; ○ Nie — za dużo, sprzeczność; ○ zależy od danych. Scena: tablica: Zestaw |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wyznaczalność.** 9 niewiadomych = 9 równań |
| Po błędzie | Trzy ciała × trzy równania płaszczyzny = dziewięć składowych. |

**A — młodzież**

> Trzy klocki, każdy z trzema „nic się nie rusza”, dziewięć strzałek. Da się policzyć wszystkie?

**B — student (TTS v4.0)**

> Krok 9. 9 niewiadomych i 9 niezależnych równań (2.6.1)–(2.6.9). Wybierz.

**C — student+ (tom)**

> Krok 9. Rama jest statycznie wyznaczalna po cięciu: 3×3 = 9. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 25.3.01 — Trzy liczby

| | |
|---|---|
| Lp. | 15 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Bilans |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Bryła płaska ma trzy ruchy. Tyle niezależnych równań równowagi. Porównujesz je z liczbą niewiadomych reakcji. Idź dalej.

**B — student (TTS v4.0)**

> s = 3 − r dla jednej bryły i niezależnych więzów. Idź dalej.

**C — student+ (tom)**

> s > 0 mechanizm, s = 0 wyznaczalny przy dobrej geometrii, s < 0 więzy nadliczbowe. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 25.3.02 — Za dużo swobody

| | |
|---|---|
| Lp. | 16 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ mechanizmem; ○ statycznie niewyznaczalny; ○ parą o zerowej wypadkowej; ○ polem skalarnym |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się go ruszyć. |

**A — młodzież**

> Zostaje ruch bez gięcia prętów. Układ jest…

**B — student (TTS v4.0)**

> s > 0. Wskaż nazwę.

**C — student+ (tom)**

> Za dużo stopni swobody. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 25.3.03 — Za mało swobody

| | |
|---|---|
| Lp. | 17 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie rozdzieli wszystkich reakcji; ○ zawsze daje same zera; ○ zamienia układ w mechanizm; ○ kasuje obciążenie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Brakuje równań. |

**A — młodzież**

> Więzów jest więcej niż ruchów. Sama równowaga…

**B — student (TTS v4.0)**

> s < 0. Wskaż skutek.

**C — student+ (tom)**

> Za mało stopni swobody. Wskaż skutek.

_Korekta (A / B / C / interakcja):_

---

### 25.3.04 — W sam raz

| | |
|---|---|
| Lp. | 18 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ statycznie wyznaczalny; ○ mechanizmem; ○ niewyznaczalny o dwa; ○ bez FBD |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się policzyć reakcje. |

**A — młodzież**

> Niewiadomych tyle, ile niezależnych równań, i układ się nie rusza. Jest…

**B — student (TTS v4.0)**

> Wskaż nazwę.

**C — student+ (tom)**

> Statycznie wyznaczalny. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 25.3.05 — Dodana rolka

| | |
|---|---|
| Lp. | 19 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 0; ○ 3; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Cztery reakcje, trzy równania. |

**A — młodzież**

> Wyznaczalna belka dostaje drugą rolkę pionową. O ile za dużo jest niewiadomych względem trzech równań jednej bryły?

**B — student (TTS v4.0)**

> 4 − 3. Wskaż nadwyżkę.

**C — student+ (tom)**

> Jednokrotna niewyznaczalność. Wskaż nadwyżkę.

_Korekta (A / B / C / interakcja):_

---

### 25.3.06 — Zabrana rolka

| | |
|---|---|
| Lp. | 20 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 0; ○ −1; ○ 3 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub zabiera dwa przesunięcia. |

**A — młodzież**

> Zostaje sam przegub. Ile ruchów belki płaskiej zostaje?

**B — student (TTS v4.0)**

> s = 3 − 2. Wskaż s.

**C — student+ (tom)**

> Obrót wokół przegubu. Wskaż s.

_Korekta (A / B / C / interakcja):_

---

### 25.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 21 / 33 |
| Sekcja | Za dużo i za mało swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ za dużo swobody to mechanizm, za mało to więzy nadliczbowe; ○ za dużo swobody to utwierdzenie; ○ obie sytuacje są wyznaczalne; ○ liczy się tylko energia |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw ruchy, potem reakcje. |

**A — młodzież**

> Które zdanie jest słownikiem tej lekcji?

**B — student (TTS v4.0)**

> Wskaż zdanie.

**C — student+ (tom)**

> Za dużo swobody — mechanizm. Za mało — więzy nadliczbowe. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 25.c.01 — Rama

| | |
|---|---|
| Lp. | 22 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ statycznie wyznaczalna; ○ mechanizm bez podpór; ○ pole skalarne; ○ zderzenie. Scena: tablica: Rama |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się znaleźć reakcje z samej równowagi. |

**A — młodzież**

> Rama z tej lekcji jest liczona jako…

**B — student (TTS v4.0)**

> Układ statycznie wyznaczalny. Wskaż cechę.

**C — student+ (tom)**

> Niewiadome schodzą się z równaniami po cięciach w przegubach. Wskaż cechę.

_Korekta (A / B / C / interakcja):_

---

### 25.c.02 — Przegub ramy

| | |
|---|---|
| Lp. | 23 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dwie siły i zerowy moment; ○ pełne zamurowanie; ○ samą nić; ○ sześć momentów. Scena: tablica: Przegub ramy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kąt w przegubie może się zmienić. |

**A — młodzież**

> Przegub wewnętrzny ramy przenosi…

**B — student (TTS v4.0)**

> Dwie siły, moment zero. Wskaż opis.

**C — student+ (tom)**

> Jak zawias mostu. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 25.c.03 — Za dużo swobody

| | |
|---|---|
| Lp. | 24 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ mechanizmem; ○ układem statycznie niewyznaczalnym; ○ belką wyznaczalną; ○ parą o wypadkowej niezerowej. Scena: tablica: Za dużo swobody |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się go ruszyć bez odkształcenia prętów. |

**A — młodzież**

> Układ płaski ma więcej stopni swobody niż zero, więzów za mało. Jak go nazwiesz?

**B — student (TTS v4.0)**

> Mechanizm. Wskaż nazwę.

**C — student+ (tom)**

> s > 0. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 25.c.04 — Za mało swobody

| | |
|---|---|
| Lp. | 25 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ sama równowaga nie wystarczy do wszystkich reakcji; ○ brakuje podpór i wszystko jedzie; ○ równania jest więcej niż trzeba i reakcje są zerowe; ○ układ jest zawsze mechanizmem. Scena: tablica: Za mało swobody |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Potrzebujesz odkształceń albo dodatkowych równań. |

**A — młodzież**

> Więzów jest więcej niż ruchów bryły, s < 0 w prostym bilansie. Co jest prawdą?

**B — student (TTS v4.0)**

> Więzy nadliczbowe. Wskaż skutek.

**C — student+ (tom)**

> Za mało stopni swobody. Wskaż skutek.

_Korekta (A / B / C / interakcja):_

---

### 25.c.05 — Wyznaczalny

| | |
|---|---|
| Lp. | 26 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ statycznie wyznaczalny; ○ niewyznaczalny; ○ mechanizmem; ○ polem wektorowym. Scena: tablica: Wyznaczalny |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Tyle niewiadomych, ile równań, i bez ruchu. |

**A — młodzież**

> Liczba niewiadomych reakcji równa liczbie niezależnych równań równowagi i układ nie jest mechanizmem. Układ jest…

**B — student (TTS v4.0)**

> Statycznie wyznaczalny. Wskaż nazwę.

**C — student+ (tom)**

> s = 0 i geometria więzów poprawna. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 25.c.06 — Jedna bryła płaska

| | |
|---|---|
| Lp. | 27 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ domyka się; ○ ma cztery stopnie swobody; ○ wymaga metody sekcji kratownicy; ○ nie ma FBD. Scena: tablica: Jedna bryła płaska |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy na trzy. |

**A — młodzież**

> Jedna rama sztywna bez przegubu wewnętrznego, trzy reakcje, trzy równania. Bilans…

**B — student (TTS v4.0)**

> 3 = 3. Wskaż ocenę.

**C — student+ (tom)**

> Wyznaczalna, jeśli więzy nie są równoległe w zły sposób. Wskaż ocenę.

_Korekta (A / B / C / interakcja):_

---

### 25.c.07 — Dodatkowa rolka

| | |
|---|---|
| Lp. | 28 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 0; ○ 3; ○ 6. Scena: tablica: Dodatkowa rolka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Cztery niewiadome, trzy równania. |

**A — młodzież**

> Do wyznaczalnej belki dokładamy drugą rolkę pionową. Niewiadomych jest za dużo o…

**B — student (TTS v4.0)**

> Jedna reakcja ponad trzy równania. Wskaż nadwyżkę.

**C — student+ (tom)**

> Jednokrotnie niewyznaczalna. Wskaż nadwyżkę.

_Korekta (A / B / C / interakcja):_

---

### 25.c.08 — Usunięta podpora

| | |
|---|---|
| Lp. | 29 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zostaje jeden; ○ zostaje minus jeden; ○ zostaje sześć reakcji; ○ układ jest zamurowany. Scena: tablica: Usunięta podpora |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub zabiera dwa ruchy, trzeci zostaje. |

**A — młodzież**

> Z belki na dwóch podporach zabierasz rolkę, zostaje sam przegub. Stopni swobody…

**B — student (TTS v4.0)**

> s = 3 − 2 = 1. Wskaż opis.

**C — student+ (tom)**

> Mechanizm obrotu wokół przegubu. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 25.c.09 — Cięcie ramy

| | |
|---|---|
| Lp. | 30 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dopisać równania kawałków; ○ usunąć obciążenie; ○ zamienić ramę w pole skalarne; ○ pominąć reakcje. Scena: tablica: Cięcie ramy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każdy kawałek ma własną równowagę. |

**A — młodzież**

> Rozcinasz ramę w przegubach, żeby…

**B — student (TTS v4.0)**

> Dostać mniejsze FBD. Wskaż cel.

**C — student+ (tom)**

> Na każdym kawałku trzy równania. Wskaż cel.

_Korekta (A / B / C / interakcja):_

---

### 25.c.10 — Moment przegubu

| | |
|---|---|
| Lp. | 31 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie wchodzą; ○ podwajają się; ○ równe są qL; ○ zastępują ciężar. Scena: tablica: Moment przegubu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Biegun na przegubie wyrzuca jego siły. |

**A — młodzież**

> W równaniu momentów względem przegubu siły samego przegubu…

**B — student (TTS v4.0)**

> Ramię zero. Wskaż wkład.

**C — student+ (tom)**

> M_przegubu = 0 i siły w punkcie nie kręcą. Wskaż wkład.

_Korekta (A / B / C / interakcja):_

---

### 25.c.11 — Sztywna geometria

| | |
|---|---|
| Lp. | 32 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ może być mechanizmem mimo zgodnych liczb; ○ zawsze jest wyznaczalny; ○ ma sześć stopni w płaszczyźnie; ○ nie ma równań. Scena: tablica: Sztywna geometria |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Patrz też, czy więzy naprawdę zabierają te ruchy. |

**A — młodzież**

> Trzy rolki pionowe pod belką, wszystkie reakcje pionowe równoległe, obciążenie pionowe. Nawet przy 3 = 3 układ…

**B — student (TTS v4.0)**

> Nie trzyma przesuwu poziomego i bywa chwilowo zmienny w poziomie, a pionowo reakcje mogą być zależne. Wskaż ostrzeżenie.

**C — student+ (tom)**

> Sam bilans liczb nie widzi równoległości. Wskaż ostrzeżenie.

_Korekta (A / B / C / interakcja):_

---

### 25.c.12 — Słownik

| | |
|---|---|
| Lp. | 33 / 33 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ więzy nadliczbowe; ○ brak równań sił; ○ para o zerowym momencie; ○ pole bez rotacji. Scena: tablica: Słownik |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Reakcji więcej, niż równowaga umie rozdzielić. |

**A — młodzież**

> Za dużo stopni swobody to mechanizm. Za mało to…

**B — student (TTS v4.0)**

> Więzy nadliczbowe. Wskaż dokończenie.

**C — student+ (tom)**

> Statyczna niewyznaczalność. Wskaż dokończenie.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 9 — Redukcja sił w 3D

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `26.1.02` | 26.1 Redukcja 3D | Pudełko w przestrzeni | goal | `touch` | dotknij wskazany obiekt (id: origin) | tak | tak |
| `26.1.03` | 26.1 Redukcja 3D | Punkty C i A | goal | `touch-all` | dotknij wszystkie wskazane obiekty (C, A) | tak | tak |
| `26.1.04` | 26.1 Redukcja 3D | Siedem pchań | goal | `touch` | dotknij wskazany obiekt (id: F2zO) | tak | tak |
| `26.1.05` | 26.1 Redukcja 3D | Wypadkowa ta sama | goal | `quiz` | wybierz odpowiedź: ✓ Tak — R nie zależy od bieguna; ○ Nie — w A jest inna suma; ○ Tylko gdy moment jest zerowy; ○ zależy od danych | tak | tak |
| `26.2.01` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie 4 | tak | tak |
| `26.2.02` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 1 — ΣFₓ | goal | `quiz` | wybierz odpowiedź: ✓ P − 3P = −2P; ○ P + 3P = 4P; ○ 2P − P = P; ○ żadna z tych | tak | tak |
| `26.2.03` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 2 — ΣFᵧ | goal | `quiz` | wybierz odpowiedź: ✓ P + 3P = 4P; ○ P − 3P = −2P; ○ 2P + 2P = 4P; ○ żadna z tych | tak | tak |
| `26.2.04` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 3 — ΣF_z | goal | `quiz` | wybierz odpowiedź: ✓ 2P − P + 2P = 3P; ○ 2P + 2P = 4P; ○ 2P − P = P; ○ żadna z tych | tak | tak |
| `26.2.05` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 4 — wektor R | goal | `touch` | dotknij wskazany obiekt (id: R) | tak | tak |
| `26.2.06` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 5 — M_xO | goal | `quiz` | wybierz odpowiedź: ✓ −3P c + 2P a; ○ −P b; ○ 3P b + 3P a; ○ żadna z tych | tak | tak |
| `26.2.07` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 6 — M_yO | goal | `quiz` | wybierz odpowiedź: ✓ −2P b + P b = −P b; ○ −3P c + 2P a; ○ 3P b + 3P a; ○ żadna z tych | tak | tak |
| `26.2.08` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 7 — M_zO | goal | `quiz` | wybierz odpowiedź: ✓ 3P b + 3P a; ○ −P b; ○ P c − P a; ○ żadna z tych | tak | tak |
| `26.2.09` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 8 — wektor od A do O | goal | `touch` | dotknij wskazany obiekt (id: A) | tak | tak |
| `26.2.10` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 9 — M_A ze wzoru | goal | `quiz` | wybierz odpowiedź: ✓ (P c − P a, 2P c + 2P b, P a − P b); ○ (−2P, 4P, 3P); ○ (−3P c + 2P a, −P b, 3P b + 3P a); ○ żadna z tych | tak | tak |
| `26.2.11` | 26.2 Zadanie 4 — redukcja 3D krok po kroku | Krok 10 — R ta sama, M inna | goal | `quiz` | wybierz odpowiedź: ✓ Tak — R stała, moment zależy od punktu; ○ Nie — oba momenty muszą być równe; ○ Nie — R też powinna się zmienić; ○ zależy od danych. Scena: tablica: Wynik | tak | tak |
| `26.c.01` | Ćwiczenia | Suma w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ suma wektorowa trzech sił; ○ iloczyn skalarny; ○ dywergencja; ○ sama składowa x. Scena: tablica: Suma w przestrzeni | tak | tak |
| `26.c.02` | Ćwiczenia | Moment w O | goal | `quiz` | wybierz odpowiedź: ✓ suma momentów sił względem O; ○ suma mas; ○ energia kinetyczna; ○ reakcja rolki. Scena: tablica: Moment w O | tak | tak |
| `26.c.03` | Ćwiczenia | Sześć liczb | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 9. Scena: tablica: Sześć liczb | tak | tak |
| `26.c.04` | Ćwiczenia | Zmiana bieguna | goal | `quiz` | wybierz odpowiedź: ✓ zostaje ta sama; ○ zawsze znika; ○ zamienia się z momentem miejscami; ○ równa się r. Scena: tablica: Zmiana bieguna | tak | tak |
| `26.c.05` | Ćwiczenia | Wzór | goal | `quiz` | wybierz odpowiedź: ✓ M_A = M_O + r × R; ○ M_A = R · r; ○ M_A = R; ○ M_A = 0 zawsze. Scena: tablica: Wzór | tak | tak |
| `26.c.06` | Ćwiczenia | Składowe momentu | goal | `quiz` | wybierz odpowiedź: ✓ (0, 20, 0); ○ (0, 0, −20); ○ (20, 0, 0); ○ (0, 0, 0). Scena: tablica: Składowe momentu | tak | tak |
| `26.c.07` | Ćwiczenia | Przez biegun | goal | `quiz` | wybierz odpowiedź: ✓ jest zerem; ○ równa się sile; ○ równa się masie; ○ podwaja R. Scena: tablica: Przez biegun | tak | tak |
| `26.c.08` | Ćwiczenia | Para w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ parą sił; ○ jedną siłą na osi centralnej; ○ równowagą; ○ podporą kulistą. Scena: tablica: Para w przestrzeni | tak | tak |
| `26.c.09` | Ćwiczenia | Oś | goal | `quiz` | wybierz odpowiedź: ✓ oś centralna; ○ poziomica; ○ pręt zerowy; ○ wersor bez długości. Scena: tablica: Oś | tak | tak |
| `26.c.10` | Ćwiczenia | Jednostki | goal | `quiz` | wybierz odpowiedź: ✓ nie; ○ tak, to ta sama wielkość; ○ tak, po podzieleniu przez g; ○ tak, bo oba są wektorami. Scena: tablica: Jednostki | tak | tak |
| `26.c.11` | Ćwiczenia | Dwie siły | goal | `quiz` | wybierz odpowiedź: ✓ nie zależy od bieguna; ○ zawsze jest zerem; ○ równa się R; ○ znika tylko w O. Scena: tablica: Dwie siły | tak | tak |
| `26.c.12` | Ćwiczenia | Kolejność | goal | `quiz` | wybierz odpowiedź: ✓ wypadkową, potem moment w biegunie; ○ najpierw energię, potem podpory; ○ najpierw rotację pola; ○ samą masę. Scena: tablica: Kolejność | tak | tak |

### Karty kroków (A / B / C)

### 26.1.02 — Pudełko w przestrzeni

| | |
|---|---|
| Lp. | 1 / 27 |
| Sekcja | 26.1 Redukcja 3D |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: origin) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> To pudełko w trzech kierunkach: w bok, w górę i do nas. Kropka O jest w rogu. Dotknij O.

**B — student (TTS v4.0)**

> Bryła w R³. Biegun O jest początkiem układu. Dane: a, b, c, P. Dotknij O.

**C — student+ (tom)**

> Redukcja spatialnego układu sił do bieguna. O jest początkiem bazy {i, j, k}. Dotknij O.

_Korekta (A / B / C / interakcja):_

---

### 26.1.03 — Punkty C i A

| | |
|---|---|
| Lp. | 2 / 27 |
| Sekcja | 26.1 Redukcja 3D |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (C, A) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> C jest na krawędzi w naszą stronę (długość b). A jest na przeciwległym rogu górnej ściany. Dotknij C i A.

**B — student (TTS v4.0)**

> C leży na +x w odległości b. A jest na górnej ścianie, w odległości a wzdłuż y. Dotknij C i A.

**C — student+ (tom)**

> r_C = b i. Punkt A to drugi biegun redukcji. Dotknij C i A.

_Korekta (A / B / C / interakcja):_

---

### 26.1.04 — Siedem pchań

| | |
|---|---|
| Lp. | 3 / 27 |
| Sekcja | 26.1 Redukcja 3D |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: F2zO) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na pudełku siedzi siedem strzałek: 2P przy O w górę, P i 3P w bok, P i 3P w głąb, P w dół przy C, 2P pod A. Dotknij 2P przy O.

**B — student (TTS v4.0)**

> Układ sił: 2P ê_z w O, P ê_y w A, 3P ê_y, 3P (−ê_x) i P ê_x oraz −P ê_z w C, 2P ê_z pod A. Dotknij 2P w O.

**C — student+ (tom)**

> Siedem wektorów ślizgowych na nośnych równoległych do osi. Dotknij 2P w O.

_Korekta (A / B / C / interakcja):_

---

### 26.1.05 — Wypadkowa ta sama

| | |
|---|---|
| Lp. | 4 / 27 |
| Sekcja | 26.1 Redukcja 3D |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — R nie zależy od bieguna; ○ Nie — w A jest inna suma; ○ Tylko gdy moment jest zerowy; ○ zależy od danych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Suma sił nie zależy od punktu redukcji. Zmienia się tylko moment. |

**A — młodzież**

> Suma pchań nie zależy od tego, w którym rogu ją złożysz — O czy A. Czy wypadkowa R jest taka sama w O i w A?

**B — student (TTS v4.0)**

> R = Σ F jest niezmiennikiem redukcji. Czy R w biegunie O równa się R w biegunie A?

**C — student+ (tom)**

> Torsor: R jest swobodne, M zależy od bieguna. Czy R_O = R_A?

_Korekta (A / B / C / interakcja):_

---

### 26.2.01 — Dane

| | |
|---|---|
| Lp. | 5 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie 4 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie 4. Złóż wszystkie pchania w jedną strzałkę R i jedno kręcenie M. Najpierw w O, potem w A. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie 4. Zredukuj układ do wypadkowej R i momentu względem O oraz A. Dane: a, b, c, P. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie 4 (tutorial 3). Torsor (R, M_O) i (R, M_A). Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 26.2.02 — Krok 1 — ΣFₓ

| | |
|---|---|
| Lp. | 6 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ P − 3P = −2P; ○ P + 3P = 4P; ○ 2P − P = P; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wypadkowa.** Fₓ = Σ F · i |
| Po błędzie | W osi x: P (przy C, +x) i 3P (przy C, −x). |

**A — młodzież**

> W naszą stronę: P przy C. Przeciwnie: 3P przy C. Ile zostaje w osi x?

**B — student (TTS v4.0)**

> Krok 1. Wybierz Fₓ = Σ F · i.

**C — student+ (tom)**

> Krok 1. (3.4.1) Fₓ = P − 3P = −2P. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.03 — Krok 2 — ΣFᵧ

| | |
|---|---|
| Lp. | 7 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ P + 3P = 4P; ○ P − 3P = −2P; ○ 2P + 2P = 4P; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wypadkowa.** Fᵧ = Σ F · j |
| Po błędzie | W osi y: P w A i 3P na krawędzi y — obie w +y. |

**A — młodzież**

> W prawo: P przy A i 3P na dalszej krawędzi. Ile w osi y?

**B — student (TTS v4.0)**

> Krok 2. Wybierz Fᵧ.

**C — student+ (tom)**

> Krok 2. (3.4.2) Fᵧ = P + 3P = 4P. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.04 — Krok 3 — ΣF_z

| | |
|---|---|
| Lp. | 8 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2P − P + 2P = 3P; ○ 2P + 2P = 4P; ○ 2P − P = P; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wypadkowa.** F_z = Σ F · k |
| Po błędzie | Dwa 2P w +z i jedno P w −z przy C. |

**A — młodzież**

> W górę: 2P przy O i 2P pod A. W dół: P przy C. Ile w osi z?

**B — student (TTS v4.0)**

> Krok 3. Wybierz F_z.

**C — student+ (tom)**

> Krok 3. (3.4.3) F_z = 2P − P + 2P = 3P. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.05 — Krok 4 — wektor R

| | |
|---|---|
| Lp. | 9 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: R) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wypadkowa.** R = (−2P, 4P, 3P) |
| Po błędzie | — |

**A — młodzież**

> Trzy liczby składają się w jedną zieloną strzałkę: R = (−2P, 4P, 3P). Taka sama w O i w A. Dotknij R.

**B — student (TTS v4.0)**

> Krok 4. R = (−2P, 4P, 3P). Dotknij wypadkowej w O.

**C — student+ (tom)**

> Krok 4. R = −2P i + 4P j + 3P k. Dotknij R.

_Korekta (A / B / C / interakcja):_

---

### 26.2.06 — Krok 5 — M_xO

| | |
|---|---|
| Lp. | 10 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −3P c + 2P a; ○ −P b; ○ 3P b + 3P a; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Moment w O.** M_{xO} = Σ (y F_z − z Fᵧ) |
| Po błędzie | Mx zbiera 3P na ramieniu c i 2P pod A na ramieniu a. |

**A — młodzież**

> Kręcenie wokół osi x w O: 3P na ramieniu c i 2P na ramieniu a. Który zapis?

**B — student (TTS v4.0)**

> Krok 5. Wybierz M_{xO}.

**C — student+ (tom)**

> Krok 5. (3.4.4) M_{xO} = −3P c + 2P a. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.07 — Krok 6 — M_yO

| | |
|---|---|
| Lp. | 11 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −2P b + P b = −P b; ○ −3P c + 2P a; ○ 3P b + 3P a; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Moment w O.** M_{yO} = Σ (z Fₓ − x F_z) |
| Po błędzie | 2P pod A daje −2Pb; P w dół przy C daje +Pb. Zostaje −Pb. |

**A — młodzież**

> Wokół y: 2P pod A na ramieniu b w jedną stronę, P w dół przy C na ramieniu b w drugą. Ile zostaje?

**B — student (TTS v4.0)**

> Krok 6. Wybierz M_{yO}.

**C — student+ (tom)**

> Krok 6. (3.4.5) M_{yO} = −2P b + P b = −P b. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.08 — Krok 7 — M_zO

| | |
|---|---|
| Lp. | 12 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3P b + 3P a; ○ −P b; ○ P c − P a; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Moment w O.** M_{zO} = Σ (x Fᵧ − y Fₓ) |
| Po błędzie | Oba 3P dają dodatni moment wokół z: ramiona b i a. |

**A — młodzież**

> Wokół z: 3P na ramieniu b i 3P na ramieniu a. Który zapis?

**B — student (TTS v4.0)**

> Krok 7. Wybierz M_{zO}.

**C — student+ (tom)**

> Krok 7. (3.4.6) M_{zO} = 3P b + 3P a. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.09 — Krok 8 — wektor od A do O

| | |
|---|---|
| Lp. | 13 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: A) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Zmiana bieguna.** M_A = M_O + r_{A/O} × R |
| Po błędzie | — |

**A — młodzież**

> Żółta kreska to skok z A do O. W układzie ma składowe (−b, −a, −c). Dotknij A — tam zaczepimy nowy moment.

**B — student (TTS v4.0)**

> Krok 8. r_{A/O} = (−b, −a, −c). Dotknij A.

**C — student+ (tom)**

> Krok 8. (3.4.10) r_{A/O} = −b i − a j − c k. M_A = M_O + r_{A/O} × R. Dotknij A.

_Korekta (A / B / C / interakcja):_

---

### 26.2.10 — Krok 9 — M_A ze wzoru

| | |
|---|---|
| Lp. | 14 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (P c − P a, 2P c + 2P b, P a − P b); ○ (−2P, 4P, 3P); ○ (−3P c + 2P a, −P b, 3P b + 3P a); ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Moment w A.** M_A = (Pc−Pa, 2Pc+2Pb, Pa−Pb) |
| Po błędzie | To nie R ani M_O. M_A wychodzi ze wzoru (3.4.13). |

**A — młodzież**

> Po dodaniu M_O i r_{A/O} × R dostajesz nowy wektor kręcenia w A. Który jest M_A?

**B — student (TTS v4.0)**

> Krok 9. Wybierz M_A (3.4.13).

**C — student+ (tom)**

> Krok 9. (3.4.13) M_A = (P c − P a, 2P c + 2P b, P a − P b). Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.2.11 — Krok 10 — R ta sama, M inna

| | |
|---|---|
| Lp. | 15 / 27 |
| Sekcja | 26.2 Zadanie 4 — redukcja 3D krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — R stała, moment zależy od punktu; ○ Nie — oba momenty muszą być równe; ○ Nie — R też powinna się zmienić; ○ zależy od danych. Scena: tablica: Wynik |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Redukcja.** R_A = R_O,   M_A ≠ M_O |
| Po błędzie | Przy zmianie bieguna przesuwasz tylko moment: M_A = M_O + r×R. |

**A — młodzież**

> Zielona R jest taka sama. Czerwone kręcenie w A jest inne niż w O. Czy tak ma być?

**B — student (TTS v4.0)**

> Krok 10. R jest niezmiennikiem, M zależy od bieguna. Wybierz.

**C — student+ (tom)**

> Krok 10. Torsor: R stałe, M_A = M_O + r_{A/O}×R. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 26.c.01 — Suma w przestrzeni

| | |
|---|---|
| Lp. | 16 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ suma wektorowa trzech sił; ○ iloczyn skalarny; ○ dywergencja; ○ sama składowa x. Scena: tablica: Suma w przestrzeni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każda oś osobno. |

**A — młodzież**

> Trzy siły w przestrzeni. Wypadkowa R to…

**B — student (TTS v4.0)**

> ΣF, trzy składowe. Wskaż operację.

**C — student+ (tom)**

> Dodajesz wektory. Wskaż operację.

_Korekta (A / B / C / interakcja):_

---

### 26.c.02 — Moment w O

| | |
|---|---|
| Lp. | 17 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ suma momentów sił względem O; ○ suma mas; ○ energia kinetyczna; ○ reakcja rolki. Scena: tablica: Moment w O |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każda siła dokłada r × F. |

**A — młodzież**

> M_O w redukcji 3D to…

**B — student (TTS v4.0)**

> Σ r × F. Wskaż definicję.

**C — student+ (tom)**

> Trzy składowe momentu. Wskaż definicję.

_Korekta (A / B / C / interakcja):_

---

### 26.c.03 — Sześć liczb

| | |
|---|---|
| Lp. | 18 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 9. Scena: tablica: Sześć liczb |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy pchania i trzy kręcenia. |

**A — młodzież**

> Torsor w przestrzeni ma ile składowych?

**B — student (TTS v4.0)**

> 3 + 3. Wskaż liczbę.

**C — student+ (tom)**

> R i M_O. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 26.c.04 — Zmiana bieguna

| | |
|---|---|
| Lp. | 19 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zostaje ta sama; ○ zawsze znika; ○ zamienia się z momentem miejscami; ○ równa się r. Scena: tablica: Zmiana bieguna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Suma sił nie zna bieguna. |

**A — młodzież**

> Przy zmianie bieguna w 3D wypadkowa R…

**B — student (TTS v4.0)**

> Zostaje. Wskaż los R.

**C — student+ (tom)**

> Niezmiennik. Wskaż los R.

_Korekta (A / B / C / interakcja):_

---

### 26.c.05 — Wzór

| | |
|---|---|
| Lp. | 20 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ M_A = M_O + r × R; ○ M_A = R · r; ○ M_A = R; ○ M_A = 0 zawsze. Scena: tablica: Wzór |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ten sam wzór co na płaszczyźnie, tylko strzałki mają trzy składowe. |

**A — młodzież**

> Który wzór przenosi moment z O do A? Wektor r idzie od A do O.

**B — student (TTS v4.0)**

> M_A = M_O + r × R. Wskaż wzór.

**C — student+ (tom)**

> Iloczyn wektorowy w R³. Wskaż wzór.

_Korekta (A / B / C / interakcja):_

---

### 26.c.06 — Składowe momentu

| | |
|---|---|
| Lp. | 21 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (0, 20, 0); ○ (0, 0, −20); ○ (20, 0, 0); ○ (0, 0, 0). Scena: tablica: Składowe momentu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła w dół na osi x kręci wokół y. |

**A — młodzież**

> Siła (0, 0, −10) zaczepiona w (2, 0, 0), biegun O. Jaki jest moment? r × F = |i    j    k; 2 0 0; 0 0 −10|.

**B — student (TTS v4.0)**

> Wyznacznik. Wskaż wektor.

**C — student+ (tom)**

> i·0 − j(−20) + k·0 = (0, 20, 0). Wskaż M.

_Korekta (A / B / C / interakcja):_

---

### 26.c.07 — Przez biegun

| | |
|---|---|
| Lp. | 22 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ jest zerem; ○ równa się sile; ○ równa się masie; ○ podwaja R. Scena: tablica: Przez biegun |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Brak ramienia względem O. |

**A — młodzież**

> Siła, której linia przechodzi przez O. Jej wkład do M_O…

**B — student (TTS v4.0)**

> Jest zerem. Wskaż wkład.

**C — student+ (tom)**

> r równoległe do F. Wskaż wkład.

_Korekta (A / B / C / interakcja):_

---

### 26.c.08 — Para w przestrzeni

| | |
|---|---|
| Lp. | 23 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ parą sił; ○ jedną siłą na osi centralnej; ○ równowagą; ○ podporą kulistą. Scena: tablica: Para w przestrzeni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zostaje samo kręcenie. |

**A — młodzież**

> R = 0, M ≠ 0. Redukcja jest…

**B — student (TTS v4.0)**

> Parą. Wskaż nazwę.

**C — student+ (tom)**

> Moment swobodny. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 26.c.09 — Oś

| | |
|---|---|
| Lp. | 24 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ oś centralna; ○ poziomica; ○ pręt zerowy; ○ wersor bez długości. Scena: tablica: Oś |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na tej linii redukcja jest najprostsza. |

**A — młodzież**

> Gdy R ≠ 0, szukasz linii, na której moment jest równoległy do R albo znika. To jest…

**B — student (TTS v4.0)**

> Oś centralna. Wskaż nazwę.

**C — student+ (tom)**

> Redukcja do siły i ewentualnie pary wzdłuż siły. Wskaż nazwę linii.

_Korekta (A / B / C / interakcja):_

---

### 26.c.10 — Jednostki

| | |
|---|---|
| Lp. | 25 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie; ○ tak, to ta sama wielkość; ○ tak, po podzieleniu przez g; ○ tak, bo oba są wektorami. Scena: tablica: Jednostki |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw zgodne jednostki w obrębie sił i osobno w obrębie momentów. |

**A — młodzież**

> Składowa momentu w niutonometrach i składowa siły w niutonach. Wolno je dodać do jednej liczby?

**B — student (TTS v4.0)**

> Nie, inny wymiar. Wskaż odpowiedź.

**C — student+ (tom)**

> Torsor trzyma je osobno. Wskaż odpowiedź.

_Korekta (A / B / C / interakcja):_

---

### 26.c.11 — Dwie siły

| | |
|---|---|
| Lp. | 26 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie zależy od bieguna; ○ zawsze jest zerem; ○ równa się R; ○ znika tylko w O. Scena: tablica: Dwie siły |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy zerowej wypadkowej moment jest swobodny. |

**A — młodzież**

> F1 + F2 = 0, różne linie w przestrzeni. M względem dowolnego bieguna…

**B — student (TTS v4.0)**

> Jest ten sam, bo R = 0. Wskaż cechę.

**C — student+ (tom)**

> Para. Wskaż cechę momentu.

_Korekta (A / B / C / interakcja):_

---

### 26.c.12 — Kolejność

| | |
|---|---|
| Lp. | 27 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wypadkową, potem moment w biegunie; ○ najpierw energię, potem podpory; ○ najpierw rotację pola; ○ samą masę. Scena: tablica: Kolejność |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Moment potrzebuje punktu, wypadkowa nie. |

**A — młodzież**

> Najpierw liczysz…

**B — student (TTS v4.0)**

> R, potem M_O. Wskaż kolejność z lekcji redukcji.

**C — student+ (tom)**

> Suma sił, potem suma r × F. Wskaż kolejność.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 10 — Równowaga w 3D

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `27.1.02` | 27.1 Skrzynka 3D | Podpora kulista C | goal | `touch` | dotknij wskazany obiekt (id: C) | tak | tak |
| `27.1.03` | 27.1 Skrzynka 3D | Podpora cylindryczna B | goal | `touch` | dotknij wskazany obiekt (id: B) | tak | tak |
| `27.1.04` | 27.1 Skrzynka 3D | Nitka w A | goal | `touch` | dotknij wskazany obiekt (id: A) | tak | tak |
| `27.1.05` | 27.1 Skrzynka 3D | Ile niewiadomych? | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 9; ○ 7 | tak | tak |
| `27.1.06` | 27.1 Skrzynka 3D | Ile równań w 3D? | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 4; ○ 7 | tak | tak |
| `27.2.01` | 27.2 Zadanie 5 — skrzynka krok po kroku | Dane | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Zadanie 5 | tak | tak |
| `27.2.02` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 1 — FBD w C | goal | `touch-all` | dotknij wszystkie wskazane obiekty (RxC, RyC, RzC) | tak | tak |
| `27.2.03` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 2 — FBD w B | goal | `touch-all` | dotknij wszystkie wskazane obiekty (RxB, RzB) | tak | tak |
| `27.2.04` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 3 — FBD w A | goal | `touch` | dotknij wskazany obiekt (id: RyA) | tak | tak |
| `27.2.05` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 4 — ΣFₓ | goal | `quiz` | wybierz odpowiedź: ✓ RₓC − RₓB + P₁ cos α − P₂ cos β = 0; ○ RₓC + RₓB + P₃ = 0; ○ P₁ + P₂ − RₓC = 0; ○ żadna z tych | tak | tak |
| `27.2.06` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 5 — ΣFᵧ | goal | `quiz` | wybierz odpowiedź: ✓ −RᵧC − RᵧA − P₁ sin α − P₃ cos γ = 0; ○ RᵧA + P₂ = 0; ○ RₓC − P₃ sin γ = 0; ○ żadna z tych | tak | tak |
| `27.2.07` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 6 — ΣF_z | goal | `quiz` | wybierz odpowiedź: ✓ R_zC − R_zB + P₂ sin β + P₃ sin γ = 0; ○ R_zC + RᵧA = 0; ○ P₁ + P₂ + P₃ = 0; ○ żadna z tych | tak | tak |
| `27.2.08` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 7 — ΣMₓ wokół O | goal | `quiz` | wybierz odpowiedź: ✓ 2a R_zC + 4a RᵧA + 4a P₁ sin α + 2a P₃ sin γ − M cos β = 0; ○ RₓC − RₓB = 0; ○ 4a R_zB − a P₂ = 0; ○ żadna z tych | tak | tak |
| `27.2.09` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 8 — metoda wektorowa | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 1; ○ 4 | tak | tak |
| `27.2.10` | 27.2 Zadanie 5 — skrzynka krok po kroku | Krok 9 — układ 6 = 6 | goal | `quiz` | wybierz odpowiedź: ✓ Tak — 6 równań na 6 niewiadomych; ○ Nie — za mało równań; ○ Nie — za dużo, sprzeczność; ○ zależy od danych. Scena: tablica: Zestaw | tak | tak |
| `27.c.01` | Ćwiczenia | Kulista | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 6. Scena: tablica: Kulista | tak | tak |
| `27.c.02` | Ćwiczenia | Cylindryczna | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 3; ○ 1; ○ 6. Scena: tablica: Cylindryczna | tak | tak |
| `27.c.03` | Ćwiczenia | Nić | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 3; ○ 2; ○ 0. Scena: tablica: Nić | tak | tak |
| `27.c.04` | Ćwiczenia | Suma reakcji | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 5; ○ 3; ○ 9. Scena: tablica: Suma reakcji | tak | tak |
| `27.c.05` | Ćwiczenia | Równania | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1. Scena: tablica: Równania | tak | tak |
| `27.c.06` | Ćwiczenia | Bilans | goal | `quiz` | wybierz odpowiedź: ✓ wyznaczalny; ○ mechanizmem o sześciu swobodach; ○ niewyznaczalny o trzy; ○ bez FBD. Scena: tablica: Bilans | tak | tak |
| `27.c.07` | Ćwiczenia | FBD | goal | `quiz` | wybierz odpowiedź: ✓ są zastąpione reakcjami; ○ zostają razem z reakcjami podwójnie; ○ kasują obciążenie; ○ dodają ciężar własny muru jako niewiadomą. Scena: tablica: FBD | tak | tak |
| `27.c.08` | Ćwiczenia | Suma sił | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 1; ○ 2. Scena: tablica: Suma sił | tak | tak |
| `27.c.09` | Ćwiczenia | Suma momentów | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 1; ○ 6; ○ 2. Scena: tablica: Suma momentów | tak | tak |
| `27.c.10` | Ćwiczenia | Biegun | goal | `quiz` | wybierz odpowiedź: ✓ znika z równania momentów; ○ podwaja się; ○ zamienia się w nić; ○ kasuje ΣF. Scena: tablica: Biegun | tak | tak |
| `27.c.11` | Ćwiczenia | Nić i znak | goal | `quiz` | wybierz odpowiedź: ✓ tylko ciągnąć; ○ przenosić moment utwierdzenia; ○ pchać jak pręt sztywny zawsze; ○ mieć trzy składowe niezależne. Scena: tablica: Nić i znak | tak | tak |
| `27.c.12` | Ćwiczenia | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ ma wyznaczalne reakcje; ○ jest mechanizmem; ○ wymaga prawa Hooke’a od razu; ○ nie ma ciężaru. Scena: tablica: Domknięcie | tak | tak |

### Karty kroków (A / B / C)

### 27.1.02 — Podpora kulista C

| | |
|---|---|
| Lp. | 1 / 27 |
| Sekcja | 27.1 Skrzynka 3D |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: C) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na dole w C pudełko stoi na kulce — kulka może pchać w trzy strony: w bok, w głąb i w górę. Dotknij C.

**B — student (TTS v4.0)**

> W C podpora kulista: trzy składowe reakcji (blokuje 3 stopnie swobody). Dotknij C.

**C — student+ (tom)**

> Przegub sferyczny w C ∈ SE(3): RₓC, RᵧC, R_zC. Dotknij C.

_Korekta (A / B / C / interakcja):_

---

### 27.1.03 — Podpora cylindryczna B

| | |
|---|---|
| Lp. | 2 / 27 |
| Sekcja | 27.1 Skrzynka 3D |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: B) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na górze z tyłu w B jest rurka — pcha tylko w dwie strony, nie kręci wokół swojej osi. Dotknij B.

**B — student (TTS v4.0)**

> W B podpora cylindryczna: dwie składowe (blokuje 2 stopnie swobody). Dotknij B.

**C — student+ (tom)**

> Przegub cylindryczny w B: RₓB, R_zB (brak RᵧB). Dotknij B.

_Korekta (A / B / C / interakcja):_

---

### 27.1.04 — Nitka w A

| | |
|---|---|
| Lp. | 3 / 27 |
| Sekcja | 27.1 Skrzynka 3D |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: A) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na górze z przodu nitka do ściany. Nitka ciągnie tylko w jedną stronę. Dotknij A.

**B — student (TTS v4.0)**

> W A nić: jedna składowa RᵧA (blokuje 1 stopień swobody). Dotknij A.

**C — student+ (tom)**

> Więz kinematyczny nici: RᵧA. Dotknij A.

_Korekta (A / B / C / interakcja):_

---

### 27.1.05 — Ile niewiadomych?

| | |
|---|---|
| Lp. | 4 / 27 |
| Sekcja | 27.1 Skrzynka 3D |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 9; ○ 7 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kulista 3, cylindryczna 2, nić 1: sześć. |

**A — młodzież**

> Kulka trzy strzałki, rurka dwie, nitka jedna. Ile strzałek podpór nie znamy?

**B — student (TTS v4.0)**

> Trzy + dwie + jedna składowa więzów. Ile niewiadomych reakcji?

**C — student+ (tom)**

> dim więzów: 3+2+1 = 6. Ile?

_Korekta (A / B / C / interakcja):_

---

### 27.1.06 — Ile równań w 3D?

| | |
|---|---|
| Lp. | 5 / 27 |
| Sekcja | 27.1 Skrzynka 3D |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 4; ○ 7 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W przestrzeni: trzy siły i trzy momenty. |

**A — młodzież**

> Pudełko w przestrzeni: trzy „nic się nie przesuwa” i trzy „nic się nie kręci”. Ile równań równowagi?

**B — student (TTS v4.0)**

> Bryła w R³: ΣF = 0 (3) i ΣM = 0 (3). Ile niezależnych równań?

**C — student+ (tom)**

> SE(3) / równowaga: sześć składowych torsora. Ile?

_Korekta (A / B / C / interakcja):_

---

### 27.2.01 — Dane

| | |
|---|---|
| Lp. | 6 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Zadanie 5 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zadanie 5. Napisz, kiedy pudełko stoi: pchania P₁, P₂, P₃, kręcenie M i nogi. Dane a, b, c, kąty. Czytaj i idź dalej.

**B — student (TTS v4.0)**

> Zadanie 5. Napisz równania równowagi skrzynki. Dane: a, b, c, P₁, P₂, P₃, M, α, β, γ. Idź do kroku 1.

**C — student+ (tom)**

> Zadanie 5 (tutorial 3). FBD, 6 niewiadomych, 6 równań. Przejdź do kroku 1.

_Korekta (A / B / C / interakcja):_

---

### 27.2.02 — Krok 1 — FBD w C

| | |
|---|---|
| Lp. | 7 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (RxC, RyC, RzC) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Zamień kulkę na trzy zielone strzałki: RₓC, RᵧC, R_zC. Dotknij wszystkich trzech.

**B — student (TTS v4.0)**

> Krok 1. Podpora kulista w C: RₓC, RᵧC, R_zC. Dotknij trzech reakcji.

**C — student+ (tom)**

> Krok 1. R_C = (RₓC, −RᵧC, R_zC). Dotknij składowych w C.

_Korekta (A / B / C / interakcja):_

---

### 27.2.03 — Krok 2 — FBD w B

| | |
|---|---|
| Lp. | 8 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (RxB, RzB) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Rurka w B: tylko RₓB i R_zB (w y rurka nie trzyma). Dotknij obu.

**B — student (TTS v4.0)**

> Krok 2. Podpora cylindryczna: RₓB, R_zB. Dotknij obu reakcji w B.

**C — student+ (tom)**

> Krok 2. R_B = (−RₓB, 0, −R_zB). Dotknij RₓB i R_zB.

_Korekta (A / B / C / interakcja):_

---

### 27.2.04 — Krok 3 — FBD w A

| | |
|---|---|
| Lp. | 9 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: RyA) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Nitka ciągnie A wzdłuż y. Dotknij RᵧA.

**B — student (TTS v4.0)**

> Krok 3. Nić: RᵧA. Dotknij RᵧA.

**C — student+ (tom)**

> Krok 3. R_A = (0, −RᵧA, 0). Dotknij RᵧA.

_Korekta (A / B / C / interakcja):_

---

### 27.2.05 — Krok 4 — ΣFₓ

| | |
|---|---|
| Lp. | 10 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ RₓC − RₓB + P₁ cos α − P₂ cos β = 0; ○ RₓC + RₓB + P₃ = 0; ○ P₁ + P₂ − RₓC = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Siły.** Σ Fₓ = 0 |
| Po błędzie | P₃ nie ma składowej x. P₁ daje +cos α, P₂ daje −cos β. |

**A — młodzież**

> W osi x: RₓC, RₓB, pozioma część P₁ (cos α) i pozioma część P₂ (cos β). Który zapis?

**B — student (TTS v4.0)**

> Krok 4. Wybierz ΣFₓ (3.5.1).

**C — student+ (tom)**

> Krok 4. (3.5.1) ΣFₓ = RₓC − RₓB + P₁ cos α − P₂ cos β = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 27.2.06 — Krok 5 — ΣFᵧ

| | |
|---|---|
| Lp. | 11 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −RᵧC − RᵧA − P₁ sin α − P₃ cos γ = 0; ○ RᵧA + P₂ = 0; ○ RₓC − P₃ sin γ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Siły.** Σ Fᵧ = 0 |
| Po błędzie | P₂ leży w płaszczyźnie xz — nie ma składowej y. |

**A — młodzież**

> W osi y: obie reakcje w y, skośna P₁ (sin α) i skośna P₃ (cos γ). Który zapis?

**B — student (TTS v4.0)**

> Krok 5. Wybierz ΣFᵧ (3.5.2).

**C — student+ (tom)**

> Krok 5. (3.5.2) ΣFᵧ = −RᵧC − RᵧA − P₁ sin α − P₃ cos γ = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 27.2.07 — Krok 6 — ΣF_z

| | |
|---|---|
| Lp. | 12 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ R_zC − R_zB + P₂ sin β + P₃ sin γ = 0; ○ R_zC + RᵧA = 0; ○ P₁ + P₂ + P₃ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Siły.** Σ F_z = 0 |
| Po błędzie | P₁ leży w płaszczyźnie xy — nie ma składowej z. |

**A — młodzież**

> W osi z: R_zC, R_zB, pionowa P₂ (sin β) i pionowa P₃ (sin γ). Który zapis?

**B — student (TTS v4.0)**

> Krok 6. Wybierz ΣF_z (3.5.3).

**C — student+ (tom)**

> Krok 6. (3.5.3) ΣF_z = R_zC − R_zB + P₂ sin β + P₃ sin γ = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 27.2.08 — Krok 7 — ΣMₓ wokół O

| | |
|---|---|
| Lp. | 13 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2a R_zC + 4a RᵧA + 4a P₁ sin α + 2a P₃ sin γ − M cos β = 0; ○ RₓC − RₓB = 0; ○ 4a R_zB − a P₂ = 0; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Momenty w O.** Σ Mₓ = 0 |
| Po błędzie | Ramiona od O: C ma y=2a, A ma z=4a. Para M daje −M cos β. |

**A — młodzież**

> Kręcenie wokół x w O: R_zC i RᵧA na ramieniu 2a, P₁ i P₃ na 4a, para M cos β. Który zapis?

**B — student (TTS v4.0)**

> Krok 7. Wybierz ΣMₓ (3.5.4).

**C — student+ (tom)**

> Krok 7. (3.5.4) ΣMₓ = 2a R_zC + 4a RᵧA + 4a P₁ sin α + 2a P₃ sin γ − M cos β = 0. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 27.2.09 — Krok 8 — metoda wektorowa

| | |
|---|---|
| Lp. | 14 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 1; ○ 4 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Postać wektorowa.** Σ F = 0  ∈  R³ |
| Po błędzie | Wektor w R³ ma trzy składowe — to te same (3.5.1)–(3.5.3). |

**A — młodzież**

> Zamiast kręcić pudełkiem w głowie, zapisujesz każdą siłę jako kolumnę i dodajesz. ΣF to suma sześciu wektorów. Ile składowych ma to równanie?

**B — student (TTS v4.0)**

> Krok 8. (3.5.13) ΣF = R_A+R_B+R_C+P₁+P₂+P₃ = 0. Ile składowych?

**C — student+ (tom)**

> Krok 8. Równanie wektorowe w R³. Ile?

_Korekta (A / B / C / interakcja):_

---

### 27.2.10 — Krok 9 — układ 6 = 6

| | |
|---|---|
| Lp. | 15 / 27 |
| Sekcja | 27.2 Zadanie 5 — skrzynka krok po kroku |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Tak — 6 równań na 6 niewiadomych; ○ Nie — za mało równań; ○ Nie — za dużo, sprzeczność; ○ zależy od danych. Scena: tablica: Zestaw |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Wyznaczalność.** 6 niewiadomych = 6 równań |
| Po błędzie | Bryła w 3D: 6 równań. Sześć składowych więzów: układ kwadratowy. |

**A — młodzież**

> Sześć strzałek podpór i sześć równań (trzy siły, trzy kręcenia). Da się policzyć wszystkie?

**B — student (TTS v4.0)**

> Krok 9. 6 niewiadomych i 6 niezależnych równań (3.5.1)–(3.5.6) albo (3.5.13), (3.5.27). Wybierz.

**C — student+ (tom)**

> Krok 9. Układ statycznie wyznaczalny: 6 = 6. Wybierz.

_Korekta (A / B / C / interakcja):_

---

### 27.c.01 — Kulista

| | |
|---|---|
| Lp. | 16 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 6. Scena: tablica: Kulista |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kula trzyma trzy przesunięcia. |

**A — młodzież**

> Podpora kulista skrzynki. Ile składowych reakcji?

**B — student (TTS v4.0)**

> 3. Wskaż liczbę.

**C — student+ (tom)**

> R_x, R_y, R_z. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.02 — Cylindryczna

| | |
|---|---|
| Lp. | 17 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 3; ○ 1; ○ 6. Scena: tablica: Cylindryczna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rurka puszcza jedną oś. |

**A — młodzież**

> Podpora cylindryczna skrzynki. Ile składowych?

**B — student (TTS v4.0)**

> 2. Wskaż liczbę.

**C — student+ (tom)**

> Brak składowej wzdłuż osi. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.03 — Nić

| | |
|---|---|
| Lp. | 18 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 3; ○ 2; ○ 0. Scena: tablica: Nić |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Nić ciągnie wzdłuż siebie. |

**A — młodzież**

> Nić. Ile składowych w modelu z lekcji?

**B — student (TTS v4.0)**

> 1. Wskaż liczbę.

**C — student+ (tom)**

> Jedna niewiadoma wzdłuż nici. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.04 — Suma reakcji

| | |
|---|---|
| Lp. | 19 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 5; ○ 3; ○ 9. Scena: tablica: Suma reakcji |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kulka, rurka i nić. |

**A — młodzież**

> 3 + 2 + 1. Ile niewiadomych reakcji ma skrzynka?

**B — student (TTS v4.0)**

> 6. Wskaż liczbę.

**C — student+ (tom)**

> Zgadza się z sześcioma równaniami. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.05 — Równania

| | |
|---|---|
| Lp. | 20 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1. Scena: tablica: Równania |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy siły i trzy momenty. |

**A — młodzież**

> Ile niezależnych równań równowagi ma bryła w przestrzeni?

**B — student (TTS v4.0)**

> 6. Wskaż liczbę.

**C — student+ (tom)**

> ΣF i ΣM. Wskaż liczbę składowych.

_Korekta (A / B / C / interakcja):_

---

### 27.c.06 — Bilans

| | |
|---|---|
| Lp. | 21 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wyznaczalny; ○ mechanizmem o sześciu swobodach; ○ niewyznaczalny o trzy; ○ bez FBD. Scena: tablica: Bilans |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się policzyć wszystkie reakcje. |

**A — młodzież**

> 6 niewiadomych i 6 równań, więzy niezależne. Układ jest…

**B — student (TTS v4.0)**

> Statycznie wyznaczalny. Wskaż ocenę.

**C — student+ (tom)**

> 6 = 6. Wskaż ocenę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.07 — FBD

| | |
|---|---|
| Lp. | 22 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ są zastąpione reakcjami; ○ zostają razem z reakcjami podwójnie; ○ kasują obciążenie; ○ dodają ciężar własny muru jako niewiadomą. Scena: tablica: FBD |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rysujesz ciało i strzałki na nie. |

**A — młodzież**

> Na wykresie skrzynki mur i ściana…

**B — student (TTS v4.0)**

> Znikają, zostają reakcje. Wskaż praktykę.

**C — student+ (tom)**

> Free body. Wskaż praktykę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.08 — Suma sił

| | |
|---|---|
| Lp. | 23 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 1; ○ 2. Scena: tablica: Suma sił |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Momenty dochodzą osobno. |

**A — młodzież**

> ΣF = 0 w przestrzeni to ile równań skalarnych?

**B — student (TTS v4.0)**

> 3. Wskaż liczbę.

**C — student+ (tom)**

> Trzy osie. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.09 — Suma momentów

| | |
|---|---|
| Lp. | 24 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 1; ○ 6; ○ 2. Scena: tablica: Suma momentów |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Razem z siłami jest sześć. |

**A — młodzież**

> ΣM = 0 dokłada ile równań?

**B — student (TTS v4.0)**

> 3. Wskaż liczbę.

**C — student+ (tom)**

> Trzy osie kręcenia. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 27.c.10 — Biegun

| | |
|---|---|
| Lp. | 25 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ znika z równania momentów; ○ podwaja się; ○ zamienia się w nić; ○ kasuje ΣF. Scena: tablica: Biegun |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dlatego biegun wybierasz na podporze. |

**A — młodzież**

> Momenty liczysz względem jednego punktu. Siła przechodząca przez ten punkt…

**B — student (TTS v4.0)**

> Nie wchodzi do ΣM. Wskaż skutek.

**C — student+ (tom)**

> Ramię zero. Wskaż skutek.

_Korekta (A / B / C / interakcja):_

---

### 27.c.11 — Nić i znak

| | |
|---|---|
| Lp. | 26 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ tylko ciągnąć; ○ przenosić moment utwierdzenia; ○ pchać jak pręt sztywny zawsze; ○ mieć trzy składowe niezależne. Scena: tablica: Nić i znak |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Luźna nić wypada z pracy. |

**A — młodzież**

> Nić może…

**B — student (TTS v4.0)**

> Ciągnąć. Wskaż ograniczenie modelu.

**C — student+ (tom)**

> Reakcja w stronę ściskania nici jest niedopuszczalna. Wskaż ograniczenie.

_Korekta (A / B / C / interakcja):_

---

### 27.c.12 — Domknięcie

| | |
|---|---|
| Lp. | 27 / 27 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ma wyznaczalne reakcje; ○ jest mechanizmem; ○ wymaga prawa Hooke’a od razu; ○ nie ma ciężaru. Scena: tablica: Domknięcie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Sześć na sześć domyka zadanie. |

**A — młodzież**

> Gdy liczba reakcji równa się liczbie równań i geometria więzów jest poprawna, skrzynka…

**B — student (TTS v4.0)**

> Da się rozwiązać z równowagi. Wskaż wniosek.

**C — student+ (tom)**

> Układ wyznaczalny. Wskaż wniosek.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 1 — Siła i dynamika Newtona

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `6.1.01` | Siła i masa | Masa | goal | `touch` | dotknij wskazany obiekt (id: M) | tak | tak |
| `6.2.01` | Siła i masa | Siła jako wektor | goal | `moved-both` | porusz grotami a i b (F). Scena: F: przeciągnij grot (kierunek i długość) | tak | tak |
| `6.2.02` | Siła i masa | Quiz: cechy siły | goal | `snap` | przeciągnij do świecącego pierścienia (F → rev-zone). Scena: F: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) | tak | tak |
| `28.1.01` | I zasada dynamiki | I zasada dynamiki | goal | `touch-all` | dotknij wszystkie wskazane obiekty (Q, v). Scena: F: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `28.1.02` | I zasada dynamiki | Quiz: I zasada | goal | `length` | ustaw \|v\| ≈ 0 (F, tolerancja 0.28). Scena: F: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `28.2.01` | II zasada dynamiki | II zasada dynamiki | goal | `lambda` | ustaw λ ≈ 0.5 (tolerancja 0.12). Scena: suwak λ; F: przeciągnij grot wzdłuż prostej działania (λ); a₂: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `28.2.02` | II zasada dynamiki | Quiz: F = m a | goal | `quiz` | wybierz odpowiedź: ✓ Króci się; ○ Wydłuża się; ○ Znika; ○ Odwraca się. Scena: suwak λ; F: przeciągnij grot wzdłuż prostej działania (λ); a₂: przeciągnij grot wzdłuż prostej działania (λ) | tak | tak |
| `28.3.01` | III zasada dynamiki | III zasada dynamiki | goal | `touch-all` | dotknij wszystkie wskazane obiekty (F12, F21) | tak | tak |
| `28.3.02` | III zasada dynamiki | Quiz: para oddziaływania | goal | `touch-all` | dotknij wszystkie wskazane obiekty (F12, F21) | tak | tak |
| `28.9.00` | Siła i zasady dynamiki | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ siła zmienia pęd, a para akcji i reakcji siedzi na dwóch ciałach; ○ siła jest skalarem; ○ reakcja działa na to samo ciało co akcja i obie się rysuje na jednym FBD; ○ brak siły zatrzymuje każdy ruch | tak | tak |
| `28.c.01` | Ćwiczenia | I zasada | goal | `quiz` | wybierz odpowiedź: ✓ jedzie prosto ze stałą prędkością; ○ od razu staje; ○ zaczyna krążyć; ○ przyspiesza w bok. Scena: tablica: I zasada | tak | tak |
| `28.c.02` | Ćwiczenia | II zasada | goal | `quiz` | wybierz odpowiedź: ✓ 6 N w stronę przyspieszenia; ○ 6 N przeciw przyspieszeniu; ○ 1,5 N; ○ 5 N. Scena: tablica: II zasada | tak | tak |
| `28.c.03` | Ćwiczenia | Jednostka | goal | `quiz` | wybierz odpowiedź: ✓ kg·m/s²; ○ kg·m/s; ○ kg/s; ○ N·m. Scena: tablica: Jednostka | tak | tak |
| `28.c.04` | Ćwiczenia | III zasada | goal | `quiz` | wybierz odpowiedź: ✓ pcha klocek w górę taką samą siłą; ○ pcha klocek w dół; ○ nie odpowiada; ○ kręci klockiem. Scena: tablica: III zasada | tak | tak |
| `28.c.05` | Ćwiczenia | Na kogo | goal | `quiz` | wybierz odpowiedź: ✓ działają na dwa różne ciała; ○ zawsze znoszą się na jednym ciele; ○ są skalarami; ○ mają różne wartości. Scena: tablica: Na kogo | tak | tak |
| `28.c.06` | Ćwiczenia | Masa a siła | goal | `quiz` | wybierz odpowiedź: ✓ liczba m; ○ strzałka F; ○ przyspieszenie narysowane jako liczba bez strzałki; ○ moment. Scena: tablica: Masa a siła | tak | tak |
| `28.c.07` | Ćwiczenia | Przyspieszenie | goal | `quiz` | wybierz odpowiedź: ✓ też się podwaja; ○ zostaje; ○ maleje dwukrotnie; ○ znika. Scena: tablica: Przyspieszenie | tak | tak |
| `28.c.08` | Ćwiczenia | Spoczynek | goal | `quiz` | wybierz odpowiedź: ✓ może dalej spoczywać; ○ musi ruszyć; ○ musi krążyć; ○ masa spada do zera. Scena: tablica: Spoczynek | tak | tak |
| `28.c.09` | Ćwiczenia | Kierunek a | goal | `quiz` | wybierz odpowiedź: ✓ zgodny z wypadkową siłą; ○ zawsze w górę; ○ przeciw wypadkowej; ○ wzdłuż prędkości, nawet gdy siła jest w bok. Scena: tablica: Kierunek a | tak | tak |
| `28.c.10` | Ćwiczenia | Brak siły | goal | `quiz` | wybierz odpowiedź: ✓ pęd; ○ położenie, zawsze; ○ masa; ○ moment siły. Scena: tablica: Brak siły | tak | tak |
| `28.c.11` | Ćwiczenia | Cięższa masa | goal | `quiz` | wybierz odpowiedź: ✓ dwa razy mniejsze; ○ dwa razy większe; ○ takie samo; ○ zerowe. Scena: tablica: Cięższa masa | tak | tak |
| `28.c.12` | Ćwiczenia | Para na jednym FBD | goal | `quiz` | wybierz odpowiedź: ✓ zastępujesz reakcją podpory na ciało; ○ rysujesz dwa razy, żeby się zniosła; ○ pomijasz, bo jest skalarem; ○ zawsze rysujesz moment. Scena: tablica: Para na jednym FBD | tak | tak |

### Karty kroków (A / B / C)

### 6.1.01 — Masa

| | |
|---|---|
| Lp. | 1 / 22 |
| Sekcja | Siła i masa |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: M) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Masa to liczba przy punkcie. Strzałka F jest siłą — jej nie wybieraj. |
| Wzór na tablicy | **Masa.** m — skalar, bez kierunku |
| Po błędzie | To strzałka. Masa jest liczbą przy punkcie, bez kierunku. |

**A — młodzież**

> Obok strzałki stoi punkt z liczbą. Liczba to masa — nie ma kierunku. Proszę dotknąć punktu, nie strzałki.

**B — student (TTS v4.0)**

> Masa jest skalarem. Nie składa się jak siła i nie ma linii działania. Proszę dotknąć punktu M.

**C — student+ (tom)**

> Masa jest skalarem: liczbą z jednostką, bez kierunku i bez linii działania. Proszę dotknąć punktu M, nie strzałki F.

_Korekta (A / B / C / interakcja):_

---

### 6.2.01 — Siła jako wektor

| | |
|---|---|
| Lp. | 2 / 22 |
| Sekcja | Siła i masa |
| Tryb | goal |
| Cel (silnik) | `moved-both` |
| Interakcja | porusz grotami a i b (F). Scena: F: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot. Zmień długość albo kierunek strzałki F. |
| Wzór na tablicy | **Siła.** F = F ê_F |
| Po błędzie | — |

**A — młodzież**

> Nowa strzałka przedstawia siłę. Proszę dotknąć jej i odwrócić grot.

**B — student (TTS v4.0)**

> Siła jest wektorem. Jej wartość wyraża się w niutonach. Dwie siły o jednakowej wartości i przeciwnym zwrocie nie są tą samą siłą. Proszę dotknąć F i zmienić zwrot.

**C — student+ (tom)**

> W bazie kartezjańskiej F = F_x e_x + F_y e_y + F_z e_z. Jednostka siły: N = kg·m·s⁻². Na tym etapie wektor F jest związany z punktem A. Proszę dotknąć F i zmienić kierunek.

_Korekta (A / B / C / interakcja):_

---

### 6.2.02 — Quiz: cechy siły

| | |
|---|---|
| Lp. | 3 / 22 |
| Sekcja | Siła i masa |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (F → rev-zone). Scena: F: przeciągnij grot wzdłuż prostej działania (λ); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Ściągnij grot przez zero — zwrot się odwróci. |
| Wzór na tablicy | **Siła.** F = F ê_F |
| Po błędzie | Przeciwny zwrot to już inna siła. |

**A — młodzież**

> Proszę odwrócić grot. Czy otrzymana siła jest tożsama z poprzednią?

**B — student (TTS v4.0)**

> Które trzy cechy przysługują sile jako wektorowi?

**C — student+ (tom)**

> Proszę zapisać F w bazie ortonormalnej i podać jednostkę niutona: N = kg·m·s⁻².

_Korekta (A / B / C / interakcja):_

---

### 28.1.01 — I zasada dynamiki

| | |
|---|---|
| Lp. | 4 / 22 |
| Sekcja | I zasada dynamiki |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (Q, v). Scena: F: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Dotknij Q i v. Grot F możesz zsunąć do zera — kropka bez grota. |
| Wzór na tablicy | **I prawo.** F = 0  ⇒  v = const |
| Po błędzie | — |

**A — młodzież**

> Gdy strzałki siły nie ma, punkt porusza się ruchem jednostajnym wzdłuż prostej. Dodanie siły zmienia ten ruch. Proszę dotknąć punktu i wektora prędkości, następnie usunąć siłę.

**B — student (TTS v4.0)**

> Jeżeli siła wypadkowa jest wektorem zerowym, punkt materialny spoczywa albo porusza się ruchem jednostajnym prostoliniowym. Siła nie podtrzymuje ruchu; zmienia pęd. Proszę ustawić F = 0, potem F ≠ 0.

**C — student+ (tom)**

> Pierwsza zasada dynamiki wyróżnia układ inercjalny: układ, w którym dp/dt = 0 przy F = 0. W układzie nieinercjalnym występują siły bezwładności.

_Korekta (A / B / C / interakcja):_

---

### 28.1.02 — Quiz: I zasada

| | |
|---|---|
| Lp. | 5 / 22 |
| Sekcja | I zasada dynamiki |
| Tryb | goal |
| Cel (silnik) | `length` |
| Interakcja | ustaw \|v\| ≈ 0 (F, tolerancja 0.28). Scena: F: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Zsuń grot F do zera — zostanie kropka bez strzałki. |
| Wzór na tablicy | **I prawo.** F = 0  ⇒  v = const |
| Po błędzie | Bez siły ruch nie ginie — zostaje spoczynek albo jednostajny prostoliniowy. |

**A — młodzież**

> Proszę usunąć siłę. Czy punkt zatrzymuje się natychmiast?

**B — student (TTS v4.0)**

> Gdy F = 0, punkt materialny:

**C — student+ (tom)**

> Dlaczego pierwsza zasada nie jest zbędna wobec równania F = dp/dt? Wyznacza klasę układów inercjalnych.

_Korekta (A / B / C / interakcja):_

---

### 28.2.01 — II zasada dynamiki

| | |
|---|---|
| Lp. | 6 / 22 |
| Sekcja | II zasada dynamiki |
| Tryb | goal |
| Cel (silnik) | `lambda` |
| Interakcja | ustaw λ ≈ 0.5 (tolerancja 0.12). Scena: suwak λ; F: przeciągnij grot wzdłuż prostej działania (λ); a₂: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Suwak λ skraca a₂: większa masa, mniejsze przyspieszenie. |
| Wzór na tablicy | **II prawo.** F = m a |
| Po błędzie | — |

**A — młodzież**

> Jedna siła, dwa punkty. Przy większej masie wektor przyspieszenia jest krótszy. Proszę powiększyć drugą masę.

**B — student (TTS v4.0)**

> Przy masie stałej obowiązuje F = m a. Większa masa daje mniejsze przyspieszenie. Wektor przyspieszenia jest równoległy do siły. Proszę zmienić m₂ oraz |F|.

**C — student+ (tom)**

> Równanie F = m a obowiązuje przy m stałym. Postać ogólna: F = dp/dt. Równoległość F i a wynika stąd, że masa jest skalarem.

_Korekta (A / B / C / interakcja):_

---

### 28.2.02 — Quiz: F = m a

| | |
|---|---|
| Lp. | 7 / 22 |
| Sekcja | II zasada dynamiki |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Króci się; ○ Wydłuża się; ○ Znika; ○ Odwraca się. Scena: suwak λ; F: przeciągnij grot wzdłuż prostej działania (λ); a₂: przeciągnij grot wzdłuż prostej działania (λ) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **II prawo.** F = m a |
| Po błędzie | a = F/m = 20/4 = 5 m/s². Większa masa skraca a. |

**A — młodzież**

> Proszę powiększyć drugą masę. Co dzieje się z wektorem przyspieszenia?

**B — student (TTS v4.0)**

> Dane: F = 20 N, m = 4 kg. Przyspieszenie wynosi:

**C — student+ (tom)**

> Proszę zapisać F = dp/dt. Redukcja do postaci m a następuje, gdy dm/dt = 0.

_Korekta (A / B / C / interakcja):_

---

### 28.3.01 — III zasada dynamiki

| | |
|---|---|
| Lp. | 8 / 22 |
| Sekcja | III zasada dynamiki |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (F12, F21) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Para: obie strzałki. Jednej zostawić nie wolno. |
| Wzór na tablicy | **III prawo.** F₁₂ = −F₂₁ |
| Po błędzie | Została jedna strzałka — to nie para. |

**A — młodzież**

> Druga strzałka ma tę samą długość i zwrot przeciwny. Lżejszy punkt doznaje większego przyspieszenia. Proszę dotknąć obu sił.

**B — student (TTS v4.0)**

> Siły wzajemnego oddziaływania spełniają F₁₂ = −F₂₁ i są przyłożone do dwóch różnych ciał. Równość sił nie pociąga równości przyspieszeń. Proszę dotknąć obu sił, następnie zmienić masę.

**C — student+ (tom)**

> Warunek F₁₂ = −F₂₁ jest równoważny zachowaniu pędu układu izolowanego: d(p₁ + p₂)/dt = 0. Oddziaływanie jest równoczesne i skierowane wzdłuż wspólnej prostej.

_Korekta (A / B / C / interakcja):_

---

### 28.3.02 — Quiz: para oddziaływania

| | |
|---|---|
| Lp. | 9 / 22 |
| Sekcja | III zasada dynamiki |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (F12, F21) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **III prawo.** F₁₂ = −F₂₁ |
| Po błędzie | Para: równe, przeciwne, na dwóch ciałach — nie na tym samym. |

**A — młodzież**

> Czy dopuszczalne jest pozostawienie tylko jednej ze strzałek?

**B — student (TTS v4.0)**

> W parze oddziaływania siły są:

**C — student+ (tom)**

> Przy F₁₂ + F₂₁ = 0 pochodna pędu układu d(p₁ + p₂)/dt wynosi:

_Korekta (A / B / C / interakcja):_

---

### 28.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 10 / 22 |
| Sekcja | Siła i zasady dynamiki |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ siła zmienia pęd, a para akcji i reakcji siedzi na dwóch ciałach; ○ siła jest skalarem; ○ reakcja działa na to samo ciało co akcja i obie się rysuje na jednym FBD; ○ brak siły zatrzymuje każdy ruch |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy zasady dotyczą punktu i pary ciał. |

**A — młodzież**

> Siła jest strzałką. Gdy wypadkowa znika, ruch jednostajny zostaje. Gdy nie znika, pęd się zmienia. Które zdanie to zbiera?

**B — student (TTS v4.0)**

> Wskaż podsumowanie trzech zasad dla punktu.

**C — student+ (tom)**

> F = dp/dt, akcja i reakcja na dwóch ciałach. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 28.c.01 — I zasada

| | |
|---|---|
| Lp. | 11 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ jedzie prosto ze stałą prędkością; ○ od razu staje; ○ zaczyna krążyć; ○ przyspiesza w bok. Scena: tablica: I zasada |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła zmienia ruch. Jej brak go nie zatrzymuje. |

**A — młodzież**

> Wypadkowa sił na punkt jest zerem i punkt już jedzie prosto ze stałą prędkością. Co robi dalej, dopóki siła nie wróci?

**B — student (TTS v4.0)**

> I zasada dynamiki. Wskaż ruch.

**C — student+ (tom)**

> Układ inercjalny, F = 0 ⇒ v = const. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 28.c.02 — II zasada

| | |
|---|---|
| Lp. | 12 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6 N w stronę przyspieszenia; ○ 6 N przeciw przyspieszeniu; ○ 1,5 N; ○ 5 N. Scena: tablica: II zasada |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła i przyspieszenie mają wspólny zwrot. |

**A — młodzież**

> Masa 2 kg, przyspieszenie 3 m/s² w stronę strzałki. Jaka jest siła wypadkowa?

**B — student (TTS v4.0)**

> Oblicz F = ma.

**C — student+ (tom)**

> 2 · 3 = 6 N, zwrot zgodny z a. Wskaż siłę.

_Korekta (A / B / C / interakcja):_

---

### 28.c.03 — Jednostka

| | |
|---|---|
| Lp. | 13 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ kg·m/s²; ○ kg·m/s; ○ kg/s; ○ N·m. Scena: tablica: Jednostka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Z II zasady: masa razy przyspieszenie. |

**A — młodzież**

> Która jednostka jest niutonem?

**B — student (TTS v4.0)**

> Wskaż N.

**C — student+ (tom)**

> N = kg·m/s². Wskaż zapis.

_Korekta (A / B / C / interakcja):_

---

### 28.c.04 — III zasada

| | |
|---|---|
| Lp. | 14 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pcha klocek w górę taką samą siłą; ○ pcha klocek w dół; ○ nie odpowiada; ○ kręci klockiem. Scena: tablica: III zasada |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Para działa na dwa różne ciała. |

**A — młodzież**

> Klocek pcha stół w dół siłą ciężaru. Co robi stół?

**B — student (TTS v4.0)**

> III zasada. Wskaż reakcję.

**C — student+ (tom)**

> Akcja i reakcja: ta sama wartość, przeciwny zwrot, wspólna nośna. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 28.c.05 — Na kogo

| | |
|---|---|
| Lp. | 15 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ działają na dwa różne ciała; ○ zawsze znoszą się na jednym ciele; ○ są skalarami; ○ mają różne wartości. Scena: tablica: Na kogo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każda siła pary siedzi na innym ciele. |

**A — młodzież**

> Siły akcji i reakcji…

**B — student (TTS v4.0)**

> Wskaż, na jakie ciała działają.

**C — student+ (tom)**

> Nie wolno ich składać na jednym FBD jako pary znoszącej się, jeśli jedna jest zewnętrzna a druga ucięta. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 28.c.06 — Masa a siła

| | |
|---|---|
| Lp. | 16 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ liczba m; ○ strzałka F; ○ przyspieszenie narysowane jako liczba bez strzałki; ○ moment. Scena: tablica: Masa a siła |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Masa nie ma zwrotu. |

**A — młodzież**

> Na scenie liczba m i strzałka F. Który obiekt wchodzi do F = ma jako masa?

**B — student (TTS v4.0)**

> Wskaż skalar m.

**C — student+ (tom)**

> m jest dodatnim skalarem. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 28.c.07 — Przyspieszenie

| | |
|---|---|
| Lp. | 17 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ też się podwaja; ○ zostaje; ○ maleje dwukrotnie; ○ znika. Scena: tablica: Przyspieszenie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | a jest proporcjonalne do F. |

**A — młodzież**

> Siła wypadkowa podwaja się, masa ta sama. Co dzieje się z przyspieszeniem?

**B — student (TTS v4.0)**

> a = F/m. Wskaż zmianę |a|.

**C — student+ (tom)**

> Przy stałym m przyspieszenie skaluje się z F. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 28.c.08 — Spoczynek

| | |
|---|---|
| Lp. | 18 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ może dalej spoczywać; ○ musi ruszyć; ○ musi krążyć; ○ masa spada do zera. Scena: tablica: Spoczynek |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Spoczynek jest ruchem z prędkością zero. |

**A — młodzież**

> Punkt spoczywa i wypadkowa jest zerem. Co mówi I zasada?

**B — student (TTS v4.0)**

> F = 0 dopuszcza spoczynek. Wskaż zdanie.

**C — student+ (tom)**

> v = 0 jest szczególnym ruchem jednostajnym. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 28.c.09 — Kierunek a

| | |
|---|---|
| Lp. | 19 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zgodny z wypadkową siłą; ○ zawsze w górę; ○ przeciw wypadkowej; ○ wzdłuż prędkości, nawet gdy siła jest w bok. Scena: tablica: Kierunek a |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Strzałka a i strzałka F_wyp pokrywają się zwrotem. |

**A — młodzież**

> Zwrot przyspieszenia punktu jest…

**B — student (TTS v4.0)**

> a ∥ F_wyp. Wskaż zwrot.

**C — student+ (tom)**

> II zasada wiąże wektor a z wektorem F. Wskaż zwrot.

_Korekta (A / B / C / interakcja):_

---

### 28.c.10 — Brak siły

| | |
|---|---|
| Lp. | 20 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pęd; ○ położenie, zawsze; ○ masa; ○ moment siły. Scena: tablica: Brak siły |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy zerowej sile pęd się nie zmienia. |

**A — młodzież**

> F = 0. Co jest stałe?

**B — student (TTS v4.0)**

> I zasada: pęd punktu. Wskaż wielkość.

**C — student+ (tom)**

> dp/dt = 0. Wskaż wielkość.

_Korekta (A / B / C / interakcja):_

---

### 28.c.11 — Cięższa masa

| | |
|---|---|
| Lp. | 21 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dwa razy mniejsze; ○ dwa razy większe; ○ takie samo; ○ zerowe. Scena: tablica: Cięższa masa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Większa masa słabiej przyspiesza. |

**A — młodzież**

> Ta sama siła, dwa razy większa masa. Jakie jest przyspieszenie?

**B — student (TTS v4.0)**

> |a| = |F|/m. Wskaż zmianę.

**C — student+ (tom)**

> m → 2m zmniejsza |a| dwukrotnie. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 28.c.12 — Para na jednym FBD

| | |
|---|---|
| Lp. | 22 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zastępujesz reakcją podpory na ciało; ○ rysujesz dwa razy, żeby się zniosła; ○ pomijasz, bo jest skalarem; ○ zawsze rysujesz moment. Scena: tablica: Para na jednym FBD |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na ciele zostaje to, co podpora robi ciału. |

**A — młodzież**

> Rysujesz jedno ciało. Siłę, którą ono pcha podporę, na tym rysunku…

**B — student (TTS v4.0)**

> Na FBD ciała zostaje reakcja podpory, nie akcja ciała. Wskaż zdanie.

**C — student+ (tom)**

> III zasada rozdziela parę na dwa FBD. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 6 — Skalar, wektor, tensor

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `6.0.01` | Skalar, wektor, tensor | Skalar | goal | `touch` | dotknij wskazany obiekt (id: S) | tak | tak |
| `6.0.02` | Skalar, wektor, tensor | Wektor | goal | `touch` | dotknij wskazany obiekt (id: V) | tak | tak |
| `6.0.03` | Skalar, wektor, tensor | Rząd dwa | goal | `touch-any` | wybierz właściwy punkt (id: T \| Tn \| Ts \| txz \| sy \| tyx \| tyz \| sz \| tzx \| tzy) | tak | tak |
| `6.0.04` | Skalar, wektor, tensor | Quiz: wektor | goal | `touch` | dotknij wskazany obiekt (id: V). Scena: macierz 3×3 na żywo | tak | tak |
| `6.0.05` | Skalar, wektor, tensor | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ skalar, wektor, tensor; ○ tensor, skalar, wektor; ○ wektor, skalar, tensor; ○ wszystko jest liczbą bez zwrotu | tak | tak |
| `6.c.01` | Ćwiczenia | Skalar | goal | `quiz` | wybierz odpowiedź: ✓ liczba bez zwrotu; ○ strzałka; ○ tabelka 3×3; ○ linia działania. Scena: bez odczytów na żywo; tablica: Skalar | tak | tak |
| `6.c.02` | Ćwiczenia | Wektor | goal | `quiz` | wybierz odpowiedź: ✓ strzałka; ○ sama liczba; ○ sześcian naprężeń; ○ układ osi. Scena: bez odczytów na żywo; tablica: Wektor | tak | tak |
| `6.c.03` | Ćwiczenia | Rząd | goal | `quiz` | wybierz odpowiedź: ✓ rząd drugi; ○ rząd zerowy; ○ rząd pierwszy; ○ czysty skalar. Scena: bez odczytów na żywo; tablica: Rząd | tak | tak |
| `6.c.04` | Ćwiczenia | Masa a siła | goal | `quiz` | wybierz odpowiedź: ✓ liczba 5 kg; ○ strzałka F; ○ linia działania; ○ wypadkowa. Scena: bez odczytów na żywo; tablica: Masa a siła | tak | tak |
| `6.c.05` | Ćwiczenia | Linia a rząd | goal | `quiz` | wybierz odpowiedź: ✓ tensor rzędu drugiego; ○ wektor; ○ skalar; ○ para sił. Scena: bez odczytów na żywo; tablica: Linia a rząd | tak | tak |
| `6.c.06` | Ćwiczenia | Siła nie jest sześcianem | goal | `quiz` | wybierz odpowiedź: ✓ siła jest rzędu pierwszego; ○ siła ma dziewięć składowych; ○ siła nie ma zwrotu; ○ siła jest masą. Scena: bez odczytów na żywo; tablica: Siła nie jest sześcianem | tak | tak |
| `6.c.07` | Ćwiczenia | Jednostka masy | goal | `quiz` | wybierz odpowiedź: ✓ kg; ○ N; ○ N·m; ○ Pa. Scena: bez odczytów na żywo; tablica: Jednostka masy | tak | tak |
| `6.c.08` | Ćwiczenia | Składowe wektora | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 1; ○ 6; ○ 9. Scena: bez odczytów na żywo; tablica: Składowe wektora | tak | tak |
| `6.c.09` | Ćwiczenia | Składowe tensora | goal | `quiz` | wybierz odpowiedź: ✓ 9; ○ 3; ○ 1; ○ 2. Scena: bez odczytów na żywo; tablica: Składowe tensora | tak | tak |
| `6.c.10` | Ćwiczenia | Temperatura | goal | `quiz` | wybierz odpowiedź: ✓ skalar; ○ wektor; ○ tensor rzędu drugiego; ○ moment siły. Scena: bez odczytów na żywo; tablica: Temperatura | tak | tak |
| `6.c.11` | Ćwiczenia | Moment a siła | goal | `quiz` | wybierz odpowiedź: ✓ wektor; ○ skalar; ○ tensor 3×3; ○ masa. Scena: równoległobok; bez odczytów na żywo; tablica: Moment a siła | tak | tak |
| `6.c.12` | Ćwiczenia | Para pojęć | goal | `quiz` | wybierz odpowiedź: ✓ skalar, wektor, tensor; ○ tensor, wektor, skalar; ○ wektor, skalar, tensor; ○ skalar, tensor, wektor. Scena: bez odczytów na żywo; tablica: Para pojęć | tak | tak |

### Karty kroków (A / B / C)

### 6.0.01 — Skalar

| | |
|---|---|
| Lp. | 1 / 17 |
| Sekcja | Skalar, wektor, tensor |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: S) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Punkt S z etykietą 5 kg — skalar, bez kierunku. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Na scenie widać skalar: punkt z liczbą 5 kg. Liczba mówi, ile czegoś jest, i nie wskazuje strony świata. Proszę dotknąć skalara.

**B — student (TTS v4.0)**

> Skalar jest wielkością określoną przez wartość oraz jednostkę, gdy ją podano. Masie 5 kg nie przypisuje się kierunku ani zwrotu. Ciężar tej samej masy byłby już wektorem. Proszę dotknąć punktu S.

**C — student+ (tom)**

> Skalar jest tensorem rzędu zerowego: zero wskaźników, wartość nie zależy od orientacji bazy. Składowa wektora tej własności nie ma, więc nie jest skalarem. Proszę dotknąć punktu S.

_Korekta (A / B / C / interakcja):_

---

### 6.0.02 — Wektor

| | |
|---|---|
| Lp. | 2 / 17 |
| Sekcja | Skalar, wektor, tensor |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: V) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Strzałka V. Sześcian jest jeszcze tylko tłem. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Obok punktu pojawił się wektor. Wygląda jak strzała: ma długość, stronę i grot. Sama liczba 5 kg tego nie ma. Proszę dotknąć wektor.

**B — student (TTS v4.0)**

> Wektor charakteryzują wartość, kierunek oraz zwrot. Wartość odczytuje się z długości odcinka skierowanego, zwrot — z położenia grota. Trzy składowe w układzie XYZ opisują tę samą strzałę. Proszę dotknąć wektora V.

**C — student+ (tom)**

> Wektor jest tensorem rzędu pierwszego. W bazie ortonormalnej ma trzy składowe i jeden wskaźnik. Przy obrocie bazy składowe się mieszają, strzała w przestrzeni zostaje. Proszę dotknąć wektora V.

_Korekta (A / B / C / interakcja):_

---

### 6.0.03 — Rząd dwa

| | |
|---|---|
| Lp. | 3 / 17 |
| Sekcja | Skalar, wektor, tensor |
| Tryb | goal |
| Cel (silnik) | `touch-any` |
| Interakcja | wybierz właściwy punkt (id: T \| Tn \| Ts \| txz \| sy \| tyx \| tyz \| sz \| tzx \| tzy) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Bryła poglądowa: 1 σ i 2 τ na każdej widocznej ścianie. Dotknij ściany albo strzałki. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Sześcian nie jest kolejną strzałą. Na ściance widać jedną kreskę prostopadłą i dwie leżące na ściance. To tabelka naprężenia. Proszę dotknąć ściany sześcianu.

**B — student (TTS v4.0)**

> Sześcian służy wyłącznie za ilustrację. Przedstawia wielkość, której składowe zależą od kierunku ścianki: składowe normalne σ są prostopadłe do ściany, styczne τ leżą w jej płaszczyźnie. Siła takiej struktury nie posiada — siła to jedna strzała. Proszę dotknąć ściany.

**C — student+ (tom)**

> Sześcian ilustruje tensor rzędu drugiego, na przykład tensor naprężeń Cauchy’ego. Ma on dziewięć składowych; przy symetrii σ_ij = σ_ji niezależnych pozostaje sześć. Siła jest tensorem rzędu pierwszego i nie niesie pary wskaźników. Proszę dotknąć ściany. Ponowne dotknięcie odsłania macierz składowych.

_Korekta (A / B / C / interakcja):_

---

### 6.0.04 — Quiz: wektor

| | |
|---|---|
| Lp. | 4 / 17 |
| Sekcja | Skalar, wektor, tensor |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: V). Scena: macierz 3×3 na żywo |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wektor to strzałka. Punkt z liczbą jest skalarem, sześcian — ilustracją rzędu dwa. |

**A — młodzież**

> Który z trzech przedmiotów przedstawia wektor? Punkt z liczbą nie ma grotu, sześcian ma ścianki. Zostaje strzała. Proszę dotknąć wektora.

**B — student (TTS v4.0)**

> Który z podanych obiektów przedstawia wektor? Masa jest skalarem, sześcian naprężeń tensorem rzędu drugiego. Wektor to odcinek skierowany V. Proszę go dotknąć.

**C — student+ (tom)**

> Siły nie przedstawia się sześcianem naprężeń, ponieważ siła ma jeden wskaźnik i jeden grot, a sześcian koduje wielkość o dwóch wskaźnikach. Proszę dotknąć wektora V.

_Korekta (A / B / C / interakcja):_

---

### 6.0.05 — Domknięcie

| | |
|---|---|
| Lp. | 5 / 17 |
| Sekcja | Skalar, wektor, tensor |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ skalar, wektor, tensor; ○ tensor, skalar, wektor; ○ wektor, skalar, tensor; ○ wszystko jest liczbą bez zwrotu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw liczba, potem strzałka, potem tabelka. |

**A — młodzież**

> Liczba, strzałka, tabelka na ściankach. Która kolejność jest właściwa? Od rzeczy bez kierunku do rzeczy, która pyta o dwie strony.

**B — student (TTS v4.0)**

> Wskaż kolejność według rzędu: zero, jeden, dwa wskaźniki.

**C — student+ (tom)**

> Rząd 0, 1 i 2. Skalar, wektor, tensor. Wskaż kolejność.

_Korekta (A / B / C / interakcja):_

---

### 6.c.01 — Skalar

| | |
|---|---|
| Lp. | 6 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ liczba bez zwrotu; ○ strzałka; ○ tabelka 3×3; ○ linia działania. Scena: bez odczytów na żywo; tablica: Skalar |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Masa nie wskazuje kierunku. |

**A — młodzież**

> Masa 5 kg. Czym jest ta wielkość?

**B — student (TTS v4.0)**

> Masa jest skalarem. Wskaż opis.

**C — student+ (tom)**

> Skalar to liczba z jednostką, bez zwrotu. Wskaż opis masy.

_Korekta (A / B / C / interakcja):_

---

### 6.c.02 — Wektor

| | |
|---|---|
| Lp. | 7 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ strzałka; ○ sama liczba; ○ sześcian naprężeń; ○ układ osi. Scena: bez odczytów na żywo; tablica: Wektor |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła wskazuje, w którą stronę pcha. |

**A — młodzież**

> Siła ma wartość, kierunek i zwrot. Czym ją rysujesz?

**B — student (TTS v4.0)**

> Siła jest wektorem. Wskaż rysunek.

**C — student+ (tom)**

> Wektor zaczepiony: punkt przyłożenia i strzałka. Wskaż rysunek.

_Korekta (A / B / C / interakcja):_

---

### 6.c.03 — Rząd

| | |
|---|---|
| Lp. | 8 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rząd drugi; ○ rząd zerowy; ○ rząd pierwszy; ○ czysty skalar. Scena: bez odczytów na żywo; tablica: Rząd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa wskaźniki: ścianka i kierunek składowej. |

**A — młodzież**

> Naprężenie na ściance ma składową normalną i dwie styczne. Jakiego rzędu jest ta wielkość w punkcie?

**B — student (TTS v4.0)**

> Tensor naprężenia jest rzędu drugiego. Wskaż opis.

**C — student+ (tom)**

> σ_ij ma dwa wskaźniki. Wskaż rząd.

_Korekta (A / B / C / interakcja):_

---

### 6.c.04 — Masa a siła

| | |
|---|---|
| Lp. | 9 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ liczba 5 kg; ○ strzałka F; ○ linia działania; ○ wypadkowa. Scena: bez odczytów na żywo; tablica: Masa a siła |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Szukaj liczby, nie grota. |

**A — młodzież**

> Na scenie jest liczba 5 kg i strzałka F. Który obiekt jest masą?

**B — student (TTS v4.0)**

> Wskaż skalar wśród pary masa i siła.

**C — student+ (tom)**

> Masa nie ma zwrotu. Wskaż ją.

_Korekta (A / B / C / interakcja):_

---

### 6.c.05 — Linia a rząd

| | |
|---|---|
| Lp. | 10 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ tensor rzędu drugiego; ○ wektor; ○ skalar; ○ para sił. Scena: bez odczytów na żywo; tablica: Linia a rząd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dziewięć liczb nie składa się w jedną strzałkę. |

**A — młodzież**

> Sześcian z dziewięcioma składowymi na ściankach. Czego to obraz?

**B — student (TTS v4.0)**

> Ilustracja tensora rzędu drugiego. Wskaż nazwę.

**C — student+ (tom)**

> Macierz 3×3 składowych naprężenia. Wskaż obiekt.

_Korekta (A / B / C / interakcja):_

---

### 6.c.06 — Siła nie jest sześcianem

| | |
|---|---|
| Lp. | 11 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ siła jest rzędu pierwszego; ○ siła ma dziewięć składowych; ○ siła nie ma zwrotu; ○ siła jest masą. Scena: bez odczytów na żywo; tablica: Siła nie jest sześcianem |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna strzałka ma trzy składowe, nie dziewięć. |

**A — młodzież**

> Dlaczego samej siły nie rysujesz sześcianem naprężeń?

**B — student (TTS v4.0)**

> Siła jest wektorem, naprężenie tensorem. Wskaż zdanie.

**C — student+ (tom)**

> F_i ma jeden wskaźnik. Wskaż poprawne zdanie.

_Korekta (A / B / C / interakcja):_

---

### 6.c.07 — Jednostka masy

| | |
|---|---|
| Lp. | 12 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ kg; ○ N; ○ N·m; ○ Pa. Scena: bez odczytów na żywo; tablica: Jednostka masy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Niuton jest jednostką siły. |

**A — młodzież**

> Która jednostka pasuje do masy?

**B — student (TTS v4.0)**

> Wskaż jednostkę SI masy.

**C — student+ (tom)**

> Masa, nie siła. Wskaż jednostkę.

_Korekta (A / B / C / interakcja):_

---

### 6.c.08 — Składowe wektora

| | |
|---|---|
| Lp. | 13 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 1; ○ 6; ○ 9. Scena: bez odczytów na żywo; tablica: Składowe wektora |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy osie, trzy liczby. |

**A — młodzież**

> Ile niezależnych składowych ma wektor w przestrzeni?

**B — student (TTS v4.0)**

> dim R³ = 3. Wskaż liczbę składowych.

**C — student+ (tom)**

> Wektor rzędu pierwszego w R³. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 6.c.09 — Składowe tensora

| | |
|---|---|
| Lp. | 14 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 9; ○ 3; ○ 1; ○ 2. Scena: bez odczytów na żywo; tablica: Składowe tensora |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy ścianki razy trzy kierunki. |

**A — młodzież**

> Ile składowych ma tensor rzędu drugiego w przestrzeni, zanim użyjesz symetrii?

**B — student (TTS v4.0)**

> Macierz 3×3. Wskaż liczbę pól.

**C — student+ (tom)**

> 9 składowych, symetria naprężenia ścina je do 6. Wskaż pełną liczbę przed symetrią.

_Korekta (A / B / C / interakcja):_

---

### 6.c.10 — Temperatura

| | |
|---|---|
| Lp. | 15 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ skalar; ○ wektor; ○ tensor rzędu drugiego; ○ moment siły. Scena: bez odczytów na żywo; tablica: Temperatura |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Brak zwrotu, jest liczba. |

**A — młodzież**

> Temperatura w punkcie to jedna liczba. Czym jest?

**B — student (TTS v4.0)**

> T jest polem skalarnym w jednym punkcie: skalarem. Wskaż typ.

**C — student+ (tom)**

> Rząd zerowy. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

### 6.c.11 — Moment a siła

| | |
|---|---|
| Lp. | 16 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wektor; ○ skalar; ○ tensor 3×3; ○ masa. Scena: równoległobok; bez odczytów na żywo; tablica: Moment a siła |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kręcenie rysujesz strzałką. |

**A — młodzież**

> Moment siły jest strzałką kręcenia. Jakiego rzędu jest ta wielkość?

**B — student (TTS v4.0)**

> M = r × F jest wektorem. Wskaż rząd.

**C — student+ (tom)**

> Pseudowektor w R³ i tak ma trzy składowe. Wskaż typ używany na sali.

_Korekta (A / B / C / interakcja):_

---

### 6.c.12 — Para pojęć

| | |
|---|---|
| Lp. | 17 / 17 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ skalar, wektor, tensor; ○ tensor, wektor, skalar; ○ wektor, skalar, tensor; ○ skalar, tensor, wektor. Scena: bez odczytów na żywo; tablica: Para pojęć |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw liczba, potem strzałka, potem tabelka. |

**A — młodzież**

> Która trójka jest ustawiona od najprostszego do bogatszego obiektu?

**B — student (TTS v4.0)**

> Kolejność według rzędu. Wskaż ją.

**C — student+ (tom)**

> 0, 1, 2 wskaźniki. Wskaż kolejność.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 7 — Pole skalarne i pole wektorowe

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `7.1.01` | Pole skalarne | Siatka pola skalarnego | goal | `touch` | dotknij wskazany obiekt (id: n_200). Scena: tablica: φ = x | tak | tak |
| `7.1.02` | Pole skalarne | Izopowierzchnia | goal | `place` | przenieś punkt do celu (Q-handle → (0, 1, 1), tolerancja 0.45). Scena: tablica: Izopowierzchnia; ślizg punktu: Q; strefa przyciągania (1) | tak | tak |
| `7.1.03` | Pole skalarne | Sonda | goal | `place` | przenieś punkt do celu (probe-handle → (2, 0, 0), tolerancja 0.45). Scena: tablica: Sonda; ślizg punktu: sonda; strefa przyciągania (1) | tak | tak |
| `7.2.01` | Pole wektorowe | Strzały w węzłach | goal | `touch` | dotknij wskazany obiekt (id: F_10). Scena: tablica: Pole wektorowe | tak | tak |
| `7.2.02` | Pole wektorowe | Grot próbki | goal | `snap` | przeciągnij do świecącego pierścienia (sample → tip-010). Scena: tablica: Próbka; próbka: przeciągnij grot (kierunek i długość); strefa przyciągania (1) | tak | tak |
| `7.2.03` | Pole wektorowe | Przeniesienie próbki | goal | `snap` | przeciągnij do świecącego pierścienia (sample → node-01). Scena: tablica: Odczyt; próbka: przenieś całą strzałkę; strefa przyciągania (1) | tak | tak |
| `7.2.04` | Pole wektorowe | Gradient | goal | `touch` | dotknij wskazany obiekt (id: grad_000). Scena: tablica: Gradient | tak | tak |
| `7.2.05` | Pole wektorowe | Normalna warstwy | goal | `snap` | przeciągnij do świecącego pierścienia (grad → normal-x). Scena: tablica: Normalna; ∇φ: obróć grot (długość zablokowana); strefa przyciągania (1) | tak | tak |
| `7.c.01` | Ćwiczenia | Wartość w węźle | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 0; ○ −2; ○ 1. Scena: tablica: φ(2, 0, 0) | tak | tak |
| `7.c.02` | Ćwiczenia | Warstwa jednego koloru | goal | `quiz` | wybierz odpowiedź: ✓ płaszczyzna x = const; ○ okrąg; ○ sfera; ○ oś Y. Scena: tablica: Warstwa | tak | tak |
| `7.c.03` | Ćwiczenia | Biały węzeł | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 1; ○ 2; ○ −1. Scena: tablica: φ(0, 1, 1) | tak | tak |
| `7.c.04` | Ćwiczenia | Strzałka wzrostu | goal | `quiz` | wybierz odpowiedź: ✓ (1, 0, 0); ○ (0, 1, 0); ○ (0, 0, 1); ○ (−1, 0, 0). Scena: tablica: ∇φ | tak | tak |
| `7.c.05` | Ćwiczenia | Strzałka w (1, 0) | goal | `quiz` | wybierz odpowiedź: ✓ (0, 1, 0); ○ (1, 0, 0); ○ (−1, 0, 0); ○ (0, −1, 0). Scena: tablica: F(1, 0, 0) | tak | tak |
| `7.c.06` | Ćwiczenia | Sąsiedni węzeł | goal | `quiz` | wybierz odpowiedź: ✓ (−1, 0, 0); ○ (0, 1, 0); ○ (1, 0, 0); ○ (0, 0, 1). Scena: tablica: F(0, 1, 0) | tak | tak |
| `7.c.07` | Ćwiczenia | Pole liczb | goal | `quiz` | wybierz odpowiedź: ✓ pole skalarne; ○ pole wektorowe; ○ tabelka 3×3; ○ sama oś. Scena: tablica: φ | tak | tak |
| `7.c.08` | Ćwiczenia | Pole strzałek | goal | `quiz` | wybierz odpowiedź: ✓ pole wektorowe; ○ pole skalarne; ○ jedna liczba; ○ układ osi. Scena: tablica: F | tak | tak |
| `7.c.09` | Ćwiczenia | Co czyta kolor | goal | `quiz` | wybierz odpowiedź: ✓ liczbę w punkcie; ○ kierunek strzałki; ○ długość osi; ○ numer kroku. Scena: tablica: Barwa | tak | tak |
| `7.c.10` | Ćwiczenia | Prostopadle do warstwy | goal | `quiz` | wybierz odpowiedź: ✓ prostopadła; ○ równoległa; ○ zerowa; ○ dowolna. Scena: tablica: Normalna | tak | tak |
| `7.c.11` | Ćwiczenia | Sama translacja | goal | `quiz` | wybierz odpowiedź: ✓ nie czyta pola w nowym węźle; ○ zostaje prawdziwym odczytem; ○ zeruje pole; ○ zmienia kolor węzła. Scena: tablica: Próbka | tak | tak |
| `7.c.12` | Ćwiczenia | Węzeł (−1, 0) | goal | `quiz` | wybierz odpowiedź: ✓ (0, −1, 0); ○ (0, 1, 0); ○ (−1, 0, 0); ○ (1, 0, 0). Scena: tablica: F(−1, 0, 0) | tak | tak |

### Karty kroków (A / B / C)

### 7.1.01 — Siatka pola skalarnego

| | |
|---|---|
| Lp. | 1 / 20 |
| Sekcja | Pole skalarne |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: n_200). Scena: tablica: φ = x |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Czerwona ścianka leży na x = 2. Węzeł na osi X ma napis n_200. |
| Wzór na tablicy | — |
| Po błędzie | Szukaj czerwonego węzła na osi X, z napisem n_200. |

**A — młodzież**

> Dotknij czerwonego węzła. Kolor czyta liczbę. To pole skalarne.

**B — student (TTS v4.0)**

> Dotknij n_200. φ = x maluje płaszczyzny stałej wartości prostopadle do X.

**C — student+ (tom)**

> φ odwzorowuje obszar w liczby. Barwa jest odczytem, nie składową. Dotknij n_200.

_Korekta (A / B / C / interakcja):_

---

### 7.1.02 — Izopowierzchnia

| | |
|---|---|
| Lp. | 2 / 20 |
| Sekcja | Pole skalarne |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (Q-handle → (0, 1, 1), tolerancja 0.45). Scena: tablica: Izopowierzchnia; ślizg punktu: Q; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć żółty punkt Q i dosuń go do białego węzła (0, 1, 1). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dosuń Q na warstwę jednego koloru.

**B — student (TTS v4.0)**

> Dosuń Q na izopowierzchnię φ = 0.

**C — student+ (tom)**

> Dosuń Q na φ⁻¹(0), tu płaszczyznę x = 0.

_Korekta (A / B / C / interakcja):_

---

### 7.1.03 — Sonda

| | |
|---|---|
| Lp. | 3 / 20 |
| Sekcja | Pole skalarne |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (probe-handle → (2, 0, 0), tolerancja 0.45). Scena: tablica: Sonda; ślizg punktu: sonda; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Przenieś sondę z białego środka na czerwony węzeł n_200. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Chwyć sondę i przenieś ją na inny kolor.

**B — student (TTS v4.0)**

> Chwyć probe. φ(probe) = x_probe.

**C — student+ (tom)**

> Chwyć probe. Gradient, tam gdzie nie znika, idzie od błękitu ku czerwieni.

_Korekta (A / B / C / interakcja):_

---

### 7.2.01 — Strzały w węzłach

| | |
|---|---|
| Lp. | 4 / 20 |
| Sekcja | Pole wektorowe |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: F_10). Scena: tablica: Pole wektorowe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Strzałka F_10 zaczyna się w (1, 0, 0) i stoi wzdłuż Y. |
| Wzór na tablicy | — |
| Po błędzie | Szukaj strzałki, która startuje w (1, 0, 0) i idzie w górę. |

**A — młodzież**

> Dotknij strzałki w węźle (1, 0, 0). W sąsiednim węźle strzałka jest inna.

**B — student (TTS v4.0)**

> Dotknij F_10. F(1, 0, 0) = (0, 1, 0).

**C — student+ (tom)**

> F odwzorowuje obszar w R³. Dotknij F_10.

_Korekta (A / B / C / interakcja):_

---

### 7.2.02 — Grot próbki

| | |
|---|---|
| Lp. | 5 / 20 |
| Sekcja | Pole wektorowe |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (sample → tip-010). Scena: tablica: Próbka; próbka: przeciągnij grot (kierunek i długość); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć grot próbki i dociągnij go do świecącego pierścienia nad (1, 0, 0). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dosuń grot do pustego znacznika (0, 1, 0) nad węzłem.

**B — student (TTS v4.0)**

> F(1, 0) = (0, 1). Dosuń grot.

**C — student+ (tom)**

> F_x = −y, F_y = x. Dosuń grot do (1, 1, 0) w układzie.

_Korekta (A / B / C / interakcja):_

---

### 7.2.03 — Przeniesienie próbki

| | |
|---|---|
| Lp. | 6 / 20 |
| Sekcja | Pole wektorowe |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (sample → node-01). Scena: tablica: Odczyt; próbka: przenieś całą strzałkę; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć strzałkę za ogon i dosuń go do węzła (0, 1, 0). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Chwyć strzałkę i połóż ją na innym węźle.

**B — student (TTS v4.0)**

> W (0, 1, 0) pole daje (−1, 0, 0). Przenieś sample.

**C — student+ (tom)**

> Translacja bez przeliczenia F(r) nie jest odczytem pola.

_Korekta (A / B / C / interakcja):_

---

### 7.2.04 — Gradient

| | |
|---|---|
| Lp. | 7 / 20 |
| Sekcja | Pole wektorowe |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: grad_000). Scena: tablica: Gradient |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Biała strzałka w początku ma napis ∇φ. |
| Wzór na tablicy | — |
| Po błędzie | Szukaj białej strzałki w początku, grad_000. |

**A — młodzież**

> Dotknij białej strzałki. Stoi od błękitu ku czerwieni.

**B — student (TTS v4.0)**

> ∇φ = (1, 0, 0). Dotknij grad_000.

**C — student+ (tom)**

> Na izopowierzchni gradient jest do niej prostopadły.

_Korekta (A / B / C / interakcja):_

---

### 7.2.05 — Normalna warstwy

| | |
|---|---|
| Lp. | 8 / 20 |
| Sekcja | Pole wektorowe |
| Tryb | goal |
| Cel (silnik) | `snap` |
| Interakcja | przeciągnij do świecącego pierścienia (grad → normal-x). Scena: tablica: Normalna; ∇φ: obróć grot (długość zablokowana); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Obróć grot na dodatnią oś X, do pierścienia w (1, 0, 0). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dosuń strzałkę wzrostu prostopadle do warstwy jednego koloru.

**B — student (TTS v4.0)**

> Dosuń ∇φ do normalnej izopowierzchni.

**C — student+ (tom)**

> Zerowanie pochodnej kierunkowej jest równoważne tej prostopadłości.

_Korekta (A / B / C / interakcja):_

---

### 7.c.01 — Wartość w węźle

| | |
|---|---|
| Lp. | 9 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 0; ○ −2; ○ 1. Scena: tablica: φ(2, 0, 0) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na dodatniej osi X liczba rośnie. W (2, 0, 0) jest 2. |

**A — młodzież**

> Czerwony węzeł ma liczbę…

**B — student (TTS v4.0)**

> φ = x. Ile wynosi φ(2, 0, 0)?

**C — student+ (tom)**

> Odczyt barwy w n_200. Wskaż φ(2, 0, 0).

_Korekta (A / B / C / interakcja):_

---

### 7.c.02 — Warstwa jednego koloru

| | |
|---|---|
| Lp. | 10 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ płaszczyzna x = const; ○ okrąg; ○ sfera; ○ oś Y. Scena: tablica: Warstwa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ten sam x, ten sam kolor. To płaszczyzna prostopadła do X. |

**A — młodzież**

> Miejsca o tym samym kolorze tworzą…

**B — student (TTS v4.0)**

> Izopowierzchnia φ = x to…

**C — student+ (tom)**

> φ⁻¹(c) dla φ = x. Wskaż kształt.

_Korekta (A / B / C / interakcja):_

---

### 7.c.03 — Biały węzeł

| | |
|---|---|
| Lp. | 11 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 1; ○ 2; ○ −1. Scena: tablica: φ(0, 1, 1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | x = 0, więc φ = 0. |

**A — młodzież**

> Biały węzeł ma liczbę…

**B — student (TTS v4.0)**

> Ile wynosi φ(0, 1, 1)?

**C — student+ (tom)**

> Punkt warstwy x = 0. Wskaż φ.

_Korekta (A / B / C / interakcja):_

---

### 7.c.04 — Strzałka wzrostu

| | |
|---|---|
| Lp. | 12 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (1, 0, 0); ○ (0, 1, 0); ○ (0, 0, 1); ○ (−1, 0, 0). Scena: tablica: ∇φ |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczba rośnie wzdłuż X, od błękitu do czerwieni. |

**A — młodzież**

> Biała strzałka wzrostu idzie wzdłuż…

**B — student (TTS v4.0)**

> ∇φ dla φ = x. Wskaż wektor.

**C — student+ (tom)**

> Gradient jest prostopadły do warstwy stałej barwy. Wskaż ∇φ.

_Korekta (A / B / C / interakcja):_

---

### 7.c.05 — Strzałka w (1, 0)

| | |
|---|---|
| Lp. | 13 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (0, 1, 0); ○ (1, 0, 0); ○ (−1, 0, 0); ○ (0, −1, 0). Scena: tablica: F(1, 0, 0) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | y = 0 i x = 1, więc F = (0, 1, 0). |

**A — młodzież**

> W węźle (1, 0) strzałka stoi w górę. Jaki to wektor?

**B — student (TTS v4.0)**

> F(1, 0, 0) dla F = (−y, x, 0). Wskaż wartość.

**C — student+ (tom)**

> F_x = −y, F_y = x. Wskaż F(1, 0, 0).

_Korekta (A / B / C / interakcja):_

---

### 7.c.06 — Sąsiedni węzeł

| | |
|---|---|
| Lp. | 14 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (−1, 0, 0); ○ (0, 1, 0); ○ (1, 0, 0); ○ (0, 0, 1). Scena: tablica: F(0, 1, 0) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W (0, 1, 0) pole daje (−1, 0, 0). |

**A — młodzież**

> W węźle (0, 1) strzałka idzie w lewo. Jaki to wektor?

**B — student (TTS v4.0)**

> F(0, 1, 0). Wskaż wartość.

**C — student+ (tom)**

> To samo pole. Wskaż F(0, 1, 0).

_Korekta (A / B / C / interakcja):_

---

### 7.c.07 — Pole liczb

| | |
|---|---|
| Lp. | 15 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pole skalarne; ○ pole wektorowe; ○ tabelka 3×3; ○ sama oś. Scena: tablica: φ |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna liczba w punkcie, bez zwrotu: pole skalarne. |

**A — młodzież**

> Liczba w każdym punkcie to…

**B — student (TTS v4.0)**

> φ przypisuje punktowi liczbę. Jak nazywasz to pole?

**C — student+ (tom)**

> Odwzorowanie obszaru w liczby. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

### 7.c.08 — Pole strzałek

| | |
|---|---|
| Lp. | 16 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pole wektorowe; ○ pole skalarne; ○ jedna liczba; ○ układ osi. Scena: tablica: F |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W każdym węźle stoi strzałka: pole wektorowe. |

**A — młodzież**

> Strzałka w każdym węźle to…

**B — student (TTS v4.0)**

> F przypisuje punktowi wektor. Jak nazywasz to pole?

**C — student+ (tom)**

> Odwzorowanie obszaru w R³. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

### 7.c.09 — Co czyta kolor

| | |
|---|---|
| Lp. | 17 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ liczbę w punkcie; ○ kierunek strzałki; ○ długość osi; ○ numer kroku. Scena: tablica: Barwa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kolor podaje liczbę w punkcie. |

**A — młodzież**

> Kolor węzła czyta…

**B — student (TTS v4.0)**

> Barwa czyta φ. Wskaż, czym jest ten odczyt.

**C — student+ (tom)**

> Barwa jest odczytem, nie składową. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 7.c.10 — Prostopadle do warstwy

| | |
|---|---|
| Lp. | 18 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ prostopadła; ○ równoległa; ○ zerowa; ○ dowolna. Scena: tablica: Normalna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wzrost przecina warstwę jednego koloru pod kątem prostym. |

**A — młodzież**

> Strzałka wzrostu stoi do warstwy jednego koloru…

**B — student (TTS v4.0)**

> ∇φ względem izopowierzchni jest…

**C — student+ (tom)**

> Pochodna kierunkowa na warstwie znika, gdy kierunek jest…

_Korekta (A / B / C / interakcja):_

---

### 7.c.11 — Sama translacja

| | |
|---|---|
| Lp. | 19 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie czyta pola w nowym węźle; ○ zostaje prawdziwym odczytem; ○ zeruje pole; ○ zmienia kolor węzła. Scena: tablica: Próbka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Stary grot nie czyta pola w nowym węźle. |

**A — młodzież**

> Przesunięta strzałka bez nowej liczby w węźle…

**B — student (TTS v4.0)**

> Translacja próbki bez przeliczenia F(r)…

**C — student+ (tom)**

> Samo przesunięcie nie jest odczytem. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 7.c.12 — Węzeł (−1, 0)

| | |
|---|---|
| Lp. | 20 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (0, −1, 0); ○ (0, 1, 0); ○ (−1, 0, 0); ○ (1, 0, 0). Scena: tablica: F(−1, 0, 0) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | x = −1 i y = 0, więc F = (0, −1, 0). |

**A — młodzież**

> W węźle (−1, 0) strzałka idzie w dół. Jaki to wektor?

**B — student (TTS v4.0)**

> F(−1, 0, 0). Wskaż wartość.

**C — student+ (tom)**

> F_x = −y, F_y = x. Wskaż F(−1, 0, 0).

_Korekta (A / B / C / interakcja):_

---

## Lekcja 8 — Dywergencja i rotacja pola

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `8.1.01` | Dywergencja | Źródło | goal | `touch` | dotknij wskazany obiekt (id: F_10). Scena: tablica: div F | tak | tak |
| `8.1.02` | Dywergencja | Groty na zewnątrz | goal | `components` | ustaw składowe wektora (F_10 → (2, 0, 0)). Scena: tablica: Źródło; F: przeciągnij grot (kierunek i długość); F_m10: przeciągnij grot (kierunek i długość); F_01: przeciągnij grot (kierunek i długość); F_0m1: przeciągnij grot (kierunek i długość) | tak | tak |
| `8.1.03` | Dywergencja | Żeton 2 | goal | `place` | przenieś punkt do celu (tok-2-handle → (0, 0, 1.6), tolerancja 0.4). Scena: tablica: F = (x, y, 0); ślizg punktu: 2; strefa przyciągania (1) | tak | tak |
| `8.1.04` | Dywergencja | Ściek | goal | `components` | ustaw składowe wektora (F_10 → (0.45, 0, 0)). Scena: tablica: Ściek; F: przeciągnij grot (kierunek i długość); F_m10: przeciągnij grot (kierunek i długość); F_01: przeciągnij grot (kierunek i długość); F_0m1: przeciągnij grot (kierunek i długość) | tak | tak |
| `8.2.01` | Rotacja | Wir | goal | `touch` | dotknij wskazany obiekt (id: Ft). Scena: tablica: Wir | tak | tak |
| `8.2.02` | Rotacja | Pętla | goal | `place` | przenieś punkt do celu (loop-handle → (0, 1, 0), tolerancja 0.3). Scena: tablica: Pętla; okrąg przewodnik \|v\|=1; ślizg punktu: pętla; strefa przyciągania (1) | tak | tak |
| `8.2.03` | Rotacja | Żeton rotacji | goal | `place` | przenieś punkt do celu (tok-rot-handle → (0, 0, 2), tolerancja 0.4). Scena: tablica: rot F; ślizg punktu: (0, 0, 2); strefa przyciągania (1) | tak | tak |
| `8.2.04` | Rotacja | Zero dywergencji | goal | `touch` | dotknij wskazany obiekt (id: n_10). Scena: tablica: div F | tak | tak |
| `8.c.01` | Ćwiczenia | Dywergencja źródła | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 0; ○ 1; ○ −2. Scena: tablica: div F | tak | tak |
| `8.c.02` | Ćwiczenia | Znak źródła | goal | `quiz` | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ nieokreślony. Scena: tablica: Źródło | tak | tak |
| `8.c.03` | Ćwiczenia | Suma pochodnych | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 1; ○ 0; ○ 3. Scena: tablica: 1 + 1 + 0 | tak | tak |
| `8.c.04` | Ćwiczenia | Znak ścieku | goal | `quiz` | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy długości. Scena: tablica: Ściek | tak | tak |
| `8.c.05` | Ćwiczenia | Żeton rotacji | goal | `quiz` | wybierz odpowiedź: ✓ (0, 0, 2); ○ (0, 0, 0); ○ (2, 0, 0); ○ (0, 2, 0). Scena: tablica: rot F | tak | tak |
| `8.c.06` | Ćwiczenia | Wir bez ciepła | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 2; ○ 1; ○ −2. Scena: tablica: div F | tak | tak |
| `8.c.07` | Ćwiczenia | Zwrot obiegu | goal | `quiz` | wybierz odpowiedź: ✓ dodatnia; ○ ujemna; ○ zerowa; ○ równa div. Scena: tablica: Pętla | tak | tak |
| `8.c.08` | Ćwiczenia | Długość rotacji | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 0; ○ 1; ○ −1. Scena: tablica: (rot F)_z | tak | tak |
| `8.c.09` | Ćwiczenia | Pochodne wiru | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 2; ○ 1; ○ −1. Scena: tablica: Suma | tak | tak |
| `8.c.10` | Ćwiczenia | Ciepły węzeł | goal | `quiz` | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zerowy; ○ równy rotacji. Scena: tablica: Barwa | tak | tak |
| `8.c.11` | Ćwiczenia | Co czyta pętla | goal | `quiz` | wybierz odpowiedź: ✓ rotacją; ○ dywergencją; ○ masą; ○ długością osi. Scena: tablica: Obieg | tak | tak |
| `8.c.12` | Ćwiczenia | Co zostaje zerem | goal | `quiz` | wybierz odpowiedź: ✓ div; ○ rotacja; ○ obie naraz; ○ długość strzałki. Scena: tablica: Wir | tak | tak |

### Karty kroków (A / B / C)

### 8.1.01 — Źródło

| | |
|---|---|
| Lp. | 1 / 20 |
| Sekcja | Dywergencja |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: F_10). Scena: tablica: div F |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Pomarańczowa strzałka na dodatniej osi X idzie od (1, 0, 0) do (2, 0, 0). |
| Wzór na tablicy | — |
| Po błędzie | Szukaj strzałki F_10 na dodatniej osi X. |

**A — młodzież**

> Dotknij strzałki na dodatniej osi X. Grot na zewnątrz, węzeł ciepły.

**B — student (TTS v4.0)**

> div F = 2. Dotknij F_10.

**C — student+ (tom)**

> div F = ∂Fx/∂x + ∂Fy/∂y + ∂Fz/∂z = 2. Barwa czyta skalar, strzały są polem.

_Korekta (A / B / C / interakcja):_

---

### 8.1.02 — Groty na zewnątrz

| | |
|---|---|
| Lp. | 2 / 20 |
| Sekcja | Dywergencja |
| Tryb | goal |
| Cel (silnik) | `components` |
| Interakcja | ustaw składowe wektora (F_10 → (2, 0, 0)). Scena: tablica: Źródło; F: przeciągnij grot (kierunek i długość); F_m10: przeciągnij grot (kierunek i długość); F_01: przeciągnij grot (kierunek i długość); F_0m1: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Trzy groty już stoją na zewnątrz. Wyciągnij grot na osi X do (2, 0, 0). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Chwyć strzały i ustaw groty na zewnątrz. Węzeł ma się ocieplić.

**B — student (TTS v4.0)**

> Znak div jest dodatni.

**C — student+ (tom)**

> Ustaw pole o dodatnim śladzie jakobianu.

_Korekta (A / B / C / interakcja):_

---

### 8.1.03 — Żeton 2

| | |
|---|---|
| Lp. | 3 / 20 |
| Sekcja | Dywergencja |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (tok-2-handle → (0, 0, 1.6), tolerancja 0.4). Scena: tablica: F = (x, y, 0); ślizg punktu: 2; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć żeton z napisem 2 i dosuń go do znacznika div. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> W x przybywa 1, w y przybywa 1, w z nic. Dosuń 2.

**B — student (TTS v4.0)**

> Suma trzech pochodnych wynosi 2.

**C — student+ (tom)**

> 1 + 1 + 0 = 2. Dosuń żeton.

_Korekta (A / B / C / interakcja):_

---

### 8.1.04 — Ściek

| | |
|---|---|
| Lp. | 4 / 20 |
| Sekcja | Dywergencja |
| Tryb | goal |
| Cel (silnik) | `components` |
| Interakcja | ustaw składowe wektora (F_10 → (0.45, 0, 0)). Scena: tablica: Ściek; F: przeciągnij grot (kierunek i długość); F_m10: przeciągnij grot (kierunek i długość); F_01: przeciągnij grot (kierunek i długość); F_0m1: przeciągnij grot (kierunek i długość) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Ściągnij grot na osi X do początku, aż strzałka skróci się w stronę zera. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Ustaw groty do początku. Węzeł ma ostygnąć.

**B — student (TTS v4.0)**

> Znak div w ścieku jest ujemny.

**C — student+ (tom)**

> Wpływ daje div F < 0. To jeszcze nie jest rotacja.

_Korekta (A / B / C / interakcja):_

---

### 8.2.01 — Wir

| | |
|---|---|
| Lp. | 5 / 20 |
| Sekcja | Rotacja |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: Ft). Scena: tablica: Wir |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Ft startuje w (1, 0, 0). Żółta strzałka rot sterczy w górę. |
| Wzór na tablicy | — |
| Po błędzie | Szukaj błękitnej strzałki Ft w (1, 0, 0). |

**A — młodzież**

> Dotknij strzałki na okręgu. Węzły nie grzeją się.

**B — student (TTS v4.0)**

> rot F = (0, 0, 2), div F = 0. Dotknij Ft.

**C — student+ (tom)**

> Pole jest solenoidalne. Dotknij Ft.

_Korekta (A / B / C / interakcja):_

---

### 8.2.02 — Pętla

| | |
|---|---|
| Lp. | 6 / 20 |
| Sekcja | Rotacja |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (loop-handle → (0, 1, 0), tolerancja 0.3). Scena: tablica: Pętla; okrąg przewodnik \|v\|=1; ślizg punktu: pętla; strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć punkt pętla i połóż go na błękitnym okręgu, w pierścieniu (0, 1, 0). |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Dosuń pętlę na pusty okrąg. Strzałki gładzą ją w jedną stronę.

**B — student (TTS v4.0)**

> Cyrkulacja jest dodatnia, gdy zwrot pola zgadza się z obiegiem.

**C — student+ (tom)**

> Twierdzenie Stokesa wiąże cyrkulację z całką rotacji. Tu rotacja nie znika.

_Korekta (A / B / C / interakcja):_

---

### 8.2.03 — Żeton rotacji

| | |
|---|---|
| Lp. | 7 / 20 |
| Sekcja | Rotacja |
| Tryb | goal |
| Cel (silnik) | `place` |
| Interakcja | przenieś punkt do celu (tok-rot-handle → (0, 0, 2), tolerancja 0.4). Scena: tablica: rot F; ślizg punktu: (0, 0, 2); strefa przyciągania (1) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Chwyć żeton (0, 0, 2) i dosuń go do grotu żółtej strzałki. |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Kręcenie wstaje z płaszczyzny. Dosuń żeton.

**B — student (TTS v4.0)**

> (rot F)_z = 1 − (−1) = 2.

**C — student+ (tom)**

> Dosuń rot F = (0, 0, 2).

_Korekta (A / B / C / interakcja):_

---

### 8.2.04 — Zero dywergencji

| | |
|---|---|
| Lp. | 8 / 20 |
| Sekcja | Rotacja |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: n_10). Scena: tablica: div F |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Węzeł na dodatniej osi X ma napis 0. |
| Wzór na tablicy | — |
| Po błędzie | Szukaj węzła z napisem 0 na dodatniej osi X. |

**A — młodzież**

> Strzały krążą, węzeł nie zmienia ciepła. Dotknij odczyt zero.

**B — student (TTS v4.0)**

> Suma pochodnych jest zerem.

**C — student+ (tom)**

> ∂(−y)/∂x + ∂x/∂y = 0. Dotknij n_10.

_Korekta (A / B / C / interakcja):_

---

### 8.c.01 — Dywergencja źródła

| | |
|---|---|
| Lp. | 9 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 0; ○ 1; ○ −2. Scena: tablica: div F |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W x przybywa 1 i w y przybywa 1. Suma wynosi 2. |

**A — młodzież**

> Strzałki wychodzą, węzeł jest ciepły. Liczba div wynosi…

**B — student (TTS v4.0)**

> F = (x, y, 0). Ile wynosi div F?

**C — student+ (tom)**

> ∂Fx/∂x + ∂Fy/∂y + ∂Fz/∂z. Wskaż wartość.

_Korekta (A / B / C / interakcja):_

---

### 8.c.02 — Znak źródła

| | |
|---|---|
| Lp. | 10 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zero; ○ nieokreślony. Scena: tablica: Źródło |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Groty na zewnątrz: div jest dodatnia. |

**A — młodzież**

> Groty na zewnątrz znaczą, że div jest…

**B — student (TTS v4.0)**

> Znak div w źródle jest…

**C — student+ (tom)**

> Dodatni ślad pola wychodzącego. Wskaż znak div.

_Korekta (A / B / C / interakcja):_

---

### 8.c.03 — Suma pochodnych

| | |
|---|---|
| Lp. | 11 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 1; ○ 0; ○ 3. Scena: tablica: 1 + 1 + 0 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | 1 + 1 + 0 = 2. |

**A — młodzież**

> W x przybywa 1, w y przybywa 1, w z nic. Suma to…

**B — student (TTS v4.0)**

> Suma trzech pochodnych F = (x, y, 0). Wskaż ją.

**C — student+ (tom)**

> 1 + 1 + 0. Wskaż div F.

_Korekta (A / B / C / interakcja):_

---

### 8.c.04 — Znak ścieku

| | |
|---|---|
| Lp. | 12 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy długości. Scena: tablica: Ściek |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Groty do środka: div jest ujemna. |

**A — młodzież**

> Groty do początku znaczą, że div jest…

**B — student (TTS v4.0)**

> Znak div w ścieku jest…

**C — student+ (tom)**

> Wpływ daje div F mniejszą od zera. Wskaż znak.

_Korekta (A / B / C / interakcja):_

---

### 8.c.05 — Żeton rotacji

| | |
|---|---|
| Lp. | 13 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ (0, 0, 2); ○ (0, 0, 0); ○ (2, 0, 0); ○ (0, 2, 0). Scena: tablica: rot F |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kręcenie sterczy wzdłuż Z i ma długość 2. |

**A — młodzież**

> Kręcenie wstaje z płaszczyzny. Żeton rotacji to…

**B — student (TTS v4.0)**

> rot F dla F = (−y, x, 0). Wskaż wektor.

**C — student+ (tom)**

> (rot F)_z = 1 − (−1). Wskaż rot F.

_Korekta (A / B / C / interakcja):_

---

### 8.c.06 — Wir bez ciepła

| | |
|---|---|
| Lp. | 14 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 2; ○ 1; ○ −2. Scena: tablica: div F |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przyrosty się znoszą. div = 0. |

**A — młodzież**

> Węzły wiru nie grzeją się. div wynosi…

**B — student (TTS v4.0)**

> div F przy F = (−y, x, 0). Wskaż wartość.

**C — student+ (tom)**

> ∂(−y)/∂x + ∂x/∂y. Wskaż sumę.

_Korekta (A / B / C / interakcja):_

---

### 8.c.07 — Zwrot obiegu

| | |
|---|---|
| Lp. | 15 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dodatnia; ○ ujemna; ○ zerowa; ○ równa div. Scena: tablica: Pętla |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zgodny zwrot daje dodatnią cyrkulację. |

**A — młodzież**

> Strzałki gładzą pętlę w tę samą stronę. Obieg jest…

**B — student (TTS v4.0)**

> Cyrkulacja, gdy zwrot pola zgadza się z obiegiem, jest…

**C — student+ (tom)**

> Znak całki po pętli. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 8.c.08 — Długość rotacji

| | |
|---|---|
| Lp. | 16 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 0; ○ 1; ○ −1. Scena: tablica: (rot F)_z |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna pochodna daje 1, druga też 1. Razem 2. |

**A — młodzież**

> Strzałka rotacji ma długość…

**B — student (TTS v4.0)**

> (rot F)_z. Wskaż liczbę.

**C — student+ (tom)**

> 1 − (−1). Wskaż (rot F)_z.

_Korekta (A / B / C / interakcja):_

---

### 8.c.09 — Pochodne wiru

| | |
|---|---|
| Lp. | 17 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 2; ○ 1; ○ −1. Scena: tablica: Suma |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Obie pochodne wiru się znoszą, suma wynosi 0. |

**A — młodzież**

> Przyrost w lewo i przyrost w górę się znoszą. Suma to…

**B — student (TTS v4.0)**

> Suma pochodnych wiru. Wskaż ją.

**C — student+ (tom)**

> ∂(−y)/∂x + ∂x/∂y. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 8.c.10 — Ciepły węzeł

| | |
|---|---|
| Lp. | 18 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dodatni; ○ ujemny; ○ zerowy; ○ równy rotacji. Scena: tablica: Barwa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ciepło węzła znaczy dodatnią dywergencję. |

**A — młodzież**

> Ciepły węzeł czyta div…

**B — student (TTS v4.0)**

> Barwa ciepła przy źródle czyta div…

**C — student+ (tom)**

> Barwa czyta skalar div. Przy źródle jest…

_Korekta (A / B / C / interakcja):_

---

### 8.c.11 — Co czyta pętla

| | |
|---|---|
| Lp. | 19 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rotacją; ○ dywergencją; ○ masą; ○ długością osi. Scena: tablica: Obieg |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Obieg po okręgu czyta rotację, nie dywergencję. |

**A — młodzież**

> Pętla i strzałki kręcenia mówią o…

**B — student (TTS v4.0)**

> Cyrkulacja po okręgu czyta…

**C — student+ (tom)**

> Twierdzenie Stokesa wiąże cyrkulację z…

_Korekta (A / B / C / interakcja):_

---

### 8.c.12 — Co zostaje zerem

| | |
|---|---|
| Lp. | 20 / 20 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ div; ○ rotacja; ○ obie naraz; ○ długość strzałki. Scena: tablica: Wir |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Węzeł bez ciepła czyta div = 0. Rotacja zostaje. |

**A — młodzież**

> Co zostaje zerem, gdy węzeł się nie grzeje, a strzałki krążą?

**B — student (TTS v4.0)**

> Pole o div F = 0 i rot F różnym od zera. Co jest zerem?

**C — student+ (tom)**

> Pole solenoidalne. Wskaż, co znika.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 2 — Moment siły i ruch obrotowy

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `7.1.02` | Moment siły | Wektor wodzący i siła | goal | `touch` | dotknij wskazany obiekt (id: a) | tak | tak |
| `7.1.03` | Moment siły | Strzałka kręcenia | goal | `touch` | dotknij wskazany obiekt (id: axb). Scena: żywy wektor a×b; równoległobok; reguła prawej dłoni | tak | tak |
| `7.1.04` | Moment siły | Ramię | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `7.1.05` | Moment siły | Para sił | goal | `touch-any` | wybierz właściwy punkt (id: F \| minusF) | tak | tak |
| `7.1.06` | Moment siły | Znak momentu | goal | `quiz` | wybierz odpowiedź: ✓ +z (do nas, k); ○ −z (od nas); ○ W płaszczyźnie xy; ○ żadna z tych. Scena: reguła prawej dłoni | tak | tak |
| `7.1.07` | Moment siły | Domknięcie | explore | `continue` | przeczytaj i idź dalej. Scena: żywy wektor a×b | tak | tak |
| `32.1.01` | Ruch postępowy i obrotowy | Dwa ruchy | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Dwa ruchy | tak | tak |
| `32.1.02` | Ruch postępowy i obrotowy | Ta sama prędkość | goal | `quiz` | wybierz odpowiedź: ✓ postępowy; ○ obrotowy; ○ para o niezerowej wypadkowej; ○ ściek pola | tak | tak |
| `32.1.03` | Ruch postępowy i obrotowy | Dalej od osi | goal | `quiz` | wybierz odpowiedź: ✓ obrotowy; ○ postępowy; ○ skalarny; ○ podpora przesuwna | tak | tak |
| `32.1.04` | Ruch postępowy i obrotowy | Siła przez środek | goal | `quiz` | wybierz odpowiedź: ✓ rozpędza środek i nie kręci wokół C; ○ tylko kręci; ○ nie robi nic; ○ jest skalarem | tak | tak |
| `32.1.05` | Ruch postępowy i obrotowy | Siła obok środka | goal | `quiz` | wybierz odpowiedź: ✓ środek przyspiesza i bryła zmienia obrót; ○ tylko translacja; ○ tylko spoczynek; ○ znika masa | tak | tak |
| `32.1.06` | Ruch postępowy i obrotowy | Czysta para | goal | `quiz` | wybierz odpowiedź: ✓ nie przyspiesza; ○ przyspiesza jak przy jednej sile; ○ staje się punktem o 6 stopniach; ○ jedzie zawsze w górę | tak | tak |
| `32.9.00` | Ruch postępowy i obrotowy | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ siła rusza środek, moment zmienia obrót; ○ moment rusza środek, siła tylko kręci; ○ oba są polami skalarnymi; ○ oba znikają na ciele sztywnym | tak | tak |
| `32.c.01` | Ćwiczenia | Definicja | goal | `quiz` | wybierz odpowiedź: ✓ r × F; ○ r · F; ○ F / r; ○ m a. Scena: tablica: Definicja | tak | tak |
| `32.c.02` | Ćwiczenia | Ramię | goal | `quiz` | wybierz odpowiedź: ✓ 8 N·m; ○ 2 N·m; ○ 6 N·m; ○ 0. Scena: tablica: Ramię | tak | tak |
| `32.c.03` | Ćwiczenia | Na linii | goal | `quiz` | wybierz odpowiedź: ✓ zero; ○ r F; ○ F; ○ maksymalny. Scena: tablica: Na linii | tak | tak |
| `32.c.04` | Ćwiczenia | Znak | goal | `quiz` | wybierz odpowiedź: ✓ wylatuje z kartki ku tobie; ○ wchodzi w kartkę; ○ leży wzdłuż siły; ○ leży wzdłuż ramienia. Scena: tablica: Znak | tak | tak |
| `32.c.05` | Ćwiczenia | Para | goal | `quiz` | wybierz odpowiedź: ✓ czyste kręcenie; ○ sama siła wypadkowa; ○ spoczynek bez momentu; ○ skalar masy. Scena: tablica: Para | tak | tak |
| `32.c.06` | Ćwiczenia | Postępowy | goal | `quiz` | wybierz odpowiedź: ✓ ruch postępowy; ○ ruch obrotowy; ○ para sił; ○ dywergencja. Scena: tablica: Postępowy | tak | tak |
| `32.c.07` | Ćwiczenia | Obrotowy | goal | `quiz` | wybierz odpowiedź: ✓ ruch obrotowy; ○ ruch postępowy; ○ pole skalarne; ○ spoczynek. Scena: tablica: Obrotowy | tak | tak |
| `32.c.08` | Ćwiczenia | Przez środek | goal | `quiz` | wybierz odpowiedź: ✓ przyspieszenie środka bez kręcenia wokół C; ○ sama para; ○ obrót bez ruchu środka; ○ spoczynek. Scena: tablica: Przez środek | tak | tak |
| `32.c.09` | Ćwiczenia | Obok środka | goal | `quiz` | wybierz odpowiedź: ✓ i pchanie środka, i kręcenie; ○ tylko pchanie; ○ tylko skalar; ○ znikają obie części. Scena: tablica: Obok środka | tak | tak |
| `32.c.10` | Ćwiczenia | Jednostka | goal | `quiz` | wybierz odpowiedź: ✓ N·m; ○ N; ○ kg; ○ J/s. Scena: tablica: Jednostka | tak | tak |
| `32.c.11` | Ćwiczenia | Podwojenie ramienia | goal | `quiz` | wybierz odpowiedź: ✓ rośnie dwukrotnie; ○ maleje dwukrotnie; ○ zostaje; ○ spada do zera. Scena: tablica: Podwojenie ramienia | tak | tak |
| `32.c.12` | Ćwiczenia | Para a translacja | goal | `quiz` | wybierz odpowiedź: ✓ środek nie przyspiesza, bryła zmienia obrót; ○ środek przyspiesza, obrotu brak; ○ oba znikają; ○ środek jedzie po okręgu zawsze. Scena: tablica: Para a translacja | tak | tak |

### Karty kroków (A / B / C)

### 7.1.02 — Wektor wodzący i siła

| | |
|---|---|
| Lp. | 1 / 25 |
| Sekcja | Moment siły |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: a) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Moment siły.** M_O = r × F |
| Po błędzie | — |

**A — młodzież**

> Żółta strzałka to krok od O do miejsca pchania. Pomarańczowa to samo pchanie. Dotknij żółtej.

**B — student (TTS v4.0)**

> Moment siły względem O budujemy z wektora wodzącego r (od bieguna do linii działania) i z siły F. Dotknij r.

**C — student+ (tom)**

> Moment M_O = r × F. r łączy biegun O z dowolnym punktem nośnej F. Dotknij r.

_Korekta (A / B / C / interakcja):_

---

### 7.1.03 — Strzałka kręcenia

| | |
|---|---|
| Lp. | 2 / 25 |
| Sekcja | Moment siły |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: axb). Scena: żywy wektor a×b; równoległobok; reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | \|M_O\| = F h |
| Po błędzie | — |

**A — młodzież**

> Z pchania i ramienia wystaje czerwona strzałka — to kręcenie wokół O. Dotknij jej. Grot mówi, w którą stronę kręci (prawa dłoń).

**B — student (TTS v4.0)**

> Iloczyn wektorowy r × F to moment. Kierunek: prostopadły do płaszczyzny r i F, zwrot z reguły prawej dłoni. Dotknij M.

**C — student+ (tom)**

> M_O = r × F jest wektorem swobodnym związanym z biegunem. |M_O| = r F sinθ = F h, gdzie h jest ramieniem. Dotknij M_O.

_Korekta (A / B / C / interakcja):_

---

### 7.1.04 — Ramię

| | |
|---|---|
| Lp. | 3 / 25 |
| Sekcja | Moment siły |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | h = \|r\| sinθ |
| Po błędzie | — |

**A — młodzież**

> Ramię to najkrótsza odległość od O do szyny pchania. Im dłuższe ramię, tym mocniejsze kręcenie przy tym samym pchaniu.

**B — student (TTS v4.0)**

> Ramię h to odległość bieguna od linii działania. Moment ginie, gdy linia przechodzi przez O (h = 0).

**C — student+ (tom)**

> h = |r × ê_F|. M_O = 0 ⇔ nośna F przechodzi przez biegun. To warunek siły centralnej względem O.

_Korekta (A / B / C / interakcja):_

---

### 7.1.05 — Para sił

| | |
|---|---|
| Lp. | 4 / 25 |
| Sekcja | Moment siły |
| Tryb | goal |
| Cel (silnik) | `touch-any` |
| Interakcja | wybierz właściwy punkt (id: F \| minusF) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Para.** M = F d,  R = 0 |
| Po błędzie | — |

**A — młodzież**

> Dwa pchania równe, przeciwne, na dwóch szynach — to para. Sama kręci, nic nie przesuwa. Dotknij którejkolwiek strzałki pary.

**B — student (TTS v4.0)**

> Para: dwie siły F i −F na równoległych nośnych. Wypadkowa R = 0, moment M = F · d (swobodny). Dotknij jednej siły pary.

**C — student+ (tom)**

> Para sił jest ekwiwalentem czystego momentu: R = 0, M niezależny od bieguna. Moment pary wolno przenosić jak wektor swobodny. Dotknij F albo −F.

_Korekta (A / B / C / interakcja):_

---

### 7.1.06 — Znak momentu

| | |
|---|---|
| Lp. | 5 / 25 |
| Sekcja | Moment siły |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ +z (do nas, k); ○ −z (od nas); ○ W płaszczyźnie xy; ○ żadna z tych. Scena: reguła prawej dłoni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | i × j = k |
| Po błędzie | i × j = k. Moment wychodzi do nas. |

**A — młodzież**

> Pchanie w tę stronę kręci „do nas” czy „od nas”? Wybierz.

**B — student (TTS v4.0)**

> Dla r = (2, 0, 0), F = (0, 3, 0) zwrot M_O = r × F jest zgodny z +z (do nas) czy z −z?

**C — student+ (tom)**

> Oblicz zwrot r × F dla r = 2 i, F = 3 j w bazie prawoskrętnej.

_Korekta (A / B / C / interakcja):_

---

### 7.1.07 — Domknięcie

| | |
|---|---|
| Lp. | 6 / 25 |
| Sekcja | Moment siły |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: żywy wektor a×b |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Kręcenie liczymy z ramienia i pchania. Para tylko kręci. Następna lekcja: kiedy nic się nie rusza.

**B — student (TTS v4.0)**

> M_O = r × F, para to czysty moment. Równowaga bryły potrzebuje ΣF = 0 i ΣM = 0.

**C — student+ (tom)**

> Redukcja układu do bieguna O to torsor (R, M_O). Inwarianty: R oraz R · M_O. Dalej: równowaga.

_Korekta (A / B / C / interakcja):_

---

### 32.1.01 — Dwa ruchy

| | |
|---|---|
| Lp. | 7 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Dwa ruchy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Bryła może jechać tak, że każdy punkt ma tę samą prędkość, albo kręcić się tak, że dalej od osi jedzie szybciej. Idź dalej.

**B — student (TTS v4.0)**

> Translacja i obrót. Ruch sztywny jest ich złożeniem. Idź dalej.

**C — student+ (tom)**

> v(P) = v_C + ω × r. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 32.1.02 — Ta sama prędkość

| | |
|---|---|
| Lp. | 8 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ postępowy; ○ obrotowy; ○ para o niezerowej wypadkowej; ○ ściek pola |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Bryła nie zmienia orientacji. |

**A — młodzież**

> Każdy punkt bryły ma tę samą prędkość. Jaki to ruch?

**B — student (TTS v4.0)**

> Wskaż nazwę.

**C — student+ (tom)**

> ω = 0. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 32.1.03 — Dalej od osi

| | |
|---|---|
| Lp. | 9 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ obrotowy; ○ postępowy; ○ skalarny; ○ podpora przesuwna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Prędkość rośnie z ramieniem. |

**A — młodzież**

> Im dalej od osi, tym szybszy punkt. Jaki to ruch?

**B — student (TTS v4.0)**

> v = ω × r. Wskaż nazwę.

**C — student+ (tom)**

> Obrót. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 32.1.04 — Siła przez środek

| | |
|---|---|
| Lp. | 10 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rozpędza środek i nie kręci wokół C; ○ tylko kręci; ○ nie robi nic; ○ jest skalarem |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Brak ramienia względem środka. |

**A — młodzież**

> Jedyna siła przechodzi przez środek masy. Co robi ze środkiem i z kręceniem wokół niego?

**B — student (TTS v4.0)**

> a_C ≠ 0, M_C = 0. Wskaż opis.

**C — student+ (tom)**

> Zmienia pęd, nie moment względem C. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 32.1.05 — Siła obok środka

| | |
|---|---|
| Lp. | 11 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ środek przyspiesza i bryła zmienia obrót; ○ tylko translacja; ○ tylko spoczynek; ○ znika masa |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jest i pchanie, i ramię. |

**A — młodzież**

> Linia siły mija środek masy. Jaki jest skutek?

**B — student (TTS v4.0)**

> R ≠ 0 i M_C ≠ 0. Wskaż opis.

**C — student+ (tom)**

> Torsor ma obie części. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 32.1.06 — Czysta para

| | |
|---|---|
| Lp. | 12 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie przyspiesza; ○ przyspiesza jak przy jednej sile; ○ staje się punktem o 6 stopniach; ○ jedzie zawsze w górę |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Suma sił zero nie rozpędza środka. |

**A — młodzież**

> Wypadkowa sił jest zerem, moment nie. Środek masy…

**B — student (TTS v4.0)**

> a_C = 0. Wskaż ruch środka.

**C — student+ (tom)**

> Para zmienia moment pędu, nie pęd. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 32.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 13 / 25 |
| Sekcja | Ruch postępowy i obrotowy |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ siła rusza środek, moment zmienia obrót; ○ moment rusza środek, siła tylko kręci; ○ oba są polami skalarnymi; ○ oba znikają na ciele sztywnym |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwie części torsora, dwa skutki. |

**A — młodzież**

> Które zdanie trzyma oba ruchy razem?

**B — student (TTS v4.0)**

> Wskaż zestaw.

**C — student+ (tom)**

> Siła wypadkowa — ruch środka. Moment — zmiana obrotu. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 32.c.01 — Definicja

| | |
|---|---|
| Lp. | 14 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ r × F; ○ r · F; ○ F / r; ○ m a. Scena: tablica: Definicja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kręcenie jest iloczynem wektorowym ramienia i siły. |

**A — młodzież**

> Moment siły względem O to…

**B — student (TTS v4.0)**

> Wskaż M_O.

**C — student+ (tom)**

> M_O = r × F. Wskaż zapis.

_Korekta (A / B / C / interakcja):_

---

### 32.c.02 — Ramię

| | |
|---|---|
| Lp. | 15 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 8 N·m; ○ 2 N·m; ○ 6 N·m; ○ 0. Scena: tablica: Ramię |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przy kącie prostym zostaje iloczyn długości i siły. |

**A — młodzież**

> Siła 4 N, ramię 2 m, kąt między ramieniem a siłą prosty. Jaka jest wartość momentu?

**B — student (TTS v4.0)**

> |M| = |r| |F| sin θ. Wskaż |M|.

**C — student+ (tom)**

> sin 90° = 1, więc 8 N·m. Wskaż wartość.

_Korekta (A / B / C / interakcja):_

---

### 32.c.03 — Na linii

| | |
|---|---|
| Lp. | 16 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zero; ○ r F; ○ F; ○ maksymalny. Scena: tablica: Na linii |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Brak ramienia, brak kręcenia wokół O. |

**A — młodzież**

> Linia działania siły przechodzi przez biegun O. Jaki jest moment względem O?

**B — student (TTS v4.0)**

> r równoległe do F albo ramię zero. Wskaż M_O.

**C — student+ (tom)**

> sin 0° = 0. Wskaż moment.

_Korekta (A / B / C / interakcja):_

---

### 32.c.04 — Znak

| | |
|---|---|
| Lp. | 17 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wylatuje z kartki ku tobie; ○ wchodzi w kartkę; ○ leży wzdłuż siły; ○ leży wzdłuż ramienia. Scena: tablica: Znak |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kciuk wskazuje strzałkę kręcenia. |

**A — młodzież**

> Prawa dłoń przy obrocie przeciwnym do zegara na płaszczyźnie kartki. Jaki zwrot ma strzałka momentu?

**B — student (TTS v4.0)**

> Zwrot M przy dodatniej orientacji płaszczyzny. Wskaż go.

**C — student+ (tom)**

> k wychodzi z kartki. Wskaż zwrot.

_Korekta (A / B / C / interakcja):_

---

### 32.c.05 — Para

| | |
|---|---|
| Lp. | 18 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ czyste kręcenie; ○ sama siła wypadkowa; ○ spoczynek bez momentu; ○ skalar masy. Scena: tablica: Para |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Para nie pcha środka, tylko kręci. |

**A — młodzież**

> Dwie równe siły, przeciwne zwroty, różne linie. Wypadkowa sił jest zerem. Co zostaje?

**B — student (TTS v4.0)**

> Para sił. Wskaż redukcję.

**C — student+ (tom)**

> R = 0, M ≠ 0. Wskaż skutek.

_Korekta (A / B / C / interakcja):_

---

### 32.c.06 — Postępowy

| | |
|---|---|
| Lp. | 19 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ruch postępowy; ○ ruch obrotowy; ○ para sił; ○ dywergencja. Scena: tablica: Postępowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Bryła się przesuwa i nie zmienia orientacji. |

**A — młodzież**

> Każdy punkt bryły ma tę samą prędkość. Jak nazywasz ten ruch?

**B — student (TTS v4.0)**

> Translacja. Wskaż nazwę.

**C — student+ (tom)**

> v(P) = v_C. Wskaż nazwę ruchu.

_Korekta (A / B / C / interakcja):_

---

### 32.c.07 — Obrotowy

| | |
|---|---|
| Lp. | 20 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ruch obrotowy; ○ ruch postępowy; ○ pole skalarne; ○ spoczynek. Scena: tablica: Obrotowy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Punkty dalej od osi jadą szybciej. |

**A — młodzież**

> Prędkość punktu rośnie z odległością od osi. Jak nazywasz ten ruch?

**B — student (TTS v4.0)**

> v = ω × r. Wskaż nazwę.

**C — student+ (tom)**

> Obrót wokół osi. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 32.c.08 — Przez środek

| | |
|---|---|
| Lp. | 21 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ przyspieszenie środka bez kręcenia wokół C; ○ sama para; ○ obrót bez ruchu środka; ○ spoczynek. Scena: tablica: Przez środek |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Brak momentu względem środka, jest siła wypadkowa. |

**A — młodzież**

> Siła przechodzi przez środek masy, innych sił brak. Który ruch dostajesz względem środka?

**B — student (TTS v4.0)**

> M_C = 0. Wskaż ruch.

**C — student+ (tom)**

> Siła zmienia pęd, moment względem C znika. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 32.c.09 — Obok środka

| | |
|---|---|
| Lp. | 22 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ i pchanie środka, i kręcenie; ○ tylko pchanie; ○ tylko skalar; ○ znikają obie części. Scena: tablica: Obok środka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ramię względem środka daje moment. |

**A — młodzież**

> Ta sama siła, linia mija środek masy. Co dochodzi?

**B — student (TTS v4.0)**

> M_C ≠ 0 oraz R ≠ 0. Wskaż opis.

**C — student+ (tom)**

> Torsor względem C ma obie części. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 32.c.10 — Jednostka

| | |
|---|---|
| Lp. | 23 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ N·m; ○ N; ○ kg; ○ J/s. Scena: tablica: Jednostka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła razy ramię. |

**A — młodzież**

> Która jednostka pasuje do momentu siły?

**B — student (TTS v4.0)**

> Wskaż jednostkę M.

**C — student+ (tom)**

> N·m. Wskaż ją.

_Korekta (A / B / C / interakcja):_

---

### 32.c.11 — Podwojenie ramienia

| | |
|---|---|
| Lp. | 24 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rośnie dwukrotnie; ○ maleje dwukrotnie; ○ zostaje; ○ spada do zera. Scena: tablica: Podwojenie ramienia |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Większe ramię, silniejsze kręcenie. |

**A — młodzież**

> Siła ta sama, ramię dwa razy dłuższe, kąt prosty. Co z wartością momentu?

**B — student (TTS v4.0)**

> |M| ∝ h. Wskaż zmianę.

**C — student+ (tom)**

> 2h daje 2|M|. Wskaż wynik.

_Korekta (A / B / C / interakcja):_

---

### 32.c.12 — Para a translacja

| | |
|---|---|
| Lp. | 25 / 25 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ środek nie przyspiesza, bryła zmienia obrót; ○ środek przyspiesza, obrotu brak; ○ oba znikają; ○ środek jedzie po okręgu zawsze. Scena: tablica: Para a translacja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wypadkowa zero nie rozpędza środka. |

**A — młodzież**

> Czysta para działa na swobodną bryłę. Co dzieje się ze środkiem masy?

**B — student (TTS v4.0)**

> R = 0 ⇒ a_C = 0. Wskaż ruch środka.

**C — student+ (tom)**

> Pęd środka zostaje. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 3 — Energia i praca

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `33.1.02` | Energia i praca | Praca jako iloczyn skalarny | goal | `touch-all` | dotknij wszystkie wskazane obiekty (a, b) | tak | tak |
| `33.1.03` | Energia i praca | Energia kinetyczna | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `33.1.04` | Energia i praca | Zapas wysokości | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `33.1.05` | Energia i praca | Suma zapasów | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `33.1.06` | Energia i praca | Kiedy praca jest zero? | goal | `quiz` | wybierz odpowiedź: ✓ Zero; ○ Maksimum; ○ Ujemna, bo zakręt; ○ żadna z tych | tak | tak |
| `33.1.07` | Energia i praca | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `33.8.01` | Energia i praca | Twierdzenie | goal | `quiz` | wybierz odpowiedź: ✓ energii kinetycznej; ○ masy; ○ liczby podpór; ○ samej wysokości zawsze | tak | tak |
| `33.8.02` | Energia i praca | Moc | goal | `quiz` | wybierz odpowiedź: ✓ siła razy prędkość; ○ masa razy wysokość; ○ pęd razy czas; ○ moment razy pole | tak | tak |
| `33.8.03` | Energia i praca | Z pędu | goal | `quiz` | wybierz odpowiedź: ✓ p²/(2m); ○ p/m; ○ mp; ○ p²m | tak | tak |
| `33.8.04` | Energia i praca | Ciężar | goal | `quiz` | wybierz odpowiedź: ✓ różnicy wysokości; ○ kształtu pętli przy powrocie na ten sam poziom; ○ koloru wektora; ○ liczby podpór | tak | tak |
| `33.9.00` | Energia i praca | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ praca, energia kinetyczna, energia potencjalna; ○ dywergencja, rotacja, gradient; ○ przegub, rolka, mur; ○ węzeł, sekcja, pręt | tak | tak |
| `33.c.01` | Ćwiczenia | Praca | goal | `quiz` | wybierz odpowiedź: ✓ 12 J; ○ 7 J; ○ 1 J; ○ 0 J. Scena: tablica: Praca | tak | tak |
| `33.c.02` | Ćwiczenia | Praca zero | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ F razy droga; ○ masa razy g; ○ energia kinetyczna. Scena: tablica: Praca zero | tak | tak |
| `33.c.03` | Ćwiczenia | Energia kinetyczna | goal | `quiz` | wybierz odpowiedź: ✓ 9 J; ○ 6 J; ○ 18 J; ○ 3 J. Scena: tablica: Energia kinetyczna | tak | tak |
| `33.c.04` | Ćwiczenia | Energia położenia | goal | `quiz` | wybierz odpowiedź: ✓ 80 J; ○ 40 J; ○ 8 J; ○ 20 J. Scena: tablica: Energia położenia | tak | tak |
| `33.c.05` | Ćwiczenia | Twierdzenie | goal | `quiz` | wybierz odpowiedź: ✓ zmianie energii kinetycznej; ○ zmianie masy; ○ połowie pędu; ○ momentowi siły. Scena: tablica: Twierdzenie | tak | tak |
| `33.c.06` | Ćwiczenia | Zjazd | goal | `quiz` | wybierz odpowiedź: ✓ rośnie o 20 J; ○ maleje o 20 J; ○ zostaje; ○ rośnie o 10 J. Scena: tablica: Zjazd | tak | tak |
| `33.c.07` | Ćwiczenia | Tarcie | goal | `quiz` | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy mgh. Scena: tablica: Tarcie | tak | tak |
| `33.c.08` | Ćwiczenia | Moc | goal | `quiz` | wybierz odpowiedź: ✓ 10 W; ○ 7 W; ○ 3 W; ○ 2,5 W. Scena: tablica: Moc | tak | tak |
| `33.c.09` | Ćwiczenia | Jednostka | goal | `quiz` | wybierz odpowiedź: ✓ N·m; ○ N; ○ kg·m/s; ○ W·s² tylko jako nazwa siły. Scena: tablica: Jednostka | tak | tak |
| `33.c.10` | Ćwiczenia | Zachowanie | goal | `quiz` | wybierz odpowiedź: ✓ suma energii kinetycznej i potencjalnej; ○ sama wysokość; ○ sama prędkość; ○ pęd zawsze. Scena: tablica: Zachowanie | tak | tak |
| `33.c.11` | Ćwiczenia | W górę | goal | `quiz` | wybierz odpowiedź: ✓ równa się przyrostowi energii potencjalnej; ○ jest zerem, bo prędkość stała; ○ równa się masie; ○ zmniejsza E_p. Scena: tablica: W górę | tak | tak |
| `33.c.12` | Ćwiczenia | Z pędu | goal | `quiz` | wybierz odpowiedź: ✓ p² / (2m); ○ p / m; ○ m p; ○ p² m. Scena: tablica: Z pędu | tak | tak |

### Karty kroków (A / B / C)

### 33.1.02 — Praca jako iloczyn skalarny

| | |
|---|---|
| Lp. | 1 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (a, b) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Praca.** δW = F · dr |
| Po błędzie | — |

**A — młodzież**

> Pchanie przez drogę. Jeśli pchanie i krok są zgodne — robisz robotę. Jeśli w poprzek — zero. Dotknij obu strzałek i ustaw je myślą: to ten sam trik co w preliminariach przy a·b.

**B — student (TTS v4.0)**

> Praca elementarna δW = F · dr. To iloczyn skalarny z modułu 3. Dotknij F i przesunięcia dr.

**C — student+ (tom)**

> δW = F · dr = |F| |dr| cosα. Siła normalna do toru nie wykonuje pracy. Dotknij F oraz dr.

_Korekta (A / B / C / interakcja):_

---

### 33.1.03 — Energia kinetyczna

| | |
|---|---|
| Lp. | 2 / 23 |
| Sekcja | Energia i praca |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Energia kinetyczna.** E_k = ½ m v² |
| Po błędzie | — |

**A — młodzież**

> Zapas jazdy: im szybciej i ciężej, tym większy. Praca wypadkowa ten zapas powiększa albo pomniejsza.

**B — student (TTS v4.0)**

> Twierdzenie o energii kinetycznej: W_Σ = ΔE_k, gdzie E_k = ½ m v² (punkt).

**C — student+ (tom)**

> dE_k = F · dr. Dla punktu E_k = ½ m v² = p² / (2m). Siły więzów idealnych (v ⟂ R) nie pracują.

_Korekta (A / B / C / interakcja):_

---

### 33.1.04 — Zapas wysokości

| | |
|---|---|
| Lp. | 3 / 23 |
| Sekcja | Energia i praca |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | E_p = m g h |
| Po błędzie | — |

**A — młodzież**

> Ciężarek na górce ma zapas: może zamienić wysokość na jazdę. Żółta strzałka w dół to ciężar, droga w dół zwiększa jazdę.

**B — student (TTS v4.0)**

> Siła ciężkości jest zachowawcza: E_p = m g h (przy stałym g, oś w górę). W = −ΔE_p.

**C — student+ (tom)**

> Pole zachowawcze ⇔ F = −∇E_p ⇔ ∮ F·dr = 0. Ciężar jednorodny: E_p = m g y.

_Korekta (A / B / C / interakcja):_

---

### 33.1.05 — Suma zapasów

| | |
|---|---|
| Lp. | 4 / 23 |
| Sekcja | Energia i praca |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Energia mechaniczna.** E_k + E_p = const |
| Po błędzie | — |

**A — młodzież**

> Gdy działa tylko ciężar (albo sprężyna), suma zapasu jazdy i zapasu wysokości zostaje. Tarcie tę sumę zjada.

**B — student (TTS v4.0)**

> Zasada zachowania energii mechanicznej: E_k + E_p = const, gdy pracują wyłącznie siły zachowawcze.

**C — student+ (tom)**

> d(E_k + E_p) = δW_nc. Tarcie kinetyczne, opór: W_nc < 0. Więzy idealne: W_nc = 0.

_Korekta (A / B / C / interakcja):_

---

### 33.1.06 — Kiedy praca jest zero?

| | |
|---|---|
| Lp. | 5 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Zero; ○ Maksimum; ○ Ujemna, bo zakręt; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | F · dr = 0 |
| Po błędzie | cos 90° = 0. Siła dośrodkowa na okręgu nie zmienia E_k. |

**A — młodzież**

> Pchanie jest, krok jest, ale strzałki są prostopadłe. Czy wykonano robotę?

**B — student (TTS v4.0)**

> F ⟂ dr. Ile wynosi δW = F · dr?

**C — student+ (tom)**

> Iloczyn skalarny siły i przesunięcia przy α = 90°:

_Korekta (A / B / C / interakcja):_

---

### 33.1.07 — Domknięcie

| | |
|---|---|
| Lp. | 6 / 23 |
| Sekcja | Energia i praca |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Robota to pchanie wzdłuż kroku. Zapas jazdy i zapas wysokości potrafią się wymieniać. To cztery rozdziały laboratorium: strzałki, spoczynek, jazda, przyczyny jazdy.

**B — student (TTS v4.0)**

> W = F·dr, E_k, E_p, zachowanie gdy brak pracy niezachowawczej. Kurs: preliminaria → statyka → kinematyka → dynamika.

**C — student+ (tom)**

> Praca jest 1-formą na przesunięciu. Energia mechaniczna jest całką pierwszą przy siłach potencjalnych. Tu zamykamy mapę czterech rozdziałów.

_Korekta (A / B / C / interakcja):_

---

### 33.8.01 — Twierdzenie

| | |
|---|---|
| Lp. | 7 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ energii kinetycznej; ○ masy; ○ liczby podpór; ○ samej wysokości zawsze |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Praca rozpędza albo hamuje. |

**A — młodzież**

> Praca wypadkowej na punkcie równa się zmianie…

**B — student (TTS v4.0)**

> W_net = ΔE_k. Wskaż wielkość.

**C — student+ (tom)**

> Twierdzenie o pracy i energii. Wskaż wielkość.

_Korekta (A / B / C / interakcja):_

---

### 33.8.02 — Moc

| | |
|---|---|
| Lp. | 8 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ siła razy prędkość; ○ masa razy wysokość; ○ pęd razy czas; ○ moment razy pole |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zgodne strzałki: mnożysz wartości. |

**A — młodzież**

> Siła zgodna z prędkością. Moc liczysz jako…

**B — student (TTS v4.0)**

> P = F · v. Wskaż iloczyn.

**C — student+ (tom)**

> Praca na jednostkę czasu. Wskaż iloczyn.

_Korekta (A / B / C / interakcja):_

---

### 33.8.03 — Z pędu

| | |
|---|---|
| Lp. | 9 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ p²/(2m); ○ p/m; ○ mp; ○ p²m |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw prędkość p/m. |

**A — młodzież**

> Który wzór daje energię kinetyczną z pędu i masy?

**B — student (TTS v4.0)**

> Wskaż E_k(p).

**C — student+ (tom)**

> E_k = p²/(2m). Wskaż wzór.

_Korekta (A / B / C / interakcja):_

---

### 33.8.04 — Ciężar

| | |
|---|---|
| Lp. | 10 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ różnicy wysokości; ○ kształtu pętli przy powrocie na ten sam poziom; ○ koloru wektora; ○ liczby podpór |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczy się start i meta w pionie. |

**A — młodzież**

> Praca ciężaru między dwoma wysokościami zależy od…

**B — student (TTS v4.0)**

> W = −Δ(mgy). Wskaż wielkość.

**C — student+ (tom)**

> Pole zachowawcze. Wskaż wielkość.

_Korekta (A / B / C / interakcja):_

---

### 33.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 11 / 23 |
| Sekcja | Energia i praca |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ praca, energia kinetyczna, energia potencjalna; ○ dywergencja, rotacja, gradient; ○ przegub, rolka, mur; ○ węzeł, sekcja, pręt |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Praca przenosi energię. |

**A — młodzież**

> Która trójka jest z tej lekcji?

**B — student (TTS v4.0)**

> Wskaż zestaw.

**C — student+ (tom)**

> Praca, energia kinetyczna, energia potencjalna. Wskaż zestaw.

_Korekta (A / B / C / interakcja):_

---

### 33.c.01 — Praca

| | |
|---|---|
| Lp. | 12 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 12 J; ○ 7 J; ○ 1 J; ○ 0 J. Scena: tablica: Praca |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zgodne zwroty: mnożysz wartości. |

**A — młodzież**

> Siła 4 N w prawo, przesunięcie 3 m w prawo. Jaka jest praca?

**B — student (TTS v4.0)**

> Oblicz W = F · dr.

**C — student+ (tom)**

> 4 · 3 = 12 J. Wskaż pracę.

_Korekta (A / B / C / interakcja):_

---

### 33.c.02 — Praca zero

| | |
|---|---|
| Lp. | 13 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ F razy droga; ○ masa razy g; ○ energia kinetyczna. Scena: tablica: Praca zero |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła prostopadła do drogi nie pracuje. |

**A — młodzież**

> Siła jest pionowa, przesunięcie poziome. Jaka jest praca tej siły?

**B — student (TTS v4.0)**

> F · dr = 0 przy kącie prostym. Wskaż pracę.

**C — student+ (tom)**

> cos 90° = 0. Wskaż W.

_Korekta (A / B / C / interakcja):_

---

### 33.c.03 — Energia kinetyczna

| | |
|---|---|
| Lp. | 14 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 9 J; ○ 6 J; ○ 18 J; ○ 3 J. Scena: tablica: Energia kinetyczna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Najpierw kwadrat prędkości, potem połowa iloczynu z masą. |

**A — młodzież**

> Masa 2 kg, prędkość 3 m/s. Jaka jest energia kinetyczna?

**B — student (TTS v4.0)**

> Oblicz E_k = mv²/2.

**C — student+ (tom)**

> 2 · 9 / 2 = 9 J. Wskaż E_k.

_Korekta (A / B / C / interakcja):_

---

### 33.c.04 — Energia położenia

| | |
|---|---|
| Lp. | 15 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 80 J; ○ 40 J; ○ 8 J; ○ 20 J. Scena: tablica: Energia położenia |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Blisko Ziemi zapas wysokości to mgy. |

**A — młodzież**

> Masa 2 kg, g = 10 m/s², wysokość 4 m nad poziomem zerowym. Jaka jest energia potencjalna ciężkości?

**B — student (TTS v4.0)**

> Oblicz E_p = mgy.

**C — student+ (tom)**

> 2 · 10 · 4 = 80 J. Wskaż E_p.

_Korekta (A / B / C / interakcja):_

---

### 33.c.05 — Twierdzenie

| | |
|---|---|
| Lp. | 16 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zmianie energii kinetycznej; ○ zmianie masy; ○ połowie pędu; ○ momentowi siły. Scena: tablica: Twierdzenie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Praca rozpędza albo hamuje. |

**A — młodzież**

> Praca wypadkowej na punkcie równa się…

**B — student (TTS v4.0)**

> Wskaż twierdzenie o pracy i energii.

**C — student+ (tom)**

> W_net = ΔE_k. Wskaż związek.

_Korekta (A / B / C / interakcja):_

---

### 33.c.06 — Zjazd

| | |
|---|---|
| Lp. | 17 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rośnie o 20 J; ○ maleje o 20 J; ○ zostaje; ○ rośnie o 10 J. Scena: tablica: Zjazd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Suma E_k + E_p zostaje. |

**A — młodzież**

> Ciało zjeżdża bez tarcia. Energia potencjalna maleje o 20 J. Co dzieje się z kinetyczną, gdy innych prac brak?

**B — student (TTS v4.0)**

> Zasada zachowania energii mechanicznej. Wskaż ΔE_k.

**C — student+ (tom)**

> ΔE_k = −ΔE_p. Wskaż zmianę.

_Korekta (A / B / C / interakcja):_

---

### 33.c.07 — Tarcie

| | |
|---|---|
| Lp. | 18 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ujemny; ○ dodatni; ○ zero; ○ równy mgh. Scena: tablica: Tarcie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Tarcie zabiera energię mechaniczną. |

**A — młodzież**

> Tarcie kinetyczne jest przeciw prędkości. Jaki znak ma jego praca na drodze ruchu?

**B — student (TTS v4.0)**

> W_tarc < 0. Wskaż znak.

**C — student+ (tom)**

> Siła przeciwna do dr. Wskaż znak pracy.

_Korekta (A / B / C / interakcja):_

---

### 33.c.08 — Moc

| | |
|---|---|
| Lp. | 19 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 10 W; ○ 7 W; ○ 3 W; ○ 2,5 W. Scena: tablica: Moc |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Moc to praca na jednostkę czasu, tu siła razy prędkość. |

**A — młodzież**

> Siła 5 N zgodna z prędkością 2 m/s. Jaka jest moc?

**B — student (TTS v4.0)**

> Oblicz P = F · v.

**C — student+ (tom)**

> 10 W. Wskaż moc.

_Korekta (A / B / C / interakcja):_

---

### 33.c.09 — Jednostka

| | |
|---|---|
| Lp. | 20 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ N·m; ○ N; ○ kg·m/s; ○ W·s² tylko jako nazwa siły. Scena: tablica: Jednostka |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Praca to siła razy droga przy zgodnych zwrotach. |

**A — młodzież**

> Która jednostka jest dżulem pracy?

**B — student (TTS v4.0)**

> Wskaż J.

**C — student+ (tom)**

> J = N·m. Wskaż zapis.

_Korekta (A / B / C / interakcja):_

---

### 33.c.10 — Zachowanie

| | |
|---|---|
| Lp. | 21 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ suma energii kinetycznej i potencjalnej; ○ sama wysokość; ○ sama prędkość; ○ pęd zawsze. Scena: tablica: Zachowanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jeden zapas przechodzi w drugi. |

**A — młodzież**

> Tylko ciężar pracuje, poziom zerowy ustalony. Co jest stałe?

**B — student (TTS v4.0)**

> E_k + E_p. Wskaż wielkość.

**C — student+ (tom)**

> Siła ciężkości jest zachowawcza. Wskaż stałą.

_Korekta (A / B / C / interakcja):_

---

### 33.c.11 — W górę

| | |
|---|---|
| Lp. | 22 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ równa się przyrostowi energii potencjalnej; ○ jest zerem, bo prędkość stała; ○ równa się masie; ○ zmniejsza E_p. Scena: tablica: W górę |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Stała prędkość: twoja praca idzie w wysokość, ciężar oddaje ujemną. |

**A — młodzież**

> Podnosisz ciało ze stałą prędkością. Praca twojej siły względem energii potencjalnej…

**B — student (TTS v4.0)**

> W_ty = ΔE_p przy ΔE_k = 0. Wskaż związek.

**C — student+ (tom)**

> Przyrost wysokości magazynuje pracę. Wskaż związek.

_Korekta (A / B / C / interakcja):_

---

### 33.c.12 — Z pędu

| | |
|---|---|
| Lp. | 23 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ p² / (2m); ○ p / m; ○ m p; ○ p² m. Scena: tablica: Z pędu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | v = p/m, potem mv²/2. |

**A — młodzież**

> Znasz pęd p i masę m. Który wzór daje energię kinetyczną?

**B — student (TTS v4.0)**

> Wskaż E_k(p).

**C — student+ (tom)**

> E_k = p²/(2m). Wskaż wzór.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 4 — Pęd, siła i energia

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `34.1.02` | Pęd, siła i energia | p = m v | goal | `touch` | dotknij wskazany obiekt (id: p) | tak | tak |
| `34.1.03` | Pęd, siła i energia | Siła zmienia pęd | goal | `touch` | dotknij wskazany obiekt (id: F) | tak | tak |
| `34.1.04` | Pęd, siła i energia | Gdy sił wypadkowych brak | goal | `touch-all` | dotknij wszystkie wskazane obiekty (p1, p2) | tak | tak |
| `34.1.05` | Pęd, siła i energia | Co jest zachowane? | goal | `quiz` | wybierz odpowiedź: ✓ Suma pędów p₁ + p₂; ○ Suma prędkości v₁ + v₂ (zawsze); ○ Każdy pęd osobno; ○ żadna z tych | tak | tak |
| `34.1.06` | Pęd, siła i energia | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `34.8.01` | Pęd, siła i energia | Popęd | goal | `quiz` | wybierz odpowiedź: ✓ popęd; ○ praca; ○ energia potencjalna; ○ ramię | tak | tak |
| `34.8.02` | Pęd, siła i energia | Dwa rachunki | goal | `quiz` | wybierz odpowiedź: ✓ pęd; ○ wysokość zawsze; ○ masę; ○ rząd tensora | tak | tak |
| `34.8.03` | Pęd, siła i energia | Most wzorem | goal | `quiz` | wybierz odpowiedź: ✓ p²/(2m); ○ p m; ○ F × p; ○ m/p | tak | tak |
| `34.8.04` | Pęd, siła i energia | Trzy słowa | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Związek | tak | tak |
| `34.9.00` | Pęd, siła i energia | Izolacja | goal | `quiz` | wybierz odpowiedź: ✓ zostaje stały; ○ zawsze rośnie; ○ równa się energii potencjalnej; ○ znika | tak | tak |
| `34.c.01` | Ćwiczenia | Definicja pędu | goal | `quiz` | wybierz odpowiedź: ✓ 8 kg·m/s w prawo; ○ 2 kg·m/s; ○ 8 w lewo; ○ 6 J. Scena: tablica: Definicja pędu | tak | tak |
| `34.c.02` | Ćwiczenia | Siła i pęd | goal | `quiz` | wybierz odpowiedź: ✓ tempu zmiany pędu; ○ samemu pędowi; ○ energii kinetycznej; ○ masie razy prędkość bez zmiany. Scena: tablica: Siła i pęd | tak | tak |
| `34.c.03` | Ćwiczenia | Popęd | goal | `quiz` | wybierz odpowiedź: ✓ 12 N·s; ○ 7 N·s; ○ 0,75 N·s; ○ 12 J. Scena: tablica: Popęd | tak | tak |
| `34.c.04` | Ćwiczenia | Zmiana pędu | goal | `quiz` | wybierz odpowiedź: ✓ 12 kg·m/s w prawo; ○ 0; ○ 12 w lewo; ○ 6 J. Scena: tablica: Zmiana pędu | tak | tak |
| `34.c.05` | Ćwiczenia | Izolacja | goal | `quiz` | wybierz odpowiedź: ✓ pęd całkowity; ○ energia potencjalna każdego punktu; ○ położenie środka; ○ moment każdej siły. Scena: tablica: Izolacja | tak | tak |
| `34.c.06` | Ćwiczenia | Energia z pędu | goal | `quiz` | wybierz odpowiedź: ✓ 9 J; ○ 18 J; ○ 3 J; ○ 6 J. Scena: tablica: Energia z pędu | tak | tak |
| `34.c.07` | Ćwiczenia | Praca a popęd | goal | `quiz` | wybierz odpowiedź: ✓ praca zmienia energię, popęd zmienia pęd; ○ obie zmieniają tylko masę; ○ popęd zmienia wysokość, praca pęd; ○ to ta sama całka. Scena: tablica: Praca a popęd | tak | tak |
| `34.c.08` | Ćwiczenia | Ta sama siła | goal | `quiz` | wybierz odpowiedź: ✓ rośnie; ○ maleje; ○ zostaje zerem; ○ zmienia masę. Scena: tablica: Ta sama siła | tak | tak |
| `34.c.09` | Ćwiczenia | Odbicie | goal | `quiz` | wybierz odpowiedź: ✓ −2p; ○ 0; ○ +p; ○ p/2. Scena: tablica: Odbicie | tak | tak |
| `34.c.10` | Ćwiczenia | Dwie masy | goal | `quiz` | wybierz odpowiedź: ✓ pęd układu, energia kinetyczna zwykle maleje; ○ energia kinetyczna, pęd zwykle znika; ○ masa pojedynczego ciała; ○ moment względem każdego punktu zawsze. Scena: tablica: Dwie masy | tak | tak |
| `34.c.11` | Ćwiczenia | Moc i pęd | goal | `quiz` | wybierz odpowiedź: ✓ moc równa się tempu zmiany energii kinetycznej; ○ moc równa się pędowi; ○ popęd równa się wysokości; ○ siła równa się energii. Scena: tablica: Moc i pęd | tak | tak |
| `34.c.12` | Ćwiczenia | Jednostka pędu | goal | `quiz` | wybierz odpowiedź: ✓ kg·m/s; ○ kg·m²/s²; ○ N·m; ○ kg. Scena: tablica: Jednostka pędu | tak | tak |

### Karty kroków (A / B / C)

### 34.1.02 — p = m v

| | |
|---|---|
| Lp. | 1 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: p) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | p = m v |
| Po błędzie | — |

**A — młodzież**

> Różowa strzałka to rozpęd: masa razy jazda. Cięższy pionek przy tej samej jeździe ma większy rozpęd. Dotknij p.

**B — student (TTS v4.0)**

> Pęd punktu p = m v. Ma kierunek prędkości. Dotknij p.

**C — student+ (tom)**

> p = m v jest wektorem w T* związanym z ruchem. W II zasadzie F = ṗ (gdy m = const, F = m a). Dotknij p.

_Korekta (A / B / C / interakcja):_

---

### 34.1.03 — Siła zmienia pęd

| | |
|---|---|
| Lp. | 2 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: F) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Twierdzenie o pędzie.** F = dp/dt |
| Po błędzie | — |

**A — młodzież**

> Pchanie nie „trzyma prędkości” — zmienia rozpęd. Im dłużej pchasz, tym większa zmiana. Dotknij F.

**B — student (TTS v4.0)**

> II zasada w postaci pędu: ΣF = dp/dt. Popęd ∫F dt = Δp. Dotknij F.

**C — student+ (tom)**

> Popęd elementarny dS = F dt = dp. Dla siły stałej S = F Δt = Δp. Dotknij F.

_Korekta (A / B / C / interakcja):_

---

### 34.1.04 — Gdy sił wypadkowych brak

| | |
|---|---|
| Lp. | 3 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (p1, p2) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | p₁ + p₂ = 0 |
| Po błędzie | — |

**A — młodzież**

> Nikt nie pcha z zewnątrz — rozpęd całego zestawu zostaje. Dwa pionki mogą się odepchnąć, strzałki rozpędu są przeciwne. Dotknij obu.

**B — student (TTS v4.0)**

> Gdy ΣF_zewn = 0, pęd układu jest zachowany. Wewnętrzne akcja–reakcja znoszą się (III zasada). Dotknij p₁ i p₂.

**C — student+ (tom)**

> Zasada zachowania pędu: Ṗ = F_zewn. Izolowany układ: P = const. Dotknij pędów obu punktów.

_Korekta (A / B / C / interakcja):_

---

### 34.1.05 — Co jest zachowane?

| | |
|---|---|
| Lp. | 4 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ Suma pędów p₁ + p₂; ○ Suma prędkości v₁ + v₂ (zawsze); ○ Każdy pęd osobno; ○ żadna z tych |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zachowany jest pęd układu, nie prędkości (masy mogą być różne) i nie pęd każdego z osobna. |

**A — młodzież**

> Dwa pionki na lodzie odpychają się. Brak tarcia, brak pchania z zewnątrz. Co zostaje takie samo?

**B — student (TTS v4.0)**

> Układ izolowany dwóch punktów. Która wielkość wektorowa jest stała?

**C — student+ (tom)**

> F_zewn = 0. Całka pierwsza ruchu to:

_Korekta (A / B / C / interakcja):_

---

### 34.1.06 — Domknięcie

| | |
|---|---|
| Lp. | 5 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Rozpęd = masa × jazda. Pchanie zmienia rozpęd. Bez pchania z zewnątrz suma rozpędów stoi. Dalej: pchanie przez drogę — praca i zapasy.

**B — student (TTS v4.0)**

> p = mv, F = ṗ, zachowanie przy F_zewn = 0. Następna lekcja: praca F·dr i energia.

**C — student+ (tom)**

> Pęd jest addytywny. Energia kinetyczna — nie w ten sam sposób przy zderzeniach. To rozdział pracy i energii.

_Korekta (A / B / C / interakcja):_

---

### 34.8.01 — Popęd

| | |
|---|---|
| Lp. | 6 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ popęd; ○ praca; ○ energia potencjalna; ○ ramię |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Popęd zmienia pęd. |

**A — młodzież**

> Stała siła razy czas jej działania to…

**B — student (TTS v4.0)**

> J = F Δt = Δp. Wskaż nazwę.

**C — student+ (tom)**

> Całka siły po czasie. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 34.8.02 — Dwa rachunki

| | |
|---|---|
| Lp. | 7 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pęd; ○ wysokość zawsze; ○ masę; ○ rząd tensora |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Czas prowadzi do pędu, droga do energii. |

**A — młodzież**

> Całka siły po drodze zmienia energię. Całka siły po czasie zmienia…

**B — student (TTS v4.0)**

> Wskaż wielkość.

**C — student+ (tom)**

> ∫F dt = Δp. Wskaż wielkość.

_Korekta (A / B / C / interakcja):_

---

### 34.8.03 — Most wzorem

| | |
|---|---|
| Lp. | 8 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ p²/(2m); ○ p m; ○ F × p; ○ m/p |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Jedna wielkość wychodzi z drugiej przy znanej masie. |

**A — młodzież**

> Który wzór trzyma pęd i energię kinetyczną razem?

**B — student (TTS v4.0)**

> Wskaż E_k.

**C — student+ (tom)**

> p²/(2m). Wskaż wzór.

_Korekta (A / B / C / interakcja):_

---

### 34.8.04 — Trzy słowa

| | |
|---|---|
| Lp. | 9 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Związek |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Siła jest tempem zmiany pędu. Jej praca jest tempem zbierania energii wzdłuż drogi, a moc jest F · v. Idź dalej.

**B — student (TTS v4.0)**

> F = dp/dt, W = ∫ F·dr, P = F·v. Idź dalej.

**C — student+ (tom)**

> dE_k/dt = v · dp/dt przy stałej masie. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 34.9.00 — Izolacja

| | |
|---|---|
| Lp. | 10 / 22 |
| Sekcja | Pęd, siła i energia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zostaje stały; ○ zawsze rośnie; ○ równa się energii potencjalnej; ○ znika |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siły wewnętrzne znoszą się parami. |

**A — młodzież**

> Brak sił zewnętrznych. Pęd układu…

**B — student (TTS v4.0)**

> Zasada zachowania pędu. Wskaż los pędu.

**C — student+ (tom)**

> ΣF_zewn = 0. Wskaż los pędu.

_Korekta (A / B / C / interakcja):_

---

### 34.c.01 — Definicja pędu

| | |
|---|---|
| Lp. | 11 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 8 kg·m/s w prawo; ○ 2 kg·m/s; ○ 8 w lewo; ○ 6 J. Scena: tablica: Definicja pędu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pęd ma zwrot prędkości. |

**A — młodzież**

> Masa 2 kg, prędkość 4 m/s w prawo. Jaki jest pęd?

**B — student (TTS v4.0)**

> Oblicz p = mv.

**C — student+ (tom)**

> 8 kg·m/s w prawo. Wskaż pęd.

_Korekta (A / B / C / interakcja):_

---

### 34.c.02 — Siła i pęd

| | |
|---|---|
| Lp. | 12 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ tempu zmiany pędu; ○ samemu pędowi; ○ energii kinetycznej; ○ masie razy prędkość bez zmiany. Scena: tablica: Siła i pęd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła mówi, jak szybko pęd się zmienia. |

**A — młodzież**

> Wypadkowa siła równa się…

**B — student (TTS v4.0)**

> Wskaż II zasadę w postaci pędu.

**C — student+ (tom)**

> F = dp/dt. Wskaż zapis.

_Korekta (A / B / C / interakcja):_

---

### 34.c.03 — Popęd

| | |
|---|---|
| Lp. | 13 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 12 N·s; ○ 7 N·s; ○ 0,75 N·s; ○ 12 J. Scena: tablica: Popęd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Popęd to siła razy czas, gdy siła jest stała. |

**A — młodzież**

> Stała siła 3 N działa przez 4 s. Jaki jest popęd?

**B — student (TTS v4.0)**

> Oblicz J = F Δt.

**C — student+ (tom)**

> 12 N·s. Wskaż popęd.

_Korekta (A / B / C / interakcja):_

---

### 34.c.04 — Zmiana pędu

| | |
|---|---|
| Lp. | 14 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 12 kg·m/s w prawo; ○ 0; ○ 12 w lewo; ○ 6 J. Scena: tablica: Zmiana pędu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Popęd równa się przyrostowi pędu. |

**A — młodzież**

> Popęd wynosi 12 N·s w prawo, pęd początkowy zero. Jaki jest pęd końcowy?

**B — student (TTS v4.0)**

> J = Δp. Wskaż p_2.

**C — student+ (tom)**

> 12 kg·m/s w prawo. Wskaż pęd.

_Korekta (A / B / C / interakcja):_

---

### 34.c.05 — Izolacja

| | |
|---|---|
| Lp. | 15 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pęd całkowity; ○ energia potencjalna każdego punktu; ○ położenie środka; ○ moment każdej siły. Scena: tablica: Izolacja |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siły wewnętrzne znoszą się parami. |

**A — młodzież**

> Na układ nie działają siły zewnętrzne. Co jest stałe?

**B — student (TTS v4.0)**

> Zasada zachowania pędu. Wskaż wielkość.

**C — student+ (tom)**

> Σ F_zewn = 0 ⇒ P = const. Wskaż wielkość.

_Korekta (A / B / C / interakcja):_

---

### 34.c.06 — Energia z pędu

| | |
|---|---|
| Lp. | 16 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 9 J; ○ 18 J; ○ 3 J; ○ 6 J. Scena: tablica: Energia z pędu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kwadrat pędu podziel przez dwa razy masę. |

**A — młodzież**

> p = 6 kg·m/s, m = 2 kg. Jaka jest energia kinetyczna?

**B — student (TTS v4.0)**

> Oblicz p²/(2m).

**C — student+ (tom)**

> 36 / 4 = 9 J. Wskaż E_k.

_Korekta (A / B / C / interakcja):_

---

### 34.c.07 — Praca a popęd

| | |
|---|---|
| Lp. | 17 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ praca zmienia energię, popęd zmienia pęd; ○ obie zmieniają tylko masę; ○ popęd zmienia wysokość, praca pęd; ○ to ta sama całka. Scena: tablica: Praca a popęd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W jednej całce jest droga, w drugiej czas. |

**A — młodzież**

> Które zdanie rozdziela pracę i popęd?

**B — student (TTS v4.0)**

> Wskaż parę całek.

**C — student+ (tom)**

> ∫ F·dr zmienia energię, ∫ F dt zmienia pęd. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 34.c.08 — Ta sama siła

| | |
|---|---|
| Lp. | 18 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rośnie; ○ maleje; ○ zostaje zerem; ○ zmienia masę. Scena: tablica: Ta sama siła |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Więcej czasu, większa zmiana pędu. |

**A — młodzież**

> Ta sama siła działa dłużej. Popęd…

**B — student (TTS v4.0)**

> J = ∫ F dt. Wskaż zmianę.

**C — student+ (tom)**

> Dłuższy czas zwiększa popęd przy zgodnym F. Wskaż zmianę.

_Korekta (A / B / C / interakcja):_

---

### 34.c.09 — Odbicie

| | |
|---|---|
| Lp. | 19 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ −2p; ○ 0; ○ +p; ○ p/2. Scena: tablica: Odbicie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Od +p do −p trzeba odjąć dwa p. |

**A — młodzież**

> Piłka odbija się od ściany, wartość pędu ta sama, zwrot przeciwny. Jaki jest popęd ściany na piłkę, jeśli pęd wpadający to +p?

**B — student (TTS v4.0)**

> Δp = −p − (+p) = −2p. Wskaż popęd.

**C — student+ (tom)**

> Zmiana pędu jest popędem. Wskaż go.

_Korekta (A / B / C / interakcja):_

---

### 34.c.10 — Dwie masy

| | |
|---|---|
| Lp. | 20 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pęd układu, energia kinetyczna zwykle maleje; ○ energia kinetyczna, pęd zwykle znika; ○ masa pojedynczego ciała; ○ moment względem każdego punktu zawsze. Scena: tablica: Dwie masy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siły sklejenia są wewnętrzne dla pędu. |

**A — młodzież**

> Dwa ciała sklejają się na lodzie bez tarcia. Co zostaje?

**B — student (TTS v4.0)**

> Zderzenie niesprężyste izolowane. Wskaż zachowaną wielkość.

**C — student+ (tom)**

> Pęd tak, energia kinetyczna zwykle nie. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 34.c.11 — Moc i pęd

| | |
|---|---|
| Lp. | 21 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ moc równa się tempu zmiany energii kinetycznej; ○ moc równa się pędowi; ○ popęd równa się wysokości; ○ siła równa się energii. Scena: tablica: Moc i pęd |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | To most między siłą, pędem i energią. |

**A — młodzież**

> Moc F · v przy stałej masie da się związać z pędem. Który zapis jest poprawny?

**B — student (TTS v4.0)**

> P = F · v = v · dp/dt. Wskaż równość.

**C — student+ (tom)**

> d/dt (p²/(2m)) = (p/m) · dp/dt. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 34.c.12 — Jednostka pędu

| | |
|---|---|
| Lp. | 22 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ kg·m/s; ○ kg·m²/s²; ○ N·m; ○ kg. Scena: tablica: Jednostka pędu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Masa razy prędkość. |

**A — młodzież**

> Która jednostka pasuje do pędu?

**B — student (TTS v4.0)**

> Wskaż jednostkę p.

**C — student+ (tom)**

> kg·m/s, to samo co N·s. Wskaż ją.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 5 — Pole siłowe — grawitacja

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `28.4.01` | Pole grawitacyjne | Siła zachowawcza | goal | `touch-all` | dotknij wszystkie wskazane obiekty (iso, gradV, F) | tak | tak |
| `28.4.02` | Pole grawitacyjne | Quiz: −∇V | goal | `quiz` | wybierz odpowiedź: ○ zgodnie z wektorem ∇V; ○ prostopadle do ∇V; ✓ przeciwnie do ∇V; ○ zawsze pionowo, niezależnie od V | tak | tak |
| `35.1.01` | Pole grawitacyjne | Ciężar | goal | `touch` | dotknij wskazany obiekt (id: G). Scena: tablica: Ciężar | tak | tak |
| `35.1.02` | Pole grawitacyjne | Pole, nie ciało | goal | `quiz` | wybierz odpowiedź: ✓ polem wektorowym; ○ masą ciała; ○ skalarem temperatury; ○ podporą | tak | tak |
| `35.1.03` | Pole grawitacyjne | Dwie masy | goal | `quiz` | wybierz odpowiedź: ✓ zostaje, ciężar rośnie; ○ też rośnie dwa razy; ○ spada do zera; ○ zmienia zwrot | tak | tak |
| `35.1.04` | Pole grawitacyjne | Zapas wysokości | goal | `quiz` | wybierz odpowiedź: ✓ w dół; ○ w górę; ○ wzdłuż osi x; ○ po okręgu | tak | tak |
| `35.1.05` | Pole grawitacyjne | Droga | goal | `quiz` | wybierz odpowiedź: ✓ zależy od różnicy wysokości; ○ zależy od kształtu pętli wracającej na ten sam poziom; ○ zawsze równa się pędowi; ○ znika przy każdym ruchu | tak | tak |
| `35.1.06` | Pole grawitacyjne | Daleko od środka | goal | `quiz` | wybierz odpowiedź: ✓ 1/r²; ○ r; ○ stała także bardzo daleko; ○ 1/r | tak | tak |
| `35.1.07` | Pole grawitacyjne | Zwrot dalekiego pola | goal | `quiz` | wybierz odpowiedź: ✓ zbiegają się ku masie; ○ uciekają od masy; ○ leżą na poziomicach; ○ są zerowe wszędzie | tak | tak |
| `35.9.00` | Pole grawitacyjne | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ ciężar jest polem sił, a przy powierzchni ma potencjał mgy; ○ ciężar jest skalarem; ○ g jest rotacją temperatury; ○ praca na pętli równa się mg razy obwód | tak | tak |
| `35.c.01` | Ćwiczenia | Ciężar | goal | `quiz` | wybierz odpowiedź: ✓ 20 N w dół; ○ 20 N w górę; ○ 2 N w dół; ○ 12 N w dół. Scena: tablica: Ciężar | tak | tak |
| `35.c.02` | Ćwiczenia | Pole | goal | `quiz` | wybierz odpowiedź: ✓ pole wektorowe ciężkości; ○ pole skalarne masy; ○ tensor naprężenia; ○ moment pary. Scena: tablica: Pole | tak | tak |
| `35.c.03` | Ćwiczenia | Potencjał | goal | `quiz` | wybierz odpowiedź: ✓ w dół; ○ w górę; ○ w bok; ○ ku rosnącemu x. Scena: tablica: Potencjał | tak | tak |
| `35.c.04` | Ćwiczenia | Praca pola | goal | `quiz` | wybierz odpowiedź: ✓ 40 J; ○ −40 J; ○ 20 J; ○ 0 J. Scena: tablica: Praca pola | tak | tak |
| `35.c.05` | Ćwiczenia | Niezależność od drogi | goal | `quiz` | wybierz odpowiedź: ✓ zależy od różnicy wysokości, nie od kształtu drogi; ○ zależy od długości każdej pętli; ○ zawsze jest zerem; ○ równa się pędowi. Scena: tablica: Niezależność od drogi | tak | tak |
| `35.c.06` | Ćwiczenia | Pętla | goal | `quiz` | wybierz odpowiedź: ✓ zero; ○ mg razy obwód; ○ zawsze ujemna; ○ równa energii kinetycznej. Scena: tablica: Pętla | tak | tak |
| `35.c.07` | Ćwiczenia | Newton grawitacji | goal | `quiz` | wybierz odpowiedź: ✓ 1/r²; ○ r; ○ stała wszędzie, także daleko; ○ 1/r. Scena: tablica: Newton grawitacji | tak | tak |
| `35.c.08` | Ćwiczenia | Zwrot dalekiego pola | goal | `quiz` | wybierz odpowiedź: ✓ zbiegają się ku masie; ○ uciekają od masy; ○ krążą po okręgach; ○ są styczne do poziomic. Scena: tablica: Zwrot dalekiego pola | tak | tak |
| `35.c.09` | Ćwiczenia | Masa próbna | goal | `quiz` | wybierz odpowiedź: ✓ zostaje takie samo, ciężar rośnie dwukrotnie; ○ też rośnie dwukrotnie; ○ spada do zera; ○ zmienia zwrot. Scena: tablica: Masa próbna | tak | tak |
| `35.c.10` | Ćwiczenia | Zachowawcze | goal | `quiz` | wybierz odpowiedź: ✓ istnieje energia potencjalna mgy; ○ rotacja pola jest równa g; ○ praca na pętli równa się mgh; ○ siła jest prostopadła do g. Scena: tablica: Zachowawcze | tak | tak |
| `35.c.11` | Ćwiczenia | Znak potencjału | goal | `quiz` | wybierz odpowiedź: ✓ rośnie; ○ maleje; ○ zostaje zerem; ○ równa się pędowi. Scena: tablica: Znak potencjału | tak | tak |
| `35.c.12` | Ćwiczenia | Jednorodność | goal | `quiz` | wybierz odpowiedź: ✓ ma ten sam zwrot i prawie tę samą wartość; ○ na suficie jest zerem; ○ na stole wskazuje w górę; ○ jest polem skalarnym. Scena: tablica: Jednorodność | tak | tak |

### Karty kroków (A / B / C)

### 28.4.01 — Siła zachowawcza

| | |
|---|---|
| Lp. | 1 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `touch-all` |
| Interakcja | dotknij wszystkie wskazane obiekty (iso, gradV, F) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Izolinia V, strzałka w górę ∇V, strzałka w dół zbocza F. |
| Wzór na tablicy | **Siła zachowawcza.** F = −∇V |
| Po błędzie | — |

**A — młodzież**

> — (poza ścieżką A)

**B — student (TTS v4.0)**

> Wybrane siły daje się przedstawić jako minus gradient energii potencjalnej. Gradient wskazuje kierunek najszybszego wzrostu V, siła — kierunek spadku V. Dla V = m g y siła ciężkości ma zwrot przeciwny do osi y. Proszę dotknąć izolinii, wektora ∇V oraz F.

**C — student+ (tom)**

> Siła zachowawcza spełnia F = −∇V oraz rot F = 0. Tarcie kinetyczne i opór liniowy nie pochodzą od potencjału. Przy V stałym wektor F zanika.

_Korekta (A / B / C / interakcja):_

---

### 28.4.02 — Quiz: −∇V

| | |
|---|---|
| Lp. | 2 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ zgodnie z wektorem ∇V; ○ prostopadle do ∇V; ✓ przeciwnie do ∇V; ○ zawsze pionowo, niezależnie od V |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Siła zachowawcza.** F = −∇V |
| Po błędzie | Minus: siła jest skierowana przeciwnie do ∇V, ku spadkowi potencjału. |

**A — młodzież**

> — (poza ścieżką A)

**B — student (TTS v4.0)**

> Znak minus w zapisie F = −∇V oznacza, że siła jest skierowana:

**C — student+ (tom)**

> Dla V = m g y obliczyć −∇V. Wynik: −m g ĵ. Warunek: rot F = 0.

_Korekta (A / B / C / interakcja):_

---

### 35.1.01 — Ciężar

| | |
|---|---|
| Lp. | 3 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: G). Scena: tablica: Ciężar |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wybierz strzałkę w dół. |

**A — młodzież**

> Blisko Ziemi ciężar jest strzałką w dół. Dotknij jej.

**B — student (TTS v4.0)**

> F = mg w dół. Dotknij G.

**C — student+ (tom)**

> W modelu jednorodnym g = −g e_y. Dotknij G.

_Korekta (A / B / C / interakcja):_

---

### 35.1.02 — Pole, nie ciało

| | |
|---|---|
| Lp. | 4 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ polem wektorowym; ○ masą ciała; ○ skalarem temperatury; ○ podporą |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Masa próbna odczytuje strzałkę, która już tam jest. |

**A — młodzież**

> Strzałka g stoi w miejscu zanim wstawisz tam masę próbną. Czym jest g?

**B — student (TTS v4.0)**

> Pole wektorowe przyspieszenia. Wskaż typ.

**C — student+ (tom)**

> F = m g, g jest własnością miejsca. Wskaż typ.

_Korekta (A / B / C / interakcja):_

---

### 35.1.03 — Dwie masy

| | |
|---|---|
| Lp. | 5 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zostaje, ciężar rośnie; ○ też rośnie dwa razy; ○ spada do zera; ○ zmienia zwrot |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole jest własnością miejsca. |

**A — młodzież**

> W tym samym miejscu masa dwa razy większa. Pole g…

**B — student (TTS v4.0)**

> g = F/m. Wskaż los g.

**C — student+ (tom)**

> Ciężar rośnie, pole zostaje. Wskaż los g.

_Korekta (A / B / C / interakcja):_

---

### 35.1.04 — Zapas wysokości

| | |
|---|---|
| Lp. | 6 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ w dół; ○ w górę; ○ wzdłuż osi x; ○ po okręgu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła schodzi ku mniejszemu V. |

**A — młodzież**

> V = m g y, oś y w górę. W którą stronę pcha siła F = −∇V?

**B — student (TTS v4.0)**

> Gradient V wskazuje w górę. Wskaż zwrot F.

**C — student+ (tom)**

> F_y = −mg. Wskaż zwrot.

_Korekta (A / B / C / interakcja):_

---

### 35.1.05 — Droga

| | |
|---|---|
| Lp. | 7 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zależy od różnicy wysokości; ○ zależy od kształtu pętli wracającej na ten sam poziom; ○ zawsze równa się pędowi; ○ znika przy każdym ruchu |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczy się wysokość startu i mety. |

**A — młodzież**

> Praca ciężaru między dwoma poziomami…

**B — student (TTS v4.0)**

> Pole zachowawcze. Wskaż cechę.

**C — student+ (tom)**

> W = −ΔV. Wskaż cechę.

_Korekta (A / B / C / interakcja):_

---

### 35.1.06 — Daleko od środka

| | |
|---|---|
| Lp. | 8 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1/r²; ○ r; ○ stała także bardzo daleko; ○ 1/r |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa razy dalej, cztery razy słabiej. |

**A — młodzież**

> Daleko od planety wartość pola maleje jak…

**B — student (TTS v4.0)**

> Wskaż zależność od odległości.

**C — student+ (tom)**

> |g| = GM/r². Wskaż zależność.

_Korekta (A / B / C / interakcja):_

---

### 35.1.07 — Zwrot dalekiego pola

| | |
|---|---|
| Lp. | 9 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zbiegają się ku masie; ○ uciekają od masy; ○ leżą na poziomicach; ○ są zerowe wszędzie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Masa przyciąga. |

**A — młodzież**

> Strzałki pola masy punktowej…

**B — student (TTS v4.0)**

> g ∥ −e_r. Wskaż zwrot.

**C — student+ (tom)**

> Przyciąganie. Wskaż zwrot.

_Korekta (A / B / C / interakcja):_

---

### 35.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 10 / 22 |
| Sekcja | Pole grawitacyjne |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ciężar jest polem sił, a przy powierzchni ma potencjał mgy; ○ ciężar jest skalarem; ○ g jest rotacją temperatury; ○ praca na pętli równa się mg razy obwód |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole, zwrot w dół, zapas wysokości. |

**A — młodzież**

> Które zdanie spina tę lekcję?

**B — student (TTS v4.0)**

> Wskaż podsumowanie.

**C — student+ (tom)**

> g jest polem wektorowym, a blisko Ziemi F = −∇(mgy). Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 35.c.01 — Ciężar

| | |
|---|---|
| Lp. | 11 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 20 N w dół; ○ 20 N w górę; ○ 2 N w dół; ○ 12 N w dół. Scena: tablica: Ciężar |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Blisko Ziemi ciężar jest mg w dół. |

**A — młodzież**

> Masa 2 kg, g = 10 m/s² w dół. Jaki jest ciężar?

**B — student (TTS v4.0)**

> Oblicz G = mg.

**C — student+ (tom)**

> 20 N w dół. Wskaż siłę.

_Korekta (A / B / C / interakcja):_

---

### 35.c.02 — Pole

| | |
|---|---|
| Lp. | 12 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ pole wektorowe ciężkości; ○ pole skalarne masy; ○ tensor naprężenia; ○ moment pary. Scena: tablica: Pole |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W punkcie stoi strzałka g. |

**A — młodzież**

> W każdym punkcie przy powierzchni strzałka g ma tę samą długość i zwrot w dół. Czym jest g?

**B — student (TTS v4.0)**

> g jest polem wektorowym. Wskaż opis.

**C — student+ (tom)**

> Jednorodne pole przyspieszenia. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 35.c.03 — Potencjał

| | |
|---|---|
| Lp. | 13 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ w dół; ○ w górę; ○ w bok; ○ ku rosnącemu x. Scena: tablica: Potencjał |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Siła schodzi w stronę malejącego V. |

**A — młodzież**

> V = m g y, oś y w górę. Jak skierowana jest siła F = −∇V?

**B — student (TTS v4.0)**

> Gradient V wskazuje w górę, siła przeciwnie. Wskaż zwrot F.

**C — student+ (tom)**

> ∂V/∂y = mg, F_y = −mg. Wskaż zwrot.

_Korekta (A / B / C / interakcja):_

---

### 35.c.04 — Praca pola

| | |
|---|---|
| Lp. | 14 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 40 J; ○ −40 J; ○ 20 J; ○ 0 J. Scena: tablica: Praca pola |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ciężar jest zgodny z drogą w dół. |

**A — młodzież**

> Ciało schodzi z wysokości 3 m na 1 m, m = 2 kg, g = 10. Jaka jest praca ciężaru?

**B — student (TTS v4.0)**

> W = −ΔV = mg(y1 − y2)? Przy spadku praca ciężaru jest dodatnia.

**C — student+ (tom)**

> Spadek o 2 m: praca ciężaru wynosi mg·2 = 40 J. Wskaż pracę.

_Korekta (A / B / C / interakcja):_

---

### 35.c.05 — Niezależność od drogi

| | |
|---|---|
| Lp. | 15 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zależy od różnicy wysokości, nie od kształtu drogi; ○ zależy od długości każdej pętli; ○ zawsze jest zerem; ○ równa się pędowi. Scena: tablica: Niezależność od drogi |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Liczy się start i meta w pionie. |

**A — młodzież**

> Między dwoma poziomami praca ciężaru…

**B — student (TTS v4.0)**

> Pole zachowawcze. Wskaż cechę pracy.

**C — student+ (tom)**

> W = −ΔV zależy od końców. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 35.c.06 — Pętla

| | |
|---|---|
| Lp. | 16 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zero; ○ mg razy obwód; ○ zawsze ujemna; ○ równa energii kinetycznej. Scena: tablica: Pętla |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wracasz na tę samą wysokość. |

**A — młodzież**

> Droga zamknięta w polu ciężkości przy powierzchni. Jaka jest praca ciężaru?

**B — student (TTS v4.0)**

> ∮ F·dr = 0. Wskaż pracę.

**C — student+ (tom)**

> Pole potencjalne. Wskaż pracę na pętli.

_Korekta (A / B / C / interakcja):_

---

### 35.c.07 — Newton grawitacji

| | |
|---|---|
| Lp. | 17 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1/r²; ○ r; ○ stała wszędzie, także daleko; ○ 1/r. Scena: tablica: Newton grawitacji |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa razy dalej, cztery razy słabsze pole. |

**A — młodzież**

> Daleko od środka planety wartość pola maleje jak…

**B — student (TTS v4.0)**

> Wskaż zależność |g| od r.

**C — student+ (tom)**

> |g| = GM/r². Wskaż zależność.

_Korekta (A / B / C / interakcja):_

---

### 35.c.08 — Zwrot dalekiego pola

| | |
|---|---|
| Lp. | 18 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zbiegają się ku masie; ○ uciekają od masy; ○ krążą po okręgach; ○ są styczne do poziomic. Scena: tablica: Zwrot dalekiego pola |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przyciąganie wskazuje na masę. |

**A — młodzież**

> Strzałki pola grawitacyjnego punktu materialnego…

**B — student (TTS v4.0)**

> g = −(GM/r²) e_r. Wskaż zwrot.

**C — student+ (tom)**

> Ku źródłu. Wskaż zwrot.

_Korekta (A / B / C / interakcja):_

---

### 35.c.09 — Masa próbna

| | |
|---|---|
| Lp. | 19 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zostaje takie samo, ciężar rośnie dwukrotnie; ○ też rośnie dwukrotnie; ○ spada do zera; ○ zmienia zwrot. Scena: tablica: Masa próbna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Pole jest własnością miejsca, ciężar własnością ciała. |

**A — młodzież**

> Dwa razy cięższa masa próbna w tym samym miejscu. Pole g…

**B — student (TTS v4.0)**

> g = F/m_próbna. Wskaż g.

**C — student+ (tom)**

> F rośnie z masą próbną, iloraz zostaje. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 35.c.10 — Zachowawcze

| | |
|---|---|
| Lp. | 20 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ istnieje energia potencjalna mgy; ○ rotacja pola jest równa g; ○ praca na pętli równa się mgh; ○ siła jest prostopadła do g. Scena: tablica: Zachowawcze |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się narysować zapas wysokości. |

**A — młodzież**

> Który warunek pasuje do ciężaru blisko Ziemi?

**B — student (TTS v4.0)**

> F = −∇V. Wskaż warunek.

**C — student+ (tom)**

> rot g = 0 w tym modelu. Wskaż warunek.

_Korekta (A / B / C / interakcja):_

---

### 35.c.11 — Znak potencjału

| | |
|---|---|
| Lp. | 21 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ rośnie; ○ maleje; ○ zostaje zerem; ○ równa się pędowi. Scena: tablica: Znak potencjału |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wyżej, większy zapas. |

**A — młodzież**

> Podnosisz ciało, y rośnie. V = mgy…

**B — student (TTS v4.0)**

> ΔV > 0. Wskaż zmianę.

**C — student+ (tom)**

> Praca twojej ręki przy stałej prędkości magazynuje V. Wskaż zmianę V.

_Korekta (A / B / C / interakcja):_

---

### 35.c.12 — Jednorodność

| | |
|---|---|
| Lp. | 22 / 22 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ ma ten sam zwrot i prawie tę samą wartość; ○ na suficie jest zerem; ○ na stole wskazuje w górę; ○ jest polem skalarnym. Scena: tablica: Jednorodność |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Na małym obszarze Ziemia wygląda jak płaska ściana pola. |

**A — młodzież**

> W pracowni, na wysokości stołu i sufitu, przyspieszenie g w modelu szkolnym…

**B — student (TTS v4.0)**

> Pole jednorodne jako przybliżenie. Wskaż zdanie.

**C — student+ (tom)**

> Pomijamy zmianę 1/r² na metrach. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 1 — Stopnie swobody

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `28.6.01` | Stopnie swobody | Punkt materialny | goal | `touch` | dotknij wskazany obiekt (id: P) | tak | tak |
| `28.6.02` | Stopnie swobody | Bryła w przestrzeni | goal | `quiz` | wybierz odpowiedź: ○ 3; ○ 4; ✓ 6; ○ 9 | tak | tak |
| `28.6.03` | Stopnie swobody | Bryła na płaszczyźnie | goal | `quiz` | wybierz odpowiedź: ○ 1; ○ 2; ✓ 3; ○ 6 | tak | tak |
| `28.6.04` | Stopnie swobody | Domknięcie | explore | `continue` | przeczytaj i idź dalej | tak | tak |
| `36.1.01` | Stopnie swobody | Punkt na kartce | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1 | tak | tak |
| `36.1.02` | Stopnie swobody | Bryła na kartce | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 1 | tak | tak |
| `36.1.03` | Stopnie swobody | Bryła w pokoju | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 9; ○ 1 | tak | tak |
| `36.1.04` | Stopnie swobody | Więz odejmuje | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: Więzy | tak | tak |
| `36.1.05` | Stopnie swobody | Belka podparta | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 3; ○ 1; ○ 6 | tak | tak |
| `36.1.06` | Stopnie swobody | Został ruch | goal | `quiz` | wybierz odpowiedź: ✓ mechanizm; ○ układ wyznaczalny; ○ tensor; ○ źródło pola | tak | tak |
| `36.1.07` | Stopnie swobody | Za dużo trzymania | goal | `quiz` | wybierz odpowiedź: ✓ części reakcji nie rozdzielisz samą równowagą; ○ ciało na pewno jest mechanizmem; ○ reakcje są wszystkie zerowe; ○ znika ciężar | tak | tak |
| `36.9.00` | Stopnie swobody | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ reakcje i rodzaje podpór; ○ dywergencja; ○ energia kinetyczna; ○ iloczyn mieszany | tak | tak |
| `36.c.01` | Ćwiczenia | Punkt na płaszczyźnie | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 3; ○ 1; ○ 6. Scena: tablica: Punkt na płaszczyźnie | tak | tak |
| `36.c.02` | Ćwiczenia | Punkt w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 1. Scena: tablica: Punkt w przestrzeni | tak | tak |
| `36.c.03` | Ćwiczenia | Bryła na płaszczyźnie | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 4. Scena: tablica: Bryła na płaszczyźnie | tak | tak |
| `36.c.04` | Ćwiczenia | Bryła w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 9; ○ 12. Scena: tablica: Bryła w przestrzeni | tak | tak |
| `36.c.05` | Ćwiczenia | Więz | goal | `quiz` | wybierz odpowiedź: ✓ minus jeden; ○ plus jeden; ○ zero; ○ minus sześć. Scena: tablica: Więz | tak | tak |
| `36.c.06` | Ćwiczenia | Belka 2D | goal | `quiz` | wybierz odpowiedź: ✓ 0; ○ 3; ○ 1; ○ 6. Scena: tablica: Belka 2D | tak | tak |
| `36.c.07` | Ćwiczenia | Mechanizm | goal | `quiz` | wybierz odpowiedź: ✓ mechanizm, da się ruszyć bez odkształcenia; ○ układ statycznie niewyznaczalny; ○ brak sił; ○ sama para. Scena: tablica: Mechanizm | tak | tak |
| `36.c.08` | Ćwiczenia | Nadliczbowe | goal | `quiz` | wybierz odpowiedź: ✓ więcej więzów niż ruchów, statyka może być niewyznaczalna; ○ mechanizm; ○ dokładnie trzy równania bez reakcji; ○ brak podpór. Scena: tablica: Nadliczbowe | tak | tak |
| `36.c.09` | Ćwiczenia | Obrót płaski | goal | `quiz` | wybierz odpowiedź: ✓ dwa przesunięcia i jeden kąt; ○ sześć kątów; ○ sama masa; ○ trzy kąty bez przesunięć. Scena: tablica: Obrót płaski | tak | tak |
| `36.c.10` | Ćwiczenia | Punkt nie kręci | goal | `quiz` | wybierz odpowiedź: ✓ nie ma własnego obrotu; ○ ma trzy obroty i zero przesunięć; ○ zawsze jest bryłą; ○ oś z jest więzem. Scena: tablica: Punkt nie kręci | tak | tak |
| `36.c.11` | Ćwiczenia | Dwa wymiary a trzy | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1. Scena: tablica: Dwa wymiary a trzy | tak | tak |
| `36.c.12` | Ćwiczenia | Równania | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 1. Scena: tablica: Równania | tak | tak |

### Karty kroków (A / B / C)

### 28.6.01 — Punkt materialny

| | |
|---|---|
| Lp. | 1 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `touch` |
| Interakcja | dotknij wskazany obiekt (id: P) |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | Trzy osie, trzy ruchy punktu. Dotknij P. |
| Wzór na tablicy | **Stopnie swobody.** punkt: 3 |
| Po błędzie | — |

**A — młodzież**

> Ten punkt może ruszyć w przód, w bok i w górę. To trzy niezależne ruchy. Proszę go dotknąć.

**B — student (TTS v4.0)**

> Punkt materialny w przestrzeni ma trzy stopnie swobody — trzy składowe przemieszczenia. Obrót punktu nie jest osobnym ruchem. Proszę dotknąć punktu P.

**C — student+ (tom)**

> Liczba stopni swobody to liczba niezależnych współrzędnych potrzebnych do określenia położenia. Dla punktu w R³ są to trzy współrzędne. Proszę dotknąć P.

_Korekta (A / B / C / interakcja):_

---

### 28.6.02 — Bryła w przestrzeni

| | |
|---|---|
| Lp. | 2 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 3; ○ 4; ✓ 6; ○ 9 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Bryła sztywna.** 3 translacje + 3 obroty |
| Po błędzie | Bryła w przestrzeni ma 6 stopni swobody, nie 3. Trzy ma bryła na płaszczyźnie. |

**A — młodzież**

> Klocek może jechać w trzy strony i kręcić się wokół trzech osi. Ile to ruchów?

**B — student (TTS v4.0)**

> Bryła sztywna w przestrzeni ma sześć stopni swobody — trzy translacje i trzy obroty. Więzy podpór odejmują część z nich.

**C — student+ (tom)**

> Konfigurację bryły sztywnej zadaje położenie jednego punktu oraz orientacja (na przykład trzy kąty). Razem sześć niezależnych współrzędnych, dopóki nie ma więzów.

_Korekta (A / B / C / interakcja):_

---

### 28.6.03 — Bryła na płaszczyźnie

| | |
|---|---|
| Lp. | 3 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ○ 1; ○ 2; ✓ 3; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Ruch płaski.** płaszczyzna: 2 translacje + 1 obrót |
| Po błędzie | Na płaszczyźnie zostają 3 stopnie swobody. |

**A — młodzież**

> Na kartce klocek jedzie w dwie strony i kręci się w płaszczyźnie. Ile to ruchów?

**B — student (TTS v4.0)**

> Bryła sztywna w ruchu płaskim ma trzy stopnie swobody — dwie translacje i jeden obrót. Dlatego na płaszczyźnie są trzy niezależne równania równowagi.

**C — student+ (tom)**

> Ruch płaski odbiera trzy z sześciu stopni swobody przestrzennych. Zostają dwie współrzędne punktu i jeden kąt obrotu.

_Korekta (A / B / C / interakcja):_

---

### 28.6.04 — Domknięcie

| | |
|---|---|
| Lp. | 4 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | **Co zostaje.** M_O = r × F |
| Po błędzie | — |

**A — młodzież**

> Punkt ma trzy ruchy, klocek w przestrzeni sześć, klocek na kartce trzy. Siła zmienia ruch, moment opisuje kręcenie.

**B — student (TTS v4.0)**

> Zasady dynamiki dotyczą punktu. Moment siły to M_O = r × F. Liczba stopni swobody mówi, ile niezależnych więzów potrzeba, by ruch odebrać.

**C — student+ (tom)**

> Dalej statyka używa siły przesuwnej, momentu i liczby równań równej liczbie stopni swobody pozostawionych przez podpory.

_Korekta (A / B / C / interakcja):_

---

### 36.1.01 — Punkt na kartce

| | |
|---|---|
| Lp. | 5 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwie osie. |

**A — młodzież**

> Punkt na płaszczyźnie. Ile ma ruchów?

**B — student (TTS v4.0)**

> Wskaż liczbę współrzędnych.

**C — student+ (tom)**

> x i y. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.1.02 — Bryła na kartce

| | |
|---|---|
| Lp. | 6 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 1 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dodaj przesunięcia i obrót. |

**A — młodzież**

> Sztywna bryła na płaszczyźnie: dwa przesunięcia i jedno kręcenie. Ile razem?

**B — student (TTS v4.0)**

> dim SE(2). Wskaż liczbę.

**C — student+ (tom)**

> x, y, φ. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.1.03 — Bryła w pokoju

| | |
|---|---|
| Lp. | 7 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 9; ○ 1 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy osie przesuwu i trzy osie obrotu. |

**A — młodzież**

> Swobodna bryła w przestrzeni, zanim dołożysz podpory. Ile stopni swobody?

**B — student (TTS v4.0)**

> 3 translacje + 3 obroty. Wskaż sumę.

**C — student+ (tom)**

> dim SE(3) = 6. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.1.04 — Więz odejmuje

| | |
|---|---|
| Lp. | 8 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: Więzy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Każdy nowy, niezależny sposób trzymania zabiera jeden ruch. Idź dalej.

**B — student (TTS v4.0)**

> Liczba stopni swobody maleje o liczbę niezależnych więzów. Idź dalej.

**C — student+ (tom)**

> s = s_0 − r, gdy więzy są niezależne. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 36.1.05 — Belka podparta

| | |
|---|---|
| Lp. | 9 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 3; ○ 1; ○ 6 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy ruchy, trzy odebrane. |

**A — młodzież**

> Belka płaska, przegub (2) i rolka (1). Ile ruchów zostaje?

**B — student (TTS v4.0)**

> s = 3 − 3. Wskaż s.

**C — student+ (tom)**

> Układ kinematycznie nieruchomy. Wskaż s.

_Korekta (A / B / C / interakcja):_

---

### 36.1.06 — Został ruch

| | |
|---|---|
| Lp. | 10 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ mechanizm; ○ układ wyznaczalny; ○ tensor; ○ źródło pola |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Da się poruszyć. |

**A — młodzież**

> Zostaje możliwość ruszenia bez gięcia prętów. Jak to nazywasz?

**B — student (TTS v4.0)**

> s > 0. Wskaż nazwę.

**C — student+ (tom)**

> Za dużo stopni swobody. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 36.1.07 — Za dużo trzymania

| | |
|---|---|
| Lp. | 11 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ części reakcji nie rozdzielisz samą równowagą; ○ ciało na pewno jest mechanizmem; ○ reakcje są wszystkie zerowe; ○ znika ciężar |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Równań jest za mało na wszystkie reakcje. |

**A — młodzież**

> Więzów jest więcej niż ruchów swobodnej bryły. Co z tego wynika dla samych równań równowagi?

**B — student (TTS v4.0)**

> s < 0. Wskaż skutek.

**C — student+ (tom)**

> Za mało stopni swobody, więzy nadliczbowe. Wskaż skutek.

_Korekta (A / B / C / interakcja):_

---

### 36.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 12 / 24 |
| Sekcja | Stopnie swobody |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ reakcje i rodzaje podpór; ○ dywergencja; ○ energia kinetyczna; ○ iloczyn mieszany |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Więz, który zabiera ruch, umie pchać. |

**A — młodzież**

> Następna lekcja zamieni odebrane ruchy na strzałki reakcji. Które hasło do niej pasuje?

**B — student (TTS v4.0)**

> Wskaż temat.

**C — student+ (tom)**

> FBD i katalog podpór. Wskaż temat.

_Korekta (A / B / C / interakcja):_

---

### 36.c.01 — Punkt na płaszczyźnie

| | |
|---|---|
| Lp. | 13 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 3; ○ 1; ○ 6. Scena: tablica: Punkt na płaszczyźnie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwie osie, dwa ruchy. |

**A — młodzież**

> Ile stopni swobody ma punkt na płaszczyźnie?

**B — student (TTS v4.0)**

> Wskaż liczbę współrzędnych punktu w R².

**C — student+ (tom)**

> x i y. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.c.02 — Punkt w przestrzeni

| | |
|---|---|
| Lp. | 14 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 1. Scena: tablica: Punkt w przestrzeni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy przesunięcia, brak obrotu punktu materialnego. |

**A — młodzież**

> Ile stopni swobody ma punkt w przestrzeni?

**B — student (TTS v4.0)**

> Wskaż dim R³ dla punktu.

**C — student+ (tom)**

> x, y, z. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.c.03 — Bryła na płaszczyźnie

| | |
|---|---|
| Lp. | 15 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 4. Scena: tablica: Bryła na płaszczyźnie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | W bok, w górę i kręcenie w płaszczyźnie. |

**A — młodzież**

> Ile stopni swobody ma bryła sztywna na płaszczyźnie?

**B — student (TTS v4.0)**

> Dwa przesunięcia i jeden obrót. Wskaż sumę.

**C — student+ (tom)**

> dim SE(2) = 3. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.c.04 — Bryła w przestrzeni

| | |
|---|---|
| Lp. | 16 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 9; ○ 12. Scena: tablica: Bryła w przestrzeni |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy osie przesuwu i trzy osie kręcenia. |

**A — młodzież**

> Ile stopni swobody ma swobodna bryła w przestrzeni?

**B — student (TTS v4.0)**

> Trzy translacje i trzy obroty. Wskaż sumę.

**C — student+ (tom)**

> dim SE(3) = 6. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.c.05 — Więz

| | |
|---|---|
| Lp. | 17 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ minus jeden; ○ plus jeden; ○ zero; ○ minus sześć. Scena: tablica: Więz |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Odbierasz jeden sposób ruchu. |

**A — młodzież**

> Podpora, która zabiera jeden możliwy ruch, zmienia liczbę stopni swobody o…

**B — student (TTS v4.0)**

> Jeden niezależny więz. Wskaż zmianę s.

**C — student+ (tom)**

> s maleje o 1, jeśli więz jest nowy. Wskaż zmianę.

_Korekta (A / B / C / interakcja):_

---

### 36.c.06 — Belka 2D

| | |
|---|---|
| Lp. | 18 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 0; ○ 3; ○ 1; ○ 6. Scena: tablica: Belka 2D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Trzy ruchy, trzy odebrane. |

**A — młodzież**

> Belka na płaszczyźnie, podpora cylindryczna (2 reakcje) i przesuwna (1 reakcja), więzy niezależne. Ile stopni swobody zostaje?

**B — student (TTS v4.0)**

> s = 3 − 3. Wskaż s.

**C — student+ (tom)**

> Układ nieruchomy kinematycznie. Wskaż s.

_Korekta (A / B / C / interakcja):_

---

### 36.c.07 — Mechanizm

| | |
|---|---|
| Lp. | 19 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ mechanizm, da się ruszyć bez odkształcenia; ○ układ statycznie niewyznaczalny; ○ brak sił; ○ sama para. Scena: tablica: Mechanizm |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Został swobodny ruch. |

**A — młodzież**

> s > 0 dla układu podpartego. Co to znaczy?

**B — student (TTS v4.0)**

> Zostaje kinematyka. Wskaż nazwę.

**C — student+ (tom)**

> Za dużo stopni swobody. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 36.c.08 — Nadliczbowe

| | |
|---|---|
| Lp. | 20 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ więcej więzów niż ruchów, statyka może być niewyznaczalna; ○ mechanizm; ○ dokładnie trzy równania bez reakcji; ○ brak podpór. Scena: tablica: Nadliczbowe |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Część reakcji nie wyniknie z samych równań równowagi. |

**A — młodzież**

> s < 0 w tym prostym liczeniu więzów bryły. Co to znaczy?

**B — student (TTS v4.0)**

> Więzy nadliczbowe. Wskaż opis.

**C — student+ (tom)**

> Za mało stopni swobody względem ciała swobodnego. Wskaż opis.

_Korekta (A / B / C / interakcja):_

---

### 36.c.09 — Obrót płaski

| | |
|---|---|
| Lp. | 21 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ dwa przesunięcia i jeden kąt; ○ sześć kątów; ○ sama masa; ○ trzy kąty bez przesunięć. Scena: tablica: Obrót płaski |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Położenie środka i obrót w płaszczyźnie. |

**A — młodzież**

> Która trójka parametryzuje bryłę na płaszczyźnie?

**B — student (TTS v4.0)**

> Wskaż współrzędne.

**C — student+ (tom)**

> x_C, y_C, φ. Wskaż zestaw.

_Korekta (A / B / C / interakcja):_

---

### 36.c.10 — Punkt nie kręci

| | |
|---|---|
| Lp. | 22 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ nie ma własnego obrotu; ○ ma trzy obroty i zero przesunięć; ○ zawsze jest bryłą; ○ oś z jest więzem. Scena: tablica: Punkt nie kręci |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Punkt nie ma osi, wokół której dałoby się odróżnić obrót. |

**A — młodzież**

> Dlaczego punkt materialny w przestrzeni ma 3, a nie 6 stopni swobody?

**B — student (TTS v4.0)**

> Brak rozciągłości. Wskaż powód.

**C — student+ (tom)**

> Obrót punktu materialnego nie jest nowym stanem. Wskaż powód.

_Korekta (A / B / C / interakcja):_

---

### 36.c.11 — Dwa wymiary a trzy

| | |
|---|---|
| Lp. | 23 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1. Scena: tablica: Dwa wymiary a trzy |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dopóki nie ma podpór, bryła w przestrzeni ma sześć ruchów. |

**A — młodzież**

> Ta sama belka raz liczona na płaszczyźnie, raz w przestrzeni jako bryła swobodna przed podporami. Ile ma stopni swobody w przestrzeni?

**B — student (TTS v4.0)**

> Przed więzami, SE(3). Wskaż liczbę.

**C — student+ (tom)**

> 6. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 36.c.12 — Równania

| | |
|---|---|
| Lp. | 24 / 24 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 6; ○ 2; ○ 1. Scena: tablica: Równania |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwa równania sił i jedno momentów. |

**A — młodzież**

> Bryła na płaszczyźnie w równowadze daje ile niezależnych równań równowagi?

**B — student (TTS v4.0)**

> Tyle, ile stopni swobody ciała swobodnego na płaszczyźnie. Wskaż liczbę.

**C — student+ (tom)**

> ΣF_x, ΣF_y, ΣM. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

## Lekcja 2 — Reakcje, więzy i podpory

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `37.1.01` | Reakcje, więzy i podpory | Ciało swobodne | explore | `continue` | przeczytaj i idź dalej. Scena: tablica: FBD | tak | tak |
| `37.1.02` | Reakcje, więzy i podpory | Co zostaje na rysunku | goal | `quiz` | wybierz odpowiedź: ✓ znika, a jego pchanie zostaje strzałką; ○ zostaje razem z podwójną reakcją; ○ kasuje obciążenie; ○ staje się masą | tak | tak |
| `37.2.01` | Reakcje, więzy i podpory | Przesuwna | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 2; ○ 3; ○ 6. Scena: tablica: Przesuwna | tak | tak |
| `37.2.02` | Reakcje, więzy i podpory | Cylindryczna | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 1; ○ 3; ○ 6. Scena: tablica: Cylindryczna | tak | tak |
| `37.2.03` | Reakcje, więzy i podpory | Zamurowanie | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 1; ○ 2; ○ 6. Scena: tablica: Zamurowanie | tak | tak |
| `37.2.04` | Reakcje, więzy i podpory | Która puszcza obrót | goal | `quiz` | wybierz odpowiedź: ✓ cylindryczna; ○ zamurowanie; ○ brak podpory; ○ para sił | tak | tak |
| `37.3.01` | Reakcje, więzy i podpory | Kulista | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 6. Scena: tablica: Kulista 3D | tak | tak |
| `37.3.02` | Reakcje, więzy i podpory | Cylindryczna w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1 | tak | tak |
| `37.3.03` | Reakcje, więzy i podpory | Zamurowanie w przestrzeni | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1 | tak | tak |
| `37.3.04` | Reakcje, więzy i podpory | Nić | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 3; ○ 6; ○ 0 | tak | tak |
| `37.9.00` | Reakcje, więzy i podpory | Domknięcie | goal | `quiz` | wybierz odpowiedź: ✓ najpierw rysunek sił, potem równania; ○ najpierw energia kinetyczna; ○ najpierw rotacja pola; ○ same podpory bez ciała | tak | tak |
| `37.c.01` | Ćwiczenia | FBD | goal | `quiz` | wybierz odpowiedź: ✓ wykresem sił na ciele swobodnym; ○ polem skalarnym; ○ metodą węzłów; ○ wersorem. Scena: tablica: FBD | tak | tak |
| `37.c.02` | Ćwiczenia | Przesuwna 2D | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 2; ○ 3; ○ 6. Scena: tablica: Przesuwna 2D | tak | tak |
| `37.c.03` | Ćwiczenia | Cylindryczna 2D | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 1; ○ 3; ○ 6. Scena: tablica: Cylindryczna 2D | tak | tak |
| `37.c.04` | Ćwiczenia | Zamurowanie 2D | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 1; ○ 2; ○ 6. Scena: tablica: Zamurowanie 2D | tak | tak |
| `37.c.05` | Ćwiczenia | Która puszcza obrót | goal | `quiz` | wybierz odpowiedź: ✓ cylindryczna; ○ zamurowanie; ○ brak podpory; ○ para sił. Scena: tablica: Która puszcza obrót | tak | tak |
| `37.c.06` | Ćwiczenia | Kulista 3D | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 6. Scena: tablica: Kulista 3D | tak | tak |
| `37.c.07` | Ćwiczenia | Cylindryczna 3D | goal | `quiz` | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1. Scena: tablica: Cylindryczna 3D | tak | tak |
| `37.c.08` | Ćwiczenia | Zamurowanie 3D | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1. Scena: tablica: Zamurowanie 3D | tak | tak |
| `37.c.09` | Ćwiczenia | Nić | goal | `quiz` | wybierz odpowiedź: ✓ 1; ○ 3; ○ 2; ○ 6. Scena: tablica: Nić | tak | tak |
| `37.c.10` | Ćwiczenia | Belka szkolna | goal | `quiz` | wybierz odpowiedź: ✓ 3; ○ 4; ○ 6; ○ 1. Scena: tablica: Belka szkolna | tak | tak |
| `37.c.11` | Ćwiczenia | Czego nie rysujesz | goal | `quiz` | wybierz odpowiedź: ✓ mur, zostawiasz tylko reakcje na belce; ○ wszystkie reakcje; ○ obciążenie czynne; ○ oś belki. Scena: tablica: Czego nie rysujesz | tak | tak |
| `37.c.12` | Ćwiczenia | Zwrot założony | goal | `quiz` | wybierz odpowiedź: ✓ zakładasz zwrot; ujemny wynik go odwraca; ○ reakcję pomijasz; ○ wkładasz zawsze moment; ○ liczysz tylko dywergencję. Scena: tablica: Zwrot założony | tak | tak |

### Karty kroków (A / B / C)

### 37.1.01 — Ciało swobodne

| | |
|---|---|
| Lp. | 1 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | explore |
| Cel (silnik) | `continue` |
| Interakcja | przeczytaj i idź dalej. Scena: tablica: FBD |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | — |

**A — młodzież**

> Odetnij belkę od muru i podpór. Zostaw belkę i dorysuj siły, którymi podpory na nią działały. Idź dalej.

**B — student (TTS v4.0)**

> Free body diagram: ciało, obciążenia i reakcje więzów. Idź dalej.

**C — student+ (tom)**

> Reakcje zastępują odrzucone więzy. Idź dalej.

_Korekta (A / B / C / interakcja):_

---

### 37.1.02 — Co zostaje na rysunku

| | |
|---|---|
| Lp. | 2 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ znika, a jego pchanie zostaje strzałką; ○ zostaje razem z podwójną reakcją; ○ kasuje obciążenie; ○ staje się masą |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rysujesz to, co działa na belkę. |

**A — młodzież**

> Na rysunku belki mur…

**B — student (TTS v4.0)**

> Wskaż, co robisz z podporą.

**C — student+ (tom)**

> Podporę jako bryłę usuwasz, jej działanie zostawiasz jako reakcję. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 37.2.01 — Przesuwna

| | |
|---|---|
| Lp. | 3 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 2; ○ 3; ○ 6. Scena: tablica: Przesuwna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rolka jedzie wzdłuż toru i nie trzyma momentu. |

**A — młodzież**

> Rolka pod belką. Ile strzałek reakcji wstawiasz na płaszczyźnie?

**B — student (TTS v4.0)**

> Podpora przesuwna. Wskaż liczbę niewiadomych.

**C — student+ (tom)**

> Jedna reakcja, prostopadła do toru. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.2.02 — Cylindryczna

| | |
|---|---|
| Lp. | 4 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 1; ○ 3; ○ 6. Scena: tablica: Cylindryczna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub puszcza obrót. |

**A — młodzież**

> Przegub nieprzesuwny belki. Ile reakcji siłowych?

**B — student (TTS v4.0)**

> Podpora cylindryczna na płaszczyźnie. Wskaż liczbę.

**C — student+ (tom)**

> R_x i R_y, moment zerowy. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.2.03 — Zamurowanie

| | |
|---|---|
| Lp. | 5 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 1; ○ 2; ○ 6. Scena: tablica: Zamurowanie |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ściana zabiera też kręcenie. |

**A — młodzież**

> Belka wmurowana w ścianę. Ile niewiadomych na płaszczyźnie?

**B — student (TTS v4.0)**

> Utwierdzenie. Wskaż liczbę.

**C — student+ (tom)**

> R_x, R_y i M. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.2.04 — Która puszcza obrót

| | |
|---|---|
| Lp. | 6 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ cylindryczna; ○ zamurowanie; ○ brak podpory; ○ para sił |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub nie przenosi momentu. |

**A — młodzież**

> Która podpora płaska trzyma oba przesunięcia i puszcza obrót?

**B — student (TTS v4.0)**

> Wskaż podporę o momencie zerowym i dwóch siłach.

**C — student+ (tom)**

> M = 0, dwie składowe. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 37.3.01 — Kulista

| | |
|---|---|
| Lp. | 7 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 6. Scena: tablica: Kulista 3D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kula blokuje trzy przesunięcia. |

**A — młodzież**

> W przestrzeni podpora kulista. Ile składowych siły?

**B — student (TTS v4.0)**

> Jak punkt C skrzynki. Wskaż liczbę.

**C — student+ (tom)**

> Trzy reakcje, bez momentu. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.3.02 — Cylindryczna w przestrzeni

| | |
|---|---|
| Lp. | 8 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wzdłuż osi rurka nie trzyma. |

**A — młodzież**

> Rurka, czyli podpora cylindryczna w przestrzeni. Ile składowych siły w modelu skrzynki?

**B — student (TTS v4.0)**

> Dwie składowe, brak siły wzdłuż osi. Wskaż liczbę.

**C — student+ (tom)**

> Oś sworznia wolna. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.3.03 — Zamurowanie w przestrzeni

| | |
|---|---|
| Lp. | 9 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Każdy odebrany ruch może dać reakcję. |

**A — młodzież**

> Pełne utwierdzenie bryły. Ile niewiadomych?

**B — student (TTS v4.0)**

> Trzy siły i trzy momenty. Wskaż liczbę.

**C — student+ (tom)**

> Zabierasz 6 stopni swobody. Wskaż liczbę reakcji.

_Korekta (A / B / C / interakcja):_

---

### 37.3.04 — Nić

| | |
|---|---|
| Lp. | 10 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 3; ○ 6; ○ 0 |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zostaje jedna strzałka wzdłuż nici. |

**A — młodzież**

> Nić w modelu skrzynki wnosi ile niewiadomych?

**B — student (TTS v4.0)**

> Jedna składowa wzdłuż nici. Wskaż liczbę.

**C — student+ (tom)**

> Więz jednostronny: ciągnięcie. Wskaż liczbę w rachunku jednej składowej.

_Korekta (A / B / C / interakcja):_

---

### 37.9.00 — Domknięcie

| | |
|---|---|
| Lp. | 11 / 23 |
| Sekcja | Reakcje, więzy i podpory |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ najpierw rysunek sił, potem równania; ○ najpierw energia kinetyczna; ○ najpierw rotacja pola; ○ same podpory bez ciała |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Równania biorą strzałki z rysunku. |

**A — młodzież**

> Najpierw rysujesz ciało i reakcje, potem piszesz równowagę. Która kolejność jest dobra?

**B — student (TTS v4.0)**

> Wskaż kolejność.

**C — student+ (tom)**

> FBD, potem ΣF = 0 i ΣM = 0. Wskaż kolejność.

_Korekta (A / B / C / interakcja):_

---

### 37.c.01 — FBD

| | |
|---|---|
| Lp. | 12 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ wykresem sił na ciele swobodnym; ○ polem skalarnym; ○ metodą węzłów; ○ wersorem. Scena: tablica: FBD |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Odcinasz podpory i wstawiasz to, czym pchały. |

**A — młodzież**

> Rysunek sił na ciele odciętym od podpór nazywasz…

**B — student (TTS v4.0)**

> Wskaż nazwę free body diagram.

**C — student+ (tom)**

> Na rysunku zostają siły zewnętrzne i reakcje. Wskaż nazwę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.02 — Przesuwna 2D

| | |
|---|---|
| Lp. | 13 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 2; ○ 3; ○ 6. Scena: tablica: Przesuwna 2D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rolka nie trzyma wzdłuż toru i nie trzyma momentu. |

**A — młodzież**

> Podpora przesuwna belki na płaszczyźnie. Ile niewiadomych reakcji wstawiasz?

**B — student (TTS v4.0)**

> Rolka: jedna składowa. Wskaż liczbę.

**C — student+ (tom)**

> Reakcja prostopadła do toru. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.03 — Cylindryczna 2D

| | |
|---|---|
| Lp. | 14 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 1; ○ 3; ○ 6. Scena: tablica: Cylindryczna 2D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub trzyma dwa przesunięcia i puszcza obrót. |

**A — młodzież**

> Podpora cylindryczna, czyli przegub nieprzesuwny belki płaskiej. Ile reakcji?

**B — student (TTS v4.0)**

> Dwie składowe siły, moment zerowy. Wskaż liczbę.

**C — student+ (tom)**

> R_x i R_y. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.04 — Zamurowanie 2D

| | |
|---|---|
| Lp. | 15 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 1; ○ 2; ○ 6. Scena: tablica: Zamurowanie 2D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Ściana zabiera też obrót. |

**A — młodzież**

> Utwierdzenie belki na płaszczyźnie. Ile niewiadomych?

**B — student (TTS v4.0)**

> Dwie siły i moment. Wskaż liczbę.

**C — student+ (tom)**

> R_x, R_y, M. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.05 — Która puszcza obrót

| | |
|---|---|
| Lp. | 16 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ cylindryczna; ○ zamurowanie; ○ brak podpory; ○ para sił. Scena: tablica: Która puszcza obrót |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Przegub nie przenosi momentu. |

**A — młodzież**

> Która podpora płaska puszcza obrót, a trzyma oba przesunięcia?

**B — student (TTS v4.0)**

> Wskaż podporę o dwóch reakcjach siłowych.

**C — student+ (tom)**

> Moment utwierdzenia jest zerem. Wskaż podporę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.06 — Kulista 3D

| | |
|---|---|
| Lp. | 17 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 2; ○ 1; ○ 6. Scena: tablica: Kulista 3D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Kula blokuje trzy przesunięcia. |

**A — młodzież**

> Podpora kulista w przestrzeni. Ile składowych reakcji?

**B — student (TTS v4.0)**

> Trzy siły, bez momentu. Wskaż liczbę.

**C — student+ (tom)**

> Jak w zadaniu skrzynki, punkt C. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.07 — Cylindryczna 3D

| | |
|---|---|
| Lp. | 18 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 2; ○ 3; ○ 6; ○ 1. Scena: tablica: Cylindryczna 3D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Wzdłuż osi rurka nie trzyma. |

**A — młodzież**

> Podpora cylindryczna w przestrzeni, jak rurka w zadaniu skrzynki. Ile składowych siły?

**B — student (TTS v4.0)**

> Dwie składowe. Wskaż liczbę.

**C — student+ (tom)**

> Brak składowej wzdłuż osi sworznia. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.08 — Zamurowanie 3D

| | |
|---|---|
| Lp. | 19 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 6; ○ 3; ○ 2; ○ 1. Scena: tablica: Zamurowanie 3D |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zabierasz wszystkie sześć ruchów. |

**A — młodzież**

> Pełne utwierdzenie bryły w przestrzeni. Ile niewiadomych reakcji?

**B — student (TTS v4.0)**

> Trzy siły i trzy momenty. Wskaż liczbę.

**C — student+ (tom)**

> 6. Wskaż liczbę.

_Korekta (A / B / C / interakcja):_

---

### 37.c.09 — Nić

| | |
|---|---|
| Lp. | 20 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 1; ○ 3; ○ 2; ○ 6. Scena: tablica: Nić |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Zostaje jedna niewiadoma wzdłuż nici. |

**A — młodzież**

> Nić w zadaniu skrzynki. Ile składowych reakcji?

**B — student (TTS v4.0)**

> Jedna, wzdłuż nici. Wskaż liczbę.

**C — student+ (tom)**

> Nić nie pcha, tylko ciągnie w swoją stronę. Wskaż liczbę niewiadomych w modelu jednej składowej.

_Korekta (A / B / C / interakcja):_

---

### 37.c.10 — Belka szkolna

| | |
|---|---|
| Lp. | 21 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ 3; ○ 4; ○ 6; ○ 1. Scena: tablica: Belka szkolna |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Dwie od przegubu i jedna od rolki. |

**A — młodzież**

> Belka płaska: przegub z jednej strony i rolka z drugiej. Ile niewiadomych reakcji?

**B — student (TTS v4.0)**

> 2 + 1. Wskaż sumę.

**C — student+ (tom)**

> Układ 3 = 3. Wskaż liczbę niewiadomych.

_Korekta (A / B / C / interakcja):_

---

### 37.c.11 — Czego nie rysujesz

| | |
|---|---|
| Lp. | 22 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ mur, zostawiasz tylko reakcje na belce; ○ wszystkie reakcje; ○ obciążenie czynne; ○ oś belki. Scena: tablica: Czego nie rysujesz |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Rysujesz belkę i strzałki, które na nią działają. |

**A — młodzież**

> Na FBD belki pomijasz…

**B — student (TTS v4.0)**

> Wskaż, co zostaje poza ciałem.

**C — student+ (tom)**

> Podpora jako ciało znika, zostaje jej reakcja. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---

### 37.c.12 — Zwrot założony

| | |
|---|---|
| Lp. | 23 / 23 |
| Sekcja | Ćwiczenia |
| Tryb | goal |
| Cel (silnik) | `quiz` |
| Interakcja | wybierz odpowiedź: ✓ zakładasz zwrot; ujemny wynik go odwraca; ○ reakcję pomijasz; ○ wkładasz zawsze moment; ○ liczysz tylko dywergencję. Scena: tablica: Zwrot założony |
| A ≠ B | tak |
| B ≠ C | tak |
| Hint | — |
| Wzór na tablicy | — |
| Po błędzie | Równania powiedzą, czy zwrot był zgodny z założeniem. |

**A — młodzież**

> Nie znasz zwrotu reakcji. Co robisz na starcie rachunku?

**B — student (TTS v4.0)**

> Zakładasz zwrot i czytasz znak wyniku. Wskaż praktykę.

**C — student+ (tom)**

> Znak minus odwraca założony zwrot. Wskaż zdanie.

_Korekta (A / B / C / interakcja):_

---
