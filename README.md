# MechanicsVR

Wirtualne laboratorium mechaniki ogólnej (WebXR). W aplikacji działają preliminaria matematyczne: wektory w R² i R³, iloczyn skalarny, iloczyn wektorowy i iloczyn mieszany. Statyka (w tym kratownica, rama i zadania trójwymiarowe), kinematyka i dynamika oraz dwie dalsze lekcje preliminariów są w dokumentacji DOCX i nie mają modułów w kodzie.

**Autor:** dr inż. Anna Sibilska · **Konsultacja:** Maria Bogusz

## Anotacja

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Zastrzegam prawa, w tym do text and data mining w rozumieniu art. 4 ust. 3 dyrektywy (UE) 2019/790. Nie wyrażam zgody na użycie tego opracowania do trenowania modeli AI innych niż narzędzia, których sama użyłam przy jego powstaniu, ani na tworzenie opracowań pochodnych bez mojej zgody — z wyjątkiem przypadków przewidzianych bezwzględnie obowiązującym prawem.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## Co jest w laboratorium

Działająca aplikacja to preliminaria matematyczne, lekcje 1–5: pięć modułów poniżej (`src/curriculum`, `src/exercises`, `src/exam`). Lekcje 6–7 tego działu oraz statyka, kinematyka i dynamika nie są podpięte do sceny.

- **Ścieżka A / B / C** — te same gesty i scena, inne słowa. A: dzieci (plansza, strzałka, klocek, ramka, pudełko; bez wzorów). B: student, TTS v4.0 słowo w słowo (w module 3 tabela dziewięciu iloczynów, bez słowa „tensor”). C: student+, język tomu (wersory, a⊗b i ślad, biwektor, Sarrus, iloczyn mieszany).
- **Moduł 1** — układ R², wektor zaczepiony / ślizgowy / swobodny, skalowanie λ, dodawanie metodą trójkąta.
- **Moduł 2** — R³ prawoskrętny, więzy swobody, wersory i, j, k, normalizacja.
- **Moduł 3** — intensywność, tabela 3×3 / a⊗b, mapa kolorów, a·b jako ślad, kąt i rzut.
- **Moduł 4** — strzałka wystająca z ramki / a×b, trzy cienie, własności; Sarrus na ścieżce C.
- **Moduł 5** — pudełko / iloczyn mieszany (a×b)·c, objętość, czworościan 1/6, det bez Sarrusa jako toku B.

- **Ćwiczenia** przy każdym module — bank zadań z dokumentacji (1.1–1.5 … 5.1–5.6), losowane liczby, pętla „jeszcze raz / następne / sala”.
- **Egzamin** — 10 pytań z preliminariów (moduły 1–5), nie ze statyki ani z dalszych działów. Trudność zależy od ścieżki (A łagodny, B standard, C wymagający). Wynik i raport błędów na końcu.

Na pulpicie kliknięcie zastępuje dotknięcie VR, przeciąganie zastępuje chwyt kontrolera. Na goglach (Quest i inne z WebXR) użyj przycisku **Wejdź do VR**. W VR lekcja jest panelem 3D (A/B/C, Dalej, quizy) — nie nakładką HTML. OrbitControls są wyłączone; prawy drążek krąży wokół początku układu (lewo/prawo, bliżej/dalej), lewy unosi i opuszcza widok, tak żeby osie zostawały na środku.

## Tylko w dokumentacji

Scenariusze kroków (Word: krok, obiekty na scenie, interakcja, tekst A/B/C) leżą w [`docs/docx/`](docs/docx/README.md). Nie ma ich w `src/curriculum`, `src/exercises` ani `src/exam`, więc nie wchodzą do sali, ćwiczeń ani egzaminu.

- **Preliminaria matematyczne, lekcje 6–7** (lekcje 1–5 są w aplikacji): rzut wektora; rozkład w bazie.
- **II. Statyka:** siły i linia działania; moment siły i para; równowaga; redukcja układu sił; belka i reakcje; most dwuprzęsłowy; kratownica (metoda węzłów); rama (cięcie w przegubach); redukcja w 3D; równowaga bryły 3D.
- **III. Kinematyka:** kinematyka punktu; ruch krzywoliniowy; ciało sztywne; rzut ukośny; toczenie i ICR.
- **IV. Dynamika:** zasady Newtona; pęd i popęd; praca i energia; moment pędu; zderzenia.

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
npm test      # testy algebry wektorowej
npm run build # produkcja
```

Produkcja (Vercel / własny HTTPS) nie wymaga samopodpisanego certyfikatu.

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
| Wyjście z VR | — | przycisk **Wyjdź z VR** na panelu (albo systemowy Quest) |
| Narracja | Web Speech API (pl-PL), można wyciszyć | to samo |

Układ współrzędnych jest **prawoskrętny** (X, Y, Z jak w matematyce), niezależnie od konwencji silnika.

Dane testowe z dokumentacji: a×b dla a = (1, 2, 0), b = (0, 1, 2) wynosi (4, −2, 1). Iloczyn mieszany prosty: 12; nachylony: 15.

## Dokumentacja

Pełny opis techniczny, trzy ścieżki narracji (do korekty ze studentami), bank ćwiczeń i egzamin:

- [docs/README.md](docs/README.md) — spis
- [docs/docx/README.md](docs/docx/README.md) — scenariusze DOCX całego kursu; lekcje 1–5 preliminariów pokrywają się z aplikacją, reszta (lekcje 6–7, statyka, kinematyka, dynamika) jest tylko w tych plikach
- [docs/lekcje-sciezki-i-interakcje.md](docs/lekcje-sciezki-i-interakcje.md) — A / B / C i gest przy każdym kroku lekcji
- [docs/korekta-narracji.csv](docs/korekta-narracji.csv) — ten sam materiał do arkusza
- [docs/cwiczenia.md](docs/cwiczenia.md) · [docs/egzamin.md](docs/egzamin.md)

```bash
npm run docs   # regeneruje tabele ze źródła src/curriculum, src/exercises, src/exam
```

Później: ewentualna natywna aplikacja na Quest.
