# algebraVR

Wirtualne laboratorium algebry wektorowej (WebXR). Aplikacja prowadzi przez ścieżkę dydaktyczną kursu uTopiVR: wektory w R², wektory w R³ i wersory oraz iloczyn skalarny jako ślad iloczynu tensorowego.

Dokumentacja źródłowa: dr inż. Anna Sibilska, Maria Bogusz — moduły 1–3.

## Co jest w laboratorium

- **Ścieżka A / B / C** — narracja dla dzieci, studentów i studentów+.
- **Moduł 1** — układ R², wektor zaczepiony / ślizgowy / swobodny, skalowanie λ, dodawanie metodą trójkąta.
- **Moduł 2** — R³ prawoskrętny, więzy swobody, wersory i, j, k, normalizacja.
- **Moduł 3** — intensywność, a⊗b, norma Frobeniusa, a·b = tr(a⊗b), kąt i rzut.

Na pulpicie kliknięcie zastępuje dotknięcie VR, przeciąganie zastępuje chwyt kontrolera. Na goglach (Quest, Vision Pro i inne z WebXR) użyj przycisku **Wejdź do VR**.

## Uruchomienie

Wymagane: Node.js 22+.

```bash
npm install
npm run dev
```

Aplikacja startuje na [http://127.0.0.1:43141](http://127.0.0.1:43141).

```bash
npm test      # testy algebry wektorowej
npm run build # produkcja
```

## Sterowanie

| Gest | Pulpit | VR |
| --- | --- | --- |
| Dotknięcie | klik | laser + trigger albo poke |
| Chwyt wektora | przeciągnij trzon lub grot | grab pointer |
| Snap | upuść w świecącym pierścieniu | to samo |
| Skalowanie λ | grot albo suwak | grot |
| Narracja | Web Speech API (pl-PL), można wyciszyć | to samo |

Układ współrzędnych jest **prawoskrętny** (X, Y, Z jak w matematyce), niezależnie od konwencji silnika.
