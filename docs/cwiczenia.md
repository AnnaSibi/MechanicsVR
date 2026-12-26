# Ćwiczenia — bank zadań

Ćwiczenia losują liczby przy starcie (ziarno w sesji). Poniżej:

1. **Szablon** — co jest stałe, co losowe.
2. **Przykładowy zestaw** dla ziarna `7` (żeby dało się przejść konkretne liczby ze studentami).

Po każdym ćwiczeniu jest menu: **Jeszcze raz** / **Następne ćwiczenie** / **Sala** (przy ostatnim bez „następne”).

Narracja ćwiczeń jest jedna (funkcja `say(text)`), więc A = B = C.

Źródło: `src/exercises/module1.ts` … `module5.ts`.

## Szablony

### Moduł 1

Konsultacje studenckie: Maria Bogusz

| ID | Temat | Gest | Losowanie |
|---|---|---|---|
| 1.1 | punkt w R² | dotknij kropkę | 10 punktów na siatce −3…3, jeden cel (bez etykiet współrzędnych) |
| 1.2a–b | wektor zaczepiony | snap ogona do P, potem grota do Q | P ≠ Q całkowite |
| 1.3 | długość | przeciągnij grot, długość v = L | L ∈ {2,3,4}, okrąg przewodnik |
| 1.4.0–2 | skalar λ | grot wzdłuż linii + suwak | a całkowite; λ w kolejności tasowanej z {2, −1, 0,5} |
| 1.5.0–3 | kombinacje | wskaż kandydata | a, b niewspółliniowe; cele a+b, a−b, −a, 2a + 2 wabiki |

### Moduł 2

Konsultacje studenckie: Maria Bogusz

| ID | Temat | Gest | Losowanie |
|---|---|---|---|
| 2.1a–b | punkt i OP | dotknij P (bez etykiet), potem pokaż OP | 8 punktów w R³, −3…3 |
| 2.2 | i, j, k | wskaż kombinację | 6 wektorów bez etykiet, żadne dwie na jednej prostej |
| 2.3a–b | suma / różnica | wskaż a+b, potem a−b | a, b niewspółliniowe + wabiki |
| 2.4a–b | współrzędne, potem kombinacja wersorów | wskaż | dwa różne wektory, strzałki bez etykiet i bez podpowiedzi |
| 2.5 | normalna | wskaż n albo −n | płaszczyzna + 6 kandydatów |

### Moduł 3

Konsultacje studenckie: Maria Bogusz

| ID | Temat | Gest | Losowanie |
|---|---|---|---|
| 3.1 | a·b | ustaw grot b, siatka | a, b całkowite; start b z dala od celu |
| 3.2a–b | relacja | quiz, potem odsłona B | prostopadłe / zgodnie / przeciwnie |
| 3.3 | kąt | orbit b, |a|=3, |b|=2 | S ∈ {−3,0,3,6} |
| 3.4 | rząd wielkości | quiz przedziału | ukryte odczyty |
| 3.5.0–7 | klasyfikacja | quiz LICZBA / WEKTOR / NIEWYKONALNE | 8 wyrażeń tasowanych |

### Moduł 4

Konsultacje studenckie: Maria Bogusz

| ID | Temat | Gest | Losowanie |
|---|---|---|---|
| 4.1 | wskaż a×b | dotknij kandydata | a, b niewspółliniowe; wabik m.in. −(a×b) |
| 4.2 | odtwórz czynnik | wskaż brakujące a albo b | unikalny czynnik dający zadane r |
| 4.3a–b | Sarrus | etykiety w kolejności aₓ…b_z, potem quiz a×b | |
| 4.4a–c | siatka | ustaw a, b, a×b | **nigdy** a ∥ b (|a×b| ≥ 1) |
| 4.5a–d | pole | orbit b, |a|=3, |b|=2 | P* ∈ {2,3}; max=6; zero przy równoległych |

### Moduł 5

Konsultacje studenckie: Maria Bogusz

| ID | Temat | Gest | Losowanie |
|---|---|---|---|
| 5.1a–d | ustaw a,b,c + współpłaszczyznowość | place + TAK/NIE | c czasem a+b |
| 5.2 | objętość | triple-volume abs | a,b,c niezależne |
| 5.3a–b | Sarrus mieszany | etykiety a,b,c + quiz S | |
| 5.4 | rząd |[a,b,c]| | quiz przedziału | ukryte odczyty |
| 5.5a–d + quizy | skale osi i własności M | place + quizy znaku/skali | sa,sb,sc ∈ {±1,±2} |
| 5.6.* | klasyfikacja | SKALAR / WEKTOR / BEZ SENSU | 9 wyrażeń tasowanych |

---

# Przykładowy zestaw (ziarno 7)

## Lekcja 1 — Wektor w 2D

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Nina Sitnik

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `1.1` | Ćwiczenie 1.1 — punkt w R² | Wskaż punkt | goal | `touch` | dotknij wskazany obiekt (id: p5). Scena: siatka całkowita | — | — |
| `1.2a` | Ćwiczenie 1.2 — wektor zaczepiony | Początek wektora | goal | `snap` | przeciągnij do świecącego pierścienia (hooked → at-P). Scena: siatka całkowita; v: przenieś całą strzałkę; strefa przyciągania (10) | — | — |
| `1.2b` | Ćwiczenie 1.2 — wektor zaczepiony | Koniec wektora | goal | `snap` | przeciągnij do świecącego pierścienia (hooked → at-Q). Scena: siatka całkowita; v: przeciągnij grot (kierunek i długość); strefa przyciągania (10) | — | — |
| `1.2c` | Ćwiczenie 1.2 — wektor zaczepiony | Składowe | explore | `continue` | przeczytaj i idź dalej | — | — |
| `1.3` | Ćwiczenie 1.3 — długość | Ustaw długość | goal | `length` | ustaw \|v\| ≈ 4 (a, tolerancja 0.22). Scena: okrąg przewodnik \|v\|=4; v: przeciągnij grot (kierunek i długość) | — | — |
| `1.4.0` | Ćwiczenie 1.4 — skalar | λ = 2 | goal | `lambda` | ustaw λ ≈ 2 (tolerancja 0.14). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | — | — |
| `1.4.1` | Ćwiczenie 1.4 — skalar | λ = -1 | goal | `lambda` | ustaw λ ≈ -1 (tolerancja 0.14). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | — | — |
| `1.4.2` | Ćwiczenie 1.4 — skalar | λ = 0.5 | goal | `lambda` | ustaw λ ≈ 0.5 (tolerancja 0.1). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ) | — | — |
| `1.5.0` | Ćwiczenie 1.5 — kombinacje | a+b | goal | `touch` | dotknij wskazany obiekt (id: c0). Scena: bez odczytów na żywo | — | — |
| `1.5.1` | Ćwiczenie 1.5 — kombinacje | a−b | goal | `touch` | dotknij wskazany obiekt (id: c2). Scena: bez odczytów na żywo | — | — |
| `1.5.2` | Ćwiczenie 1.5 — kombinacje | −a | goal | `touch` | dotknij wskazany obiekt (id: c4). Scena: bez odczytów na żywo | — | — |
| `1.5.3` | Ćwiczenie 1.5 — kombinacje | 2a | goal | `touch` | dotknij wskazany obiekt (id: c3). Scena: bez odczytów na żywo | — | — |

