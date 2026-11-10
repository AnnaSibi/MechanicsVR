# Statyka · Lekcja 6 · Most dwuprzęsłowy

Dokumentacja **zadania 21** z tutoriala *Mechanics – Tutorial, Part 1* (statyka układów płaskich bez tarcia). Źródło kroków: `src/curriculum/statics.ts` (`statics6Steps`, `bridgeFig`) oraz `src/exercises/statics.ts` (`buildStatics6`).

Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie:

## Dane zadania

Most z **dwóch identycznych przęseł** ciężaru $G$, połączonych **przegubem cylindrycznym C**, wspartych na przegubach cylindrycznych **O₁** i **O₂**. Wymiar wewnętrzny przęsła: $a$. Ciężar każdego przęsła przesunięty o $e$.

- lewe przęsło O₁C: obciążenie ciągłe $q$
- prawe przęsło CO₂: moment $M$ oraz siła pozioma $P$ w odległości $2a/3$ od O₂

Szukane: równania równowagi (niewiadome $R_{xO_1}, R_{yO_1}, R_{xO_2}, R_{yO_2}$, po cięciu także $R_{xC}, R_{yC}$).

## Geometria na scenie

Płaszczyzna $xy$, $a \approx 2{,}8$. O₁ $\approx (-2{,}8,\,0{,}45)$, C $\approx (0,\,3{,}25)$, O₂ $\approx (2{,}8,\,0{,}45)$. Dwa odcinki-przęsła schodzą się w C. Układ współrzędnych (osie X, Y, siatka) jest tłem — nie jest częścią modelu mostu.

| Rodzaj | Znaczenie w tym ćwiczeniu |
|---|---|
| **punkt** | podpora albo przegub (O₁, C, O₂) |
| **odcinek** | belka przęsła (O₁C, CO₂) albo oś układu |
| **wektor** | siła / reakcja / składowa obciążenia $q$ / para $M$ |

Każdy krok ma **tę samą scenę i gest** na ścieżkach A / B / C; różnią się tylko słowa TTS.

## Tok lekcji (Start lekcji)

1. Budowa mostu: przęsła, C, O₁ i O₂, obciążenia.
2. Cały most jako jedno ciało: 4 niewiadome, tylko 3 niezależne równania (ΣFₓ, ΣFᵧ, ΣM_C).
3. Cięcie w C: FBD lewego i prawego przęsła, akcja–reakcja, 6 równań na 6 niewiadomych.

| Lp. | ID | Tytuł | Obiekty modelu | Przejście dalej |
|---|---|---|---|---|
| 1 | `23.1.01` | Aktywacja | _brak punktów, odcinków i wektorów modelu_ | auto |
| 2 | `23.1.02` | Dwa przęsła i zawias | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ | dotknij `C` |
| 3 | `23.1.03` | Podpory O₁ i O₂ | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ | dotknij `O1`, `O2` |
| 4 | `23.1.04` | Obciążenia | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M | dotknij `P` |
| 5 | `23.1.05` | Ile niewiadomych? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 6 | `23.2.01` | Dane | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M | Dalej |
| 7 | `23.2.02` | Krok 1 — schemat całego mostu | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | dotknij `RxO1`, `RyO1`, `RxO2`, `RyO2` |
| 8 | `23.2.03` | Krok 2 — trzy równania | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 9 | `23.2.04` | Krok 3 — suma w poziomie | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 10 | `23.2.05` | Krok 4 — suma w pionie | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 11 | `23.2.06` | Krok 5 — kręcenie wokół C | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | Dalej |
| 12 | `23.2.07` | Krok 6 — czy ΣM_O₁ jest nowe? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 13 | `23.2.08` | Krok 7 — rozcinamy zawias | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | dotknij `C` |
| 14 | `23.2.09` | Krok 8 — lewe przęsło | **punkty:** O₁, C · **odcinki:** O₁C · **wektory:** q, G, RₓO₁, RᵧO₁, RₓC, RᵧC | dotknij `RxC` |
| 15 | `23.2.10` | Krok 9 — równanie lewej w poziomie | **punkty:** O₁, C · **odcinki:** O₁C · **wektory:** q, G, RₓO₁, RᵧO₁, RₓC, RᵧC | quiz HUD |
| 16 | `23.2.11` | Krok 10 — prawe przęsło | **punkty:** C, O₂ · **odcinki:** CO₂ · **wektory:** G, P, M, RₓO₂, RᵧO₂, RₓC, RᵧC | dotknij `P` |
| 17 | `23.2.12` | Krok 11 — akcja i reakcja w C | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓC, RᵧC | quiz HUD |
| 18 | `23.2.13` | Krok 12 — układ domknięty | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC | quiz HUD |

