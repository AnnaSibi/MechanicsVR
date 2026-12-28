<!--
SPDX-FileCopyrightText: 2026 Politechnika Warszawska
SPDX-License-Identifier: CC-BY-SA-4.0
-->

# MechanicsVR

Wirtualne laboratorium mechaniki ogólnej (WebXR). Sala prowadzi 36 lekcji w pięciu działach: preliminaria matematyczne, preliminaria fizyczne, statyka, kinematyka i dynamika. Lekcje czyta z plików YAML.

**Autor:** dr inż. Anna Sibilska, adiunkt w Instytucie Mikromechaniki i Fotoniki, Wydział Mechatroniki, Politechnika Warszawska. **Prawa majątkowe:** Politechnika Warszawska. **Konsultacje studenckie:** przy modułach 1–5 Maria Bogusz. Przy pozostałych modułach slot jest pusty.

## Licencja

Program jest utworem pracowniczym. Autor jest jeden. Podmiot praw majątkowych to Politechnika Warszawska. Żaden podmiot spoza uczelni nie ma praw do tego repozytorium. Pełny opis: [LICENCJA.md](LICENCJA.md).

**Dokumentacja i testy** są na licencji [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt). Studenci mogą zmieniać dokumentację i testy. Nie zmieniają kodu. Wkład dopisuje się w [AUTHORS.md](AUTHORS.md), gdy jest już w historii git albo w dokumentacji. Sposób dopisania: [CONTRIBUTORS.md](CONTRIBUTORS.md).

**Kod** jest na licencji [GNU AGPL w wersji 3, wyłącznie tej wersji](LICENSE) (SPDX `AGPL-3.0-only`). Tekst licencji jest też w [LICENSES/AGPL-3.0-only.txt](LICENSES/AGPL-3.0-only.txt). Nie ma klauzuli „albo dowolna późniejsza wersja”: przyszła licencja GNU nie zmienia sama warunków tego udostępnienia.

**Licencja podwójna.** Obok AGPL Politechnika Warszawska udziela odpłatnej licencji komercyjnej na oficjalną, zweryfikowaną wersję MechanicsVR. Ta licencja jest dla podmiotu, który chce używać programu poza obowiązkami AGPL, w szczególności bez udostępniania kodu zmienionej wersji działającej w sieci. Student Politechniki Warszawskiej korzysta z oficjalnej wersji bezpłatnie na potrzeby studiów na Politechnice Warszawskiej.

**Znak towarowy.** Nazwa MechanicsVR nie wchodzi w AGPL. Oznacza oficjalną, zweryfikowaną wersję laboratorium. Fork nie może przedstawiać się jako oficjalna wersja MechanicsVR.

**Pochodzenie.** Pomysł wizualizacji momentu bezwładności pochodzi z grantu dydaktycznego PW AR-LAB (prototyp „Inertia”). Nagrania głosu autora powstały w projekcie OMNIS2. Dokumentacja powstaje w ENHANCE Testbed (Erasmus+ European Universities). Konsultacje studenckie modułów 1–5: Maria Bogusz.

Atrybucje czcionek, grafiki, modeli, dźwięku i zależności: [NOTICE](NOTICE).

## Anotacja

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## License (English)

Economic copyright in the program and the documentation is held by Politechnika Warszawska. The program is an employee work. The sole author is dr inż. Anna Sibilska, adiunkt at Instytut Mikromechaniki i Fotoniki, Wydział Mechatroniki.

Documentation and tests are under CC BY-SA 4.0. The code is under the GNU Affero General Public License version 3 only (`AGPL-3.0-only`, [LICENSE](LICENSE)), not “or any later version”. Politechnika Warszawska also offers a paid commercial license for the official, content-verified MechanicsVR, for use outside the AGPL obligations. PW students may use that official version free of charge for their studies at PW. The MechanicsVR mark is not covered by the AGPL. A fork may not present itself as the official MechanicsVR.

The idea of visualising the moment of inertia comes from the PW teaching grant AR-LAB (prototype “Inertia”). The author’s recordings were made in the OMNIS2 project. Documentation is developed in ENHANCE Testbed (Erasmus+ European Universities). Student consultations for modules 1–5: Maria Bogusz. The slot is empty for every other module.

## Co jest w laboratorium