### 1.1 — Wskaż punkt

- **Sekcja:** Ćwiczenie 1.1 — punkt w R²
- **Interakcja:** dotknij wskazany obiekt (id: p5). Scena: siatka całkowita
- **Treść (A=B=C w ćwiczeniach):** Na tablicy widzisz współrzędne minus 3, minus 3. Najpierw iks, potem igrek. Na scenie jest dziesięć punktów. Wskaż ten właściwy. Ujemne iks lub igrek to strona przeciwna do kierunku osi.
- **Po błędzie:** To inny punkt. Szukaj podanych współrzędnych.

### m1-loop-0 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 1.2a — Początek wektora

- **Sekcja:** Ćwiczenie 1.2 — wektor zaczepiony
- **Interakcja:** przeciągnij do świecącego pierścienia (hooked → at-P). Scena: siatka całkowita; v: przenieś całą strzałkę; strefa przyciągania (10)
- **Treść (A=B=C w ćwiczeniach):** Na tablicy początek to 3, 0, a koniec 1, 1. Chwyć początek wektora i ustaw go w pierwszym punkcie. Siatka przyciąga do całkowitych współrzędnych.
- **Po błędzie:** To inny punkt. Szukaj podanych współrzędnych.

### 1.2b — Koniec wektora

- **Sekcja:** Ćwiczenie 1.2 — wektor zaczepiony
- **Interakcja:** przeciągnij do świecącego pierścienia (hooked → at-Q). Scena: siatka całkowita; v: przeciągnij grot (kierunek i długość); strefa przyciągania (10)
- **Treść (A=B=C w ćwiczeniach):** Teraz chwyć grot i ustaw go w punkcie końcowym 1, 1. Początek zostaje na miejscu. To wektor zaczepiony od pierwszego punktu do drugiego.
- **Po błędzie:** To inny punkt. Szukaj podanych współrzędnych.

### 1.2c — Składowe

- **Sekcja:** Ćwiczenie 1.2 — wektor zaczepiony
- **Interakcja:** przeczytaj i idź dalej
- **Treść (A=B=C w ćwiczeniach):** Wektor jest zaczepiony we właściwych punktach. Jego składowe to różnica współrzędnych końca i początku: minus 2, 1.
- **Wzór:** v = (-2, 1)

### m1-loop-1 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 1.3 — Ustaw długość

- **Sekcja:** Ćwiczenie 1.3 — długość
- **Interakcja:** ustaw |v| ≈ 4 (a, tolerancja 0.22). Scena: okrąg przewodnik |v|=4; v: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Wektor jest zaczepiony w początku układu. Ustaw grot tak, by długość strzałki wynosiła 4. Kierunek możesz wybrać dowolnie. Początek zostaje w punkcie O.

### m1-loop-2 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 1.4.0 — λ = 2

- **Sekcja:** Ćwiczenie 1.4 — skalar
- **Interakcja:** ustaw λ ≈ 2 (tolerancja 0.14). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ)
- **Treść (A=B=C w ćwiczeniach):** Na tablicy docelowe lambda wynosi 2. Chwyć grot i przeciągnij go wzdłuż linii wektora, aż etykieta lambda wskaże tę wartość. Wydłużenie to lambda większe od jednego, druga strona linii to lambda ujemne.

### 1.4.1 — λ = -1

- **Sekcja:** Ćwiczenie 1.4 — skalar
- **Interakcja:** ustaw λ ≈ -1 (tolerancja 0.14). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ)
- **Treść (A=B=C w ćwiczeniach):** Na tablicy docelowe lambda wynosi minus 1. Chwyć grot i przeciągnij go wzdłuż linii wektora, aż etykieta lambda wskaże tę wartość. Wydłużenie to lambda większe od jednego, druga strona linii to lambda ujemne.

### 1.4.2 — λ = 0.5

- **Sekcja:** Ćwiczenie 1.4 — skalar
- **Interakcja:** ustaw λ ≈ 0.5 (tolerancja 0.1). Scena: suwak λ; λa: przeciągnij grot wzdłuż prostej działania (λ)
- **Treść (A=B=C w ćwiczeniach):** Na tablicy docelowe lambda wynosi zero przecinek pięć. Chwyć grot i przeciągnij go wzdłuż linii wektora, aż etykieta lambda wskaże tę wartość. Wydłużenie to lambda większe od jednego, druga strona linii to lambda ujemne.

### m1-loop-3 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 1.5.0 — a+b

- **Sekcja:** Ćwiczenie 1.5 — kombinacje
- **Interakcja:** dotknij wskazany obiekt (id: c0). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Wskaż wektor będący sumą a i b. Zielony to a, niebieski to b.
- **Po błędzie:** To inna kombinacja. Porównaj z a i b.

### 1.5.1 — a−b

- **Sekcja:** Ćwiczenie 1.5 — kombinacje
- **Interakcja:** dotknij wskazany obiekt (id: c2). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Teraz wskaż różnicę a minus b. To jak dodać do a wektor przeciwny do b. Zielony to a, niebieski to b.
- **Po błędzie:** To inna kombinacja. Porównaj z a i b.

### 1.5.2 — −a

- **Sekcja:** Ćwiczenie 1.5 — kombinacje
- **Interakcja:** dotknij wskazany obiekt (id: c4). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Wskaż wektor przeciwny do a: ta sama długość, przeciwny zwrot. Zielony to a, niebieski to b.
- **Po błędzie:** To inna kombinacja. Porównaj z a i b.

### 1.5.3 — 2a

- **Sekcja:** Ćwiczenie 1.5 — kombinacje
- **Interakcja:** dotknij wskazany obiekt (id: c3). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Na koniec wskaż podwojenie a: ten sam zwrot, dwa razy dłuższy. Zielony to a, niebieski to b.
- **Po błędzie:** To inna kombinacja. Porównaj z a i b.

### m1-loop-4 — menu pętli

> To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.

Opcje: **Jeszcze raz** (`retry`), **Sala** (`sala`).