### 23.1.01 — Aktywacja

Krok **1 / 18** · sekcja *23.1 Most* · cel silnika: `none`

_brak punktów, odcinków i wektorów modelu_

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |

#### Interakcja (przejście dalej)

Przejście **automatyczne** (ok. 0,4 s). Brak gestu ucznia.

#### Tekst objaśniający

**A — młodzież**

> _(cichy krok aktywacji)_

**B — student**

> _(cichy krok aktywacji)_

**C — student+**

> _(cichy krok aktywacji)_

---

### 23.1.02 — Dwa przęsła i zawias

Krok **2 / 18** · sekcja *23.1 Most* · cel silnika: `touch`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `C` — przegub łączący przęsła (miejsce cięcia).

#### Tekst objaśniający

**A — młodzież**

> Most z dwóch jednakowych daszków. Na środku łączą się zawiasem C — tam wolno się zginać, nie wolno się rozerwać. Dotknij C.

**B — student**

> Most ma dwa identyczne przęsła połączone przegubem cylindrycznym w C. Przegub przenosi siłę, nie przenosi momentu. Dotknij C.

**C — student+**

> Układ Gerbera: dwa ciała sztywne, przegub cylindryczny w C (dwie składowe reakcji). Dotknij C.

---

### 23.1.03 — Podpory O₁ i O₂

Krok **3 / 18** · sekcja *23.1 Most* · cel silnika: `touch-all`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |

#### Interakcja (przejście dalej)

**Dotknij wszystkie**: `O1` (lewa podpora — przegub cylindryczny); `O2` (prawa podpora — przegub cylindryczny).

#### Tekst objaśniający

**A — młodzież**

> Daszki stoją na dwóch nogach: O₁ z lewej i O₂ z prawej. Każda noga może pchać w bok i w górę. Dotknij obu nóg.

**B — student**

> Podpory w O₁ i O₂ to przeguby cylindryczne: w każdej po dwie niewiadome (Rₓ, Rᵧ). Dotknij O₁ i O₂.

**C — student+**

> Każdy przegub cylindryczny na płaszczyźnie wnosi dwie składowe reakcji. Dotknij O₁ i O₂.

---

### 23.1.04 — Obciążenia

Krok **4 / 18** · sekcja *23.1 Most* · cel silnika: `touch`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `P` — siła pozioma P, zaczepiona w odległości 2a/3 od O₂.

#### Tekst objaśniający

**A — młodzież**

> Lewe dach obciąża deszcz q i ciężar G. Prawe — ciężar G, poziome pchanie P i kręcenie M. Dotknij P.

**B — student**

> Lewe przęsło: obciążenie ciągłe q i ciężar G (przesunięty o e). Prawe: G, moment M i siła pozioma P w odległości 2a/3 od O₂. Dotknij P.

**C — student+**

> Obciążenie: q na O₁C, ciężary G z mimośrodem e, na CO₂ moment M oraz P pozioma w 2a/3 od O₂. Dane: q, G, e, a, M, P. Dotknij P.

---

### 23.1.05 — Ile niewiadomych?

Krok **5 / 18** · sekcja *23.1 Most* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ 4
- ○ 3
- ○ 6

_Po błędzie:_ Każdy przegub daje Rₓ i Rᵧ. Dwa przeguby: 4 niewiadome.

_Oczekiwane:_ 4

#### Tekst objaśniający

**A — młodzież**

> Patrzysz na cały most jak na jeden klocek. Dwie nogi, każda pcha w dwie strony. Ile strzałek reakcji nie znamy?

**B — student**

> Cały most jako jedno ciało sztywne. Dwa przeguby cylindryczne O₁, O₂. Ile niewiadomych reakcji?

**C — student+**

> Model sztywny (bez cięcia w C): niewiadome RₓO₁, RᵧO₁, RₓO₂, RᵧO₂. Ile to składowych?

