# Dokumentacja MechanicsVR

Wirtualne laboratorium mechaniki ogólnej (WebXR). Sala ma 36 lekcji: preliminaria matematyczne i fizyczne, statyka, kinematyka i dynamika. Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: moduł 1 — Maria Bogusz, Nina Sitnik; moduł 2 — Maria Bogusz, Ważny Wiktor, Nina Sitnik; moduł 3 — Maria Bogusz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz, Końka Tomasz, Dudek Tomasz, Uziembło Kacper; moduł 4 — Maria Bogusz, Uziembło Kacper, Końka Tomasz, Dudek Tomasz, Ważny Wiktor, Żmijewska Małgorzata, Valellis Mateusz; moduł 5 — Maria Bogusz, Ważny Wiktor, Valellis Mateusz, Uziembło Kacper; pozostałe moduły — puste. Dokumentacja i testy: CC BY-SA 4.0 ([../LICENCJA.md](../LICENCJA.md)).

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Dokumentacja i testy są na licencji CC BY-SA 4.0. Kod programu jest na licencji AGPL-3.0-only, a oficjalna wersja MechanicsVR jest dodatkowo na odpłatnej licencji Politechniki Warszawskiej. Szczegóły w pliku LICENCJA.md.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## Spis dokumentów

| Plik | Dla kogo | Treść |
|---|---|---|
| [projekt.md](projekt.md) | całość | architektura, zawartość, YAML i Word, modele CAD i ich interakcja, mowa (bez ElevenLabs), testy, optymalizacja |
| [architektura.md](architektura.md) | zespół / utrzymanie | stos, ekrany, sesja, WebXR, cele, pliki |
| [lekcje/README.md](lekcje/README.md) | **redakcja lekcji** | `RR-rozdział-LL-lekcja-teoria.yaml` czyta sala; obok jest `…-cwiczenia.yaml` |
| [lekcje-sciezki-i-interakcje.md](lekcje-sciezki-i-interakcje.md) | korekta ze studentami | wydruk kroków, A/B/C i gest |
| [korekta-narracji.csv](korekta-narracji.csv) | arkusze (Excel / Sheets) | te same kolumny + puste pole *korekta* |
| [korekta-narracji.docx](korekta-narracji.docx) | korekta w Wordzie | te same kroki teorii: A / B / C i puste pole *Korekta* |
| [lekcje/00-egzamin-cwiczenia.yaml](lekcje/00-egzamin-cwiczenia.yaml) | redakcja egzaminu | szablon 10 pytań; sala liczy go w kodzie |
| [elektrostatyka.md](elektrostatyka.md) | dydaktyka | dodatkowy moduł: siła Coulomba i pole elektryczne |
| [cwiczenia.md](cwiczenia.md) | dydaktyka | jedna realizacja (ziarno 7) + skrót gestów |
| [egzamin.md](egzamin.md) | dydaktyka | 10 pytań × ścieżki A/B/C + przykład ziarna 7 |
| [docx/](docx/README.md) | dydaktyka / wydruk | **Word, tabela 4 kolumn** — wszystkie lekcje, ćwiczenia i egzamin |
| [most-zadanie-21.docx](most-zadanie-21.docx) | dydaktyka / wydruk | Statyka lekcja 6 · zadanie 21 (ta sama tabela) |
| [most-zadanie-21.md](most-zadanie-21.md) | dydaktyka / korekta | karty kroków zadania 21 |

## Liczby

- Lekcje w sali: **35** (matematyka 10, fizyka 5, statyka 10, kinematyka 5, dynamika 5)
- Kroki teorii: **778** (do karty lekcji sala dokleja jeszcze kroki z pliku ćwiczeń)
- Z różnym tekstem A i B: **767**
- Z różnym tekstem B i C: **761**
- Wykaz matematyki, fizyki i statyki: **23** lekcje, po **12** kroków ćwiczeń w kluczu `kroki`
- Przycisk Ćwiczenia: lekcje z sekcją Ćwiczenia w kluczu `kroki` (wykaz ma 12 zadań). Moduły 1–4 nadal losują 5 zadań, moduł 5 losuje 6. Kinematyka i dynamika bez tego przycisku.
- Egzamin: 10 pytań, trudność A łagodny / B standard / C wymagający

## Regeneracja

```bash
npm run docs
# lub bezpośrednio: npx --yes tsx scripts/export-docs.ts
```

Oraz dla wersji Word (.docx):
```bash
python3 scripts/export_docx.py
```

Word czyta `docs/lekcje`: teorię i, gdy jest, listę `kroki`. Arkusz korekty (`export-docs.ts`) czyta teorię oraz przykładowy zestaw z `src/exercises` i `src/exam` (ziarno 7). Szablon `gen` w plikach ćwiczeń zostaje. Tabele poprawiasz w YAML, potem odpalasz skrypt.