## Lekcja 2 — Wektor w 3D

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Ważny Wiktor, Nina Sitnik

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `2.1a` | Ćwiczenie 2.1 — punkt i wektor wodzący | Wskaż punkt | goal | `touch` | dotknij wskazany obiekt (id: p3). Scena: siatka całkowita | — | — |
| `2.1b` | Ćwiczenie 2.1 — punkt i wektor wodzący | Wektor wodzący | explore | `continue` | przeczytaj i idź dalej | — | — |
| `2.2` | Ćwiczenie 2.2 — kombinacja i, j, k | Wskaż kombinację | goal | `touch` | dotknij wskazany obiekt (id: c2). Scena: bez odczytów na żywo | — | — |
| `2.3a` | Ćwiczenie 2.3 — suma i różnica | a plus b | goal | `touch` | dotknij wskazany obiekt (id: c0). Scena: bez odczytów na żywo | — | — |
| `2.3b` | Ćwiczenie 2.3 — suma i różnica | a minus b | goal | `touch` | dotknij wskazany obiekt (id: c2). Scena: bez odczytów na żywo | — | — |
| `2.4` | Ćwiczenie 2.4 — skalowanie | λ = 1/2 | goal | `touch` | dotknij wskazany obiekt (id: c4). Scena: bez odczytów na żywo | — | — |
| `2.5` | Ćwiczenie 2.5 — normalna do płaszczyzny | Wskaż normalną | goal | `touch-any` | wybierz właściwy punkt (id: c3 \| c4) | — | — |

### 2.1a — Wskaż punkt

- **Sekcja:** Ćwiczenie 2.1 — punkt i wektor wodzący
- **Interakcja:** dotknij wskazany obiekt (id: p3). Scena: siatka całkowita
- **Treść (A=B=C w ćwiczeniach):** W przestrzeni punkt ma trzy współrzędne. Na tablicy widzisz minus 3, minus 3, 3. Wskaż odpowiadający jej punkt. Ujemna współrzędna to strona przeciwna do kierunku osi.
- **Po błędzie:** To inny punkt.

### 2.1b — Wektor wodzący

- **Sekcja:** Ćwiczenie 2.1 — punkt i wektor wodzący
- **Interakcja:** przeczytaj i idź dalej
- **Treść (A=B=C w ćwiczeniach):** Po wyborze punktu powstaje wektor zaczepiony w początku układu, od O do wybranego punktu. Jego składowe to właśnie współrzędne tego punktu.

### m2-loop-0 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 2.2 — Wskaż kombinację

- **Sekcja:** Ćwiczenie 2.2 — kombinacja i, j, k
- **Interakcja:** dotknij wskazany obiekt (id: c2). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Na tablicy widzisz i plus j plus 2 k. Współczynniki przy i, j i k to składowe. Wskaż wektor równy tej kombinacji liniowej wersorów.
- **Po błędzie:** To inna kombinacja wersorów.
- **Oczekiwane:** i + j + 2k

### m2-loop-1 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 2.3a — a plus b

- **Sekcja:** Ćwiczenie 2.3 — suma i różnica
- **Interakcja:** dotknij wskazany obiekt (id: c0). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Wskaż wektor będący sumą a i b. Składowe dodane osobno w każdej osi. Zielony to a, niebieski to b.
- **Po błędzie:** To nie ta kombinacja.

### 2.3b — a minus b

- **Sekcja:** Ćwiczenie 2.3 — suma i różnica
- **Interakcja:** dotknij wskazany obiekt (id: c2). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Teraz wskaż różnicę a minus b. To to samo, co dodać do a wektor przeciwny do b.
- **Po błędzie:** To nie ta kombinacja.

### m2-loop-2 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 2.4 — λ = 1/2

- **Sekcja:** Ćwiczenie 2.4 — skalowanie
- **Interakcja:** dotknij wskazany obiekt (id: c4). Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Dany jest wektor a i współczynnik lambda równa się jedna druga. Skalowanie mnoży każdą składową przez lambda. Wskaż wektor równy lambda a. Przy lambda dodatnim zwrot jest ten sam, przy ujemnym przeciwny.
- **Po błędzie:** To nie jest wynik skalowania a o podane λ.

### m2-loop-3 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 2.5 — Wskaż normalną

- **Sekcja:** Ćwiczenie 2.5 — normalna do płaszczyzny
- **Interakcja:** wybierz właściwy punkt (id: c3 | c4)
- **Treść (A=B=C w ćwiczeniach):** Na scenie widzisz płaszczyznę. Wskaż wektor do niej prostopadły, normalną. Dopuszczalny jest też zwrot przeciwny. Strzałka leżąca na płaszczyźnie albo skośna do niej nie jest normalną.
- **Po błędzie:** Ten wektor nie jest prostopadły do płaszczyzny.

### m2-loop-4 — menu pętli

> To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.

Opcje: **Jeszcze raz** (`retry`), **Sala** (`sala`).

## Lekcja 3 — Iloczyn skalarny

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz, Końka Tomasz, Dudek Tomasz, Uziembło Kacper

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `3.1` | Ćwiczenie 3.1 — ustaw iloczyn skalarny | a · b = -6 | goal | `dot-value` | ustaw a · b ≈ -6 (ta·tb, tolerancja 0.35). Scena: macierz 3×3 na żywo; siatka całkowita; b: przeciągnij grot (kierunek i długość) | — | — |
| `3.2a` | Ćwiczenie 3.2 — położenie B | Znak iloczynu | goal | `quiz` | wybierz odpowiedź: ○ prostopadły; ✓ równoległy, ten sam zwrot; ○ równoległy, przeciwny zwrot | — | — |
| `3.2b` | Ćwiczenie 3.2 — odsłona B | Oto B | explore | `continue` | przeczytaj i idź dalej | — | — |
| `3.3` | Ćwiczenie 3.3 — kąt przy stałych długościach | a · b = 3 | goal | `dot-value` | ustaw a · b ≈ 3 (ta·tb, tolerancja 0.4). Scena: suwak kąta α; b: obróć grot (długość zablokowana) | — | — |
| `3.4a` | Ćwiczenie 3.4 — oszacuj iloczyn | Przedział | goal | `quiz` | wybierz odpowiedź: ○ −24 … −20; ○ −19 … −15; ○ −14 … −10; ○ −9 … −5; ○ −4 … −1; ○ 0; ○ 1 … 5; ○ 6 … 10; ○ 11 … 15; ○ 16 … 20; ✓ 21 … 24. Scena: bez odczytów na żywo | — | — |
| `3.4b` | Ćwiczenie 3.4 — odsłona | Wartość | explore | `continue` | przeczytaj i idź dalej | — | — |
| `3.5.0` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | a · b · c | goal | `quiz` | wybierz odpowiedź: ○ LICZBA; ○ WEKTOR; ✓ NIEWYKONALNE | — | — |
| `3.5.1` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | a · (b + c) | goal | `quiz` | wybierz odpowiedź: ✓ LICZBA; ○ WEKTOR; ○ NIEWYKONALNE | — | — |
| `3.5.2` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | a · b | goal | `quiz` | wybierz odpowiedź: ✓ LICZBA; ○ WEKTOR; ○ NIEWYKONALNE | — | — |
| `3.5.3` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | \|a\| b | goal | `quiz` | wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE | — | — |
| `3.5.4` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | a + b | goal | `quiz` | wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE | — | — |
| `3.5.5` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | (a · b) + c | goal | `quiz` | wybierz odpowiedź: ○ LICZBA; ○ WEKTOR; ✓ NIEWYKONALNE | — | — |
| `3.5.6` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | (a + b) · (a − b) | goal | `quiz` | wybierz odpowiedź: ✓ LICZBA; ○ WEKTOR; ○ NIEWYKONALNE | — | — |
| `3.5.7` | Ćwiczenie 3.5 — liczba, wektor, niewykonalne | (a · b) a | goal | `quiz` | wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE | — | — |

