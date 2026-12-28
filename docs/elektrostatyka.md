<!--
SPDX-FileCopyrightText: 2026 Politechnika Warszawska
SPDX-License-Identifier: CC-BY-SA-4.0
-->

# Elektrostatyka · Siła Coulomba i pole elektryczne

Dodatkowy moduł laboratorium MechanicsVR. Nie należy do 36 lekcji YAML. Otwiera się z ekranu startowego, z karty **Moduł dodatkowy**.

**Autor:** dr inż. Anna Sibilska. **Prawa majątkowe:** Politechnika Warszawska. Konsultacje studenckie: slot pusty.

## Po co jest ten moduł

Student bada oddziaływanie ładunków punktowych i pole elektryczne w tej samej sali 3D co reszta MechanicsVR: pulpit (mysz, panel HTML) oraz WebXR (laser kontrolera, panel 3D).

## Co widać na scenie

- Ładunki `q₁, q₂, …` (od 1 do 6). Plus jest czerwony i ma znak `+`, minus jest niebieski i ma znak `−`.
- Suwak wartości w μC, od −5 do 5. Ładunek można przesuwać w przestrzeni.
- Wektory sił `F₁₂` i `F₂₁`. Przy więcej niż dwóch ładunkach dochodzi wypadkowa na każdym ładunku.
- Odczyt na żywo: `F = k · |q₁ · q₂| / r²`, `k ≈ 8.98755 × 10⁹ N·m²/C²`, odległość `r`, wartość siły w niutonach, przyciąganie albo odpychanie. Para spełnia `F₁₂ = −F₂₁`.
- Linie pola całkowane numerycznie (wychodzą z plusa, wchodzą do minusa) ze strzałkami kierunku.
- Siatka wektorów `E(r)`: wyłączona, płaszczyzna albo przestrzeń 3D. Długość i kolor zależą od `|E|`, z ograniczeniem przy ładunkach.
- Ładunek próbny `q₀`: w jego miejscu są wektory `E` oraz `F = q₀ E`, z odczytem `|E|` w N/C i `|F|` w N.
- Symulacja ruchu: Start / Pauza / Reset. Przeciągnięcie ładunku wstrzymuje ruch.

## Presety

1. Para ładunków (Prawo Coulomba)
2. Pojedynczy ładunek
3. Dipol elektryczny (`+` i `−`)
4. Dwa ładunki jednoimienne (`+` i `+`)
5. Kwadrupol

## Skala i osobliwość

Jedna jednostka sceny to 1 m. Przy `r → 0` wzór używa dolnego progu odległości, żeby siła i natężenie pozostały skończone.

## Pliki

| Plik | Rola |
|---|---|
| `src/electro/coulomb.ts` | prawo Coulomba, pole E, siła na q₀ |
| `src/electro/fieldLines.ts` | linie pola (RK4 wzdłuż wersora E) |
| `src/electro/electroStore.ts` | stan laboratorium |
| `src/lab/ElectroWorld.tsx` | scena 3D |
| `src/ui/ElectroHUD.tsx` | panel pulpitu |
| `src/lab/ElectroXrHud.tsx` | panel VR |

Testy fizyki: `src/electro/coulomb.test.ts`.
