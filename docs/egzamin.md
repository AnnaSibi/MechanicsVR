# Egzamin — 10 pytań z całego kursu

Długość stała: **10 pytań**. Trudność zależy od ścieżki wybranej na stronie startowej. Pominiecie pytania liczy się jako błąd. Na końcu raport HTML (`ExamReport`).

| Ścieżka | Etykieta | Opis |
|---|---|---|
| A | łagodny | Plansza R², obrazki i proste strzałki — bez wzorów. |
| B | standard | R³, liczby całkowite, iloczyn skalarny i wektorowy. |
| C | wymagający | Wersory, Sarrus, iloczyn mieszany i klasyfikacja wyrażeń. |

## Szablon pytań (generator `buildExam`)

| # | ID | Temat | A (młodzież) | B (student) | C (student+) |
|---|---|---|---|---|---|
| 1 | e1 | punkt | 6 kropek w R², 1…3 | 8 punktów w R³, −2…2 | 8 punktów, −3…3, język „wektor wodzący OP” |
| 2 | e2 | kombinacja | „n w prawo i m w górę” | wskaż wektor combo | wskaż kombinację wersorów |
| 3 | e3 | suma | wskaż a+b | a+b albo a−b (50%) | 2a+b |
| 4 | e4 | skalar | λ = 2, ten sam zwrot | λ ∈ {−1, 2} | λ ∈ {−2, 3, −3} |
| 5 | e5 | długość | wskaż strzałkę o n kratkach | quiz długości a w R³ | quiz długości a z wzorem |
| 6 | e6 | iloczyn skalarny / kąt | quiz: prostopadłe / zgodnie / przeciwnie | oblicz a·b | a·b jako ślad a⊗b |
| 7 | e7 | klasyfikacja | strzałka / liczba / nie da się | LICZBA / WEKTOR / NIEWYKONALNE | SKALAR / WEKTOR / BEZ SENSU (m.in. [a,b,c], a×b) |
| 8 | e8 | a×b | wskaż strzałkę wystającą (prawa dłoń) | wskaż a×b wśród kandydatów | quiz współrzędnych + Sarrus |
| 9 | e9 | pole | kiedy ramka największa? (kąt prosty) | pole a×b dla a=(3,0,0), b=(0,2 lub 3,0) | pole a×b całkowite, a,b ∈ [−3,3] |
| 10 | e10 | pudełko / mieszany | czy spłaszczone? | TAK/NIE współpłaszczyznowość | oblicz [a,b,c]=(a×b)·c |

W punktach do wskazania **nie ma etykiet współrzędnych** — uczeń czyta polecenie, nie podpis pod kropką.

Źródło: `src/exam/buildExam.ts`. Przykłady poniżej: ziarno `7`.

## Przykład ścieżka A (łagodny, ziarno 7)

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `e1` | Pytanie 1 — punkt | Kropka na planszy | goal | `touch` | dotknij wskazany obiekt (id: p1). Scena: siatka całkowita | — | — |
| `e2` | Pytanie 2 — kombinacja | Kratki | goal | `touch` | dotknij wskazany obiekt (id: c5) | — | — |
| `e3` | Pytanie 3 — suma | a+b | goal | `touch` | dotknij wskazany obiekt (id: c4) | — | — |
| `e4` | Pytanie 4 — skalar | λ = 2 | goal | `touch` | dotknij wskazany obiekt (id: c3) | — | — |
| `e5` | Pytanie 5 — długość | \|v\| = 4 | goal | `touch` | dotknij wskazany obiekt (id: c2) | — | — |
| `e6` | Pytanie 6 — ustawienie strzałek | Kąt | goal | `quiz` | wybierz odpowiedź: ○ prostopadłe; ✓ w tę samą stronę; ○ w przeciwne strony | — | — |
| `e7` | Pytanie 7 — co to jest | długość plus strzałka | goal | `quiz` | wybierz odpowiedź: ○ strzałka; ○ liczba; ✓ nie da się | — | — |
| `e8` | Pytanie 8 — strzałka wystająca | Z planszy | goal | `touch` | dotknij wskazany obiekt (id: c0). Scena: równoległobok; reguła prawej dłoni | — | — |
| `e9` | Pytanie 9 — pole ramki | Największe pole | goal | `quiz` | wybierz odpowiedź: ○ gdy strzałki w tę samą stronę; ✓ gdy tworzą kąt prosty; ○ gdy jedna ma długość 0. Scena: równoległobok | — | — |
| `e10` | Pytanie 10 — pudełko | Objętość | goal | `quiz` | wybierz odpowiedź: ○ tak, spłaszczone; ✓ nie, ma objętość. Scena: równoległościan; bez odczytów na żywo | — | — |