### 3.1 — a · b = -6

- **Sekcja:** Ćwiczenie 3.1 — ustaw iloczyn skalarny
- **Interakcja:** ustaw a · b ≈ -6 (ta·tb, tolerancja 0.35). Scena: macierz 3×3 na żywo; siatka całkowita; b: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Masz dany wektor a i docelową wartość iloczynu skalarnego S gwiazdka równa się minus 6. Na tablicy widać a tensor b, a ślad tej macierzy to a kropka b. Ustaw niebieski wektor b tak, by ślad miał zadaną wartość.

### m3-loop-0 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 3.2a — Znak iloczynu

- **Sekcja:** Ćwiczenie 3.2 — położenie B
- **Interakcja:** wybierz odpowiedź: ○ prostopadły; ✓ równoległy, ten sam zwrot; ○ równoległy, przeciwny zwrot
- **Treść (A=B=C w ćwiczeniach):** Widzisz wektor A. Wektor B jest ukryty. Iloczyn skalarny a kropka b wynosi 6. Czy B jest prostopadły do A, równoległy o tym samym zwrocie, czy równoległy o przeciwnym zwrocie? Zero oznacza prostopadłość, znak dodatni przy równoległości ten sam zwrot, znak ujemny zwrot przeciwny.
- **Po błędzie:** Inna relacja. Zerowy iloczyn to prostopadłość, a znak przy równoległości ustala zwrot.
- **Wzór:** a · b = 6

### 3.2b — Oto B

- **Sekcja:** Ćwiczenie 3.2 — odsłona B
- **Interakcja:** przeczytaj i idź dalej
- **Treść (A=B=C w ćwiczeniach):** Oto wektor B. Porównaj go z A i z tym, co wybrałeś.
- **Wzór:** a · b = 6

### m3-loop-1 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 3.3 — a · b = 3

- **Sekcja:** Ćwiczenie 3.3 — kąt przy stałych długościach
- **Interakcja:** ustaw a · b ≈ 3 (ta·tb, tolerancja 0.4). Scena: suwak kąta α; b: obróć grot (długość zablokowana)
- **Treść (A=B=C w ćwiczeniach):** Długości obu wektorów są ustalone: moduł a równa się 3, moduł b równa się 2. Możesz zmieniać tylko kąt. Ustaw wektory tak, aby iloczyn skalarny wynosił 3.

### m3-loop-2 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 3.4a — Przedział

- **Sekcja:** Ćwiczenie 3.4 — oszacuj iloczyn
- **Interakcja:** wybierz odpowiedź: ○ −24 … −20; ○ −19 … −15; ○ −14 … −10; ○ −9 … −5; ○ −4 … −1; ○ 0; ○ 1 … 5; ○ 6 … 10; ○ 11 … 15; ○ 16 … 20; ✓ 21 … 24. Scena: bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Obejrzyj wektory a i b. Nie licz współrzędnych. Oszacuj iloczyn skalarny z kąta, zwrotu i długości, a potem wskaż przedział.
- **Po błędzie:** To inny przedział. Ostry kąt daje wynik dodatni, rozwarty ujemny, a kąt prosty zero.

### 3.4b — Wartość

- **Sekcja:** Ćwiczenie 3.4 — odsłona
- **Interakcja:** przeczytaj i idź dalej
- **Treść (A=B=C w ćwiczeniach):** Oto dokładna wartość iloczynu skalarnego: a kropka b równa się 21. Porównaj ją z przedziałem, który wybrałeś.
- **Wzór:** a · b = 21

### m3-loop-3 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 3.5.0 — a · b · c

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ○ LICZBA; ○ WEKTOR; ✓ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a kropka b kropka c. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** a · b · c to NIEWYKONALNE.
- **Wzór:** a · b · c

### 3.5.1 — a · (b + c)

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ✓ LICZBA; ○ WEKTOR; ○ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a kropka, nawias b plus c. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** a · (b + c) to LICZBA.
- **Wzór:** a · (b + c)

### 3.5.2 — a · b

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ✓ LICZBA; ○ WEKTOR; ○ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a kropka b. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** a · b to LICZBA.
- **Wzór:** a · b

### 3.5.3 — |a| b

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: moduł a razy b. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** |a| b to WEKTOR.
- **Wzór:** |a| b

### 3.5.4 — a + b

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a plus b. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** a + b to WEKTOR.
- **Wzór:** a + b

### 3.5.5 — (a · b) + c

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ○ LICZBA; ○ WEKTOR; ✓ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: nawias a kropka b, plus c. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** (a · b) + c to NIEWYKONALNE.
- **Wzór:** (a · b) + c

### 3.5.6 — (a + b) · (a − b)

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ✓ LICZBA; ○ WEKTOR; ○ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: nawias a plus b, kropka nawias a minus b. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** (a + b) · (a − b) to LICZBA.
- **Wzór:** (a + b) · (a − b)

### 3.5.7 — (a · b) a

- **Sekcja:** Ćwiczenie 3.5 — liczba, wektor, niewykonalne
- **Interakcja:** wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: nawias a kropka b, razy a. Iloczyn skalarny daje liczbę. Suma wektorów i skalar razy wektor dają wektor. Wektor plus skalar jest niewykonalny.
- **Po błędzie:** (a · b) a to WEKTOR.
- **Wzór:** (a · b) a

### m3-loop-4 — menu pętli

> To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.

Opcje: **Jeszcze raz** (`retry`), **Sala** (`sala`).

