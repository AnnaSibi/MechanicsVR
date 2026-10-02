# Kroki lekcji — źródło, które czyta aplikacja

Sala ładuje te pliki przy starcie (`src/curriculum/loadBundled.ts`). Zmiana narracji, gestu albo sceny w YAML jest zmianą lekcji. Nie trzeba dopisywać kroku w `module1.ts`–`module5.ts`.

Każdy plik to jeden moduł. Lista `kroki` to kolejne ekrany.

| Pole | Co znaczy |
|---|---|
| `narration.A` | ścieżka dzieci |
| `narration.B` | ścieżka student |
| `narration.C` | ścieżka student+ |
| `goal` | interakcja, która zalicza krok (`touch`, `quiz`, `continue`, `place`, …) |
| `scene` | punkty, wektory, wzór, suwaki, siatka |
| `hint` | podpowiedź w HUD |
| `wrongText` | tekst po złej odpowiedzi |

Jeden tekst na wszystkie ścieżki: zamiast obiektu `narration` można wpisać sam napis.

Puste `narration.B` kopiuje `A`, puste `C` kopiuje `B`.

## Czego sam plik nie zmieni

- Nowy **rodzaj** gestu (np. zupełnie nowy `goal.type`) — silnik w `src/store/session.ts` musi go znać.
- Nowy **widget** sceny, którego renderer jeszcze nie rysuje.
- **Ćwiczenia** i **egzamin** — szablon z `gen(int, …)` jest w `docs/praktyka/`. Sala liczy zestaw w `src/exercises` i `src/exam`, bo identyfikator poprawnej strzałki i treść quizu powstają po tasowaniu.
- Lekcje mechaniki są w `docs/mechanika/` i sala je ładuje. Nie mają losowanych ćwiczeń.

Word i `lekcje-sciezki-i-interakcje.md` to wydruk do korekty ze studentami. Po poprawce w YAML odświeża je:

```bash
npx --yes tsx scripts/export-docs.ts
```

Nie uruchamiaj `scripts/dump-kurs.ts` na pliku, który był już poprawiany ręcznie — skrypt nadpisuje YAML treścią ze starych `module*.ts`.