---

### 23.2.01 — Dane

Krok **6 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `continue`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |

#### Interakcja (przejście dalej)

Przeczytaj tekst i naciśnij **Dalej**.

#### HUD (poza canvasem 3D)

**Tablica HUD — Zadanie 21:**

```
Dwa przęsła G, przegub C
O₁, O₂ — przeguby
lewe: q · prawe: M, P
1) cały most
2) cięcie w C
3) 6 równań
```

#### Tekst objaśniający

**A — młodzież**

> Zadanie 21. Dwa jednakowe daszki ciężaru G, zawias C, nogi O₁ i O₂. Z lewej deszcz q, z prawej kręcenie M i pchanie P. Szukamy pchań w nogach. Czytaj i idź dalej.

**B — student**

> Zadanie 21. Most: dwa przęsła ciężaru G, przegub C, podpory cylindryczne O₁, O₂. Lewe: q. Prawe: M oraz P w 2a/3 od O₂. Ciężar przesunięty o e. Wyznacz równania równowagi. Idź do kroku 1.

**C — student+**

> Zadanie 21 (tutorial). Napisać układ równań równowagi mostu. Dane: q, G, e, a, M, P. Przejdź do kroku 1.

---

### 23.2.02 — Krok 1 — schemat całego mostu

Krok **7 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `touch-all`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Dotknij wszystkie**: `RxO1` (reakcja pozioma podpory O₁ (w prawo)); `RyO1` (reakcja pionowa podpory O₁ (w górę)); `RxO2` (reakcja pozioma podpory O₂ (w lewo na FBD)); `RyO2` (reakcja pionowa podpory O₂ (w górę)).

#### Tekst objaśniający

**A — młodzież**

> Zamień nogi na strzałki: w bok i w górę przy O₁ oraz O₂. Dotknij wszystkich czterech.

**B — student**

> Krok 1. Na schemacie całego mostu zastąp przeguby O₁, O₂ dwiema składowymi. Niewiadome: RₓO₁, RᵧO₁, RₓO₂, RᵧO₂. Dotknij czterech reakcji.

**C — student+**

> Krok 1. FBD całości: cztery składowe podpór. Dotknij RₓO₁, RᵧO₁, RₓO₂, RᵧO₂.

---

### 23.2.03 — Krok 2 — trzy równania

Krok **8 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ 3
- ○ 4
- ○ 6

_Po błędzie:_ Na płaszczyźnie bryła ma 3 stopnie swobody — tylko 3 niezależne równania. 4 niewiadome się nie domykają.

_Oczekiwane:_ 3

#### HUD (poza canvasem 3D)

**Wzór:** Płaszczyzna. ΣFₓ, ΣFᵧ, ΣM

#### Tekst objaśniający

**A — młodzież**

> Klocek na stole może jechać w bok, w górę i się kręcić — trzy ruchy. Tyle niezależnych równań „nic się nie rusza”. Wybierz, ile.

**B — student**

> Krok 2. Bryła sztywna na płaszczyźnie ma 3 stopnie swobody, więc tylko 3 liniowo niezależne równania równowagi. Wybierz ile.

**C — student+**

> Krok 2. dim(SE(2)) = 3: ΣFₓ, ΣFᵧ, ΣM. Wybierz liczbę niezależnych równań dla całości.

---

### 23.2.04 — Krok 3 — suma w poziomie

Krok **9 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ RₓO₁ − RₓO₂ − P = 0
- ○ RₓO₁ + RₓO₂ + P = 0
- ○ RₓO₁ − P = 0

_Po błędzie:_ Na FBD RₓO₂ jest w lewo, P w prawo: RₓO₁ − RₓO₂ − P = 0.

_Oczekiwane:_ RₓO₁ − RₓO₂ − P = 0

#### HUD (poza canvasem 3D)

**Wzór:** Cały most. Σ Fₓᵢ = 0

#### Tekst objaśniający

**A — młodzież**

> W bok: noga O₁ w prawo, noga O₂ w lewo, pchanie P w prawo. Który zapis jest „suma w bok = 0”?

**B — student**

> Krok 3. Wybierz ΣFₓ całego mostu (zwroty jak na schemacie: RₓO₂ w lewo, P w prawo).