## Lekcja 4 — Iloczyn wektorowy

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Uziembło Kacper, Końka Tomasz, Dudek Tomasz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `4.1` | Ćwiczenie 4.1 — wskaż a × b | Iloczyn wektorowy | goal | `touch` | dotknij wskazany obiekt (id: c3). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo | — | — |
| `4.2` | Ćwiczenie 4.2 — odtwórz czynnik | Znajdź b | goal | `touch` | dotknij wskazany obiekt (id: c4). Scena: reguła prawej dłoni | — | — |
| `4.3a` | Ćwiczenie 4.3 — wyznacznik i Sarrus | Wypełnij macierz | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (ax, ay, az, bx, by, bz). Scena: schemat Sarrusa (cross-frame); przyciski etykiet (aᵧ = 2, a_z = 1, bᵧ = -1, bₓ = 1, b_z = -1, aₓ = 0) | — | — |
| `4.3b` | Ćwiczenie 4.3 — wynik Sarrusa | Odczytaj a × b | goal | `quiz` | wybierz odpowiedź: ○ (1, -1, -1); ✓ (-1, 1, -2); ○ (1, -1, 2); ○ (0, 2, 1). Scena: równoległobok; schemat Sarrusa (cross-result); bez odczytów na żywo | — | — |
| `4.4a` | Ćwiczenie 4.4 — siatka całkowita | Ustaw a | goal | `place` | przenieś punkt do celu (a → (1, 2, 0), tolerancja 0.35). Scena: siatka całkowita; a: przeciągnij grot (kierunek i długość) | — | — |
| `4.4b` | Ćwiczenie 4.4 — siatka całkowita | Ustaw b | goal | `place` | przenieś punkt do celu (b → (2, 1, 2), tolerancja 0.35). Scena: siatka całkowita; b: przeciągnij grot (kierunek i długość) | — | — |
| `4.4c` | Ćwiczenie 4.4 — siatka całkowita | Ustaw a × b | goal | `place` | przenieś punkt do celu (r → (4, -2, -3), tolerancja 0.4). Scena: równoległobok; siatka całkowita; a×b: przeciągnij grot (kierunek i długość) | — | — |
| `4.5a` | Ćwiczenie 4.5 — pole równoległoboku | P = 2 | goal | `area-value` | ustaw \|a × b\| ≈ 2 (a×b, tolerancja 0.35). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana) | — | — |
| `4.5b` | Ćwiczenie 4.5 — pole trójkąta | ½P = 2 | goal | `area-value` | ustaw \|a × b\| ≈ 4 (a×b, tolerancja 0.35). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana) | — | — |
| `4.5c` | Ćwiczenie 4.5 — pole maksymalne | P_max = 6 | goal | `area-value` | ustaw \|a × b\| ≈ 6 (a×b, tolerancja 0.3). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana) | — | — |
| `4.5d` | Ćwiczenie 4.5 — pole zero | P = 0 | goal | `area-value` | ustaw \|a × b\| ≈ 0 (a×b, tolerancja 0.28). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana) | — | — |

### 4.1 — Iloczyn wektorowy

- **Sekcja:** Ćwiczenie 4.1 — wskaż a × b
- **Interakcja:** dotknij wskazany obiekt (id: c3). Scena: równoległobok; reguła prawej dłoni; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Przed tobą dwa wektory: zielone a i niebieskie b. Wskaż ich iloczyn wektorowy, wektor prostopadły do obu, o zwrocie zgodnym z regułą prawej dłoni. Wektor przeciwny nie jest poprawny.
- **Po błędzie:** To nie a×b. Sprawdź zwrot (prawa dłoń) i prostopadłość.

### m4-loop-0 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 4.2 — Znajdź b

- **Sekcja:** Ćwiczenie 4.2 — odtwórz czynnik
- **Interakcja:** dotknij wskazany obiekt (id: c4). Scena: reguła prawej dłoni
- **Treść (A=B=C w ćwiczeniach):** Znasz wynik iloczynu wektorowego oraz jeden czynnik. Wskaż drugi czynnik, który razem z danym wektorem daje złoty wynik. Szukasz wektora b.
- **Po błędzie:** To nie ten czynnik. Pamiętaj: r jest prostopadłe do obu.

### m4-loop-1 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 4.3a — Wypełnij macierz

- **Sekcja:** Ćwiczenie 4.3 — wyznacznik i Sarrus
- **Interakcja:** dotknij wszystkie wskazane obiekty, we wskazanej kolejności (ax, ay, az, bx, by, bz). Scena: schemat Sarrusa (cross-frame); przyciski etykiet (aᵧ = 2, a_z = 1, bᵧ = -1, bₓ = 1, b_z = -1, aₓ = 0)
- **Treść (A=B=C w ćwiczeniach):** Iloczyn wektorowy zapiszesz jako wyznacznik: w pierwszym wierszu wersory, pod spodem składowe a i b. a równa się 0, 2, 1. b równa się 1, minus 1, minus 1. Dotykaj etykiet w kolejności podświetlanego pola: najpierw wiersz a, potem wiersz b.
- **Po błędzie:** Inna kolejność. Najpierw wiersz a, potem wiersz b.
- **Wzór:** | i   j   k  | / | aₓ  aᵧ  a_z | / | bₓ  bᵧ  b_z |

### 4.3b — Odczytaj a × b

- **Sekcja:** Ćwiczenie 4.3 — wynik Sarrusa
- **Interakcja:** wybierz odpowiedź: ○ (1, -1, -1); ✓ (-1, 1, -2); ○ (1, -1, 2); ○ (0, 2, 1). Scena: równoległobok; schemat Sarrusa (cross-result); bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Macierz jest gotowa. Reguła Sarrusa zbiera iloczyny przy wersorach. Wynikiem jest wektor, nie liczba. Który zapis to a krzyżyk b?
- **Po błędzie:** a × b = (-1, 1, -2).

### m4-loop-2 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 4.4a — Ustaw a

- **Sekcja:** Ćwiczenie 4.4 — siatka całkowita
- **Interakcja:** przenieś punkt do celu (a → (1, 2, 0), tolerancja 0.35). Scena: siatka całkowita; a: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Ustaw zielony wektor a według tablicy docelowej 1, 2, 0. Gdy składowa jest poprawna, grot siada na siatce całkowitej.

### 4.4b — Ustaw b

- **Sekcja:** Ćwiczenie 4.4 — siatka całkowita
- **Interakcja:** przenieś punkt do celu (b → (2, 1, 2), tolerancja 0.35). Scena: siatka całkowita; b: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Teraz niebieski wektor b według tablicy 2, 1, 2. Te same zasady: docelowe składowe i przyciągnięcie do siatki.

### 4.4c — Ustaw a × b

- **Sekcja:** Ćwiczenie 4.4 — siatka całkowita
- **Interakcja:** przenieś punkt do celu (r → (4, -2, -3), tolerancja 0.4). Scena: równoległobok; siatka całkowita; a×b: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** a i b są ustawione. Ustaw pomarańczowy wektor wyniku w a krzyżyk b równa się 4, minus 2, minus 3. Kierunek i zwrot zgodne z regułą prawej dłoni, długość równa polu równoległoboku.