### e1 — Kropka na planszy

- **Polecenie:** Dotknij kropkę o współrzędnych (1, 1).
- **Interakcja:** dotknij wskazany obiekt (id: p1). Scena: siatka całkowita
- **Oczekiwane:** (1, 1)
- **Po błędzie:** To inny punkt.

### e2 — Kratki

- **Polecenie:** Wskaż strzałkę: 3 w prawo i 1 w górę.
- **Interakcja:** dotknij wskazany obiekt (id: c5)
- **Oczekiwane:** 3 w prawo i 1 w górę
- **Po błędzie:** To inna kombinacja.

### e3 — a+b

- **Polecenie:** Wskaż strzałkę a plus b. Zielona to a, niebieska to b.
- **Interakcja:** dotknij wskazany obiekt (id: c4)
- **Oczekiwane:** a+b = (3, 5)
- **Po błędzie:** To inna kombinacja a i b.

### e4 — λ = 2

- **Polecenie:** Wskaż strzałkę dwa razy dłuższą, w tę samą stronę co zielona a.
- **Interakcja:** dotknij wskazany obiekt (id: c3)
- **Oczekiwane:** λa = (6, 6)
- **Po błędzie:** To nie λa. Sprawdź zwrot i długość.

### e5 — |v| = 4

- **Polecenie:** Wskaż strzałkę o długości 4 kratek.
- **Interakcja:** dotknij wskazany obiekt (id: c2)
- **Oczekiwane:** długość 4
- **Po błędzie:** Ta strzałka ma inną długość.

### e6 — Kąt

- **Polecenie:** Zielona i niebieska strzałka: czy są prostopadłe, w tę samą stronę, czy w przeciwne strony?
- **Interakcja:** wybierz odpowiedź: ○ prostopadłe; ✓ w tę samą stronę; ○ w przeciwne strony
- **Oczekiwane:** w tę samą stronę
- **Po błędzie:** Są w tę samą stronę.

### e7 — długość plus strzałka

- **Polecenie:** Co otrzymasz, gdy zrobisz: długość plus strzałka?
- **Interakcja:** wybierz odpowiedź: ○ strzałka; ○ liczba; ✓ nie da się
- **Oczekiwane:** nie da się
- **Po błędzie:** To jest: nie da się.

### e8 — Z planszy

- **Polecenie:** Zielona i niebieska leżą na planszy. Wskaż strzałkę, która wystaje z planszy w stronę do Ciebie (reguła prawej dłoni).
- **Interakcja:** dotknij wskazany obiekt (id: c0). Scena: równoległobok; reguła prawej dłoni
- **Oczekiwane:** strzałka w górę (oś Z)
- **Po błędzie:** Inny zwrot albo leży na planszy.

### e9 — Największe pole

- **Polecenie:** Kiedy ramka rozpięta na dwóch strzałkach ma największe pole?
- **Interakcja:** wybierz odpowiedź: ○ gdy strzałki w tę samą stronę; ✓ gdy tworzą kąt prosty; ○ gdy jedna ma długość 0. Scena: równoległobok
- **Oczekiwane:** gdy tworzą kąt prosty
- **Po błędzie:** Pole jest największe przy kącie prostym.

### e10 — Objętość

