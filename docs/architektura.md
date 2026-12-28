# Architektura techniczna MechanicsVR

Wirtualne laboratorium mechaniki ogólnej w przeglądarce i na goglach (WebXR). Jeden kod, pięć działów, trzy ścieżki narracji, te same gesty.

**Autor:** dr inż. Anna Sibilska. **Prawa majątkowe:** Politechnika Warszawska. **Konsultacje studenckie:** moduły 1–5 — Maria Bogusz; pozostałe moduły — puste.

## 1. Stos

| Warstwa | Wybór |
|---|---|
| UI | React 19, TypeScript |
| Budowa | Vite 8, Tailwind 4, HTTPS (`@vitejs/plugin-basic-ssl`) |
| 3D | Three.js, React Three Fiber, Drei |
| VR | `@react-three/xr` 6 (WebXR) |
| Stan | Zustand (`src/store/session.ts`) |
| Testy | Vitest, oxlint |
| Port deweloperski | **43141**, host `0.0.0.0` |

Home **nie importuje** WebXR. Sala (`LabApp`) ładuje się `React.lazy`, żeby Quest nie inicjował XR na ekranie startowym.

## 2. Ekrany

```
screen: 'home' | 'lab' | 'report' | 'electro'
track:  'lesson' | 'practice' | 'exam'
path:   'A' | 'B' | 'C'
```

| Ekran | Komponent | Rola |
|---|---|---|
| `home` | `src/ui/Home.tsx` | ścieżka A/B/C, start lekcji / ćwiczeń / egzaminu |
| `lab` | `src/ui/LabApp.tsx` | płótno 3D + HUD HTML (ukryty w immersji) |
| `report` | `src/ui/ExamReport.tsx` | wynik egzaminu i lista błędów |
| `electro` | `src/ui/ElectroApp.tsx` | dodatkowy moduł: siła Coulomba i pole elektryczne |

Wejścia: `enterLab(moduleId)`, `enterPractice(moduleId)`, `enterExam()`, `enterElectro()`. Ćwiczenia i egzamin dostają ziarno RNG (`practiceSeed`).

## 3. Dane kursu

Krok (`Step`) to jednostka dydaktyczna: **jedna scena + jeden cel + trzy teksty TTS**.

Sala czyta kroki z **`docs/lekcje/*-teoria.yaml`**, a potem dokleja listę `kroki` z bliźniaczego `*-cwiczenia.yaml`. Nazwa pliku to `RR-nazwa-rozdziału-LL-nazwa-lekcji-teoria.yaml`: numer rozdziału, nazwa rozdziału, numer lekcji, nazwa lekcji. Klucz `cwiczenia:` (zapis `gen`) zostaje szablonem. `module1.ts`–`module5.ts` to archiwum preliminariów i aplikacja ich nie ładuje. Szerszy opis, w tym modele CAD i optymalizacja: [projekt.md](projekt.md).

```
docs/lekcje/        teoria (*-teoria.yaml) i ćwiczenia (*-cwiczenia.yaml)
src/curriculum/
  parseKurs.ts      walidacja YAML → Step
  loadBundled.ts    import plików do aplikacji (Vite)
  paths.ts          ścieżki A / B / C
  index.ts          MODULES, getModule()
  types.ts          SceneSpec, Goal, Step
  permutations.ts   6 kolejności (a×b)·c
scripts/loadKursFs.ts   ten sam YAML dla eksportu dokumentacji (Node)
```

Opis pól i numeracji: [lekcje/README.md](lekcje/README.md). Arkusz korekty (`lekcje-sciezki-i-interakcje.md`, CSV) powstaje przez `npx --yes tsx scripts/export-docs.ts`. Tabele Word w `docs/docx` powstają przez `python3 scripts/export_docx.py`. Różnicę sześciu i czterech kolumn opisuje [projekt.md](projekt.md).

Ćwiczenia i egzamin mają szablon obok lekcji (`*-cwiczenia.yaml`, `00-egzamin-cwiczenia.yaml`, notacja `gen(int, lo, hi)`). Lekcje 1–5 i egzamin sala nadal losuje w kodzie. Pozostałe lekcje z sekcją Ćwiczenia otwierają stałe kroki z klucza `kroki`.

**Zakazy językowe (testowane):**