**C — student+**

> Krok 3. (1.21.1) ΣFₓᵢ = RₓO₁ − RₓO₂ − P = 0. Wybierz.

---

### 23.2.05 — Krok 4 — suma w pionie

Krok **10 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ RᵧO₁ + RᵧO₂ − qa − 2G = 0
- ○ RᵧO₁ + RᵧO₂ − G = 0
- ○ RᵧO₁ − RᵧO₂ − qa = 0

_Po błędzie:_ Dwa ciężary i obciążenie qa na lewym przęśle: −qa − 2G.

_Oczekiwane:_ RᵧO₁ + RᵧO₂ − qa − 2G = 0

#### HUD (poza canvasem 3D)

**Wzór:** Cały most. Σ Fᵧᵢ = 0

#### Tekst objaśniający

**A — młodzież**

> W górę: dwie nogi. W dół: deszcz q na długości a oraz dwa ciężary G. Który zapis?

**B — student**

> Krok 4. Wybierz ΣFᵧ całego mostu. Wypadkowa q to qa w dół, plus 2G.

**C — student+**

> Krok 4. (1.21.2) ΣFᵧᵢ = RᵧO₁ + RᵧO₂ − qa − 2G = 0. Wybierz.

---

### 23.2.06 — Krok 5 — kręcenie wokół C

Krok **11 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `continue`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

Przeczytaj tekst i naciśnij **Dalej**.

#### HUD (poza canvasem 3D)

**Wzór:** Σ M_C. −RᵧO₁ a + RᵧO₂ a + RₓO₁ a − RₓO₂ a + qa²/2 − Pa/3 + M = 0

#### Tekst objaśniający

**A — młodzież**

> Trzecie równanie: kręcenie całego mostu wokół zawiasu C. Ciężary G się znoszą (ramiona a−e po obu stronach). Czytaj wzór i idź dalej.

**B — student**

> Krok 5. ΣM_C: ramiona a przy reakcjach O₁, O₂; qa²/2 od obciążenia; Pa/3 od P; plus M. Ciężary G wypadają. Idź dalej.

**C — student+**

> Krok 5. (1.21.3) ΣM_Cᵢ = −RᵧO₁ a + RᵧO₂ a + RₓO₁ a − RₓO₂ a + qa²/2 − Pa/3 + M = 0. G(a−e) z lewej znosi się z prawą.

---

### 23.2.07 — Krok 6 — czy ΣM_O₁ jest nowe?

Krok **12 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ Nie — wynika z poprzednich trzech
- ○ Tak — to czwarte niezależne
- ○ Tylko gdy P = 0

_Po błędzie:_ Bryła na płaszczyźnie: tylko 3 niezależne równania. ΣM_O₁ i ΣM_O₂ są kombinacjami ΣF i ΣM_C.

_Oczekiwane:_ zależne

#### HUD (poza canvasem 3D)

**Wzór:** Σ M_O₁ ⇐ (1)–(3)

**Tablica HUD — Zależność:**

```
RₓO₁ = RₓO₂ + P
RᵧO₁ = qa + 2G − RᵧO₂
→ ΣM_O₁ i ΣM_O₂ zależne
```

#### Tekst objaśniający

**A — młodzież**

> Równanie kręcenia wokół O₁ da się złożyć z trzech poprzednich (podstawiasz RₓO₁ i RᵧO₁). Czy to nowe, niezależne równanie?

**B — student**

> Krok 6. ΣM_O₁ wynika z (1.21.1)–(1.21.3) przez podstawienie. Czy jest liniowo niezależne od tej trójki?

**C — student+**

> Krok 6. (1.21.4) jest kombinacją (1.21.1)–(1.21.3). Czy dostarcza czwartego niezależnego warunku?

---

### 23.2.08 — Krok 7 — rozcinamy zawias

Krok **13 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `touch`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `C` — przegub łączący przęsła (miejsce cięcia).

_Podpowiedź:_ Zawias C to miejsce cięcia. Po rozdzieleniu każda strona dostaje swoje RₓC, RᵧC.

#### Tekst objaśniający

**A — młodzież**

> Brakuje równania — most nie jest jednym klockiem, tylko dwoma daszkami ze wspólnym zawiasem. Rozetnij w C. Dotknij C.

