// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: LicenseRef-PW-Code-Undecided

export const APP_NAME = 'MechanicsVR'

export const AUTHOR = 'dr inż. Anna Sibilska'
export const CONSULTANT = 'Maria Bogusz'

/** Konsultacja dotyczy wyłącznie modułów 1–5: wektor w 2D, wektor w 3D, iloczyn skalarny, wektorowy i mieszany. */
export const CONSULTED_MODULE_IDS = [1, 2, 3, 4, 5] as const

export function moduleAttribution(moduleId: number): string {
  const author = `Autor: ${AUTHOR}`
  return (CONSULTED_MODULE_IDS as readonly number[]).includes(moduleId)
    ? `${author} · Konsultacja: ${CONSULTANT}`
    : author
}

export const ATTRIBUTION = `Autor: ${AUTHOR}. Prawa majątkowe: Politechnika Warszawska. Konsultacja modułów 1–5: ${CONSULTANT}.`

export const ANNOTATION = `Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Dokumentacja i testy są na licencji CC BY-SA 4.0. Publiczna licencja kodu nie jest jeszcze wybrana: prawa majątkowe ma Politechnika Warszawska. Szczegóły w pliku LICENCJA.md.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.`