- ścieżka B, moduł 3: bez słowa „tensor”
- nigdy „odwrotny” na wektor — tylko **przeciwny**
- ścieżka A w modułach 4–5: bez tensor / biwektor / Sarrus / Frobenius

Stałe liczbowe lekcji (zgodne z `src/lib/vec.ts`):

| Fakt | Wartość |
|---|---|
| a=(1,2,0), b=(0,1,2) | a×b = (4, −2, 1), \|a×b\| = √21 |
| a=(0,0,1), b=(3,0,0), c=(0,4,0) | [a,b,c] = 12 |
| a=(2,0,1), b=(3,0,−1), c=(−1,3,0) | a×b = (0,5,0), S = 15 |
| a=(2,1,3), b=(3,2,1) | a·b = 11 |
| a=(2,3) w R² | \|a\| = √13 |

Układ współrzędnych w scenie jest **prawoskrętny matematycznie** (Y w górę jak w podręczniku), niezależnie od konwencji silnika.

## 4. Scena 3D

`LabCanvas` → `XR` → `XrOrbitRig` + `World` + HUD VR (`XrHud`, tylko w sesji immersive).

| Plik | Rola |
|---|---|
| `World.tsx` | osie, wektory, punkty, bryły, macierz |
| `VectorArrow.tsx` | strzałka, przeciąganie grota, siatka całkowita |
| `Interactives.tsx` | punkty, ślizg po osi, macierz, catcher |
| `Solids.tsx` | równoległobok, równoległościan, LiveCross, Sarrus |
| `dragPlane.ts` / `dragPose.ts` | płaszczyzna przeciągania, min. długość grota |
| `xr.ts` | `createXRStore` (lasery, bez grab na wektorach) |
| `XrHud.tsx` | panel lekcji w VR (yaw-billboard, bez `lookAt`) |
| `XrOrbit.tsx` | drążki: prawy azymut/dystans, lewy wysokość |
| `Atmosphere.tsx` | Czarne / Pokój (AR) / Bajka |
| `CoordinateSystem.tsx` | osie i kreski |

**Przeciąganie wektorów**

- Pulpit: wskaźnik myszy / dotyk, `OrbitControls` wyłączone gdy `dragging` albo hover na chwycie.
- VR: **laser + trigger**. `pointerEventsType={{ deny: 'grab' }}` — chwyt palcami wyrywał mesh i gubił strzałkę.
- Grot `tip` nie zapada się do zera (`keepMinLength`, `snapIntegerTip`).
- Gdy a ∥ b, `LiveCross` pokazuje znacznik **a×b ≈ 0** zamiast znikać.

**HUD HTML** (`LessonHUD.tsx`): wąska karta po prawej, zwijana; na `< md` startuje zwinięta. Wrapper `pointer-events-none`, karta `pointer-events-auto`.

## 5. Silnik celów

Zaliczenie w `maybeAdvanceFromLive` / `touch` / `checkSnap` / `answerQuiz` (`session.ts`). Po sukcesie krótka pauza (`SUCCEED_MS`) i toast.

Pełna lista typów: `Goal` w `src/curriculum/types.ts`. Podpisy dla UI: `src/ui/goalCopy.ts`.

Ćwiczenia: `src/exercises/` — `assemble()` dokleja menu pętli. Egzamin: `src/exam/buildExam.ts`, 10 builderów, RNG `mulberry32(seed)`.

## 6. Algebra (`src/lib/vec.ts`)

`add`, `sub`, `scale`, `dot`, `cross`, `length`, `normalize`, `scalarTriple`, `det3`, `tensor`, `trace`, `frobenius`, `antisymmetric`, Sarrus (`sarrusCrossPlus` / `Minus`, `sarrusDetPlus` / `Minus`).

Iloczyn wektorowy: \((a_y b_z - a_z b_y,\; a_z b_x - a_x b_z,\; a_x b_y - a_y b_x)\).

## 7. Mowa

`src/lib/speech.ts` — Web Speech API, `pl-PL`, tempo 1,02, pierwszy polski głos przeglądarki. Tekst = `step.narration[path]`. Wyciszenie na Home, w HUD i na panelu VR. Wyboru lektora i ElevenLabs nie ma; opis dopięcia: [projekt.md](projekt.md) §7.

## 8. Testy

