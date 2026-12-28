# Dokumentacja projektu MechanicsVR

Wirtualne laboratorium mechaniki ogólnej w przeglądarce i na goglach WebXR. Jeden program, pięć działów, trzy ścieżki narracji.

**Autor:** dr inż. Anna Sibilska. **Prawa majątkowe:** Politechnika Warszawska. **Konsultacje studenckie:** moduły 1–5 — Maria Bogusz; pozostałe moduły — puste. Dokumentacja: CC BY-SA 4.0 ([../LICENCJA.md](../LICENCJA.md)). Kod: AGPL-3.0-only.

Nota prawna i spis plików pomocniczych: [README.md](README.md). Mapa katalogów i stos: [architektura.md](architektura.md). Numeracja plików lekcji: [lekcje/README.md](lekcje/README.md).

## 1. Architektura

### Stos

| Warstwa | Wybór |
|---|---|
| Interfejs | React 19, TypeScript |
| Budowa | Vite 8, Tailwind 4, HTTPS (`@vitejs/plugin-basic-ssl`) |
| Scena | Three.js 0.186, React Three Fiber 9, Drei 10 |
| VR | `@react-three/xr` 6 |
| Stan | Zustand, jeden store w `src/store/session.ts` |
| Lekcje | YAML (`yaml` 2.9), parsowane w `src/curriculum/parseKurs.ts` |
| Testy | Vitest. Lint: oxlint |
| Port | **43141**, host `0.0.0.0` |

Node.js 22 albo nowszy. `npm run dev` podnosi serwer deweloperski. `GET /__dev-hosts` podaje adresy LAN, które strona startowa pokazuje do Questu.

Ekran startowy importuje samą salę HTML. Płótno 3D i WebXR wchodzą przez `React.lazy` w `src/App.tsx` dopiero po `enterLab`, `enterPractice`, `enterExam` albo `enterElectro`. Dzięki temu Quest nie otwiera sesji XR na liście lekcji.

### Ekrany i sesja

```
screen: 'home' | 'lab' | 'report' | 'electro'
track:  'lesson' | 'practice' | 'exam'
path:   'A' | 'B' | 'C'
```

| Ekran | Plik | Rola |
|---|---|---|
| `home` | `src/ui/Home.tsx` | działy, karty lekcji, ścieżka, egzamin |
| `lab` | `src/ui/LabApp.tsx` | płótno i karta HTML; w immersji kartę zastępuje panel 3D |
| `report` | `src/ui/ExamReport.tsx` | wynik egzaminu |
| `electro` | `src/ui/ElectroApp.tsx` | dodatkowy moduł elektrostatyki (Coulomb i pole E) |

Domyślna ścieżka to **B**. Ścieżka zmienia słowa (`narration.A/B/C`) i, gdy krok ma `goalByPath`, także gest. Wzory na tablicy są na B i C.

Działy na sali, w tej kolejności (`src/curriculum/chapters.ts`):

| Id działu | Zakładka | Lekcji |
|---|---|---|
| I. Preliminaria matematyczne | Matematyczne | 10 |
| Preliminaria fizyczne | Fizyczne | 5 |
| II. Statyka | Statyka | 10 |
| III. Kinematyka | Kinematyka | 5 |
| IV. Dynamika | Dynamika | 5 |

Sala otwiera się na statyce.

### Krok lekcji

Krok to jedna scena, jeden cel i trzy teksty mowy. Sala ładuje `docs/lekcje/*-teoria.yaml`, a potem dokleja listę `kroki` z bliźniaczego `*-cwiczenia.yaml` (`src/curriculum/loadBundled.ts`). Plik egzaminu `00-egzamin-cwiczenia.yaml` jest z tej doklejki wyłączony. Klucz `cwiczenia:` z zapisem `gen(...)` sala pomija: to szablon banku, który dla lekcji 1–5 i egzaminu liczy kod.

Identyfikator sali jest polem `id` wewnątrz YAML. Nazwa pliku go nie zastępuje. Identyfikatory **6** i **7** nie występują: weszły w lekcje o id 29 (skalar, wektor, tensor) i 32 (moment i ruch). `ModuleId` to 1–5 oraz 8–37.