### m4-loop-3 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 4.5a — P = 2

- **Sekcja:** Ćwiczenie 4.5 — pole równoległoboku
- **Interakcja:** ustaw |a × b| ≈ 2 (a×b, tolerancja 0.35). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana)
- **Treść (A=B=C w ćwiczeniach):** Długości a i b są ustalone: moduł a równa się 3, moduł b równa się 2. Możesz tylko zmieniać kąt. Pierwszy cel: pole równoległoboku ma wynosić 2.

### 4.5b — ½P = 2

- **Sekcja:** Ćwiczenie 4.5 — pole trójkąta
- **Interakcja:** ustaw |a × b| ≈ 4 (a×b, tolerancja 0.35). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana)
- **Treść (A=B=C w ćwiczeniach):** Drugi cel: pole trójkąta między a i b ma wynosić 2. Trójkąt to połowa równoległoboku, więc pole równoległoboku ma być 4.

### 4.5c — P_max = 6

- **Sekcja:** Ćwiczenie 4.5 — pole maksymalne
- **Interakcja:** ustaw |a × b| ≈ 6 (a×b, tolerancja 0.3). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana)
- **Treść (A=B=C w ćwiczeniach):** Trzeci cel: największe możliwe pole przy tych długościach, czyli 6. Ustaw wektory prostopadle.

### 4.5d — P = 0

- **Sekcja:** Ćwiczenie 4.5 — pole zero
- **Interakcja:** ustaw |a × b| ≈ 0 (a×b, tolerancja 0.28). Scena: suwak kąta α; równoległobok; b: obróć grot (długość zablokowana)
- **Treść (A=B=C w ćwiczeniach):** Czwarty cel: sprowadź pole do zera. Ustaw wektory równolegle, kąt zero albo sto osiemdziesiąt stopni.

### m4-loop-4 — menu pętli

> To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.

Opcje: **Jeszcze raz** (`retry`), **Sala** (`sala`).

## Lekcja 5 — Iloczyn mieszany

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: Maria Bogusz, Ważny Wiktor, Valellis Mateusz, Uziembło Kacper

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `5.1a` | Ćwiczenie 5.1 | Ustaw a | goal | `place` | przenieś punkt do celu (a → (-5, -5, 5), tolerancja 0.35). Scena: siatka całkowita; bez odczytów na żywo; a: przeciągnij grot (kierunek i długość) | — | — |
| `5.1b` | Ćwiczenie 5.1 | Ustaw b | goal | `place` | przenieś punkt do celu (b → (2, 0, -1), tolerancja 0.35). Scena: żywy wektor a×b; równoległobok; siatka całkowita; bez odczytów na żywo; b: przeciągnij grot (kierunek i długość) | — | — |
| `5.1c` | Ćwiczenie 5.1 | Ustaw c | goal | `place` | przenieś punkt do celu (c → (4, 0, -2), tolerancja 0.35). Scena: żywy wektor a×b; równoległościan; siatka całkowita; bez odczytów na żywo; c: przeciągnij grot (kierunek i długość) | — | — |
| `5.1d` | Ćwiczenie 5.1 | Komplanarne? | goal | `quiz` | wybierz odpowiedź: ✓ TAK; ○ NIE. Scena: żywy wektor a×b; równoległościan; bez odczytów na żywo | — | — |
| `5.2a` | Ćwiczenie 5.2 — zadana objętość | V = 0 | goal | `triple-volume` | ustaw \|[a, b, c]\| ≈ 0 (abs, 0). Scena: równoległościan; siatka całkowita; c: przeciągnij grot (kierunek i długość) | — | — |
| `5.2b` | Ćwiczenie 5.2 — zadana objętość | V* = 2 | goal | `triple-volume` | ustaw \|[a, b, c]\| ≈ 2 (abs, 2). Scena: równoległościan; siatka całkowita; c: przeciągnij grot (kierunek i długość) | — | — |
| `5.2c` | Ćwiczenie 5.2 — inna niewiadoma | Szukasz b, V* = 6 | goal | `triple-volume` | ustaw \|[a, b, c]\| ≈ 6 (abs, 6). Scena: równoległościan; siatka całkowita; b: przeciągnij grot (kierunek i długość) | — | — |
| `5.3a` | Ćwiczenie 5.3 — macierz 3×3 i Sarrus | Wypełnij macierz | goal | `touch-all` | dotknij wszystkie wskazane obiekty, we wskazanej kolejności (ax, ay, az, bx, by, bz, cx, cy, cz). Scena: równoległościan; schemat Sarrusa (triple); przyciski etykiet (a_z = 1, bₓ = 3, aᵧ = -2, b_z = 5, aₓ = -4, cᵧ = 1, cₓ = 1, bᵧ = -5, c_z = 2) | — | — |
| `5.3b` | Ćwiczenie 5.3 — wynik Sarrusa | Odczytaj S | goal | `quiz` | wybierz odpowiedź: ○ 74; ○ -70; ○ 65; ✓ 70. Scena: równoległościan; schemat Sarrusa (triple) | — | — |
| `5.4a` | Ćwiczenie 5.4 — oszacuj objętość | Przedział | goal | `quiz` | wybierz odpowiedź: ○ −16 … −13; ○ −12 … −9; ○ −8 … −5; ✓ −4 … −1; ○ 0; ○ 1 … 4; ○ 5 … 8; ○ 9 … 12; ○ 13 … 16. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.4b` | Ćwiczenie 5.4 — odsłona | Wartość | explore | `continue` | przeczytaj i idź dalej. Scena: równoległościan | — | — |
| `5.5a` | Ćwiczenie 5.5 — skale osi jednostkowych | Skala a | goal | `place` | przenieś punkt do celu (a → (1, 0, 0), tolerancja 0.3). Scena: równoległościan; siatka całkowita; a: przeciągnij grot (kierunek i długość) | — | — |
| `5.5b` | Ćwiczenie 5.5 — skale osi jednostkowych | Skala b | goal | `place` | przenieś punkt do celu (b → (0, -1, 0), tolerancja 0.3). Scena: równoległościan; siatka całkowita; b: przeciągnij grot (kierunek i długość) | — | — |
| `5.5c` | Ćwiczenie 5.5 — skale osi jednostkowych | Skala c | goal | `place` | przenieś punkt do celu (c → (0, 0, -3), tolerancja 0.3). Scena: równoległościan; siatka całkowita; c: przeciągnij grot (kierunek i długość) | — | — |
| `5.5d` | Ćwiczenie 5.5 — oszacuj M | Skala −6M … 6M | goal | `quiz` | wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ○ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ✓ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.5q.0` | Ćwiczenie 5.5 — działanie na M | Podwojenie b | goal | `quiz` | wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ○ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ✓ 6M. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.5q.1` | Ćwiczenie 5.5 — działanie na M | Kolejność a i c | goal | `quiz` | wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ✓ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.5q.2` | Ćwiczenie 5.5 — działanie na M | Kolejność b i c | goal | `quiz` | wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ✓ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.5q.3` | Ćwiczenie 5.5 — działanie na M | Kolejność a i b | goal | `quiz` | wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ✓ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.5q.4` | Ćwiczenie 5.5 — działanie na M | b równoległe do a | goal | `quiz` | wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ○ −3M; ○ −2M; ○ −M; ✓ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo | — | — |
| `5.6.0` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | (a ∘ b) × c | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ○ WEKTOR; ✓ BEZ SENSU | — | — |
| `5.6.1` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | \|a\| · (b × c) | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.2` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | a ∘ (b × c) | goal | `quiz` | wybierz odpowiedź: ✓ SKALAR; ○ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.3` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | (a × b) ∘ c | goal | `quiz` | wybierz odpowiedź: ✓ SKALAR; ○ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.4` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | (\|a\| ∘ b) × c | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.5` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | a × (b × c) | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.6` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | \|b\| ∘ (a × c) | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.7` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | a ∘ \|b × c\| | goal | `quiz` | wybierz odpowiedź: ✓ SKALAR; ○ WEKTOR; ○ BEZ SENSU | — | — |
| `5.6.8` | Ćwiczenie 5.6 — skalar, wektor, bez sensu | a × (b ∘ c) | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ○ WEKTOR; ✓ BEZ SENSU | — | — |