| Plik | Co broni |
|---|---|
| `src/lib/vec.test.ts` | wzory lekcji (√13, (4,−2,1), S=12/15, Sarrus) |
| `src/lib/dragPose.test.ts` | grot nie znika, kratka ±1 przez początek |
| `src/curriculum/narration.test.ts` | rozdział A/B/C, zakaz „tensor” na B.3 |
| `src/exercises/correctness.test.ts` | cele nie są spełnione na starcie, quizy, 4.4c ≠ 0 |
| `src/exam/buildExam.test.ts` | 10 pytań, \|a×b\| całkowite, punkty bez cyfr |
| `src/store/session.test.ts` | nawigacja, sala, egzamin |
| `src/ui/jumpGroups.test.ts` | lista kroków / ćwiczeń |
| `src/curriculum/mechanika.test.ts` | numeracja plików, działy, ćwiczenia wykazu, kroki lekcji 6–8 |
| `src/curriculum/kurs.test.ts` | start modułu 1 |
| `src/exercises/practice.test.ts` | bank losowany i bank z sekcji Ćwiczenia |
| `src/lab/orbit.test.ts` | drążki orbity |
| `src/lab/xrOrigin.test.ts` | kamera VR na początek układu |
| `src/lab/threePointFrame.test.ts` | kalibracja 3-punktowa, Gram–Schmidt, prawoskrętność |
| `src/lab/calibrationMachine.test.ts` | kroki kalibracji i reset przyciskiem X |
| `src/lab/xrButtons.test.ts` | zbocze X / spustu i debounce |

Pełna tabela i liczby kroków: [projekt.md](projekt.md).

```bash
npm test
npm run build
```

## 9. Mapa katalogów

```
src/
  App.tsx                 home | lab | report
  curriculum/             odczyt teorii z docs/lekcje/*-teoria.yaml
  exercises/              banki 1.1–5.6 (losowe; szablon w docs/lekcje/*-cwiczenia.yaml)
  exam/                   10 pytań (losowe; szablon w docs/lekcje/00-egzamin-cwiczenia.yaml)
  lab/                    WebGL + WebXR
  store/session.ts        jedyny store
  ui/                     Home, HUD, JumpList, raport, ElectroHUD
  electro/                prawo Coulomba, linie pola, stan laboratorium
  lib/vec.ts              algebra
docs/lekcje/              teoria i ćwiczenia; nazwa: RR-rozdział-LL-lekcja-teoria|cwiczenia
docs/kurs/                przekierowanie do docs/lekcje (rozdział 01)
docs/mechanika/           przekierowanie do docs/lekcje (rozdziały 02–05)
docs/praktyka/            przekierowanie do docs/lekcje (pliki ćwiczeń)
docs/                     wydruk (eksport z YAML lekcji oraz z kodu ćwiczeń i egzaminu)
scripts/export-docs.ts    regeneracja wydruku
scripts/dump-kurs.ts      jednorazowy zrzut ze starych module*.ts — nie po ręcznej korekcie
```

## 10. VR / Quest

HTTPS wymagany. Adresy LAN: `GET /__dev-hosts`. Wejście: `enterWithEnv` (`black` → `enterVR`, `passthrough` → `enterAR` / `immersive-ar`, przezroczyste tło). Sesja prosi o `local-floor` oraz opcjonalnie `anchors`. Panel 3D: chwyt za górną krawędź, reset wraca przed użytkownika. Podłoga Bajki poniżej osi (`FLOOR_Y`), żeby ujemne Y nie wnikało w trawę.

Kalibracja 3-punktowa: **X** na lewym kontrolerze (`xr-standard`, `buttons[4]`) startuje i resetuje procedurę. Trzy spusty zapisują O, Px, Py z grotu kontrolera; baza powstaje ortogonalizacją Grama–Schmidta. Wynik idzie do `XRAnchor` (`frame.createAnchor`), a gdy kotwic brak — do statycznej pozy w `local-floor`.

## 11. Konwencje dydaktyczne

- Punkty **do wskazania** nie mają etykiet `(x,y)` / `(x,y,z)` i nie świecą się z góry jako odpowiedź.
- Wzory na tablicy tylko ścieżki B i C (`showFormulas = path !== 'A'`).
- Ćwiczenie 4.4 zawsze losuje niewspółliniowe a, b (`notCollinear`, \|a×b\| ≥ 1).
- Regeneracja tabel narracji: `npx --yes tsx scripts/export-docs.ts`.
