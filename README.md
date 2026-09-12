# algebraVR

Wirtualne laboratorium algebry wektorowej (WebXR). Aplikacja prowadzi przez ścieżkę dydaktyczną kursu: wektory w R² i R³, iloczyn skalarny, iloczyn wektorowy i iloczyn mieszany.

**Autorka:** dr inż. Anna Sibilska · **Konsultacja:** Maria Bogusz

## Anotacja

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorce.

Zastrzegam prawa, w tym do text and data mining w rozumieniu art. 4 ust. 3 dyrektywy (UE) 2019/790. Nie wyrażam zgody na użycie tego opracowania do trenowania modeli AI innych niż narzędzia, których sama użyłam przy jego powstaniu, ani na tworzenie opracowań pochodnych bez mojej zgody — z wyjątkiem przypadków przewidzianych bezwzględnie obowiązującym prawem.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## Co jest w laboratorium

- **Ścieżka A / B / C** — te same gesty i scena, inne słowa. A: dzieci (plansza, strzałka, klocek, ramka, pudełko; bez wzorów). B: student, TTS v4.0 słowo w słowo (w module 3 tabela dziewięciu iloczynów, bez słowa „tensor”). C: student+, język tomu (wersory, a⊗b i ślad, biwektor, Sarrus, iloczyn mieszany).
- **Moduł 1** — układ R², wektor zaczepiony / ślizgowy / swobodny, skalowanie λ, dodawanie metodą trójkąta.
- **Moduł 2** — R³ prawoskrętny, więzy swobody, wersory i, j, k, normalizacja.
- **Moduł 3** — intensywność, tabela 3×3 / a⊗b, mapa kolorów, a·b jako ślad, kąt i rzut.
- **Moduł 4** — strzałka wystająca z ramki / a×b, trzy cienie, własności; Sarrus na ścieżce C.
- **Moduł 5** — pudełko / iloczyn mieszany (a×b)·c, objętość, czworościan 1/6, det bez Sarrusa jako toku B.

- **Ćwiczenia** przy każdym module — bank zadań z dokumentacji (1.1–1.5 … 5.1–5.6), losowane liczby, pętla „jeszcze raz / następne / sala”.

Na pulpicie kliknięcie zastępuje dotknięcie VR, przeciąganie zastępuje chwyt kontrolera. Na goglach (Quest, Vision Pro i inne z WebXR) użyj przycisku **Wejdź do VR**.

## Uruchomienie na swoim komputerze

Wymagane: [Node.js](https://nodejs.org/) w wersji 22 lub nowszej (razem z `npm`).

W katalogu projektu:

```bash
npm install
npm run dev
```

W przeglądarce otwórz [http://127.0.0.1:43141](http://127.0.0.1:43141).

```bash
npm test      # testy algebry wektorowej
npm run build # produkcja
```

Gogle VR (Quest i inne z WebXR) wymagają HTTPS albo `localhost` — po `npm run dev` wejdź z tego samego komputera / sieci i użyj przycisku **Wejdź do VR**.

## Sterowanie

| Gest | Pulpit | VR |
| --- | --- | --- |
| Dotknięcie | klik | laser + trigger albo poke |
| Chwyt wektora | przeciągnij trzon lub grot | grab pointer |
| Snap | upuść w świecącym pierścieniu | to samo |
| Skalowanie λ | grot albo suwak | grot |
| Narracja | Web Speech API (pl-PL), można wyciszyć | to samo |

Układ współrzędnych jest **prawoskrętny** (X, Y, Z jak w matematyce), niezależnie od konwencji silnika.

Dane testowe z dokumentacji: a×b dla a = (1, 2, 0), b = (0, 1, 2) wynosi (4, −2, 1). Iloczyn mieszany prosty: 12; nachylony: 15.