`src/curriculum/module1.ts`–`module5.ts` zostają archiwum starych kroków. Aplikacja ich nie ładuje.

### Scena

`LabCanvas` stawia `Canvas` (Three.js), w nim `XR`, orbitę pulpitu i `World`. `World` rysuje to, co jest w `SceneSpec` (`src/curriculum/types.ts`): osie, punkty, strzałki, pierścienie snap, sześcian, bryły iloczynów, tablicę na HUD, okrąg `guideRadius`.

Cel zalicza `src/store/session.ts`: dotknięcie, quiz, snap strzałki, `place` punktu, składowe grota (`components`) i pozostałe typy z unii `Goal`. Podpisy przycisku celu: `src/ui/goalCopy.ts`.

Ruchomy punkt musi mieć id kończące się na `-handle` (`PointSphere` w `src/lab/Interactives.tsx`). Przeciąganie punktu magnesuje do strefy snap, a zaliczenie idzie celem `place`. Snap strzałki (`checkSnap`) działa dla wektora z `constraint`. Chwyt palcami w VR jest zdjęty z meshy (`pointerEventsType: deny grab`): laser i spust przesuwają strzałkę, chwyt dłonią gubił ją ze sceny.

Układ jest prawoskrętny, Y w górę, początek na osiach lekcji. Kamera startuje w `[6.6, 4.2, 11.2]`, pole widzenia 46°, przycięcie 0.1–80. Orbita pulpitu: odległość 4–28. W VR prawy drążek krąży wokół początku, lewy zmienia wysokość.

### Mowa i zaliczenie