**B — student**

> Krok 7. 4 niewiadome, 3 równania — układ nie domknięty. Rozdziel most w przegubie C: pojawią się RₓC, RᵧC. Dotknij C.

**C — student+**

> Krok 7. Statyczna niewyznaczalność modelu sztywnego (4>3). Cięcie w C dodaje 2 reakcje przegubu; dwa ciała × 3 równania = 6. Dotknij C.

---

### 23.2.09 — Krok 8 — lewe przęsło

Krok **14 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `touch`

**punkty:** O₁, C · **odcinki:** O₁C · **wektory:** q, G, RₓO₁, RᵧO₁, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `RxC` — reakcja pozioma przegubu C (cięcie).

#### HUD (poza canvasem 3D)

**Wzór:** Lewe · ΣFₓ. RₓO₁ − RₓC = 0

#### Tekst objaśniający

**A — młodzież**

> Lewe dach samo. W C dorysuj pchania od prawego daszka: w bok i w górę. Dotknij błękitnej strzałki w bok przy C.

**B — student**

> Krok 8. FBD lewego przęsła: reakcje O₁ oraz RₓC, RᵧC (odcięte prawe). Dotknij RₓC.

**C — student+**

> Krok 8. (1.21.6)–(1.21.8): ΣFₓ = RₓO₁ − RₓC = 0, ΣFᵧ = RᵧO₁ + RᵧC − qa − G = 0, ΣM_O₁ = −Ge − qa²/2 + RᵧC a + RₓC a = 0. Dotknij RₓC.

---

### 23.2.10 — Krok 9 — równanie lewej w poziomie

Krok **15 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C · **odcinki:** O₁C · **wektory:** q, G, RₓO₁, RᵧO₁, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ RₓO₁ − RₓC = 0
- ○ RₓO₁ + RₓC − P = 0
- ○ RₓC − P = 0

_Po błędzie:_ P jest na prawym przęśle. Z lewej: tylko RₓO₁ i RₓC.

_Oczekiwane:_ RₓO₁ − RₓC = 0

#### HUD (poza canvasem 3D)

**Wzór:** Lewe przęsło. Σ Fₓ = 0

#### Tekst objaśniający

**A — młodzież**

> Na lewym dachu w bok: noga O₁ i pchanie od zawiasu. Który zapis?

**B — student**

> Krok 9. Wybierz ΣFₓ lewego przęsła.

**C — student+**

> Krok 9. (1.21.6) ΣFₓᵢ = RₓO₁ − RₓC = 0. Wybierz.

---

### 23.2.11 — Krok 10 — prawe przęsło

Krok **16 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `touch`

**punkty:** C, O₂ · **odcinki:** CO₂ · **wektory:** G, P, M, RₓO₂, RᵧO₂, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 2.15) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `P` — siła pozioma P, zaczepiona w odległości 2a/3 od O₂.

#### HUD (poza canvasem 3D)

**Wzór:** Prawe · ΣFₓ. −RₓO₂ + RₓC − P = 0

#### Tekst objaśniający

**A — młodzież**

> Prawe dach. W C pchania od lewego są odwrotne — jak kłótnia: pchniesz w lewo, tamten czuje pchnięcie w prawo. Dotknij P.

**B — student**

> Krok 10. FBD prawego: RₓC, RᵧC o zwrotach przeciwnych niż z lewej (akcja–reakcja). Plus P, M, G. Dotknij P.

**C — student+**

> Krok 10. (1.21.10) ΣFₓ = −RₓO₂ + RₓC − P = 0. Po złączeniu FBD reakcje w C znoszą się. Dotknij P.

---

### 23.2.12 — Krok 11 — akcja i reakcja w C

Krok **17 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ Tak — przeciwne, suma w C to zero
- ○ Nie — te same zwroty po obu stronach
- ○ Tylko RᵧC jest przeciwne

_Po błędzie:_ Gdyby zwroty były zgodne, po sklejeniu w C została by siła — a przegub nie dodaje obciążenia zewnętrznego.

_Oczekiwane:_ przeciwne

#### HUD (poza canvasem 3D)

**Tablica HUD — Cięcie C:**

```
lewe RₓC ←  ⇒  prawe RₓC →
lewe RᵧC ↑  ⇒  prawe RᵧC ↓
```

