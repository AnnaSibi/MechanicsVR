// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

export const APP_NAME = 'MechanicsVR'

export const AUTHOR = 'dr inż. Anna Sibilska'
export const CONSULTANT = 'Maria Bogusz'

/** Konsultacje studenckie są wpisane tylko przy modułach 1–5. Przy pozostałych slot zostaje pusty. */
export const CONSULTED_MODULE_IDS = [1, 2, 3, 4, 5] as const

export function studentConsultations(moduleId: number): string {
  return (CONSULTED_MODULE_IDS as readonly number[]).includes(moduleId) ? CONSULTANT : ''
}

export function moduleAttribution(moduleId: number): string {
  const name = studentConsultations(moduleId)
  const slot = name ? `Konsultacje studenckie: ${name}` : 'Konsultacje studenckie:'
  return `Autor: ${AUTHOR}. Prawa majątkowe: Politechnika Warszawska. ${slot}`
}

export const ATTRIBUTION = `Autor: ${AUTHOR}. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: moduły 1–5 — ${CONSULTANT}; pozostałe moduły — puste.`

export const ANNOTATION = `Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Dokumentacja i testy są na licencji CC BY-SA 4.0. Kod programu jest na licencji AGPL-3.0-only, a oficjalna wersja MechanicsVR jest dodatkowo na odpłatnej licencji Politechniki Warszawskiej. Szczegóły w pliku LICENCJA.md.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.`
