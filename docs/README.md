# Dokumentacja MechanicsVR

Wirtualne laboratorium algebry wektorowej (WebXR). Autorka: dr inż. Anna Sibilska · Konsultacja: Maria Bogusz.

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorce.

Zastrzegam prawa, w tym do text and data mining w rozumieniu art. 4 ust. 3 dyrektywy (UE) 2019/790. Nie wyrażam zgody na użycie tego opracowania do trenowania modeli AI innych niż narzędzia, których sama użyłam przy jego powstaniu, ani na tworzenie opracowań pochodnych bez mojej zgody — z wyjątkiem przypadków przewidzianych bezwzględnie obowiązującym prawem.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## Spis dokumentów

| Plik | Dla kogo | Treść |
|---|---|---|
| [architektura.md](architektura.md) | zespół / utrzymanie | stos, ekrany, sesja, WebXR, cele, pliki |
| [kurs/README.md](kurs/README.md) | **redakcja lekcji** | YAML preliminariów: scena, interakcja, narracja A/B/C — to czyta aplikacja |
| [mechanika/README.md](mechanika/README.md) | redakcja mechaniki | YAML statyki, kinematyki i dynamiki — ten sam zapis kroków; sala ich jeszcze nie ładuje |
| [lekcje-sciezki-i-interakcje.md](lekcje-sciezki-i-interakcje.md) | korekta ze studentami | wydruk kroków, A/B/C i gest |
| [korekta-narracji.csv](korekta-narracji.csv) | arkusze (Excel / Sheets) | te same kolumny + puste pole *korekta* |
| [praktyka/](praktyka/README.md) | **redakcja ćwiczeń i egzaminu** | szablon z `gen(int, …)` / `gen(float, …)`; sala go jeszcze nie czyta |
| [cwiczenia.md](cwiczenia.md) | dydaktyka | jedna realizacja (ziarno 7) + skrót gestów |
| [egzamin.md](egzamin.md) | dydaktyka | 10 pytań × ścieżki A/B/C + przykład ziarna 7 |
| [docx/](docx/README.md) | dydaktyka / wydruk | **Word, tabela 4 kolumn** — wszystkie lekcje, ćwiczenia i egzamin |
| [most-zadanie-21.docx](most-zadanie-21.docx) | dydaktyka / wydruk | Statyka lekcja 6 · zadanie 21 (ta sama tabela) |
| [most-zadanie-21.md](most-zadanie-21.md) | dydaktyka / korekta | karty kroków zadania 21 |

## Liczby (stan eksportu)

- Kroków lekcji: **157**
- Z różnym tekstem A i B: **152**
- Z różnym tekstem B i C: **150**
- Moduły: 5 (R², R³, skalarny, wektorowy, mieszany)
- Ćwiczenia: 5 na moduł 1–4, 6 na moduł 5
- Egzamin: 10 pytań, trudność A łagodny / B standard / C wymagający

## Regeneracja

```bash
npx --yes tsx scripts/export-docs.ts
```

Eksport czyta kroki lekcji z `docs/kurs/*.yaml`, a przykładowy zestaw ćwiczeń i egzaminu z `src/exercises` i `src/exam` (ziarno 7). Szablon losowania — `gen(int, lo, hi)` — jest w `docs/praktyka/` i eksport go nie nadpisuje. Tabel A/B/C nie poprawiaj ręcznie — zmień YAML lekcji i odpal skrypt.