#### Tekst objaśniający

**A — młodzież**

> Gdy skleisz oba daszki z powrotem, pchania w zawiasie muszą się znieść. Czy zwroty RₓC z lewej i z prawej są przeciwne?

**B — student**

> Krok 11. Reakcje cięcia w C na obu FBD mają przeciwne zwroty. Suma po złączeniu wynosi 0. Wybierz.

**C — student+**

> Krok 11. III zasada: para (RₓC, RᵧC) na O₁C jest przeciwna parze na CO₂. Wybierz.

---

### 23.2.13 — Krok 12 — układ domknięty

Krok **18 / 18** · sekcja *23.2 Zadanie 21 — most krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ Tak — 6 równań na 6 niewiadomych
- ○ Nie — wciąż za mało równań
- ○ Nie — za dużo równań, sprzeczność

_Po błędzie:_ Po cięciu w C masz dwa ciała i sześć niezależnych równań — tyle, ile składowych.

_Oczekiwane:_ wyznaczalny

#### HUD (poza canvasem 3D)

**Wzór:** Wyznaczalność. 6 niewiadomych = 6 równań

**Tablica HUD — Przykładowy zestaw:**

```
całość: ΣFₓ, ΣFᵧ, ΣM_C
lewe: ΣFₓ, ΣFᵧ, ΣM_O₁
(albo 3+3 na obie strony)
```

#### Tekst objaśniający

**A — młodzież**

> Dwa daszki, każdy z trzema „nic się nie rusza”, i sześć strzałek do znalezienia. Da się policzyć wszystkie?

**B — student**

> Krok 12. 6 niewiadomych (RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC) i 6 niezależnych równań (3+3 albo 3 na całość i 3 na jedną stronę). Wybierz.

**C — student+**

> Krok 12. Układ jest statycznie wyznaczalny: 6 składowych, 6 liniowo niezależnych równań (np. 1.21.1–3 i 1.21.6–8). Wybierz.

---

## Tok ćwiczeń (Ćwiczenia)

Bank losuje kolejność opcji quizu. Poniższy przebieg jest dla ziarna `7`. Po każdym ćwiczeniu jest menu **Jeszcze raz** / **Następne ćwiczenie** / **Sala** (przy ostatnim bez „następne”). Narracja ćwiczeń jest jedna (A = B = C).

| Lp. | ID | Tytuł | Obiekty modelu | Przejście dalej |
|---|---|---|---|---|
| 1 | `23.1` | Wskaż C | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ | dotknij `C` |
| 2 | `s6-loop-0` | Co dalej? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ | menu |
| 3 | `23.2` | Ile reakcji na całym moście? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 4 | `s6-loop-1` | Co dalej? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | menu |
| 5 | `23.3` | Ile niezależnych równań? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | quiz HUD |
| 6 | `s6-loop-2` | Co dalej? | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | menu |
| 7 | `23.4a` | Dane | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M | Dalej |
| 8 | `23.4b` | Krok 1 — cięcie | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂ | dotknij `C` |
| 9 | `23.4c` | Krok 2 — lewe ΣFₓ | **punkty:** O₁, C · **odcinki:** O₁C · **wektory:** q, G, RₓO₁, RᵧO₁, RₓC, RᵧC | quiz HUD |
| 10 | `23.4d` | Krok 3 — wyznaczalność | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC | quiz HUD |
| 11 | `s6-loop-3` | Koniec ćwiczeń | **punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC | menu |

### 23.1 — Wskaż C

Krok **1 / 11** · sekcja *Ćwiczenie 23.1 — przegub* · cel silnika: `touch`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `C` — przegub łączący przęsła (miejsce cięcia).

#### Tekst objaśniający

> Most z dwóch przęseł. Dotknij przegubu C — miejsca, w którym rozetniesz układ.

---

### s6-loop-0 — Co dalej?

Krok **2 / 11** · sekcja *Ćwiczenie 23.1 — przegub* · cel silnika: `menu`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |

#### Interakcja (przejście dalej)

Menu: Jeszcze raz / Następne ćwiczenie / Sala.

#### Tekst objaśniający

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

---

### 23.2 — Ile reakcji na całym moście?