- **Polecenie:** Spójrz na pudełko z trzech strzałek. Czy jest spłaszczone (objętość zero)?
- **Interakcja:** wybierz odpowiedź: ○ tak, spłaszczone; ✓ nie, ma objętość. Scena: równoległościan; bez odczytów na żywo
- **Oczekiwane:** ma objętość
- **Po błędzie:** Pudełko sterczy — ma objętość.

## Przykład ścieżka B (standard, ziarno 7)

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `e1` | Pytanie 1 — punkt | Punkt | goal | `touch` | dotknij wskazany obiekt (id: p3). Scena: siatka całkowita | — | — |
| `e2` | Pytanie 2 — kombinacja | Wersory | goal | `touch` | dotknij wskazany obiekt (id: c2) | — | — |
| `e3` | Pytanie 3 — suma | a+b | goal | `touch` | dotknij wskazany obiekt (id: c0) | — | — |
| `e4` | Pytanie 4 — skalar | λ = 2 | goal | `touch` | dotknij wskazany obiekt (id: c3) | — | — |
| `e5` | Pytanie 5 — długość | \|a\| | goal | `quiz` | wybierz odpowiedź: ✓ 2.45; ○ 1; ○ 3; ○ 4. Scena: bez odczytów na żywo | — | — |
| `e6` | Pytanie 6 — iloczyn skalarny | a · b | goal | `quiz` | wybierz odpowiedź: ○ 6; ○ -3; ○ -2; ✓ 2. Scena: bez odczytów na żywo | — | — |
| `e7` | Pytanie 7 — klasyfikacja | (a · b) a | goal | `quiz` | wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE | — | — |
| `e8` | Pytanie 8 — a × b | Iloczyn wektorowy | goal | `touch` | dotknij wskazany obiekt (id: c4). Scena: równoległobok; reguła prawej dłoni | — | — |
| `e9` | Pytanie 9 — \|a × b\| | Pole | goal | `quiz` | wybierz odpowiedź: ✓ 6; ○ 10; ○ 1; ○ -6. Scena: równoległobok; bez odczytów na żywo | — | — |
| `e10` | Pytanie 10 — współpłaszczyznowość | [a, b, c] | goal | `quiz` | wybierz odpowiedź: ○ TAK; ✓ NIE. Scena: równoległościan; bez odczytów na żywo | — | — |

### e1 — Punkt

- **Polecenie:** Dotknij punkt P = (-2, -2, 2).
- **Interakcja:** dotknij wskazany obiekt (id: p3). Scena: siatka całkowita
- **Oczekiwane:** (-2, -2, 2)
- **Po błędzie:** To inny punkt.

### e2 — Wersory

- **Polecenie:** Wskaż wektor i + j + 2k.
- **Interakcja:** dotknij wskazany obiekt (id: c2)
- **Oczekiwane:** i + j + 2k
- **Po błędzie:** To inna kombinacja.

### e3 — a+b

- **Polecenie:** Wskaż wektor a+b. Zielony to a, niebieski to b.
- **Interakcja:** dotknij wskazany obiekt (id: c0)
- **Oczekiwane:** a+b = (3, -2, -4)
- **Po błędzie:** To inna kombinacja a i b.

### e4 — λ = 2

- **Polecenie:** Wskaż wektor λa przy λ = 2. Zielony to a.
- **Interakcja:** dotknij wskazany obiekt (id: c3)
- **Oczekiwane:** λa = (-4, 0, -2)
- **Po błędzie:** To nie λa. Sprawdź zwrot i długość.

### e5 — |a|

- **Polecenie:** Obejrzyj wektor a. Ile wynosi jego długość |a|?
- **Interakcja:** wybierz odpowiedź: ✓ 2.45; ○ 1; ○ 3; ○ 4. Scena: bez odczytów na żywo
- **Oczekiwane:** |a| = 2.45
- **Po błędzie:** |a| = 2.45.

### e6 — a · b