- **Ścieżka A / B / C** — te same gesty i scena, inne słowa. A: młodzież (plansza, strzałka, klocek, ramka, pudełko; bez wzorów). B: student, TTS v4.0 słowo w słowo (w module 3 tabela dziewięciu iloczynów, bez słowa „tensor”). C: student+, język tomu (wersory, a⊗b i ślad, biwektor, Sarrus, iloczyn mieszany).
- **I. Preliminaria matematyczne** — wektor w 2D i w 3D, iloczyn skalarny, wektorowy i mieszany, skalar–wektor–tensor, pole skalarne i wektorowe, dywergencja i rotacja, rzut wektora, rozkład w bazie.
- **Preliminaria fizyczne** — siła i dynamika Newtona, moment siły i ruch obrotowy, energia i praca, pęd, siła i energia, pole siłowe (grawitacja).
- **II. Statyka** — stopnie swobody, reakcje i podpory, warunki równowagi, redukcja układu sił, belka, most dwuprzęsłowy, kratownice, rama, redukcja w 3D, równowaga w 3D.
- **III. Kinematyka** — kinematyka punktu, ruch krzywoliniowy, ciało sztywne, rzut ukośny, toczenie i ICR.
- **IV. Dynamika** — zasady Newtona, pęd i popęd, praca i energia, moment pędu, zderzenia.
- **Ćwiczenia** — lekcje 1–5 losują bank 1.1–5.6. Matematyka, fizyka i statyka mają też kroki ćwiczeń w YAML. Kinematyka i dynamika są w sali jako teoria, bez przycisku Ćwiczenia.
- **Egzamin** — 10 pytań z preliminariów wektorowych (punkt, kombinacje, iloczyny). Trudność zależy od ścieżki (A łagodny, B standard, C wymagający). Wynik i raport błędów na końcu.
- **Elektrostatyka** — dodatkowy moduł 3D/WebXR: siła Coulomba, linie pola elektrycznego, siatka E i ładunek próbny. Wejście z karty na ekranie startowym. Opis: [docs/elektrostatyka.md](docs/elektrostatyka.md).

Na pulpicie kliknięcie zastępuje dotknięcie VR, przeciąganie zastępuje chwyt kontrolera. Na goglach (Quest i inne z WebXR) użyj przycisku **Wejdź do VR**. W VR lekcja jest panelem 3D (A/B/C, Dalej, quizy) — nie nakładką HTML. OrbitControls są wyłączone; prawy drążek krąży wokół początku układu (lewo/prawo, bliżej/dalej), lewy unosi i opuszcza widok, tak żeby osie zostawały na środku.

## Uruchomienie na swoim komputerze