Krok **3 / 11** · sekcja *Ćwiczenie 23.2 — niewiadome całości* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ○ 6
- ○ 3
- ○ 2
- ✓ 4

_Po błędzie:_ Każdy przegub: Rₓ i Rᵧ. Dwa punkty: cztery składowe.

_Oczekiwane:_ 4

#### Tekst objaśniający

> Cały most jako jedno ciało, podpory cylindryczne w O₁ i O₂. Wybierz liczbę niewiadomych reakcji.

---

### s6-loop-1 — Co dalej?

Krok **4 / 11** · sekcja *Ćwiczenie 23.2 — niewiadome całości* · cel silnika: `menu`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

Menu: Jeszcze raz / Następne ćwiczenie / Sala.

#### Tekst objaśniający

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

---

### 23.3 — Ile niezależnych równań?

Krok **5 / 11** · sekcja *Ćwiczenie 23.3 — równania płaszczyzny* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ○ 2
- ✓ 3
- ○ 4
- ○ 6

_Po błędzie:_ Na płaszczyźnie trzy stopnie swobody: ΣFₓ, ΣFᵧ, ΣM.

_Oczekiwane:_ 3

#### Tekst objaśniający

> Bryła sztywna na płaszczyźnie. Wybierz, ile liniowo niezależnych równań równowagi możesz napisać.

---

### s6-loop-2 — Co dalej?

Krok **6 / 11** · sekcja *Ćwiczenie 23.3 — równania płaszczyzny* · cel silnika: `menu`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

Menu: Jeszcze raz / Następne ćwiczenie / Sala.

#### Tekst objaśniający

> Wybierz, czy chcesz powtórzyć to ćwiczenie, przejść do następnego, czy wrócić do sali.

---

### 23.4a — Dane

Krok **7 / 11** · sekcja *Ćwiczenie 23.4 — zadanie krok po kroku* · cel silnika: `continue`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |

#### Interakcja (przejście dalej)

Przeczytaj tekst i naciśnij **Dalej**.

#### HUD (poza canvasem 3D)

**Tablica HUD — Zadanie 21:**

```
1) Cięcie w C
2) ΣFₓ lewego
3) wyznaczalność
```

#### Tekst objaśniający

> Zadanie 21. Dwa przęsła G, przegub C, podpory O₁ i O₂. Lewe: q. Prawe: M i P. Wyznacz równania równowagi krok po kroku. Przeczytaj i idź dalej.

---

### 23.4b — Krok 1 — cięcie

Krok **8 / 11** · sekcja *Ćwiczenie 23.4 — zadanie krok po kroku* · cel silnika: `touch`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |

#### Interakcja (przejście dalej)

**Dotknij** obiektu `C` — przegub łączący przęsła (miejsce cięcia).

#### Tekst objaśniający

> Krok 1. Dotknij C — tu rozdzielasz most, żeby dopisać brakujące równania.

---

### 23.4c — Krok 2 — lewe ΣFₓ

Krok **9 / 11** · sekcja *Ćwiczenie 23.4 — zadanie krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C · **odcinki:** O₁C · **wektory:** q, G, RₓO₁, RᵧO₁, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ○ RₓC − P = 0
- ✓ RₓO₁ − RₓC = 0
- ○ RₓO₁ + RₓC − P = 0

_Po błędzie:_ Na lewym przęśle nie ma P: RₓO₁ − RₓC = 0.

_Oczekiwane:_ RₓO₁ − RₓC = 0

#### HUD (poza canvasem 3D)

**Wzór:** Lewe przęsło. Σ Fₓ = 0

#### Tekst objaśniający

> Krok 2. Wybierz ΣFₓ lewego przęsła (P jest na prawej stronie).

---

### 23.4d — Krok 3 — wyznaczalność

Krok **10 / 11** · sekcja *Ćwiczenie 23.4 — zadanie krok po kroku* · cel silnika: `quiz`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

**Wybierz odpowiedź** na quizie HUD.

- ✓ Tak — 6 równań na 6 niewiadomych
- ○ Nie — sprzeczność
- ○ Nie — wciąż za mało

_Po błędzie:_ Dwa ciała × 3 równania = 6 składowych (O₁, O₂, C).

_Oczekiwane:_ wyznaczalny

#### HUD (poza canvasem 3D)

