// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

export const APP_NAME = 'MechanicsVR'

export const AUTHOR = 'dr inż. Anna Sibilska'
export const CONSULTANT = 'Maria Bogusz'

/** Oficjalne logo ENHANCE w `public/`. Na ciemnym tle odwracamy czerń do jasnego znaku. */
export const ENHANCE_LOGO = 'enhance.png'
export const ENHANCE_LOGO_ALT = 'ENHANCE — European Universities of Technology Alliance'

/** Konsultacje studenckie są wpisane tylko przy modułach 1–5. Przy pozostałych slot zostaje pusty. */
export const CONSULTED_MODULE_IDS = [1, 2, 3, 4, 5] as const

/** Nazwisko i imię, w kolejności z karty konsultacji danej lekcji. */
export const MODULE_CONSULTATIONS: Record<number, string[]> = {
  1: [CONSULTANT, 'Nina Sitnik'],
  2: [CONSULTANT, 'Ważny Wiktor', 'Nina Sitnik'],
  3: [CONSULTANT, 'Ważny Wiktor', 'Żmijewska Małgorzata', 'Valellis Mateusz', 'Końka Tomasz', 'Dudek Tomasz', 'Uziembło Kacper'],
  4: [CONSULTANT, 'Uziembło Kacper', 'Końka Tomasz', 'Dudek Tomasz', 'Ważny Wiktor', 'Żmijewska Małgorzata', 'Valellis Mateusz'],
  5: [CONSULTANT, 'Ważny Wiktor', 'Valellis Mateusz', 'Uziembło Kacper'],
}

export function studentConsultations(moduleId: number): string {
  return (MODULE_CONSULTATIONS[moduleId] ?? []).join(', ')
}

export function moduleAttribution(moduleId: number): string {
  const name = studentConsultations(moduleId)
  const slot = name ? `Konsultacje studenckie: ${name}` : 'Konsultacje studenckie:'
  return `Autor: ${AUTHOR}. Prawa majątkowe: Politechnika Warszawska. ${slot}`
}

export const ATTRIBUTION = `Autor: ${AUTHOR}. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: moduł 1 — ${studentConsultations(1)}; moduł 2 — ${studentConsultations(2)}; moduł 3 — ${studentConsultations(3)}; moduł 4 — ${studentConsultations(4)}; moduł 5 — ${studentConsultations(5)}; pozostałe moduły — puste.`

export const ANNOTATION = `Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorze.

Dokumentacja i testy są na licencji CC BY-SA 4.0. Kod programu jest na licencji AGPL-3.0-only, a oficjalna wersja MechanicsVR jest dodatkowo na odpłatnej licencji Politechniki Warszawskiej. Szczegóły w pliku LICENCJA.md.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.`