- **Polecenie:** Oblicz a · b dla a = (1, 2, -2), b = (2, 0, 0).
- **Interakcja:** wybierz odpowiedź: ○ 6; ○ -3; ○ -2; ✓ 2. Scena: bez odczytów na żywo
- **Oczekiwane:** a · b = 2
- **Po błędzie:** a · b = 2.

### e7 — (a · b) a

- **Polecenie:** Sklasyfikuj wyrażenie (a · b) a.
- **Interakcja:** wybierz odpowiedź: ○ LICZBA; ✓ WEKTOR; ○ NIEWYKONALNE
- **Oczekiwane:** WEKTOR
- **Po błędzie:** (a · b) a to WEKTOR.

### e8 — Iloczyn wektorowy

- **Polecenie:** Wskaż a × b. Zielony to a, niebieski to b. Wektor przeciwny nie jest poprawny.
- **Interakcja:** dotknij wskazany obiekt (id: c4). Scena: równoległobok; reguła prawej dłoni
- **Oczekiwane:** a × b = (1, -4, 2)
- **Po błędzie:** To nie a×b. Sprawdź zwrot prawej dłoni.

### e9 — Pole

- **Polecenie:** Ile wynosi pole równoległoboku |a × b|? a = (3, 0, 0), b = (0, 2, 0).
- **Interakcja:** wybierz odpowiedź: ✓ 6; ○ 10; ○ 1; ○ -6. Scena: równoległobok; bez odczytów na żywo
- **Oczekiwane:** |a × b| = 6
- **Po błędzie:** |a × b| = 6.

### e10 — [a, b, c]

- **Polecenie:** Czy a, b, c są współpłaszczyznowe? a = (-1, -1, 1), b = (1, 2, 0), c = (0, 0, -1).
- **Interakcja:** wybierz odpowiedź: ○ TAK; ✓ NIE. Scena: równoległościan; bez odczytów na żywo
- **Oczekiwane:** NIE
- **Po błędzie:** [a, b, c] = 1 — nie są współpłaszczyznowe.

## Przykład ścieżka C (wymagający, ziarno 7)

| ID | Sekcja | Tytuł | Tryb | Cel | Interakcja | A≠B | B≠C |
|---|---|---|---|---|---|---|---|
| `e1` | Pytanie 1 — punkt | Punkt | goal | `touch` | dotknij wskazany obiekt (id: p3). Scena: siatka całkowita | — | — |
| `e2` | Pytanie 2 — kombinacja | Wersory | goal | `touch` | dotknij wskazany obiekt (id: c2) | — | — |
| `e3` | Pytanie 3 — suma | 2a+b | goal | `touch` | dotknij wskazany obiekt (id: c0) | — | — |
| `e4` | Pytanie 4 — skalar | λ = -3 | goal | `touch` | dotknij wskazany obiekt (id: c2) | — | — |
| `e5` | Pytanie 5 — długość | \|a\| | goal | `quiz` | wybierz odpowiedź: ✓ 3.74; ○ 6; ○ 1; ○ 3. Scena: bez odczytów na żywo | — | — |
| `e6` | Pytanie 6 — iloczyn skalarny | a · b | goal | `quiz` | wybierz odpowiedź: ○ 3; ○ -8; ✓ -3; ○ 1. Scena: bez odczytów na żywo | — | — |
| `e7` | Pytanie 7 — typ wyrażenia | a × b | goal | `quiz` | wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU. Scena: równoległobok | — | — |
| `e8` | Pytanie 8 — a × b | Iloczyn wektorowy | goal | `quiz` | wybierz odpowiedź: ○ (3, 0, -3); ✓ (-3, 0, 3); ○ (1, 3, 1); ○ (2, 3, 2). Scena: równoległobok; schemat Sarrusa (cross-result); bez odczytów na żywo | — | — |
| `e9` | Pytanie 9 — \|a × b\| | Pole | goal | `quiz` | wybierz odpowiedź: ○ 10; ✓ 6; ○ 1; ○ -6. Scena: równoległobok; bez odczytów na żywo | — | — |
| `e10` | Pytanie 10 — iloczyn mieszany | [a, b, c] | goal | `quiz` | wybierz odpowiedź: ○ -20; ○ 24; ✓ 20; ○ 15. Scena: równoległościan; schemat Sarrusa (triple); bez odczytów na żywo | — | — |