Wymagane: [Node.js](https://nodejs.org/) w wersji 22 lub nowszej (razem z `npm`).

W katalogu projektu:

```bash
npm install
npm run dev
```

Dev serwer działa na **HTTPS** (port `43141`), żeby Quest mógł odpalić WebXR przez Wi-Fi, bez kabla.

Na komputerze otwórz [https://127.0.0.1:43141](https://127.0.0.1:43141) i zaakceptuj certyfikat deweloperski.

```bash
npm test      # testy lekcji i algebry
npm run build # produkcja
```

Produkcja (Vercel / własny HTTPS) nie wymaga samopodpisanego certyfikatu.

## GitHub Pages

Opublikowana sala: [https://annasibi.github.io/MechanicsVR/](https://annasibi.github.io/MechanicsVR/).

W Meta Browser na Quest 3 wpisz ten adres. To zwykły HTTPS, bez lokalnego serwera i bez ostrzeżenia o certyfikacie deweloperskim. Potem **Wejdź do VR**. Wdrożenie jest w [`.github/workflows/pages.yml`](.github/workflows/pages.yml): build przy pushu na `main` oraz ręcznie (`workflow_dispatch`). Źródło Pages w ustawieniach repozytorium musi być **GitHub Actions**.

Adresy LAN z portem `43141` pokazuje tylko `npm run dev` (endpoint `/__dev-hosts`). Na Pages ich nie ma.

## Quest 3 przez Wi-Fi (bez kabla)

1. Komputer i gogle w **tej samej sieci Wi-Fi**.
2. `npm run dev` — na stronie startowej MechanicsVR widać adres LAN, np. `https://192.168.0.12:43141`.
3. W **Meta Browser** na Quescie wpisz ten adres (https, nie http).
4. Zaakceptuj ostrzeżenie o certyfikacie (dev, samopodpisany).
5. Wybierz ścieżkę i moduł, potem **Wejdź do VR**.
6. **Wyjdź z VR** jest na panelu 3D po lewej — wracasz do widoku web w przeglądarce.

Jeśli laserów nie widać, sprawdź czy sesja VR naprawdę wystartowała (nie sam podgląd 2D w oknie przeglądarki).

### Awaryjnie: USB + adb reverse

WebXR na Quescie i tak wymaga bezpiecznego kontekstu, więc zostaw HTTPS:

```bash
adb reverse tcp:43141 tcp:43141
```

W Meta Browser: `https://127.0.0.1:43141` (zaakceptuj certyfikat).

## Sterowanie

| Gest | Pulpit | VR |
| --- | --- | --- |
| Dotknięcie | klik | laser z kontrolera + trigger albo poke dłonią |
| Chwyt wektora | przeciągnij trzon lub grot | **laser + trigger** (chwyt palcami jest wyłączony — gryzł się z przeciąganiem i gubił strzałkę) |
| Panel zadania (web) | wąska karta po prawej, **zwiń** odsłania scenę | lekcja jest panelem 3D, nie nakładką HTML |
| Snap | upuść w świecącym pierścieniu | to samo |
| Skalowanie λ | grot albo suwak | grot albo przyciski ± na panelu 3D |
| Lekcja A/B/C, Dalej, quiz | HUD HTML | panel 3D — **chwyt za górną krawędź** (przesuń), przycisk reset wraca panel przed Ciebie |
| Skok do kroku / ćwiczenia | lista w nagłówku lekcji | przycisk **lista** na panelu (rozdziały albo ćwiczenia) |
| Egzamin | 10 pytań, **Pomiń** zalicza błąd | to samo na panelu; raport HTML po ostatnim pytaniu |
| Orbit wokół początku układu | mysz (OrbitControls) | **prawy drążek:** lewo/prawo (azymut) i bliżej/dalej; **lewy drążek:** góra/dół. Początek układu jest **przed Tobą**, na środku widoku. |
| Otoczenie | Czarne / Bajka na pasku lekcji | **Czarne** · **Pokój** (passthrough Quest) · **Bajka** (pastelowy ogród). Pokój wymaga sesji AR — wejdź do VR z wybranym Pokojem albo przełącz na panelu. |
| Kalibracja układu | — | W sesji VR/AR naciśnij **X** na lewym kontrolerze. Grot na czubku kontrolera: 1/3 początek, 2/3 oś +X, 3/3 oś +Y (spust). Ponowne **X** zaczyna od kroku 1. |
| Wyjście z VR | — | przycisk **Wyjdź z VR** na panelu (albo systemowy Quest) |
| Narracja | Web Speech API (pl-PL), można wyciszyć | to samo |

Układ współrzędnych jest **prawoskrętny** (X, Y, Z jak w matematyce), niezależnie od konwencji silnika.

Dane testowe z dokumentacji: a×b dla a = (1, 2, 0), b = (0, 1, 2) wynosi (4, −2, 1). Iloczyn mieszany prosty: 12; nachylony: 15.

## Dokumentacja

Sala czyta te pięć działów z `docs/lekcje/*.yaml`.

- [docs/projekt.md](docs/projekt.md) — architektura, zawartość, YAML i Word, modele CAD, testy, optymalizacja
- [docs/README.md](docs/README.md) — spis
- [docs/lekcje-sciezki-i-interakcje.md](docs/lekcje-sciezki-i-interakcje.md) — A / B / C i gest przy każdym kroku lekcji
- [docs/korekta-narracji.csv](docs/korekta-narracji.csv) — ten sam materiał do arkusza
- [docs/korekta-narracji.docx](docs/korekta-narracji.docx) — ten sam materiał w Wordzie, z pustym polem „Korekta”
- [docs/cwiczenia.md](docs/cwiczenia.md) · [docs/egzamin.md](docs/egzamin.md)

```bash
npm run docs   # regeneruje tabele ze źródła src/curriculum, src/exercises, src/exam
```

Później: ewentualna natywna aplikacja na Quest.