`src/lib/speech.ts` czyta `step.narration[path]` przez Web Speech API, język `pl-PL`. Wyboru lektora i ElevenLabs w programie nie ma; szczegóły w [§7](#7-mowa). Po poprawnym geście pauza `SUCCEED_MS` (720 ms) i przejście dalej. Ćwiczenie dokleja menu: jeszcze raz, następne, sala (`src/exercises/helpers.ts`).

## 2. Zawartość

35 lekcji. Teoria ma **485** kroków. **23** lekcje wykazu (matematyka poza rzutem i rozkładem, cała fizyka, cała statyka) mają po **12** kroków w sekcji `Ćwiczenia`. Razem **276** takich kroków. Kinematyka i dynamika mają teorię i puste pliki ćwiczeń, więc karta nie pokazuje przycisku Ćwiczenia. Rzut wektora (id 15) i rozkład w bazie (id 16) też go nie mają.

Liczba „kroków” na karcie to teoria plus doklejone `kroki`. Lekcja 7 ma 8 + 12 = 20. Przycisk Ćwiczenia układa te 12 zadań w pętlę z menu, stąd licznik „Krok 1 / 24”.

### Skąd bierze się zadanie po przycisku Ćwiczenia

| Lekcje | Przycisk | Skąd zadanie |
|---|---|---|
| 1–5 (id 1–5) | jest | losowany bank `src/exercises/module1.ts`–`module5.ts` (5 zadań, moduł 5 ma 6). Dwanaście kroków YAML i tak wisi na końcu lekcji po Start |
| 6–8 matematyki, fizyka, statyka | jest | stałe kroki sekcji `Ćwiczenia` z YAML, bez przelosowania liczb |
| rzut, rozkład, kinematyka, dynamika | brak | plik ćwiczeń nie ma listy `kroki` |

Egzamin to 10 pytań budowanych w `src/exam/buildExam.ts`. Trudność zależy od ścieżki: A łagodny, B standard, C wymagający. Szablon pytań leży w `docs/lekcje/00-egzamin-cwiczenia.yaml` i sala go nie odtwarza wprost.

### Wykaz

Id w pierwszej kolumnie jest identyfikatorem sali. „Teoria” i „ćwiczenia” to liczby kroków w plikach.

| Id | Lekcja | Teoria | Ćwiczenia w `kroki` | Konsultacje studenckie |
|---|---|---:|---:|---|
| 1 | Wektor w 2D | 34 | 12 | Maria Bogusz |
| 2 | Wektor w 3D | 47 | 12 | Maria Bogusz |
| 3 | Iloczyn skalarny | 28 | 12 | Maria Bogusz |
| 4 | Iloczyn wektorowy | 26 | 12 | Maria Bogusz |
| 5 | Iloczyn mieszany | 22 | 12 | Maria Bogusz |
| 29 | Skalar, wektor, tensor | 6 | 12 |  |
| 30 | Pole skalarne i pole wektorowe | 8 | 12 |  |
| 31 | Dywergencja i rotacja pola | 8 | 12 |  |
| 15 | Rzut wektora | 8 | 0 |  |
| 16 | Rozkład w bazie | 7 | 0 |  |
| 28 | Siła i dynamika Newtona | 11 | 12 |  |
| 32 | Moment siły i ruch obrotowy | 14 | 12 |  |
| 33 | Energia i praca | 12 | 12 |  |
| 34 | Pęd, siła i energia | 11 | 12 |  |
| 35 | Pole siłowe — grawitacja | 10 | 12 |  |
| 36 | Stopnie swobody | 12 | 12 |  |
| 37 | Reakcje, więzy i podpory | 12 | 12 |  |
| 8 | Warunki równowagi | 7 | 12 |  |
| 17 | Redukcja układu sił | 14 | 12 |  |
| 18 | Belka i reakcje | 14 | 12 |  |
| 23 | Most dwuprzęsłowy | 18 | 12 |  |
| 24 | Kratownice | 23 | 12 |  |
| 25 | Rama | 22 | 12 |  |
| 26 | Redukcja sił w 3D | 16 | 12 |  |
| 27 | Równowaga w 3D | 16 | 12 |  |
| 9 | Kinematyka punktu | 7 | 0 |  |
| 10 | Ruch krzywoliniowy | 14 | 0 |  |
| 11 | Ciało sztywne | 7 | 0 |  |
| 19 | Rzut ukośny | 9 | 0 |  |
| 20 | Toczenie i ICR | 8 | 0 |  |
| 12 | Zasady Newtona | 6 | 0 |  |
| 13 | Pęd i popęd | 6 | 0 |  |
| 14 | Praca i energia | 7 | 0 |  |
| 21 | Moment pędu | 8 | 0 |  |
| 22 | Zderzenia | 7 | 0 |  |

Belka, kratownica i rama zostają układami płaskimi z odcinków (`segment: true`). Most dwuprzęsłowy ma osobny wydruk zadania 21: [most-zadanie-21.md](most-zadanie-21.md).

### Ścieżki narracji

| Ścieżka | Głos |
|---|---|
| A | młodzież: plansza, strzałka, klocek; bez wzorów na tablicy |
| B | student, tekst pod TTS |
| C | student+: wersory, zapis tomu |

Zakazy sprawdzane testem (`src/curriculum/narration.test.ts`):

- ścieżka B w module 3 bez słowa „tensor”
- ścieżka A w modułach 4 i 5 bez tensor, biwektor, Sarrus, Frobenius
- zwrot przeciwny, nie „odwrotny”

Na ścieżce A lekcji 7 dotknięcie czerwonej ścianki zalicza dowolny węzeł o x = 2 (`touch-any`). Na B i C celem jest konkretnie `n_200`. Analogicznie biała strzałka gradientu i strzałka wiru.

## 3. Dokumentacja modułów: YAML i Word

Są dwa różne dokumenty Word. Mają tę samą treść dydaktyczną tam, gdzie YAML został do nich dopasowany, i inny układ kolumn.

### Plik autorski modułów 1–8

`MechanicsVR_Moduly_1-8(2).docx` (3 października 2026) opisuje scenę sześcioma kolumnami:

**Krok | Obiekty i stan | Interakcja | Ścieżka A | Ścieżka B | Ścieżka C**

Kolumna sceny wymienia identyfikatory, współrzędne, barwy i strefy snap. Pod lekcjami 2–5 jest osobna tabela „Generator sali”: opisuje losowany bank, który dalej liczy `src/exercises`, a nie klucz `gen` w YAML.

Z tego pliku wynika stan programu:

| Moduł w dokumencie | Stan w sali |
|---|---|
| 2–5, identyfikatory kroków 2.1 … 5.6 | YAML teorii ma te same id. Bank 2.1–5.6 zostaje w kodzie |
| 6, skalar / wektor / tensor | lekcja id 29, kroki `6.0.00`–`6.0.05` i ćwiczenia `6.c.01`–`6.c.12`. Krok wektora na każdej ścieżce każe dotknąć strzałki V. W zdaniu o składowych YAML ma poprawne „zależą” |
| 7, pole skalarne i wektorowe | w dokumencie było „Brak YAML implementacji”. Sala ma teraz `7.1.01`–`7.2.05` i `7.c.01`–`7.c.12` |
| 8, dywergencja i rotacja | tak samo: `8.1.01`–`8.2.04` i `8.c.01`–`8.c.12` |

Wstawka o stopniach swobody i rodzajach wektora zostaje sekcją **2.2** lekcji „Wektor w 3D”. Dokument jej tam nie przenosi do lekcji tensora.

Część gestów z kolumny „Interakcja” silnik realizuje najbliższym istniejącym celem:

| Zapis w dokumencie | Realizacja w YAML |
|---|---|
| Snap punktu Q, sondy, żetonu, pętli | id `…-handle` i cel `place` w położeniu strefy. Pierścień snap jest na scenie i przyciąga punkt |
| Odczyt `phi-read` / `div-read` na żywo | napis `board` na karcie. Osobnego pola odczytu scena nie ma |
| Krzywa `loop` dosuwana na okrąg | `guideRadius: 1` i punkt `loop-handle` kładziony na okrąg |
| Cztery groty naraz na zewnątrz albo do początku | trzy strzałki narysowane w docelowym zwrocie, czwarta (`F_10`) z celem `components` |
| Dotknięcie „czerwonego węzła” na ścieżce A | `goalByPath.A` typu `touch-any` po węzłach x = 2 |

### Word generowany z YAML

`python3 scripts/export_docx.py` pisze `docs/docx/*.docx`. Układ to cztery kolumny, A4 poziomo:

**Krok | Obiekty na scenie | Interakcja | Tekst objaśniający**

Tekst objaśniający skleja trzy ścieżki w jednej komórce (`A — młodzież`, `B — student`, `C — student+`). Kolumna obiektów jest skrótem: wymiar, punkt, wektor, odcinek, tablica, sześcian, macierz. Nie powtarza pełnego stanu z sześciu kolumn (każdy węzeł siatki, każda strefa). Gdy plik ćwiczeń ma `kroki`, pod teorią jest druga tabela. Pusty tekst to „(cichy krok aktywacji)”.

Ten skrypt czyta teorię w całości i z pliku ćwiczeń tylko ogon po pierwszym `\nkroki:\n`. Tak omija zapis `gen`, którego `yaml` Pythona nie łyka w ćwiczeniach modułu 5 (znak `?` w kluczu). Parser JavaScript w sali ten ogon czyta bez tego podziału, byle plik był poprawnym YAML.

Drugi wydruk, `npm run docs` (`scripts/export-docs.ts`), składa arkusz korekty i markdown ze **ścieżek teorii** oraz z przykładowego losowania ćwiczeń i egzaminu przy ziarnie 7. To nie jest ten sam plik co `export_docx.py`. `scripts/dump-kurs.ts` zrzuca stare `module*.ts` i po ręcznej korekcie YAML nie powinien być odpalany: nadpisuje lekcje.

### Nazwa pliku

```
RR-nazwa-rozdzialu-LL-nazwa-lekcji-teoria.yaml
RR-nazwa-rozdzialu-LL-nazwa-lekcji-cwiczenia.yaml
```

| RR | Rozdział |
|---|---|
| 01 | preliminaria matematyczne |
| 02 | preliminaria fizyczne |
| 03 | statyka |
| 04 | kinematyka |
| 05 | dynamika |

Para RR i LL jest unikalna. Egzamin stoi poza tą numeracją: `00-egzamin-cwiczenia.yaml`.

Kinematyka i dynamika zostały przy dotychczasowej teorii. Nie dostawały zestawu 12 ćwiczeń.

### Co edytować

Poprawka słów i sceny idzie w YAML. Potem, gdy potrzebny jest wydruk czterokolumnowy, `export_docx.py` dla zmienionej lekcji. Sześciokolumnowy plik autorski jest źródłem scen modułów 1–8; generator go nie odtwarza. Cytat YAML z dwukropkiem w tekście musi być w cudzysłowie, inaczej parser widzi zagnieżdżone mapowanie.

## 4. Modele CAD

Sala **nie wczytuje** plików CAD. `src/` nie importuje `GLTFLoader`, `STLLoader` ani `OBJLoader`. Scena kroku składa się z prymitywów `SceneSpec`. Bryła z warsztatu pojawia się dopiero po dwóch rzeczach: konwersji do formatu, który czyta Three.js, i dopisaniu pola sceny oraz celu, którego dziś nie ma.

Zależności już są: `three` 0.186 i `@react-three/drei` 10. Loader da się dołożyć bez nowej biblioteki renderującej. Sam plik w katalogu `public/` niczego na lekcji nie pokaże.

### Rodzaje plików

| Format | Droga do sali | Co zostaje po wczytaniu |
|---|---|---|
| **glTF 2.0 / GLB** | format docelowy. GLB jest jednym plikiem binarnym, wygodnym na HTTPS do Questu | hierarchia węzłów, nazwy meshy, materiały PBR, opcjonalnie animacja i tekstury |
| glTF z Draco albo meshopt | dekoder z przykładów Three.js, dziś niepodłączony | ta sama scena, mniejszy plik, dłuższe pierwsze wczytanie |
| **STL** | `STLLoader` z przykładów Three, dziś niepodłączony | sama siatka trójkątów. Brak nazw części, materiałów i jednostek |
| **OBJ + MTL** | `OBJLoader`, dziś niepodłączony | siatka i prosty materiał. Kilka plików, słabszy PBR |
| FBX | loader Three istnieje, do Questu jest ciężki | hierarchia i animacja; materiały często wymagają ręcznego złożenia |
| **STEP, STP, IGES, IGS** | przeglądarka ich nie czyta | konwersja w FreeCAD, Blenderze albo eksporcie CAD do glTF |
| **SLDPRT, SLDASM, CATPart, IPT, x_t, 3DM** | przeglądarka ich nie czyta | eksport siatki z programu CAD, potem glTF |
| **DWG, DXF** | przeglądarka ich nie czyta jako bryły | rysunek 2D trzeba zamienić na siatkę albo zostać przy odcinkach lekcji |
| USD, USDZ | brak podłączenia | konwersja do glTF |

Eksport z CAD do glTF: skala **metry**, oś **Y w górę**, jeden materiał na część, nazwy węzłów bez spacji (przyda się id dotknięcia). Z-up i milimetry, typowe w CAD mechanicznym, trzeba spiec przed wrzuceniem pliku.

### Ograniczenia sceny

Osie lekcji mają `axisRange` rzędu 3–5. Orbita odsuwa się najwyżej na 28, a płaszczyzna daleka kamery jest na 80. Wspornik zapisany w milimetrach jako liczba 200 wypada poza kadr. Po konwersji do metrów ten sam obiekt ma 0,2 i da się postawić przy początku układu.

Cel lekcji zna punkty, strzałki, quiz i kilka warunków algebraicznych. Nie zna nazwy mesha z pliku. Dopóki `SceneSpec` nie dostanie pola modelu, a `touch` nie przyjmie jego id, wstawiona bryła jest obrazkiem. Nie zalicza kroku, nie łapie snapu i nie wchodzi w iloczyn wektorowy.

Złożenie CAD (więzy, osie obrotu, przekroje, wymiary PMI) nie jest symulacją. Więzy lekcji dalej opisuje YAML: `constraint` strzałki, oś punktu, strefa snap. Siatka może te więzy ilustrować.

Belka i kratownica zostają odcinkami. Podmiana pręta na profil z CAD rozjedzie cele dotknięcia, które dziś celują w id odcinka.

| Ograniczenie | Praktyczna granica |
|---|---|
| Trójkąty jednej bryły na kroku | do około 20 tysięcy na Quest. Powyżej 50 tysięcy krok z gęstą siatką punktów (lekcja 7 ma ich 125, a gradient dokłada 125 strzałek) robi się ciasno |
| Materiały | jeden materiał `MeshStandardMaterial` na część. Duże tekstury zjadają pamięć gogli |
| Animacja glTF | nie jest podpięta pod zegar lekcji. Laboratorium ruchu ma przycisk Start; śladu Freneta sala nie rysuje |
| Jednostki i oś | metry, Y w górę, prawoskrętnie, środek przy osiach lekcji |
| Sieć | plik idzie po HTTPS, tak jak reszta aplikacji. Quest odrzuca goły HTTP |
| Prawa | model z katalogu producenta zostaje na licencji tego katalogu. Do repozytorium wchodzi plik, który wolno dystrybuować z kursem |

Krok, który ma pokazać część maszyny, dostaje więc GLB w metrach, z nazwami meshy, po dopisaniu loadera i celu. STEP z dysku konstruktora zostaje przy eksporcie.

### Wyświetlanie i interakcja, których jeszcze nie ma

Dopięcie modeli do sali jest możliwe na obecnym stosie. Three.js i Drei już są w zależnościach. Poniższy układ opisuje tę funkcję, zanim wejdzie do kodu. Dziś `World` jej nie rysuje.

**Plik.** Lekcja wskazuje GLB albo glTF 2.0 serwowany po HTTPS, obok aplikacji. Skala spieczona w metrach, oś Y w górę, nazwy węzłów bez spacji. STEP i plik warsztatowy zostają przy eksporcie do tego GLB.

**Pole sceny.** `SceneSpec` dostaje listę modeli. Parser w `parseKurs.ts` przyjmuje ją tak jak punkty i strzałki. Przykład, jeszcze nieczytany przez salę:

```yaml
models:
  - id: wspornik
    url: /modele/wspornik.glb
    position: [0, 0, 0]
    rotation: [0, 0, 0]
    scale: 1
    parts:
      - id: pokrywa
        movable: true
      - id: podstawa
```

`url` jest ścieżką w aplikacji. `parts` wymienia węzły z pliku, które lekcja zna po id. Węzeł pominięty na liście zostaje ozdobą: widać go, promień go nie łapie (`pick: false`).

**Rysowanie.** `World` woła loader Drei (`useGLTF`) tylko na kroku, który ma `models`. Siatka stoi w położeniu, obrocie i skali z YAML, w tym samym układzie co osie lekcji. Jeden model na krok, do około 20 tysięcy trójkątów, gdy obok jest gęsta siatka punktów.

**Dotknięcie.** Klik na pulpicie i laser w VR wołają `touch` z id części, tak jak dziś dla punktu. Cel `touch` z tym id zalicza krok. Podświetlenie idzie po najechaniu i po trafieniu, tym samym śladem co aktywny punkt.

**Przesunięcie.** Część z `movable: true` chwyta się jak punkt o id kończącym się na `-handle`: płaszczyzna przeciągania, na Quest laser i spust. Chwyt palcami zostaje zdjęty, bo na strzałkach gubił mesh. Cel `place` porównuje położenie tej części z pozycją z YAML. Strefa snap może ją dociągnąć, tak jak żółty punkt.

**Czego ten układ nie przejmuje z CAD.** Więzy złożenia, przekrój, wymiary PMI i edycja szkicu zostają w programie CAD. Animacja zapisana w glTF nie jest podpięta pod zegar lekcji. Belka i kratownica dalej są odcinkami; profil z GLB ich nie zastępuje, dopóki cele kroku celują w id odcinka.

## 5. Testy

`npm test` odpala Vitest. Ostatni pełny przebieg tej gałęzi: **12 plików, 71 testów**. `npm run build` to `tsc -b` i build Vite. `npm run lint` to oxlint.

Testy są jednostkowe, na Node. Nie podnoszą WebGL i nie wchodzą do Questu. Scenę 3D sprawdza się w przeglądarce (HUD i prymitywy). Brak kontekstu WebGL w automacie bez ekranu nie jest wynikiem testu.

| Plik | Co sprawdza |
|---|---|
| `src/lib/vec.test.ts` | dodawanie, długość, iloczyn skalarny jako ślad, a×b = (4, −2, 1), S = 12 i S = 15, Sarrus |
| `src/lib/dragPose.test.ts` | minimalna długość grota, kratka całkowita, odrzucenie NaN i skoku |
| `src/curriculum/narration.test.ts` | rozdział A/B/C i zakazy słów |
| `src/curriculum/kurs.test.ts` | pierwsze kroki modułu 1, skrót narracji na trzy ścieżki |
| `src/curriculum/mechanika.test.ts` | bliźniaki plików, kolejność działów, 12 ćwiczeń w wykazie, krok 6.0.04 jako dotknięcie V, kroki 7.1.01–7.2.05 i 8.1.01–8.2.04, długości kinetyki i dynamiki |
| `src/exercises/correctness.test.ts` | cel nie jest spełniony na starcie, unikalne opcje quizu, istniejące id dotknięcia, zgodność a×b i iloczynu mieszanego |
| `src/exercises/practice.test.ts` | bank 1–5 zależy od ziarna, druga osoba, stały bank z sekcji Ćwiczenia (np. id 36), kinematyka bez ćwiczeń |
| `src/exam/buildExam.test.ts` | 10 pytań, A łagodniejsze niż C, inne ziarno, pole całkowite |
| `src/store/session.test.ts` | zakończenie lekcji, powrót do sali, skok, quiz, raport egzaminu |
| `src/ui/jumpGroups.test.ts` | grupowanie listy kroków i startów ćwiczeń |
| `src/lab/orbit.test.ts` | drążki: azymut, przybliżenie, wysokość, limit promienia |
| `src/lab/xrOrigin.test.ts` | kamera VR patrzy na początek układu |

Testy w `src/**/*.test.ts` nie importują `node:fs`. Konfiguracja `tsc` aplikacji nie ma typów Node dla tego katalogu. Odczyt plików w teście idzie przez `import.meta.glob`.

Zmiana id kroku w lekcji 7 albo 8 psuje `mechanika.test.ts`, jeśli asercja wymienia stare `30.1.01` / `31.1.01`. Test pilnuje, że tych id już nie ma i że na ścieżce B krok `7.1.01` dotyka `n_200`, a `8.1.01` ma grot `F_10` w (2, 0, 0).

## 6. Optymalizacja

Środki, które już siedzą w kodzie, i miejsca, w których scena jest najcięższa.

### Już w programie

| Środek | Gdzie | Skutek |
|---|---|---|
| Leniwe płótno | `src/App.tsx` | Home nie tworzy kontekstu WebGL ani sesji XR |
| Wyłączone funkcje XR | `src/lab/xr.ts` | brak wykrywania meshy, płaszczyzn, kotwic, hit-testu, głębi, warstw i ciała. Zostają lasery, dłonie i dotyk |
| `dpr` od 1 do 1,75 | `LabCanvas` | rozdzielczość nie idzie w pełne piksele ekranu 4K |
| `powerPreference: high-performance` | `LabCanvas` | przeglądarka prosi o mocniejszy GPU |
| Orbita wyłączona w trakcie chwytu i w VR | `LabOrbit` | jeden gest na raz, mniej walki o wskaźnik |
| `pick: false` na strzałkach tła | YAML lekcji 7 i 8 | promień nie testuje ozdobnych strzałek |
| Odrzucenie skoku przeciągania | `acceptDragHit`, próg 10 | zepsuta płaszczyzna nie teleportuje grotu |
| Minimalna długość grota 0,35 | `keepMinLength` | strzałka nie znika w początku i nie zostawia zerowej geometrii |
| `Cache-Control: no-store` | serwer deweloperski | Quest nie trzyma starego pakietu po poprawce |
| `webglcontextlost` | `LabCanvas` | utrata kontekstu nie wywala strony |

### Koszt klatki

Każdy punkt jest osobną sferą (`PointSphere`), każda strzałka ma trzon, grot i uchwyt. Nie ma `InstancedMesh`. Najcięższy krok to gradient lekcji 7 (`7.2.04`): 125 węzłów i 125 białych strzałek o długości 1. Siatka φ = x (`7.1.01`) to same 125 sfer. Źródło dywergencji (`8.1.01`) to 25 węzłów i 24 strzałki na płaszczyźnie z = 0. Na komputerze deweloperskim ta siatka rysuje się od razu. Na Questie warto zostać przy tym budżecie i nie dokładać do tego samego kroku bryły CAD o dziesiątkach tysięcy trójkątów.

YAML teorii i ćwiczeń wchodzi do pakietu przez `import.meta.glob` z `eager: true`. Siatka 125 węzłów powtórzona w kilku krokach powiększa plik JavaScript. Przy dalszym zagęszczaniu pola lepiej trzymać węzły w kodzie generatora sceny niż wklejać każdy punkt do YAML.

Antialiasing jest włączony. Na goglach, gdy klatka spadnie, pierwszym cięciem jest zejście górnego `dpr` z 1,75 ku 1, dopiero potem wyłączenie antialiasingu.

### Gdy dojdzie model

Loader glTF warto trzymać przy leniwym wejściu do sali, tak jak `LabApp`, i wołać `useGLTF` tylko na kroku, który model ma. Jeden GLB na krok, skala spieczona, tekstury małe, bez animacji pakowanej w plik „na zapas”. Instancjonowanie ma sens dla powtarzalnej siatki węzłów pola, nie dla pojedynczego wspornika.

Pomiar, którego w repozytorium nie ma: czas klatki na Quest 3 i rozmiar paczki po `npm run build`. Testy Vitest tego nie zastępują.

## 7. Mowa

Lepszy lektor da się podłączyć. Dziś go nie ma: lekcja czyta tekst głosem przeglądarki, a w interfejsie jest tylko wyciszenie. ElevenLabs ani inny serwis głosowy nie jest włączony. Podmiana siedzi w jednym miejscu, `speakPolish`, więc reszta sali może zostać.

### Co działa teraz

`speakCurrent` w `src/store/session.ts` bierze `step.narration[path]` i oddaje go do `speakPolish` (`src/lib/speech.ts`).

| Ustawienie | Wartość |
|---|---|
| API | `window.speechSynthesis`, `SpeechSynthesisUtterance` |
| Język | `pl-PL` |
| Tempo | `rate` 1,02 |
| Wysokość | `pitch` 1 |
| Lektor | pierwszy głos z listy przeglądarki, którego `lang` zaczyna się od `pl`; gdy takiego nie ma, głos o nazwie zawierającej „polsk” albo „poland”; gdy i tego nie ma, przeglądarka czyta wypowiedź swoim domyślnym głosem przy `lang = pl-PL` |

Nowy krok przerywa poprzednie zdanie (`speechSynthesis.cancel`). Koniec albo błąd ustawia `speechEnded`. Puste zdanie i wyciszenie też od razu kończą mowę, bez odtwarzania.

Wyciszenie jest jednym przełącznikiem: na stronie startowej, na karcie HTML i na panelu VR („Wycisz” / „Włącz głos”). Osobnego suwaka tempa i listy głosów nie ma. `primeVoices` na starcie aplikacji tylko budzi listę głosów systemu, żeby polski lektor zdążył się pojawić przed pierwszym zdaniem.

Na Quest głos jest głosem Meta Browsera. Zestaw polskich głosów zależy od systemu gogli, nie od repozytorium.

### ElevenLabs i zmiana głosu

Żeby lektor był wybrany z listy albo szedł z ElevenLabs, trzeba wymienić środek `speakPolish`. Sesja może zostać: nadal podaje tekst ścieżki A, B albo C i czeka na koniec.

| Kierunek | Co dochodzi |
|---|---|
| Inny głos systemowy | lista `speechSynthesis.getVoices()` w HUD i zapis wybranego `voiceURI`. Działa offline, jakość zostaje jakością przeglądarki. Na Quest lista bywa krótka |
| ElevenLabs | serwer (albo funkcja hostingu) trzyma klucz API. Przeglądarka wysyła tekst, dostaje audio i gra je przez `Audio`. Klucz nie wchodzi do pakietu frontu, bo strona na Quest i na LAN jest publiczna w sieci |
| Zapas | gdy sieć albo limit ElevenLabs padnie, `speakPolish` wraca do Web Speech API, żeby lekcja nie zamilkła |
| Koszt i czas | każde zdanie kroku to żądanie i opóźnienie przed mową. Długie narracje ścieżki C są najdroższe. Cache po tekście i ścieżce ucina powtórkę tego samego kroku |

Id głosu ElevenLabs byłby jednym ustawieniem sali, wspólnym dla kursu. Osobny głos na lekcję wymagałby pola w YAML, którego scena dziś nie ma. Polskie głosy w katalogu ElevenLabs trzeba wybrać i sprawdzić na słuchawkach; sam klucz konta ich do programu nie dodaje.