### 5.1a — Ustaw a

- **Sekcja:** Ćwiczenie 5.1
- **Interakcja:** przenieś punkt do celu (a → (-5, -5, 5), tolerancja 0.35). Scena: siatka całkowita; bez odczytów na żywo; a: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Ustaw zielony wektor a według tablicy. Gdy składowa jest poprawna, grot siada na siatce całkowitej. Potem odsłonisz iloczyn mieszany i ocenisz, czy wektory są komplanarne.

### 5.1b — Ustaw b

- **Sekcja:** Ćwiczenie 5.1
- **Interakcja:** przenieś punkt do celu (b → (2, 0, -1), tolerancja 0.35). Scena: żywy wektor a×b; równoległobok; siatka całkowita; bez odczytów na żywo; b: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Teraz niebieski wektor b według tablicy. Na scenie widoczny jest też iloczyn wektorowy.

### 5.1c — Ustaw c

- **Sekcja:** Ćwiczenie 5.1
- **Interakcja:** przenieś punkt do celu (c → (4, 0, -2), tolerancja 0.35). Scena: żywy wektor a×b; równoległościan; siatka całkowita; bez odczytów na żywo; c: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Ustaw czerwony wektor c według tablicy. Na scenie widoczny jest wynikowy iloczyn mieszany.

### 5.1d — Komplanarne?

- **Sekcja:** Ćwiczenie 5.1
- **Interakcja:** wybierz odpowiedź: ✓ TAK; ○ NIE. Scena: żywy wektor a×b; równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Czy wektory te są komplanarne? Wybierz tak albo nie.
- **Po błędzie:** Objętość zerowa — są współpłaszczyznowe.

### m5-loop-0 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 5.2a — V = 0

- **Sekcja:** Ćwiczenie 5.2 — zadana objętość
- **Interakcja:** ustaw |[a, b, c]| ≈ 0 (abs, 0). Scena: równoległościan; siatka całkowita; c: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Dane są dwa wektory i docelowa objętość. Zanim trafisz w V gwiazdka, ustaw c tak, by V równało się 0. Trzeci wektor leży wtedy w płaszczyźnie dwóch pozostałych.
- **Wzór:** V* = 2

### 5.2b — V* = 2

- **Sekcja:** Ćwiczenie 5.2 — zadana objętość
- **Interakcja:** ustaw |[a, b, c]| ≈ 2 (abs, 2). Scena: równoległościan; siatka całkowita; c: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Ustaw trzeci wektor tak, by objętość, moduł V, równała się V* z tablicy. Znak wyniku może być dodatni albo ujemny. Ważna jest wartość bezwzględna.
- **Wzór:** V* = 2

### 5.2c — Szukasz b, V* = 6

- **Sekcja:** Ćwiczenie 5.2 — inna niewiadoma
- **Interakcja:** ustaw |[a, b, c]| ≈ 6 (abs, 6). Scena: równoległościan; siatka całkowita; b: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Teraz szukasz wektora b. Dane są dwa pozostałe. Ustaw go tak, by moduł iloczynu mieszanego równał się V* z tablicy. Znak może być dodatni albo ujemny.
- **Wzór:** V* = 6

### m5-loop-1 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 5.3a — Wypełnij macierz

- **Sekcja:** Ćwiczenie 5.3 — macierz 3×3 i Sarrus
- **Interakcja:** dotknij wszystkie wskazane obiekty, we wskazanej kolejności (ax, ay, az, bx, by, bz, cx, cy, cz). Scena: równoległościan; schemat Sarrusa (triple); przyciski etykiet (a_z = 1, bₓ = 3, aᵧ = -2, b_z = 5, aₓ = -4, cᵧ = 1, cₓ = 1, bᵧ = -5, c_z = 2)
- **Treść (A=B=C w ćwiczeniach):** Ze składowych ułożysz macierz wyznacznika: wiersz to wektor, kolumna to oś. W macierzy świeci się kolejne pole. Dotykaj etykiet w kolejności wierszy a, b i c.
- **Po błędzie:** Inna kolejność. Wiersze: a, potem b, potem c.
- **Wzór:** | aₓ aᵧ a_z | / | bₓ bᵧ b_z | / | cₓ cᵧ c_z |

### 5.3b — Odczytaj S

- **Sekcja:** Ćwiczenie 5.3 — wynik Sarrusa
- **Interakcja:** wybierz odpowiedź: ○ 74; ○ -70; ○ 65; ✓ 70. Scena: równoległościan; schemat Sarrusa (triple)
- **Treść (A=B=C w ćwiczeniach):** Macierz gotowa. Reguła Sarrusa dopisze kolumny, zbierze iloczyny i pokaże wyznacznik. Ile wynosi iloczyn mieszany a, b, c? To ta sama liczba co wyznacznik.
- **Po błędzie:** [a, b, c] = 70.

### m5-loop-2 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 5.4a — Przedział

