# Dokumentacja MechanicsVR

Wirtualne laboratorium mechaniki ogólnej (WebXR). W aplikacji i w eksporcie poniżej działają preliminaria matematyczne: pięć modułów algebry wektorowej (R², R³, iloczyn skalarny, wektorowy i mieszany). Lekcje 6–7 preliminariów oraz statyka, kinematyka i dynamika są scenariuszami DOCX i nie wchodzą do `src/`. Autor: dr inż. Anna Sibilska · Konsultacja: Maria Bogusz.

Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Zastrzegam prawa, w tym do text and data mining w rozumieniu art. 4 ust. 3 dyrektywy (UE) 2019/790. Nie wyrażam zgody na użycie tego opracowania do trenowania modeli AI innych niż narzędzia, których sama użyłam przy jego powstaniu, ani na tworzenie opracowań pochodnych bez mojej zgody — z wyjątkiem przypadków przewidzianych bezwzględnie obowiązującym prawem.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.

## Spis dokumentów

| Plik | Dla kogo | Treść |
|---|---|---|
| [architektura.md](architektura.md) | zespół / utrzymanie | stos, ekrany, sesja, WebXR, cele, pliki |
| [lekcje-sciezki-i-interakcje.md](lekcje-sciezki-i-interakcje.md) | **korekta ze studentami** | wszystkie kroki lekcji, A/B/C i gest |
| [korekta-narracji.csv](korekta-narracji.csv) | arkusze (Excel / Sheets) | te same kolumny + puste pole *korekta* |
| [cwiczenia.md](cwiczenia.md) | dydaktyka | szablony 1.1–5.6 + przykładowy zestaw |
| [egzamin.md](egzamin.md) | dydaktyka | 10 pytań × ścieżki A/B/C + przykład |
| [docx/](docx/README.md) | dydaktyka / wydruk | **Word, tabela 4 kolumn** — wszystkie lekcje, ćwiczenia i egzamin |
| [most-zadanie-21.docx](most-zadanie-21.docx) | dydaktyka / wydruk | Statyka lekcja 6 · zadanie 21 (ta sama tabela) |
| [docx/24-kratownica-metoda-wezlow.docx](docx/24-kratownica-metoda-wezlow.docx) | dydaktyka / wydruk | Statyka lekcja 7 · zadanie 5 (kratownica) |
| [docx/25-rama-ciecie-w-przegubach.docx](docx/25-rama-ciecie-w-przegubach.docx) | dydaktyka / wydruk | Statyka lekcja 8 · zadanie 6 (rama) |
| [docx/26-redukcja-w-3d.docx](docx/26-redukcja-w-3d.docx) | dydaktyka / wydruk | Statyka lekcja 9 · zadanie 4 (redukcja w 3D) |
| [docx/27-rownowaga-bryly-3d.docx](docx/27-rownowaga-bryly-3d.docx) | dydaktyka / wydruk | Statyka lekcja 10 · zadanie 5 (równowaga bryły 3D) |
| [most-zadanie-21.md](most-zadanie-21.md) | dydaktyka / korekta | karty kroków zadania 21 |

## Liczby (stan eksportu)

- Kroków lekcji: **157**
- Z różnym tekstem A i B: **152**
- Z różnym tekstem B i C: **150**
- Moduły w aplikacji: 5 (R², R³, skalarny, wektorowy, mieszany)
- Ćwiczenia: 5 na moduł 1–4, 6 na moduł 5
- Egzamin: 10 pytań, trudność A łagodny / B standard / C wymagający
- Poza tym eksportem: scenariusze DOCX (preliminaria, lekcje 6–7; statyka; kinematyka; dynamika) — [docx/README.md](docx/README.md)

## Regeneracja

```bash
npx --yes tsx scripts/export-docs.ts
```

Eksport czyta wyłącznie `src/curriculum`, `src/exercises` i `src/exam` — nie przepisuj ręcznie tabel A/B/C, zmień źródło i odpal skrypt.