### e1 — Punkt

- **Polecenie:** Wskaż punkt, którego wektor wodzący OP wynosi (-3, -3, 3).
- **Interakcja:** dotknij wskazany obiekt (id: p3). Scena: siatka całkowita
- **Oczekiwane:** (-3, -3, 3)
- **Po błędzie:** To inny punkt.

### e2 — Wersory

- **Polecenie:** Wskaż kombinację wersorów i + j + 3k.
- **Interakcja:** dotknij wskazany obiekt (id: c2)
- **Oczekiwane:** i + j + 3k
- **Po błędzie:** To inna kombinacja.

### e3 — 2a+b

- **Polecenie:** Wskaż wektor 2a+b. Zielony to a, niebieski to b.
- **Interakcja:** dotknij wskazany obiekt (id: c0)
- **Oczekiwane:** 2a+b = (7, -3, -7)
- **Po błędzie:** To inna kombinacja a i b.

### e4 — λ = -3

- **Polecenie:** Wskaż wektor λa przy λ = -3. Zielony to a.
- **Interakcja:** dotknij wskazany obiekt (id: c2)
- **Oczekiwane:** λa = (-6, 9, 0)
- **Po błędzie:** To nie λa. Sprawdź zwrot i długość.

### e5 — |a|

- **Polecenie:** Ile wynosi |a| dla a = (1, 2, 3)?
- **Interakcja:** wybierz odpowiedź: ✓ 3.74; ○ 6; ○ 1; ○ 3. Scena: bez odczytów na żywo
- **Oczekiwane:** |a| = 3.74
- **Po błędzie:** |a| = 3.74.

### e6 — a · b

- **Polecenie:** Oblicz a · b dla a = (2, 1, 2), b = (-3, 3, 0). To ślad a⊗b.
- **Interakcja:** wybierz odpowiedź: ○ 3; ○ -8; ✓ -3; ○ 1. Scena: bez odczytów na żywo
- **Oczekiwane:** a · b = -3
- **Po błędzie:** a · b = -3.

### e7 — a × b

- **Polecenie:** Sklasyfikuj a × b.
- **Interakcja:** wybierz odpowiedź: ○ SKALAR; ✓ WEKTOR; ○ BEZ SENSU. Scena: równoległobok
- **Oczekiwane:** WEKTOR
- **Po błędzie:** a × b to WEKTOR.

### e8 — Iloczyn wektorowy

- **Polecenie:** Oblicz a × b dla a = (2, 3, 2), b = (1, 3, 1).
- **Interakcja:** wybierz odpowiedź: ○ (3, 0, -3); ✓ (-3, 0, 3); ○ (1, 3, 1); ○ (2, 3, 2). Scena: równoległobok; schemat Sarrusa (cross-result); bez odczytów na żywo
- **Oczekiwane:** a × b = (-3, 0, 3)
- **Po błędzie:** a × b = (-3, 0, 3).

### e9 — Pole

- **Polecenie:** Oblicz |a × b| dla a = (-2, 1, 2), b = (2, -2, 0).
- **Interakcja:** wybierz odpowiedź: ○ 10; ✓ 6; ○ 1; ○ -6. Scena: równoległobok; bez odczytów na żywo
- **Oczekiwane:** |a × b| = 6
- **Po błędzie:** |a × b| = 6.

### e10 — [a, b, c]

- **Polecenie:** Oblicz [a, b, c] = (a × b) · c dla a = (-2, 0, 0), b = (-2, -3, -2), c = (-2, -2, 2).
- **Interakcja:** wybierz odpowiedź: ○ -20; ○ 24; ✓ 20; ○ 15. Scena: równoległościan; schemat Sarrusa (triple); bez odczytów na żywo
- **Oczekiwane:** [a, b, c] = 20
- **Po błędzie:** [a, b, c] = 20.