**Wzór:** 6 = 6

#### Tekst objaśniający

> Krok 3. Po cięciu masz 6 niewiadomych. Czy układ jest statycznie wyznaczalny? Wybierz.

---

### s6-loop-3 — Koniec ćwiczeń

Krok **11 / 11** · sekcja *Ćwiczenie 23.4 — zadanie krok po kroku* · cel silnika: `menu`

**punkty:** O₁, C, O₂ · **odcinki:** O₁C, CO₂ · **wektory:** q, G, P, M, RₓO₁, RᵧO₁, RₓO₂, RᵧO₂, RₓC, RᵧC

#### Obiekty na scenie

| Rodzaj | Id | Etykieta | Opis |
|---|---|---|---|
| punkt | `origin` | — | początek układu (bez etykiety O, żeby nie mylić z O₁) |
| odcinek | `axis-x` | X | oś pozioma układu |
| odcinek | `axis-y` | Y | oś pionowa układu |
| siatka | `xyPlane` | — | płaszczyzna xy z podziałką |
| punkt | `O1` | O₁ | lewa podpora — przegub cylindryczny · (-2.80, 0.45) |
| punkt | `C` | C | przegub łączący przęsła (miejsce cięcia) · (0, 3.25) |
| punkt | `O2` | O₂ | prawa podpora — przegub cylindryczny · (2.80, 0.45) |
| odcinek | `spanL` | — | lewe przęsło, odcinek O₁C · (-2.80, 0.45) → (0, 3.25) |
| odcinek | `spanR` | — | prawe przęsło, odcinek CO₂ · (0, 3.25) → (2.80, 0.45) |
| wektor | `q1` | — | obciążenie ciągłe q na lewym przęśle (składowa 1) · (-2.18, 1.07) → (-2.18, 0.35) |
| wektor | `q2` | q | obciążenie ciągłe q na lewym przęśle (składowa 2, etykieta q) · (-1.68, 1.57) → (-1.68, 0.85) |
| wektor | `q3` | — | obciążenie ciągłe q na lewym przęśle (składowa 3) · (-1.18, 2.07) → (-1.18, 1.35) |
| wektor | `q4` | — | obciążenie ciągłe q na lewym przęśle (składowa 4) · (-0.67, 2.58) → (-0.67, 1.86) |
| wektor | `GL` | G | ciężar G lewego przęsła (mimośród e od O₁) · (-1.87, 1.38) → (-1.87, 0.33) |
| wektor | `GR` | G | ciężar G prawego przęsła (mimośród e od O₂) · (1.87, 1.38) → (1.87, 0.33) |
| wektor | `P` | P | siła pozioma P, zaczepiona w odległości 2a/3 od O₂ · (0.93, 2.32) → (2.08, 2.32) |
| wektor | `M1` | M | para sił — moment M (pierwsza składowa) · (1.19, 2.26) → (1.89, 2.76) |
| wektor | `M2` | — | para sił — moment M (druga składowa) · (1.49, 1.56) → (0.79, 1.06) |
| wektor | `RxO1` | RₓO₁ | reakcja pozioma podpory O₁ (w prawo) · (-2.80, 0.45) → (-1.65, 0.45) |
| wektor | `RyO1` | RᵧO₁ | reakcja pionowa podpory O₁ (w górę) · (-2.80, 0.45) → (-2.80, 1.65) |
| wektor | `RxO2` | RₓO₂ | reakcja pozioma podpory O₂ (w lewo na FBD) · (2.80, 0.45) → (1.65, 0.45) |
| wektor | `RyO2` | RᵧO₂ | reakcja pionowa podpory O₂ (w górę) · (2.80, 0.45) → (2.80, 1.65) |
| wektor | `RxC` | RₓC | reakcja pozioma przegubu C (cięcie) · (0, 3.25) → (-1.10, 3.25) |
| wektor | `RyC` | RᵧC | reakcja pionowa przegubu C (cięcie) · (0, 3.25) → (0, 4.35) |

#### Interakcja (przejście dalej)

Menu: Jeszcze raz / Sala.

#### HUD (poza canvasem 3D)

**Wzór:** 6 = 6

#### Tekst objaśniający

> To ostatnie ćwiczenie tego modułu. Powtórz je albo wróć do sali.

---