- **Sekcja:** Ćwiczenie 5.4 — oszacuj objętość
- **Interakcja:** wybierz odpowiedź: ○ −16 … −13; ○ −12 … −9; ○ −8 … −5; ✓ −4 … −1; ○ 0; ○ 1 … 4; ○ 5 … 8; ○ 9 … 12; ○ 13 … 16. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Przyjrzyj się układowi i bryle, bez odczytywania współrzędnych. Oceń grubość równoległościanu i orientację, a potem wskaż przedział iloczynu mieszanego. Zero oznacza układ komplanarny.
- **Po błędzie:** To inny przedział. Większa bryła daje większy moduł, a znak bierze się z orientacji.

### 5.4b — Wartość

- **Sekcja:** Ćwiczenie 5.4 — odsłona
- **Interakcja:** przeczytaj i idź dalej. Scena: równoległościan
- **Treść (A=B=C w ćwiczeniach):** Oto dokładna wartość: iloczyn mieszany a, b, c równa się minus 4. Porównaj ją z przedziałem, który wybrałeś.
- **Wzór:** [a, b, c] = -4

### m5-loop-3 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 5.5a — Skala a

- **Sekcja:** Ćwiczenie 5.5 — skale osi jednostkowych
- **Interakcja:** przenieś punkt do celu (a → (1, 0, 0), tolerancja 0.3). Scena: równoległościan; siatka całkowita; a: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Zaczynasz od wersorów osi i objętości M równa się 1. Ustaw a według tablicy. Każde skalowanie pomnoży objętość przez liczbę całkowitą.

### 5.5b — Skala b

- **Sekcja:** Ćwiczenie 5.5 — skale osi jednostkowych
- **Interakcja:** przenieś punkt do celu (b → (0, -1, 0), tolerancja 0.3). Scena: równoległościan; siatka całkowita; b: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Ustaw b według tablicy.

### 5.5c — Skala c

- **Sekcja:** Ćwiczenie 5.5 — skale osi jednostkowych
- **Interakcja:** przenieś punkt do celu (c → (0, 0, -3), tolerancja 0.3). Scena: równoległościan; siatka całkowita; c: przeciągnij grot (kierunek i długość)
- **Treść (A=B=C w ćwiczeniach):** Ustaw c według tablicy.

### 5.5d — Skala −6M … 6M

- **Sekcja:** Ćwiczenie 5.5 — oszacuj M
- **Interakcja:** wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ○ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ✓ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Oszacuj objętość równoległościanu, iloczyn mieszany ustawionych wektorów. Wybierz wartość na siatce od minus 6 M do 6 M.
- **Po błędzie:** Wynik to 3M.

### 5.5q.0 — Podwojenie b

- **Sekcja:** Ćwiczenie 5.5 — działanie na M
- **Interakcja:** wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ○ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ✓ 6M. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Podwój długość b. Oszacuj wynik na siatce od minus 6 M do 6 M.
- **Po błędzie:** Wynik to 6M.

### 5.5q.1 — Kolejność a i c

- **Sekcja:** Ćwiczenie 5.5 — działanie na M
- **Interakcja:** wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ✓ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Zamień kolejność a i c. Oszacuj wynik na siatce od minus 6 M do 6 M.
- **Po błędzie:** Wynik to −3M.

### 5.5q.2 — Kolejność b i c

- **Sekcja:** Ćwiczenie 5.5 — działanie na M
- **Interakcja:** wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ✓ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Zamień kolejność b i c. Oszacuj wynik na siatce od minus 6 M do 6 M.
- **Po błędzie:** Wynik to −3M.

### 5.5q.3 — Kolejność a i b

- **Sekcja:** Ćwiczenie 5.5 — działanie na M
- **Interakcja:** wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ✓ −3M; ○ −2M; ○ −M; ○ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Zamień kolejność a i b. Oszacuj wynik na siatce od minus 6 M do 6 M.
- **Po błędzie:** Wynik to −3M.

### 5.5q.4 — b równoległe do a

- **Sekcja:** Ćwiczenie 5.5 — działanie na M
- **Interakcja:** wybierz odpowiedź: ○ −6M; ○ −5M; ○ −4M; ○ −3M; ○ −2M; ○ −M; ✓ 0; ○ M; ○ 2M; ○ 3M; ○ 4M; ○ 5M; ○ 6M. Scena: równoległościan; bez odczytów na żywo
- **Treść (A=B=C w ćwiczeniach):** Ustaw b równolegle do a. Oszacuj wynik na siatce od minus 6 M do 6 M.
- **Po błędzie:** Wynik to 0.

### m5-loop-4 — menu pętli

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

Opcje: **Jeszcze raz** (`retry`), **Następne ćwiczenie** (`next`), **Sala** (`sala`).

### 5.6.0 — (a ∘ b) × c

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ○ WEKTOR; ✓ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: nawias a kółko b, krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** (a ∘ b) × c to BEZ SENSU.
- **Wzór:** (a ∘ b) × c

### 5.6.1 — |a| · (b × c)

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: moduł a kropka, nawias b krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** |a| · (b × c) to WEKTOR.
- **Wzór:** |a| · (b × c)

### 5.6.2 — a ∘ (b × c)

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ✓ SKALAR; ○ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a kółko, nawias b krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** a ∘ (b × c) to SKALAR.
- **Wzór:** a ∘ (b × c)

### 5.6.3 — (a × b) ∘ c

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ✓ SKALAR; ○ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: nawias a krzyżyk b, kółko c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** (a × b) ∘ c to SKALAR.
- **Wzór:** (a × b) ∘ c

### 5.6.4 — (|a| ∘ b) × c

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: nawias moduł a kółko b, krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** (|a| ∘ b) × c to WEKTOR.
- **Wzór:** (|a| ∘ b) × c

### 5.6.5 — a × (b × c)

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a krzyżyk, nawias b krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** a × (b × c) to WEKTOR.
- **Wzór:** a × (b × c)

### 5.6.6 — |b| ∘ (a × c)

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie: moduł b kółko, nawias a krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** |b| ∘ (a × c) to WEKTOR.
- **Wzór:** |b| ∘ (a × c)

### 5.6.7 — a ∘ |b × c|

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ✓ SKALAR; ○ WEKTOR; ○ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a kółko moduł, nawias b krzyżyk c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** a ∘ |b × c| to SKALAR.
- **Wzór:** a ∘ |b × c|

### 5.6.8 — a × (b ∘ c)

- **Sekcja:** Ćwiczenie 5.6 — skalar, wektor, bez sensu
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ○ WEKTOR; ✓ BEZ SENSU
- **Treść (A=B=C w ćwiczeniach):** Sklasyfikuj wyrażenie a krzyżyk, nawias b kółko c. Skalar to liczba, wektor to strzałka, a bez sensu to zapis, którego się nie liczy.
- **Po błędzie:** a × (b ∘ c) to BEZ SENSU.
- **Wzór:** a × (b ∘ c)

### m5-loop-5 — menu pętli

> To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.

Opcje: **Jeszcze raz** (`retry`), **Sala** (`sala`).
