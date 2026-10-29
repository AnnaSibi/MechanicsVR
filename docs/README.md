# Dokumentacja MechanicsVR

Wirtualne laboratorium mechaniki ogólnej (WebXR). Sala ma 35 lekcji: preliminaria matematyczne i fizyczne, statyka, kinematyka i dynamika. Autor: dr inż. Anna Sibilska. Konsultacja modułów 1–5: Maria Bogusz.

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Zastrzegam prawa, w tym do text and data mining w rozumieniu art. 4 ust. 3 dyrektywy (UE) 2019/790. Nie wyrażam zgody na użycie tego opracowania do trenowania modeli AI innych niż narzędzia, których sama użyłam przy jego powstaniu, ani na tworzenie opracowań pochodnych bez mojej zgody — z wyjątkiem przypadków przewidzianych bezwzględnie obowiązującym prawem.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## Spis dokumentów

| Plik | Dla kogo | Treść |
|---|---|---|
| [projekt.md](projekt.md) | całość | architektura, zawartość, YAML i Word, modele CAD i ich interakcja, mowa (bez ElevenLabs), testy, optymalizacja |
| [architektura.md](architektura.md) | zespół / utrzymanie | stos, ekrany, sesja, WebXR, cele, pliki |
| [lekcje/README.md](lekcje/README.md) | **redakcja lekcji** | `RR-rozdział-LL-lekcja-teoria.yaml` czyta sala; obok jest `…-cwiczenia.yaml` |
| [lekcje-sciezki-i-interakcje.md](lekcje-sciezki-i-interakcje.md) | korekta ze studentami | wydruk kroków, A/B/C i gest |
| [korekta-narracji.csv](korekta-narracji.csv) | arkusze (Excel / Sheets) | te same kolumny + puste pole *korekta* |
| [lekcje/00-egzamin-cwiczenia.yaml](lekcje/00-egzamin-cwiczenia.yaml) | redakcja egzaminu | szablon 10 pytań; sala liczy go w kodzie |
| [cwiczenia.md](cwiczenia.md) | dydaktyka | jedna realizacja (ziarno 7) + skrót gestów |
| [narracja-cwiczenia-1-5.txt](narracja-cwiczenia-1-5.txt) | TTS | narracja ćwiczeń modułów 1–5, ziarno 7, jedna wypowiedź na linię |
| [numeracja-krokow-1-5.md](numeracja-krokow-1-5.md) | redakcja / lektor | ten sam numer kroku w nagłówku, menu i nazwie pliku `NNN.mp3` |
| [egzamin.md](egzamin.md) | dydaktyka | 10 pytań × ścieżki A/B/C + przykład ziarna 7 |
| [docx/](docx/README.md) | dydaktyka / wydruk | **Word, tabela 4 kolumn** — wszystkie lekcje, ćwiczenia i egzamin |
| [most-zadanie-21.docx](most-zadanie-21.docx) | dydaktyka / wydruk | Statyka lekcja 6 · zadanie 21 (ta sama tabela) |
| [most-zadanie-21.md](most-zadanie-21.md) | dydaktyka / korekta | karty kroków zadania 21 |

## Liczby

- Lekcje w sali: **35** (matematyka 10, fizyka 5, statyka 10, kinematyka 5, dynamika 5)
- Kroki teorii: **485** (do karty lekcji sala dokleja jeszcze kroki z pliku ćwiczeń)
- Wykaz matematyki, fizyki i statyki: **23** lekcje, po **12** kroków ćwiczeń w kluczu `kroki`
- Przycisk Ćwiczenia: lekcje z sekcją Ćwiczenia w kluczu `kroki` (wykaz ma 12 zadań). Moduły 1–4 nadal losują 5 zadań, moduł 5 losuje 6. Kinematyka i dynamika bez tego przycisku.
- Egzamin: 10 pytań, trudność A łagodny / B standard / C wymagający

## Regeneracja

```bash
python3 scripts/export_docx.py
```

Word czyta `docs/lekcje`: teorię i, gdy jest, listę `kroki`. Arkusz korekty (`export-docs.ts`) czyta teorię oraz przykładowy zestaw z `src/exercises` i `src/exam` (ziarno 7). Szablon `gen` w plikach ćwiczeń zostaje. Tabele poprawiasz w YAML, potem odpalasz skrypt.
